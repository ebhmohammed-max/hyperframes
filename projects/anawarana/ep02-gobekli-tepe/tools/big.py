#!/usr/bin/env python3
"""big.py <video> <out.jpg> — 3×2 contact sheet of six 640 px frames from a render (Nilavan system)."""
import sys, subprocess, os, io
from PIL import Image, ImageDraw
v, out = sys.argv[1], sys.argv[2]
FF = os.environ.get("HYPERFRAMES_FFMPEG_PATH", "ffmpeg")
# probe duration, take frames at 8%, 24%, 40%, 56%, 72%, 88%
d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v],
                         capture_output=True, text=True).stdout.strip())
ts = [round(d * f, 2) for f in (0.08, 0.24, 0.40, 0.56, 0.72, 0.88)]
ims = []
for t in ts:
    raw = subprocess.run([FF, "-v", "error", "-ss", str(t), "-i", v, "-frames:v", "1",
                          "-vf", "scale=640:360", "-f", "image2pipe", "-vcodec", "mjpeg", "-q:v", "3", "-"],
                         capture_output=True).stdout
    ims.append(Image.open(io.BytesIO(raw)).convert("RGB"))
S = Image.new("RGB", (3 * 640, 2 * 360), (10, 10, 10))
d2 = ImageDraw.Draw(S)
for i, im in enumerate(ims):
    x, y = (i % 3) * 640, (i // 3) * 360
    S.paste(im, (x, y))
    d2.rectangle([x, y, x + 74, y + 20], fill=(0, 0, 0))
    d2.text((x + 5, y + 4), f"{ts[i]:.1f}s", fill=(255, 220, 120))
S.save(out, quality=85)
print("SHEET", out, "frames:", " ".join(str(t) for t in ts))
