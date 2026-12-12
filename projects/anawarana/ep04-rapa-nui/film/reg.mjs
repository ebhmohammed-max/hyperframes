// AW EP04 — the film's data graphics. One pair of axes is the spine of the whole film: the story is
// drawn on it in red, then replaced point by point by measured numbers in sea-green. Everything here
// is HTML/CSS/SVG animated with GSAP; no chart library, no images with baked-in numbers.
import { P } from "./base.mjs";
import { r } from "./lib.mjs";

/** The one pair of axes every chapter shares: 700–1900 CE against 0–20,000 people. */
export const AXES = {
  x: 300, y: 250, w: 1330, h: 440,
  x0: 700, x1: 1900, y0: 0, y1: 16000,
  xt: [800, 1000, 1200, 1400, 1600, 1800], yt: [0, 4000, 8000, 12000, 16000],
  xlab: "ක්‍රි.ව.", ylab: "මිනිසුන්",
};

/** The story's curve, as told: a slow rise to 15,000 by 1600, then a crash. */
export const STORY = [
  [800, 150], [950, 1200], [1100, 4200], [1250, 8000], [1400, 11500],
  [1550, 14000], [1600, 14800], [1650, 13000], [1680, 9000], [1700, 5200], [1722, 2500],
];

/** The axes. Returns { css, html, js, X, Y } — X()/Y() map data units to pixels inside the plot box. */
export function chart(id, { x = 260, y = 250, w = 1400, h = 470, x0 = 700, x1 = 1900, y0 = 0, y1 = 16000,
  xt = [800, 1000, 1200, 1400, 1600, 1800], yt = [0, 4000, 8000, 12000, 16000], xlab = "", ylab = "", t = 0 } = {}) {
  const X = (v) => ((v - x0) / (x1 - x0)) * w;
  const Y = (v) => h - ((v - y0) / (y1 - y0)) * h;
  const ticks = xt.map((v, i) => `
    <div class="tk" style="left:${X(v).toFixed(1)}px;top:${h}px"></div>
    <div class="tl" style="left:${X(v).toFixed(1)}px;top:${h + 14}px;transform:translateX(-50%)">${String(v)}</div>`).join("") +
    yt.map((v, i) => `
    <div class="tk y" style="left:0;top:${Y(v).toFixed(1)}px"></div>
    <div class="tl y" style="left:-16px;top:${Y(v).toFixed(1)}px;transform:translate(-100%,-50%)">${v === 0 ? "0" : v.toLocaleString("en-US")}</div>`).join("");
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; z-index: 30; }
    #${id} .ax { position: absolute; background: rgba(220,198,156,0.55); transform-origin: 0 50%; }
    #${id} .ax.h { left: 0; right: 0; bottom: 0; height: 2px; }
    #${id} .ax.v { left: 0; top: 0; bottom: 0; width: 2px; transform-origin: 50% 100%; }
    #${id} .tk { position: absolute; width: 1px; height: 10px; background: rgba(220,198,156,0.45); }
    #${id} .tk.y { width: 10px; height: 1px; }
    #${id} .tl { position: absolute; font: 500 24px/1 "AW Plex Mono"; color: rgba(220,198,156,0.7); white-space: nowrap; }
    #${id} .tl.y { color: rgba(220,198,156,0.55); }
    #${id} .xl { position: absolute; right: 0; top: ${h + 44}px; font: 500 24px/1 "AW Sans"; color: rgba(220,198,156,0.6); letter-spacing: 1px; }
    #${id} .yl { position: absolute; left: -8px; top: -44px; font: 500 24px/1 "AW Sans"; color: rgba(220,198,156,0.6); letter-spacing: 1px; }
    #${id} svg { position: absolute; left: 0; top: 0; width: ${w}px; height: ${h}px; overflow: visible; }
    #${id} svg path, #${id} svg line { vector-effect: non-scaling-stroke; }`;
  const html = `    <div id="${id}"><div class="ax h"></div><div class="ax v"></div>${ticks}
      <div class="xl">${xlab}</div><div class="yl">${ylab}</div><svg id="${id}-svg" viewBox="0 0 ${w} ${h}"></svg></div>`;
  const js = `
      tl.fromTo("#${id} .ax.v", { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "power2.out" }, ${r(t)});
      tl.fromTo("#${id} .ax.h", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.out" }, ${r(t + 0.15)});
      tl.fromTo("#${id} .tk, #${id} .tl", { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.04 }, ${r(t + 0.5)});
      tl.fromTo("#${id} .xl, #${id} .yl", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(t + 0.7)});`;
  return { css, html, js, X, Y, w, h, id, x, y };
}

