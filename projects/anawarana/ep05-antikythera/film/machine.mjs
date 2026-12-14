// AW EP05 — the machine, drawn in code. Every part the film names is generated here as SVG line
// art: gears with hand-cut triangular teeth, the front dial (zodiac ring, Egyptian ring, pointers,
// the half-black moon ball), the two back spirals with their cells, the calendar ring, the star
// field, the pin-and-slot pair. All geometry is in a 1000-unit viewBox unless stated; scenes place
// the <svg> and animate the groups (ids are "<id>-g", "<id>-date", "<id>-sun", "<id>-moon" …).
import { r } from "./lib.mjs";

const rad = (d) => ((d - 90) * Math.PI) / 180;
const pt = (cx, cy, rr, d) => `${(cx + rr * Math.cos(rad(d))).toFixed(1)} ${(cy + rr * Math.sin(rad(d))).toFixed(1)}`;
const xy = (cx, cy, rr, d) => [cx + rr * Math.cos(rad(d)), cy + rr * Math.sin(rad(d))];
/** A radial tick between two radii at angle d. */
const L2 = (cx, cy, ra, rb, d, cls = "") => { const [ax, ay] = xy(cx, cy, ra, d), [bx, by] = xy(cx, cy, rb, d); return `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"${cls ? ` class="${cls}"` : ""} />`; };

/** A closed toothed outline: root → tip → root for every tooth (triangular, pointed). */
export function gearPath(cx, cy, { teeth = 20, R = 100, tooth = 8 } = {}) {
  const p = 360 / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * p;
    d += (i ? "L" : "M") + pt(cx, cy, R - tooth, a) + " L" + pt(cx, cy, R, a + p / 2) + " ";
  }
  return d + "Z";
}

/** Line-art gear. spokes = 0 for a solid disc, 4 for the big wheel b1. Returns { css, html, js } with
 *  the rotating group at "#<id>-g" (rotate with svgOrigin "<cx> <cy>"). */
