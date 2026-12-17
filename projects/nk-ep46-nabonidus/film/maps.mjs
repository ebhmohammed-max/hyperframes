// EP46: the maps. THE LOOK IS NEW: the land is clay, the sea and the two rivers are lapis glaze, names are incised (dark on clay),
// a road is a line of red ochre. Every map is one drawing made here from the same parts: the land (film/land.json, Natural Earth, no
// political borders), deserts and ranges placed by hand, the Euphrates and the Tigris placed by hand, towns, and lines between them.
// tools/mapgen.mjs renders each spec named in shots/shots.txt (look M) to a still; the film shows it like any other picture.
// Accuracy: towns to about 0.1°; rivers are today's courses, smoothed (the Euphrates ran further east past Sippar and Babylon then);
// lines between towns are straight-line links, NOT surveyed roads. Agade is not on any map: its site has not been found.
// Opis is placed near the Tigris north-east of Sippar; its exact site is debated.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const LAND = JSON.parse(readFileSync(join(HERE, "land.json"), "utf8"));
export const MP = { sea: "#071226", sea2: "#123068", land: "#cfa977", land2: "#b08a58", coast: "#4a2e17", sand: "#8f6a40", peak: "#5a3a1e", gold: "#b8321a", teal: "#1d4f9c", red: "#b8321a", ink: "#2a180b", dim: "rgba(42,24,11,0.62)", halo: "#f1dcb4", cream: "#f6ecd6" };

// towns: key → [lon, lat, Tamil name]
export const T = {
  babylon: [44.42, 32.54, "பாபிலோன்"], sippar: [44.25, 33.06, "சிப்பார்"], borsippa: [44.34, 32.39, "போர்சிப்பா"], ur: [46.1, 30.96, "ஊர்"], harran: [39.03, 36.86, "ஹர்ரான்"],
  opis: [44.56, 33.24, "ஓபிஸ்"], tema: [38.55, 27.63, "தேமா"], dadanu: [37.92, 26.62, "ததானு"], padakku: [40.47, 25.99, "பதக்கு"], hibra: [39.29, 25.7, "ஹிப்ரா"],
  yadihu: [39.95, 25.25, "யதீஹு"], yatribu: [39.61, 24.47, "யத்ரிபு"], anshan: [52.41, 30.01, "அன்ஷான்"], ecbatana: [48.52, 34.8, "எக்படானா"], nippur: [45.23, 32.13, "நிப்பூர்"],
  uruk: [45.64, 31.32, "உருக்"], larsa: [45.85, 31.29, "லார்சா"], qumran: [35.46, 31.74, "கும்ரான்"], carmania: [57.08, 30.28, "கார்மேனியா"], arbela: [44.01, 36.19, ""],
};
// lines: lists of town keys or [lon, lat] way points
export const R = {
  toTema: ["babylon", [42.2, 31.0], [40.2, 29.2], "tema"],
  arabia: ["tema", "dadanu", [38.6, 26.0], "hibra", "yadihu", "yatribu"], pad: ["tema", [39.6, 26.8], "padakku", "hibra"],
  cyrus: ["ecbatana", [46.9, 34.4], [45.4, 33.7], "opis", "sippar", "babylon"],
  sipbab: ["babylon", "sippar"], harhait: ["harran", "padakku"], temyat: ["tema", "yatribu"], babtema: ["babylon", "tema"],
};
// deserts [lon, lat, rx°, ry°, turn°], ranges (lists of [lon, lat]), lakes [lon, lat, rx°, ry°]
const DESERTS = [[41.2, 29.6, 3.4, 2.0, -28], [44.5, 26.6, 2.6, 1.5, -40], [39.6, 33.4, 2.2, 1.2, 10]]; // Nafud, Dahna, the Syrian desert (signs, not outlines)
const RANGES = [
  [[44.8, 36.2], [46.2, 34.9], [47.8, 33.4], [49.6, 32.0], [51.6, 30.6], [53.2, 29.2]], // Zagros
  [[36.4, 36.6], [38.2, 37.6], [40.5, 38.0], [43.0, 37.8]], // Taurus
  [[36.3, 28.2], [37.4, 26.3], [38.6, 24.3], [39.6, 22.4]], // Hejaz
];
// the two rivers, today's courses, smoothed (hand-placed points)
const RIVERS = {
  euph: [[38.9, 38.75], [38.3, 37.6], [38.0, 36.9], [38.2, 36.2], [39.0, 35.95], [40.15, 35.35], [40.95, 34.45], [42.0, 34.25], [42.85, 33.75], [43.75, 33.38], [44.05, 33.05], [44.28, 32.78], [44.42, 32.5], [44.5, 31.95], [45.3, 31.3], [46.25, 31.02], [47.42, 31.0]],
  tigr: [[40.2, 37.9], [42.2, 37.3], [43.12, 36.35], [43.3, 35.45], [43.7, 34.6], [44.38, 33.38], [44.58, 33.1], [45.0, 32.82], [45.85, 32.5], [46.7, 32.2], [47.15, 31.85], [47.42, 31.0], [47.75, 30.5], [48.5, 30.0]],
};
const LAKES = [];

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

