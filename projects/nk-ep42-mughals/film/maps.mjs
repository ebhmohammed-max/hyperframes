// EP42 maps and the battle plan, drawn in code. Coastlines: film/land50.json (Natural Earth 1:50m land, public domain).
// Every map is a sketch: places are dots at their real positions, routes are straight strokes between them (never a surveyed road),
// and the extent of the empire is a rough outline drawn by hand from historical atlases (FACT_SHEET.md says so; the plate says "தோராயம்").
//   mapPlate(id, name, T, a0, a1) → { html, js, snd }     T(i) = film time of sentence i of the line; a0, a1 = the plate's time on screen
// Views: N (1640 × 660: Persia to Bihar, for Babur's and Humayun's roads), S (760 × 660 panel on the right: the subcontinent; a text
// column on the left carries the words of the line).
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";
import { T as C, mark, tw } from "./tree.mjs";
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
const VN = view(65, 38, 24, 1640, 660), VS = view(79.5, 39.8, 6, 760, 660), VO = view(73, 24, 24.5, 760, 660), VD = view(79, 18, 21, 760, 660);
const P = { fergana: [71.8, 40.4], kabul: [69.2, 34.5], delhi: [77.2, 28.6], agra: [78.0, 27.2], lahore: [74.3, 31.5], chausa: [83.9, 25.5], kannauj: [79.9, 27.05], sasaram: [84.0, 24.9], bhakkar: [68.8, 27.7], umarkot: [69.74, 25.36], kandahar: [65.7, 31.6], herat: [62.2, 34.3], mashhad: [59.6, 36.3], qazvin: [50.0, 36.3], kaveri: [79.8, 11.1], bengal: [88.3, 24.2], awadh: [81.0, 26.8], hyd: [78.5, 17.4], bijapur: [75.72, 16.83], golconda: [78.4, 17.38], deccan: [75.3, 19.9], gujarat: [72.6, 23.0], rajmahal: [87.8, 25.05], calcutta: [88.35, 22.57] };
// the great rivers, each a rough line through a few known points (for orientation only; not surveyed courses)
const RIVERS = [
  [[81.0, 31.2], [78.5, 33.6], [75.9, 35.5], [74.6, 35.6], [72.9, 34.0], [71.6, 32.6], [70.9, 30.6], [70.8, 28.9], [68.9, 27.5], [68.3, 25.4], [67.6, 24.0]], // Indus
  [[77.6, 30.4], [77.2, 28.6], [77.7, 27.5], [78.0, 27.2], [79.4, 26.2], [81.9, 25.4]], // Yamuna
  [[78.2, 30.0], [78.6, 28.6], [79.9, 27.0], [80.4, 26.4], [81.9, 25.4], [83.0, 25.3], [84.0, 25.6], [85.1, 25.6], [87.3, 25.3], [88.0, 24.7], [88.4, 22.6], [88.2, 21.8]], // Ganges
  [[73.5, 37.0], [71.5, 37.0], [69.3, 37.1], [67.0, 37.3], [64.5, 38.6], [62.0, 40.4], [60.5, 41.8]], // Amu Darya
  [[73.5, 40.9], [70.5, 40.3], [69.2, 40.4], [68.3, 41.4], [67.2, 43.2]], // Syr Darya
  [[73.7, 20.0], [76.5, 19.3], [78.6, 18.8], [80.2, 18.6], [81.8, 16.8]], // Godavari
  [[75.9, 12.4], [77.3, 12.0], [78.2, 11.1], [79.0, 10.9], [79.8, 11.2]], // Kaveri
];
// rough outlines of the empire (longitude, latitude), clipped to the land: at Akbar's death (1605) and at its greatest extent (about 1700)
const AKBAR = [[69.2, 34.6], [72, 35.5], [75.5, 35.3], [77, 33], [78.5, 31], [80.5, 29.2], [83.5, 27.8], [87.5, 26.6], [90, 26], [91.8, 24.8], [91.5, 22.6], [89, 21.3], [87, 20.8], [86.3, 19.6], [84.5, 19.5], [81, 19.5], [78, 19.2], [75.5, 19.3], [73.2, 19.6], [72.3, 20.2], [70, 20.3], [68.3, 22], [66.8, 24], [66, 25.2], [64.8, 27.5], [64.5, 30], [65.5, 32], [67, 33.8]];
const AURANG = [[68.2, 34.5], [71, 36], [75, 36], [78, 34.5], [79, 31.5], [81, 29.5], [84, 27.8], [88, 26.8], [91.5, 26.6], [92.6, 24.5], [92.6, 20.8], [90, 20.8], [87.5, 20.3], [86.3, 18.8], [84.4, 17.3], [82.4, 15.4], [80.8, 14], [80.8, 12], [80.4, 10.5], [79, 10.3], [78, 11], [77.2, 12.3], [76.2, 13.5], [75.2, 14.3], [74.4, 15.2], [73.4, 16], [72.8, 18], [72.3, 20.2], [70, 20.3], [68.3, 22], [66.8, 24], [66, 25.2], [64.8, 27.5], [65, 29.5], [66.5, 31.5], [67, 33.5]];

