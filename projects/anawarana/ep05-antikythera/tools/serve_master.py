#!/usr/bin/env python3
"""Serves the EP03 master with HTTP Range support so it can be watched and scrubbed in a browser."""
import http.server
import os
import re
import socketserver

FILE = "/home/user/hyperframes/projects/anawarana/ep05-antikythera/out/final/EP05_Antikythera_FULL_1080p.mp4"
NAME = os.path.basename(FILE)
SIZE = os.path.getsize(FILE)

PAGE = f"""<!doctype html>
<html><head><meta charset="utf-8"><title>EP05 — full-quality master</title>
<style>
  body{{margin:0;background:#0d0b09;color:#e8e0d2;font:16px/1.5 system-ui,sans-serif}}
  .wrap{{max-width:1280px;margin:0 auto;padding:28px 20px 60px}}
  h1{{font-size:20px;font-weight:600;margin:0 0 4px}}
  p{{color:#a89c88;margin:0 0 18px;font-size:14px}}
  video{{width:100%;background:#000;border-radius:4px}}
  code{{color:#c9a962}}
</style></head>
<body><div class="wrap">
<h1>නාස්කා රේඛා — EP03 master</h1>
<p>1920×1080 · 30 fps · 8:10 · −13.9 LUFS · md5 <code>0367a587d6f586a85362f23c7815bd21</code></p>
<video src="/{NAME}" controls preload="metadata"></video>
<p style="margin-top:16px">Direct file: <a style="color:#c9a962" href="/{NAME}">/{NAME}</a> ({SIZE:,} bytes)</p>
</div></body></html>"""


class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version = "ep03/1.0"

    def log_message(self, *a):
        pass

    def _file(self, head_only=False):
        start, end, status = 0, SIZE - 1, 200
        rng = self.headers.get("Range")
        if rng:
            m = re.match(r"bytes=(\d*)-(\d*)$", rng.strip())
            if m:
                if m.group(1):
                    start = int(m.group(1))
                    if m.group(2):
                        end = min(int(m.group(2)), SIZE - 1)
                elif m.group(2):
                    start = max(0, SIZE - int(m.group(2)))
                if start <= end:
                    status = 206
                else:
                    self.send_response(416)
                    self.send_header("Content-Range", f"bytes */{SIZE}")
                    self.end_headers()
                    return
        length = end - start + 1
        self.send_response(status)
        self.send_header("Content-Type", "video/mp4")
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(length))
        self.send_header("Cache-Control", "no-store")
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{SIZE}")
        self.end_headers()
        if head_only:
            return
        with open(FILE, "rb") as f:
            f.seek(start)
            left = length
            while left > 0:
                buf = f.read(min(1 << 19, left))
                if not buf:
                    break
                try:
                    self.wfile.write(buf)
                except (BrokenPipeError, ConnectionResetError):
                    return
                left -= len(buf)

    def do_HEAD(self):
        self._route(head_only=True)

    def do_GET(self):
        self._route(head_only=False)

    def _route(self, head_only):
        path = self.path.split("?")[0]
        if path in ("/", "/index.html"):
            body = PAGE.encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if not head_only:
                self.wfile.write(body)
        elif path == f"/{NAME}":
            self._file(head_only)
        else:
            self.send_response(404)
            self.send_header("Content-Length", "0")
            self.end_headers()


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with Server(("0.0.0.0", 8099), Handler) as httpd:
        print(f"serving {NAME} ({SIZE:,} bytes) on 0.0.0.0:8099", flush=True)
        httpd.serve_forever()
