// EP50: the charts, in the look of the weighing room: dark green land on a darker ground, coasts ruled in grey green, a faint
// graticule, names in bone white. Cinnabar is what the film weighs (the place of the battle, the road he took); wheat gold is OUR
// sign ("about here", "this is the road the text speaks of": never a border, never a surveyed line). Every chart is one drawing made
// here from the same parts: the land (film/land.json, Natural Earth 1:50m, no political borders anywhere), a graticule, washes, paths,
// words, towns, marks. tools/mapgen.mjs renders each spec named in shots/shots.txt (look M) to a still.
// Accuracy (see FACT_SHEET.md, "the charts"):
//  · The Indus is drawn by hand from about a dozen points (INDUS below): a sign for the river, right to perhaps 30 km, no more.
//  · The battle: Boyle's note puts it "probably" at Dinkot near Kalabagh (71.55° E, 32.95° N). One cinnabar dot, no name beside it
//    but "1221".
//  · The dashed gold line of `route` is NOT a road on the ground: it joins the names Juzjani gives (Hindustan, the Kara-chal
//    mountains = the Himalaya in Raverty's reading, Kam-rud = Kamrup in Assam, Chin). Nobody rode it.
//  · The solid cinnabar line of `back` joins the places Juvaini names on the way home (Peshawar, the mountains of Bamiyan, Baghlan,
//    the Oxus, Samarqand) by straight pieces: the order is his, the line between the places is ours.
//  · `far`: the straight line from the battle to the upper Tuul (107° E, 47.9° N) is about 3,300 km on the globe; the voice says
//    only "thousands of kilometres". The wash of `tangut` is "about here" for the Tangut state (capital at today's Yinchuan,
//    106.3° E, 38.5° N).
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const LAND = JSON.parse(readFileSync(join(HERE, "land.json"), "utf8"));
export const MP = { sea: "#070d0b", land: "#1c2c26", coast: "#6c8778", glow: "#7fa693", ink: "#f0eadb", ink2: "#c4cbbc", dim: "rgba(240,234,219,0.6)", halo: "#050a08", blue: "#e3c770", red: "#f0733f", gold: "#e3c770", teal: "#e3c770", river: "#6fa3b5" };

