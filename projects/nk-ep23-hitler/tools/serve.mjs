// Serve the joined film from out/final/ for download through the live preview (the file is too big for the Drive connection).
//   node tools/serve.mjs [port]      → http://0.0.0.0:8080/   (page with a player and a download button)
// Range requests are supported, so the player can seek and an interrupted download can resume.
import { createServer } from "node:http";
import { createReadStream, statSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "out", "final");
const FILE = "EP23_Hitler_FULL_1080p.mp4";
const PORT = Number(process.argv[2] || 8080);
const path = join(ROOT, FILE);
// Google Drive hand-over: the sandbox cannot reach Google and the Drive connection takes at most 100 MB a file, so the page can
// relay the film from here to Drive through the viewer's browser. out/final/drive_session.json (not in Git) holds the one-time
// upload address from the connector tool initiate_resumable_upload: {"session_uri": "...", "folder": "https://drive.google.com/..."}.
// SESSION_OVERRIDE=<url> is for testing against tools' mock.
const session = () => {
  if (process.env.SESSION_OVERRIDE) return { session_uri: process.env.SESSION_OVERRIDE, folder: "#" };
  try { return JSON.parse(readFileSync(join(ROOT, "drive_session.json"), "utf8")); } catch { return null; }
};

const page = (size, S) => `<!doctype html>
<html lang="ta"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>EP23 · ஹிட்லர்: வீடில்லாதவனில் இருந்து ராட்சசன் வரை</title>
<style>
  body { margin: 0; background: #0b0d12; color: #e9e4d8; font: 16px/1.5 system-ui, "Noto Sans Tamil", sans-serif; }
  main { max-width: 1100px; margin: 0 auto; padding: 28px 20px 48px; }
  h1 { font-size: 26px; margin: 0 0 4px; } p { margin: 6px 0; color: #b9b3a6; }
  video { width: 100%; aspect-ratio: 16 / 9; background: #000; border-radius: 8px; margin: 18px 0; }
  a.btn { display: inline-block; background: #d8b46a; color: #14110a; font-weight: 700; padding: 14px 26px; border-radius: 8px; text-decoration: none; font-size: 18px; }
  code { background: #171b24; padding: 2px 6px; border-radius: 4px; }
  h2 { font-size: 20px; margin: 34px 0 4px; } button.btn { border: 0; cursor: pointer; font-family: inherit; } button.btn:disabled { opacity: .5; cursor: default; }
  progress { width: 100%; height: 14px; }
</style></head><body><main>
  <h1>ஹிட்லர்: வீடில்லாதவனில் இருந்து ராட்சசன் வரை</h1>
  <p>நிலவன் கதைகள் · EP23 · 1920×1080 · 30 fps · 104 min 30 s · ${(size / 1e9).toFixed(2)} GB</p>
  <video controls preload="metadata" src="/video"></video>
  <p><a class="btn" href="/download" download="${FILE}">Download the full film (${(size / 1e9).toFixed(2)} GB)</a></p>
  <p>File name: <code>${FILE}</code>. This link works only while this workspace is running: download the file and keep your own copy.</p>
  ${S ? `<section id="gd">
    <h2>Send it to Google Drive</h2>
    <p>This sends the film from this page straight into your EP23 Drive folder. It passes through your browser, so keep this tab open until it says “Done” (it uses about ${(size / 1e9).toFixed(1)} GB of data down and the same up).</p>
    <p><button id="gdb" class="btn">Upload to my Google Drive</button></p>
    <progress id="gdp" max="${size}" value="0" hidden></progress>
    <p id="gds"></p>
  </section>
  <script>
  (() => {
    const S = ${JSON.stringify(S.session_uri)}, FOLDER = ${JSON.stringify(S.folder || "")}, SIZE = ${size}, CHUNK = 16 * 1024 * 1024; // a multiple of 256 KiB
    const $ = (id) => document.getElementById(id), say = (t) => { $("gds").innerHTML = t; };
    const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const gb = (n) => (n / 1e9).toFixed(2);
    // where the upload stands: { mode, off, done, file }. Two dialects of Google's resumable upload are tried.
    async function probe() {
      try {
        const r = await fetch(S, { method: "POST", headers: { "X-Goog-Upload-Command": "query" } });
        const st = r.headers.get("X-Goog-Upload-Status"), got = Number(r.headers.get("X-Goog-Upload-Size-Received") || 0);
        if (r.ok || st) return { mode: "x", off: got, done: st === "final", known: st != null };
      } catch (e) { /* blocked or offline: try the other dialect */ }
      try {
        const r = await fetch(S, { method: "PUT", headers: { "Content-Range": "bytes */" + SIZE } });
        if (r.status === 200 || r.status === 201) return { mode: "std", off: SIZE, done: true, file: await r.json().catch(() => null), known: true };
        if (r.status === 308) { const m = /bytes=0-(\\d+)/.exec(r.headers.get("Range") || ""); return { mode: "std", off: m ? Number(m[1]) + 1 : 0, done: false, known: r.headers.get("Range") != null }; }
      } catch (e) { /* blocked */ }
      return null;
    }
    async function send(mode, off, blob) {
      const end = off + blob.size, last = end === SIZE;
      const r = mode === "x"
        ? await fetch(S, { method: "POST", headers: { "X-Goog-Upload-Command": last ? "upload, finalize" : "upload", "X-Goog-Upload-Offset": String(off) }, body: blob })
        : await fetch(S, { method: "PUT", headers: { "Content-Range": "bytes " + off + "-" + (end - 1) + "/" + SIZE }, body: blob });
      if (!(r.ok || r.status === 308)) throw new Error("Drive answered " + r.status);
      return last ? await r.json().catch(() => ({})) : null;
    }
    async function run() {
      $("gdb").disabled = true; $("gdp").hidden = false; say("Checking the connection to Google Drive…");
      let st = await probe();
      if (!st) return fail("Your browser was not allowed to reach the Drive upload address from this page.");
      let file = st.file || null, off = st.off, t0 = Date.now(), sent0 = off, errs = 0;
      while (!st.done && off < SIZE) {
        try {
          const end = Math.min(off + CHUNK, SIZE);
          const part = await fetch("/video", { headers: { Range: "bytes=" + off + "-" + (end - 1) } });
          if (part.status !== 206) throw new Error("could not read the film from the workspace (" + part.status + ")");
          const blob = await part.blob();
          if (blob.size !== end - off) throw new Error("short read from the workspace");
          file = await send(st.mode, off, blob);
          off = end; errs = 0; $("gdp").value = off;
          const rate = (off - sent0) / Math.max(1, (Date.now() - t0) / 1000), left = (SIZE - off) / Math.max(1, rate);
          say("Uploading… " + gb(off) + " of " + gb(SIZE) + " GB (" + Math.round(off / SIZE * 100) + "%), about " + Math.max(1, Math.round(left / 60)) + " min left. Keep this tab open.");
        } catch (e) {
          if (++errs > 6) return fail("The upload stopped after several tries (" + e.message + "). Press the button to continue where it stopped.", true);
          say("Connection hiccup (" + e.message + "), trying again…"); await sleep(2000 * errs);
          const again = await probe();
          if (again) { st = again; if (again.known || again.done) off = again.off; if (again.file) file = again.file; }
        }
      }
      $("gdp").value = SIZE;
      const link = file && file.id ? "https://drive.google.com/file/d/" + file.id + "/view" : FOLDER;
      say("<b>Done.</b> The film is in your Drive: <a href='" + link + "' target='_blank' rel='noopener' style='color:#d8b46a'>" + link + "</a>");
    }
    function fail(msg, again) {
      say("<b>Could not upload from this page.</b> " + msg + (again ? "" : " Use the Download button above, then drag the file into your <a href='" + FOLDER + "' target='_blank' rel='noopener' style='color:#d8b46a'>EP23 Drive folder</a>."));
      $("gdb").disabled = false;
    }
    $("gdb").addEventListener("click", run);
  })();
  </script>` : ""}
</main></body></html>`;

createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (!existsSync(path)) { res.writeHead(503, { "content-type": "text/plain; charset=utf-8" }); return res.end("The film file is not in out/final/ yet."); }
  const size = statSync(path).size;
  if (url.pathname === "/" || url.pathname === "/index.html") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    return res.end(page(size, session()));
  }
  if (url.pathname === "/video" || url.pathname === "/download" || url.pathname === "/" + FILE) {
    const head = { "content-type": "video/mp4", "accept-ranges": "bytes", "cache-control": "no-store" };
    if (url.pathname !== "/video") head["content-disposition"] = `attachment; filename="${FILE}"`;
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    let start = 0, end = size - 1, code = 200;
    if (m && (m[1] || m[2])) {
      if (m[1]) { start = Number(m[1]); if (m[2]) end = Math.min(Number(m[2]), size - 1); }
      else { start = Math.max(0, size - Number(m[2])); }
      if (start > end || start >= size) { res.writeHead(416, { "content-range": `bytes */${size}` }); return res.end(); }
      code = 206; head["content-range"] = `bytes ${start}-${end}/${size}`;
    }
    head["content-length"] = end - start + 1;
    res.writeHead(code, head);
    if (req.method === "HEAD") return res.end();
    const s = createReadStream(path, { start, end });
    s.on("error", () => res.destroy());
    res.on("close", () => s.destroy());
    return s.pipe(res);
  }
  res.writeHead(404, { "content-type": "text/plain" }); res.end("not found");
}).listen(PORT, "0.0.0.0", () => console.log(`serving ${FILE} on http://0.0.0.0:${PORT}/`));
