// EP52: the drawing kit of the diagrams (film/maps.mjs), the title and the end card. Everything here is OUR drawing: a gear is a
// ring of plain triangles (the teeth of the mechanism are triangular and hand-cut: Freeth et al. 2006), a dial is a spiral cut
// into cells. Nothing is to scale and nothing copies the layout of the real wheels; the voice says so (N01, last line) and every
// still carries the note. What the diagrams take from the sources: only the NUMBERS (127 teeth, 235 and 223 cells on five and
// four turns, 30 and 69 wheels, one third) and the PRINCIPLES (two wheels on axes a little apart, a pin in a slot).
const f = (v) => v.toFixed(1);
export const TAU = Math.PI * 2;
/** outline of a wheel with n triangular teeth; rp = middle of the teeth */
export function gearD(cx, cy, rp, n, { depth = null, phase = 0 } = {}) {
  const d = depth ?? Math.min(16, ((TAU * rp) / n) * 0.85), ro = rp + d / 2, ri = rp - d / 2; let s = "";
  for (let i = 0; i < n; i++) { const a = phase + (i * TAU) / n, b = a + Math.PI / n; s += `${i ? "L" : "M"}${f(cx + ro * Math.cos(a))} ${f(cy + ro * Math.sin(a))}L${f(cx + ri * Math.cos(b))} ${f(cy + ri * Math.sin(b))}`; }
  return s + "Z";
}
/** a wheel: teeth, rim, spokes, hub */
export function gear(cx, cy, rp, n, { col, sw = 3, fill = "none", phase = 0, spokes = 4, dash = "", op = 1, depth = null, hub = true } = {}) {
  let s = `<g opacity="${op}"><path d="${gearD(cx, cy, rp, n, { phase, depth })}" fill="${fill}" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  if (hub) {
    const rh = Math.max(4, rp * 0.13), rr = rp * 0.76;
    s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rh)}" fill="none" stroke="${col}" stroke-width="${sw}"/>`;
    if (spokes && rp >= 46) { s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rr)}" fill="none" stroke="${col}" stroke-width="${f(sw * 0.7)}" opacity="0.7"/>`;
      for (let k = 0; k < spokes; k++) { const a = phase + (k * TAU) / spokes; s += `<line x1="${f(cx + rh * Math.cos(a))}" y1="${f(cy + rh * Math.sin(a))}" x2="${f(cx + rr * Math.cos(a))}" y2="${f(cy + rr * Math.sin(a))}" stroke="${col}" stroke-width="${f(sw * 0.9)}" opacity="0.8"/>`; } }
  }
  return s + "</g>";
}
/** phase of a wheel of nC teeth that meshes with a wheel (phaseB, nB) standing in direction th FROM that wheel */
export function meshPhase(phaseB, nB, th, nC) {
  const step = TAU / nB, x = ((((th - phaseB) / step) % 1) + 1) % 1, y = (((0.5 - x) % 1) + 1) % 1;
  return th + Math.PI - (y * TAU) / nC;
}
/** a spiral dial: `turns` turns cut into `cells` cells. r0 = innermost radius, gap = distance between turns. → { line, ticks, mid(k) } */
export function spiral(cx, cy, r0, gap, turns, cells, a0 = -Math.PI / 2) {
  const R = (t) => r0 + (gap * t) / TAU; let line = "";
  for (let i = 0; i <= (turns + 1) * 180; i++) { const t = (i / 180) * TAU; line += `${i ? "L" : "M"}${f(cx + R(t) * Math.cos(a0 + t))} ${f(cy + R(t) * Math.sin(a0 + t))}`; }
  let ticks = "";
  for (let k = 0; k <= cells; k++) { const t = (k * turns * TAU) / cells, c = Math.cos(a0 + t), s = Math.sin(a0 + t); ticks += `M${f(cx + R(t) * c)} ${f(cy + R(t) * s)}L${f(cx + R(t + TAU) * c)} ${f(cy + R(t + TAU) * s)}`; }
  const mid = (k) => { const t = ((k + 0.5) * turns * TAU) / cells, rr = R(t) + gap / 2; return [cx + rr * Math.cos(a0 + t), cy + rr * Math.sin(a0 + t)]; };
  return { line, ticks, mid };
}