/** A line on the chart, drawn on left→right. `pts` = [[x,y],…] in data units. */
export function curve(C, name, pts, { color = P.sea, w = 5, t = 0, dur = 2.2, dash = 0, op = 1, glow = true } = {}) {
  const d = pts.map((p, i) => `${i ? "L" : "M"}${C.X(p[0]).toFixed(1)},${C.Y(p[1]).toFixed(1)}`).join(" ");
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(C.X(pts[i][0]) - C.X(pts[i - 1][0]), C.Y(pts[i][1]) - C.Y(pts[i - 1][1]));
  const len = Math.max(60, L + 40);
  const css = `
    #${C.id}-${name} { fill: none; stroke: ${color}; stroke-width: ${w}; stroke-linecap: round; stroke-linejoin: round;
      opacity: ${op}; ${dash ? `stroke-dasharray: ${dash};` : ""} ${glow ? `filter: drop-shadow(0 0 10px ${color}55);` : ""}}`;
  const html = `    <svg viewBox="0 0 ${C.w} ${C.h}" preserveAspectRatio="none" style="position:absolute;left:${C.x}px;top:${C.y}px;width:${C.w}px;height:${C.h}px;overflow:visible;z-index:${dash ? 1 : 2}">
      <path id="${C.id}-${name}" d="${d}" /></svg>`;
  const js = `
      tl.set("#${C.id}-${name}", { strokeDasharray: ${dash || len}, strokeDashoffset: ${len} }, 0);
      tl.to("#${C.id}-${name}", { strokeDashoffset: 0, duration: ${dur}, ease: "power1.inOut" }, ${r(t)});`;
  return { css, html, js };
}

/** A dated pin: a dot on the line, a stem, and a two-line label. */
export function pin(C, name, { x, y = 0, label, sub = "", color = P.tuff, t = 0, up = true, size = 30 }) {
  const px = C.X(x), py = y === null ? C.h : C.Y(y);
  const css = `
    #${C.id}-${name} { position: absolute; left: ${(C.x + px).toFixed(1)}px; top: ${(C.y + py).toFixed(1)}px; z-index: 31; opacity: 0; }
    #${C.id}-${name} .dot { position: absolute; left: -7px; top: -7px; width: 14px; height: 14px; border-radius: 50%; background: ${color}; box-shadow: 0 0 16px ${color}88; }
    #${C.id}-${name} .stem { position: absolute; left: -1px; width: 2px; background: ${color}; opacity: 0.55; ${up ? "bottom: 6px;" : "top: 6px;"} height: 0; }
    #${C.id}-${name} .lb { position: absolute; ${up ? "bottom: 34px;" : "top: 34px;"} left: -10px; white-space: nowrap; }
    #${C.id}-${name} .lb .a { font: 600 ${size}px/1 "AW Sans"; color: ${color}; letter-spacing: 1px; }
    #${C.id}-${name} .lb .b { font: 500 22px/1.3 "AW Sans"; color: rgba(244,236,220,0.72); margin-top: 6px; }`;
  const html = `    <div id="${C.id}-${name}"><div class="stem"></div><div class="dot"></div>
      <div class="lb"><div class="a">${label}</div>${sub ? `<div class="b">${sub}</div>` : ""}</div></div>`;
  const js = `
      tl.set("#${C.id}-${name}", { opacity: 1 }, ${r(t)});
      tl.fromTo("#${C.id}-${name} .dot", { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(2.6)" }, ${r(t)});
      tl.fromTo("#${C.id}-${name} .stem", { height: 0 }, { height: ${up ? 26 : 26}, duration: 0.4, ease: "power2.out" }, ${r(t + 0.05)});
      tl.fromTo("#${C.id}-${name} .lb", { opacity: 0, y: ${up ? 8 : -8} }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, ${r(t + 0.18)});`;
  return { css, html, js };
}

/** A horizontal strike across a stretch of the chart — how the film crosses a claim out. */
export function strike(C, name, { x1, x2, y = 0, color = P.scoria, w = 4, t = 0, dur = 0.7 } = {}) {
  const a = C.X(x1), b = C.X(x2), yy = C.Y(y);
  const css = `
    #${C.id}-${name} { position: absolute; left: ${C.x + a}px; top: ${C.y + yy - w / 2}px; width: ${b - a}px; height: ${w}px; z-index: 32;
      background: linear-gradient(90deg, ${color}, ${color}cc); transform-origin: 0 50%; opacity: 0.95; box-shadow: 0 0 14px ${color}66; }`;
  const html = `    <div id="${C.id}-${name}"></div>`;
  const js = `      tl.fromTo("#${C.id}-${name}", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 0.95, duration: ${dur}, ease: "power3.inOut" }, ${r(t)});`;
  return { css, html, js };
}

/** A shaded band on the chart (a date range). */
export function band(C, name, { x1, x2, color = P.scoria, op = 0.16, t = 0 } = {}) {
  const css = `    #${C.id}-${name} { position: absolute; left: ${C.x + C.X(x1)}px; top: ${C.y}px; width: ${C.X(x2) - C.X(x1)}px; height: ${C.h}px;
      background: linear-gradient(180deg, ${color}00, ${color}${Math.round(op * 255).toString(16).padStart(2, "0")} 60%, ${color}${Math.round(op * 255).toString(16).padStart(2, "0")}); z-index: 29; opacity: 0; }`;
  const html = `    <div id="${C.id}-${name}"></div>`;
  return { css, html, js: `      tl.to("#${C.id}-${name}", { opacity: 1, duration: 0.8 }, ${r(t)});` };
}