/** projection for a window [lon0, lon1, centre latitude]; the centre latitude lands on y = 470 (the middle of what stays clear) */
export function proj([lon0, lon1, latc], cy = 470) {
  const k = 1920 / (((lon1 - lon0) * Math.PI) / 180), px = 1920 / (lon1 - lon0);
  const P = (lon, lat) => [(lon - lon0) * px, cy - (merc(lat) - merc(latc)) * k];
  P.px = px; return P;
}
const pt = (P, w) => (typeof w === "string" ? P(T[w][0], T[w][1]) : P(w[0], w[1]));
/** smooth path through points (Catmull-Rom → cubic Bézier) */
function spline(pts) {
  if (pts.length === 2) return `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], t = 0.18;
    d += `C${(p1[0] + (p2[0] - p0[0]) * t).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * t).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * t).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** spec → SVG (1920×1080).
 *  win [lon0, lon1, latc] · routes [[name, style, {arrow?}]] style: hi | lo | sea | sealo | myth | red | dash
 *  towns [[key, side, opt?]] side: r l t b (where the name stands), opt {big, dim, name}
 *  words [[text, lon, lat, size, colour?, spacing?]] names of lands, deserts, peoples, set wide and faint
 *  marks [[kind, lon, lat, …]]: ["x", lon, lat] a place where a journey was stopped · ["coin", lon, lat] a hoard
 *  dim: true → the whole map darker (when plates stand over it) */
/** towns asked for that lie outside the window of their map: filled by mapSvg, printed by tools/mapgen.mjs.
 *  (Whether every name stands inside the part of the frame that is always seen is measured in the browser by tools/mapgen.mjs: SAFE.) */
