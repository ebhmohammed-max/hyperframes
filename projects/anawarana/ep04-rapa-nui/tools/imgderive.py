#!/usr/bin/env python3
"""Derive extra stills from an existing one — a new shot without a generation call.

The generator is capped at 10 images per turn; a detail of a still already in the film (the hands,
the rope, the stones) is a different shot to the eye and costs nothing. Crops around a fractional
centre (0-1, 0-1) with a zoom of 1.0-2.2, then resizes to 1920x1080 with the same sharpening as
`imgnorm.py`.

  python3 tools/imgderive.py shared/img/n05-01.jpg shared/img/n05-04.jpg 0.32 0.61 1.7
  python3 tools/imgderive.py --all            # derive two details from every still
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "shared" / "img"
W, H = 1920, 1080

# (fractional centre x, y, zoom) — read as "camera moves in on this part of the frame"
RECIPES = [
    (0.30, 0.62, 1.65),
    (0.68, 0.38, 1.95),
]


def derive(src: Path, dst: Path, cx: float, cy: float, zoom: float) -> None:
    im = Image.open(src).convert("RGB")
    ow, oh = im.size
    cw, ch = int(ow / zoom), int(oh / zoom)
    x0 = max(0, min(ow - cw, int(cx * ow - cw / 2)))
    y0 = max(0, min(oh - ch, int(cy * oh - ch / 2)))
    im = im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=2.0, percent=55, threshold=2))
    im.save(dst, "JPEG", quality=92, optimize=True, progressive=True)


def main(argv: list[str]) -> int:
    if "--all" in argv:
        files = sorted(IMG.glob("n*-??.jpg"))
        made = 0
        for f in files:
            stem, idx = f.stem.rsplit("-", 1)
            if idx.startswith("d"):
                continue                      # never derive from a derived still
            base = int(idx)
            for k, (cx, cy, zoom) in enumerate(RECIPES, start=1):
                dst = IMG / f"{stem}-d{base}{k}.jpg"
                if dst.exists():
                    continue
                derive(f, dst, cx, cy, zoom)
                print(f"DERIVED {dst.name} <- {f.name} @{cx},{cy} x{zoom}")
                made += 1
        print(f"DERIVE {made} stills")
        return 0
    if len(argv) < 5:
        print(__doc__)
        return 1
    src, dst = Path(argv[0]), Path(argv[1])
    derive(src, dst, float(argv[2]), float(argv[3]), float(argv[4]))
    print(f"DERIVED {dst.name} <- {src.name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
