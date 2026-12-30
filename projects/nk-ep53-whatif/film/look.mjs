// EP53: the look of the film, "the fork board" (the user: "complete visual and style change … but picture stays the same").
// EP47 to EP51 were PAGES (a paper ground, the picture set in as a print with margins all round). EP52 was THE DARK ROOM (the
// picture edge to edge, white words on it, dark glass). This film is neither:
//   · THE SCREEN IS DIVIDED IN THREE FLAT FIELDS, like a printed poster. The PICTURE stands top left, whole (16:9, 1500 × 844),
//     touching the top and the left edge. Under it a CREAM BAND carries the spoken words in dark ink, flush left, and over them
//     the grade of the sentence as a coloured mark and a word. At the right an INDIGO COLUMN carries the spine of the film.
//   · the spine is THE FORK (fork(), below): one road comes up and splits. The solid red branch is what happened. The dashed
//     branch is what did not: on it stand the three comparisons (inside, outside, before) and, at its end, the account.
//     A part that is done is filled; the part that runs is ringed in marigold.
//   · a full graphic takes the whole board: the fields give way to cream, the figures stand in ink (no glass, no glow).
//   · labels over the picture are cream cards with a hard offset shadow and square corners.
//   · colours carry meaning: VERMILION = on record, what happened; MARIGOLD = an estimate or a study, by name;
//     COBALT = ours (a reading, the method); a hatched empty box = what no comparison can say.
//   · type: Hind Madurai (medium for the spoken line, bold for headings), figures in Oswald. No serif, no Anek.
// What is NOT new: the engine (film/gen.mjs, film/fx.mjs) and the pictures, which keep the series style (realistic documentary stills).
import { CLIPS } from "../script/script.mjs";

export const L = {
  paper: "#f2ead8", paper2: "#e6dcc3", paperHi: "#141a33", ink: "#141a33", ink2: "#3a4162", dim: "rgba(20,26,51,0.64)", faint: "rgba(20,26,51,0.2)",
  red: "#dd4326", blue: "#2a55c9", blueHi: "#1d3f9e", wash: "rgba(42,85,201,0.12)", ochre: "#a36c00", coral: "#dd4326",
  col: "#16224f", cream: "#f2ead8", gold: "#f0a81e",
};
/** the picture: whole, top left */
export const PIC = { x: 0, y: 0, w: 1500, h: 844 };
/** the indigo column at the right, and the cream band under the picture */
export const COL = { x: 1500, w: 420 }, BAND = { y: 844, h: 236 };
/** the plate zone of a full graphic (the whole board above the band) */
export const WIN = { x: 60, y: 92, w: 1800, h: 752 };
/** the ground of the cards, the title and the end */
export const PAPER = `background-color: ${L.paper};`;
/** a cream card with a hard shadow: a label laid over the picture */
export const SLIP = `background: ${L.paper}; border: 3px solid ${L.ink}; border-radius: 0; box-shadow: 9px 9px 0 rgba(20,26,51,0.88);`;
/** a cobalt-edged card: what is ours */
export const OURS = `background: #e4eafb; border: 3px solid ${L.blue}; border-radius: 0; box-shadow: 9px 9px 0 ${L.blue};`;
export const HEAD = `"NK Hind Madurai", "NK Sans Tamil", sans-serif`, NUMF = `"NK Oswald", "NK Hind Madurai", sans-serif`;

/** rough width of a Tamil text in em (EP44's estimate) */
export function tw(s, serif = false) {
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * (serif ? 1.12 : 1.0);
}

