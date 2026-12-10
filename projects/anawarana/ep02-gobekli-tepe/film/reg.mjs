// EP02 plates, drawn in code. This film's FORM is the case board: two readings of one site
// (A දේවස්ථානය / B අවසාන පෙළපොත) against the same three questions, a cell written only when the
// chapter that argues it has spoken. Everything else — timeline, weight ladder, enclosure plan,
// animal register, burial strata, region sketch — is drawn with the same four rules: one ground,
// one accent per idea, a hairline grid, and type set in Noto Serif Sinhala for numbers and Noto
// Sans Sinhala for words. Palette is limestone and terracotta (the site is a limestone hill),
// deliberately not EP01's navy and gold.
import { esc } from "./lib.mjs";

export const K = {
  ink: "#100e0b",        // ground
  ink2: "#1a1712",       // raised panel
  bone: "#f2e8d5",       // primary type
  sand: "#cbb894",       // secondary type
  dim: "#8d8271",        // tertiary type
  lime: "#e0c48a",       // limestone accent (numbers, rules)
  terra: "#c1663d",      // reading A
  teal: "#4f8f8b",       // reading B
  rust: "#a8452c",       // warning / verdict
  moss: "#7d9464",       // confirmed fact
};
export const TH = [K.terra, K.teal]; // the two readings

export const REG_CSS = `
    .rg { position: absolute; left: 160px; top: 160px; width: 1600px; box-sizing: border-box; }
    .rg-h { font: 600 24px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; letter-spacing: 0.09em; color: ${K.dim}; }
    .rg-t { font: 600 30px/1.45 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.bone}; }
    .rg-c { font: 500 26px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.sand}; }
    .rg-b { font: 600 34px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.bone}; }
    .rg-n { font: 600 44px/1.3 "AW Oswald", "AW Sans", sans-serif; color: ${K.lime}; letter-spacing: 0.02em; }
    .rg-s { font: 500 22px/1.45 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; }
    .rg-o { position: absolute; opacity: 0; }
    .rg-rule { position: absolute; height: 2px; background: ${K.lime}; opacity: 0; transform-origin: 0% 50%; }
    .rg-grid { position: absolute; opacity: 0; background-image: linear-gradient(rgba(242,232,213,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(242,232,213,0.055) 1px, transparent 1px); background-size: 80px 80px; }`;

/* ── our form: the case board ────────────────────────────────────────────────────────────────
   Two reading columns, three question rows. A cell is written only when its chapter has spoken:
   N08 fills column A, N09 fills column B, N16 writes the verdict row (the film's last word). */
export const QROWS = [
  { q: "ගොවිතැනට පෙරද?", a: "ඔව් — සාක්ෂි එකඟයි", b: "ඔව් — සාක්ෂි එකඟයි" },
  { q: "ගමක්ද දේවස්ථානයක්ද?", a: "ශුද්ධ දේවස්ථානයක්", b: "ගමක් සහ දේවස්ථානයක්" },
  { q: "ඇදවැටුණේ ඇයි?", a: "මිනිසුන් විසින් වළලා", b: "ස්වභාවික ඇදවැටීමක්" },
];
const QY = 96, RH = 132;   // rows start under the header, each RH tall
const CX = [0, 470, 1050], CW = [470, 580, 550]; // ප්‍රශ්නය · කියුම අ · කියුම බ

