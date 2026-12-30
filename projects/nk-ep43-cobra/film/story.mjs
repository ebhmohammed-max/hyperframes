// EP43, the film's spine: the well-known story, written out as four sentences on one sheet of paper, and the mark each sentence
// gets once it has been laid beside the papers of the time. Drawn in code; nothing here is a picture.
// The sentences are the ones the voice says in N01; the marks are the words the voice says at the end of each part.
// Sources of every mark: FACT_SHEET.md.
import { esc } from "../kit/gen/lib.mjs";
export const T = { gold: "#d9a441", ink: "#f1e8d2", dim: "rgba(241,232,210,0.6)", faint: "rgba(241,232,210,0.22)", red: "#d8492c", deep: "#08100d",
  paper: "#efe3c4", paper2: "#e2d2a8", pen: "#231a12", yes: "#2c6a3a", no: "#a8281a", half: "#8a5a08" };
export const SENT = [
  { n: 1, t: ["ஆங்கிலேய அரசு செத்த நாகப்பாம்புக்குப்", "பரிசு கொடுத்துச்சு"], m: "உண்மை", k: "yes" },
  { n: 2, t: ["மக்கள் பரிசுக்காக நாகப்பாம்பை வளர்த்தாங்க"], m: "சான்று இல்ல", k: "no" },
  { n: 3, t: ["அரசு பரிசை நிறுத்துச்சு"], m: "காரணம் பணம்", k: "half" },
  { n: 4, t: ["வளர்த்தவங்க பாம்புகளை விட்டுட்டாங்க;", "பாம்பு முன்ன விட அதிகமாச்சு"], m: "சான்று இல்ல", k: "no" },
];
const f = (v) => Math.round(v * 10) / 10;
/** Estimated width of a Tamil text in em (measured against stills in EP42: counting letters alone set long words too large).
 * A consonant or vowel is one unit; the vowel signs that stand beside the letter take room of their own; the pulli and i-signs do not. */
export function tw(s, serif = false) {
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * (serif ? 1.12 : 1.0);
}
/** A cross drawn over a point (the maps use it). */
export function mark(kind, cx, cy, s) {
  return `<path d="M${f(cx - s)} ${f(cy - s)}L${f(cx + s)} ${f(cy + s)}M${f(cx + s)} ${f(cy - s)}L${f(cx - s)} ${f(cy + s)}" stroke="${T.red}" stroke-width="${f(Math.max(3.5, s * 0.3))}" stroke-linecap="round" fill="none"/>`;
}
/** A rubber stamp: a word in a double box, a little askew. Centre (cx, cy). */
export function stamp(id, cx, cy, word, kind, fs = 34, rot = -5) {
  const c = T[kind] || T.no, w = Math.round(tw(word) * fs + 56), h = Math.round(fs * 1.9);
  return `<g id="${id}" opacity="0"><g transform="rotate(${rot} ${cx} ${cy})"><rect x="${f(cx - w / 2)}" y="${f(cy - h / 2)}" width="${w}" height="${h}" rx="7" fill="rgba(239,227,196,0.9)" stroke="${c}" stroke-width="4.5"/><rect x="${f(cx - w / 2 + 8)}" y="${f(cy - h / 2 + 8)}" width="${w - 16}" height="${h - 16}" rx="3" fill="none" stroke="${c}" stroke-width="1.8"/><text x="${cx}" y="${f(cy + fs * 0.34)}" text-anchor="middle" font-family="NK Sans Tamil, sans-serif" font-weight="700" font-size="${fs}" fill="${c}">${esc(word)}</text></g></g>`;
}
/**
 * The sheet. Ids: `${id}-sh` the paper, `${id}-r${n}` a sentence row, `${id}-m${n}` its stamp, `${id}-p${n}` the pointer beside it.
 *   x, y  top left corner of the paper; w its width; rowH the height of a row
 *   rows  how many sentences are written on it (the rest of the lines stay empty)
 *   marks how many stamps are on it (sentences 1 … marks)
 *   cur   the sentence that is being read: the others are fainter
 */
export const SW = 1560, SX0 = 180, STAMP_DX = 186; // width of the sheet, its left edge when centred, the stamp column
export function story(id, { x = SX0, y, w = SW, rowH = 104, rows = 4, marks = 0, cur = 0, head = "" }) {
  const H = rowH * 4 + 34 + (head ? 44 : 0), y0 = y + 17 + (head ? 44 : 0), TXW = w - 96 - 2 * STAMP_DX + 20;
  let s = `<g id="${id}-sh"><rect x="${x + 10}" y="${y + 14}" width="${w}" height="${H}" fill="rgba(0,0,0,0.5)"/><rect x="${x}" y="${y}" width="${w}" height="${H}" fill="${T.paper}"/><rect x="${x}" y="${y}" width="${w}" height="${H}" fill="none" stroke="#b89b62" stroke-width="1.5"/><line x1="${x + 78}" y1="${y}" x2="${x + 78}" y2="${y + H}" stroke="rgba(168,40,26,0.45)" stroke-width="2"/>`;
  if (head) s += `<text x="${x + 96}" y="${y + 42}" font-family="NK Sans Tamil, sans-serif" font-weight="600" font-size="26" fill="${T.no}">${esc(head)}</text>`;
  for (let k = 1; k <= 4; k++) s += `<line x1="${x}" y1="${y0 + k * rowH - 6}" x2="${x + w}" y2="${y0 + k * rowH - 6}" stroke="rgba(60,90,130,0.32)" stroke-width="1.5"/>`;
  s += "</g>";
  for (const S of SENT) {
    const cy = y0 + (S.n - 0.5) * rowH - 6, two = S.t.length === 2, fs = Math.min(two ? Math.floor(rowH * 0.36) : 46, Math.floor(TXW / (0.9 * Math.max(...S.t.map((l) => tw(l, true)))))) /* 0.9: measured on stills, the serif sets 14% narrower than tw() estimates */, dim = cur && S.n !== cur ? 0.5 : 1;
    if (fs < 30) throw new Error("story sheet: sentence " + S.n + " would be set at " + fs + " px");
    const ys = two ? [cy - fs * 0.3, cy + fs * 0.96] : [cy + fs * 0.34];
    s += `<g id="${id}-r${S.n}" opacity="${S.n <= rows ? dim : 0}"><text x="${x + 39}" y="${f(cy + 15)}" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="42" fill="${T.no}">${S.n}</text>` +
      S.t.map((l, i) => `<text x="${x + 100}" y="${f(ys[i])}" font-family="NK Serif Tamil, serif" font-weight="600" font-size="${fs}" fill="${T.pen}">${esc(l)}</text>`).join("") + "</g>";
    s += stamp(`${id}-m${S.n}`, x + w - STAMP_DX, cy - 2, S.m, S.k, 31, S.n % 2 ? -5 : 4).replace('opacity="0"', `opacity="${S.n <= marks ? 1 : 0}"`);
    s += `<path id="${id}-p${S.n}" d="M${x - 46} ${f(cy - 16)}L${x - 14} ${f(cy)}L${x - 46} ${f(cy + 16)}Z" fill="${T.gold}" opacity="${S.n === cur ? 1 : 0}"/>`;
  }
  return s;
}