// places: key → [lon, lat, Tamil name]
export const T = {
  delhi: [77.21, 28.61, "டெல்லி"], multan: [71.47, 30.2, "முல்தான்"], lahore: [74.34, 31.55, "லாகூர்"], peshawar: [71.57, 34.01, "பெஷாவர்"],
  bamiyan: [67.83, 34.82, "பாமியான்"], samarkand: [66.97, 39.65, "சமர்கண்ட்"], battle: [71.55, 32.95, "1221"],
};
/** the Indus, by hand (a sign for the river, not a survey) */
export const INDUS = [[81.3, 31.3], [79.2, 32.6], [77.6, 34.1], [76.1, 35.1], [74.9, 35.6], [74.6, 35.45], [73.3, 35.1], [72.9, 34.6], [72.45, 34.05], [72.2, 33.75], [71.75, 33.2], [71.5, 32.9], [71.1, 32.2], [70.9, 31.6], [70.75, 30.6], [70.45, 29.3], [69.8, 28.4], [68.9, 27.7], [68.0, 26.6], [68.35, 25.4], [67.9, 24.5], [67.5, 24.0]];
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
<path d="${land}" fill="none" stroke="${MP.glow}" stroke-width="52" stroke-linejoin="round" opacity="0.05"/>
<path d="${land}" fill="none" stroke="${MP.glow}" stroke-width="30" stroke-linejoin="round" opacity="0.07"/>
<path d="${land}" fill="none" stroke="${MP.glow}" stroke-width="13" stroke-linejoin="round" opacity="0.13"/>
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
  // paths: { pts: [[lon, lat], …], col: "river" | "red" | "blue" | "ink", w, dash, arrow, op }
  for (const pt of spec.paths || []) {
    const q = pt.pts.map(([lo, la]) => P(lo, la)), col = MP[pt.col] || pt.col || MP.ink, w = pt.w || 4;
    // a smooth line through the points (Catmull-Rom to Bézier)
    let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
    for (let k = 0; k < q.length - 1; k++) { const p0 = q[Math.max(0, k - 1)], p1 = q[k], p2 = q[k + 1], p3 = q[Math.min(q.length - 1, k + 2)]; d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
    if (pt.col !== "river") s += `<path d="${d}" fill="none" stroke="${MP.halo}" stroke-width="${w + 6}" stroke-linecap="round" opacity="0.75"/>`;
    s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${pt.dash ? ` stroke-dasharray="${pt.dash}"` : ""} opacity="${pt.op ?? 1}"/>`;
    if (pt.arrow) { const a_ = q.at(-2), b_ = q.at(-1), an = Math.atan2(b_[1] - a_[1], b_[0] - a_[0]), L_ = 26, wi = 0.42; s += `<path d="M${b_[0].toFixed(1)} ${b_[1].toFixed(1)}L${(b_[0] - L_ * Math.cos(an - wi)).toFixed(1)} ${(b_[1] - L_ * Math.sin(an - wi)).toFixed(1)}L${(b_[0] - L_ * Math.cos(an + wi)).toFixed(1)} ${(b_[1] - L_ * Math.sin(an + wi)).toFixed(1)}Z" fill="${col}" stroke="${MP.halo}" stroke-width="2"/>`; }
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

/** the charts of the film. Names stand only where the voice has said them by that line. */
const RIV = { pts: INDUS, col: "river", w: 3.2 };
const WISH = [[71.9, 33.6], [74.5, 31.3], [77.6, 29.4], [81.5, 27.9], [85.5, 27.0], [89.3, 26.4], [92.6, 26.6], [96.2, 28.2], [99.5, 31.2], [102.8, 34.6], [105.6, 37.6]];
const HOME = [[71.55, 32.95], [71.57, 34.01], [69.2, 34.52], [67.83, 34.82], [68.7, 36.13], [67.3, 37.25], [66.97, 39.65]];
export const MAPS = {
  // N02 line 0: who stood on the far side. Delhi (Iltutmish) and Multan (Qubacha), the river, the place of the battle.
  india: { win: [60, 84, 29.6], paths: [RIV], words: [["சிந்து நதி", 68.2, 28.9, 34, MP.river, 0.06]], towns: [["battle", "l", { big: 1, red: 1 }], ["delhi", "r", { big: 1 }], ["multan", "r", { big: 1 }]] },
  // N04 lines 1–2: the road Juzjani says he asked for: through Hindustan, along the Himalaya, by Assam, to China. Dashed gold: a
  // road in a text, never ridden.
  route: { win: [62, 112, 31.4], paths: [RIV, { pts: WISH, col: "blue", w: 5, dash: "4 14", arrow: 1 }], words: [["இமயமலை", 83.6, 30.2, 40, MP.ink, 0.05], ["அஸ்ஸாம்", 93.2, 24.3, 36, MP.ink, 0.04], ["சீனா", 106.3, 31.0, 48, MP.ink, 0.05], ["இந்துஸ்தான்", 78.5, 25.2, 40, MP.ink, 0.05]], towns: [["battle", "l", { big: 1, red: 1 }]] },
  // N04 line 5: the road he took: Peshawar, the mountains of Bamiyan, north to Samarqand (cinnabar, solid). The road he asked for
  // is the dashed gold stub running off to the east.
  back: { win: [56, 84, 36.2], paths: [RIV, { pts: WISH.slice(0, 5), col: "blue", w: 4, dash: "4 14", op: 0.75 }, { pts: HOME, col: "red", w: 5.5, arrow: 1 }], towns: [["battle", "l", { red: 1 }], ["peshawar", "r"], ["bamiyan", "l", { big: 1 }], ["samarkand", "r", { big: 1 }]] },
  // N06 line 0: home is far: the battle and Mongolia, one straight line (about 3,300 km on the globe).
  far: { win: [50, 120, 40.5], paths: [RIV], marks: [["link", 71.55, 32.95, 107, 47.9]], words: [["மங்கோலியா", 95.5, 48.4, 52, MP.ink, 0.05]], towns: [["battle", "l", { big: 1, red: 1 }]] },
  // N06 line 3: the Tangut state, north-west China ("about here": the gold wash is ours, not a border).
  tangut: { win: [50, 120, 40.5], paths: [RIV], washes: [[104.2, 38.6, 4.6, 2.3, "blue", -24]], words: [["மங்கோலியா", 104, 46.2, 46, MP.ink2, 0.05], ["டாங்குட் நாடு", 103.6, 34.4, 46, MP.blue, 0.04], ["சீனா", 113, 31.4, 46, MP.ink2, 0.05]], towns: [["battle", "l", { red: 1 }]] },
};
for (const [k, v] of Object.entries(MAPS)) v._name = k;