/** The board. o: { w, x, y, fillA:[row,…], fillB:[row,…], lit, verdict:bool } */
export function boardHtml(id, o = {}) {
  const { x = 160, y = 150, w = 1600, fillA = [], fillB = [], lit = null, verdict = false } = o;
  const s = w / 1600;
  let html = `<div class="rg" style="left:${x}px;top:${y}px;width:${w}px">`;
  // header
  html += `<div class="rg-row rg-head" id="${id}-hh" style="top:0;height:${QY}px;opacity:0">`;
  html += `<div class="rg-cell rg-h" style="left:${CX[0] * s}px;width:${CW[0] * s}px;top:34px">ප්‍රශ්නය</div>`;
  html += `<div class="rg-cell" style="left:${CX[1] * s}px;width:${CW[1] * s}px;top:30px;opacity:1"><span style="display:inline-block;width:14px;height:14px;background:${K.terra};margin-right:12px"></span><span class="rg-t" style="font-size:27px">කියුම අ</span></div>`;
  html += `<div class="rg-cell" style="left:${CX[2] * s}px;width:${CW[2] * s}px;top:30px;opacity:1"><span style="display:inline-block;width:14px;height:14px;background:${K.teal};margin-right:12px"></span><span class="rg-t" style="font-size:27px">කියුම බ</span></div>`;
  html += `</div>`;
  QROWS.forEach((R, i) => {
    const top = QY + i * RH, on = lit === i;
    html += `<div class="rg-row" id="${id}-r${i}" style="top:${top}px;height:${RH}px;opacity:0;${on ? `border-color:${K.lime};background:rgba(224,196,138,0.09);` : ""}">`;
    html += `<div class="rg-cell rg-b" id="${id}-q${i}" style="left:${CX[0] * s}px;width:${CW[0] * s}px;top:${(RH - 48) / 2}px;opacity:0">${esc(R.q)}</div>`;
    html += `<div class="rg-cell rg-c" id="${id}-a${i}" style="left:${CX[1] * s}px;width:${CW[1] * s}px;top:${(RH - 40) / 2}px;opacity:${fillA.includes(i) ? 1 : 0.16};${fillA.includes(i) ? "" : `color:${K.dim}55;`}">${esc(R.a)}</div>`;
    html += `<div class="rg-cell rg-c" id="${id}-b${i}" style="left:${CX[2] * s}px;width:${CW[2] * s}px;top:${(RH - 40) / 2}px;opacity:${fillB.includes(i) ? 1 : 0.16};${fillB.includes(i) ? "" : `color:${K.dim}55;`}">${esc(R.b)}</div>`;
    html += `</div>`;
  });
  if (verdict) {
    html += `<div class="rg-row" id="${id}-v" style="top:${QY + 3 * RH + 26}px;height:84px;opacity:0;border-color:${K.rust};background:rgba(168,69,44,0.14)">`;
    html += `<div class="rg-cell rg-t" style="left:${CX[0] * s}px;width:1600px;top:22px;opacity:1;color:${K.bone}">තීන්දුව — කිසිම කියුමක් ජය ගන්නේ නැහැ. සාක්ෂි මේසය විවෘතයි.</div></div>`;
  }
  html += `</div>`;
  return html;
}

export const SHEET_CSS = `
    .rg-row { position: absolute; left: 0; width: 100%; box-sizing: border-box; border: 2px solid rgba(242,232,213,0.14); background: rgba(16,14,11,0.7); }
    .rg-head { background: rgba(242,232,213,0.06); border-color: rgba(242,232,213,0.26); }
    .rg-cell { position: absolute; box-sizing: border-box; padding: 6px 16px; overflow: hidden; border-left: 2px solid rgba(242,232,213,0.12); }
    .rg-a { position: absolute; background: rgba(224,196,138,0.13); border-left: 7px solid ${K.lime}; opacity: 0; }
    .rg-chip { position: absolute; box-sizing: border-box; padding: 3px 14px; font: 600 23px/1.5 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.ink}; background: ${K.lime}; white-space: nowrap; opacity: 0; }`;

/** The board's animation. cells: [[row, col, sentence]] col 1 = A, 2 = B */
export function boardJs(id, o = {}, t0 = 0.35, T = (i) => 1 + 1.6 * i) {
  const { lit = null, cells = [], verdict = false } = o;
  const r0 = (x) => Math.round(x * 1000) / 1000;
  let js = "";
  js += `      tl.fromTo("#${id}-hh", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${t0});\n`;
  QROWS.forEach((R, i) => {
    const tt = r0(t0 + 0.2 + i * 0.16);
    js += `      tl.fromTo("#${id}-r${i}", { opacity: 0, x: -22 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${tt});\n`;
    js += `      tl.fromTo("#${id}-q${i}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${r0(tt + 0.12)});\n`;
  });
  for (const [row, col, s] of cells) {
    const at = typeof s === "number" ? r0(T(s)) : r0(t0 + 0.6 + row * 0.2);
    const c = col === 1 ? "a" : "b";
    js += `      tl.fromTo("#${id}-${c}${row}", { opacity: 0.16, x: 8 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, ${at});\n`;
  }
  if (verdict) {
    const at = r0(t0 + 1.1);
    js += `      tl.fromTo("#${id}-v", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, ${at});\n`;
  }
  return js;
}