/** A horizontal bar with a value and a label — the comparison device. */
export function bar(id, { x = 260, y = 400, w = 700, h = 54, frac = 1, color = P.sea, label, value, sub = "", t = 0, size = 34 }) {
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; z-index: 30; }
    #${id} .tr { position: absolute; left: 0; top: 0; width: ${w}px; height: ${h}px; background: rgba(220,198,156,0.10); }
    #${id} .fl { position: absolute; left: 0; top: 0; height: ${h}px; width: ${(w * frac).toFixed(1)}px; background: linear-gradient(90deg, ${color}cc, ${color}); transform-origin: 0 50%; }
    #${id} .lb { position: absolute; left: 0; top: ${h + 12}px; font: 500 26px/1.2 "AW Sans"; color: rgba(244,236,220,0.78); white-space: nowrap; }
    #${id} .vl { position: absolute; left: ${(w * frac).toFixed(1)}px; top: ${-size - 14}px; transform: translateX(-50%); font: 600 ${size}px/1 "AW Sans"; color: ${color}; white-space: nowrap; }
    #${id} .sb { position: absolute; left: ${(w * frac).toFixed(1)}px; top: ${-size - 14 + size + 6}px; transform: translateX(-50%); font: 500 20px/1 "AW Sans"; color: rgba(244,236,220,0.6); white-space: nowrap; }`;
  const html = `    <div id="${id}"><div class="tr"></div><div class="fl"></div><div class="lb">${label}</div>
      ${value ? `<div class="vl">${value}</div>` : ""}${sub ? `<div class="sb">${sub}</div>` : ""}</div>`;
  const js = `
      tl.fromTo("#${id} .fl", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.out" }, ${r(t)});
      tl.fromTo("#${id} .lb, #${id} .vl, #${id} .sb", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${r(t + 0.25)});`;
  return { css, html, js };
}

/** A small tuff-bordered card: a number and its caption. (Re-exported by base.) */
export function chip(id, { x = 260, y = 300, w = 380, num, cap, sub = "", t = 0, color = P.tuff, size = 76, align = "left" }) {
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; z-index: 30; padding: 26px 30px 28px;
      background: rgba(20,23,28,0.72); border-left: 4px solid ${color}; text-align: ${align}; }
    #${id} .n { font: 600 ${size}px/1 "AW Sans"; color: ${color}; letter-spacing: -1px; }
    #${id} .c { font: 500 26px/1.35 "AW Sans"; color: rgba(244,236,220,0.86); margin-top: 12px; }
    #${id} .s { font: 500 21px/1.35 "AW Sans"; color: rgba(244,236,220,0.55); margin-top: 8px; }`;
  const html = `    <div id="${id}"><div class="n">${num}</div><div class="c">${cap}</div>${sub ? `<div class="s">${sub}</div>` : ""}</div>`;
  const js = `
      tl.fromTo("#${id}", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(t)});
      tl.fromTo("#${id} .n", { y: 10 }, { y: 0, duration: 0.5 }, ${r(t + 0.1)});`;
  return { css, html, js };
}

/** A row of dated ticks — used for the toppling chronology. */
export function dateline(id, { x = 260, y = 380, w = 1400, items = [], t = 0, color = P.scoria }) {
  const n = items.length;
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: 150px; z-index: 30; }
    #${id} .ln { position: absolute; left: 0; right: 0; top: 60px; height: 2px; background: rgba(220,198,156,0.4); transform-origin: 0 50%; }
    #${id} .it { position: absolute; top: 0; width: 150px; margin-left: -75px; text-align: center; }
    #${id} .it .d { font: 500 22px/1 "AW Plex Mono"; color: ${color}; }
    #${id} .it .v { position: absolute; left: 50%; top: 54px; width: 12px; height: 12px; margin-left: -6px; background: ${color}; border-radius: 50%; }
    #${id} .it .t { position: absolute; left: 0; top: 84px; width: 150px; font: 500 21px/1.25 "AW Sans"; color: rgba(244,236,220,0.72); }`;
  const html = `    <div id="${id}"><div class="ln"></div>` + items.map((it, i) => {
    const cx = n > 1 ? 190 + (i / (n - 1)) * (w - 380) : w / 2;
    return `<div class="it" style="left:${cx.toFixed(1)}px"><div class="d">${it.d}</div><div class="v"></div><div class="t">${it.t}</div></div>`;
  }).join("") + `</div>`;
  const js = `
      tl.fromTo("#${id} .ln", { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "power2.inOut" }, ${r(t)});
      tl.fromTo("#${id} .it", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.18, ease: "power2.out" }, ${r(t + 0.25)});`;
  return { css, html, js };
}