export function gear(id, { x = 0, y = 0, w = 400, h = 400, z = 20, color = "#d1a45a", sw = 2.2, teeth = 30, tooth = 9, spokes = 0, rim = 10, hub = 10, op = 1, fill = "none", vb = 200, pin = 0, slot = 0 } = {}) {
  const c = vb / 2, R = c - 6;
  const body = `M${pt(c, c, R - tooth - rim, 0)} A${R - tooth - rim} ${R - tooth - rim} 0 1 0 ${pt(c, c, R - tooth - rim, 180)} A${R - tooth - rim} ${R - tooth - rim} 0 1 0 ${pt(c, c, R - tooth - rim, 0)} Z`;
  let inner = `<circle cx="${c}" cy="${c}" r="${hub}" />`;
  if (spokes) {
    for (let i = 0; i < spokes; i++) {
      const [a, b] = [xy(c, c, hub, (360 / spokes) * i + 45), xy(c, c, R - tooth - rim, (360 / spokes) * i + 45)];
      inner += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke-width="${sw * 2.6}" />`;
    }
  }
  let extra = "";
  if (pin) { const [px, py] = xy(c, c, pin, 0); extra += `<circle id="${id}-pin" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${sw * 1.6}" fill="${color}" />`; }
  if (slot) extra += `<rect x="${c + slot[0]}" y="${c - sw * 1.3}" width="${slot[1] - slot[0]}" height="${sw * 2.6}" rx="${sw * 1.3}" />`;
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; z-index: ${z}; opacity: ${op}; }
    #${id} g, #${id} path, #${id} circle, #${id} line, #${id} rect { fill: ${fill}; stroke: ${color}; stroke-width: ${sw}; stroke-linecap: round; stroke-linejoin: round; }
    #${id} .thin { stroke-width: ${sw * 0.6}; }`;
  const html = `    <svg id="${id}" viewBox="0 0 ${vb} ${vb}" preserveAspectRatio="xMidYMid meet"><g id="${id}-g"><path d="${gearPath(c, c, { teeth, tooth, R })}" /><path d="${body}" />${inner}${extra}</g></svg>\n`;
  const js = `      tl.set("#${id}-g", { svgOrigin: "${c} ${c}" }, 0);\n`;
  return { css, html, js };
}

/** The front dial: Egyptian ring (365 ticks, 12 months), zodiac ring (360 ticks, 12 signs), a star
 *  field in the middle, three pointers. Groups: #<id>-ring (static), #<id>-date, #<id>-sun,
 *  #<id>-moon (pointer), #<id>-mball (the phase ball), #<id>-crank. */
export const ZODIAC = ["ARIES", "TAURUS", "GEMINI", "CANCER", "LEO", "VIRGO", "LIBRA", "SCORPIO", "SAGITTARIUS", "CAPRICORN", "AQUARIUS", "PISCES"];
export const MONTHS = ["THOTH", "PHAOPHI", "ATHYR", "CHOIAK", "TYBI", "MECHIR", "PHAMENOTH", "PHARMUTHI", "PACHON", "PAYNI", "EPIPHI", "MESORE"];
export function frontDial(id, { x = 0, y = 0, w = 900, h = 900, z = 20, color = "#d1a45a", dim = "rgba(209,164,90,0.55)", sw = 2, op = 1, labels = true, planets = false } = {}) {
  const c = 500;
  let ticks = "", ticksE = "", labelsH = "", labelsE = "", planetsH = "";
  for (let i = 0; i < 365; i++) { const a = (i / 365) * 360; const l = i % 30 === 0 ? 16 : 8; ticksE += L2(c, c, 470, 470 - l, a, i % 30 === 0 ? "" : "thin"); }
  for (let i = 0; i < 360; i++) { const a = i; const l = i % 30 === 0 ? 22 : i % 10 === 0 ? 12 : 6; ticks += L2(c, c, 392, 392 - l, a, i % 30 === 0 ? "" : "thin"); }
  if (labels) {
    MONTHS.forEach((m, i) => { const a = (i / 12) * 360 + 15; labelsE += `<text transform="rotate(${a} ${c} ${c})" x="${c}" y="${c - 440}" text-anchor="middle" class="lab">${m}</text>`; });
    ZODIAC.forEach((m, i) => { const a = (i / 12) * 360 + 15; labelsH += `<text transform="rotate(${a + 180} ${c} ${c})" x="${c}" y="${c + 350}" text-anchor="middle" class="lab">${m}</text>`; });
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 360; ticks += L2(c, c, 392, 300, a); }
  }
  if (planets) {
    // the lost display: concentric rings for the five planets, drawn as ghosts
    const names = ["MERCURY", "VENUS", "SUN", "MARS", "JUPITER", "SATURN"];
    const rr = [286, 262, 232, 204, 176, 148];
    names.forEach((n, i) => {
      planetsH += `<circle cx="${c}" cy="${c}" r="${rr[i]}" class="ghost" /><g id="${id}-p${i}"><line x1="${c}" y1="${c}" x2="${c}" y2="${c - rr[i]}" class="ptr2" /><circle cx="${c}" cy="${c - rr[i]}" r="7" class="pdot" /></g><text transform="rotate(${i * 60 + 20} ${c} ${c})" x="${c}" y="${c - rr[i] + 22}" text-anchor="middle" class="lab2">${n}</text>`;
    });
  }
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; z-index: ${z}; opacity: ${op}; }
    #${id} circle, #${id} line, #${id} path { fill: none; stroke: ${color}; stroke-width: ${sw}; stroke-linecap: round; }
    #${id} .thin { stroke-width: ${sw * 0.55}; opacity: 0.8; }
    #${id} .lab { font: 500 20px "AW Plex Mono", "AW Sans", sans-serif; fill: ${dim}; stroke: none; letter-spacing: 2px; }
    #${id} .lab2 { font: 500 17px "AW Plex Mono", "AW Sans", sans-serif; fill: ${color}; stroke: none; letter-spacing: 2px; opacity: 0.8; }
    #${id} .ghost { stroke-dasharray: 6 10; opacity: 0.6; }
    #${id} .pdot { fill: ${color}; stroke: none; }
    #${id} .sun { fill: #f0d08a; stroke: none; }
    #${id} .mb { stroke: #f1e9d6; stroke-width: 1.5; }
    #${id} .ptr { stroke: ${color}; stroke-width: ${sw * 1.3}; }
    #${id} .ptr2 { stroke: ${color}; stroke-width: ${sw * 0.8}; opacity: 0.8; }`;
  const html = `    <svg id="${id}" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet">
      <g id="${id}-ring">
        <circle cx="${c}" cy="${c}" r="470" /><circle cx="${c}" cy="${c}" r="392" /><circle cx="${c}" cy="${c}" r="300" /><circle cx="${c}" cy="${c}" r="30" />
      </g>
      <g id="${id}-zod">${ticks}${labelsH}${planetsH}</g>
      <g id="${id}-eg">${ticksE}${labelsE}</g>
      <g id="${id}-date"><line x1="${c}" y1="${c}" x2="${c}" y2="${c - 455}" class="ptr2" /><path d="M${c - 10} ${c - 440} L${c} ${c - 470} L${c + 10} ${c - 440} Z" class="ptr2" /></g>
      <g id="${id}-sun"><line x1="${c}" y1="${c}" x2="${c}" y2="${c - 350}" class="ptr" /><circle cx="${c}" cy="${c - 350}" r="14" class="sun" /></g>
      <g id="${id}-moon"><line x1="${c}" y1="${c}" x2="${c}" y2="${c - 262}" class="ptr" /><g id="${id}-mball"><path d="M${c} ${c - 276} A14 14 0 0 1 ${c} ${c - 248} Z" fill="#f1e9d6" class="mb" /><path d="M${c} ${c - 248} A14 14 0 0 1 ${c} ${c - 276} Z" fill="#1a2230" class="mb" /></g></g>
    </svg>\n`;
  const js = `      tl.set("#${id}-date, #${id}-sun, #${id}-moon, #${id}-eg, #${id}-zod, #${id}-p0, #${id}-p1, #${id}-p2, #${id}-p3, #${id}-p4, #${id}-p5", { svgOrigin: "${c} ${c}" }, 0);
      tl.set("#${id}-mball", { svgOrigin: "${c} ${c - 262}" }, 0);\n`;
  return { css, html, js };
}

