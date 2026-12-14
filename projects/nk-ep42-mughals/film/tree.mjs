// EP42, the film's spine: the family tree of the emperors, read from the top down. Drawn in code; nothing here is a picture.
// One row per generation: the one who took the throne on the spine, those who stood against him beside it, each with the mark
// of what became of him. The marks: a cross = died in the contest or was put to death; an eye struck through = blinded;
// an arrow = sent away or fled. Sources of every name and fate: FACT_SHEET.md.
import { esc } from "../kit/gen/lib.mjs";
export const T = { gold: "#e0a93f", ink: "#f3ead8", dim: "rgba(243,234,216,0.55)", faint: "rgba(243,234,216,0.22)", red: "#e2553f", deep: "#0a0810" };
export const GEN = [
  { n: 1, name: "பாபர்", yr: "1526", riv: [] },
  { n: 2, name: "ஹுமாயூன்", yr: "1530", riv: [["காம்ரான்", "eye"], ["அஸ்கரி", "go"], ["ஹிண்டால்", "x"]] },
  { n: 3, name: "அக்பர்", yr: "1556", riv: [["ஒரு தம்பி · காபூல்", ""]] },
  { n: 4, name: "ஜஹாங்கீர்", yr: "1605", riv: [] },
  { n: 5, name: "ஷாஜகான்", yr: "1628", riv: [["குஸ்ரோ", "eyex"], ["ஷாரியார்", "x"], ["4 இளவரசர்கள்", "x"]] },
  { n: 6, name: "ஔரங்கசீப்", yr: "1658", riv: [["தாரா", "x"], ["முராத்", "x"], ["ஷுஜா", "go"]] },
  { n: 7, name: "பகதூர் ஷா", yr: "1707", riv: [["2 சகோதரர்கள்", "x"]] },
];
const f = (v) => Math.round(v * 10) / 10;
/** Estimated width of a Tamil text in em (measured against stills, 14 Dec 2026: counting letters alone set long words too large).
 * A consonant or vowel is one unit; the vowel signs that stand beside the letter take room of their own; the pulli and i-signs do not. */
