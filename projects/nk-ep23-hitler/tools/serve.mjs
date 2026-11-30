// Serve the joined film from out/final/ for download through the live preview (the file is too big for the Drive connection).
//   node tools/serve.mjs [port]      → http://0.0.0.0:8080/   (page with a player and a download button)
// Range requests are supported, so the player can seek and an interrupted download can resume.
import { createServer } from "node:http";
import { createReadStream, statSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "out", "final");
const FILE = "EP23_Hitler_FULL_1080p.mp4";
const PORT = Number(process.argv[2] || 8080);
const path = join(ROOT, FILE);

const page = (size) => `<!doctype html>
<html lang="ta"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>EP23 · ஹிட்லர்: வீடில்லாதவனில் இருந்து ராட்சசன் வரை</title>
<style>
  body { margin: 0; background: #0b0d12; color: #e9e4d8; font: 16px/1.5 system-ui, "Noto Sans Tamil", sans-serif; }
  main { max-width: 1100px; margin: 0 auto; padding: 28px 20px 48px; }
  h1 { font-size: 26px; margin: 0 0 4px; } p { margin: 6px 0; color: #b9b3a6; }
  video { width: 100%; aspect-ratio: 16 / 9; background: #000; border-radius: 8px; margin: 18px 0; }
  a.btn { display: inline-block; background: #d8b46a; color: #14110a; font-weight: 700; padding: 14px 26px; border-radius: 8px; text-decoration: none; font-size: 18px; }
  code { background: #171b24; padding: 2px 6px; border-radius: 4px; }
</style></head><body><main>
  <h1>ஹிட்லர்: வீடில்லாதவனில் இருந்து ராட்சசன் வரை</h1>
  <p>நிலவன் கதைகள் · EP23 · 1920×1080 · 30 fps · 104 min 30 s · ${(size / 1e9).toFixed(2)} GB</p>
  <video controls preload="metadata" src="/video"></video>
  <p><a class="btn" href="/download" download="${FILE}">Download the full film (${(size / 1e9).toFixed(2)} GB)</a></p>
  <p>File name: <code>${FILE}</code>. This link works only while this workspace is running: download the file and keep your own copy.</p>
</main></body></html>`;

createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (!existsSync(path)) { res.writeHead(503, { "content-type": "text/plain; charset=utf-8" }); return res.end("The film file is not in out/final/ yet."); }
  const size = statSync(path).size;
  if (url.pathname === "/" || url.pathname === "/index.html") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    return res.end(page(size));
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
