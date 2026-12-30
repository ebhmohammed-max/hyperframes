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
# pictures whose subject came out too small or with something wrong at an edge: a window of the raw picture (left, top, right, bottom), chosen by hand
# EP47 (series-style pictures): 018 came back as an old film frame (black gate with round corners): the gate is cut off, and so that the
# sun stays whole inside the window the hazy sky is carried 45 px further up (PADTOP: the top rows stretched). 023 flew a Dutch
# tricolour over the fort; in April 1815 Java was under British rule, so the picture is cut below the flag (the bare staff stays).
# EP49: 017 (a Khmer neighbourhood of the twelfth century) came back with walkers in T-shirts and shorts. The window ends above the pair in
# the foreground and the people by the fence; the four walkers in the middle of the road are filled with the road's own colour (FILL).
# 021 (the laboratory) showed two masked heads at the top: the window starts below them, so that only hands, sleeves and the tooth remain.
# EP50: 002 (the leap into the Indus) came back with a dark conifer forest on the far bank, a northern landscape; the Indus at the
# Salt Range has bare banks. The window starts below the forest, so that only rock, water, horse and rider remain.
# 013 (the winter camp) came back 1536 x 688, wider than 16:9: a 16:9 window is cut from its middle, so that no padding shows when the camera moves.
# EP51: 038 (the dating laboratory) came back 1536 x 688: a 16:9 window from its middle. 041 (the left hand drawing a goat) showed the
# blurred side of a head at the right edge: the window ends before it, so that only the hand, the sheet and the desk remain.
# EP52: the pictures came back 1376 x 768; 003, 005, 007, 009 with black bars left and right (43 to 46 px), which the trim below
# removes; the picture is then scaled to cover the whole screen. 009 keeps a dark soft edge of 20 px on the left after the trim.
CROP = {9: (24, 0, 1290, 768)}  # 14 was a cut window until 30 Dec 2026 (a head at the edge, an old tube monitor): generated again, now whole
# EP51: numbers of the stills drawn in code (look M in shots/prompts.json): the paper-margin trim below must leave them alone.
import json as _json
DRAWN = {x["n"] for x in _json.load(open("shots/prompts.json", encoding="utf8")) if x["look"] == "M"}  # boxes are in the picture AFTER the black-bar trim
# FILL: small boxes (left, top, right, bottom) of the raw picture filled from their own border (a slow averaging inwards, then the
# picture's grain put back). Only for something small on a plain ground (a figure on a sand road); never for a face or a building.
FILL = {}
# SAME: picture n is not used and picture m stands in its place (EP48: 027 → 002).
SAME = {}
PADTOP = {}
# LIGHTS / LIGHTS_PT: lights of a present-day town painted out of a night picture (EP48: 043). Never by a "brighter than the ground" rule.
LIGHTS = {}
LIGHTS_PT = {}
def paper_margin(g):
    """EP47: a print can come back with a margin of blank paper and a plate line (the style test did, on all four sides).
    A row or column belongs to the margin while it is light and almost uniform. Returns (left, top, right, bottom) in px."""
    from PIL import ImageStat
    w, h = g.size; out = []
    for side in "ltrb":
        n = 0; lim = (w if side in "lr" else h) // 6
        while n < lim:
            box = {"l": (n, h // 8, n + 1, h - h // 8), "r": (w - n - 1, h // 8, w - n, h - h // 8), "t": (w // 8, n, w - w // 8, n + 1), "b": (w // 8, h - n - 1, w - w // 8, h - n)}[side]
            st = ImageStat.Stat(g.crop(box))
            if st.mean[0] > 185 and st.stddev[0] < 9: n += 1
            else: break
        out.append(n)
    return out
for i, n in enumerate(range(a, b + 1)):
    p = f"out/raw/{SAME.get(n, n):03d}.jpg"
    if not os.path.exists(p): print("missing", n); continue
    im = Image.open(p).convert("RGB")
    # trim baked-in black bars (rows / columns that are almost black)
    g = im.convert("L"); gw, gh = g.size
    rows = list(g.resize((1, gh)).getdata()); colsm = list(g.resize((gw, 1)).getdata())
    t = next((k for k, v in enumerate(rows) if v > 6), 0); bt = next((k for k, v in enumerate(reversed(rows)) if v > 6), 0)
    lf = next((k for k, v in enumerate(colsm) if v > 6), 0); rt = next((k for k, v in enumerate(reversed(colsm)) if v > 6), 0)
    if n not in DRAWN and (max(t, bt) >= 10 or max(lf, rt) >= 10):  # EP52: a drawn diagram stands on a dark ground: never trimmed  # EP46: 016, 028 and 030 came back with bars of exactly 12 px
        print("trim", n, t, bt, lf, rt); im = im.crop((lf + (2 if lf else 0), t + (2 if t else 0), gw - rt - (2 if rt else 0), gh - bt - (2 if bt else 0)))
    pm = paper_margin(im.convert("L"))
    if min(pm) >= 4 and n not in DRAWN:  # EP51: a still of the drawn stone IS a light sheet: never trimmed.
    # (below: the EP47 note)  # a margin on all four sides (a chart has plain paper on one side only, and is left alone): cut it and 8 px more for the plate line
        print("paper", n, pm); w0, h0 = im.size; l_, t_, r_, b_ = [v + 8 for v in pm]; im = im.crop((l_, t_, w0 - r_, h0 - b_))
    if n in FILL:
        import numpy as np
        A = np.asarray(im).astype(np.float32); rg = np.random.default_rng(n)
        for (x0, y0, x1, y1) in FILL[n]:
            R = A[y0 - 1:y1 + 1, x0 - 1:x1 + 1].copy(); M = np.zeros(R.shape[:2], bool); M[1:-1, 1:-1] = True
            R[M] = R[~M].mean(axis=0)
            for _ in range(600):
                N = (np.roll(R, 1, 0) + np.roll(R, -1, 0) + np.roll(R, 1, 1) + np.roll(R, -1, 1)) / 4
                R[M] = N[M]
            R[M] += rg.normal(0, 3.0, (int(M.sum()), 1)).astype(np.float32)  # a grain of 3 levels; a measured 12 gave salt and pepper
            A[y0 - 1:y1 + 1, x0 - 1:x1 + 1] = R
        print("fill", n, len(FILL[n]), "boxes"); im = Image.fromarray(np.clip(A, 0, 255).astype(np.uint8))
    if n in CROP: im = im.crop(CROP[n])
    if n in LIGHTS:
        import numpy as np
        from PIL import ImageFilter
        bx = LIGHTS[n]; reg = im.crop(bx); R = np.asarray(reg).astype(np.int16)
        lum = R.mean(axis=2); warm = (R[:, :, 0] > R[:, :, 2] - 6) & (lum > 26)  # the valley is dark blue; a lamp is white or yellow
        yy, xx = np.mgrid[0:R.shape[0], 0:R.shape[1]]
        for px, py in LIGHTS_PT.get(n, []): warm |= (xx - (px - bx[0])) ** 2 + (yy - (py - bx[1])) ** 2 <= 49  # cold white lamps, named one by one
        m = Image.fromarray((warm * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2))
        dark = reg.filter(ImageFilter.MinFilter(15)).filter(ImageFilter.GaussianBlur(5))
        print("lights", n, int(warm.sum()), "px put out"); im.paste(Image.composite(dark, reg, m), bx[:2])
    if n in PADTOP:  # more sky above: the top rows' colour per column, smoothed, with the picture's own grain put back (plain stretching smeared the grain into streaks)
        import numpy as np
        w0, h0 = im.size; pad = PADTOP[n]; A = np.asarray(im).astype(np.float32)
        base = A[:12].mean(axis=0); k = 161; ker = np.ones(k) / k
        base = np.stack([np.convolve(np.pad(base[:, c], k // 2, mode="edge"), ker, mode="valid") for c in range(3)], axis=1)
        sd = float((A[2:40, 100:400].mean(axis=2) - A[2:40, 100:400].mean(axis=2).mean()).std()); rg = np.random.default_rng(n)
        side = np.concatenate([base[:150], base[-150:]]).mean(axis=0)  # the sky's colour away from the sun's halo
        t = np.linspace(1, 0, pad, dtype=np.float32)[:, None, None]; t = t * t * (3 - 2 * t)  # 1 at the top of the new sky, 0 where it meets the picture
        ext = base[None, :, :] * (1 - t) + side[None, None, :] * t + rg.normal(0, sd, (pad, w0, 1)).astype(np.float32)
        im = Image.fromarray(np.clip(np.concatenate([ext, A], axis=0), 0, 255).astype(np.uint8))
    w, h = im.size
    if i == 0: print("size", w, h, os.path.getsize(p))
    # EP47: the print window of the page is 1800 x 800 at (60, 92), centre y = 492. The pictures come back wider than 16:9 (about 2.3:1),
    # so they are not cut to 16:9 (that lost a quarter of the width): the picture is scaled to cover 1920 x 920 round the window's centre
    # (60 px above and below the window for the camera's drift) and stands on paper colour. A 16:9 picture fills the frame as before.
    # EP52: the picture fills the screen (1920 x 1080, cover, cut round its centre); nothing stands on a ground colour any more.
    sc = max(1080 / h, 1920 / w); nw, nh = round(w * sc), round(h * sc)
    im = im.resize((nw, nh), Image.LANCZOS)
    if nw > 1920: im = im.crop(((nw - 1920) // 2, 0, (nw - 1920) // 2 + 1920, nh)); nw = 1920
    if nh > 1080: top = min(TOP.get(n, (nh - 1080) // 2), nh - 1080); im = im.crop((0, top, nw, top + 1080)); nh = 1080
    im.save(f"out/img/{n:03d}.jpg", quality=84)
    t = im.resize((tw, th), Image.LANCZOS)
    S.paste(t, ((i % cols) * tw, (i // cols) * th))
    d.rectangle([(i % cols) * tw, (i // cols) * th, (i % cols) * tw + 40, (i // cols) * th + 18], fill=(0, 0, 0))
    d.text(((i % cols) * tw + 4, (i // cols) * th + 3), f"{n:03d}", fill=(255, 220, 120))
S.save(f"out/sheets/sheet_{a:03d}_{b:03d}.jpg", quality=80)
