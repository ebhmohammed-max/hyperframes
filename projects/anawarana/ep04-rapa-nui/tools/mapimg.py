#!/usr/bin/env python3
"""mapimg.py — render an accurate regional map as an image from Natural Earth 1:50m land polygons.

    PYTHONPATH=/tmp/pylibs python3 tools/mapimg.py out.png lon0 lon1 lat0 lat1 width

Plate carrée with the east-west scale multiplied by cos(mid-latitude), so distances look right.
Geography only (coastlines, graticule) is baked into the image; every label, pin and route is drawn in
code on top, so the wording stays editable and nothing on the map is invented. Writes <out>.json next to
the image with the projection constants the composition needs to place labels.
"""
import json, math, sys, os
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np

LAND = os.path.join(os.path.dirname(__file__), "..", "..", "ep01-stonehenge", "film", "land50.json")

def paper_noise(w, h, seed=7):
    rng = np.random.default_rng(seed)
    n = rng.normal(0, 1, (h, w)).astype(np.float32)
    # a little low-frequency mottling + fine grain
    low = Image.fromarray(((n * 0.5 + 0.5) * 255).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))
    low = np.asarray(low, dtype=np.float32) / 255.0 - 0.5
    return (n * 0.018 + low * 0.05)

def main():
    out, lon0, lon1, lat0, lat1, W = sys.argv[1], *map(float, sys.argv[2:6]), int(sys.argv[6])
    latmid = (lat0 + lat1) / 2
    cosl = math.cos(math.radians(latmid))
    k = W / ((lon1 - lon0) * cosl)
    H = int(round((lat1 - lat0) * k))
    S = 2  # supersample
    w, h = W * S, H * S
    px = lambda lon: (lon - lon0) * cosl * k * S
    py = lambda lat: (lat1 - lat) * k * S

    land = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(land)
    polys = json.load(open(LAND))
    def chaikin(pts, it=2):
        for _ in range(it):
            out = []
            n = len(pts)
            for i in range(n):
                a, b = pts[i], pts[(i + 1) % n]
                out.append((0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]))
                out.append((0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]))
            pts = out
        return pts
    for poly in polys:
        pts = chaikin([(px(lon), py(lat)) for lon, lat in poly])
        if max(x for x, _ in pts) < 0 or min(x for x, _ in pts) > w or max(y for _, y in pts) < 0 or min(y for _, y in pts) > h:
            continue
        d.polygon(pts, fill=255)
    land = land.resize((W, H), Image.LANCZOS)
    lm = np.asarray(land, dtype=np.float32) / 255.0

    noise = paper_noise(W, H, seed=11 if os.environ.get("MAPTHEME") == "dark" else 7)
    yy, xx = np.mgrid[0:H, 0:W]
    # Two themes: the series paper map (EP01-EP03) and EP04's basalt/tuff night map.
    DARK = os.environ.get("MAPTHEME") == "dark"
    if DARK:
        sea = np.zeros((H, W, 3), np.float32)
        sea[..., 0], sea[..., 1], sea[..., 2] = 22, 30, 38
        hatch = ((yy % 11) < 1).astype(np.float32) * 5
        sea += hatch[..., None]
        ld = np.zeros((H, W, 3), np.float32)
        ld[..., 0], ld[..., 1], ld[..., 2] = 168, 146, 104
    else:
        # sea: cool pale green-grey with fine horizontal hatching
        sea = np.zeros((H, W, 3), np.float32)
        sea[..., 0], sea[..., 1], sea[..., 2] = 186, 198, 192
        hatch = ((yy % 9) < 1).astype(np.float32) * 9
        sea -= hatch[..., None]
        # land: warm bone
        ld = np.zeros((H, W, 3), np.float32)
        ld[..., 0], ld[..., 1], ld[..., 2] = 233, 222, 196
    img = sea * (1 - lm[..., None]) + ld * lm[..., None]
    img += noise[..., None] * 255 * 0.9
    # coastal shadow on the water side
    sh = Image.fromarray((lm * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))
    sh = ImageChops.offset(sh, 4, 5)
    shm = np.asarray(sh, dtype=np.float32) / 255.0 * (1 - lm)
    img -= shm[..., None] * np.array([60, 58, 52] if not DARK else [18, 20, 24], np.float32)
    base = Image.fromarray(img.clip(0, 255).astype(np.uint8)).convert("RGBA")
    # graticule every 5 degrees, ink at low alpha
    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gl)
    lon = math.ceil(lon0 / 5) * 5
    while lon <= lon1:
        x = px(lon) / S; gd.line([(x, 0), (x, H)], fill=(140, 120, 90, 60) if DARK else (90, 78, 62, 72), width=1); lon += 5
    lat = math.ceil(lat0 / 5) * 5
    while lat <= lat1:
        y = py(lat) / S; gd.line([(0, y), (W, y)], fill=(140, 120, 90, 60) if DARK else (90, 78, 62, 72), width=1); lat += 5
    base = Image.alpha_composite(base, gl)
    # coastline: outer ink line + inner light line
    edge = ImageChops.subtract(land, land.filter(ImageFilter.MinFilter(5)))  # land-side band
    outer = ImageChops.subtract(land.filter(ImageFilter.MaxFilter(5)), land)  # sea-side band
    ink = Image.new("RGBA", (W, H), (20, 18, 16, 0) if DARK else (78, 66, 50, 0)); ink.putalpha(edge.point(lambda v: int(v * 0.85)))
    base = Image.alpha_composite(base, ink)
    halo = Image.new("RGBA", (W, H), (220, 198, 156, 0) if DARK else (255, 250, 238, 0)); halo.putalpha(outer.point(lambda v: int(v * (0.28 if DARK else 0.35))))
    base = Image.alpha_composite(base, halo)
    inner = ImageChops.subtract(land, land.filter(ImageFilter.MinFilter(25)))
    glow = Image.new("RGBA", (W, H), (236, 214, 172, 0) if DARK else (255, 250, 236, 0)); glow.putalpha(inner.point(lambda v: int(v * (0.22 if DARK else 0.3))))
    base = Image.alpha_composite(base, glow)
    # vignette
    arr = np.asarray(base.convert("RGB"), dtype=np.float32)
    vx = (xx / W - 0.5) * 2; vy = (yy / H - 0.5) * 2
    v = np.clip(1 - (0.34 if DARK else 0.22) * (vx ** 2 + vy ** 2), 0.45 if DARK else 0.6, 1)
    arr *= v[..., None]
    Image.fromarray(arr.clip(0, 255).astype(np.uint8)).save(out, optimize=True)
    json.dump({"lon0": lon0, "lon1": lon1, "lat0": lat0, "lat1": lat1, "cos": round(cosl, 6), "w": W, "h": H},
              open(os.path.splitext(out)[0] + ".json", "w"))
    print("MAP", out, W, H)

if __name__ == "__main__":
    main()
