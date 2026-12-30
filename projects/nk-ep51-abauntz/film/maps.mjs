// EP51: the charts of this film are stills of THE STONE (film/stone.mjs): the diagram at one moment of its engraving.
// tools/mapgen.mjs renders each spec named in shots/shots.txt (look M) to a still.
// A spec: { show: [ids], hot: [ids being cut now, red ochre], named: colour the readings, face: "A" | "B", turn: 180 = held upside
//           down, only: [ids kept strong, the rest faint], ph: "கட்டம் 1 / 3" (top left), sub: second line under it }
// EVERY still carries the note, bottom right, under the stone: "விளக்கப் படம் · உண்மையான கீறல்களோட நகல் இல்ல" (a diagram, not a copy of the real
// grooves). What the diagram takes from the paper and what is ours: see the head of film/stone.mjs and FACT_SHEET.md.
// The order of the stills in N06–N08 is the order of Veleia 24–25 (2007–2008), section 5. The JHE paper of 2009 speaks of "two
// main engraving episodes with several intermediate phases" and of a start on side B (abstract only; not read): said in N14.
import { stoneG, FIGS, FIGS_B, ALL_A, PH, VB } from "./stone.mjs";
import { L, SC } from "./look.mjs";
export const MP = { ink: L.ink, red: L.red };
export const WARN = [];
export const SAFE = [100, 132, 1820, 852];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const K = 1.1, SX = Math.round((1920 - VB[0] * K) / 2), SY = 130; // the stone ends at y = 768; the two notes stand under it, inside the window
/** spec → SVG (1920×1080): the sheet, the stone, the phase label, the note */
export function mapSvg(spec) {
  let g = ""; for (let x = 0; x <= 1920; x += 20) g += `M${x} 0V1080`; for (let y = 0; y <= 1080; y += 20) g += `M0 ${y}H1920`;
  let g5 = ""; for (let x = 0; x <= 1920; x += 100) g5 += `M${x} 0V1080`; for (let y = 0; y <= 1080; y += 100) g5 += `M0 ${y}H1920`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><defs><radialGradient id="pg" cx="50%" cy="34%" r="70%"><stop offset="0" stop-color="#f6f1e6"/><stop offset="1" stop-color="${L.paper}"/></radialGradient></defs>
<rect width="1920" height="1080" fill="url(#pg)"/><path d="${g}" fill="none" stroke="${L.ink}" stroke-width="1" opacity="0.045"/><path d="${g5}" fill="none" stroke="${L.ink}" stroke-width="1" opacity="0.08"/>`;
  const k = spec.k || K, sx = spec.sx ?? Math.round((1920 - VB[0] * k) / 2), sy = spec.sy ?? (spec.k ? 196 : SY);
  s += `<g transform="translate(${sx} ${sy}) scale(${k})">${stoneG({ ...spec, col: SC, uid: "m", k: 1.0 })}</g>`;
  const T = (t, x, y, fs, col, anchor = "start", w = 600) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="NK Anek Tamil, NK Sans Tamil" font-weight="${w}" font-size="${fs}" fill="${col}" paint-order="stroke" stroke="${L.paper}" stroke-width="8" stroke-linejoin="round">${esc(t)}</text>`;
  // EP51, part 4: names beside the stone. A label = [what is seen (graphite), what it is read as (ochre), x, y, "start" | "end", [x, y on the stone]].
  // Every word of a label is said by the voice in the line that shows the still.
  for (const [t1, t2, lx, ly, an, to] of spec.labels || []) {
    const px = sx + to[0] * k, py = sy + to[1] * k, ex = an === "end" ? lx + 14 : lx - 14;
    s += `<path d="M${ex} ${ly - 12}L${Math.round(px)} ${Math.round(py)}" fill="none" stroke="${L.ink2}" stroke-width="2" opacity="0.7"/><circle cx="${Math.round(px)}" cy="${Math.round(py)}" r="6" fill="${L.paper}" stroke="${L.ink2}" stroke-width="2.5"/>`;
    s += T(t1, lx, ly, 36, L.ink, an, 600) + (t2 ? T(t2, lx, ly + 46, 33, L.red, an, 600) : "");
  }
  // the legend of the three grades (N10 line 6): a sample of the line, the things, the grade
  if (spec.legend) spec.legend.forEach(([things, grade, kind], i) => {
    const y = 300 + i * 150, c = kind === "see" ? SC.ink : SC.read;
    s += `<path d="M130 ${y - 12}H250" stroke="${c}" stroke-width="5" stroke-linecap="round"${kind === "guess" ? ` stroke-dasharray="10 12"` : ""}/>`;
    s += T(things, 286, y, 42, L.ink, "start", 600) + T(grade, 286, y + 54, 36, c, "start", 600);
  });
  if (spec.ph) s += T(spec.ph, 120, 186, 40, L.red) + `<path d="M120 204H${spec.phw || 330}" stroke="${L.red}" stroke-width="3"/>`;
  if (spec.sub) s += T(spec.sub, 120, spec.ph ? 250 : 186, 32, L.ink2, "start", 500);
  s += T("விளக்கப் படம் · உண்மையான கீறல்களோட நகல் இல்ல", 1800, spec.ph ? 806 : 838, 27, L.dim, "end", 500);
  if (spec.ph) s += T("வரிசை: அகழ்ந்தவங்களோட 2008 ஸ்பானிஷ் கட்டுரைப்படி", 1800, 840, 27, L.dim, "end", 500); // the source of the order stands on every still of the three moments
  return s + `</svg>`;
}
const P1 = "கட்டம் 1 / 3", P2 = "கட்டம் 2 / 3", P3 = "கட்டம் 3 / 3", UP = "கல் தலைகீழா", B = "பின் பக்கம்";
const upto = (id) => ALL_A.slice(0, ALL_A.indexOf(id) + 1);
const UPH = ["river", "tribs", "mount", "ibex", "vhorns", "scar"], LOH = ["ponds", "meander", "calves", "horse"];
const LB = {
  river: ["நீளக் கற்றை", "ஓடை", 1400, 300, "start", [846, 198]],
  mount: ["முக்கோண மேடு", "எதிர் மலை", 520, 250, "end", [206, 150]],
  goats: ["வி கொம்புகள்", "பாறையில ஆடுகள்", 520, 480, "end", [130, 270]],
  ponds: ["வட்ட வட்டக் கோடுகள்", "குட்டைகள்", 520, 520, "end", [226, 430]],
  meander: ["வளைஞ்ச கற்றைகள்", "வளையற ஓடை", 1400, 470, "start", [800, 420]],
  young: ["குட்டிகள், குதிரை", "புல்வெளி விலங்கு", 1400, 640, "start", [596, 470]],
  fest: ["தோரணக் கோடு", "பாதையா? பாலமா?", 520, 330, "end", [406, 200]],
  ogv: ["ஆறு சுருள் குறிகள்", "குகைகளா? ஊத்துகளா?", 1384, 250, "start", [700, 100]],
};
export const MAPS = {
  // the stone before a line is cut, and the whole tangle with every line in one ink
  bare: { show: [] },
  tangle: { show: ALL_A },
  // N05: the hand. One animal (the ibex) alone; the frontal goats; the widest groove against the fine ones
  one: { show: ALL_A, only: ["ibex"], hot: ["ibex"] },
  goats: { show: ALL_A, only: ["ibex", "vhorns", "scar"], hot: ["vhorns", "scar"] },
  wide: { show: ALL_A, only: ["human", "human2", "ogives", "festoon"], hot: ["human"] },
  // N06, moment 1: the stone upside down (ponds, the young animals, the horse, the lower bundle), then turned (the stag, the hinds of side B)
  p1a: { show: ["ponds"], hot: ["ponds"], turn: 180, ph: P1, sub: UP },
  p1b: { show: upto("calves"), hot: ["calves"], turn: 180, ph: P1, sub: UP },
  p1c: { show: upto("meander"), hot: ["horse", "meander"], turn: 180, ph: P1, sub: UP },
  p1d: { show: upto("stag"), hot: ["stag"], ph: P1 },
  p1e: { show: ["hind1", "hind2"], hot: ["hind1", "hind2"], face: "B", ph: P1, sub: B },
  p1: { show: PH(1).filter((x) => x !== "human2"), ph: P1 },
  // N07, moment 2
  p2a: { show: [...PH(1).filter((x) => x !== "human2"), "ibex"], hot: ["ibex"], ph: P2 },
  p2b: { show: [...PH(1).filter((x) => x !== "human2"), "ibex", "vhorns"], hot: ["vhorns"], ph: P2 },
  p2c: { show: [...PH(1).filter((x) => x !== "human2"), "ibex", "vhorns", "scar"], hot: ["scar"], ph: P2 },
  p2d: { show: [...PH(1).filter((x) => x !== "human2"), "ibex", "vhorns", "scar", "ogives"], hot: ["ogives"], ph: P2 },
  p2e: { show: [...PH(1).filter((x) => x !== "human2"), "ibex", "vhorns", "scar", "ogives", "river", "tribs"], hot: ["river", "tribs"], ph: P2 },
  p2f: { show: PH(2).filter((x) => x !== "human2"), hot: ["festoon", "mount", "ridge"], ph: P2 },
  p2: { show: PH(2).filter((x) => x !== "human2"), ph: P2 },
  // N08, moment 3; the smaller human figure (perhaps of moment 1: said so); side B scratched over
  p3a: { show: [...PH(2).filter((x) => x !== "human2"), "front", "tracks"], hot: ["front", "tracks"], ph: P3 },
  p3b: { show: ALL_A.filter((x) => x !== "human2"), hot: ["human"], ph: P3 },
  p3c: { show: ALL_A, hot: ["human2"], ph: P3 },
  bside: { show: ["hind1", "hind2", "erase"], hot: ["erase"], face: "B", sub: B },
  all: { show: ALL_A },
  // N09: the land beside the stone, one reading at a time (every line still in one ink: the reading is said, not yet drawn in)
  mnt: { show: ALL_A, only: ["mount"], hot: ["mount"] },
  rivmt: { show: ALL_A, only: ["river", "tribs", "mount"], hot: ["river", "tribs"] },
  rockgoats: { show: ALL_A, only: ["ibex", "vhorns", "scar", "river", "mount"], hot: ["ibex", "vhorns", "scar"] },
  // N09 line 5: the upper half named. From here on a reading is ochre, what is plainly seen stays graphite.
  up1: { show: ALL_A, named: true, only: UPH, k: 0.8, labels: [LB.river] },
  up2: { show: ALL_A, named: true, only: UPH, k: 0.8, labels: [LB.river, LB.mount] },
  up3: { show: ALL_A, named: true, only: UPH, k: 0.8, labels: [LB.river, LB.mount, LB.goats] },
  // N10: the lower half; the small signs (guesses: dashed); the three grades
  lowq: { show: ALL_A, named: true, only: LOH },
  low: { show: ALL_A, named: true, only: LOH, k: 0.8, labels: [LB.ponds, LB.meander] },
  lowan: { show: ALL_A, named: true, only: LOH, hot: ["calves", "horse"], k: 0.8, labels: [LB.ponds, LB.meander, LB.young] },
  fest: { show: ALL_A, named: true, only: ["festoon", "river"], hot: ["festoon"], k: 0.8, labels: [LB.fest] },
  ogv: { show: ALL_A, named: true, only: ["ogives", "stag"], hot: ["ogives"], k: 0.8, labels: [LB.ogv] },
  legend: { show: ALL_A, named: true, k: 0.8, sx: 960, legend: [["மான், ஆடு", "தெளிவு", "see"], ["ஓடை, மலை, குட்டை", "வாசிப்பு", "read"], ["பாதை, குகை, கூடாரம்", "ஊகம்", "guess"]] },
  // N11, N14: the whole stone with its readings
  named: { show: ALL_A, named: true },
};
for (const [k, v] of Object.entries(MAPS)) v._name = k;
