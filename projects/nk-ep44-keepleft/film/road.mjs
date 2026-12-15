// EP44, the film's spine: one road with four milestones. The film walks it against time: milestone 1 (2017, today's rule) stands on the
// right, milestone 4 (1756) on the left, so that older is further left, as on any time line, and the walk goes backwards.
// A stone the film has not reached yet is blank and faint; when the film reaches it, its year is painted on.
// The stones are drawn like Indian highway milestones (white body, yellow cap). Drawn in code; nothing here is a picture.
// Sources of every year: FACT_SHEET.md.
import { esc } from "../kit/gen/lib.mjs";
export const T = { gold: "#f2c230", ink: "#f3efe4", dim: "rgba(243,239,228,0.62)", faint: "rgba(243,239,228,0.22)", red: "#e2553a", deep: "#0a0d12",
  road: "#272c35", edge: "#e9e4d6", stone: "#f0ebdd", pen: "#15171b", left: "#f2c230", right: "#86a9c4", land: "#353d4a" };
/** The four milestones: number, year, and the place word the voice says there. */
export const MILES = [
  { n: 1, y: "2017", l: "இந்தியா" },
  { n: 2, y: "1939", l: "ஆங்கிலேயர் ஆட்சி" },
  { n: 3, y: "1835", l: "இங்கிலாந்து" },
  { n: 4, y: "1756", l: "லண்டன் பாலம்" },
];
const f = (v) => Math.round(v * 10) / 10;
/** Estimated width of a Tamil text in em (the browser sets it at 0.9 to 0.95 of this; use it for limits, not for centring). */
export function tw(s, serif = false) {
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * (serif ? 1.12 : 1.0);
}
export const X4 = 360, STEP = 400, HALF = 62, WX0 = 1790; // x of milestone 4, distance between stones, half the road's width, where the walker starts (right edge)
/** x of milestone n. */
export const MX = (n) => X4 + (4 - n) * STEP;
/**
 * The road. `y` is its centre line. Ids: `${id}-rd` the road, `${id}-s${n}` a stone (faint until reached), `${id}-y${n}` its year,
 * `${id}-l${n}` the place word under the road, `${id}-w` the walker (an arrow head on the road, pointing left, drawn at x = WX0:
 * move it with x: MX(n) - WX0), `${id}-ln` a line along the road's far edge from stone 1 to stone 4 (hidden; the end card draws it).
 *   shown   stones 1 … shown carry their year      labels  stones 1 … labels carry their place word      at  the walker stands at this stone (0: at the start)
 */
export function road(id, { y, shown = 0, labels = 0, at = 0, w = 150, h = 190 }) {
  const yb = y - HALF - 16, rad = w / 2, yt = yb - h, x0 = 60, x1 = 1860;
  let s = `<defs><linearGradient id="${id}-g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.07" stop-color="#fff" stop-opacity="1"/><stop offset="0.93" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}-mk" maskUnits="userSpaceOnUse" x="${x0}" y="${y - HALF - 4}" width="${x1 - x0}" height="${2 * HALF + 8}"><rect x="${x0}" y="${y - HALF - 4}" width="${x1 - x0}" height="${2 * HALF + 8}" fill="url(#${id}-g)"/></mask></defs>`;
  s += `<g id="${id}-rd" mask="url(#${id}-mk)"><rect x="${x0}" y="${y - HALF}" width="${x1 - x0}" height="${2 * HALF}" fill="${T.road}"/><line x1="${x0}" y1="${y - HALF + 9}" x2="${x1}" y2="${y - HALF + 9}" stroke="${T.edge}" stroke-width="3" opacity="0.8"/><line x1="${x0}" y1="${y + HALF - 9}" x2="${x1}" y2="${y + HALF - 9}" stroke="${T.edge}" stroke-width="3" opacity="0.8"/><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${T.edge}" stroke-width="4" stroke-dasharray="46 30" opacity="0.7"/></g>`;
  s += `<line id="${id}-ln" x1="${MX(1)}" y1="${y}" x2="${MX(4)}" y2="${y}" stroke="${T.gold}" stroke-width="8" stroke-linecap="round" opacity="0"/>`;
  for (const m of MILES) {
    const cx = MX(m.n), on = m.n <= shown;
    const body = `M${cx - rad} ${yb}L${cx - rad} ${yt + rad}A${rad} ${rad} 0 0 1 ${cx + rad} ${yt + rad}L${cx + rad} ${yb}Z`, cap = `M${cx - rad} ${yt + rad + 6}L${cx - rad} ${yt + rad}A${rad} ${rad} 0 0 1 ${cx + rad} ${yt + rad}L${cx + rad} ${yt + rad + 6}Z`;
    s += `<g id="${id}-s${m.n}" opacity="${on ? 1 : 0.34}"><ellipse cx="${cx}" cy="${yb + 3}" rx="${rad + 22}" ry="9" fill="rgba(0,0,0,0.55)"/><path d="${body}" fill="${T.stone}"/><path d="${cap}" fill="${T.gold}"/><path d="${body}" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>` +
      `<text x="${cx}" y="${f(yt + rad * 0.74)}" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="${Math.round(w * 0.27)}" fill="${T.pen}">${m.n}</text>` +
      `<text id="${id}-y${m.n}" x="${cx}" y="${f(yb - (h - rad) * 0.3)}" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="${Math.round(w * 0.37)}" fill="${T.pen}" opacity="${on ? 1 : 0}">${m.y}</text></g>`;
    s += `<text id="${id}-l${m.n}" x="${cx}" y="${y + HALF + 50}" text-anchor="middle" font-family="NK Sans Tamil, sans-serif" font-weight="600" font-size="32" fill="${T.ink}" opacity="${m.n <= labels ? 1 : 0}">${esc(m.l)}</text>`;
  }
  const wx = at ? MX(at) - WX0 : 0;
  s += `<g id="${id}-w" transform="translate(${wx} 0)" opacity="${at ? 1 : 0}"><path d="M${WX0 + 20} ${y - 24}L${WX0 - 14} ${y}L${WX0 + 20} ${y + 24}" fill="none" stroke="${T.gold}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  return s;
}
/** GSAP lines: the film reaches stone n at time t (the stone comes up to full strength, its year is painted on). */
export function reach(id, n, t, cy) {
  return `      tl.to("#${id}-s${n}", { opacity: 1, duration: 0.3, ease: "power2.out" }, ${t});
      tl.fromTo("#${id}-y${n}", { opacity: 0, scale: 1.6, svgOrigin: "${MX(n)} ${cy}" }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, ${Math.round((t + 0.12) * 1000) / 1000});\n`;
}
