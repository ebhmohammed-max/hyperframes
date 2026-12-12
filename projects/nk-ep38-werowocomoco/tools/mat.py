#!/usr/bin/env python3
"""Reproductions (look W: maps, book pages, drawings of the time, museum objects, photographs of the place) -> out/raw/NNN.jpg, 1920x1080, the whole work on a dark mat.
  $PY tools/mat.py            every row of shots/works.tsv whose source file is in works/src/
  $PY tools/mat.py 12 21      only these picture numbers
A work is never cropped into (a tall panel or a notebook page keeps its shape) and nothing is drawn on it; the 'crop' column only
cuts away a frame, a wall or a white border around the work in the file that was found. The work sits in the upper part of the band the film
shows (the film covers 104 px at top and bottom, and the captions take the lowest 150 px of the band): a box of 1660x676 whose centre is
at y = 458, so that no caption is ever written over the work, also when the camera breathes 4% (film/gen.mjs, WMOVES). The mat is the work itself, blurred and darkened, never darker than the level
tools/sheet.py takes for a black bar. works/src/ is not in git (it is in the EP38_works_src zip on Drive)."""
import sys, os, csv
from PIL import Image, ImageFilter, ImageDraw, ImageEnhance
only = {int(x) for x in sys.argv[1:]}
BOXW, BOXH, MAXUP, CY = 1660, 676, 2.4, 458
rows = list(csv.DictReader(open("shots/works.tsv", encoding="utf8"), delimiter="\t"))
os.makedirs("out/raw", exist_ok=True)
for r in rows:
    n = int(r["n"])
    if only and n not in only: continue
    p = "works/src/" + r["src"]
    if not r["src"] or not os.path.exists(p): print(f"{n:03d} no source file yet"); continue
    im = Image.open(p)
    try: im.seek(0)
    except Exception: pass
    im = im.convert("RGB"); w, h = im.size
    if r["crop"] not in ("", "-"):
        l, t, rr, b = [float(x) for x in r["crop"].split(",")]
        im = im.crop((int(l * w), int(t * h), int(rr * w), int(b * h))); w, h = im.size
    s = min(BOXW / w, BOXH / h, MAXUP); nw, nh = int(w * s), int(h * s)
    work = im.resize((nw, nh), Image.LANCZOS)
    bg = im.resize((1920, 1080), Image.BILINEAR).filter(ImageFilter.GaussianBlur(70))
    bg = ImageEnhance.Color(bg).enhance(0.45); bg = ImageEnhance.Brightness(bg).enhance(0.26)
    bg = Image.blend(bg, Image.new("RGB", (1920, 1080), (34, 29, 24)), 0.45)
    bg = Image.eval(bg, lambda v: max(v, 14))
    x, y = (1920 - nw) // 2, CY - nh // 2
    sh = Image.new("L", (1920, 1080), 0); ImageDraw.Draw(sh).rectangle([x - 6, y + 4, x + nw + 6, y + nh + 16], fill=150)
    sh = sh.filter(ImageFilter.GaussianBlur(18)); bg = Image.composite(Image.new("RGB", (1920, 1080), (14, 12, 10)), bg, sh)
    bg.paste(work, (x, y))
    bg.save(f"out/raw/{n:03d}.jpg", quality=92)
    print(f"{n:03d} {r['src']} {w}x{h} -> {nw}x{nh} (x{s:.2f})" + ("  LOW RESOLUTION" if s > 1.5 else ""))
