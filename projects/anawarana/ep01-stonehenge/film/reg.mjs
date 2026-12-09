// EP01 plates, drawn in code (adapted from the Nilavan system: film/reg.mjs of nk-ep30/31/35).
// This film's FORM is the evidence table: three theories as rows, evidence in the middle column, the verdict
// written only when the chapter has told it (N04 ice → rejected, N05 sea → not proven, N06 land → best but open).
// Every plate sits between the bars (1640×668), every wording is checked against the narration line it stands on;
// anything a plate says that the narrator does not say is in FACT_SHEET.md with its source.
//   ledger (chapter card form) · line (timeline) · route (Britain from real coastlines, land50.json) ·
//   cards · quote · list · bars — plus the shared sheet CSS, the K palette and the map math.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { esc } from "./lib.mjs";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export const K = { navy: "#0d1524", gold: "#d9a441", cream: "#f6efdc", sand: "#d9c9a8", deep: "#090f19",
  ice: "#8fc5e0", sea: "#4f93b8", land: "#d9a441", dim: "#93a4b8", red: "#c98a8a", green: "#7fbf7f", plum: "#a98fd9" };
// three theories: one colour each, used on the table's rows, the tags and the charts
export const TH = [K.ice, K.sea, K.land];

export const REG_CSS = `
    .rg { position: absolute; left: 160px; top: 160px; width: 1600px; box-sizing: border-box; }
    .rg-h { font: 600 25px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; letter-spacing: 0.08em; color: ${K.dim}; }
    .rg-t { font: 600 30px/1.45 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; }
    .rg-c { font: 500 27px/1.45 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.sand}; }
    .rg-b { font: 600 34px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; }
    .rg-n { font: 600 30px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.gold}; }
    .rg-o { position: absolute; opacity: 0; }`;

export const SHEET_CSS = `
    .rg-row { position: absolute; left: 0; width: 100%; box-sizing: border-box; border: 2px solid rgba(246,239,220,0.16); background: rgba(9,15,25,0.72); }
    .rg-head { background: rgba(246,239,220,0.07); border-color: rgba(246,239,220,0.3); }
    .rg-cell { position: absolute; box-sizing: border-box; padding: 8px 16px; overflow: hidden; border-left: 2px solid rgba(246,239,220,0.16); }
    .rg-a { position: absolute; background: rgba(217,164,65,0.14); border-left: 8px solid ${K.gold}; opacity: 0; }
    .rg-chip { position: absolute; box-sizing: border-box; border-radius: 4px; padding: 2px 12px; font: 600 24px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: #0d1524; white-space: nowrap; }`;

/* ── our form: the evidence table ───────────────────────────────────────────────────────────────
   ROWS = the three theories. Header: මතය · සාක්ෂිය · තීරණය.
   cells  [row, col, sentence] col 1 = evidence (N03–N06 write it), col 2 = verdict (N09 writes it);
   lit    the chapter's own row; done = rows whose evidence is told; pulse [row, col, t] = a cell flash. */
export const ROWS = [
  { name: "අයිස් මතය", col: K.ice, ev: "හිම විසින් ගෙනාවා", ver: "ප්‍රතික්ෂේපයි" },
  { name: "මුහුදු මතය", col: K.sea, ev: "ගංගා · මුහුදු මාර්ගය", ver: "ඔප්පු වී නැහැ" },
  { name: "භූමි මතය", col: K.land, ev: "ස්ලෙඩ් · රෝලර් · ලණු", ver: "හොඳම සාක්ෂි — විවෘතයි" },
];
const COLX = [0, 470, 1150], COLW = [470, 680, 450]; // මතය · සාක්ෂිය · තීරණය

