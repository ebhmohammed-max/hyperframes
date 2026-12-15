// EP43 maps, drawn in code. Coastlines: film/land50.json (Natural Earth 1:50m land, public domain).
// Every map is a sketch: places are dots at their real positions; no borders are drawn (the plate says "தோராய வரைபடம்").
//   mapPlate(id, name, T, a0, a1) → { html, js, snd }     T(i) = film time of sentence i of the line; a0, a1 = the plate's time on screen
// Layouts: a 760 × 660 map panel on the right with the words of the line in a column on the left ("prov", "konkan"); or one wide
// 1640 × 660 map ("hanoi"). Against EP42: place names are set at 40 px (were 30), and a wide map carries its words inside the frame.
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";
import { T as C, mark, tw } from "./story.mjs";
const LAND = JSON.parse(readFileSync(new URL("./land50.json", import.meta.url), "utf8"));
const psi = (la) => (Math.log(Math.tan(Math.PI / 4 + (la * Math.PI) / 360)) * 180) / Math.PI;
const f = (v) => Math.round(v * 10) / 10;
function view(lonC, span, latB, W, H) {
  const s = W / span, pB = psi(latB), p = ([lo, la]) => [W / 2 + (lo - lonC) * s, H - (psi(la) - pB) * s];
  let d = "";
  for (const ring of LAND) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const P = ring.map(p);
    for (const [x, y] of P) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < -20 || x0 > W + 20 || y1 < -20 || y0 > H + 20) continue;
    let last = null, out = "";
    for (const [x_, y_] of P) { const x = Math.max(-300, Math.min(W + 300, x_)), y = Math.max(-300, Math.min(H + 300, y_)); if (last && Math.hypot(x - last[0], y - last[1]) < 1.6) continue; out += (last ? "L" : "M") + f(x) + " " + f(y); last = [x, y]; }
    d += out + "Z";
  }
  return { p, d, W, H };
}
const VI = view(79.5, 39.8, 6, 760, 660), VK = view(74.6, 9.6, 14.6, 760, 660), VH = view(91, 56, 3, 1640, 660);
const P = { bombay: [72.83, 18.95], madras: [80.27, 13.08], calcutta: [88.36, 22.57], delhi: [77.21, 28.61], ratnagiri: [73.3, 16.99], satara: [74.0, 17.69], hanoi: [105.85, 21.03], india: [79, 21.5] };
const RIVERS = [];

export const MAP_CSS = `
    .mp { position: absolute; left: 140px; top: 128px; width: 1640px; height: 660px; }
    .mp svg { position: absolute; top: 0; overflow: visible; }
    .mp-col { position: absolute; left: 0; top: 0; width: 840px; height: 660px; }
    .mp-b { position: absolute; left: 0; width: 840px; font: 600 104px/1.25 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${C.gold}; white-space: nowrap; opacity: 0; }
    .mp-t { position: absolute; left: 0; width: 840px; font: 600 48px/1.45 "NK Serif Tamil", serif; color: ${C.ink}; white-space: nowrap; opacity: 0; }
    .mp-s { position: absolute; left: 0; width: 840px; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${C.dim}; white-space: nowrap; opacity: 0; }`;

