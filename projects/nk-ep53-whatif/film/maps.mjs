// EP52: the diagrams of this film (look M in shots/shots.txt), drawn with film/gears.mjs and rendered to stills by tools/mapgen.mjs.
// RULES: every still says, bottom right, that it is our diagram and not a copy to scale (the voice says it in N01);
// verdigris = a number or a thing read on the machine; bronze = what is ours or a model; every word on a still is said by the
// voice in the line that shows it. What is not taken from any source and is only a way of drawing: FACT_SHEET.md, "the diagrams".
import { gear, gearD, meshPhase, spiral, TAU } from "./gears.mjs";
import { L } from "./look.mjs";
export const WARN = [];
export const SAFE = [100, 110, 1820, 880];
const V = L.red, B = L.blue, INK = L.ink, DIM = "rgba(242,239,230,0.62)", FAINT = "rgba(242,239,230,0.3)";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const T = (t, x, y, fs, col = INK, anchor = "start", w = 600) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="NK Anek Tamil, NK Sans Tamil" font-weight="${w}" font-size="${fs}" fill="${col}" style="font-variant-numeric: lining-nums">${esc(t)}</text>`;
const NOTE = T("விளக்கப் படம் · அளவுக்கு வரைஞ்ச நகல் இல்ல", 1800, 868, 27, DIM, "end", 500);
const f = (v) => v.toFixed(1);

function train() { // N01, last line: the drawings are ours
  const A = [560, 500, 200, 64], th1 = -0.42, Bn = 26, rB = (200 * Bn) / 64, Cn = 44, rC = (200 * Cn) / 64;
  const bx = A[0] + (A[2] + rB) * Math.cos(th1), by = A[1] + (A[2] + rB) * Math.sin(th1), th2 = 0.5, cx = bx + (rB + rC) * Math.cos(th2), cy = by + (rB + rC) * Math.sin(th2);
  const pA = th1, pB = meshPhase(pA, 64, th1, Bn), pC = meshPhase(pB, Bn, th2, Cn);
  return gear(A[0], A[1], A[2], 64, { col: B, phase: pA, sw: 3.5 }) + gear(bx, by, rB, Bn, { col: B, phase: pB, sw: 3.5 }) + gear(cx, cy, rC, Cn, { col: B, phase: pC, sw: 3.5 }) +
    T("விளக்கப் படம்", 1180, 440, 82, INK, "start", 700) + `<rect x="1184" y="476" width="340" height="5" fill="${B}"/>` + T("நாங்க வரைஞ்சது", 1184, 556, 50, B, "start", 600) + T("அளவுக்கு வரைஞ்ச நகல் இல்ல", 1184, 630, 38, DIM, "start", 500);
}
function flat() { // N03 line 1: a ray picture is flat
  let s = "";
  // left: seen from the side. rays from the left, two wheels edge-on, the film on the right
  for (let k = 0; k < 7; k++) { const y = 300 + k * 66; s += `<line x1="150" y1="${y}" x2="800" y2="${y}" stroke="${B}" stroke-width="2.5" stroke-dasharray="14 12" opacity="0.75"/><path d="M800 ${y}l-18 -9v18z" fill="${B}" opacity="0.85"/>`; }
  s += `<rect x="372" y="290" width="16" height="330" rx="4" fill="${V}"/><rect x="560" y="352" width="16" height="360" rx="4" fill="${INK}"/><rect x="822" y="250" width="10" height="500" fill="${FAINT}"/>`;
  s += T("கதிர்", 150, 250, 40, B) + T("முன்னாடி", 380, 250, 38, V, "middle") + T("பின்னாடி", 568, 780, 38, INK, "middle") + T("படம்", 827, 800, 38, DIM, "middle");
  // right: what the film shows: both wheels in one plane, one on the other
  s += `<rect x="1010" y="170" width="760" height="540" rx="18" fill="rgba(242,239,230,0.06)" stroke="${FAINT}" stroke-width="2"/>`;
  s += gear(1290, 410, 180, 60, { col: INK, sw: 3, op: 0.8 }) + gear(1470, 476, 196, 66, { col: INK, sw: 3, op: 0.8, phase: 0.03 });
  s += T("ஒண்ணு மேல ஒண்ணு", 1390, 794, 52, INK, "middle");
  return s;
}
function g127() { // N03 line 3: the count Price gave
  return gear(640, 490, 320, 127, { col: V, sw: 3, spokes: 4, depth: 15 }) + T("127", 1130, 520, 280, V, "start", 700) + T("பல்", 1540, 520, 110, INK, "start", 600) + T("பிரைஸ் குடுத்த எண்ணிக்கை", 1140, 640, 42, DIM, "start", 500);
}
function g254() { // N03 line 4: 127 × 2 = 254 turns of the Moon in 19 years
  let s = gear(390, 470, 230, 127, { col: V, sw: 2.5, depth: 11, hub: false }) + T("127", 390, 500, 96, V, "middle", 700);
  s += T("× 2 =", 760, 500, 96, INK, "middle", 600) + T("254", 1090, 508, 150, B, "middle", 700);
  // the Moon going round the sky
  s += `<circle cx="1530" cy="470" r="210" fill="none" stroke="${FAINT}" stroke-width="2.5" stroke-dasharray="6 12"/><circle cx="1530" cy="470" r="38" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="1530" cy="470" r="6" fill="${INK}"/>`;
  s += `<circle cx="${f(1530 + 210 * Math.cos(-0.7))}" cy="${f(470 + 210 * Math.sin(-0.7))}" r="26" fill="${INK}"/><path d="M${f(1530 + 240 * Math.cos(-0.25))} ${f(470 + 240 * Math.sin(-0.25))}A240 240 0 0 1 ${f(1530 + 240 * Math.cos(0.5))} ${f(470 + 240 * Math.sin(0.5))}" fill="none" stroke="${B}" stroke-width="4"/><path d="M${f(1530 + 240 * Math.cos(0.5))} ${f(470 + 240 * Math.sin(0.5))}l14 -24l-28 6z" fill="${B}"/>`;
  s += T("பத்தொம்பது வருஷத்துல நிலா 254 தடவை", 1250, 790, 50, INK, "middle");
  return s;
}
function slices() { // N04 line 1: many thin cuts, like bread
  let s = ""; const N = 11, hot = { 2: [56, 30], 5: [70, 36], 8: [46, 24] };
  for (let k = N - 1; k >= 0; k--) {
    const pull = hot[k] ? -170 : 0, x = 170 + k * 84, y = 360 + pull, col = hot[k] ? V : FAINT;
    const P = `M${x} ${y + 60}l150 -70q24 -6 24 16v330q0 22 -22 32l-150 70q-24 6 -24 -16v-330q0 -22 22 -32z`; // a thin slab seen at an angle
    s += `<path d="${P}" fill="${hot[k] ? "rgba(20,48,46,0.96)" : "rgba(10,14,18,0.9)"}" stroke="${col}" stroke-width="${hot[k] ? 3.5 : 2}"/>`;
    if (hot[k]) { const [rp, n] = hot[k]; s += `<g transform="translate(${x + 80} ${y + 128}) skewY(-25) scale(0.62 1)">${gear(0, 0, rp * 1.35, n, { col: V, sw: 3.5, spokes: 4 })}</g>`; }
  }
  s += T("நிறைய மெல்லிய", 1200, 420, 60, INK, "start", 700) + T("வெட்டுகள்", 1200, 502, 60, INK, "start", 700) + T("ஒரு தட்டையான படம் இல்ல", 1200, 586, 38, DIM, "start", 500);
  return s;
}
function dial(turns, cells, big, sub, marks, legend) {
  const cx = 600, cy = 492, gap = 44, r0 = 320 - gap * (turns + 1) + 20, sp = spiral(cx, cy, r0, gap, turns, cells);
  let s = `<path d="${sp.line}" fill="none" stroke="${V}" stroke-width="3"/><path d="${sp.ticks}" fill="none" stroke="${V}" stroke-width="1.6" opacity="0.75"/>`;
  for (const k of marks) { const [x, y] = sp.mid(k); s += `<circle cx="${f(x)}" cy="${f(y)}" r="7.5" fill="${B}"/>`; }
  s += T(big, 1090, 470, 260, V, "start", 700) + T("கட்டம்", 1530, 470, 78, INK, "start", 600);
  sub.forEach((t, i) => (s += T(t, 1100, 590 + i * 66, i ? 44 : 50, i ? DIM : INK, "start", i ? 500 : 600)));
  if (legend) s += `<circle cx="1116" cy="${590 + sub.length * 66 + 20}" r="10" fill="${B}"/>` + T(legend, 1146, 590 + sub.length * 66 + 36, 46, B, "start", 600);
  return s;
}
const sp235 = () => dial(5, 235, "235", ["பத்தொம்பது வருஷம்", "235 நிலா மாசம்"], [], "");
// the marked cells: every sixth month, as eclipse seasons come round (a way of drawing; the real dial's marked months are not copied)
const sp223 = () => dial(4, 223, "223", ["223 நிலா மாசம்", "பதினெட்டு வருஷத்துக்குக்", "கொஞ்சம் மேல"], Array.from({ length: 37 }, (_, i) => 2 + i * 6), "இந்த மாசம் கிரகணம்");
function pinPair(cx, cy, R, phi, lab) { // two wheels, axes e apart; a pin on the under wheel sits in a slot of the upper wheel
  const e = R * 0.16, rp = R * 0.56, o2 = [cx + e, cy], p = [cx + rp * Math.cos(phi), cy + rp * Math.sin(phi)], d = Math.atan2(p[1] - o2[1], p[0] - o2[0]);
  const s0 = R * 0.34, s1 = R * 0.8, sw = R * 0.085;
  let s = gear(cx, cy, R, 50, { col: DIM, sw: 2.5, spokes: 0, phase: phi }) + gear(o2[0], o2[1], R, 50, { col: V, sw: 3.5, spokes: 0, phase: d + 0.03 });
  s += `<line x1="${f(o2[0] + s0 * Math.cos(d))}" y1="${f(o2[1] + s0 * Math.sin(d))}" x2="${f(o2[0] + s1 * Math.cos(d))}" y2="${f(o2[1] + s1 * Math.sin(d))}" stroke="${V}" stroke-width="${f(sw * 2 + 7)}" stroke-linecap="round"/><line x1="${f(o2[0] + s0 * Math.cos(d))}" y1="${f(o2[1] + s0 * Math.sin(d))}" x2="${f(o2[0] + s1 * Math.cos(d))}" y2="${f(o2[1] + s1 * Math.sin(d))}" stroke="${L.paper}" stroke-width="${f(sw * 2)}" stroke-linecap="round"/>`;
  s += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(sw * 0.82)}" fill="${B}"/>`;
  if (lab) s += T(lab, cx + e / 2, cy + R + 96, 60, INK, "middle", 700);
  return { s, p, o2, d };
}
function pin_a() { // N05 line 1: two wheels, axes a little apart, a pin and a slot
  const g = pinPair(620, 480, 290, -0.62);
  let s = g.s;
  const lead = (x0, y0, x1, y1, col) => `<path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="${col}" stroke-width="2.5" fill="none"/><circle cx="${f(x0)}" cy="${f(y0)}" r="5" fill="${col}"/>`;
  s += lead(g.p[0], g.p[1], 1130, 300, B) + T("முளை", 1150, 318, 76, B, "start", 700);
  s += lead(g.o2[0] + 290 * 0.76 * Math.cos(g.d), g.o2[1] + 290 * 0.76 * Math.sin(g.d), 1130, 430, V) + T("பிளவு", 1150, 448, 76, V, "start", 700);
  s += lead(620, 480, 1130, 596, DIM) + lead(g.o2[0], g.o2[1], 1130, 596, V) + T("ரெண்டு அச்சு", 1150, 612, 58, INK, "start", 600) + T("கொஞ்சம் தள்ளி", 1150, 680, 46, DIM, "start", 500);
  s += T("ஒண்ணு மேல ஒண்ணு", 1150, 780, 44, DIM, "start", 500);
  return s;
}
function pin_b() { // N05 line 2: half the turn faster, half slower
  const a = pinPair(520, 430, 240, 0, "பாதி வேகமா"), b = pinPair(1340, 430, 240, Math.PI, "பாதி மெதுவா");
  return a.s + b.s;
}
function games() { // N05 line 4: a small dial, one turn in four years, with four words
  const cx = 560, cy = 480, R = 290; let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(91,214,187,0.06)" stroke="${V}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${R - 70}" fill="none" stroke="${V}" stroke-width="2" opacity="0.6"/><line x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}" stroke="${V}" stroke-width="2.5"/><line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="${V}" stroke-width="2.5"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${f(cx + 200 * Math.cos(-0.9))}" y2="${f(cy + 200 * Math.sin(-0.9))}" stroke="${B}" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="14" fill="${B}"/>`;
  s += T("நாலு வருஷத்துக்கு ஒரு சுத்து", cx, 846, 44, INK, "middle");
  ["நெமியா", "இஸ்த்மியா", "பித்தியா", "ஒலிம்பியா"].forEach((w, i) => { const y = 250 + i * 142; s += `<rect x="1040" y="${y - 76}" width="660" height="112" rx="14" fill="rgba(9,12,16,0.7)" stroke="${i === 3 ? B : V}" stroke-width="${i === 3 ? 3.5 : 2}"/>` + T(w, 1080, y, 70, i === 3 ? B : INK, "start", 700); });
  return s;
}
function rings() { // N06 line 1: what the back cover says of the front (the drawing is ours; ring order of the 2021 paper)
  const cx = 500, cy = 490; let s = "";
  const ang = [-1.2, 0.5, 2.3, -0.3, 3.6, 1.5, -2.2];
  for (let k = 0; k < 7; k++) { const r = 76 + k * 38, sun = k === 3, a = ang[k];
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${sun ? B : V}" stroke-width="${sun ? 3 : 2.2}" opacity="${sun ? 1 : 0.8}"/><circle cx="${f(cx + r * Math.cos(a))}" cy="${f(cy + r * Math.sin(a))}" r="${sun ? 17 : 11}" fill="${sun ? "#f3c14e" : INK}"/>`; }
  s += `<circle cx="${cx}" cy="${cy}" r="340" fill="none" stroke="${FAINT}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="22" fill="none" stroke="${FAINT}" stroke-width="2"/>`;
  s += T("வளையம் வளையமா", 960, 330, 72, INK, "start", 700) + T("ஒரு அண்டம்", 960, 420, 72, INK, "start", 700);
  s += `<circle cx="978" cy="516" r="11" fill="${INK}"/>` + T("ஒவ்வொரு கோளுக்கும்", 1014, 530, 44, DIM, "start", 500) + T("ஒரு சின்ன உருண்டை", 1014, 586, 44, DIM, "start", 500);
  s += `<circle cx="978" cy="672" r="17" fill="#f3c14e"/>` + T("சூரியனுக்கு", 1014, 686, 44, "#f3c14e", "start", 600) + T("ஒரு சின்னத் தங்க உருண்டை", 1014, 742, 44, "#f3c14e", "start", 600);
  return s;
}
function n69() { // N06 line 4: 69 wheels in the model, 30 in hand, 39 from reckoning
  let s = ""; const cols = 23, x0 = 180, dx = 70.5, y0 = 330, dy = 108;
  for (let k = 0; k < 69; k++) { const x = x0 + (k % cols) * dx, y = y0 + Math.floor(k / cols) * dy, have = k < 30;
    s += gear(x, y, 25, 14, { col: have ? V : B, sw: have ? 2.6 : 2, fill: have ? "rgba(91,214,187,0.28)" : "none", dash: have ? "" : "5 4", hub: false, depth: 9, phase: k * 0.4 }) + `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="${have ? V : "none"}" stroke="${have ? V : B}" stroke-width="2"/>`; }
  s += T("69", 180, 258, 150, INK, "start", 700) + T("சக்கரம்", 400, 258, 70, INK, "start", 600);
  s += `<rect x="180" y="668" width="36" height="36" rx="18" fill="rgba(91,214,187,0.28)" stroke="${V}" stroke-width="3"/>` + T("கையில இருக்கறது: 30", 240, 704, 58, V, "start", 700);
  s += `<rect x="1000" y="668" width="36" height="36" rx="18" fill="none" stroke="${B}" stroke-width="3" stroke-dasharray="5 4"/>` + T("கணக்குல இருந்து: 39", 1060, 704, 58, B, "start", 700);
  return s;
}
function ring(cx, cy, R) { // a ring of holes of which only a part is left (the arc and its holes are a way of drawing, not a count)
  const a0 = -2.2, span = (81 / 354.5) * TAU; let s = "";
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${FAINT}" stroke-width="30" stroke-dasharray="3 9"/>`;
  s += `<path d="M${f(cx + R * Math.cos(a0))} ${f(cy + R * Math.sin(a0))}A${R} ${R} 0 0 1 ${f(cx + R * Math.cos(a0 + span))} ${f(cy + R * Math.sin(a0 + span))}" fill="none" stroke="${V}" stroke-width="34" stroke-linecap="butt"/>`;
  for (let k = 0; k < 81; k++) { const a = a0 + ((k + 0.5) * span) / 81; s += `<circle cx="${f(cx + R * Math.cos(a))}" cy="${f(cy + R * Math.sin(a))}" r="2.6" fill="${L.paper}"/>`; }
  return s;
}
function holes_q() { // N07 line 1: the question (the figures come on a plate, with the voice)
  return ring(600, 520, 296) + T("மிச்சம்", 560, 180, 46, V, "middle", 700) + T("?", 600, 570, 170, FAINT, "middle", 700) + T("ஒரு வளையத்துல", 1060, 470, 76, INK, "start", 700) + T("எத்தனை துளை?", 1060, 572, 76, B, "start", 700);
}
function holes() { // N07 line 2: what the two counts would mean
  let s = ring(600, 520, 296);
  s += T("354", 1060, 440, 170, B, "start", 700) + T("நிலா வருஷம்", 1390, 432, 52, INK, "start", 600);
  s += T("365", 1060, 680, 170, INK, "start", 700) + T("சூரிய வருஷம்", 1390, 672, 52, INK, "start", 600);
  return s;
}
function model() { // N01 line 5, N06 line 3: what is in hand (solid) and what a model adds by reckoning (broken line); no words
  const A = [520, 520, 190, 60], th1 = -0.3, n2 = 24, r2 = (190 * n2) / 60, x2 = A[0] + (A[2] + r2) * Math.cos(th1), y2 = A[1] + (A[2] + r2) * Math.sin(th1);
  const p1 = th1, p2 = meshPhase(p1, 60, th1, n2); let s = gear(A[0], A[1], A[2], 60, { col: V, sw: 3.5, phase: p1, fill: "rgba(91,214,187,0.1)" }) + gear(x2, y2, r2, n2, { col: V, sw: 3.5, phase: p2, fill: "rgba(91,214,187,0.1)" });
  let px = x2, py = y2, pr = r2, pn = n2, pp = p2;
  for (const [n, th] of [[40, 0.45], [20, -0.6], [52, 0.25], [18, -0.9]]) { const rr = (190 * n) / 60, x = px + (pr + rr) * Math.cos(th), y = py + (pr + rr) * Math.sin(th), ph = meshPhase(pp, pn, th, n);
    s += gear(x, y, rr, n, { col: B, sw: 2.6, phase: ph, dash: "9 7" }); px = x; py = y; pr = rr; pn = n; pp = ph; }
  return s;
}
function third() { // N07 line 4: two thirds of the machine have not been found
  const x = 260, y = 250, w = 1400, h = 380; let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${FAINT}" stroke-width="3" stroke-dasharray="14 12"/><rect x="${x}" y="${y}" width="${f(w / 3)}" height="${h}" rx="14" fill="rgba(91,214,187,0.12)" stroke="${V}" stroke-width="4"/>`;
  const pA = 0.3, pB = meshPhase(pA, 36, 0.3, 20);
  s += gear(x + 180, y + 170, 110, 36, { col: V, sw: 3, phase: pA }) + gear(x + 180 + 171 * Math.cos(0.3), y + 170 + 171 * Math.sin(0.3), 61, 20, { col: V, sw: 3, phase: pB });
  for (let k = 0; k < 2; k++) s += T("?", x + w / 3 + (k + 0.5) * (w / 3), y + 250, 200, FAINT, "middle", 700) + `<line x1="${f(x + ((k + 1) * w) / 3)}" y1="${y}" x2="${f(x + ((k + 1) * w) / 3)}" y2="${y + h}" stroke="${FAINT}" stroke-width="2" stroke-dasharray="14 12"/>`;
  s += T("மூணுல ரெண்டு பங்கு கிடைக்கல", x + w / 3 + 40, 740, 56, INK, "start", 700) + T("மீதி எங்க?", x + w / 3 + 40, 824, 50, B, "start", 600);
  return s;
}
function alone() { // N08 line 1: before it nothing found, after it nothing so complex for a thousand years
  const y = 470; let s = `<line x1="150" y1="${y + 170}" x2="1770" y2="${y + 170}" stroke="${FAINT}" stroke-width="3"/><path d="M1770 ${y + 170}l-22 -11v22z" fill="${FAINT}"/>`;
  for (const x of [270, 500]) s += gear(x, y, 84, 28, { col: FAINT, sw: 2.2, dash: "6 6", spokes: 0 }) + T("?", x, y + 34, 92, FAINT, "middle", 700);
  s += gear(820, y, 122, 40, { col: V, sw: 4, fill: "rgba(91,214,187,0.12)" });
  for (let k = 0; k < 4; k++) s += gear(1090 + k * 196, y, 74, 24, { col: FAINT, sw: 2.2, dash: "6 6", spokes: 0 }) + T("?", 1090 + k * 196, y + 30, 82, FAINT, "middle", 700);
  s += `<line x1="820" y1="${y + 150}" x2="820" y2="${y + 190}" stroke="${V}" stroke-width="5"/>`;
  s += T("முன்னாடி செஞ்சது:", 150, 250, 40, DIM, "start", 500) + T("ஒண்ணு கூட கிடைக்கல", 150, 308, 46, INK, "start", 600);
  s += T("அப்புறம் ஆயிரம் வருஷத்துக்கு:", 1770, 250, 40, DIM, "end", 500) + T("இவ்வளவு சிக்கலானது எதுவும் தெரியல", 1770, 308, 46, INK, "end", 600);
  s += T("நடுவுல இது ஒண்ணு மட்டும்", 820, 740, 58, V, "middle", 700) + T("மத்தது எங்க போச்சு?", 820, 822, 50, B, "middle", 600);
  return s;
}
export const MAPS = { train, flat, g127, g254, slices, sp235, sp223, pin_a, pin_b, games, rings, n69, holes_q, holes, model, third, alone };
/** spec (a function of this file) → SVG (1920×1080): the dark of the room, the drawing, the note */
export function mapSvg(spec) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><defs><radialGradient id="pg" cx="50%" cy="42%" r="72%"><stop offset="0" stop-color="#17272a"/><stop offset="1" stop-color="${L.paper}"/></radialGradient></defs>
<rect width="1920" height="1080" fill="url(#pg)"/>${spec()}${spec === train ? "" : NOTE}</svg>`;
}
