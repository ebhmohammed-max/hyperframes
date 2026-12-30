// A small page to watch and download the joined film while the work machine is alive (used when the Drive account was full).
//   node tools/serve.mjs [port]     serves out/final/*.mp4 with byte ranges, so the player can seek
import http from "node:http";
import { createReadStream, statSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "out", "final"), PORT = +(process.argv[2] || 8052);
const films = () => readdirSync(DIR).filter((f) => f.endsWith(".mp4"));
http.createServer((req, res) => {
  const name = decodeURIComponent((req.url || "/").split("?")[0].slice(1));
  if (!name) {
    const fs = films(), f = fs.find((x) => x.includes("FULL")) || fs[0];
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    return res.end(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EP52 · திறக்க முடியாத இயந்திரம்</title>
<body style="margin:0;background:#0a0e12;color:#e9eef0;font:16px/1.5 system-ui,sans-serif"><div style="max-width:1100px;margin:0 auto;padding:24px">
<h1 style="font-size:22px;margin:0 0 4px">EP52 · திறக்க முடியாத இயந்திரம் · ஆன்டிகிதேரா: நாலு பார்வை</h1>
<p style="margin:0 0 16px;color:#9fb0b6">The finished film, 1080p, 10 min 13 s. This page lives only while the work session is open: download the file to keep it.</p>
<video controls preload="metadata" style="width:100%;background:#000;border-radius:10px" src="${encodeURIComponent(f)}"></video>
<p><a download href="${encodeURIComponent(f)}" style="display:inline-block;margin-top:12px;padding:10px 18px;border-radius:8px;background:#5bd6bb;color:#06211c;font-weight:700;text-decoration:none">Download ${f} (${Math.round(statSync(join(DIR, f)).size / 1048576)} MB)</a></p></div></body>`);
  }
  if (!films().includes(name)) { res.writeHead(404); return res.end("not found"); }
  const p = join(DIR, name), size = statSync(p).size, m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
  if (m) {
    const a = m[1] ? +m[1] : size - +m[2], b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    res.writeHead(206, { "content-type": "video/mp4", "accept-ranges": "bytes", "content-range": `bytes ${a}-${b}/${size}`, "content-length": b - a + 1 });
    return createReadStream(p, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { "content-type": "video/mp4", "accept-ranges": "bytes", "content-length": size });
  createReadStream(p).pipe(res);
}).listen(PORT, "0.0.0.0", () => console.log("film page on port " + PORT));