/** The table itself. opts: { x, y, w, rh, lit, done, cells:[[r,c,sent]], pulse:[[r,c,t]], hideHead } */
export function tableHtml(id, o = {}) {
  const { x = 160, y = 160, w = 1600, rh = 88, lit = null, done = [], cells = [], hideHead = false } = o;
  const hh = hideHead ? 0 : 64;
  let html = `<div class="rg" style="left:${x}px;top:${y}px;width:${w}px">`;
  if (!hideHead) {
    html += `<div class="rg-row rg-head" id="${id}-hh" style="top:0;height:${hh}px;opacity:0">`;
    for (let c = 0; c < 3; c++) html += `<div class="rg-cell rg-h" style="left:${COLX[c] * w / 1600}px;width:${COLW[c] * w / 1600}px;top:16px">${["මතය", "සාක්ෂිය", "තීරණය"][c]}</div>`;
    html += `</div>`;
  }
  ROWS.forEach((R, i) => {
    const top = hh + i * rh, on = lit === i, fin = done.includes(i);
    html += `<div class="rg-row" id="${id}-r${i}" style="top:${top}px;height:${rh}px;opacity:0;${on ? `border-color:${R.col};background:${R.col}1f;` : ""}">`;
    html += `<div class="rg-cell" id="${id}-c${i}0" style="left:${COLX[0] * w / 1600}px;width:${COLW[0] * w / 1600}px;top:${(rh - 44) / 2}px;opacity:0"><span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:${R.col};margin-right:12px"></span><span class="rg-t">${esc(R.name)}</span></div>`;
    html += `<div class="rg-cell rg-c" id="${id}-c${i}1" style="left:${COLX[1] * w / 1600}px;width:${COLW[1] * w / 1600}px;top:${(rh - 40) / 2}px;opacity:0">${esc(R.ev)}</div>`;
    html += `<div class="rg-cell rg-n" id="${id}-c${i}2" style="left:${COLX[2] * w / 1600}px;width:${COLW[2] * w / 1600}px;top:${(rh - 40) / 2}px;opacity:${fin ? 1 : 0};${fin ? "" : `color:${K.dim}40;`}">${esc(R.ver)}</div>`;
    html += `</div>`;
    for (const [c, cs] of cells.filter((z) => z[0] === i)) html += `<div class="rg-a" id="${id}-a${i}${c}" style="left:${COLX[c] * w / 1600}px;top:${top + 3}px;width:${COLW[c] * w / 1600 - 6}px;height:${rh - 6}px"></div>`;
  });
  html += `</div>`;
  return html;
}

/** The table's animation: rows arrive, cells are written at their sentence. */
export function tableJs(id, o = {}, t0 = 0.4, opt = {}) {
  const { lit = null, done = [], cells = [], pulse = [] } = o;
  const tf = opt.fixed ? (i, d = 0) => r0(i + (d || 0)) : (i, d = 0) => r0(T(i) + (d || 0));
  let js = "";
  if (!o.hideHead) js += `      tl.fromTo("#${id}-hh", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${t0});\n`;
  ROWS.forEach((R, i) => {
    const tt = r0(t0 + 0.25 + i * 0.18);
    js += `      tl.fromTo("#${id}-r${i}", { opacity: 0, x: -26 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${tt});\n`;
    js += `      tl.fromTo("#${id}-c${i}0", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${r0(tt + 0.15)});\n`;
    const evDone = done.includes(i) || cells.some((z) => z[0] === i && z[1] === 1);
    const verDone = done.includes(i) && lit === null ? true : false;
    if (evDone && !cells.some((z) => z[0] === i && z[1] === 1)) js += `      tl.fromTo("#${id}-c${i}1", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${r0(tt + 0.3)});\n`;
    else if (!cells.some((z) => z[0] === i && z[1] === 1)) js += `      tl.set("#${id}-c${i}1", { opacity: 0.25 }, ${r0(tt + 0.3)});\n`;
    if (lit === i) js += `      tl.fromTo("#${id}-c${i}0", { }, { duration: 0.01 }, ${r0(tt + 0.3)});\n`;
    for (const [c, cs, delay] of cells.filter((z) => z[0] === i)) {
      const at = cs === "now" ? null : tf(cs, delay);
      js += `      tl.fromTo("#${id}-a${i}${c}", { opacity: 0, scaleX: 0, transformOrigin: "0% 50%" }, { opacity: 1, scaleX: 1, duration: 0.3, ease: "power2.out" }, ${at ?? r0(tt + 0.5)});\n`;
      js += `      tl.fromTo("#${id}-c${i}${c}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${r0((at ?? tt + 0.5) + 0.1)});\n`;
    }
    if (lit === i) js += `      tl.fromTo("#${id}-c${i}0", { x: 0 }, { x: 8, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }, ${r0(tt + 0.55)});\n`;
  });
  for (const [c, cs, t] of pulse) {
    const at = tf(cs, 0);
    js += `      tl.fromTo("#${id}-a${c[0]}${c[1]}", { opacity: 0.35 }, { opacity: 1, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 }, ${r0(at)});\n`;
  }
  if (opt.col != null) js += `      tl.fromTo("#${id}-r0", { }, { duration: 0.01 }, 0);\n`; // framed column arrives via a frame div in the caller
  return js;
}
const r0 = (x) => Math.round(x * 1000) / 1000;
/** sentence time → film time: sentences spaced 1.6 s apart, lines 14 s apart (platestill's clock); real timing passes T() */
let T = (i, k = 0) => 1 + 14 * k + 1.6 * i;
export const setT = (fn) => { T = fn; };
const tAt = (i, d = 0) => r0(T(i) + (d || 0));

