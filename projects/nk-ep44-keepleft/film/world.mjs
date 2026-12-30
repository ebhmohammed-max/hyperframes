// EP44: the world map of the two sides. Countries that keep right in sign blue, countries that keep left in road-marking yellow.
// Shapes: film/world.json (tools/worldgen.mjs: Natural Earth 1:50m, Equal Earth projection; the list of the 54 left-hand states is there).
// A state too small to see carries a dot. No borders are drawn: the map shows two groups, not frontiers.
//   { k: "world", pre: ["R"], lit: [["R" | "L" | "IN" | "UK", i], …], names: [[text, lon, lat, i, anchor?, dx?, dy?], …],
//     labs: [[text, i, cls?], …], arc: i, ask: i, keep: true }
//   pre    groups already lit when the plate opens (a plate that carries on from the line before; it then opens without a fade)
//   lit    a group takes its colour at sentence i ("L" is every left-hand country: India, the United Kingdom and the others)
//   names  a name set on the map at sentence i      labs  the words under the map, in a row, each at its sentence
//   arc    at sentence i a line runs from Britain to India      ask  at sentence i a question mark stands at Britain
//   keep   the plate ends without a fade (the next line's plate takes over)
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";
import { T } from "./road.mjs";
const Wd = JSON.parse(readFileSync(new URL("./world.json", import.meta.url), "utf8"));
const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2;
const S = 0.93, X0 = Math.round(960 - (Wd.W * S) / 2), Y0 = 132; // the map on the frame: scale, left, top
/** Frame position of a place (the same projection as tools/worldgen.mjs). */
export function at_(lon, lat) {
  const l = (lon * Math.PI) / 180, p = (lat * Math.PI) / 180, t = Math.asin(M * Math.sin(p)), t2 = t * t, t6 = t2 * t2 * t2;
  const x = (l * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))), y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return [r(X0 + S * (Wd.W / 2 + x * Wd.k)), r(Y0 + S * (Wd.yT - y) * Wd.k)];
}
const COL = { R: T.right, L: T.left, IN: T.left, UK: T.left };
export function worldPlate(id, p, at, a0, a1) {
  const pre = new Set(p.pre || []), on = (g) => pre.has(g) || (g !== "R" && pre.has("L"));
  const fill = (g) => (on(g) ? COL[g === "Lo" ? "L" : g] : T.land);
  let s = `<g transform="translate(${X0} ${Y0}) scale(${S})"><path id="${id}-R" d="${Wd.R}" fill="${fill("R")}"/><path id="${id}-Lo" d="${Wd.Lo}" fill="${fill("Lo")}"/><path id="${id}-IN" d="${Wd.IN}" fill="${fill("IN")}"/><path id="${id}-UK" d="${Wd.UK}" fill="${fill("UK")}"/>` +
    `<g id="${id}-dots" opacity="${pre.has("L") ? 1 : 0}">${Wd.dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${T.left}"/>`).join("")}</g></g>`;
  let js = "";
  const snd = [];
  for (const [g, i] of p.lit || []) {
    const t = at(i, 0.5), sel = g === "L" ? [`#${id}-Lo`, `#${id}-IN`, `#${id}-UK`] : [`#${id}-${g}`];
    for (const q of sel) js += `      tl.to("${q}", { fill: "${COL[g]}", duration: 0.9, ease: "power2.out" }, ${r(t)});\n`;
    if (g === "L") js += `      tl.to("#${id}-dots", { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(t + 0.3)});\n`;
    snd.push(["whoosh-short", t, 0.08]);
  }
  (p.names || []).forEach(([text, lon, lat, i, anchor = "start", dx = 14, dy = 12], k) => {
    const [x, y] = at_(lon, lat), t = at(i, 0.4 + k * 0.25);
    s += `<g id="${id}-n${k}" opacity="0"><circle cx="${x}" cy="${y}" r="6" fill="${T.ink}" stroke="${T.deep}" stroke-width="2"/><text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}" font-family="NK Sans Tamil, sans-serif" font-weight="700" font-size="38" fill="${T.ink}" stroke="${T.deep}" stroke-width="7" stroke-linejoin="round" paint-order="stroke fill">${esc(text)}</text></g>`;
    js += `      tl.fromTo("#${id}-n${k}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${r(t)});\n`;
    snd.push(["click-soft", t, 0.14]);
  });
  if (p.arc != null) { // Britain to India: a curve north of the straight line, drawn as it is said
    const [xa, ya] = at_(-1.5, 53), [xb, yb] = at_(77.5, 25), cx = (xa + xb) / 2, cy = Math.min(ya, yb) - 110, t = at(p.arc, 0.5);
    let len = 0, px = xa, py = ya; for (let u = 1; u <= 40; u++) { const v = u / 40, x = (1 - v) * (1 - v) * xa + 2 * v * (1 - v) * cx + v * v * xb, y = (1 - v) * (1 - v) * ya + 2 * v * (1 - v) * cy + v * v * yb; len += Math.hypot(x - px, y - py); px = x; py = y; }
    const L = Math.ceil(len) + 2, ang = (Math.atan2(yb - cy, xb - cx) * 180) / Math.PI;
    s += `<path id="${id}-arc" d="M${xa} ${ya}Q${r(cx)} ${r(cy)} ${xb} ${yb}" fill="none" stroke="${T.ink}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L}"/><path id="${id}-arh" d="M-20 -11L0 0L-20 11" transform="translate(${xb} ${yb}) rotate(${r(ang)})" fill="none" stroke="${T.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`;
    js += `      tl.to("#${id}-arc", { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, ${r(t)});\n      tl.to("#${id}-arh", { opacity: 1, duration: 0.2 }, ${r(t + 0.8)});\n`;
    snd.push(["whoosh-short", t, 0.1]);
  }
  if (p.ask != null) {
    const [x, y] = at_(-1.5, 53), t = at(p.ask, 0.5);
    s += `<g id="${id}-ask" opacity="0"><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${T.red}" stroke-width="5"/><text x="${x - 62}" y="${y + 38}" text-anchor="middle" font-family="NK Serif Tamil, serif" font-weight="700" font-size="120" fill="${T.red}" stroke="${T.deep}" stroke-width="8" stroke-linejoin="round" paint-order="stroke fill">?</text></g>`;
    js += `      tl.fromTo("#${id}-ask", { opacity: 0, scale: 1.8, svgOrigin: "${x} ${y}" }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, ${r(t)});\n`;
    snd.push(["impact-bass-2", t, 0.16]);
  }
  // the words under the map: one row, centred by the browser
  const labs = p.labs || [], LY = Y0 + Math.round(Wd.H * S) + 16;
  const row = labs.length ? `\n      <div id="${id}-wl" class="fx-wl" style="top: ${LY}px">${labs.map(([text, , cls = ""], k) => `<span id="${id}-b${k}" class="fx-wlb ${cls}">${esc(text)}</span>`).join("")}</div>` : "";
  labs.forEach(([, i], k) => { const t = at(i, 0.5 + k * 0.3); js += `      tl.fromTo("#${id}-b${k}", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, ${r(t)});\n`; snd.push(["pop", t, 0.08]); });
  const html = `      <div id="${id}-t" class="fxb"${p.pre ? "" : ' style="opacity: 0"'}><svg class="fx-svg" style="opacity: 1" viewBox="0 0 1920 1080">${s}</svg>${row}</div>`;
  js = (p.pre ? "" : `      tl.fromTo("#${id}-t", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, ${r(a0 + 0.1)});\n`) + js + (p.keep ? (labs.length ? `      tl.to("#${id}-wl", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.62)});\n` : "") : `      tl.to("#${id}-t", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`);
  return { html, js, snd };
}
export const WORLD_CSS = `
    .fx-wl { position: absolute; left: 0; width: 1920px; display: flex; justify-content: center; align-items: baseline; gap: 54px; }
    .fx-wlb { font: 700 46px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; color: ${T.ink}; white-space: nowrap; opacity: 0; }
    .fx-wlb.hi { color: ${T.left}; } .fx-wlb.rt { color: ${T.right}; } .fx-wlb.big { font-size: 60px; }`;
