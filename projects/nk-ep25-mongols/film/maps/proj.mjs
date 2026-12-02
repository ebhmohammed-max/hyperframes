// EP25 maps: plate carrée (equirectangular) projection, 10 base px per degree, origin at 75°E on the equator.
// Good enough for the tropics (south India lies at 8–13°N, where east–west distances are stretched by under 3%).
export const K = 10;
const r2 = (v) => Math.round(v * 100) / 100;
/** lon, lat in degrees → [x, y] in base px (x right, y down) */
export const P = (lon, lat) => [r2((lon - 75) * K), r2(-lat * K)];
export const dPath = (rings, close = true) => rings.map((g) => "M" + g.map(([a, b]) => P(a, b).join(",")).join("L") + (close ? "Z" : "")).join("");
/** Camera: put (lon, lat) at screen point (sx, sy) with zoom z. */
export const cam = (lon, lat, z, sx = 960, sy = 540) => { const [x, y] = P(lon, lat); return { x: r2(sx - z * x), y: r2(sy - z * y), scale: z }; };