/* ── line: the timeline ────────────────────────────────────────────────────────────────────────
   items [[text, sentence, sub?, colour?, hide?]] on a 0–100 rail; ticks at `at` fractions. */
export function line(id, head, sub, items, o = {}) {
  const y = o.y ?? 300, W = 1360, X = 160;
  let css = `
    #${id}-rail { position: absolute; left:${X}px; top:${y}px; width:${W}px; height:4px; background: rgba(246,239,220,0.25); transform-origin: 0% 50%; }
    #${id}-head { position: absolute; left:${X}px; top:${y - 92}px; width:${W}px; font: 600 30px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; }
    #${id}-sub { position: absolute; left:${X}px; top:${y - 52}px; width:${W}px; font: 500 24px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }
    .${id}-m { position: absolute; top:${y - 6}px; width: 16px; height: 16px; border-radius: 50%; background: ${K.gold}; opacity: 0; }
    .${id}-l { position: absolute; top:${y + 26}px; width: 230px; font: 600 26px/1.35 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; }
    .${id}-s { position: absolute; top:${y + 62}px; width: 230px; font: 500 21px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }`;
  let html = `<div id="${id}-rail" class="rg-o"></div><div id="${id}-head" class="rg-o">${esc(head)}</div><div id="${id}-sub" class="rg-o">${esc(sub)}</div>`;
  let js = `      tl.fromTo("#${id}-rail", { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.8, ease: "power3.out" }, 0.35);\n`;
  js += `      tl.fromTo("#${id}-head", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.35);\n`;
  js += `      tl.fromTo("#${id}-sub", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 0.6);\n`;
  items.forEach(([txt, s, s2, col0, hide], i) => {
    const f = i / (items.length - 1 || 1), mx = r0(X + f * W - 8);
    const lx = r0(Math.max(X - 30, Math.min(X + f * W - 40, X + W - 230)));
    const c = K[col0] || col0 || K.gold;
    html += `<div class="${id}-m rg-o" id="${id}-m${i}" style="left:${mx}px;background:${c}"></div>`;
    html += `<div class="${id}-l rg-o" id="${id}-l${i}" style="left:${lx}px${i === items.length - 1 ? ";text-align:right" : ""}">${esc(txt)}</div>`;
    if (s2) html += `<div class="${id}-s rg-o" id="${id}-s${i}" style="left:${lx}px${i === items.length - 1 ? ";text-align:right" : ""}">${esc(s2)}</div>`;
    if (!hide) {
      js += `      tl.fromTo("#${id}-m${i}", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, ${tAt(s)});\n`;
      js += `      tl.fromTo("#${id}-l${i}", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, ${tAt(s) + 0.1});\n`;
      if (s2) js += `      tl.fromTo("#${id}-s${i}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${tAt(s) + 0.25});\n`;
    } else {
      js += `      tl.set("#${id}-m${i}", { opacity: 0.4 }, ${tAt(s)});\n`;
      js += `      tl.set("#${id}-l${i}", { opacity: 0.45 }, ${tAt(s)});\n`;
      if (s2) js += `      tl.set("#${id}-s${i}", { opacity: 0.45 }, ${tAt(s)});\n`;
    }
  });
  return { css, html, js };
}

/* ── route: Britain from real coastlines (Natural Earth 1:50m, film/land50.json) ───────────────
   A shared plate for all three journeys: the sarsens' 25 km, the bluestones' 225 km, the altar stone's 700 km. */
