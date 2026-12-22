// EP48: the charts, in the look of the evidence table: dark land on a darker sea, coasts ruled in ice blue, a faint graticule, names in
// chalk white. Ice-blue hatching is a SIGN for a region ("about here"), ember orange is kept for the place of the find.
// Every chart is one drawing made here from the same parts: the land (film/land.json, Natural Earth 1:50m, no political borders
// anywhere), a graticule, washes, words, towns, marks. tools/mapgen.mjs renders each spec named in shots/shots.txt (look M) to a still.
// Accuracy: the find spot (Tisenjoch) 10.84° E, 46.78° N; the copper district of southern Tuscany about 11.0° E, 43.1° N (a region, not a mine);
// Anatolia is a wash over the middle of the peninsula. The straight lines are signs of "came from", not routes.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const LAND = JSON.parse(readFileSync(join(HERE, "land.json"), "utf8"));
export const MP = { sea: "#0a171e", land: "#22333c", coast: "#6fa9bd", ink: "#e9eff1", ink2: "#b7c5cb", dim: "rgba(233,239,241,0.6)", halo: "#0c1317", blue: "#7cc4dc", red: "#f07a48", gold: "#d8a94a", teal: "#7cc4dc" };

// places: key → [lon, lat, Tamil name]
export const T = {
  albany: [-73.76, 42.65, "ஆல்பனி"], dennysville: [-67.23, 44.9, ""], madras: [80.27, 13.08, "மெட்ராஸ்"], tambora: [117.99, -8.25, "தம்போரா"],
  geneva: [6.14, 46.2, "ஜெனீவா"], bologna: [11.34, 44.49, "பொலோனியா"],
};
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
/** projection for a window [lon0, lon1, centre latitude]; the centre latitude lands on y = cy (the middle of the print window) */
export function proj([lon0, lon1, latc], cy = 492) {
  const k = 1920 / (((lon1 - lon0) * Math.PI) / 180), px = 1920 / (lon1 - lon0);
  const P = (lon, lat) => [(lon - lon0) * px, cy - (merc(lat) - merc(latc)) * k];
  P.px = px; P.inv = (y) => (Math.atan(Math.exp(merc(latc) - (y - cy) / k)) * 360) / Math.PI - 90; return P;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
/** points of the circle of `km` kilometres round (lon, lat) on the globe */
function circle(lon, lat, km, n = 180) {
  const d = km / 6371, la1 = (lat * Math.PI) / 180, lo1 = (lon * Math.PI) / 180, out = [];
  for (let i = 0; i <= n; i++) { const b = (i / n) * 2 * Math.PI, la2 = Math.asin(Math.sin(la1) * Math.cos(d) + Math.cos(la1) * Math.sin(d) * Math.cos(b)), lo2 = lo1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la1), Math.cos(d) - Math.sin(la1) * Math.sin(la2)); out.push([(lo2 * 180) / Math.PI, (la2 * 180) / Math.PI]); }
  return out;
}
/** towns asked for that lie outside the window of their map: filled by mapSvg, printed by tools/mapgen.mjs. */
export const WARN = [];
export const SAFE = [100, 132, 1820, 852]; // inside the print window (60–1860 × 92–892), with room for the camera's drift
/** spec → SVG (1920×1080).
 *  win [lon0, lon1, latc] · grat: degrees between graticule lines
 *  washes [[lon, lat, rx°, ry°, "blue" | "red", turn°?]] a hatched sign for a region
 *  words [[text, lon, lat, size, colour?, spacing?]] names of lands and seas, in serif, spaced
 *  towns [[key, side, opt?]] side: r l t b (where the name stands), opt {big, dim, name}
 *  marks [["fire", lon, lat, r?] the mountain · ["dot", lon, lat, r?, colour?] an unnamed point · ["ring", lon, lat, km] equal distance · ["link", lon1, lat1, lon2, lat2] a straight line] */
