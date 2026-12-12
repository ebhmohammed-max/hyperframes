#!/usr/bin/env python3
"""Crop the paper margin that painted plates (look P) come back with.
  $PY tools/trim.py 78 80        prints the margin found on each side (left, top, right, bottom) and crops out/raw/NNN.jpg in place
  $PY tools/trim.py -n 78        only prints
The margin is the run of columns or rows at an edge that are mostly paper-coloured (cream). The crop keeps 16:9 and is
scaled to 1376x768 (a picture can come back wider than 16:9; the film would cut its sides anyway). Look at the result on the batch sheet: a plate whose painted sky is cream can fool it."""
import sys
import numpy as np
from PIL import Image

dry = "-n" in sys.argv
PAPER = np.array([232, 214, 172])

def margin(frac):
    m = 0
    for i in range(min(110, len(frac))):
        if frac[i] > 0.8: m = i + 1
        elif i - m > 14: break
    return m + 6 if m else 0

for n in [int(x) for x in sys.argv[1:] if x.isdigit()]:
    p = f"out/raw/{n:03d}.jpg"
    im = Image.open(p).convert("RGB"); a = np.asarray(im).astype(int); H, W, _ = a.shape
    close = np.abs(a - PAPER).sum(2) < 90
    cf, rf = close.mean(0), close.mean(1)
    l, r, t, b = margin(cf), margin(cf[::-1]), margin(rf), margin(rf[::-1])
    print(n, "margins l,t,r,b:", l, t, r, b)
    if dry or not (l or r or t or b): continue
    w, h = W - l - r, H - t - b
    if w / h > 16 / 9: nw = round(h * 16 / 9); l += (w - nw) // 2; w = nw
    else: nh = round(w * 9 / 16); t += (h - nh) // 2; h = nh
    im.crop((l, t, l + w, t + h)).resize((1376, 768), Image.LANCZOS).save(p, quality=93)  # always 16:9, whatever shape came back
    print("  cropped to", (l, t, l + w, t + h))
