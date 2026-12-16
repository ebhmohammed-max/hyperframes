// Local HTTPS registry bridge for HyperFrames.
// Serves /home/user/hyperframes/registry over https://localhost:8788 so
// `npx hyperframes add / catalog` work inside the sandbox (raw.githubusercontent.com
// and static.heygen.ai are blocked here). Item manifests are rewritten on the fly
// to strip `file.url` CDN entries so every file resolves from the local repo.
import { createServer } from "node:https";
import { readFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const ROOT = "/home/user/hyperframes/registry";
const PORT = 8788;

const MIME = {
  ".json": "application/json",
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".md": "text/markdown",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
};

const server = createServer(
  {
    key: readFileSync("/home/user/.video-tools/registry-bridge/registry-bridge.key"),
    cert: readFileSync("/home/user/.video-tools/registry-bridge/registry-bridge.crt"),
  },
  (req, res) => {
    const url = new URL(req.url ?? "/", "https://localhost");
    const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
    const filePath = join(ROOT, rel);
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403).end("forbidden");
      return;
    }
    let body;
    try {
      body = readFileSync(filePath);
    } catch {
      res.writeHead(404).end(`not found: ${rel}`);
      return;
    }
    const isItemManifest = /\/registry-item\.json$/.test(rel);
    if (isItemManifest) {
      try {
        const manifest = JSON.parse(body.toString("utf8"));
        let rewritten = 0;
        for (const file of manifest.files ?? []) {
          if (file.url) {
            delete file.url;
            rewritten += 1;
          }
        }
        if (rewritten) {
          console.log(`[registry-bridge] rewrote ${rewritten} CDN file entries in ${rel}`);
          body = Buffer.from(JSON.stringify(manifest, null, 2));
        }
      } catch (err) {
        console.error(`[registry-bridge] manifest rewrite failed for ${rel}:`, err.message);
      }
    }
    res.writeHead(200, {
      "content-type": MIME[extname(rel)] ?? "application/octet-stream",
      "content-length": body.length,
    });
    res.end(body);
  },
);

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[registry-bridge] serving ${ROOT} at https://localhost:${PORT}`);
});