export const WARN = [];
export const SAFE = [76, 150, 1844, 770]; // inside the letterbox bars, above the caption band, with room for the camera's drift
export function mapSvg(spec) {
  const P = proj(spec.win, spec.cy || 470), px = P.px, rnd = rng(7 + Math.round(spec.win[0] * 13 + spec.win[1] * 7));
  let land = "";
  for (const ring of LAND) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const q = [];
    for (let i = 0; i < ring.length; i += 2) { const [x, y] = P(ring[i], Math.max(-60, Math.min(75, ring[i + 1]))); q.push(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < -200 || x0 > 2120 || y1 < -200 || y0 > 1280) continue;
    if (x1 - x0 < 2.5 && y1 - y0 < 2.5) continue;
    let d = `M${q[0].toFixed(1)} ${q[1].toFixed(1)}`, lx = q[0], ly = q[1];
    for (let i = 2; i < q.length; i += 2) { if (Math.abs(q[i] - lx) + Math.abs(q[i + 1] - ly) < 0.9 && i < q.length - 2) continue; d += `L${q[i].toFixed(1)} ${q[i + 1].toFixed(1)}`; lx = q[i]; ly = q[i + 1]; }
    land += d + "Z";
  }
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<defs>
  <radialGradient id="g-sea" cx="50%" cy="44%" r="75%"><stop offset="0" stop-color="${MP.sea2}"/><stop offset="1" stop-color="${MP.sea}"/></radialGradient>
  <radialGradient id="g-land" cx="50%" cy="44%" r="70%"><stop offset="0" stop-color="${MP.land}"/><stop offset="1" stop-color="${MP.land2}"/></radialGradient>
  <radialGradient id="g-vig" cx="50%" cy="44%" r="72%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0d04" stop-opacity="0.5"/></radialGradient>
  <filter id="f-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="f-coast" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>
  <clipPath id="c-land"><path d="${land}"/></clipPath>
</defs>
<rect width="1920" height="1080" fill="url(#g-sea)"/>
<path d="${land}" fill="none" stroke="#2f6fd0" stroke-width="18" opacity="0.45" filter="url(#f-coast)"/>
<path d="${land}" fill="url(#g-land)" stroke="${MP.coast}" stroke-width="1.4" stroke-linejoin="round"/>
<g clip-path="url(#c-land)">`;
  // lakes
  for (const [lo, la, rx, ry] of LAKES) { const [x, y] = P(lo, la); s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rx * px).toFixed(1)}" ry="${(ry * px * 1.25).toFixed(1)}" fill="${MP.sea2}" stroke="${MP.coast}" stroke-width="1"/>`; }
  // deserts: scattered grains inside an ellipse
  for (const [lo, la, rx, ry, turn] of DESERTS) {
    const [cx, cy] = P(lo, la), a = rx * px, b = ry * px * 1.25, n = Math.min(2600, Math.round((a * b) / 26)), tr = (turn * Math.PI) / 180;
    let g = "";
    for (let i = 0; i < n; i++) {
      const ang = rnd() * Math.PI * 2, rad = Math.sqrt(rnd()) * (0.75 + 0.25 * rnd()), ex = Math.cos(ang) * rad * a, ey = Math.sin(ang) * rad * b;
      const x = cx + ex * Math.cos(tr) - ey * Math.sin(tr), y = cy + ex * Math.sin(tr) + ey * Math.cos(tr);
      if (x < -10 || x > 1930 || y < -10 || y > 1090) continue;
      g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8 + rnd() * 1.1).toFixed(1)}"/>`;
    }
    s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(a * 0.96).toFixed(1)}" ry="${(b * 0.96).toFixed(1)}" transform="rotate(${turn} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${MP.sand}" opacity="0.13" filter="url(#f-coast)"/><g fill="${MP.sand}" opacity="0.5">${g}</g>`;
  }
  // ranges: rows of small peaks along a line
  const pk = Math.max(9, Math.min(26, px * 0.36));
  for (const line of RANGES) {
    const pts = line.map(([lo, la]) => P(lo, la)); let g = "";
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / (pk * 1.25)));
      for (let j = 0; j < n; j++) for (let row = 0; row < 2; row++) {
        const f = (j + (row ? 0.5 : 0) + rnd() * 0.3) / n, x = x0 + (x1 - x0) * f + (rnd() - 0.5) * pk * 0.5, y = y0 + (y1 - y0) * f + (row ? pk * 0.75 : 0) + (rnd() - 0.5) * pk * 0.4, h = pk * (0.75 + rnd() * 0.55), w = h * 0.95;
        if (x < -30 || x > 1950 || y < -30 || y > 1110) continue;
        g += `<path d="M${(x - w).toFixed(1)} ${(y + h * 0.45).toFixed(1)}L${x.toFixed(1)} ${(y - h * 0.55).toFixed(1)}L${(x + w).toFixed(1)} ${(y + h * 0.45).toFixed(1)}" fill="#c19a66" stroke="${MP.peak}" stroke-width="${Math.max(1.2, pk * 0.09).toFixed(1)}" stroke-linejoin="round"/><path d="M${x.toFixed(1)} ${(y - h * 0.55).toFixed(1)}L${(x + w * 0.28).toFixed(1)} ${(y + h * 0.05).toFixed(1)}L${(x - w * 0.1).toFixed(1)} ${(y + h * 0.3).toFixed(1)}" fill="none" stroke="${MP.peak}" stroke-width="${Math.max(1, pk * 0.06).toFixed(1)}" opacity="0.55"/>`;
      }
    }
    s += `<g opacity="0.8">${g}</g>`;
  }
  for (const k of spec.rivers || []) { const d = spline(RIVERS[k].map(([lo, la]) => P(lo, la))); s += `<path d="${d}" fill="none" stroke="#1d4f9c" stroke-width="${Math.max(5, Math.min(11, px * 0.11)).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`; }
  s += `</g>`;
  if (spec.dim) s += `<rect width="1920" height="1080" fill="#2a180b" opacity="0.28"/>`;
  // words of lands and peoples
  for (const [text, lo, la, size, col, sp] of spec.words || []) { const [x, y] = P(lo, la); s += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="NK Anek Tamil, NK Sans Tamil" font-weight="500" font-size="${size}" letter-spacing="${sp ?? 0.16}em" fill="${col || MP.dim}" opacity="0.92" paint-order="stroke" stroke="${MP.halo}" stroke-width="5" stroke-opacity="0.5">${esc(text)}</text>`; }
  // routes
  const ST = { hi: [MP.gold, 6, "", 1, 1], lo: [MP.gold, 3.2, "", 0.5, 0], dash: [MP.gold, 4.5, "14 12", 0.95, 0], sea: [MP.teal, 6, "", 1, 1], sealo: [MP.teal, 3.6, "4 10", 0.75, 0], myth: [MP.red, 7, "", 1, 1], red: [MP.red, 5, "12 12", 0.95, 0], white: [MP.ink, 5, "", 1, 0], ink: [MP.ink, 5, "12 10", 0.95, 0] };
  let rs = "", glow = "";
  for (const [name, style, o = {}] of spec.routes || []) {
    const [col, w, dash, op, gl] = ST[style], pts = R[name].map((q) => pt(P, q)), d = spline(pts);
    if (gl) glow += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w * 3}" stroke-linecap="round" opacity="0.4"/>`;
    rs += `<path d="${d}" fill="none" stroke="${MP.halo}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round" opacity="${0.5 * op}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="${dash ? "butt" : "round"}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""} opacity="${op}"/>`;
    if (o.arrow) { const a = pts.at(-2), b = pts.at(-1), an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 26; rs += `<path d="M${(b[0] - L * Math.cos(an - 0.42)).toFixed(1)} ${(b[1] - L * Math.sin(an - 0.42)).toFixed(1)}L${(b[0] + 6 * Math.cos(an)).toFixed(1)} ${(b[1] + 6 * Math.sin(an)).toFixed(1)}L${(b[0] - L * Math.cos(an + 0.42)).toFixed(1)} ${(b[1] - L * Math.sin(an + 0.42)).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; }
  }
  s += `<g filter="url(#f-glow)" opacity="0.5">${glow}</g>${rs}`;
  // marks
  for (const [kind, lo, la, a] of spec.marks || []) {
    const [x, y] = P(lo, la);
    if (kind === "x") s += `<g stroke="${MP.red}" stroke-width="7" stroke-linecap="round"><path d="M${x - 16} ${y - 16}L${x + 16} ${y + 16}M${x + 16} ${y - 16}L${x - 16} ${y + 16}"/></g>`;
    else if (kind === "coin") s += `<circle cx="${x}" cy="${y}" r="${a || 15}" fill="${MP.gold}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="${(a || 15) * 0.55}" fill="${MP.gold}" stroke="#7a4f10" stroke-width="2"/>`;
    else if (kind === "fire") s += `<circle cx="${x}" cy="${y}" r="${a || 40}" fill="${MP.red}" opacity="0.28" filter="url(#f-glow)"/><circle cx="${x}" cy="${y}" r="${(a || 40) * 0.42}" fill="none" stroke="${MP.red}" stroke-width="5"/>`;
    else if (kind === "ring") s += `<circle cx="${x}" cy="${y}" r="${a || 60}" fill="none" stroke="${MP.ink}" stroke-width="3" stroke-dasharray="6 9" opacity="0.8"/>`;
  }
  // towns
  for (const [key, side = "r", o = {}] of spec.towns || []) {
    const [x, y] = P(T[key][0], T[key][1]), name = o.name ?? T[key][2], fs = o.big ? 44 : o.small ? 28 : 34, r_ = o.big ? 10 : 7, gap = r_ + 10;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r_ + 5}" fill="${MP.halo}" opacity="0.7"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r_}" fill="${o.dim ? MP.sand : MP.ink}" stroke="${MP.gold}" stroke-width="${o.big ? 4 : 3}"/>`;
    if (!name) continue;
    if (x < 0 || x > 1920 || y < 0 || y > 1080) { WARN.push(`${spec._name || "?"}: town ${key} lies outside the window`); continue; }
    const tx = side === "r" ? x + gap : side === "l" ? x - gap : x, ty = side === "t" ? y - gap - 6 : side === "b" ? y + gap + fs * 0.82 : y + fs * 0.34, an = side === "r" ? "start" : side === "l" ? "end" : "middle";
    s += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${an}" font-family="NK Anek Tamil, NK Sans Tamil" font-weight="${o.big ? 700 : 600}" font-size="${fs}" fill="${o.dim ? MP.dim : MP.ink}" paint-order="stroke" stroke="${MP.halo}" stroke-width="7" stroke-linejoin="round" stroke-opacity="0.75">${esc(name)}</text>`;
  }
  s += `<rect width="1920" height="1080" fill="url(#g-vig)"/></svg>`;
  return s;
}