/** An Archimedean spiral path plus N cells (short radial ticks) along it. */
export function spiralPath(c, cx, cy, r0, r1, turns, steps = 400) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, a = turns * 360 * t, rr = r0 + (r1 - r0) * t;
    d += (i ? "L" : "M") + pt(cx, cy, rr, a) + " ";
  }
  return d;
}
export function spiralCells(cx, cy, r0, r1, turns, n, len = 7, every = 1) {
  let s = "";
  for (let k = 0; k < n; k += every) {
    const t = k / n, a = turns * 360 * t, rr = r0 + (r1 - r0) * t;
    s += L2(cx, cy, rr - len, rr + len, a);
  }
  return s;
}
/** The back plate: Metonic spiral above (5 turns, 235 cells), Saros spiral below (4 turns, 223
 *  cells) with eclipse glyphs, the Olympiad and Callippic sub-dials. Group #<id>-met / #<id>-sar. */
export function backDial(id, { x = 0, y = 0, w = 900, h = 900, z = 20, color = "#d1a45a", sw = 1.8, op = 1, glyphColor = "#6fbdb0" } = {}) {
  const cx = 500, my = 275, sy = 655, R = 205;
  let glyphs = "";
  // eclipse glyphs: a plausible scattering, deterministic
  for (let k = 0; k < 223; k += 7) {
    const t = k / 223, a = 4 * 360 * t, rr = 40 + (R - 40) * t;
    const [gx, gy] = xy(cx, sy, rr + 16, a);
    const solar = k % 21 === 0;
    glyphs += `<text x="${gx.toFixed(1)}" y="${(gy + 7).toFixed(1)}" text-anchor="middle" class="gl" fill="${glyphColor}">${solar ? "H" : "S"}</text>`;
  }
  let olymp = "";
  for (let i = 0; i < 4; i++) { const [ox, oy] = xy(cx, sy, 40, i * 90 + 45); olymp += `<text x="${ox.toFixed(1)}" y="${(oy + 6).toFixed(1)}" text-anchor="middle" class="lab">${["OLY", "NAA", "PYT", "HAL"][i]}</text>`; }
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; z-index: ${z}; opacity: ${op}; }
    #${id} path, #${id} circle, #${id} line { fill: none; stroke: ${color}; stroke-width: ${sw}; stroke-linecap: round; }
    #${id} line { stroke-width: ${sw * 0.6}; opacity: 0.85; }
    #${id} .gl { font: 500 22px "AW Plex Mono", "AW Sans", sans-serif; stroke: none; }
    #${id} .lab { font: 500 15px "AW Plex Mono", "AW Sans", sans-serif; fill: ${color}; stroke: none; letter-spacing: 1px; opacity: 0.85; }
    #${id} .big { font: 500 26px "AW Plex Mono", "AW Sans", sans-serif; fill: ${color}; stroke: none; letter-spacing: 4px; opacity: 0.7; }`;
  const html = `    <svg id="${id}" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet">
      <circle cx="500" cy="500" r="485" class="thin" />
      <g id="${id}-met"><path id="${id}-metp" d="${spiralPath(0, cx, my, 40, R, 5)}" />${spiralCells(cx, my, 40, R, 5, 235)}<circle cx="${cx}" cy="${my}" r="40" /></g>
      <text x="${cx}" y="${my - R - 26}" text-anchor="middle" class="big">METONIC · 235</text>
      <g id="${id}-sar"><path id="${id}-sarp" d="${spiralPath(0, cx, sy, 40, R, 4)}" />${spiralCells(cx, sy, 40, R, 4, 223)}<circle cx="${cx}" cy="${sy}" r="40" />${glyphs}${olymp}</g>
      <text x="${cx + R + 40}" y="${sy + 8}" text-anchor="start" class="big" style="font-size:20px;letter-spacing:3px">SAROS · 223</text>
    </svg>\n`;
  const js = "";
  return { css, html, js };
}

