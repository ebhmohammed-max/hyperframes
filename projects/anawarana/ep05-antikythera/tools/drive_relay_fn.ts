// EP03 — the Drive relay edge function (Supabase, verify_jwt:false).
//
// Why it exists: the Drive connector refuses any single object over 100 MB, and this sandbox
// cannot open a TCP connection to any Google host, so a resumable session cannot be fed from
// here. The master is therefore split into raw byte chunks (<100 MB each) that ARE accepted by
// the connector; this function reads them back with HTTP Range requests and PUTs them into
// Drive's resumable session until the file is complete.
//
// POST { session, offset, budget_ms, sources:[{url,size}] }
//   → { offset, done, total }                     progress
//   → { offset, paused:true }                     budget spent, call again
//   → { error, detail, offset, retry_at }         something failed; offset is still true
// GET ?session=<urlencoded>  → { committed }      Drive's own byte count for the session
//
// Rules learned the hard way:
//   1. every PUT that is not the last one must be a 262,144-byte multiple, or Drive rejects it;
//   2. the final short PUT must be sent with `X-Goog-Upload-Command: upload, finalize` (or
//      `finalize` without an offset header) — plain `finalize` + offset is refused because Drive
//      does not count that body;
//   3. a PUT may straddle two source chunks, so a read has to be assembled from more than one
//      Range request — never let one source's tail decide the PUT size (that produced a
//      zero-length PUT and an out-of-range read);
//   4. Drive's `uc` endpoint sometimes answers a Range with a truncated body or an HTML page
//      (HTTP 200) — verify the exact byte count and retry before anything reaches the session.
const GRID = 262144;
const READ = 8 * 1024 * 1024;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

async function committed(session: string) {
  const r = await fetch(session, {
    method: "PUT",
    headers: { "Content-Length": "0", "X-Goog-Upload-Command": "query" },
  });
  const n = Number(r.headers.get("x-goog-upload-size-received") ?? 0);
  return { n, status: r.status };
}

async function readRange(url: string, start: number, end: number) {
  const want = end - start + 1;
  let last = "";
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch(url, { headers: { Range: `bytes=${start}-${end}` } });
      const ct = r.headers.get("content-type") ?? "";
      if (ct.includes("text/html")) throw new Error(`source html ${r.status}`);
      if (r.status !== 206 && r.status !== 200) throw new Error(`source ${r.status}`);
      const body = new Uint8Array(await r.arrayBuffer());
      if (body.length === want) return body;
      last = `short read ${body.length}/${want}`;
    } catch (e) {
      last = String(e).slice(0, 200);
    }
    await new Promise((res) => setTimeout(res, 1500 * (attempt + 1)));
  }
  throw new Error(last);
}

type Src = { url: string; size: number };

// bytes [at, at+take) of the concatenated sources, gathered from as many Range reads as needed
async function readSpan(sources: Src[], starts: number[], at: number, take: number) {
  const out = new Uint8Array(take);
  let filled = 0;
  while (filled < take) {
    const pos = at + filled;
    const si = starts.findIndex((s, i) => pos >= s && pos < s + sources[i].size);
    if (si < 0) throw new Error(`range beyond sources at ${pos}`);
    const local = pos - starts[si];
    const n = Math.min(take - filled, sources[si].size - local);
    const part = await readRange(sources[si].url, local, local + n - 1);
    out.set(part, filled);
    filled += n;
  }
  return out;
}

Deno.serve(async (req) => {
  const u = new URL(req.url);
  try {
    if (req.method === "GET") {
      const s = u.searchParams.get("session");
      if (!s) return json({ error: "no session" }, 400);
      const c = await committed(s);
      return json({ committed: c.n, status: c.status });
    }
    if (req.method !== "POST") return json({ error: "method" }, 405);

    const { session, offset, budget_ms = 4000, sources } = await req.json();
    if (!session || !Array.isArray(sources) || !sources.length) return json({ error: "bad body" }, 400);

    const src: Src[] = sources.map((s: any) => ({ url: String(s.url), size: Number(s.size) }));
    const sizes = src.map((s) => s.size);
    const total = sizes.reduce((a: number, b: number) => a + b, 0);
    const starts: number[] = [];
    sizes.reduce((a: number, b: number) => { starts.push(a); return a + b; }, 0);

    const t0 = Date.now();
    let at = Number(offset ?? 0);
    let done = false;

    while (Date.now() - t0 < budget_ms) {
      const q = await committed(session);
      if (q.n >= total) { at = total; done = true; break; }
      at = q.n;                                  // Drive's count is the truth, never ours

      let take = Math.min(READ, total - at);
      const isFinal = at + take >= total;
      if (!isFinal) {
        if (at % GRID) throw new Error(`offset ${at} off the ${GRID} grid`);
        take -= take % GRID;                     // keep every non-final PUT on the grid
      }

      const body = await readSpan(src, starts, at, take);
      if (body.length !== take) throw new Error(`short read ${body.length}/${take}`);

      const headers: Record<string, string> = {
        "Content-Length": String(body.length),
        "X-Goog-Upload-Offset": String(at),
      };
      let r = await fetch(session, { method: "PUT", headers: { ...headers, "X-Goog-Upload-Command": "upload" }, body });

      if (isFinal && !r.ok) {
        // the last short PUT: Drive does not count its body, so the command has to say finalize
        r = await fetch(session, { method: "PUT", headers: { "Content-Length": String(body.length), "X-Goog-Upload-Command": "finalize" }, body });
        if (!r.ok) {
          r = await fetch(session, {
            method: "PUT",
            headers: { "Content-Length": String(body.length), "X-Goog-Upload-Offset": String(at), "X-Goog-Upload-Command": "upload, finalize" },
            body,
          });
        }
      }
      if (!r.ok) {
        const detail = (await r.text()).slice(0, 400);
        const after = await committed(session);
        return json({ error: "put", detail, status: r.status, offset: after.n, retry_at: Date.now() + 1500 }, 502);
      }
      const after = await committed(session);
      at = after.n;
      if (at >= total) { done = true; break; }
      if (after.n === q.n) break;                 // no progress this round — let the caller retry
    }
    return json({ offset: at, done, total, spent: Date.now() - t0 });
  } catch (e) {
    return json({ error: "relay", detail: String(e).slice(0, 300) }, 500);
  }
});
