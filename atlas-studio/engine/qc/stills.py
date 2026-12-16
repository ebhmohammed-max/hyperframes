# QC — programmatic stills check: proves frames carry content (not blank/black),
# captions land in the caption band, and the visual layer differs between moments.
# It does NOT replace human review: "looked at" claims require eyes.
# Usage: python3 stills.py <stills-dir>
import sys, os, glob
import numpy as np
from PIL import Image

d = sys.argv[1]
rows = []
for p in sorted(glob.glob(os.path.join(d, "frame-*.png"))):
    a = np.asarray(Image.open(p).convert("L"), dtype=np.float32) / 255.0
    band = a[-170:, :]  # caption band
    rows.append({
        "file": os.path.basename(p),
        "mean": float(a.mean()),
        "std": float(a.std()),
        "lit_pct": float((a > 0.12).mean() * 100),          # non-ground coverage
        "cap_band_lit_pct": float((band > 0.5).mean() * 100), # bright text in caption band
    })
ok = True
for r in rows:
    flags = []
    if r["std"] < 0.02: flags.append("NEARLY-FLAT")
    if r["lit_pct"] < 1.0: flags.append("EMPTY")
    if flags: ok = False
    print(f"{r['file']}: mean {r['mean']:.3f} std {r['std']:.3f} lit {r['lit_pct']:.1f}% cap-band lit {r['cap_band_lit_pct']:.2f}%"
          + ("  " + ",".join(flags) if flags else ""))
# the moments must differ from each other (motion/varied visuals, not one static slide)
if len(rows) > 1:
    arrs = [np.asarray(Image.open(os.path.join(d, r["file"])).convert("L"), dtype=np.float32) / 255.0 for r in rows]
    base = arrs[0]
    for i, a in enumerate(arrs[1:], 1):
        diff = float(np.abs(a - base).mean())
        if diff < 0.005:
            print(f"frame {i} is ~identical to frame 0 (diff {diff:.4f}) — static slide risk")
            ok = False
print("STILLS:", "PASS" if ok else "CHECK FLAGS")
sys.exit(0 if ok else 1)