/** The calendar ring: `holes` small holes evenly spaced (a lunar year of 354/355, or 365). */
export function calendarRing(id, { x = 0, y = 0, w = 900, h = 900, z = 20, holes = 365, color = "#7d8794", holeR = 4, op = 1, keep = 0.42 } = {}) {
  const c = 500, R = 430;
  let dots = "";
  for (let i = 0; i < holes; i++) {
    const a = (i / holes) * 360;
    const kept = a < 360 * keep;
    const [px, py] = xy(c, c, R, a);
    dots += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${holeR}" class="h ${kept ? "k" : ""}" />`;
  }
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; z-index: ${z}; opacity: ${op}; }
    #${id} circle.ring { fill: none; stroke: ${color}; stroke-width: 2; opacity: 0.5; }
    #${id} .h { fill: ${color}; stroke: none; opacity: 0.45; }
    #${id} .h.k { opacity: 1; }`;
  const html = `    <svg id="${id}" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet"><circle cx="${c}" cy="${c}" r="${R + 22}" class="ring" /><circle cx="${c}" cy="${c}" r="${R - 22}" class="ring" /><g id="${id}-holes">${dots}</g></svg>\n`;
  const js = `      tl.set("#${id}-holes", { svgOrigin: "${c} ${c}" }, 0);\n`;
  return { css, html, js };
}

/** A star field with a few joined figures, deterministic from a seed. */
export function starField(id, { x = 0, y = 0, w = 1920, h = 1080, z = 3, seed = 11, n = 160, color = "#cfd6e2", op = 0.8, figs = true } = {}) {
  let a = seed >>> 0;
  const rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let dots = "";
  const pts = [];
  for (let i = 0; i < n; i++) { const px = (rnd() * 1000).toFixed(1), py = (rnd() * 1000).toFixed(1), rr = (0.6 + rnd() * 1.8).toFixed(2); pts.push([+px, +py]); dots += `<circle cx="${px}" cy="${py}" r="${rr}" />`; }
  // Orion-like figure and the Great Bear, placed roughly
  const figures = [[[120, 300], [175, 340], [232, 380], [260, 300], [320, 260]], [[640, 180], [700, 150], [770, 170], [830, 210], [900, 230], [930, 290]], [[420, 760], [470, 720], [540, 740], [560, 810], [620, 850]]];
  let lines = "";
  for (const f of (figs ? figures : [])) lines += `<path d="M${f.map((p) => p.join(" ")).join(" L")}" class="fig" />`;
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; z-index: ${z}; opacity: ${op}; }
    #${id} circle { fill: ${color}; stroke: none; }
    #${id} .fig { fill: none; stroke: ${color}; stroke-width: 1.2; opacity: 0.5; }`;
  const html = `    <svg id="${id}" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">${dots}${lines}</svg>\n`;
  return { css, html, js: "" };
}

/** A thin cross-section of the sea: the surface, a depth scale, the seabed. Returns svg with the
 *  groups #<id>-surf, #<id>-bed, #<id>-scale, #<id>-diver (a small helmet figure) for scenes to move. */
export function seaSection(id, { z = 20, color = "#a6afbb", sw = 2 } = {}) {
  let scale = "";
  for (let m = 0; m <= 45; m += 5) {
    const y = 150 + (m / 45) * 590;
    scale += `<line x1="${120}" y1="${y}" x2="${m % 10 === 0 ? 160 : 142}" y2="${y}" /><text x="${172}" y="${y + 7}" class="lab">${m}</text>`;
  }
  const css = `
    #${id} { position: absolute; inset: 0; z-index: ${z}; }
    #${id} svg { position: absolute; inset: 0; width: 1920px; height: 1080px; }
    #${id} line, #${id} path { fill: none; stroke: ${color}; stroke-width: ${sw}; stroke-linecap: round; stroke-linejoin: round; }
    #${id} .lab { font: 500 20px "AW Plex Mono", "AW Sans", sans-serif; fill: ${color}; stroke: none; opacity: 0.8; }
    #${id} .fig { fill: none; stroke: ${color}; stroke-width: 3; }`;
  const html = `    <div id="${id}"><svg viewBox="0 0 1920 1080">
      <g id="${id}-scale">${scale}<text x="120" y="120" class="lab">m</text></g>
      <g id="${id}-surf"><path d="M60,150 C160,138 260,162 360,150 C460,138 560,162 660,150 C760,138 860,162 960,150 C1060,138 1160,162 1260,150 C1360,138 1460,162 1560,150 C1660,138 1760,162 1860,150" /></g>
      <g id="${id}-bed"><path d="M60,740 L140,726 L220,738 L300,716 L380,732 L470,722 L560,738 L660,726 L760,740 L860,728 L960,736 L1060,720 L1160,734 L1260,724 L1360,738 L1460,726 L1560,736 L1660,722 L1760,734 L1860,726" /></g>
    </svg></div>\n`;
  return { css, html, js: "" };
}
export { r };
