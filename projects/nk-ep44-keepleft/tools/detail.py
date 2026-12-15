#!/usr/bin/env python3
"""Details of reproductions (look D): a 16:9 window of the source file fills the frame -> out/raw/NNN.jpg, 1920x1080.
   $PY tools/detail.py     rows of shots/details.tsv: n, src (file in works/src/), cx, cy (centre of the window, 0..1), w (its width, 0..1)
Nothing is drawn on the work; the window is only a closer look at part of it."""
import csv
from PIL import Image
for r in csv.DictReader(open("shots/details.tsv", encoding="utf8"), delimiter="\t"):
    im = Image.open("works/src/" + r["src"]).convert("RGB"); W, H = im.size
    w = float(r["w"]) * W; h = w * 9 / 16
    x = min(max(float(r["cx"]) * W - w / 2, 0), W - w); y = min(max(float(r["cy"]) * H - h / 2, 0), H - h)
    im.crop((int(x), int(y), int(x + w), int(y + h))).resize((1920, 1080), Image.LANCZOS).save(f"out/raw/{int(r['n']):03d}.jpg", quality=92)
    print(r["n"], r["src"], f"{int(w)}x{int(h)} -> 1920x1080 (x{1920 / w:.2f})")
