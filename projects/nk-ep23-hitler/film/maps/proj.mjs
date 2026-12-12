// EP23 maps: Lambert conformal conic projection of Europe (standard parallels 40°N and 62°N, centre 18°E 50°N).
// Base space: about 30 px per degree of latitude; the camera (cam) zooms and places it on the 1920×1080 frame.
const R = Math.PI / 180, F1 = 40 * R, F2 = 62 * R, L0 = 18, F0 = 50 * R, K = 30 / R;
const tq = (f) => Math.tan(Math.PI / 4 + f / 2);
const n = Math.log(Math.cos(F1) / Math.cos(F2)) / Math.log(tq(F2) / tq(F1));
const FF = (Math.cos(F1) * Math.pow(tq(F1), n)) / n, rho0 = FF / Math.pow(tq(F0), n);
const r1 = (v) => Math.round(v * 10) / 10;
/** lon, lat in degrees → [x, y] in base px (x right, y down), origin at 18°E 50°N */
export const P = (lon, lat) => { const rho = FF / Math.pow(tq(lat * R), n), th = n * (lon - L0) * R; return [r1(K * rho * Math.sin(th)), r1(-K * (rho0 - rho * Math.cos(th)))]; };
export const dPath = (rings, close = true) => rings.map((g) => "M" + g.map(([a, b]) => P(a, b).join(",")).join("L") + (close ? "Z" : "")).join("");
/** Camera: put (lon, lat) at screen point (sx, sy) with zoom z. */
export const cam = (lon, lat, z, sx = 960, sy = 540) => { const [x, y] = P(lon, lat); return { x: r1(sx - z * x), y: r1(sy - z * y), scale: z }; };