const bbox = [-11.5, 48.5, 3.5, 59.5];
function clipLand() {
  const polys = JSON.parse(readFileSync(join(ROOT, "film", "land50.json"), "utf8"));
  const [x0, y0, x1, y1] = [bbox[0] - 1, bbox[1] - 1, bbox[2] + 3, bbox[3] + 1]; // x1 pushed past the frame: the clip edge never shows
  const inside = (p, edge) => edge === 0 ? p[0] >= x0 : edge === 1 ? p[0] <= x1 : edge === 2 ? p[1] >= y0 : p[1] <= y1;
  const isect = (a, b, edge) => {
    const [ax, ay] = a, [bx, by] = b;
    if (edge < 2) { const x = edge === 0 ? x0 : x1; const t = (x - ax) / (bx - ax); return [x, ay + t * (by - ay)]; }
    const y = edge === 2 ? y0 : y1; const t = (y - ay) / (by - ay); return [ax + t * (bx - ax), y];
  };
  const out = [];
  for (const poly of polys) {
    // Sutherland–Hodgman against the window: only whole runs inside the frame survive
    let pts = poly;
    for (let edge = 0; edge < 4; edge++) {
      const src = pts; pts = [];
      for (let i = 0; i < src.length; i++) {
        const cur = src[i], prev = src[(i + src.length - 1) % src.length];
        const ci = inside(cur, edge), pi = inside(prev, edge);
        if (ci) { if (!pi) pts.push(isect(prev, cur, edge)); pts.push(cur); }
        else if (pi) pts.push(isect(prev, cur, edge));
      }
      if (pts.length < 3) break;
    }
    if (pts.length > 3) out.push(pts);
  }
  return out;
}
const PX = (lo, la) => {
  const kx = 96, ky = 58; // equirectangular fitted to Britain: 15° lon × 11° lat inside the plate
  return [240 + (lo - bbox[0]) * kx, 104 + (bbox[3] - la) * ky];
};
const gcs = (a, b, n = 40) => { // great-circle samples → local pixels
  const [lo1, la1] = a, [lo2, la2] = b, r = Math.PI / 180;
  const d = 2 * Math.asin(Math.sqrt(Math.sin((la2 - la1) * r / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin((lo2 - lo1) * r / 2) ** 2));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(la1 * r) * Math.cos(lo1 * r) + B * Math.cos(la2 * r) * Math.cos(lo2 * r);
    const y = A * Math.cos(la1 * r) * Math.sin(lo1 * r) + B * Math.cos(la2 * r) * Math.sin(lo2 * r);
    const z = A * Math.sin(la1 * r) + B * Math.sin(la2 * r);
    out.push(PX(Math.atan2(y, x) / r, Math.atan2(z, Math.sqrt(x * x + y * y)) / r));
  }
  return out;
};
const path = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");

export const PLACES = { preseli: [-4.71, 51.99], stonehenge: [-1.857, 51.179], westwoods: [-1.75, 51.48], scotland: [-3.2, 57.1], waunmawn: [-5.05, 51.92] };