/* ── timeline: 9600 BCE → today, with Stonehenge and the pyramids as markers ─────────────────── */
export function timeline(id, items, o = {}) {
  const X = 160, W = 1600, Y = o.y ?? 470;
  let html = `<div id="${id}-rail" class="rg-o" style="left:${X}px;top:${Y}px;width:${W}px;height:2px;background:rgba(242,232,213,0.22)"></div>`;
  let css = "";
  let js = `      tl.fromTo("#${id}-rail", { opacity: 0, scaleX: 0, transformOrigin: "0% 50%" }, { opacity: 1, scaleX: 1, duration: 1.0, ease: "power3.out" }, 0.3);\n`;
  items.forEach((it, i) => {
    const x = r0(X + it.f * W), up = i % 2 === 0;
    css += `    #${id}-t${i} { position: absolute; left:${x - 6}px; top:${Y - 6}px; width: 12px; height: 12px; background: ${it.col || K.lime}; opacity: 0; }`;
    css += `    #${id}-l${i} { position: absolute; left:${x - 150}px; top:${up ? Y - 108 : Y + 26}px; width: 300px; text-align: center; font: 600 27px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.bone}; opacity: 0; }`;
    css += `    #${id}-s${i} { position: absolute; left:${x - 150}px; top:${up ? Y - 66 : Y + 66}px; width: 300px; text-align: center; font: 500 21px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; opacity: 0; }`;
    html += `<div id="${id}-t${i}" class="rg-o"></div><div id="${id}-l${i}" class="rg-o">${esc(it.label)}</div><div id="${id}-s${i}" class="rg-o">${esc(it.sub || "")}</div>`;
    js += `      tl.fromTo("#${id}-t${i}", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.24, ease: "back.out(2.6)" }, ${r0(0.7 + i * 0.3)});\n`;
    js += `      tl.fromTo("#${id}-l${i}", { opacity: 0, y: ${up ? 8 : -8} }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, ${r0(0.82 + i * 0.3)});\n`;
    if (it.sub) js += `      tl.fromTo("#${id}-s${i}", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r0(0.94 + i * 0.3)});\n`;
  });
  return { css, html, js };
}

/* ── ladder: weights as vertical bars, one per value ─────────────────────────────────────────── */
export function ladder(id, bars, o = {}) {
  const X = 200, W = 1360, BASE = 760, MAXH = 380;
  const max = Math.max(...bars.map((b) => b.v));
  let css = "", html = `<div id="${id}-base" class="rg-o" style="left:${X}px;top:${BASE}px;width:${W}px;height:2px;background:rgba(242,232,213,0.22)"></div>`, js = "";
  js += `      tl.fromTo("#${id}-base", { opacity: 0, scaleX: 0, transformOrigin: "0% 50%" }, { opacity: 1, scaleX: 1, duration: 0.7, ease: "power3.out" }, 0.35);\n`;
  bars.forEach((b, i) => {
    const bw = Math.min(180, (W / bars.length) * 0.42), gap = W / bars.length;
    const x = r0(X + gap * i + (gap - bw) / 2), h = r0((b.v / max) * MAXH);
    css += `    #${id}-b${i} { position: absolute; left:${x}px; top:${BASE - h}px; width:${bw}px; height:${h}px; background:${b.col || K.lime}; opacity: 0; transform-origin: 50% 100%; }`;
    css += `    #${id}-n${i} { position: absolute; left:${x - 40}px; top:${BASE - h - 74}px; width:${bw + 80}px; text-align: center; font: 600 44px/1.2 "AW Oswald", "AW Sans", sans-serif; color: ${K.lime}; opacity: 0; }`;
    css += `    #${id}-c${i} { position: absolute; left:${x - 60}px; top:${BASE + 18}px; width:${bw + 120}px; text-align: center; font: 500 24px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.sand}; opacity: 0; }`;
    html += `<div id="${id}-b${i}" class="rg-o"></div><div id="${id}-n${i}" class="rg-o">${esc(b.n)}</div><div id="${id}-c${i}" class="rg-o">${esc(b.c)}</div>`;
    js += `      tl.fromTo("#${id}-b${i}", { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.5, ease: "power3.out" }, ${r0(0.6 + i * 0.28)});\n`;
    js += `      tl.fromTo("#${id}-n${i}", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, ${r0(0.78 + i * 0.28)});\n`;
    js += `      tl.fromTo("#${id}-c${i}", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r0(0.9 + i * 0.28)});\n`;
  });
  return { css, html, js };
}