export function mapSvg(spec) {
  const P = proj(spec.win, spec.cy || 492), px = P.px;
  let land = "";
  for (const ring of LAND) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const q = [];
    // a ring that lies across the 180° meridian (Eurasia with Chukotka, Fiji, Wrangel) holds longitudes near +180 and near -180: drawn as it
    // stands it throws a straight line right across the sheet. Its points west of 90° W are moved 360° east, where they belong.
    let lo0 = 1e9, lo1 = -1e9; for (let i = 0; i < ring.length; i += 2) { lo0 = Math.min(lo0, ring[i]); lo1 = Math.max(lo1, ring[i]); }
    const wrap = lo1 - lo0 > 300;
    for (let i = 0; i < ring.length; i += 2) { const [x, y] = P(wrap && ring[i] < -90 ? ring[i] + 360 : ring[i], Math.max(-60, Math.min(78, ring[i + 1]))); q.push(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < -200 || x0 > 2120 || y1 < -200 || y0 > 1280) continue;
    if (x1 - x0 < 3 && y1 - y0 < 3) continue;
    let d = `M${q[0].toFixed(1)} ${q[1].toFixed(1)}`, lx = q[0], ly = q[1];
    for (let i = 2; i < q.length; i += 2) { if (Math.abs(q[i] - lx) + Math.abs(q[i + 1] - ly) < 0.9 && i < q.length - 2) continue; d += `L${q[i].toFixed(1)} ${q[i + 1].toFixed(1)}`; lx = q[i]; ly = q[i + 1]; }
    land += d + "Z";
  }
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<defs>
  <pattern id="h-blue" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="11" stroke="${MP.blue}" stroke-width="3.4"/></pattern>
  <pattern id="h-red" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="11" stroke="${MP.red}" stroke-width="3.4"/></pattern>
  <filter id="f-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
  <clipPath id="c-land"><path d="${land}"/></clipPath>
</defs>
<rect width="1920" height="1080" fill="${MP.sea}"/>
<path d="${land}" fill="none" stroke="${MP.blue}" stroke-width="52" stroke-linejoin="round" opacity="0.05"/>
<path d="${land}" fill="none" stroke="${MP.blue}" stroke-width="30" stroke-linejoin="round" opacity="0.07"/>
<path d="${land}" fill="none" stroke="${MP.blue}" stroke-width="13" stroke-linejoin="round" opacity="0.13"/>
<path d="${land}" fill="${MP.land}" stroke="${MP.coast}" stroke-width="1.7" stroke-linejoin="round"/>`;
  // graticule
  const g = spec.grat || (px < 12 ? 30 : px < 40 ? 10 : 5); let gr = "";
  for (let lo = Math.ceil(spec.win[0] / g) * g; lo <= spec.win[1]; lo += g) { const x = ((lo - spec.win[0]) * px).toFixed(1); gr += `M${x} 0V1080`; }
  for (let la = -60; la <= 75; la += g) { const y = P(0, la)[1]; if (y > -5 && y < 1085) gr += `M0 ${y.toFixed(1)}H1920`; }
  s += `<path d="${gr}" fill="none" stroke="${MP.ink}" stroke-width="1" opacity="0.17"/>`;
  // washes
  for (const [lo, la, rx, ry, col = "blue", turn = 0] of spec.washes || []) {
    const [x, y] = P(lo, la), a = rx * px, b = ry * px * 1.2, tr = `rotate(${turn} ${x.toFixed(1)} ${y.toFixed(1)})`;
    s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${a.toFixed(1)}" ry="${b.toFixed(1)}" transform="${tr}" fill="url(#h-${col})" opacity="0.55"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${a.toFixed(1)}" ry="${b.toFixed(1)}" transform="${tr}" fill="none" stroke="${col === "red" ? MP.red : MP.blue}" stroke-width="2.5" stroke-dasharray="3 7" opacity="0.9"/>`;
  }
  // words of lands and seas
  for (const [text, lo, la, size, col, sp] of spec.words || []) { const [x, y] = P(lo, la); s += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="NK Tiro Tamil, NK Serif Tamil, serif" font-weight="400" font-size="${size}" letter-spacing="${sp ?? 0.08}em" fill="${col || MP.ink}" paint-order="stroke" stroke="${MP.halo}" stroke-width="9" stroke-linejoin="round" stroke-opacity="0.9">${esc(text)}</text>`; }
  // marks
  for (const [kind, lo, la, a, b] of spec.marks || []) {
    const [x, y] = P(lo, la);
    if (kind === "fire") { const r_ = a || 30; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r_ * 1.9}" fill="${MP.red}" opacity="0.2" filter="url(#f-soft)"/><path d="M${(x - r_).toFixed(1)} ${(y + r_ * 0.62).toFixed(1)}L${(x - r_ * 0.2).toFixed(1)} ${(y - r_ * 0.62).toFixed(1)}L${(x + r_ * 0.2).toFixed(1)} ${(y - r_ * 0.62).toFixed(1)}L${(x + r_).toFixed(1)} ${(y + r_ * 0.62).toFixed(1)}Z" fill="${MP.red}" stroke="${MP.halo}" stroke-width="3" stroke-linejoin="round"/>`; }
    else if (kind === "dot") s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(a || 9) + 6}" fill="${MP.halo}" opacity="0.8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${a || 9}" fill="${b === "blue" ? MP.blue : b === "ink" ? MP.ink : MP.red}"/>`;
    else if (kind === "ring") { const d = circle(lo, la, a).map(([o, l], i) => { const [cx, cy] = P(o, Math.max(-70, Math.min(78, l))); return `${i ? "L" : "M"}${cx.toFixed(1)} ${cy.toFixed(1)}`; }).join(""); s += `<path d="${d}" fill="none" stroke="${MP.halo}" stroke-width="9" opacity="0.8"/><path d="${d}" fill="none" stroke="${MP.red}" stroke-width="4" stroke-dasharray="16 11"/>`; }
    else if (kind === "link") { const [x2, y2] = P(a, b); s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${MP.halo}" stroke-width="9" opacity="0.8"/><path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${MP.red}" stroke-width="3.5"/>`; }
  }
  // towns
  for (const [key, side = "r", o = {}] of spec.towns || []) {
    const [x, y] = P(T[key][0], T[key][1]), name = o.name ?? T[key][2], fs = o.big ? 46 : o.small ? 28 : 36, r_ = o.big ? 9 : 6.5, gap = r_ + 12;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r_ + 6}" fill="${MP.halo}" stroke="${MP.ink}" stroke-width="2"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r_ - 1.5}" fill="${o.dim ? MP.ink2 : o.red ? MP.red : MP.ink}"/>`;
    if (!name) continue;
    if (x < 0 || x > 1920 || y < 0 || y > 1080) { WARN.push(`${spec._name || "?"}: town ${key} lies outside the window`); continue; }
    const tx = side === "r" ? x + gap : side === "l" ? x - gap : x, ty = side === "t" ? y - gap - 8 : side === "b" ? y + gap + fs * 0.86 : y + fs * 0.34, an = side === "r" ? "start" : side === "l" ? "end" : "middle";
    s += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${an}" font-family="NK Anek Tamil, NK Sans Tamil" font-weight="${o.big ? 700 : 600}" font-size="${fs}" fill="${o.dim ? MP.dim : o.red ? MP.red : MP.ink}" paint-order="stroke" stroke="${MP.halo}" stroke-width="9" stroke-linejoin="round">${esc(name)}</text>`;
  }
  s += `</svg>`;
  return s;
}