/** The map plate: head, then each journey [label, from, to, km, colour, sentence, dashed?] drawn when its sentence is told. */
export function route(id, head, sub, journeys, o = {}) {
  const y = o.y ?? 130;
  const land = clipLand();
  let css = `
    #${id}-hd { position: absolute; left:160px; top:${y - 66}px; width:1600px; font: 600 30px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; }
    #${id}-sb { position: absolute; left:160px; top:${y - 30}px; width:1600px; font: 500 23px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }
    #${id}-map { position: absolute; left:0; top:${y}px; width:1920px; height:700px; }
    #${id}-map path.land { fill: rgba(246,239,220,0.10); stroke: rgba(246,239,220,0.35); stroke-width: 1.2; }
    #${id}-map path.j { fill: none; stroke-width: 5; stroke-linecap: round; }
    #${id}-map .pt { fill: ${K.cream}; stroke: ${K.deep}; stroke-width: 2; }
    #${id}-map .pl { font: 600 24px/1.3 "AW Sans", "Noto Sans Sinhala", sans-serif; fill: ${K.cream}; paint-order: stroke; stroke: rgba(9,15,25,0.9); stroke-width: 5px; stroke-linejoin: round; }
    #${id}-map .km { font: 600 30px/1.3 "AW Sans", "Noto Sans Sinhala", sans-serif; paint-order: stroke; stroke: rgba(9,15,25,0.92); stroke-width: 6px; stroke-linejoin: round; opacity: 0; }`;
  let html = `<div id="${id}-hd" class="rg-o">${esc(head)}</div><div id="${id}-sb" class="rg-o">${esc(sub)}</div><div id="${id}-map">`;
  html += `<svg width="1920" height="700" viewBox="0 0 1920 700">`;
  for (const p of land) html += `<path class="land" d="${path(p.map(([lo, la]) => PX(lo, la)))}"/>`;
  for (const [label, a, b, km, col0, s] of journeys) {
    const col = K[col0] || col0 || K.gold;
    const pts = gcs(PLACES[a], PLACES[b]);
    let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    html += `<path class="j" id="${id}-j-${a}-${b}" d="${path(pts)}" stroke="${col}" ${km >= 200 ? 'stroke-dasharray="14 12"' : `style="stroke-dasharray:${Math.ceil(len)}"`}/>`;
    const mid = pts[Math.floor(pts.length * 0.55)];
    html += `<text class="km" id="${id}-km-${a}-${b}" x="${mid[0]}" y="${mid[1] - 30}" fill="${col}" text-anchor="middle">${km} කි.මී.</text>`;
  }
  for (const [nm, key] of [["ප්‍රෙසෙලි", "preseli"], ["ස්ටෝන්හෙන්ජ්", "stonehenge"], ["වෙස්ට් වුඩ්ස්", "westwoods"], ["ස්කොට්ලන්තය", "scotland"]]) {
    const [lo, la] = PLACES[key]; const [px, py] = PX(lo, la);
    html += `<circle class="pt" cx="${px}" cy="${py}" r="9"/><text class="pl" x="${px + 16}" y="${py + 8}">${esc(nm)}</text>`;
  }
  html += `</svg></div>`;
  let js = `      tl.fromTo("#${id}-hd", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.3);\n`;
  js += `      tl.fromTo("#${id}-sb", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.5);\n`;
  for (const [label, a, b, km, col0, s] of journeys) {
    const col = K[col0] || col0 || K.gold;
    const jid = `#${id}-j-${a}-${b}`;
    js += `      tl.fromTo("${jid}", { opacity: 0 }, { opacity: 1, duration: 0.2 }, ${tAt(s)});\n`;
    js += `      tl.fromTo("${jid}", { strokeDashoffset: ${km >= 200 ? 900 : 700} }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, ${tAt(s) + 0.1});\n`;
    js += `      tl.fromTo("#${id}-km-${a}-${b}", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, ${tAt(s) + 0.9});\n`;
  }
  return { css, html, js };
}

/* ── cards: titled cards on a row ───────────────────────────────────────────────────────────────
   items [[head, body, colourKey, sentence, hold?, hide?]] */
export function cards(id, head, sub, items, o = {}) {
  const y = o.y ?? 210, n = items.length, gap = 36, cw = Math.floor((1600 - gap * (n - 1)) / n);
  let css = `
    #${id}-hd { position: absolute; left:160px; top:${y - 78}px; width:1600px; font: 600 30px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; }
    #${id}-sb { position: absolute; left:160px; top:${y - 42}px; width:1600px; font: 500 23px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }
    .${id}-k { position: absolute; top:${y}px; height:330px; box-sizing: border-box; background: rgba(9,15,25,0.82); border: 2px solid rgba(246,239,220,0.2); border-top: 8px solid ${K.gold}; padding: 26px 30px; opacity: 0; }
    .${id}-kh { font: 700 34px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; margin-bottom: 16px; }
    .${id}-kb { font: 500 26px/1.6 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.sand}; }`;
  let html = `<div id="${id}-hd" class="rg-o">${esc(head)}</div><div id="${id}-sb" class="rg-o">${esc(sub)}</div>`;
  items.forEach(([h, b, ck, s, hold, hide], i) => {
    const x = 160 + i * (cw + gap), col = K[ck] || K.gold;
    html += `<div class="${id}-k rg-o" id="${id}-k${i}" style="left:${x}px;width:${cw}px;border-top-color:${col}"><div class="${id}-kh" style="color:${col}">${esc(h)}</div><div class="${id}-kb">${esc(b)}</div></div>`;
  });
  let js = `      tl.fromTo("#${id}-hd", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.3);\n`;
  js += `      tl.fromTo("#${id}-sb", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.5);\n`;
  items.forEach(([, , , s, hold, hide], i) => {
    if (hide) return;
    js += `      tl.fromTo("#${id}-k${i}", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, ${tAt(s)});\n`;
    if (hold) js += `      tl.to("#${id}-k${i}", { opacity: 0, duration: 0.25, ease: "power2.in" }, ${tAt(hold)});\n`;
  });
  return { css, html, js };
}