import { readFileSync, existsSync } from "node:fs";
const TWP = new URL("../tools/textw.json", import.meta.url), TW = existsSync(TWP) ? JSON.parse(readFileSync(TWP, "utf8")) : {};
/** a heading broken into two lines near its middle, at a space */
export const halves = (t) => { const w = t.split(" "); let best = [t, ""], d = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "); if (Math.abs(a.length - b.length) < d) { d = Math.abs(a.length - b.length); best = [a, b]; } } return best; };
/** largest font size (px, at most cap) at which the text, set in Hind Madurai of that weight (500 or 700), is no wider than maxPx.
 *  Real widths from tools/measure.mjs (tools/textw.json); a text not measured falls back on the rough count, with a margin. */
export function fit(text, weight, maxPx, cap) { const w = TW[weight + "|" + text]; return Math.min(cap, Math.floor(w ? (maxPx / w) * 100 * 0.98 : maxPx / (1.3 * tw(text)))); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** The spine: the fork. `upto` = number of the part that runs or begins (1–5; 0 = none yet); `all` = everything told (the end card).
 *  `dark` = drawn on the indigo column (cream lines), else on cream (ink lines). `fs` = size of the labels.
 *  The node of the running part is the element `${id}-now`. → { html, css } for a box of w × h at (x, y). */
export function fork(id, { x, y, w, h, upto = 0, all = false, dark = true, fs = 28 }) {
  const parts = CLIPS.filter((c) => c.title), n = parts.length;
  const line = dark ? L.cream : L.ink, faint = dark ? "rgba(242,234,216,0.34)" : "rgba(20,26,51,0.28)", ground = dark ? L.col : L.paper;
  const R = Math.round(fs * 0.44), sw = Math.max(5, Math.round(fs * 0.2)), f = (v) => Math.round(v * 10) / 10;
  const cx = w / 2, yF = h * 0.8, xL = w * 0.16, xR = w * 0.84, yT = h * 0.15, yB = h * 0.64;
  const st = (k) => (all || k + 1 < upto ? "done" : k + 1 === upto ? "now" : "todo");
  const bend = (xe) => `M${f(cx)} ${f(yF)} C${f(cx)} ${f(yF - (yF - yB) * 0.62)} ${f(xe)} ${f(yB + (yF - yB) * 0.55)} ${f(xe)} ${f(yB)} L${f(xe)} ${f(yT)}`;
  // part 1 at the fork; parts 2 … n−1 along the dashed branch; part n at its end
  const pos = parts.map((_, k) => k === 0 ? [cx, yF] : k === n - 1 ? [xR, yT] : [xR, yB - (yB - yT) * (0.1 + (0.68 * (k - 1)) / Math.max(1, n - 3))]);
  const node = (k) => { const [px, py] = pos[k], s = st(k), c = s === "now" ? L.gold : s === "done" ? line : faint, last = k === n - 1;
    const shape = last
      ? `<rect x="${f(px - R * 1.25)}" y="${f(py - R * 1.25)}" width="${f(R * 2.5)}" height="${f(R * 2.5)}" fill="${s === "done" ? line : ground}" stroke="${c}" stroke-width="${sw * 0.7}"/><text x="${f(px)}" y="${f(py + R * 0.62)}" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="${f(R * 1.8)}" fill="${s === "done" ? ground : c}">?</text>`
      : `<circle cx="${f(px)}" cy="${f(py)}" r="${R}" fill="${s === "done" ? line : ground}" stroke="${c}" stroke-width="${sw * 0.7}"/>`;
    const ring = s === "now" ? `<circle cx="${f(px)}" cy="${f(py)}" r="${f(R * 2.1)}" fill="none" stroke="${L.gold}" stroke-width="${f(sw * 0.45)}" opacity="0.6"/>` : "";
    const lab = k === 0
      ? `<text x="${f(px + R + fs * 0.55)}" y="${f(py + fs * 1.5)}" text-anchor="start" font-family="NK Hind Madurai, NK Sans Tamil, sans-serif" font-weight="${s === "now" ? 700 : 500}" font-size="${fs}" fill="${s === "todo" ? faint : s === "now" ? L.gold : line}">${esc(parts[k].kind)}</text>`
      : `<text x="${f(px - R * (last ? 1.25 : 1) - fs * 0.5)}" y="${f(py + fs * 0.36)}" text-anchor="end" font-family="NK Hind Madurai, NK Sans Tamil, sans-serif" font-weight="${s === "now" ? 700 : 500}" font-size="${fs}" fill="${s === "todo" ? faint : s === "now" ? L.gold : line}">${esc(parts[k].kind)}</text>`;
    return `<g${s === "now" ? ` id="${id}-now"` : ""}>${ring}${shape}${lab}</g>`; };
  const html = `<svg id="${id}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
        <path d="M${f(cx)} ${h} L${f(cx)} ${f(yF)}" stroke="${line}" stroke-width="${sw}" fill="none"/>
        <path d="${bend(xR)}" stroke="${line}" stroke-width="${f(sw * 0.8)}" stroke-dasharray="${f(sw * 1.7)} ${f(sw * 1.5)}" fill="none" opacity="0.85"/>
        <path d="${bend(xL)}" stroke="${L.red}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>
        <path d="M${f(xL - sw * 1.6)} ${f(yT + sw * 2)} L${f(xL)} ${f(yT - sw * 0.6)} L${f(xL + sw * 1.6)} ${f(yT + sw * 2)}" stroke="${L.red}" stroke-width="${sw}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="0" y="${f(yT - fs * 1.45)}" text-anchor="start" font-family="NK Hind Madurai, NK Sans Tamil, sans-serif" font-weight="700" font-size="${f(fs * 0.86)}" fill="${L.red}">நடந்தது</text>
        <text x="${w}" y="${f(yT - fs * 1.45)}" text-anchor="end" font-family="NK Hind Madurai, NK Sans Tamil, sans-serif" font-weight="700" font-size="${f(fs * 0.86)}" fill="${line}" opacity="0.9">நடக்காதது</text>
        ${parts.map((_, k) => node(k)).join("\n        ")}
      </svg>`;
  const css = `\n    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; overflow: visible; }`;
  return { html, css };
}
export const sheet = fork;
