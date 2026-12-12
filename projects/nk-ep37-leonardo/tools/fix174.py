#!/usr/bin/env python3
"""Picture 174 (a young hand folding a letter) came back with lines of handwriting on the inner side of the sheet, against the
rule 'no writing in generated pictures'. This wipes the ink strokes inside the written face only (a grey closing: maximum
then minimum filter, which removes thin dark strokes and keeps the shading of the paper), feathered at the edge.
  $PY tools/fix174.py     out/orig/174.jpg -> out/raw/174.jpg      (the untouched picture stays as out/orig/174.jpg)"""
from PIL import Image, ImageDraw, ImageFilter
import random
im = Image.open("out/orig/174.jpg").convert("RGB")
S = [(228,446),(300,425),(400,383),(500,343),(600,288),(700,243),(800,233),(900,238),(1000,248),(1066,275),(1056,402),(1000,444),(900,484),(800,508),(700,514),(500,504),(236,494)]
P = [(560 + x / 3, 400 + y / 3) for x, y in S]
x0, y0, x1, y1 = 600, 440, 960, 600
c = im.crop((x0, y0, x1, y1))
f = c.filter(ImageFilter.MaxFilter(29)).filter(ImageFilter.MinFilter(29)).filter(ImageFilter.GaussianBlur(4))
random.seed(174); px = f.load()
for y in range(f.size[1]):
    for x in range(f.size[0]):
        g = random.gauss(0, 2.2); r, gg, b = px[x, y]; px[x, y] = (int(max(0, min(255, r + g))), int(max(0, min(255, gg + g))), int(max(0, min(255, b + g))))
m = Image.new("L", c.size, 0); ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in P], fill=255)
m = m.filter(ImageFilter.GaussianBlur(1.6))
c.paste(f, (0, 0), m); im.paste(c, (x0, y0)); im.save("out/raw/174.jpg", quality=95)
print("174 written face wiped")
