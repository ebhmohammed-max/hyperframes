// EP37 picture language beyond the pictures themselves. One more layer ("gfx", between the pictures and the tags), filled only where
// a script line asks for it in script/fx_table.mjs:
//   reg   [kind, …]  (+ regFrom, regUntil, regLines)   a code-drawn plate (film/reg.mjs), between the bars, over the pictures
//   stat  [big, label, source, at?, hold?]             a number card on the left (at = sentence of the line where it appears);
//         or a list of such cards, shown one after another
// Handled in film/gen.mjs: reuse [names], after [names], cuts [sentences].
import { r, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { buildReg, REG_CSS, SHEET_CSS, K } from "./reg.mjs";

export const FULL = () => false; // no graphic of this film takes the pictures away from a line

export function buildFx({ cid, win, lead, D }) {
  let css = `    ${FONTS.sansTa}\n    ${FONTS.serifTa}\n    ${FONTS.oswald}\n    .fxb { position: absolute; inset: 0; }` + REG_CSS + SHEET_CSS;
  let html = "", js = "", n = 0;
  const audio = [];
  const U = (w, i) => { const un = w.a.un; if (!un.length) return w.t0; const k = Math.min(Math.floor(i), un.length - 1), f = i - Math.floor(i); return r(lead + un[k][0] + (un[k][1] - un[k][0]) * f); };
  const blk = (id, t0, t1, inner, track = 1) => { html += `    <div id="${id}" class="fxb clip" data-start="${r(t0)}" data-duration="${r(t1 - t0)}" data-track-index="${track}" data-layout-allow-overflow>\n${inner}\n    </div>\n`; };
  const snd = (name, t, vol) => audio.push(sfx(name, t, vol, D));

  for (let wi = 0; wi < win.length; wi++) {
    const w = win[wi], fx = w.l.fx; if (!fx) continue;
    const id = `x${++n}`, t0 = r(Math.max(0.05, w.t0 - 0.1)), tE = r(w.end - 0.12);

    // ── register plate
    if (fx.reg) {
      const wEnd = win[Math.min(win.length - 1, wi + (fx.regLines || 1) - 1)];
      const g = buildReg(fx, { id: `${id}rg`, t0, tE: r(wEnd.end - 0.12), T: (i, k = 0) => U(win[Math.min(win.length - 1, wi + k)], i) });
      blk(`${id}rg`, g.a0, g.a1, g.html, 2); js += g.js;
      for (const [name, t, vol] of g.snd) snd(name, t, vol);
    }

    // ── number card
    const STATS = fx.stat ? (Array.isArray(fx.stat[0]) ? fx.stat : [fx.stat]) : []; // one card, or several in turn: each leaves when the next arrives
    for (let si = 0; si < STATS.length; si++) {
      const [big, lab, src = "", at, hold = 0] = STATS[si], id = `x${n}s${si}`, a0 = Math.max(t0, U(w, at ?? w.a.un.length - 1) - 0.05), a1 = si + 1 < STATS.length ? U(w, STATS[si + 1][3]) - 0.15 : fx.reg && fx.regFrom != null ? Math.min(tE + hold, U(w, fx.regFrom) - 0.15) : tE + hold; // a plate that starts later in the line takes the screen from the last card
      css += `
    #${id}-c { position: absolute; left: 64px; top: 150px; padding: 14px 40px 18px 30px; background: linear-gradient(170deg, rgba(22,56,76,0.95) 0%, rgba(6,16,25,0.95) 100%); border: 2px solid rgba(242,185,80,0.8); border-left: 10px solid ${K.gold}; box-shadow: 0 10px 40px rgba(0,0,0,0.6); opacity: 0; }
    #${id}-b { font: 600 108px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap;${/[\u0B80-\u0BFF]/.test(big) ? " padding-bottom: 14px;" : ""} }
    #${id}-l { font: 600 34px/1.4 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; }
    #${id}-s { margin-top: 4px; font: 500 25px/1.4 "NK Sans Tamil", sans-serif; color: ${K.turq}; white-space: nowrap; }`;
      blk(id, a0, a1, `      <div id="${id}-c"><div id="${id}-b">${esc(big)}</div><div id="${id}-l">${esc(lab)}</div>${src ? `<div id="${id}-s">${esc(src)}</div>` : ""}</div>`, 1);
      js += `      tl.fromTo("#${id}-c", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${r(a0)});
      tl.fromTo("#${id}-b", { scale: 0.7, transformOrigin: "0% 60%" }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, ${r(a0 + 0.05)});
      tl.to("#${id}-c", { opacity: 0, duration: 0.25, ease: "power2.in" }, ${r(a1 - 0.28)});\n`;
      snd("pop", a0 + 0.1, 0.1);
    }
  }
  if (!html) html = `    <div id="x0" class="fxb clip" data-start="0" data-duration="0.1" data-track-index="1"></div>\n`;
  return { css, html, js, audio };
}

/** Object card background: the object's picture, dark and slowly moving. */
export function cardBg(plate, CARD) {
  return {
    css: `
    #k-pic { position: absolute; inset: 0; overflow: hidden; }
    #k-pic img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; filter: blur(14px) saturate(0.6) brightness(0.4); }
    #k-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 46%, rgba(43,31,22,0.55) 0%, rgba(18,12,8,0.9) 80%); }`,
    html: `      <div id="k-pic"><img id="k-img" src="assets/plates/${plate}.jpg" alt="" /></div>\n      <div id="k-shade"></div>\n`,
    js: `      tl.fromTo("#k-img", { scale: 1.1 }, { scale: 1.18, duration: ${r(CARD + 0.5)}, ease: "none" }, 0);\n`,
  };
}
