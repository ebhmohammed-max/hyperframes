// EP46: the chronicle tablet, the film's spine, and the colours of the film's look ("clay and lapis").
// The tablet is a DIAGRAM of the Babylonian chronicle of this reign (ABC 7, BM 35382): eighteen rows, the accession year and the
// regnal years 1 to 17, each drawn in the state the tablet has it in (script/script.mjs, ROWS):
//   kept   the entry can be read          → a full row of marks
//   frag   some words can be read         → a few marks between chipped patches
//   blank  the year is named, nothing more → the number and an empty row (year 8)
//   lost   broken away                    → a hatched break, no number
// The marks are wedge-shaped strokes that stand for "there is writing here". They are not cuneiform signs and spell nothing.
// A row is lit (gold) when the film is in that year. Row 18 is not on the tablet: it is a museum label under it, for our own time.
import { ROWS } from "../script/script.mjs";

// Look of EP46. Clay carries the words of the time (tablets, incised type); lapis glaze carries what is ours (lists, numbers, the frame).
export const L = {
  clay: "#d2ad7b", clay2: "#b98f5c", clayHi: "#ecd3a6", clayLo: "#8f6a40", umber: "#2e1c0e", umber2: "#4a2e17",
  lapis: "#0c1f43", lapis2: "#071226", lapisHi: "#2f6fd0", gold: "#e9b638", cream: "#f6ecd6", dim: "rgba(246,236,214,0.64)", red: "#c8452e", brick: "#9c2a14",
};
/** the glazed-brick wall: deep lapis with faint joints in running bond (a CSS background) */
export const WALL = `background-color: ${L.lapis}; background-image: url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='208' height='104'><g stroke='#ffffff' stroke-opacity='0.055' stroke-width='2' fill='none'><path d='M0 1H208M0 53H208M1 0V52M105 52V104'/></g></svg>`)}");`;
/** a clay face (a CSS background and its edges) */
export const CLAY = `background: linear-gradient(172deg, #dfc08f 0%, ${L.clay} 38%, ${L.clay2} 100%); box-shadow: 0 22px 60px rgba(0,0,0,0.6), inset 0 3px 0 rgba(255,240,210,0.6), inset 0 -12px 26px rgba(90,50,20,0.36), inset 0 0 90px rgba(120,70,30,0.26);`;
/** incised type on clay: dark, with a light lower edge */
export const INCISED = `color: ${L.umber}; text-shadow: 0 1.5px 0 rgba(255,238,205,0.6);`;

