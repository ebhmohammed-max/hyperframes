#!/usr/bin/env python3
"""Normalise the picture plates so the set stays small enough to persist.

    PYTHONPATH=/tmp/pylibs python3 shots/ingest.py [shared/plates]

Every *.jpg in the folder is re-encoded at most 1920 px wide, quality 86, 4:2:0,
progressive — the film frame is 1920x1080 with a 2.2:1 crop, so nothing on screen
loses detail. Run it after each batch of generated plates; it is idempotent.
"""
import io, os, sys

from PIL import Image

MAXW, Q = 1920, 86
d = sys.argv[1] if len(sys.argv) > 1 else "shared/plates"
files = sorted(f for f in os.listdir(d) if f.lower().endswith(".jpg"))
tot = 0
for f in files:
    p = os.path.join(d, f)
    before = os.path.getsize(p)
    im = Image.open(p).convert("RGB")
    if im.width > MAXW:
        im = im.resize((MAXW, round(im.height * MAXW / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=Q, optimize=True, progressive=True, subsampling=0)
    data = buf.getvalue()
    if len(data) < before or im.width != Image.open(p).width:
        open(p, "wb").write(data)
    tot += os.path.getsize(p)
    print(f"{f} {im.width}x{im.height} {before // 1024}K -> {os.path.getsize(p) // 1024}K")
print(f"{len(files)} plates, {tot / 1e6:.1f} MB total")
