#!/usr/bin/env python3
"""imgderive.py — a new 1920x1080 still from a crop of an existing one (no generation budget spent).
   PYTHONPATH=/tmp/pylibs python3 tools/imgderive.py shared/img/src.jpg shared/img/dst.jpg cx cy zoom
   cx, cy = fractional centre of the crop (0-1); zoom 1.0 = whole frame … 2.2 = a tight detail."""
import sys
from PIL import Image, ImageFilter
src, dst, cx, cy, zoom = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5])
W, H = 1920, 1080
im = Image.open(src).convert("RGB"); w, h = im.size
cw, ch = w / zoom, h / zoom
if cw / ch > W / H: ch = cw * H / W
else: cw = ch * W / H
x0 = min(max(cx * w - cw / 2, 0), w - cw); y0 = min(max(cy * h - ch / 2, 0), h - ch)
crop = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.LANCZOS)
crop = crop.filter(ImageFilter.UnsharpMask(radius=1.2, percent=55, threshold=3))
crop.save(dst, quality=92, optimize=True); print(dst, "<-", src, "zoom", zoom)
