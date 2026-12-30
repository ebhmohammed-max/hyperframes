// EP51: THE STONE. A diagram of block 1 of Abauntz, drawn here in code, figure by figure, so that the film can "engrave it again"
// in the order its excavators worked out (Utrilla et al., Veleia 24–25, 2007–2008, section 5: three moments).
//
// WHAT THIS DRAWING IS, AND IS NOT (said by the voice in N01 and printed on every still):
//  · It is OUR diagram. It is not a copy of the excavators' tracing and not a picture of the real grooves.
//  · WHICH figures exist, WHICH phase each belongs to and WHICH half of the face it stands in come from the paper's text.
//  · WHERE exactly each figure stands was set by eye after looking at two published pictures (the El Mundo infographic of 2009
//    after the JHE paper, and a photograph of the coloured replica shown in Navarra); neither was traced or copied. The SHAPE of
//    every figure (each animal, each bundle) is ours and is deliberately plain.
//  · The outline of the stone is a plain almond in the proportion 175 : 100 mm; the real block is irregular.
//  · Face B is drawn only as far as the text describes it: two hinds, one whole and one head, under a tangle of deep strokes.
//
// Grades (the film promises in N10 never to show them in one colour):
//   "see"   what anybody can see: an animal, a human figure                       → drawn in the plain ink
//   "read"  what the excavators READ: watercourse, mountain, ponds, ridge          → ochre when `named`
//   "guess" what they themselves offer as a GUESS: fords/paths, caves/springs,
//           tracks, tents                                                           → ochre, dashed, when `named`
// Until a still is `named` (parts 2–3 of the film) every line has the same ink: a line is a line.
export const VB = [1000, 580];
const f = (n) => n.toFixed(1);
/** seeded noise, so that every render gives the same stone */
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
/** a smooth open line through points (Catmull-Rom → Bézier) */
function smooth(q) {
  let d = `M${f(q[0][0])} ${f(q[0][1])}`;
  for (let k = 0; k < q.length - 1; k++) { const p0 = q[Math.max(0, k - 1)], p1 = q[k], p2 = q[k + 1], p3 = q[Math.min(q.length - 1, k + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`; }
  return d;
}
/** a bundle: n roughly parallel lines along a centre line (the paper's "haz de líneas") */
function bundle(pts, n, spread, seed) {
  const R = rng(seed); let d = "";
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * spread, q = pts.map(([x, y], k) => {
      const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      const j = (R() - 0.5) * spread * 0.9; return [x + (-dy / L) * (off + j), y + (dx / L) * (off + j)]; });
    d += smooth(q);
  }
  return d;
}
/** a tangle of turns about a centre (the paper: "as a child would draw a puddle") */
function tangle(cx, cy, rx, ry, turns, seed) {
  const R = rng(seed), q = [], N = turns * 14;
  for (let i = 0; i <= N; i++) { const t = i / N, a = t * turns * 2 * Math.PI + seed, k = 0.18 + 0.82 * t, w = 1 + (R() - 0.5) * 0.16; q.push([cx + Math.cos(a) * rx * k * w, cy + Math.sin(a) * ry * k * w]); }
  return smooth(q);
}
/** a small spiral sign (the six "ogivas espiraliformes") */
function spiral(cx, cy, r, seed) { const q = []; for (let i = 0; i <= 16; i++) { const t = i / 16, a = t * 3.6 * Math.PI + seed; q.push([cx + Math.cos(a) * r * (0.15 + 0.85 * t), cy + Math.sin(a) * r * (0.15 + 0.85 * t) * 1.25]); } return smooth(q); }
/** V horns with two marks below: an ibex seen from the front, shortened to four strokes */
const vhorn = (x, y, s = 1) => `M${f(x - 13 * s)} ${f(y - 30 * s)}Q${f(x - 9 * s)} ${f(y - 10 * s)} ${f(x)} ${f(y)}Q${f(x + 9 * s)} ${f(y - 10 * s)} ${f(x + 13 * s)} ${f(y - 30 * s)}M${f(x - 6 * s)} ${f(y + 5 * s)}l0 ${f(6 * s)}M${f(x + 6 * s)} ${f(y + 5 * s)}l0 ${f(6 * s)}`;
/** move, scale, turn and mirror a path written about (0, 0) */
const at = (d, x, y, s = 1, rot = 0, mir = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f(s * mir)} ${f(s)})"><path d="${d}"/></g>`;

// ── hand-drawn shapes about (0, 0), facing LEFT, about 200 units long
// a stag in profile, head up, mouth open (it bellows), antlers back
const STAG = "M-92 -46L-112 -40L-96 -34M-112 -40L-104 -30L-84 -28M-92 -46C-84 -58 -70 -62 -62 -58C-52 -40 -40 -22 -22 -16C10 -22 52 -24 80 -12C96 -4 100 16 96 30M-84 -28C-74 -12 -66 8 -52 22C-28 34 26 34 62 30M-46 24L-52 62L-58 96M-34 28L-36 64L-32 96M62 30L70 62L64 96M96 30L92 64L98 96M80 -12L92 -18" +
  "M-66 -60C-70 -84 -58 -108 -36 -122M-58 -92L-78 -104M-50 -106L-62 -124M-62 -60C-52 -80 -34 -92 -10 -98M-40 -86L-36 -106M-24 -94L-16 -112";
// a hind in profile (no antlers), head forward
const HIND = "M-96 -70L-120 -58L-100 -50C-92 -36 -84 -10 -62 10C-30 24 28 24 64 20M-96 -70C-86 -78 -74 -74 -70 -64C-64 -44 -52 -24 -30 -16C8 -22 54 -22 82 -10C96 -2 98 12 94 24M-84 -76L-86 -96L-74 -78M-52 14L-58 54L-62 86M-40 20L-42 58L-38 86M64 20L72 56L66 86M94 24L90 58L96 86";
// an ibex in profile: heavy curved horns, short beard
const IBEX = "M-78 -30L-92 -18L-76 -10C-64 -2 -52 8 -40 12C-14 20 24 20 50 16M-78 -30C-70 -40 -60 -40 -54 -36C-44 -26 -32 -16 -16 -12C10 -18 40 -18 60 -8C72 0 74 10 70 20M-84 -14L-88 -2M-36 14L-40 44L-42 64M-26 16L-26 46L-22 64M50 16L56 44L52 64M70 20L68 46L72 64" +
  "M-62 -38C-66 -66 -44 -86 -10 -84M-56 -38C-56 -58 -40 -72 -14 -72";
// a plump young animal (calf or small reindeer: the excavators are not sure), no horns
const CALF = "M-50 -12L-62 -4L-50 4C-40 12 -20 18 0 18C20 18 36 16 46 12M-50 -12C-44 -20 -36 -20 -30 -16C-14 -24 24 -26 44 -16C54 -10 54 2 50 12M-28 16L-30 40M-18 18L-18 40M34 16L38 40M48 12L50 38M-44 -18L-46 -28";
// a horse (doubtful in the paper): short upright mane, long head
const HORSE = "M-80 -34L-96 -6L-86 -2L-66 -14C-58 -2 -48 8 -36 12C-10 20 26 20 52 16M-80 -34C-72 -44 -62 -42 -56 -34C-46 -24 -30 -16 -14 -14C12 -20 42 -20 62 -10C74 -2 76 8 72 20M-76 -40L-52 -28M-70 -44L-46 -24M-34 14L-38 46L-40 66M-24 16L-24 48L-20 66M52 16L58 46L54 66M72 20L70 48L74 66M62 -10C74 -6 80 10 78 30";
// a stag seen from the front: antlers as two branched arms, a long face, two forelegs
const FRONT = "M0 -20C-10 -18 -14 -4 -10 14C-6 26 6 26 10 14C14 -4 10 -18 0 -20M-8 -16C-22 -34 -30 -58 -26 -86M-20 -42L-38 -52M-26 -64L-44 -78M8 -16C22 -34 30 -58 26 -86M20 -42L38 -52M26 -64L44 -78M-10 14C-22 24 -26 44 -22 62M10 14C22 24 26 44 22 62M-12 60L-14 104M12 60L14 104M-4 -6l0 6M4 -6l0 6";
// a human figure in profile, facing right, mouth wide open
const HUMAN = "M-6 -70C-22 -74 -30 -56 -22 -44C-14 -36 -2 -36 4 -42L20 -50L6 -56L22 -66L4 -70C0 -72 -4 -72 -6 -70M-14 -40C-22 -20 -26 10 -22 40M-2 -38C6 -18 8 10 4 40M-22 40L-28 86M4 40L8 86M-6 -22L26 -14M-18 -20L-34 4";
// a smaller human figure with one arm raised forward
const HUMAN2 = "M0 -44C-10 -46 -14 -34 -8 -28C-2 -24 6 -28 6 -36C6 -42 4 -44 0 -44M-4 -28C-10 -10 -10 10 -8 28M2 -28C8 -10 8 10 6 28M-8 28L-12 56M6 28L8 56M2 -16L30 -30";

// ── the figures of face A. ph = phase of engraving (1–3); g = grade; lw = width of the groove (hair, fine, mid, wide).
// `d` is raw SVG (paths in groups). Order here = the order they are named by the voice in N06–N08.
const RIVER = [[70, 268], [150, 232], [235, 246], [310, 208], [400, 196], [480, 222], [560, 190], [650, 176], [740, 206], [830, 196], [928, 236]];
export const FIGS = [
  // moment 1 (the stone held upside down for the first four)
  { id: "ponds", ph: 1, g: "read", lw: "fine", d: `<path d="${tangle(248, 418, 62, 44, 5, 3)}${tangle(318, 448, 46, 34, 4, 11)}${tangle(196, 452, 30, 24, 3, 7)}"/>` },
  { id: "calves", ph: 1, g: "see", lw: "mid", d: at(CALF, 478, 452, 0.86, 180, -1) + at(CALF, 566, 486, 0.74, 180, -1) },
  { id: "horse", ph: 1, g: "see", lw: "fine", d: at(HORSE, 600, 398, 0.62, 180, -1) },
  { id: "meander", ph: 1, g: "read", lw: "fine", d: `<path d="${bundle([[706, 318], [760, 352], [728, 398], [790, 430], [770, 478], [838, 470]], 4, 6, 5)}"/>` },
  { id: "stag", ph: 1, g: "see", lw: "mid", d: at(STAG, 610, 262, 1.02, 0, 1) },
  { id: "human2", ph: 1, g: "see", lw: "mid", d: at(HUMAN2, 372, 356, 0.9, 0, 1) },
  // moment 2
  { id: "ibex", ph: 2, g: "see", lw: "mid", d: at(IBEX, 452, 128, 0.78, 0, 1) },
  { id: "vhorns", ph: 2, g: "see", lw: "mid", d: `<path d="${vhorn(196, 176, 0.8)}${vhorn(230, 152, 0.85)}${vhorn(266, 160, 0.8)}${vhorn(356, 128, 0.75)}"/>` },
  { id: "scar", ph: 2, g: "see", lw: "mid", d: `<path d="M118 196C150 206 176 232 182 268C186 296 172 322 146 338"/><path d="${vhorn(128, 250, 0.62)}${vhorn(142, 292, 0.58)}${vhorn(124, 322, 0.5)}"/>` },
  { id: "ogives", ph: 2, g: "guess", lw: "fine", d: `<path d="${[[520, 96], [556, 78], [592, 92], [628, 74], [664, 90], [700, 104]].map(([x, y], i) => spiral(x, y, 11, i * 1.7)).join("")}"/>` },
  { id: "river", ph: 2, g: "read", lw: "fine", d: `<path d="${bundle(RIVER, 5, 5.5, 21)}"/>` },
  { id: "tribs", ph: 2, g: "read", lw: "fine", d: `<path d="${bundle([[104, 150], [118, 186], [136, 216], [152, 236]], 3, 5, 31)}${bundle([[334, 72], [328, 120], [318, 164], [314, 204]], 3, 5, 37)}"/>` },
  { id: "festoon", ph: 2, g: "guess", lw: "fine", d: `<path d="${Array.from({ length: 9 }, (_, i) => `M${400 + i * 13} ${184 + Math.round(Math.sin(i / 1.4) * 6)}l9 26`).join("")}"/>` },
  { id: "mount", ph: 2, g: "read", lw: "mid", d: `<path d="M146 216C170 180 200 144 232 132C252 126 268 142 280 162C290 180 298 196 306 210M176 196L192 174M214 150L226 168M256 150L264 172"/>` },
  { id: "ridge", ph: 2, g: "read", lw: "mid", d: `<path d="${smooth([[306, 210], [380, 268], [480, 316], [600, 340], [720, 330], [840, 300], [934, 286]])}"/>` },
  // moment 3
  { id: "front", ph: 3, g: "see", lw: "mid", d: at(FRONT, 800, 258, 0.9, 0, 1) },
  { id: "tracks", ph: 3, g: "guess", lw: "fine", d: `<path d="${Array.from({ length: 7 }, (_, i) => `M${836 + i * 12} ${352 + i * 5}l5 -11`).join("")}"/>` },
  { id: "human", ph: 3, g: "see", lw: "wide", d: at(HUMAN, 452, 348, 0.98, 0, 1) },
];
/** face B: two hinds (one whole, one head), and the tangle of deep strokes over them ("erased with fury") */
export const FIGS_B = [
  { id: "hind1", ph: 1, g: "see", lw: "mid", d: at(HIND, 470, 290, 1.5, 0, 1) },
  { id: "hind2", ph: 1, g: "see", lw: "mid", d: `<path d="M722 150L690 166L716 178C728 196 740 222 762 244M722 150C734 140 748 144 754 156C762 178 776 200 800 212M736 142L734 118L748 140"/>` },
  { id: "erase", ph: 3, g: "see", lw: "wide", d: `<path d="${(() => { const R = rng(77); let d = ""; for (let i = 0; i < 26; i++) { const x = 300 + R() * 420, y = 170 + R() * 230, a = -1.1 + R() * 0.8, L = 90 + R() * 170; d += `M${f(x)} ${f(y)}l${f(Math.cos(a) * L)} ${f(Math.sin(a) * L)}`; } return d; })()}"/>` },
];
const OUT_A = "M56 300C56 168 214 56 470 50C706 46 904 132 948 286C958 330 902 430 762 498C604 560 332 560 182 482C102 440 56 382 56 300Z";
const OUT_B = "M944 300C944 168 786 56 530 50C294 46 96 132 52 286C42 330 98 430 238 498C396 560 668 560 818 482C898 440 944 382 944 300Z";
export const LW = { hair: 1.1, fine: 1.9, mid: 2.9, wide: 4.6 };

/** The stone as an SVG group in its own box (VB), to be placed by the caller.
 *  show: ids drawn · hot: ids drawn in the accent (the lines being cut now) · named: colour by grade (read/guess = `col.read`)
 *  face: "A" | "B" · turn: 180 = the stone held upside down · bare: only the stone, no lines · k: scale of the line widths
 *  col: { stone, stone2, edge, ink, hot, read, dimk } */
export function stoneG({ show = [], hot = [], named = false, face = "A", turn = 0, col, k = 1, uid = "s", only = null }) {
  const F = face === "B" ? FIGS_B : FIGS, out = face === "B" ? OUT_B : OUT_A, sh = new Set(show), ht = new Set(hot), R = rng(9);
  let grain = ""; for (let i = 0; i < 150; i++) { const x = 80 + R() * 850, y = 70 + R() * 470; grain += `M${f(x)} ${f(y)}l${f(2 + R() * 7)} ${f((R() - 0.5) * 3)}`; }
  let g = `<defs><radialGradient id="${uid}-rg" cx="42%" cy="34%" r="78%"><stop offset="0" stop-color="${col.stone}"/><stop offset="1" stop-color="${col.stone2}"/></radialGradient><clipPath id="${uid}-cp"><path d="${out}"/></clipPath></defs>`;
  g += `<path d="${out}" transform="translate(10 16) rotate(${turn} 500 290)" fill="rgba(30,22,10,0.26)"/><g transform="rotate(${turn} 500 290)">`;
  g += `<path d="${out}" fill="url(#${uid}-rg)" stroke="${col.edge}" stroke-width="3"/>`;
  g += `<path d="${grain}" clip-path="url(#${uid}-cp)" fill="none" stroke="${col.edge}" stroke-width="1" opacity="0.35"/>`;
  g += `<g clip-path="url(#${uid}-cp)" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
  for (const pass of [0, 1]) for (const fg of F) { // the hot figures are drawn last, on top
    if (!sh.has(fg.id) || ht.has(fg.id) !== !!pass) continue;
    const isHot = ht.has(fg.id), gr = named && fg.g !== "see", c = isHot ? col.hot : gr ? col.read : col.ink, w = LW[fg.lw] * k * (isHot ? 1.25 : 1);
    const op = only && !only.includes(fg.id) ? 0.22 : isHot || named ? 1 : 0.86;
    g += `<g id="${uid}-${fg.id}" stroke="${c}" stroke-width="${f(w)}" opacity="${op}"${gr && fg.g === "guess" ? ` stroke-dasharray="${f(5 * k)} ${f(5 * k)}"` : ""}>${fg.d}</g>`;
  }
  return g + `</g></g>`;
}
export const ALL_A = FIGS.map((x) => x.id), PH = (n) => FIGS.filter((x) => x.ph <= n).map((x) => x.id);