/** the maps of the film. Names stand only where the voice of that clip says them. */
const MESO = [38.5, 51.5, 33.4], AR = [30.5, 53.5, 30.0];
export const MAPS = {
  // N01, N12: the city
  babylon: { win: MESO, rivers: ["euph", "tigr"], towns: [["babylon", "l", { big: 1 }]] },
  // N01: the city he ruled and the oasis he lived in
  two: { win: AR, rivers: ["euph", "tigr"], towns: [["babylon", "r", { big: 1 }], ["tema", "l", { big: 1 }]] },
  // N02: the mother's city in the north
  harran: { win: [32, 54, 34.8], rivers: ["euph", "tigr"], towns: [["babylon", "l", { big: 1 }], ["harran", "r", { big: 1 }]] },
  // N03: Sippar, about 60 km north of Babylon
  sippar: { win: [42.2, 46.8, 32.75], rivers: ["euph", "tigr"], routes: [["sipbab", "ink"]], towns: [["babylon", "l", { big: 1 }], ["sippar", "l", { big: 1 }]], words: [["60 கி.மீ.", 44.78, 32.74, 42, MP.ink, 0.02]] },
  // N06: Ur in the south
  ur: { win: [38.5, 51.5, 32.1], rivers: ["euph", "tigr"], towns: [["babylon", "l"], ["sippar", "l"], ["ur", "b", { big: 1 }]] },
  // N07: he leaves for Tema, about 800 km in a straight line
  toTema: { win: AR, rivers: ["euph", "tigr"], routes: [["babtema", "ink"]], towns: [["babylon", "r", { big: 1 }], ["tema", "l", { big: 1 }]], words: [["800 கி.மீ.", 42.9, 30.3, 42, MP.ink, 0.02]] },
  // N07: the six towns of the Harran stele
  six: { win: [31.5, 47.5, 26.1], routes: [["arabia", "hi"], ["pad", "lo"]], towns: [["tema", "t", { big: 1 }], ["dadanu", "l"], ["padakku", "r"], ["hibra", "l"], ["yadihu", "r", { small: 1 }], ["yatribu", "b", { big: 1 }]] },
  // N08: the king in Tema, the court in Akkad
  apart: { win: AR, rivers: ["euph", "tigr"], towns: [["babylon", "r", { big: 1 }], ["tema", "l", { big: 1 }]], words: [["அக்காட்", 46.4, 31.9, 40, MP.dim, 0.24]] },
  // N10: one name in two places, over 1,000 km apart
  padakku: { win: [18.5, 63.5, 31.3], cy: 472, rivers: ["euph", "tigr"], routes: [["harhait", "ink"]], towns: [["harran", "r", { big: 1 }], ["padakku", "r", { big: 1, name: "அல்-ஹாயித்" }]] },
  // N12: Opis, Sippar, Babylon
  fall: { win: [41.6, 47.6, 32.9], rivers: ["euph", "tigr"], routes: [["cyrus", "hi", { arrow: 1 }]], towns: [["opis", "r", { big: 1 }], ["sippar", "l", { big: 1 }], ["babylon", "l", { big: 1 }], ["borsippa", "b"]] },
  // N13: where he is said to have ended
  carmania: { win: [38.5, 62.5, 32], rivers: ["euph", "tigr"], towns: [["babylon", "l", { big: 1 }], ["carmania", "t", { big: 1 }]] },
  // N14: the places of the finds
  finds: { win: [23, 61, 32.1], cy: 471, rivers: ["euph", "tigr"], towns: [["harran", "r", { big: 1 }], ["sippar", "r"], ["babylon", "l", { big: 1 }], ["ur", "b", { big: 1 }], ["tema", "l", { big: 1 }], ["qumran", "l"]] },
  blank: { win: AR, rivers: ["euph", "tigr"] },
};
for (const [k, v] of Object.entries(MAPS)) v._name = k;
