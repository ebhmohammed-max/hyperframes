// EP54: the look of the film, "the shaft" (the user: "complete visual and style change … but picture stays the same").
// EP47 to EP51 were PAGES (paper, the picture set in as a print). EP52 was THE DARK ROOM (white words on the picture, dark glass,
// round corners, heavy sans). EP53 was THE FORK BOARD (three flat fields: picture, cream band, indigo column; sans and Oswald).
// This film is underground, and its screen is made of what was in the workshop:
//   · THE PICTURE FILLS THE SCREEN. Along the right edge stands THE SHAFT RAIL (180 px, lamp-black rock): the ground in section,
//     drawn in line: the workshop shaft to 13 m with its room, the burial shaft to 30 m with six tombs, a scale in metres and a
//     clay marker at the depth where the film stands. Under it the depth in figures and the part.
//   · THE SPOKEN LINE IS A LABEL ON A POT: black ink on fired clay, a block that grows from the left edge and rests on a thin
//     dark foot strip. The foot strip carries the grade of the sentence (left) and the note on the picture (right).
//   · A FULL GRAPHIC IS CUT IN THE ROCK: lamp-black ground, linen letters, square corners, no glass, no glow. Words WRITTEN at
//     the time (a cup's label, Herodotus) stand as ink on a clay sherd; small labels over the picture are black cards with a gold edge.
//   · colours carry meaning: FIRED CLAY = found in the dig; GOLD = written at the time; NATRON WHITE = a laboratory finding;
//     a clay RING = the excavators' reading; FAIENCE = ours; hatched = not known.
//   · type: Noto Serif Tamil (bold for the spoken line and headings), figures in IBM Plex Mono (a measuring face). No sans.
//   · between parts the film goes down: the part card shows the section and the marker travels to the new depth.
// What is NOT new: the engine (film/gen.mjs, film/fx.mjs) and the pictures, which keep the series style (realistic documentary stills).
import { CLIPS, DEPTH } from "../script/script.mjs";

export const L = {
  paper: "#16110d", paper2: "#221a13", paperHi: "#efe4cd", ink: "#efe4cd", ink2: "#d2c4a4", dim: "rgba(239,228,205,0.66)", faint: "rgba(239,228,205,0.24)",
  red: "#e8804f", clay: "#c8683e", clayInk: "#170f0a", blue: "#56c4b6", blueHi: "#86dbd0", wash: "rgba(86,196,182,0.14)", ochre: "#e3b04b", coral: "#e8804f",
  col: "#16110d", cream: "#efe4cd", gold: "#e3b04b", white: "#f8f5ee", pit: "#070504",
};
/** the picture: the whole screen */
export const PIC = { x: 0, y: 0, w: 1920, h: 1080 };
/** the shaft rail at the right, the foot strip, and the zone of the clay label (the spoken line) above the foot strip */
export const RAIL = { x: 1740, w: 180 }, FOOT = { y: 1012, h: 68 }, COL = RAIL, BAND = { y: 836, h: 176 };
/** the free part of the picture (left of the rail, above the label) */
export const WIN = { x: 60, y: 60, w: 1620, h: 740 };
/** the ground of the cards, the title and the end: the rock */
export const PAPER = `background-color: ${L.paper};`;
/** a black card with a gold edge: a label laid over the picture */
export const SLIP = `background: ${L.paper}; border: 0; border-left: 10px solid ${L.gold}; border-radius: 0; box-shadow: 0 0 0 2px rgba(22,17,13,0.9), 0 14px 40px rgba(0,0,0,0.5);`;
/** a clay sherd with ink on it: words written at the time */
export const SHERD = `background: ${L.clay}; border: 0; border-radius: 0; box-shadow: 0 14px 40px rgba(0,0,0,0.5);`;
/** a faience-edged card: what is ours */
export const OURS = `background: ${L.paper}; border: 0; border-left: 10px solid ${L.blue}; border-radius: 0; box-shadow: 0 0 0 2px rgba(22,17,13,0.9), 0 14px 40px rgba(0,0,0,0.5);`;
export const HEAD = `"NK Serif Tamil", "NK Sans Tamil", serif`, NUMF = `"NK Plex Mono", "NK Serif Tamil", monospace`;
/** IBM Plex Mono, one file for every weight asked (no synthetic bold) */
export const PLEX = `@font-face{font-family:"NK Plex Mono";src:url("assets/fonts/IBMPlexMono-Medium.ttf");font-weight:300 800;font-display:block;}`;

