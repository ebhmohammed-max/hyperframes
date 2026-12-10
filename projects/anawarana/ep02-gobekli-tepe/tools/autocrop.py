#!/usr/bin/env python3
"""Trim baked-in near-black borders (pillarbox/letterbox bars) from generated stills.
Run from the project folder:  $PY tools/autocrop.py
In-place, only on files that actually have a flat near-black border of at least 8 px; a border
row/column must be both dark (mean luma < 18) and flat (stdev < 10) so dark scene edges are
never clipped. At most one third of any dimension may be removed. Prints a report."""
import glob, sys
import numpy as np
from PIL import Image

def border_len(vals):  # vals = row or column stats from the edge inward
    n = 0
    for mean, std in vals:
        if mean < 18 and std < 10: n += 1
        else: break
    return n

def trim(path):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(np.float32)
    luma = a.mean(axis=2)
    h, w = luma.shape
    top = border_len([(luma[i].mean(), luma[i].std()) for i in range(h)])
    bot = border_len([(luma[h - 1 - i].mean(), luma[h - 1 - i].std()) for i in range(h)])
    left = border_len([(luma[:, j].mean(), luma[:, j].std()) for j in range(w)])
    right = border_len([(luma[:, w - 1 - j].mean(), luma[:, w - 1 - j].std()) for j in range(w)])
    top = min(top, h // 3); bot = min(bot, h // 3)
    left = min(left, w // 3); right = min(right, w // 3)
    if top < 8 and bot < 8 and left < 8 and right < 8:
        return None
    box = (left, top, w - right, h - bot)
    im.crop(box).save(path, quality=95)
    return (w, h, box[2] - box[0], box[3] - box[1], top, right, bot, left)

files = sorted(glob.glob("shots/*.jpg"))
if not files:
    print("no stills found"); sys.exit(0)
changed = 0
for f in files:
    r = trim(f)
    if r:
        changed += 1
        w, h, nw, nh, t, ri, b, l = r
        print(f"{f}: {w}x{h} -> {nw}x{nh} (trim t={t} r={ri} b={b} l={l})")
print(f"{changed} of {len(files)} stills trimmed")