/* ── quote: a quotation with its source ─────────────────────────────────────────────────────── */
export function quote(id, head, lines, source, o = {}) {
  const y = o.y ?? 250;
  let css = `
    #${id}-hd { position: absolute; left:160px; top:${y - 76}px; width:1600px; font: 600 27px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }
    #${id}-box { position: absolute; left:160px; top:${y}px; width:1600px; box-sizing: border-box; padding: 40px 56px; background: rgba(9,15,25,0.8); border-left: 10px solid ${K.gold}; opacity: 0; }
    #${id}-q { font: 500 38px/1.65 "AW Serif", "Noto Serif Sinhala", serif; color: ${K.cream}; }
    #${id}-src { margin-top: 18px; font: 600 25px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.gold}; opacity: 0; }
    .${id}-ln { opacity: 0; }`;
  let html = `<div id="${id}-hd" class="rg-o">${esc(head)}</div><div id="${id}-box"><div id="${id}-q">“<span class="${id}-ln" id="${id}-l0">${esc(lines[0])}</span>${lines.slice(1).map((l, i) => `<br/><span class="${id}-ln" id="${id}-l${i + 1}">${esc(l)}</span>`).join("")}”</div><div id="${id}-src">${esc(source)}</div></div>`;
  let js = `      tl.fromTo("#${id}-hd", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.3);\n`;
  js += `      tl.fromTo("#${id}-box", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.5);\n`;
  lines.forEach((_, i) => { js += `      tl.fromTo("#${id}-l${i}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${tAt(i)});\n`; });
  js += `      tl.fromTo("#${id}-src", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${tAt(lines.length)});\n`;
  return { css, html, js };
}

/* ── list: numbered lines that arrive one by one ─────────────────────────────────────────────── */
export function listp(id, head, sub, items, source, o = {}) {
  const y = o.y ?? 210;
  let css = `
    #${id}-hd { position: absolute; left:160px; top:${y - 78}px; width:1600px; font: 600 30px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; }
    #${id}-sb { position: absolute; left:160px; top:${y - 42}px; width:1600px; font: 500 23px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }
    .${id}-i { position: absolute; left:160px; width:1600px; box-sizing: border-box; padding: 18px 28px; background: rgba(9,15,25,0.75); border-left: 8px solid ${K.gold}; font: 500 30px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.sand}; opacity: 0; }
    .${id}-i b { color: ${K.gold}; margin-right: 16px; font-weight: 700; }
    #${id}-src { position: absolute; left:160px; width:1600px; font: 500 24px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }`;
  let html = `<div id="${id}-hd" class="rg-o">${esc(head)}</div><div id="${id}-sb" class="rg-o">${esc(sub)}</div>`;
  items.forEach((it, i) => { html += `<div class="${id}-i rg-o" id="${id}-i${i}" style="top:${y + i * 92}px"><b>${i + 1}</b>${esc(it)}</div>`; });
  html += `<div id="${id}-src" class="rg-o" style="top:${y + items.length * 92 + 18}px">${esc(source)}</div>`;
  let js = `      tl.fromTo("#${id}-hd", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.3);\n`;
  js += `      tl.fromTo("#${id}-sb", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.5);\n`;
  items.forEach((_, i) => { js += `      tl.fromTo("#${id}-i${i}", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${tAt(i)});\n`; });
  js += `      tl.fromTo("#${id}-src", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${tAt(items.length)});\n`;
  return { css, html, js };
}

/* ── bars: horizontal comparison bars ──────────────────────────────────────────────────────────
   items [[label, value, max, colourKey, sentence, sub?]] */
