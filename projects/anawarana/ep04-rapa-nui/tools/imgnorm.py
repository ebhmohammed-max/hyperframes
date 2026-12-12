#!/usr/bin/env python3
"""Normalise AI stills to 1920x1080 for the image bed.

The generator returns 1376x768 (16:9). The bed stretches every still to 1920x1080 and then
zooms it 1.04-1.10x, so a plain browser upscale reads soft under the film grain. This does the
resize once, properly: centre-crop to 16:9, Lanczos upscale, light unsharp mask, JPEG q92.

  python3 tools/imgnorm.py                # every shared/img/*.jpg in place
  python3 tools/imgnorm.py --dry-run      # report only
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "shared" / "img"
W, H = 1920, 1080


def normalise(path: Path, dry: bool = False) -> tuple[int, int, int, int]:
    im = Image.open(path).convert("RGB")
    ow, oh = im.size
    # centre-crop to 16:9
    target = W / H
    if ow / oh > target:                      # too wide → crop the sides
        nw = int(round(oh * target))
        im = im.crop(((ow - nw) // 2, 0, (ow - nw) // 2 + nw, oh))
    elif ow / oh < target:                    # too tall → crop top/bottom
        nh = int(round(ow / target))
        im = im.crop((0, (oh - nh) // 2, ow, (oh - nh) // 2 + nh))
    if im.size != (W, H):
        im = im.resize((W, H), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=2.0, percent=55, threshold=2))
    if not dry:
        im.save(path, "JPEG", quality=92, optimize=True, progressive=True)
    return ow, oh, W, H


def main(argv: list[str]) -> int:
    dry = "--dry-run" in argv
    files = sorted(IMG.glob("*.jpg")) if IMG.is_dir() else []
    if not files:
        print(f"no stills in {IMG}")
        return 1
    for f in files:
        ow, oh, nw, nh = normalise(f, dry)
        print(f"{f.name:14s} {ow}x{oh} -> {nw}x{nh}{'' if dry else '  written'}")
    print(f"NORM {len(files)} stills{' (dry run)' if dry else ''}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