/* ── plan: an enclosure from above — ring of pillars, two taller at the centre ────────────────── */
export function plan(id, o = {}) {
  const cx = o.cx ?? 960, cy = o.cy ?? 520, R = o.r ?? 250, N = o.n ?? 12;
  let css = "", html = "", js = "";
  css += `    #${id}-ring { position: absolute; left:${cx - R - 34}px; top:${cy - R - 34}px; width:${2 * (R + 34)}px; height:${2 * (R + 34)}px; border: 3px solid rgba(224,196,138,0.45); border-radius: 50%; opacity: 0; }`;
  html += `<div id="${id}-ring" class="rg-o"></div>`;
  js += `      tl.fromTo("#${id}-ring", { opacity: 0, scale: 0.86, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, 0.4);\n`;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    const x = r0(cx + Math.cos(a) * R), y = r0(cy + Math.sin(a) * R);
    css += `    #${id}-p${i} { position: absolute; left:${x - 15}px; top:${y - 15}px; width: 30px; height: 30px; background: ${K.lime}; opacity: 0; }`;
    html += `<div id="${id}-p${i}" class="rg-o"></div>`;
    js += `      tl.fromTo("#${id}-p${i}", { opacity: 0, scale: 0.3 }, { opacity: 0.85, scale: 1, duration: 0.2 }, ${r0(0.75 + i * 0.07)});\n`;
  }
  for (const [k, dx] of [[0, -56], [1, 56]]) {
    css += `    #${id}-c${k} { position: absolute; left:${cx + dx - 22}px; top:${cy - 30}px; width: 44px; height: 60px; background: ${K.terra}; opacity: 0; }`;
    html += `<div id="${id}-c${k}" class="rg-o"></div>`;
    js += `      tl.fromTo("#${id}-c${k}", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(2)" }, ${r0(1.5 + k * 0.2)});\n`;
  }
  return { css, html, js };
}

/* ── register: a named list in two columns, one entry arriving per sentence ───────────────────── */
export function register(id, head, entries, o = {}) {
  const X = o.x ?? 160, Y = o.y ?? 250, W = o.w ?? 1600;
  let css = `    #${id}-h { position: absolute; left:${X}px; top:${Y}px; width:${W}px; font: 600 26px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; letter-spacing: 0.08em; color: ${K.dim}; opacity: 0; }`;
  let html = `<div id="${id}-h" class="rg-o">${esc(head)}</div>`;
  let js = `      tl.fromTo("#${id}-h", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.3);\n`;
  const half = Math.ceil(entries.length / 2);
  entries.forEach((e, i) => {
    const col = i < half ? 0 : 1, row = i % half;
    const x = X + col * (W / 2), y = Y + 70 + row * 96;
    css += `    #${id}-e${i} { position: absolute; left:${x}px; top:${y}px; width:${W / 2 - 40}px; opacity: 0; border-left: 4px solid ${e.col || K.lime}; padding-left: 20px; }`;
    html += `<div id="${id}-e${i}" class="rg-o"><div style="font:600 34px/1.35 'AW Sans','Noto Sans Sinhala',sans-serif;color:${K.bone}">${esc(e.t)}</div><div style="font:500 22px/1.4 'AW Sans','Noto Sans Sinhala',sans-serif;color:${K.dim}">${esc(e.s || "")}</div></div>`;
    js += `      tl.fromTo("#${id}-e${i}", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.32, ease: "power2.out" }, ${r0(0.5 + i * 0.26)});\n`;
  });
  return { css, html, js };
}

/* ── strata: the fill, drawn as three layers with a note each ─────────────────────────────────── */
export function strata(id, layers, o = {}) {
  const X = o.x ?? 300, W = o.w ?? 1320, TOP = o.y ?? 240, H = 90, GAP = 14;
  let css = "", html = "", js = "";
  layers.forEach((L, i) => {
    const y = TOP + i * (H + GAP);
    css += `    #${id}-l${i} { position: absolute; left:${X}px; top:${y}px; width:${W}px; height:${H}px; background:${L.col}; opacity: 0; }`;
    css += `    #${id}-t${i} { position: absolute; left:${X + 34}px; top:${y + 14}px; width:${W - 68}px; font: 600 30px/1.35 "AW Sans","Noto Sans Sinhala",sans-serif; color:${K.ink}; opacity: 0; }`;
    html += `<div id="${id}-l${i}" class="rg-o"></div><div id="${id}-t${i}" class="rg-o">${esc(L.t)}</div>`;
    js += `      tl.fromTo("#${id}-l${i}", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, ${r0(0.45 + i * 0.3)});\n`;
    js += `      tl.fromTo("#${id}-t${i}", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r0(0.6 + i * 0.3)});\n`;
  });
  return { css, html, js };
}