/** the charts of the film. Names stand only where the voice of that clip says them. */
const FIND = [10.84, 46.78];
export const MAPS = {
  // N02 line 0: "between Italy and Austria, the Alps"
  alps: { win: [3, 19, 46.0], washes: [[10.6, 46.75, 5.2, 0.95, "blue", -6]], marks: [["fire", ...FIND, 20]], words: [["இத்தாலி", 10.8, 44.55, 50, MP.ink, 0.2], ["ஆஸ்திரியா", 15.6, 47.2, 44, MP.ink, 0.12], ["ஆல்ப்ஸ் மலை", 6.6, 45.3, 40, MP.blue, 0.06]] },
  // N09 line 5: the copper of the axe came from Tuscany, hundreds of kilometres to the south
  copper: { win: [2, 22, 44.9], marks: [["link", 11.0, 43.1, ...FIND], ["dot", 11.0, 43.1, 11, "red"], ["fire", ...FIND, 18]], words: [["டஸ்கனி", 13.3, 42.95, 46, MP.red, 0.06], ["ஆல்ப்ஸ்", 7.4, 47.0, 40, MP.blue, 0.1]] },
  // N09 line 7: nine tenths of his ancestry from Anatolia (today's Turkey), with farming, into Europe
  anat: { win: [-10, 46, 42.5], washes: [[33, 39, 5.4, 2.0, "blue", 0]], marks: [["link", 33, 39, ...FIND], ["fire", ...FIND, 16]], words: [["அனடோலியா", 33.2, 38.6, 46, MP.ink, 0.06], ["ஐரோப்பா", 9, 48.9, 44, MP.dim, 0.34]] },
};
for (const [k, v] of Object.entries(MAPS)) v._name = k;