export function bars(id, head, sub, items, note, o = {}) {
  const y = o.y ?? 240, X = 460, W = 1140;
  let css = `
    #${id}-hd { position: absolute; left:160px; top:${y - 86}px; width:1600px; font: 600 30px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; }
    #${id}-sb { position: absolute; left:160px; top:${y - 50}px; width:1600px; font: 500 23px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }
    .${id}-t { position: absolute; left:160px; width:280px; text-align: right; font: 600 28px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; }
    .${id}-tr { position: absolute; left:${X}px; width:${W}px; height:56px; background: rgba(246,239,220,0.08); }
    .${id}-b { position: absolute; left:${X}px; height:56px; width:0; background: ${K.gold}; }
    .${id}-v { position: absolute; font: 700 30px/56px "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.cream}; opacity: 0; padding-left: 18px; }
    #${id}-note { position: absolute; left:160px; width:1600px; font: 500 25px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }`;
  let html = `<div id="${id}-hd" class="rg-o">${esc(head)}</div><div id="${id}-sb" class="rg-o">${esc(sub)}</div>`;
  items.forEach((it, i) => {
    const [lab, val, max, ck, s, sub2] = it, col = K[ck] || K.gold, top = y + i * 104;
    html += `<div class="${id}-t rg-o" id="${id}-t${i}" style="top:${top + 6}px">${esc(lab)}</div>`;
    html += `<div class="${id}-tr" style="top:${top}px"></div>`;
    html += `<div class="${id}-b" id="${id}-b${i}" style="top:${top}px;background:${col}"></div>`;
    html += `<div class="${id}-v rg-o" id="${id}-v${i}" style="left:${X}px;top:${top}px">${esc(sub2 || String(val))}</div>`;
  });
  html += `<div id="${id}-note" class="rg-o" style="top:${y + items.length * 104 + 14}px">${esc(note)}</div>`;
  let js = `      tl.fromTo("#${id}-hd", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.3);\n`;
  js += `      tl.fromTo("#${id}-sb", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.5);\n`;
  items.forEach((it, i) => {
    const [, val, max, , s] = it, pct = Math.round((val / max) * 100 * (W / 100) * (100 / W) * 100) / 100;
    const wpx = Math.round((val / max) * W);
    js += `      tl.fromTo("#${id}-t${i}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${tAt(s)});\n`;
    js += `      tl.fromTo("#${id}-b${i}", { width: 0 }, { width: ${wpx}, duration: 0.7, ease: "power3.out" }, ${tAt(s) + 0.1});\n`;
    js += `      tl.fromTo("#${id}-v${i}", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }, ${tAt(s) + 0.5});\n`;
    js += `      tl.set("#${id}-v${i}", { left: ${X + wpx} }, ${tAt(s) + 0.5});\n`;
  });
  if (note) js += `      tl.fromTo("#${id}-note", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${tAt(items.length)});\n`;
  return { css, html, js };
}

/* ── the dispatcher used by fx.mjs / platestill ──────────────────────────────────────────────── */
export function buildReg(fx, o) {
  setT(o.T || ((i, k = 0) => 1 + 14 * k + 1.6 * i));
  const id = o.id, g = fx.reg, kind = g[0];
  const r0_ = o.t0 ?? 0.9, rE = o.tE ?? 60;
  let out;
  if (kind === "ledger" || kind === "table") out = { html: tableHtml(id, { ...g[1], ...fx.tbl }), js: tableJs(id, { ...g[1], ...fx.tbl }), css: "" };
  else if (kind === "line") out = line(id, g[1], g[2], g[3], g[4]);
  else if (kind === "route") out = route(id, g[1], g[2], g[3], g[4]);
  else if (kind === "cards") out = cards(id, g[1], g[2], g[3], g[4]);
  else if (kind === "quote") out = quote(id, g[1], g[2], g[3], g[4]);
  else if (kind === "list") out = listp(id, g[1], g[2], g[3], g[4], g[5]);
  else if (kind === "bars") out = bars(id, g[1], g[2], g[3], g[4], g[5]);
  else throw new Error("reg kind? " + kind);
  const snd = [];
  if (kind === "cards") g[3].forEach(([, , , s]) => snd.push(["click-soft", T(s), 0.12]));
  if (kind === "list") g[3].forEach((_, i) => snd.push(["click-soft", T(i), 0.12]));
  if (kind === "bars") g[3].forEach(([, , , , s]) => snd.push(["whoosh-short", T(s) + 0.1, 0.1]));
  if (kind === "line") g[3].forEach(([, s]) => snd.push(["key-press", T(s), 0.14]));
  return { a0: r0_, a1: rE, html: out.html, js: out.js, css: out.css, snd };
}
