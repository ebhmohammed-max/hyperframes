#!/usr/bin/env python3
"""Contact sheet + 1920x1080 film copies.  python tools/sheet.py 1 10  -> out/sheets/sheet_001_010.jpg, out/img/NNN.jpg"""
import sys, os
from PIL import Image, ImageDraw
a, b = int(sys.argv[1]), int(sys.argv[2])
os.makedirs("out/sheets", exist_ok=True); os.makedirs("out/img", exist_ok=True)
cols = 5; tw, th = 384, 216
rows = (b - a + 1 + cols - 1) // cols
S = Image.new("RGB", (cols * tw, rows * th), (20, 20, 20)); d = ImageDraw.Draw(S)
# pictures that came back upright: top edge of the 16:9 window, chosen by hand (108: the dog and the hands, not the face)
TOP = {}
# pictures whose subject came out too small: a 16:9 window of the raw picture (left, top, right, bottom), chosen by hand
CROP = {
    12: (0, 200, 960, 740),   # EP46 old_foundation: the right third came back as a modern dig (tent, wheelbarrow, buckets)
    19: (0, 150, 950, 684),   # EP46 gully: a crouching figure in modern-looking clothes at the right
}
for i, n in enumerate(range(a, b + 1)):
    p = f"out/raw/{n:03d}.jpg"
    if not os.path.exists(p): print("missing", n); continue
    im = Image.open(p).convert("RGB")
    # trim baked-in black bars (rows / columns that are almost black)
    g = im.convert("L"); gw, gh = g.size
    rows = list(g.resize((1, gh)).getdata()); colsm = list(g.resize((gw, 1)).getdata())
    t = next((k for k, v in enumerate(rows) if v > 6), 0); bt = next((k for k, v in enumerate(reversed(rows)) if v > 6), 0)
    lf = next((k for k, v in enumerate(colsm) if v > 6), 0); rt = next((k for k, v in enumerate(reversed(colsm)) if v > 6), 0)
    if max(t, bt) >= 10 or max(lf, rt) >= 10:  # EP46: 016, 028 and 030 came back with bars of exactly 12 px
        print("trim", n, t, bt, lf, rt); im = im.crop((lf + (2 if lf else 0), t + (2 if t else 0), gw - rt - (2 if rt else 0), gh - bt - (2 if bt else 0)))
    if n in CROP: im = im.crop(CROP[n])
    w, h = im.size
    if i == 0: print("size", w, h, os.path.getsize(p))
    # centre-crop to 16:9, 1920x1080
    if w / h > 16 / 9: nw = int(h * 16 / 9); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else: nh = int(w * 9 / 16); top = min(TOP.get(n, (h - nh) // 2), h - nh); im = im.crop((0, top, w, top + nh))
    im = im.resize((1920, 1080), Image.LANCZOS)
    im.save(f"out/img/{n:03d}.jpg", quality=84)
    t = im.resize((tw, th), Image.LANCZOS)
    S.paste(t, ((i % cols) * tw, (i // cols) * th))
    d.rectangle([(i % cols) * tw, (i // cols) * th, (i % cols) * tw + 40, (i // cols) * th + 18], fill=(0, 0, 0))
    d.text(((i % cols) * tw + 4, (i // cols) * th + 3), f"{n:03d}", fill=(255, 220, 120))
S.save(f"out/sheets/sheet_{a:03d}_{b:03d}.jpg", quality=80)
