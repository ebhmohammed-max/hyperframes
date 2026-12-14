#!/usr/bin/env python3
"""Contact sheet of stills: python3 tools/sheet.py <dir> <out.jpg> [cols]   (needs /tmp/pylibs for PIL)"""
import sys, glob
from PIL import Image
d, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 2
fs = sorted(glob.glob(f"{d}/*.jpg"))
fs = [f for f in fs if not f.endswith(out.split('/')[-1])]
ims = [Image.open(f).resize((960, 540)) for f in fs]
rows = (len(ims) + cols - 1) // cols
sheet = Image.new("RGB", (960 * cols, 540 * rows))
for i, im in enumerate(ims):
    sheet.paste(im, ((i % cols) * 960, (i // cols) * 540))
sheet.save(out, quality=84)
print(out, sheet.size, len(ims), "stills")