export function tw(s, serif = false) {
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * (serif ? 1.12 : 1.0);
}
/** The mark of a fate, drawn over a disc at (cx, cy); s = size (the disc's radius). */
export function mark(kind, cx, cy, s, id = "") {
  const X = `<path d="M${f(cx - s)} ${f(cy - s)}L${f(cx + s)} ${f(cy + s)}M${f(cx + s)} ${f(cy - s)}L${f(cx - s)} ${f(cy + s)}" stroke="${T.red}" stroke-width="${f(Math.max(3.5, s * 0.3))}" stroke-linecap="round" fill="none"/>`;
  const EYE = `<path d="M${f(cx - s * 1.15)} ${cy}Q${cx} ${f(cy - s * 0.95)} ${f(cx + s * 1.15)} ${cy}Q${cx} ${f(cy + s * 0.95)} ${f(cx - s * 1.15)} ${cy}Z" fill="${T.deep}" stroke="${T.ink}" stroke-width="${f(Math.max(2, s * 0.14))}"/><circle cx="${cx}" cy="${cy}" r="${f(s * 0.3)}" fill="${T.ink}"/><path d="M${f(cx - s * 0.95)} ${f(cy + s * 0.95)}L${f(cx + s * 0.95)} ${f(cy - s * 0.95)}" stroke="${T.red}" stroke-width="${f(Math.max(3.5, s * 0.3))}" stroke-linecap="round"/>`;
  const GO = `<path d="M${f(cx + s * 0.2)} ${cy}L${f(cx + s * 2.3)} ${cy}M${f(cx + s * 1.6)} ${f(cy - s * 0.6)}L${f(cx + s * 2.3)} ${cy}L${f(cx + s * 1.6)} ${f(cy + s * 0.6)}" stroke="${T.red}" stroke-width="${f(Math.max(3.5, s * 0.28))}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const JAIL = [-0.5, 0, 0.5].map((k) => `<path d="M${f(cx + k * s)} ${f(cy - s)}L${f(cx + k * s)} ${f(cy + s)}" stroke="${T.red}" stroke-width="${f(Math.max(3, s * 0.22))}" stroke-linecap="round"/>`).join("");
  const g = kind === "x" ? X : kind === "eye" ? EYE : kind === "go" ? GO : kind === "jail" ? JAIL : kind === "eyex" ? EYE + `<g transform="translate(${f(s * 1.9)} 0)">${mark("x", cx, cy, s * 0.6)}</g>` : "";
  return id ? `<g id="${id}">${g}</g>` : g;
}
const TX = (x, y, t, size, fill, o = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a || "start"}" font-family="${o.serif ? "NK Serif Tamil, serif" : o.osw ? "NK Oswald, NK Sans Tamil, sans-serif" : "NK Sans Tamil, NK Oswald, sans-serif"}" font-weight="${o.w || 600}" font-size="${size}" fill="${fill}"${o.id ? ` id="${o.id}"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}>${esc(t)}</text>`;
/**
 * The tree. x, y = the spine's x and the first row's y; rowH = distance between rows.
 *   cur  = the generation being told (its row is large and gold; rows after it are empty rings); 0 with bare = none yet
 *   full = every row told, every mark shown (the closing)
 *   marks = the last row whose marks are shown (default: the rows before cur)
 *   bare = no names: the rings carry the numbers 1–7 (the opening, before any name is said)
 * Ids for the caller to animate: {id}-r{n} a row (ring, name, year), {id}-v{n} its rivals, {id}-m{n} their marks, {id}-seg the gold spine
 * from row cur−1 to row cur, {id}-ring the ring round the current disc.
 */
export function tree(id, { x, y, rowH = 98, cur = 0, full = false, bare = false, marks = null }) {
  const Y = (n) => y + (n - 1) * rowH, told = (n) => full || n < cur, mk = full ? 7 : marks ?? cur - 1;
  let s = `<line x1="${x}" y1="${Y(1)}" x2="${x}" y2="${Y(7)}" stroke="${T.faint}" stroke-width="3"/><line x1="${x}" y1="${Y(7)}" x2="${x}" y2="${Y(7) + rowH * 0.55}" stroke="${T.faint}" stroke-width="3" stroke-dasharray="3 9"/>`;
  const upto = full ? 7 : Math.max(1, cur - 1);
  if (!bare && upto > 1) s += `<line x1="${x}" y1="${Y(1)}" x2="${x}" y2="${Y(upto)}" stroke="${T.gold}" stroke-width="4"/>`;
  if (!bare && !full && cur > 1) s += `<line id="${id}-seg" x1="${x}" y1="${Y(cur - 1)}" x2="${x}" y2="${Y(cur)}" stroke="${T.gold}" stroke-width="4" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/>`;
  for (const g of GEN) {
    const yy = Y(g.n), isCur = !full && !bare && g.n === cur, on = told(g.n) || isCur;
    let row = "";
    if (bare) row += `<circle cx="${x}" cy="${yy}" r="24" fill="${T.deep}" stroke="${T.gold}" stroke-width="3"/>` + TX(x, yy + 11, String(g.n), 30, T.gold, { a: "middle", osw: 1 });
    else if (!on) row += `<circle cx="${x}" cy="${yy}" r="13" fill="${T.deep}" stroke="${T.faint}" stroke-width="3"/>`;
    else {
      if (isCur) row += `<circle id="${id}-ring" cx="${x}" cy="${yy}" r="38" fill="none" stroke="${T.gold}" stroke-width="2.5" opacity="0.8"/>`;
      row += `<circle cx="${x}" cy="${yy}" r="${isCur ? 25 : 18}" fill="${T.gold}" stroke="${T.deep}" stroke-width="3"/>`;
      row += TX(x - (isCur ? 56 : 40), yy + 11, g.yr, isCur ? 34 : 28, isCur ? T.gold : T.dim, { a: "end", osw: 1, w: 500 });
      row += TX(x + (isCur ? 56 : 40), yy + (isCur ? 15 : 12), g.name, isCur ? 46 : 36, isCur ? T.gold : T.ink, { serif: 1, w: isCur ? 700 : 600 });
    }
    s += `<g id="${id}-r${g.n}">${row}</g>`;
    if (on && g.riv.length) {
      let v = "", m = "";
      const X0 = x + 452, DX = 232;
      v += `<line x1="${x + 404}" y1="${yy}" x2="${X0 + (g.riv.length - 1) * DX}" y2="${yy}" stroke="${T.faint}" stroke-width="2"/>`;
      g.riv.forEach(([nm, k], i) => {
        const cx = X0 + i * DX;
        v += `<circle cx="${cx}" cy="${yy}" r="14" fill="${T.deep}" stroke="${T.ink}" stroke-width="2.5"/>` + TX(cx + (k === "go" || k === "eyex" ? 44 : 26), yy + 10, nm, 29, T.ink, { w: 500 });
        m += mark(k, cx, yy, 14);
      });
      s += `<g id="${id}-v${g.n}">${v}</g><g id="${id}-m${g.n}"${g.n <= mk ? "" : ' opacity="0"'}>${m}</g>`;
    }
  }
  return s;
}
/** The key of the marks, one row of text with the three marks; (x, y) = its left end. */
export function legend(x, y) {
  let s = "", cx = x;
  for (const [k, t] of [["x", "இறந்தார் / கொல்லப்பட்டார்"], ["eye", "குருடாக்கப்பட்டார்"], ["go", "அனுப்பப்பட்டார் / ஓடினார்"]]) {
    const off = k === "go" ? 50 : 36;
    s += mark(k, cx + 12, y, 11) + TX(cx + off, y + 9, t, 26, T.dim, { w: 500 }); cx += off + tw(t) * 26 + 70;
  }
  return s;
}
