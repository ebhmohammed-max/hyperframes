// EP02 picture language beyond the pictures themselves. One more layer ("gfx", between the pictures
// and the tags), filled only where script/fx_table.mjs asks for it:
//   board [fillA, fillB, verdict, cells]   the case board (this film's form), cells written at their sentence
//   plate [kind, …] (+ regFrom, regUntil, regLines)  a code-drawn plate: timeline · ladder · plan · register ·
//                                          strata · region · stat
//   stat [big, label, source, at?, hold?]  a number card on the left, or several shown one after another
import { r, esc, sfx, FONTS } from "./lib.mjs";
import { REG_CSS, SHEET_CSS, K, boardHtml, boardJs, timeline, ladder, plan, register, strata, region, stat, note } from "./reg.mjs";

export const FULL = () => false;

export function buildFx({ cid, win, lead, D, pic = [] }) {
  let css = `    ${FONTS.sans}\n    ${FONTS.serif}\n    ${FONTS.oswald}\n    .fxb { position: absolute; inset: 0; }` + REG_CSS + SHEET_CSS
    + `\n    .fx-ground { position: absolute; inset: 0; background-image: linear-gradient(rgba(242,232,213,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(242,232,213,0.05) 1px, transparent 1px); background-size: 96px 96px; }`
    + `\n    .fx-ground::after { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 38%, rgba(16,14,11,0) 0%, rgba(16,14,11,0.55) 62%, rgba(11,9,6,0.92) 100%); }`
    // a graphic drawn over a photograph needs its own dark field: without it a bright plate
    // (ploughed soil, sunset canopy) swallows hairline rules and 24 px labels.
    + `\n    .fx-scrim { position: absolute; inset: 0; background: radial-gradient(ellipse 64% 60% at 50% 46%, rgba(11,9,6,0.86) 0%, rgba(11,9,6,0.66) 52%, rgba(11,9,6,0.05) 100%); }`;
  let html = "", js = "", n = 0;
  const audio = [];
  const U = (w, i) => { const un = w.a.un; if (!un.length) return w.t0; const k = Math.min(Math.floor(i), un.length - 1), f = i - Math.floor(i); return r(lead + un[k][0] + (un[k][1] - un[k][0]) * f); };
  const blk = (id, t0, t1, inner, track = 1) => { html += `    <div id="${id}" class="fxb clip" data-start="${r(t0)}" data-duration="${r(t1 - t0)}" data-track-index="${track}" data-layout-allow-overflow>\n${inner}\n    </div>\n`; };
  const snd = (name, t, vol) => audio.push(sfx(name, t, vol, D));

  // The board is the film's spine, not a per-line flash: a board state stays on screen until the
  // next state replaces it, so the case accumulates instead of blinking. (Only board blocks hold;
  // code-drawn plates belong to the sentence that argues them.)
  const boardAt = win.map((w, i) => (w.l.fx && w.l.fx.board ? i : -1)).filter((i) => i >= 0);
  const holdEnd = (wi) => {
    const nx = boardAt.find((i) => i > wi);
    return nx === undefined ? D - 0.05 : Math.max(wi === win.length - 1 ? D - 0.05 : 0, win[nx].t0 - 0.12);
  };

  for (let wi = 0; wi < win.length; wi++) {
    const w = win[wi], fx = w.l.fx; if (!fx) continue;
    const id = `x${++n}`, t0 = r(Math.max(0.05, w.t0 - 0.1)), tE = r(w.end - 0.12);

    // ── the case board: this film's form. Cells are written at the sentence that argues them.
    if (fx.board) {
      const B = fx.board;
      const a0 = t0, a1 = r(holdEnd(wi));
      const T = (i) => U(win[Math.min(win.length - 1, wi)], i);
      // a board with no photograph under it sits on the case-file ground: hairline grid, vignette,
      // the film's limestone dark. Over a plate the board stays transparent so the picture shows.
      const covered = pic.some(([p0, p1]) => p0 < a1 - 0.05 && p1 > a0 + 0.05);
      const ground = covered ? `<div class="fx-scrim" data-layout-ignore></div>` : `<div class="fx-ground" data-layout-ignore></div>`;
      blk(`${id}bd`, a0, a1, ground + boardHtml(`${id}bd`, { fillA: B.fillA || [], fillB: B.fillB || [], lit: B.lit ?? null, verdict: !!B.verdict }), 2);
      js += boardJs(`${id}bd`, { cells: B.cells || [], verdict: !!B.verdict }, a0 + 0.1, T);
      // a held board is not a still: a slow push keeps the frame alive without moving the type
      // far enough to read as a zoom.
      js += `      tl.fromTo("#${id}bd", { scale: 1 }, { scale: 1.018, duration: ${r(Math.max(0.5, a1 - a0))}, ease: "none", transformOrigin: "50% 34%" }, ${r(a0)});\n`;
      for (const [row, col, s] of B.cells || []) snd("click-soft", T(s), 0.12);
      if (B.verdict) snd("impact-bass-1", a0 + 1.1, 0.22);
    }

    // ── a code-drawn plate
    if (fx.plate) {
      const [kind, ...args] = fx.plate;
      const wEnd = win[Math.min(win.length - 1, wi + (fx.regLines || 1) - 1)];
      const a0 = t0, a1 = r(wEnd.end - 0.12);
      const g = PLATE[kind](id, args, { t0: a0, U: (i) => U(w, i) });
      blk(`${id}pl`, a0, a1, `<div class="fx-scrim" data-layout-ignore></div>` + g.html, 2);
      js += g.js; css += g.css || "";
      snd(kind === "strata" ? "impact-bass-2" : "whoosh", a0 + 0.2, 0.12);
    }

    // ── number card: limestone panel, terracotta keyline (not EP01's gold-on-navy)
    const STATS = fx.stat ? (Array.isArray(fx.stat[0]) ? fx.stat : [fx.stat]) : [];
    for (let si = 0; si < STATS.length; si++) {
      const [big, lab, src = "", at, hold = 0] = STATS[si], id2 = `x${n}s${si}`;
      const a0 = Math.max(t0, U(w, at ?? w.a.un.length - 1) - 0.05);
      const a1 = si + 1 < STATS.length ? U(w, STATS[si + 1][3]) - 0.15 : tE + hold;
      css += `\n    #${id2}-c { position: absolute; left: 64px; top: 150px; padding: 14px 40px 18px 30px; background: linear-gradient(170deg, rgba(26,23,18,0.96) 0%, rgba(16,14,11,0.96) 100%); border: 2px solid rgba(224,196,138,0.75); border-left: 10px solid ${K.terra}; box-shadow: 0 10px 40px rgba(0,0,0,0.6); opacity: 0; }\n    #${id2}-b { font: 600 104px/1.2 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.lime}; white-space: nowrap;${/[\u0D80-\u0DFF]/.test(big) ? " padding-bottom: 12px;" : ""} }\n    #${id2}-l { font: 600 33px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.bone}; white-space: nowrap; }\n    #${id2}-s { margin-top: 4px; font: 500 24px/1.4 "AW Sans", "Noto Sans Sinhala", sans-serif; color: ${K.dim}; white-space: nowrap; }`;
      blk(id2, a0, a1, `      <div id="${id2}-c"><div id="${id2}-b">${esc(big)}</div><div id="${id2}-l">${esc(lab)}</div>${src ? `<div id="${id2}-s">${esc(src)}</div>` : ""}</div>`, 1);
      js += `      tl.fromTo("#${id2}-c", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${r(a0)});\n`;
      js += `      tl.fromTo("#${id2}-b", { scale: 0.7, transformOrigin: "0% 60%" }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, ${r(a0 + 0.05)});\n`;
      js += `      tl.to("#${id2}-c", { opacity: 0, duration: 0.25, ease: "power2.in" }, ${r(a1 - 0.28)});\n`;
      snd("pop", a0 + 0.1, 0.1);
    }

    // ── a spoken verdict as a line of type over the picture
    if (fx.note) {
      const [text, o = {}] = fx.note;
      const a0 = r(Math.max(t0, U(w, o.at ?? 0) - 0.05)), a1 = r(Math.min(tE, U(w, o.until ?? w.a.un.length - 1) + 0.6));
      const g = note(`${id}nt`, text, { y: o.y ?? 760, size: o.size ?? 44, col: o.col ?? K.bone });
      blk(`${id}nt`, a0, a1, g.html, 1);
      js += g.js.replace("}, 0.3);", `}, ${r(a0)});`).replace("}, 0.3)", `}, ${r(a0)})`);
      css += g.css;
    }
  }
  if (!html) html = `    <div id="x0" class="fxb clip" data-start="0" data-duration="0.1" data-track-index="1"></div>\n`;
  return { css, html, js, audio };
}

/* The plates, by name. Each returns { css, html, js } on its own clock (0 = its own start). */
const PLATE = {
  timeline: (id, [items, o]) => timeline(id, items, o),
  ladder: (id, [bars, o]) => ladder(id, bars, o),
  plan: (id, [o]) => plan(id, o || {}),
  register: (id, [head, entries, o]) => register(id, head, entries, o),
  strata: (id, [layers, o]) => strata(id, layers, o),
  region: (id, [sites, o]) => region(id, sites, o),
  stat: (id, [num, cap, sub, o]) => stat(id, num, cap, sub, o),
};
