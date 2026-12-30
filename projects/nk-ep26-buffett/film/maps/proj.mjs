// EP25 maps: equirectangular projection with the standard parallel at 34°N; 10 base px per degree of latitude, 8.3 per degree of longitude;
// origin at 75°E on the equator. Distances are right near 34°N; at Madurai (10°N) east–west is squeezed by about 16%, at Kiev (50°N) stretched by 29%.
export const K = 10;
const r2 = (v) => Math.round(v * 100) / 100;
/** lon, lat in degrees → [x, y] in base px (x right, y down) */
export const KX = 8.3; // east–west scale: cos 34°, so shapes are true around 34°N (the Punjab and Afghanistan)
export const P = (lon, lat) => [r2((lon - 75) * KX), r2(-lat * K)];
export const dPath = (rings, close = true) => rings.map((g) => "M" + g.map(([a, b]) => P(a, b).join(",")).join("L") + (close ? "Z" : "")).join("");
/** Camera: put (lon, lat) at screen point (sx, sy) with zoom z. */
export const cam = (lon, lat, z, sx = 960, sy = 540) => { const [x, y] = P(lon, lat); return { x: r2(sx - z * x), y: r2(sy - z * y), scale: z }; };