export const MAP_CSS = `
    .mp { position: absolute; left: 140px; top: 128px; width: 1640px; height: 660px; }
    .mp svg { position: absolute; top: 0; overflow: visible; }
    .mp-col { position: absolute; left: 0; top: 0; width: 840px; height: 660px; }
    .mp-b { position: absolute; left: 0; width: 840px; font: 600 104px/1.25 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${C.gold}; white-space: nowrap; opacity: 0; }
    .mp-t { position: absolute; left: 0; width: 840px; font: 600 48px/1.45 "NK Serif Tamil", serif; color: ${C.ink}; white-space: nowrap; opacity: 0; }
    .mp-s { position: absolute; left: 0; width: 840px; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${C.dim}; white-space: nowrap; opacity: 0; }`;

export function mapPlate(id, name, T, a0, a1) {
  const S = name !== "flight", V = name === "origin" ? VO : name === "defeats" ? VD : S ? VS : VN, OX = S ? 880 : 0;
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
  const poly = (k, pts, t, fill = "rgba(224,169,63,0.42)", stroke = C.gold, d = 0.9) => { svg += `<path id="${id}-${k}" d="${pts.map(xy).map(([x, y], i) => (i ? "L" : "M") + f(x) + " " + f(y)).join("")}Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round" clip-path="url(#${id}-lc)" opacity="0"/>`; show(k, t, d); };
  const blob = (k, ll, t, rad = 62) => { const [x, y] = xy(ll); svg += `<circle id="${id}-${k}" cx="${f(x)}" cy="${f(y)}" r="${rad}" fill="rgba(226,85,63,0.4)" stroke="${C.red}" stroke-width="2.5" opacity="0"/>`; show(k, t, 0.5); snd.push(["pop", t, 0.08]); };
  let cy = 40, nc = 0;
  const tx = (cls, s, t, gap = 0) => { const k = `c${++nc}`, F = cls === "b" ? 104 : cls === "t" ? 48 : 28, fs = Math.min(F, Math.floor(800 / tw(s, cls === "t"))), h = Math.round(fs * (cls === "b" ? 1.27 : 1.5)); cy += gap; col += `<div id="${id}-${k}" class="mp-${cls}" style="top: ${cy}px; font-size: ${fs}px">${esc(s)}</div>`; js += `      tl.fromTo("#${id}-${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, ${r(Math.min(a1 - 0.6, Math.max(a0 + 0.25, t)))});\n`; cy += h; };

  if (name === "origin") { // N02 line 1: lost his own country, took Kabul, looked south
    dot("d1", "fergana", a0 + 0.3, C.gold, 10); lab("l1", "fergana", "ஃபெர்கானா", a0 + 0.4, 18, 12, C.gold, 32);
    tx("t", "சின்ன வயசுலயே அரசன்", a0 + 0.4, 70);
    cross("x1", "fergana", T(1) + 0.6, 17); tx("t", "சொந்த நாட்டையே இழந்தார்", T(1) + 0.4, 10);
    dot("d2", "kabul", T(2) + 0.3, C.gold, 11); lab("l2", "kabul", "காபூல்", T(2) + 0.4, -18, 10, C.gold, 34, "end"); line("r1", ["fergana", "kabul"], T(2) - 0.4, 0.9, C.gold, 4, "", false);
    tx("b", "1504 · காபூல்", T(2) + 0.2, 30);
    line("r2", ["kabul", [72.5, 32.3], [76.4, 29.2]], T(3), 1.3, C.gold, 6); dot("d3", "delhi", T(3) + 0.9, C.ink, 9); lab("l3", "delhi", "டெல்லி", T(3) + 1.0, 18, 12, C.ink, 32);
    tx("t", "அங்க இருந்து தெற்கப் பார்த்தார்", T(3), 20);
    snd.push(["whoosh-short", T(3), 0.08]);
  } else if (name === "defeats") { // N03 line 2: Sher Shah in the east, Chausa 1539, Kannauj 1540, Kamran no help
    dot("d0", "delhi", a0 + 0.3, C.gold, 11); lab("l0", "delhi", "டெல்லி", a0 + 0.4, -18, -14, C.gold, 34, "end");
    tx("s", "கிழக்க ஒரு ஆப்கானிய தளபதி", a0 + 0.4, 50); tx("t", "ஷேர் ஷா சூரி", T(1), 0);
    lab("l1", "sasaram", "ஷேர் ஷா சூரி", T(1), -10, 62, C.red, 32, "middle"); ring("g1", "sasaram", T(1), 20, C.red);
    cross("x2", "chausa", T(2), 16); lab("l2", "chausa", "சௌசா", T(2) + 0.1, 0, -30, C.ink, 30, "middle"); tx("b", "1539 · சௌசா", T(2), 26);
    cross("x3", "kannauj", T(3), 16); lab("l3", "kannauj", "கன்னோஜ்", T(3) + 0.1, 0, -30, C.ink, 30, "middle"); tx("b", "1540 · கன்னோஜ்", T(3), 0);
    tx("t", "ரெண்டு போர்லயும் தோத்தார்", T(4), 20);
    dot("d5", "lahore", T(5), C.dim, 10); lab("l5", "lahore", "காம்ரான்", T(5) + 0.1, 0, -26, C.ink, 32, "middle"); tx("t", "காம்ரான் உதவிக்கு வரல", T(5), 6);
  } else if (name === "flight") { // N03 line 3 from sentence 2: Umarkot 1542, Akbar born; back with the Shah's troops
    dot("d0", "delhi", a0 + 0.2, C.dim, 10); lab("l0", "delhi", "டெல்லி", a0 + 0.3, 20, 12, C.ink, 34);
    line("r1", ["delhi", "lahore", "bhakkar", "umarkot"], a0 + 0.3, Math.max(1.2, T(2) + 1.6 - a0), C.red, 5, "", false);
    dot("d1", "umarkot", T(2) + 1.5, C.gold, 12); lab("l1", "umarkot", "உமர்கோட் · 1542", T(2) + 1.6, 26, 14, C.ink, 34); lab("l2", "umarkot", "அக்பர்", T(3), -26, 16, C.gold, 44, "end");
    line("r2", ["umarkot", "kandahar", "herat", "mashhad", "qazvin"], T(4) - 0.3, 1.2, C.red, 5, "4 12", false); lab("l3", [54.5, 31.5], "பாரசீகம்", T(4) + 0.4, 0, 0, C.ink, 46, "middle");
    line("r3", ["qazvin", [55, 34.6], [62.6, 32.6], [66.4, 30.6], "kabul", "lahore", [76.8, 29.0]], T(4) + 1.3, Math.max(1.2, a1 - T(4) - 2.2), C.gold, 6);
  } else if (name === "s:extent0") { // N01 line 2, first sentence: about 4 million km², Kabul to the Kaveri
    poly("p", AURANG, a0 + 0.4);
    tx("s", "உச்சத்துல", a0 + 0.3, 60); tx("b", "சுமார் 40 லட்சம்", a0 + 0.5); tx("t", "சதுர கிலோமீட்டர்", a0 + 0.9);
    dot("d1", "kabul", T(0.62), C.ink); lab("l1", "kabul", "காபூல்", T(0.62), 14, -14); dot("d2", "kaveri", T(0.62) + 0.5, C.ink); lab("l2", "kaveri", "காவிரி", T(0.62) + 0.5, 16, 10);
    tx("t", "காபூல்ல இருந்து", T(0.62), 44); tx("t", "காவிரி வரைக்கும்", T(0.62) + 0.5);
  } else if (name === "s:akbar") { // N04 line 6
    poly("p", AKBAR, a0 + 0.4);
    tx("b", "49 வருஷம்", a0 + 0.4, 60); tx("t", "அக்பரின் ஆட்சி · 1605 வரை", T(1), 0);
    dot("d1", "kabul", T(1.5), C.ink); lab("l1", "kabul", "காபூல்", T(1.5), 14, -14); lab("l2", [89.5, 16.5], "வங்காள விரிகுடா", T(1.5) + 0.5, 0, 0, C.dim, 28, "middle");
    tx("t", "காபூல்ல இருந்து", T(1.5), 44); tx("t", "வங்காள விரிகுடா வரைக்கும்", T(1.5) + 0.6);
  } else if (name === "s:aurangzeb") { // N07 line 0 from sentence 3
    poly("p0", AKBAR, a0 + 0.3, "rgba(224,169,63,0.22)", "rgba(224,169,63,0.6)", 0.5); poly("p", AURANG, T(3) + 0.9, "rgba(224,169,63,0.45)", C.gold, 1.4);
    tx("t", "பேரரசின் மிகப் பெரிய அளவு", a0 + 0.5, 90);
    dot("d1", "kabul", T(4), C.ink); lab("l1", "kabul", "காபூல்", T(4), 14, -14); dot("d2", "kaveri", T(4) + 0.6, C.ink); lab("l2", "kaveri", "காவிரி", T(4) + 0.6, 16, 10);
    tx("b", "காபூல் → காவிரி", T(4), 30);
  } else if (name === "s:sons") { // N06 line 2: four sons, three of them governors far away; the rumour; the three set out
    tx("t", "ஷாஜகானுக்கு நாலு மகன்கள்", a0 + 0.3, 60);
    const who = [["agra", "தாரா ஷிகோ", C.gold, 10, -18, "start"], ["rajmahal", "ஷுஜா", C.ink, 6, 42, "middle"], ["deccan", "ஔரங்கசீப்", C.ink, 18, 36, "start"], ["gujarat", "முராத்", C.ink, -16, -16, "end"]];
    who.forEach(([pl, nm, c, dx, dy, an], i) => { dot("d" + i, pl, T(1) + i * 0.55, c, 11); lab("l" + i, pl, nm, T(1) + i * 0.55 + 0.05, dx, dy, c, 32, an); });
    tx("b", "1657", T(3), 40); tx("t", "இறந்துட்டார்னு வதந்தி", T(4));
    [["rajmahal", [80.2, 26.4]], ["deccan", [77.6, 25.6]], ["gujarat", [76.4, 26.3]]].forEach(([a, b], i) => line("r" + i, [a, b], T(5) + i * 0.2, 1.0, C.red, 5));
    snd.push(["whoosh-short", T(5), 0.08]);
  } else if (name === "s:deccan") { // N07 line 2: south in 1681, never back; Bijapur, Golconda; the Marathas
    poly("p0", AKBAR, a0 + 0.3, "rgba(224,169,63,0.2)", "rgba(224,169,63,0.5)", 0.5);
    dot("d0", "delhi", a0 + 0.3, C.gold, 10); line("r1", ["delhi", [76.3, 24], "deccan"], T(0) + 0.5, 1.6, C.gold, 5);
    tx("b", "1681", a0 + 0.4, 40); tx("t", "தெற்க, தக்காணத்துக்கு", T(0) + 1.2); tx("t", "திரும்பி வரவே இல்ல", T(1));
    dot("d2", "bijapur", T(2), C.ink, 9); lab("l2", "bijapur", "பிஜாப்பூர்", T(2) + 0.05, 2, 40, C.ink, 27, "end"); dot("d3", "golconda", T(2) + 0.7, C.ink, 9); lab("l3", "golconda", "கோல்கொண்டா", T(2) + 0.75, 14, 12, C.ink, 27);
    [[73.45, 18.25], [73.75, 17.5], [74.1, 16.7], [73.6, 19.1], [73.9, 18.6]].forEach((ll, i) => { const [x, y] = xy(ll); svg += `<path id="${id}-f${i}" d="M${f(x - 8)} ${f(y + 7)}L${f(x)} ${f(y - 9)}L${f(x + 8)} ${f(y + 7)}Z" fill="${C.red}" stroke="${C.deep}" stroke-width="1.5" opacity="0"/>`; show("f" + i, T(3) + i * 0.12, 0.25); });
    lab("l4", [73.2, 19.6], "மராட்டியர்கள்", T(3), -18, 0, C.red, 27, "end"); tx("t", "ஆனா மராட்டியர்கள் அடங்கல", T(3), 40);
  } else if (name === "s:split") { // N08 line 2 from sentence 3: Bengal, Awadh, Hyderabad
    poly("p0", AURANG, a0 + 0.3, "rgba(224,169,63,0.2)", "rgba(224,169,63,0.5)", 0.5);
    [["bengal", "வங்காளம்", 0, 96], ["awadh", "அவத்", 0, -74], ["hyd", "ஹைதராபாத்", 0, 96]].forEach(([pl, nm, dx, dy], i) => { blob("b" + i, pl, T(3) + i * 0.75, 58); lab("l" + i, pl, nm, T(3) + i * 0.75 + 0.1, dx, dy, C.ink, 32, "middle"); });
    tx("t", "பேருக்கு மட்டும் பேரரசருக்குக் கீழ", T(3.5), 120); tx("t", "உண்மையில தனி அரசர்கள்", T(3.82), 10);
  } else if (name === "s:shrink") { // N08 line 4: Marathas, Afghans, the Company; "from Delhi to Palam"
    poly("p", AURANG, a0 + 0.3, "rgba(224,169,63,0.4)", C.gold, 0.4); hide("p", T(0) + 0.8, Math.max(1.5, T(1) - T(0) - 0.8), 0.07);
    lab("l1", [75.6, 17.2], "மராட்டியர்கள்", T(0) + 1.0, 0, 0, C.red, 28, "middle"); lab("l2", [68.3, 33.2], "ஆப்கானியர்கள்", T(0.35) + 0.3, 0, 0, C.red, 30, "middle"); lab("l3", "calcutta", "கிழக்கிந்தியக் கம்பெனி", T(0.62), 30, 4, C.red, 28, "end");
    ring("g", "delhi", T(2) + 1.2, 16, C.gold); dot("d", "delhi", T(2) + 1.2, C.gold, 6); lab("l4", "delhi", "டெல்லி", T(2) + 1.3, 26, -10, C.gold, 34);
    tx("s", "ஷா ஆலம் பத்தி ஒரு கிண்டல் வரி", T(1), 110); tx("t", "ஷா ஆலமோட ஆட்சி,", T(2), 10); tx("t", "டெல்லியில இருந்து பாலம் வரைக்கும்", T(2) + 1.0);
  } else throw new Error("no map named " + name);

  const base = `<defs><clipPath id="${id}-vc"><rect x="0" y="0" width="${V.W}" height="${V.H}"/></clipPath><clipPath id="${id}-lc"><path d="${V.d}"/></clipPath></defs><rect x="0" y="0" width="${V.W}" height="${V.H}" fill="#0e1630"/><g clip-path="url(#${id}-vc)"><path d="${V.d}" fill="#473d33" stroke="rgba(243,234,216,0.5)" stroke-width="1.2" stroke-linejoin="round"/>${RIVERS.map((R) => `<path d="${R.map(V.p).map(([x, y], i) => (i ? "L" : "M") + f(x) + " " + f(y)).join("")}" fill="none" stroke="#4d6a9c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`).join("")}</g>`;
  const frame = `<rect x="1" y="1" width="${V.W - 2}" height="${V.H - 2}" fill="none" stroke="rgba(224,169,63,0.6)" stroke-width="2"/>`;
  const note = true ? `<text x="${V.W - 12}" y="${V.H - 14}" text-anchor="end" font-family="NK Sans Tamil, sans-serif" font-weight="500" font-size="20" fill="${C.dim}">தோராய வரைபடம்</text>` : "";
  const html = `      <div id="${id}-w" class="mp" style="opacity: 0">${S ? `<div class="mp-col">${col}</div>` : ""}<svg viewBox="0 0 ${V.W} ${V.H}" width="${V.W}" height="${V.H}" style="left: ${OX}px">${base}<g clip-path="url(#${id}-vc)">${svg}</g>${frame}${note}</svg></div>`;
  js = `      tl.fromTo("#${id}-w", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, ${r(a0)});\n` + js + `      tl.to("#${id}-w", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
  return { html, js, snd };
}

/** The battle plan of Panipat (N02 line 3): top view, not to scale. T(i) = time of sentence i. */
export function planPlate(id, T, a0, a1) {
  const W = 1640, H = 660; let s = "", js = ""; const snd = [];
  const show = (k, t, d = 0.35, to = 1) => { js += `      tl.fromTo("#${id}-${k}", { opacity: 0 }, { opacity: ${to}, duration: ${d}, ease: "power2.out" }, ${r(Math.min(a1 - 0.6, Math.max(a0 + 0.2, t)))});\n`; };
  const txt = (k, x, y, t_, size = 30, c = C.ink, a = "middle") => `<text id="${id}-${k}" x="${x}" y="${y}" text-anchor="${a}" font-family="NK Sans Tamil, NK Oswald, sans-serif" font-weight="600" font-size="${size}" fill="${c}" opacity="0">${esc(t_)}</text>`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#241c14"/><rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(224,169,63,0.6)" stroke-width="2"/>`;
  // Lodi's army: a wide block at the top, with elephants (dots) in front
  let el = ""; for (let i = 0; i < 18; i++) el += `<circle id="${id}-e${i}" cx="${420 + i * 47}" cy="${190 + (i % 3) * 16}" r="9" fill="#b9a58a" stroke="${C.deep}" stroke-width="1.5"/>`;
  s += `<g id="${id}-lodi" opacity="0"><rect x="330" y="40" width="980" height="130" rx="6" fill="rgba(226,85,63,0.28)" stroke="${C.red}" stroke-width="3"/>${el}</g>` + txt("tl", 820, 118, "இப்ராஹிம் லோடியோட படை", 36, C.ink);
  show("lodi", a0 + 0.3, 0.5); show("tl", a0 + 0.5);
  // the cart line
  let carts = ""; const N = 21, X0 = 400, DX = 40;
  for (let i = 0; i < N; i++) { const gap = i % 5 === 4; if (gap) continue; carts += `<rect x="${X0 + i * DX}" y="446" width="34" height="18" rx="3" fill="#8a6a3f" stroke="${C.gold}" stroke-width="2"/>`; if (i < N - 1 && (i + 1) % 5 !== 4) carts += `<line x1="${X0 + i * DX + 34}" y1="455" x2="${X0 + (i + 1) * DX}" y2="455" stroke="${C.ink}" stroke-width="2"/>`; }
  s += `<g id="${id}-carts" opacity="0">${carts}</g>` + txt("tc", 820, 520, "700 வண்டிகள் · கயிறால கட்டின சுவர்", 32, C.gold);
  js += `      tl.fromTo("#${id}-carts", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" }, ${r(Math.max(a0 + 0.4, T(0) + 0.4))});\n`; show("tc", T(0) + 0.9);
  // guns in the gaps
  let guns = ""; for (let i = 4; i < N; i += 5) guns += `<circle cx="${X0 + i * DX + 17}" cy="455" r="10" fill="${C.gold}" stroke="${C.deep}" stroke-width="2"/><line id="${id}-sh${i}" x1="${X0 + i * DX + 17}" y1="440" x2="${X0 + i * DX + 17}" y2="240" stroke="#ffd98a" stroke-width="3" stroke-dasharray="6 12" opacity="0"/>`;
  s += `<g id="${id}-guns" opacity="0">${guns}</g>` + txt("tg", 820, 420, "இடைவெளியில துப்பாக்கி வீரர்கள், பீரங்கிகள்", 28, C.ink);
  show("guns", T(1) + 0.2); show("tg", T(1) + 0.5); snd.push(["click-soft", T(1) + 0.2, 0.14]);
  s += `<rect id="${id}-bab" x="640" y="560" width="360" height="56" rx="6" fill="rgba(224,169,63,0.25)" stroke="${C.gold}" stroke-width="3" opacity="0"/>` + txt("tb", 820, 598, "பாபர்", 34, C.gold);
  show("bab", a0 + 0.4); show("tb", a0 + 0.6);
  // horse archers round both flanks
  for (const [k, d] of [["fl", "M360 470C200 430 170 230 300 110"], ["fr", "M1280 470C1440 430 1470 230 1340 110"]]) {
    s += `<path id="${id}-${k}" d="${d}" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>`;
    js += `      tl.fromTo("#${id}-${k}", { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" }, ${r(T(2) + 0.6)});\n`;
  }
  s += `<path id="${id}-flh" d="M276 136L300 110L310 146" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><path id="${id}-frh" d="M1364 136L1340 110L1330 146" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`;
  show("flh", T(2) + 1.9, 0.2); show("frh", T(2) + 1.9, 0.2);
  s += txt("tf1", 150, 330, "குதிரை", 28, C.gold) + txt("tf1b", 150, 368, "வில்லாளிகள்", 28, C.gold) + txt("tf2", 1490, 330, "குதிரை", 28, C.gold) + txt("tf2b", 1490, 368, "வில்லாளிகள்", 28, C.gold);
  for (const k of ["tf1", "tf1b", "tf2", "tf2b"]) show(k, T(2) + 0.8);
  snd.push(["whoosh-short", T(2) + 0.6, 0.08]);
  // the guns fire; the elephants turn back
  for (let i = 4; i < N; i += 5) js += `      tl.fromTo("#${id}-sh${i}", { opacity: 0 }, { opacity: 1, duration: 0.12, yoyo: true, repeat: 5, ease: "none" }, ${r(T(3) + 0.1 + (i % 3) * 0.12)});\n`;
  for (let i = 0; i < 18; i++) js += `      tl.to("#${id}-e${i}", { y: ${-40 - ((i * 37) % 70)}, x: ${((i * 53) % 90) - 45}, duration: 1.1, ease: "power2.out" }, ${r(T(3) + 0.5 + (i % 5) * 0.08)});\n`;
  s += txt("te", 820, 300, "பீரங்கிச் சத்தத்துல யானைகள் மிரண்டுச்சு", 30, "#ffd98a"); show("te", T(3) + 0.4); snd.push(["impact-bass-1", T(3) + 0.1, 0.12]);
  js += `      tl.to("#${id}-te", { opacity: 0, duration: 0.3 }, ${r(T(4) - 0.1)});\n      tl.to("#${id}-lodi", { opacity: 0.35, duration: 1.2, ease: "power1.inOut" }, ${r(T(4) + 0.5)});\n`;
  s += `<g id="${id}-end" opacity="0">${mark("x", 1200, 105, 30)}</g>`; show("end", T(4) + 1.6, 0.3);
  s += `<text x="${W - 14}" y="${H - 14}" text-anchor="end" font-family="NK Sans Tamil, sans-serif" font-weight="500" font-size="20" fill="${C.dim}">விளக்க வரைபடம் · அளவுப்படி அல்ல</text>`;
  const html = `      <div id="${id}-w" class="mp" style="opacity: 0"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="left: 0">${s}</svg></div>`;
  js = `      tl.fromTo("#${id}-w", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, ${r(a0)});\n` + js + `      tl.to("#${id}-w", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
  return { html, js, snd };
}