export function mapPlate(id, name, T, a0, a1) {
  const S = name !== "hanoi", V = name === "konkan" ? VK : S ? VI : VH, OX = S ? 880 : 0;
  let svg = "", col = "", js = ""; const snd = [];
  const xy = (ll) => V.p(typeof ll === "string" ? P[ll] : ll);
  const show = (k, t, d = 0.4, to = 1) => { js += `      tl.fromTo("#${id}-${k}", { opacity: 0 }, { opacity: ${to}, duration: ${d}, ease: "power2.out" }, ${r(Math.min(a1 - 0.6, Math.max(a0 + 0.2, t)))});\n`; };
  const hide = (k, t, d = 0.5, to = 0) => { js += `      tl.to("#${id}-${k}", { opacity: ${to}, duration: ${d}, ease: "power2.inOut" }, ${r(Math.min(a1 - 0.5, t))});\n`; };
  const dot = (k, ll, t, c = C.ink, rad = 8) => { const [x, y] = xy(ll); svg += `<circle id="${id}-${k}" cx="${f(x)}" cy="${f(y)}" r="${rad}" fill="${c}" stroke="${C.deep}" stroke-width="2" opacity="0"/>`; show(k, t, 0.3); };
  const ring = (k, ll, t, rad = 18, c = C.gold) => { const [x, y] = xy(ll); svg += `<circle id="${id}-${k}" cx="${f(x)}" cy="${f(y)}" r="${rad}" fill="none" stroke="${c}" stroke-width="3" opacity="0"/>`; show(k, t, 0.4); };
  const lab = (k, ll, s, t, dx = 14, dy = -14, c = C.ink, size = 30, a = "start") => { const [x, y] = xy(ll); svg += `<text id="${id}-${k}" x="${f(x + dx)}" y="${f(y + dy)}" text-anchor="${a}" font-family="NK Sans Tamil, NK Oswald, sans-serif" font-weight="600" font-size="${size}" fill="${c}" stroke="${C.deep}" stroke-width="6" stroke-linejoin="round" paint-order="stroke" opacity="0">${esc(s)}</text>`; show(k, t, 0.35); };
  const cross = (k, ll, t, s = 13) => { const [x, y] = xy(ll); svg += `<g id="${id}-${k}" opacity="0">${mark("x", f(x), f(y), s)}</g>`; show(k, t, 0.25); snd.push(["click-soft", t, 0.14]); };
  const line = (k, pts, t, d, c = C.gold, w = 5, dash = "", arrow = true) => {
    const Q = pts.map(xy), dd = Q.map(([x, y], i) => (i ? "L" : "M") + f(x) + " " + f(y)).join("");
    if (dash) { svg += `<path id="${id}-${k}" d="${dd}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash}" opacity="0"/>`; show(k, t, Math.min(d, 0.8)); }
    else { svg += `<path id="${id}-${k}" d="${dd}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>`; js += `      tl.fromTo("#${id}-${k}", { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: ${r(d)}, ease: "power1.inOut" }, ${r(Math.max(a0 + 0.2, t))});\n`; }
    if (arrow) { const [x1, y1] = Q.at(-1), [x0, y0] = Q.at(-2), an = Math.atan2(y1 - y0, x1 - x0), L = 20; svg += `<path id="${id}-${k}h" d="M${f(x1 - L * Math.cos(an - 0.45))} ${f(y1 - L * Math.sin(an - 0.45))}L${f(x1)} ${f(y1)}L${f(x1 - L * Math.cos(an + 0.45))} ${f(y1 - L * Math.sin(an + 0.45))}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`; show(k + "h", t + (dash ? 0.3 : d - 0.15), 0.25); }
  };
  const poly = (k, pts, t, fill = "rgba(217,164,65,0.42)", stroke = C.gold, d = 0.9) => { svg += `<path id="${id}-${k}" d="${pts.map(xy).map(([x, y], i) => (i ? "L" : "M") + f(x) + " " + f(y)).join("")}Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round" clip-path="url(#${id}-lc)" opacity="0"/>`; show(k, t, d); };
  const blob = (k, ll, t, rad = 62) => { const [x, y] = xy(ll); svg += `<circle id="${id}-${k}" cx="${f(x)}" cy="${f(y)}" r="${rad}" fill="rgba(226,85,63,0.4)" stroke="${C.red}" stroke-width="2.5" opacity="0"/>`; show(k, t, 0.5); snd.push(["pop", t, 0.08]); };
  let cy = 40, nc = 0;
  const tx = (cls, s, t, gap = 0) => { const k = `c${++nc}`, F = cls === "b" ? 104 : cls === "t" ? 48 : 28, fs = Math.min(F, Math.floor(800 / tw(s, cls === "t"))), h = Math.round(fs * (cls === "b" ? 1.27 : 1.5)); cy += gap; col += `<div id="${id}-${k}" class="mp-${cls}" style="top: ${cy}px; font-size: ${fs}px">${esc(s)}</div>`; js += `      tl.fromTo("#${id}-${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, ${r(Math.min(a1 - 0.6, Math.max(a0 + 0.25, t)))});\n`; cy += h; };

  if (name === "prov") { // N02 line 4: Bombay for fifteen years; Madras and Bengal joined; and Delhi?
    tx("b", "15 வருஷமா", T(0.4), 20); tx("t", "பம்பாய் மாகாணத்துல", T(0));
    dot("d1", "bombay", T(0) + 0.3, C.gold, 11); ring("r1", "bombay", T(0) + 0.5, 24); lab("l1", "bombay", "பம்பாய்", T(0) + 0.3, -20, 12, C.ink, 40, "end");
    tx("t", "மதராஸும் வங்காளமும்", T(1), 34);
    dot("d2", "madras", T(1) + 0.2, C.gold, 11); lab("l2", "madras", "மதராஸ்", T(1) + 0.2, 20, 14, C.ink, 40);
    dot("d3", "calcutta", T(1) + 0.9, C.gold, 11); lab("l3", "calcutta", "வங்காளம்", T(1) + 0.9, -4, 58, C.ink, 40, "middle");
    tx("b", "டெல்லி?", T(2), 34);
    ring("r4", "delhi", T(2) + 0.2, 20, C.red); lab("l4", "delhi", "டெல்லி", T(2) + 0.2, 28, -14, "#f2a08c", 40);
    tx("t", "ஒரு ஆவணமும் காட்டல", T(3.55));
    snd.push(["click-soft", T(0) + 0.3, 0.14], ["click-soft", T(1) + 0.2, 0.14], ["click-soft", T(1) + 0.9, 0.14], ["pop", T(2) + 0.2, 0.1]);
  } else if (name === "konkan") { // N04 line 0: 1887; the Government of Bombay asks about Ratnagiri and Satara
    tx("b", "1887", T(0), 20); tx("t", "பம்பாய் அரசே கேட்டுச்சு", T(1));
    dot("d1", "bombay", T(1) + 0.2, C.ink, 10); lab("l1", "bombay", "பம்பாய்", T(1) + 0.2, 22, 14, C.ink, 40);
    tx("t", "ரத்னகிரி, சதாரா", T(2), 34);
    dot("d2", "ratnagiri", T(2) + 0.1, C.gold, 11); ring("r2", "ratnagiri", T(2) + 0.3, 24); lab("l2", "ratnagiri", "ரத்னகிரி", T(2) + 0.1, 30, 46, C.gold, 40);
    dot("d3", "satara", T(2) + 0.8, C.gold, 11); ring("r3", "satara", T(2) + 1.0, 24); lab("l3", "satara", "சதாரா", T(2) + 0.8, 34, -6, C.gold, 40);
    tx("t", "ஒரு வதந்தி இருக்கு", T(2.45)); tx("t", "அதுல உண்மை இருக்குமா?", T(2.75));
    snd.push(["click-soft", T(2) + 0.1, 0.14], ["click-soft", T(2) + 0.8, 0.14]);
  } else if (name === "hanoi") { // N07 line 1, sentences 1 and 2: not India, not snakes. 1902, Hanoi.
    lab("l1", "india", "இந்தியா", T(1) + 0.3, 0, 0, C.dim, 54, "middle");
    const [ix, iy] = xy("india"); svg += `<line id="${id}-x1" x1="${f(ix - 128)}" y1="${f(iy - 12)}" x2="${f(ix + 128)}" y2="${f(iy - 24)}" stroke="#d8492c" stroke-width="7" stroke-linecap="round" opacity="0"/>`; show("x1", T(1) + 1.0, 0.25); // struck through, not crossed out: the word stays legible (the X of the first stills hid its middle) snd.push(["click-soft", T(1) + 1.0, 0.16]);
    dot("d2", "hanoi", T(2) + 0.5, C.gold, 12); ring("r2", "hanoi", T(2) + 0.7, 26); lab("l2", "hanoi", "ஹனோய்", T(2) + 0.5, 0, -44, C.ink, 54, "middle"); lab("l3", "hanoi", "1902", T(2), 0, 92, C.gold, 76, "middle");
    snd.push(["pop", T(2) + 0.5, 0.1]);
  } else throw new Error("no map named " + name);
  const base = `<defs><clipPath id="${id}-vc"><rect x="0" y="0" width="${V.W}" height="${V.H}"/></clipPath><clipPath id="${id}-lc"><path d="${V.d}"/></clipPath></defs><rect x="0" y="0" width="${V.W}" height="${V.H}" fill="#0b1a22"/><g clip-path="url(#${id}-vc)"><path d="${V.d}" fill="#3a4034" stroke="rgba(241,232,210,0.5)" stroke-width="1.2" stroke-linejoin="round"/>${RIVERS.map((R) => `<path d="${R.map(V.p).map(([x, y], i) => (i ? "L" : "M") + f(x) + " " + f(y)).join("")}" fill="none" stroke="#4d6a9c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`).join("")}</g>`;
  const frame = `<rect x="1" y="1" width="${V.W - 2}" height="${V.H - 2}" fill="none" stroke="rgba(217,164,65,0.6)" stroke-width="2"/>`;
  const note = true ? `<text x="${V.W - 12}" y="${V.H - 14}" text-anchor="end" font-family="NK Sans Tamil, sans-serif" font-weight="500" font-size="22" fill="${C.dim}">தோராய வரைபடம்</text>` : "";
  const html = `      <div id="${id}-w" class="mp" style="opacity: 0">${S ? `<div class="mp-col">${col}</div>` : ""}<svg viewBox="0 0 ${V.W} ${V.H}" width="${V.W}" height="${V.H}" style="left: ${OX}px">${base}<g clip-path="url(#${id}-vc)">${svg}</g>${frame}${note}</svg></div>`;
  js = `      tl.fromTo("#${id}-w", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, ${r(a0)});\n` + js + `      tl.to("#${id}-w", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
  return { html, js, snd };
}
