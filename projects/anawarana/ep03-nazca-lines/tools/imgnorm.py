#!/usr/bin/env python3
"""imgnorm.py — normalise AI stills to exactly 1920x1080: centre-crop to 16:9, Lanczos, light unsharp.
The image tool returns 1376x768; the renderer expects full-frame plates and an unsharpened upscale
looks soft under grain.   PYTHONPATH=/tmp/pylibs python3 tools/imgnorm.py shared/img/*.jpg"""
import sys
from PIL import Image, ImageFilter
W, H = 1920, 1080
for p in sys.argv[1:]:
    im = Image.open(p).convert("RGB"); w, h = im.size
    if w / h > W / H:
        nw = int(round(h * W / H)); x0 = (w - nw) // 2; im = im.crop((x0, 0, x0 + nw, h))
    else:
        nh = int(round(w * H / W)); y0 = (h - nh) // 2; im = im.crop((0, y0, w, y0 + nh))
    im = im.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2, percent=55, threshold=3))
    im.save(p, quality=92, optimize=True); print(p, w, h, "->", W, H)