/* ── region sketch: a schematic of the Taş Tepeler cluster (labelled schematic, not a map) ────── */
export function region(id, sites, o = {}) {
  const X = o.x ?? 160, Y = o.y ?? 210, W = o.w ?? 1600, H = o.h ?? 620;
  let css = `    #${id}-box { position: absolute; left:${X}px; top:${Y}px; width:${W}px; height:${H}px; border: 1.5px solid rgba(242,232,213,0.16); opacity: 0; }`;
  let html = `<div id="${id}-box" class="rg-o"></div>`;
  let js = `      tl.fromTo("#${id}-box", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.3);\n`;
  sites.forEach((s, i) => {
    const x = X + s.x * W, y = Y + s.y * H;
    const main = s.main;
    css += `    #${id}-d${i} { position: absolute; left:${x - (main ? 14 : 9)}px; top:${y - (main ? 14 : 9)}px; width:${main ? 28 : 18}px; height:${main ? 28 : 18}px; border-radius: 50%; background:${main ? K.lime : "rgba(224,196,138,0.55)"}; opacity: 0; }`;
    css += `    #${id}-n${i} { position: absolute; left:${x + 26}px; top:${y - 22}px; font: ${main ? 600 : 500} ${main ? 30 : 24}px/1.35 "AW Sans","Noto Sans Sinhala",sans-serif; color:${main ? K.bone : K.sand}; white-space: nowrap; opacity: 0; }`;
    html += `<div id="${id}-d${i}" class="rg-o"></div><div id="${id}-n${i}" class="rg-o">${esc(s.n)}</div>`;
    js += `      tl.fromTo("#${id}-d${i}", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.26, ease: "back.out(2.4)" }, ${r0(0.6 + i * 0.22)});\n`;
    js += `      tl.fromTo("#${id}-n${i}", { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.28 }, ${r0(0.72 + i * 0.22)});\n`;
  });
  return { css, html, js };
}

/* ── number plate: one big figure with a caption, used for the film's key numbers ─────────────── */
export function stat(id, num, cap, sub, o = {}) {
  const x = o.x ?? 160, y = o.y ?? 380, w = o.w ?? 1600;
  const size = o.size ?? 190;
  const css = `
    #${id}-n { position: absolute; left:${x}px; top:${y}px; width:${w}px; font: 600 ${size}px/1.05 "AW Oswald","AW Sans",sans-serif; color: ${K.lime}; opacity: 0; letter-spacing: -0.01em; }
    #${id}-c { position: absolute; left:${x + 6}px; top:${y + size + 22}px; width:${w}px; font: 600 38px/1.4 "AW Sans","Noto Sans Sinhala",sans-serif; color: ${K.bone}; opacity: 0; }
    #${id}-s { position: absolute; left:${x + 6}px; top:${y + size + 82}px; width:${w}px; font: 500 25px/1.45 "AW Sans","Noto Sans Sinhala",sans-serif; color: ${K.dim}; opacity: 0; }`;
  const html = `<div id="${id}-n" class="rg-o">${esc(num)}</div><div id="${id}-c" class="rg-o">${esc(cap)}</div>${sub ? `<div id="${id}-s" class="rg-o">${esc(sub)}</div>` : ""}`;
  const js = `      tl.fromTo("#${id}-n", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.35);
      tl.fromTo("#${id}-c", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.62);
      ${sub ? `tl.fromTo("#${id}-s", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.84);` : ""}`;
  return { css, html, js };
}

/* ── caption-style note: a line of text that arrives and leaves (for verdicts and asides) ─────── */
export function note(id, text, o = {}) {
  const x = o.x ?? 160, y = o.y ?? 700, w = o.w ?? 1600, size = o.size ?? 44, col = o.col ?? K.bone;
  const css = `    #${id} { position: absolute; left:${x}px; top:${y}px; width:${w}px; font: 600 ${size}px/1.4 "AW Sans","Noto Sans Sinhala",sans-serif; color: ${col}; opacity: 0; text-shadow: 0 4px 26px rgba(0,0,0,0.8); }`;
  const html = `<div id="${id}" class="rg-o">${esc(text)}</div>`;
  const js = `      tl.fromTo("#${id}", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.3);`;
  return { css, html, js };
}
const r0 = (x) => Math.round(x * 1000) / 1000;