/** rough width of a Tamil text in em (EP44's estimate; the faces of this film are a little narrower, so it errs on the safe side) */
export function tw(s, serif = false) {
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * (serif ? 1.12 : 1.0);
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const f1 = (x) => x.toFixed(1);

/** one wedge-shaped stroke at (x, y), size s, kind 0 upright, 1 lying, 2 slanted, 3 hook */
function wedge(x, y, s, kind) {
  if (kind === 0) return `M${f1(x - s * 0.34)} ${f1(y - s * 0.5)}L${f1(x + s * 0.34)} ${f1(y - s * 0.5)}L${f1(x + s * 0.07)} ${f1(y - s * 0.12)}L${f1(x + s * 0.05)} ${f1(y + s * 0.5)}L${f1(x - s * 0.05)} ${f1(y + s * 0.5)}L${f1(x - s * 0.07)} ${f1(y - s * 0.12)}Z`;
  if (kind === 1) return `M${f1(x - s * 0.5)} ${f1(y - s * 0.3)}L${f1(x - s * 0.5)} ${f1(y + s * 0.3)}L${f1(x - s * 0.14)} ${f1(y + s * 0.06)}L${f1(x + s * 0.5)} ${f1(y + s * 0.04)}L${f1(x + s * 0.5)} ${f1(y - s * 0.04)}L${f1(x - s * 0.14)} ${f1(y - s * 0.06)}Z`;
  if (kind === 2) return `M${f1(x - s * 0.42)} ${f1(y - s * 0.42)}L${f1(x - s * 0.02)} ${f1(y - s * 0.5)}L${f1(x - s * 0.1)} ${f1(y - s * 0.16)}L${f1(x + s * 0.42)} ${f1(y + s * 0.42)}L${f1(x + s * 0.34)} ${f1(y + s * 0.46)}L${f1(x - s * 0.2)} ${f1(y - s * 0.08)}Z`;
  return `M${f1(x - s * 0.3)} ${f1(y)}L${f1(x + s * 0.3)} ${f1(y - s * 0.42)}L${f1(x + s * 0.12)} ${f1(y)}L${f1(x + s * 0.3)} ${f1(y + s * 0.42)}Z`;
}
/** a run of marks from x0 to x1 on the row centred at y */
function marks(rand, x0, x1, y, h) {
  let d = "", x = x0 + 6;
  while (x < x1 - 8) {
    const n = 2 + Math.floor(rand() * 4), s = h * (0.44 + rand() * 0.12);
    for (let i = 0; i < n && x < x1 - 8; i++) { const k = Math.floor(rand() * 4); d += wedge(x, y + (rand() - 0.5) * h * 0.16, s, k); x += s * (k === 1 ? 0.95 : 0.62) + rand() * 3; }
    x += h * 0.34 + rand() * h * 0.3;
  }
  return d;
}
/** a ragged outline around a box, for chips and breaks */
function ragged(rand, x0, y0, x1, y1, j = 5) {
  const P = []; const step = 18;
  for (let x = x0; x < x1; x += step) P.push([x + rand() * 6, y0 + (rand() - 0.5) * j]);
  for (let y = y0; y < y1; y += step) P.push([x1 + (rand() - 0.5) * j * 1.6, y + rand() * 6]);
  for (let x = x1; x > x0; x -= step) P.push([x - rand() * 6, y1 + (rand() - 0.5) * j]);
  for (let y = y1; y > y0; y -= step) P.push([x0 + (rand() - 0.5) * j * 1.6, y - rand() * 6]);
  return "M" + P.map(([a, b]) => `${f1(a)} ${f1(b)}`).join("L") + "Z";
}

export const ANNAL_DEFS = `<linearGradient id="an-clay" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#e2c493"/><stop offset="0.4" stop-color="${L.clay}"/><stop offset="1" stop-color="${L.clay2}"/></linearGradient>
<linearGradient id="an-edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2d4" stop-opacity="0.75"/><stop offset="0.12" stop-color="#fff2d4" stop-opacity="0"/><stop offset="0.86" stop-color="#3a2010" stop-opacity="0"/><stop offset="1" stop-color="#3a2010" stop-opacity="0.5"/></linearGradient>
<pattern id="an-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="9" stroke="#3a2412" stroke-width="2.2" opacity="0.55"/></pattern>
<filter id="an-sh" x="-20%" y="-10%" width="140%" height="125%"><feGaussianBlur stdDeviation="14"/></filter>`;

/** The tablet as SVG parts (put ANNAL_DEFS into <defs> of the same <svg>).
 *  x, y: top left · w: width · rowH: row height · lit: rows shown in gold from the start (others can be lit by animating #<id>-h<k>)
 *  label: text of the museum label under the tablet (row 18), or "" for none.
 *  Returns { svg, h (height of the tablet), rowY(k) (centre of row k) }.
 *  Ids: <id> the whole group · <id>-h<k> the gold bar of row k (opacity 0 unless lit) · <id>-lab the label group. */
export function annal(id, { x, y, w, rowH = 40, lit = [], label = "" }) {
  const pad = Math.round(rowH * 0.55), H = ROWS.length * rowH + pad * 2, numW = Math.round(rowH * 1.55), rand = rng(4646);
  const rowY = (k) => y + pad + k * rowH + rowH / 2, R = Math.round(rowH * 0.7);
  let s = `<g id="${id}">`;
  s += `<rect x="${x - 6}" y="${y + 14}" width="${w + 12}" height="${H}" rx="${R}" fill="#000" opacity="0.55" filter="url(#an-sh)"/>`;
  const body = `M${x + R} ${y}L${x + w - R * 0.8} ${y + 2}Q${x + w + 2} ${y + 1} ${x + w} ${y + R}L${x + w + 2} ${y + H - R}Q${x + w} ${y + H + 1} ${x + w - R} ${y + H}L${x + R * 0.9} ${y + H - 2}Q${x - 2} ${y + H} ${x} ${y + H - R}L${x - 1} ${y + R * 0.9}Q${x} ${y} ${x + R} ${y}Z`;
  s += `<path d="${body}" fill="url(#an-clay)"/><path d="${body}" fill="url(#an-edge)"/><path d="${body}" fill="none" stroke="#5a3a1e" stroke-width="2" opacity="0.7"/>`;
  // speckle
  let sp = ""; for (let i = 0; i < Math.round((w * H) / 1500); i++) sp += `<circle cx="${f1(x + 8 + rand() * (w - 16))}" cy="${f1(y + 8 + rand() * (H - 16))}" r="${f1(0.6 + rand() * 1.1)}"/>`;
  s += `<g fill="#6b4524" opacity="0.28">${sp}</g>`;
  // the column line between the year numbers and the entries
  s += `<line x1="${x + numW}" y1="${y + pad - 4}" x2="${x + numW}" y2="${y + H - pad + 4}" stroke="#5a3a1e" stroke-width="1.6" opacity="0.5"/>`;
  let hi = "";
  ROWS.forEach((st, k) => {
    const cy = rowY(k), top = cy - rowH / 2, x0 = x + numW + 8, x1 = x + w - 14, on = lit.includes(k);
    hi += `<rect id="${id}-h${k}" x="${x + 5}" y="${f1(top + 1.5)}" width="${w - 10}" height="${rowH - 3}" rx="6" fill="#ffd45a" fill-opacity="0.5" stroke="#1d4f9c" stroke-width="4.5" opacity="${on ? 0.95 : 0}"/>`; // drawn over the row, so that a broken row can be lit too
    if (st === "lost") {
      const d = ragged(rand, x + 10, top + 3, x + w - 10, top + rowH - 3, 4);
      s += `<path d="${d}" fill="#7b5632" opacity="0.92"/><path d="${d}" fill="url(#an-hatch)"/><path d="${d}" fill="none" stroke="#2e1a0c" stroke-width="1.4" opacity="0.6"/>`;
    } else {
      s += `<text x="${x + numW / 2}" y="${f1(cy + rowH * 0.2)}" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="${Math.round(rowH * 0.58)}" fill="${L.umber}" opacity="0.92">${k === 0 ? "•" : k}</text>`;
      if (st === "kept") s += `<path d="${marks(rand, x0, x1, cy, rowH)}" fill="${L.umber2}" opacity="0.88"/>`;
      if (st === "frag") {
        const a = x0 + (x1 - x0) * (0.08 + rand() * 0.25), b = a + (x1 - x0) * (0.22 + rand() * 0.12);
        s += `<path d="${marks(rand, a, b, cy, rowH)}" fill="${L.umber2}" opacity="0.88"/>`;
        for (const [c0, c1] of [[x0 - 2, a - 6], [b + 6, x1 + 4]]) { if (c1 - c0 < 24) continue; const d = ragged(rand, c0, top + 5, c1, top + rowH - 5, 4); s += `<path d="${d}" fill="#96703f" opacity="0.8"/><path d="${d}" fill="url(#an-hatch)" opacity="0.6"/>`; }
      }
    }
    if (k < ROWS.length - 1) s += `<line x1="${x + 10}" y1="${f1(top + rowH)}" x2="${x + w - 10}" y2="${f1(top + rowH)}" stroke="#4a2e17" stroke-width="1.3" opacity="0.5"/><line x1="${x + 10}" y1="${f1(top + rowH + 1.4)}" x2="${x + w - 10}" y2="${f1(top + rowH + 1.4)}" stroke="#fff0cf" stroke-width="1" opacity="0.4"/>`;
  });
  s += hi;
  if (label) {
    const lw = Math.min(w, 60 + tw(label) * rowH * 0.62), lx = x + (w - lw) / 2, ly = y + H + 16, lh = Math.round(rowH * 1.15);
    s += `<g id="${id}-lab"><rect x="${f1(lx)}" y="${ly}" width="${f1(lw)}" height="${lh}" rx="4" fill="#f4efe2" stroke="#8c8371" stroke-width="1.5"/><text x="${f1(x + w / 2)}" y="${f1(ly + lh * 0.68)}" text-anchor="middle" font-family="NK Anek Tamil, NK Oswald, sans-serif" font-weight="600" font-size="${Math.round(rowH * 0.6)}" fill="#22201c">${label}</text></g>`;
  }
  return { svg: s + `</g>`, h: H, rowY };
}