/** rough width of a Tamil text in em (EP44's estimate) */
export function tw(s, serif = false) {
  const m_ = TW["700|" + s]; if (m_) return m_ / 100; // measured in the browser (tools/measure.mjs), Noto Serif Tamil Bold
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * 1.22; // Noto Serif Tamil Bold is about a fifth wider than the count (tools/measure.mjs)
}

import { readFileSync, existsSync } from "node:fs";
const TWP = new URL("../tools/textw.json", import.meta.url), TW = existsSync(TWP) ? JSON.parse(readFileSync(TWP, "utf8")) : {};
/** a heading broken into two lines near its middle, at a space */
export const halves = (t) => { const w = t.split(" "); let best = [t, ""], d = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "); if (Math.abs(a.length - b.length) < d) { d = Math.abs(a.length - b.length); best = [a, b]; } } return best; };
/** largest font size (px, at most cap) at which the text, set in Hind Madurai of that weight (500 or 700), is no wider than maxPx.
 *  Real widths from tools/measure.mjs (tools/textw.json); a text not measured falls back on the rough count, with a margin. */
export function fit(text, weight, maxPx, cap) { const w = TW[weight + "|" + text]; return Math.min(cap, Math.floor(w ? (maxPx / w) * 100 * 0.98 : maxPx / (1.3 * tw(text)))); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** The spine: the ground in section. Two shafts side by side: the workshop shaft (to 13 m, with its room) and the burial shaft
 *  (to 30 m, with six tombs; only the deepest, at 30 m, has a published depth: the other five are placed for the eye, and the
 *  large version says that it is a diagram). `depth` = where the film stands, in metres; `upto` = number of the part that runs
 *  (0 = the opening): the workshop is lit from part 2 on, the burial shaft from part 4 on; `all` = everything lit.
 *  `mini` = the narrow rail version (no words). The marker is the element `${id}-mk` (inside a group that stands at `depth`; move it by a relative y),
 *  the two shafts are `${id}-A` and `${id}-B`.  → { html, css, Y(d) } for a box of w × h at (x, y). */
export function shaft(id, { x, y, w, h, depth = 0, upto = 0, all = false, mini = false, fs = 28, note = true }) {
  const f = (v) => Math.round(v * 10) / 10;
  const yG = mini ? 34 : fs * 2.4, yB = h - (mini ? 14 : fs * 1.6), Y = (d) => f(yG + ((yB - yG) * d) / 31);
  const xS = mini ? 46 : fs * 3.1, xA = mini ? w * 0.56 : w * 0.5, xB = mini ? w * 0.84 : w * 0.78, sw = mini ? 13 : Math.round(w * 0.06);
  const litA = all || upto >= 2, litB = all || upto >= 4, oA = litA ? 1 : 0.34, oB = litB ? 1 : 0.34;
  const st = `stroke="${L.ink}" stroke-width="${mini ? 2 : 3}" fill="${L.pit}"`;
  const rW = mini ? 22 : w * 0.2, rH = Y(13) - Y(10.2);
  const TOMBS = [8, 13, 18, 22, 26, 30], tW = mini ? 12 : w * 0.11, tH = Y(2.1) - Y(0);
  const tick = (d) => { const key = d === 0 || d === 13 || d === 30, len = key ? (mini ? 12 : 20) : (mini ? 6 : 10);
    return `<line x1="${f(xS - len)}" y1="${Y(d)}" x2="${f(xS)}" y2="${Y(d)}" stroke="${L.ink}" stroke-width="${key ? 3 : 1.5}" opacity="${key ? 1 : 0.5}"/>` +
      (key ? `<text x="${f(xS - len - (mini ? 5 : 9))}" y="${f(Y(d) + (mini ? 7 : fs * 0.3))}" text-anchor="end" font-family="NK Plex Mono, monospace" font-weight="500" font-size="${mini ? 20 : f(fs * 0.86)}" fill="${L.ink}">${d}</text>` : ""); };
  const word = (t, px, py, a, lit, c = L.ink) => mini ? "" : `<text x="${f(px)}" y="${f(py)}" text-anchor="${a}" font-family="NK Serif Tamil, NK Sans Tamil, serif" font-weight="700" font-size="${fs}" fill="${c}" opacity="${lit ? 1 : 0.4}">${t}</text>`;
  const M = mini ? 9 : 14;
  const html = `<svg id="${id}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
        <line x1="${f(xS)}" y1="${Y(0)}" x2="${f(xS)}" y2="${Y(30)}" stroke="${L.ink}" stroke-width="${mini ? 2 : 3}"/>
        ${[0, 5, 10, 13, 15, 20, 25, 30].map(tick).join("")}
        <line x1="${f(xS)}" y1="${Y(0)}" x2="${w}" y2="${Y(0)}" stroke="${L.ink}" stroke-width="${mini ? 3 : 5}"/>
        <rect x="${f(xA - sw * 1.6)}" y="${f(Y(0) - (mini ? 12 : fs * 0.9))}" width="${f(sw * 3.2)}" height="${f(mini ? 12 : fs * 0.9)}" fill="none" stroke="${L.ink}" stroke-width="${mini ? 2 : 3}"/>
        ${word("தரை", w, Y(0) - fs * 0.5, "end", true)}
        <g id="${id}-A" opacity="${oA}">
          <rect x="${f(xA - sw / 2)}" y="${Y(0)}" width="${sw}" height="${f(Y(13) - Y(0))}" ${st}/>
          <rect x="${f(xA - sw / 2 - rW)}" y="${f(Y(13) - rH)}" width="${f(rW + 1)}" height="${f(rH)}" ${st}/>
          <rect x="${f(xA - sw / 2 - 2)}" y="${f(Y(13) - rH + 2)}" width="6" height="${f(rH - 4)}" fill="${L.pit}"/>
          ${word("பட்டறை", xA - sw / 2 - rW / 2, Y(13) + fs * 1.25, "middle", true, L.red)}
        </g>
        <g id="${id}-B" opacity="${oB}">
          <rect x="${f(xB - sw / 2)}" y="${Y(0)}" width="${sw}" height="${f(Y(30) - Y(0))}" ${st}/>
          ${TOMBS.map((d, k) => { const big = d === 30, ww = big ? tW * 1.5 : tW, left = k % 2 === 1 || big; return (left ? `<rect x="${f(xB - sw / 2 - ww)}" y="${f(Y(d) - tH)}" width="${f(ww + 1)}" height="${f(tH)}" ${st}/><rect x="${f(xB - sw / 2 - 2)}" y="${f(Y(d) - tH + 2)}" width="6" height="${f(tH - 4)}" fill="${L.pit}"/>` : "") + (!left || big ? `<rect x="${f(xB + sw / 2 - 1)}" y="${f(Y(d) - tH)}" width="${f((big ? tW * 0.9 : ww) + 1)}" height="${f(tH)}" ${st}/><rect x="${f(xB + sw / 2 - 4)}" y="${f(Y(d) - tH + 2)}" width="6" height="${f(tH - 4)}" fill="${L.pit}"/>` : ""); }).join("")}
          ${word("புதைகுழி", xB - sw / 2 - tW * 1.5 - fs * 0.4, Y(30) - fs * 0.7, "end", true, L.red)}
        </g>
        <g transform="translate(0 ${Y(depth)})"><g id="${id}-mk">
          <line x1="${f(xS)}" y1="0" x2="${w}" y2="0" stroke="${L.red}" stroke-width="${mini ? 2.5 : 3.5}" stroke-dasharray="${mini ? "7 6" : "12 9"}"/>
          <path d="M${f(xS - M)} 0 L${f(xS)} ${-M} L${f(xS + M)} 0 L${f(xS)} ${M} Z" fill="${L.red}" stroke="${L.paper}" stroke-width="2"/>
        </g></g>
        ${!mini && note ? `<text x="${w}" y="${h - 2}" text-anchor="end" font-family="NK Serif Tamil, NK Sans Tamil, serif" font-weight="400" font-size="${f(fs * 0.62)}" fill="${L.ink}" opacity="0.6">வரைபடம் · அளவுக்கு வரைஞ்சது இல்ல</text>` : ""}
      </svg>`;
  const css = `\n    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; overflow: visible; }`;
  return { html, css, Y };
}
/** depth of a part (0 = the opening) and the word for it */
export const depthOf = (no) => DEPTH[no] ?? 0;
export const kindOf = (no) => (no ? CLIPS.filter((c) => c.title && Number(c.sec) <= no).at(-1).kind : "தரை");
