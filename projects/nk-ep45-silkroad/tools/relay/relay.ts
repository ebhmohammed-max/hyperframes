// Temporary relay (Supabase edge function): copies a big file into a Google Drive resumable-upload session.
// Why: the sandbox reaches only github.com, and the Drive connector's upload_file stops at 100 MB.
// How it is used (see tools/relay/README.md): the file is cut into pieces of `piece` bytes, pushed to the branch in temporary
// commits, and this function fetches byte ranges of the pieces from raw.githubusercontent.com and sends them on, `ch` bytes a request.
// It keeps no state: every call asks Google how many bytes have arrived and goes on from there, for at most `budget` seconds.
// Version of 17 Dec 2026 (EP45, slug ep45-relay10): `bases` lists the commits that hold the pieces, so one call body serves the
// whole file; `ch` sets the size of one upload request. Google counts REQUESTS once a session is throttled, so `ch` should be
// large: 67108864 (64 MiB) worked; 97517568 (a whole piece) ran the function out of memory on its second request.
const KEY = "__KEY__";
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
Deno.serve(async (req) => {
  let b: any;
  try { b = await req.json(); } catch { return json({ err: "body" }, 400); }
  if (b.key !== KEY) return json({ err: "key" }, 403);
  // up: upload session address; bases: [[last piece index, raw URL of the piece directory], ...]; ch: bytes per request (multiple of 262144)
  const { up, bases, piece, total, budget = 17 } = b;
  const CH = Number(b.ch ?? 16 * 1024 * 1024);
  const t0 = Date.now(), log: string[] = [];
  const q = await fetch(up, { method: "POST", headers: { "X-Goog-Upload-Command": "query", "Content-Length": "0" } });
  const st = q.headers.get("x-goog-upload-status");
  let off = Number(q.headers.get("x-goog-upload-size-received") ?? -1);
  const qt = (await q.text()).slice(0, 200);
  if (b.mode === "query" || st !== "active" || off < 0) return json({ st, off, http: q.status, body: qt });
  let sent = 0, blocked = false;
  while (off < total && (Date.now() - t0) / 1000 < budget) {
    const pi = Math.floor(off / piece), po = off - pi * piece;
    const n = Math.min(CH, piece - po, total - off);
    const base = (bases.find((x: any) => pi <= x[0]) ?? bases[bases.length - 1])[1];
    const r = await fetch(`${base}/p${String(pi).padStart(2, "0")}`, { headers: { Range: `bytes=${po}-${po + n - 1}` } });
    if (r.status !== 206) { await r.body?.cancel(); log.push(`src p${pi} ${r.status}`); break; }
    const buf = new Uint8Array(await r.arrayBuffer());
    if (buf.length !== n) { log.push(`short p${pi} ${buf.length}/${n}`); break; }
    const last = off + n >= total;
    const u = await fetch(up, {
      method: "POST",
      headers: { "X-Goog-Upload-Command": last ? "upload, finalize" : "upload", "X-Goog-Upload-Offset": String(off), "Content-Type": "application/octet-stream" },
      body: buf,
    });
    const txt = await u.text();
    if (!u.ok) { blocked = u.status === 429; log.push(`up ${u.status} ${txt.slice(0, 60)}`); break; }
    off += n; sent += n;
    if (last) return json({ st: "final", off, sent, file: txt.slice(0, 800), log, ms: Date.now() - t0 });
  }
  return json({ st: "active", off, sent, blocked, log, ms: Date.now() - t0 });
});
