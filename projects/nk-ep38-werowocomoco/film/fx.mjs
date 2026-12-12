// EP38 picture language beyond the pictures themselves. One more layer ("gfx", between the pictures and the tags), filled only where
// a script line asks for it in script/fx_table.mjs. Every word on a plate is already said by the voice in that line: a plate adds no fact.
//   doc   { k, rows: [[text, at?, cls?], …], foot?, from?, until? }   a record read out: source and date on top, then its points, each
//         arriving with the sentence that says it (at = sentence of the line; cls: "hi" ochre, "red" red chalk, "dim", "x" struck out)
//   quote { t, src, from?, until? }                                     his own words (or another writer's), turned over once as they appear
//   pair  { a: [big, label], b: [big, label], at: [i, j], k?, from?, until? }   two numbers side by side
//   dd    { k, a, b, s, c, foot, at: [i, j], from?, until? }                  EP38, N12: the mark on the map of 1608 (a D inside a D) beside the
//         plan of the ditches: what was found (two straight lines, drawn solid, at sentence i) and what the excavators expect (the curve,
//         drawn dashed, at sentence j). A diagram, not to scale: the foot line says so.
//   stat  [big, label, source, at?, hold?]                              a number card on the left; or a list of such cards in turn
// from / until = sentence of the line where the plate comes and goes (default: the whole line).
// Handled in film/gen.mjs: reuse [names], after [names], cuts [sentences].
import { r, esc, sfx, FONTS } from "../kit/gen/lib.mjs";

export const K = { ink: "#f4ecdc", dim: "rgba(244,236,220,0.6)", ochre: "#e0a35a", red: "#cf6a3f", deep: "#120b06" };
export const FULL = () => false; // no graphic of this film takes the pictures away from a line: they run on, darkened, under a plate

export function buildFx({ cid, win, lead, D }) {
  let css = `    ${FONTS.sansTa}\n    ${FONTS.serifTa}\n    ${FONTS.oswald}
    .fxb { position: absolute; inset: 0; }
    .fx-dim { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 40%, rgba(36,24,14,0.86) 0%, rgba(18,11,6,0.92) 70%); opacity: 0; }
    .fx-doc { position: absolute; left: 180px; top: 164px; width: 1560px; }
    .fx-k { font: 600 29px/1.5 "NK Oswald", "NK Sans Tamil", sans-serif; letter-spacing: 0.05em; color: ${K.ochre}; white-space: nowrap; opacity: 0; }
    .fx-rule { margin: 12px 0 22px 0; width: 300px; height: 3px; background: ${K.red}; transform-origin: 0% 50%; }
    .fx-row { font: 600 45px/1.52 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    .fx-row.hi { color: ${K.ochre}; } .fx-row.red { color: #f0a07c; } .fx-row.dim { color: ${K.dim}; font-weight: 500; }
    .fx-row.x { color: ${K.dim}; text-decoration: line-through; text-decoration-color: ${K.red}; text-decoration-thickness: 3px; }
    .fx-foot { margin-top: 20px; font: 500 25px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .fx-q { position: absolute; left: 290px; top: 170px; width: 1340px; height: 600px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; }
    .fx-qm { height: 58px; font: 700 150px/1 "NK Serif Tamil", serif; color: ${K.red}; opacity: 0; }
    .fx-qt { display: inline-block; font: 600 50px/1.55 "NK Serif Tamil", serif; color: ${K.ink}; text-wrap: balance; opacity: 0; }
    .fx-qs { margin-top: 26px; font: 500 28px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; color: ${K.ochre}; white-space: nowrap; opacity: 0; }
    .fx-pair { position: absolute; left: 260px; top: 210px; width: 1400px; height: 500px; }
    .fx-pk { position: absolute; left: 0; top: 0; width: 1400px; text-align: center; font: 600 29px/1.5 "NK Oswald", "NK Sans Tamil", sans-serif; letter-spacing: 0.05em; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .fx-pa, .fx-pb { position: absolute; top: 90px; width: 640px; text-align: center; opacity: 0; }
    .fx-pa { left: 0; } .fx-pb { left: 760px; }
    .fx-pn { font: 600 150px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; white-space: nowrap; }
    .fx-pa .fx-pn { color: ${K.ink}; } .fx-pb .fx-pn { color: ${K.ochre}; }
    .fx-pl { margin-top: 6px; font: 600 36px/1.5 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; }
    .fx-pv { position: absolute; left: 699px; top: 120px; width: 3px; height: 240px; background: ${K.red}; transform-origin: 50% 0%; }
    .fx-dd { position: absolute; left: 260px; top: 140px; width: 1400px; height: 660px; }
    .fx-ddk { position: absolute; left: 0; top: 0; width: 1400px; text-align: center; font: 600 29px/1.5 "NK Oswald", "NK Sans Tamil", sans-serif; letter-spacing: 0.05em; color: ${K.ochre}; white-space: nowrap; opacity: 0; }
    .fx-dda, .fx-ddb { position: absolute; top: 64px; width: 600px; height: 560px; opacity: 0; }
    .fx-dda { left: 60px; } .fx-ddb { left: 740px; }
    .fx-dd svg { position: absolute; left: 150px; top: 0; width: 300px; height: 400px; overflow: visible; }
    .fx-ddl { position: absolute; left: 0; top: 408px; width: 600px; text-align: center; font: 600 36px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; color: ${K.ink}; white-space: nowrap; }
    .fx-ddg { position: absolute; left: 0; width: 600px; text-align: center; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; white-space: nowrap; opacity: 0; }
    .fx-ddg.s { top: 466px; color: ${K.ochre}; } .fx-ddg.c { top: 510px; color: ${K.dim}; }
    .fx-ddv { position: absolute; left: 699px; top: 110px; width: 3px; height: 300px; background: ${K.red}; transform-origin: 50% 0%; }
    .fx-ddf { position: absolute; left: 0; top: 626px; width: 1400px; text-align: center; font: 500 23px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }`;
  let html = "", js = "", n = 0;
  const audio = [], spans = [];
  // U(w, i): when sentence i of the line begins (i may carry a fraction: 2.5 = the middle of sentence 2). The sentences are those of the spoken
  // text, split at . ? ! : ; the time is estimated from the share of the letters spoken before it and then moved to the nearest start of a
  // phrase in the recording (narration/align.json, `ph`) when one lies within 1.3 s.
  const U = (w, i) => {
    const S = (w.l.say || w.l.cap).split(/(?<=[.?!:])\s+/).filter(Boolean), k = Math.min(Math.floor(i), S.length - 1), f = i - Math.floor(i);
    if (Math.floor(i) >= S.length) throw new Error(`${cid} line ${w.q}: sentence ${i} asked, the line has ${S.length}`);
    const tot = S.reduce((n, x) => n + x.length + 1, 0), off = S.slice(0, k).reduce((n, x) => n + x.length + 1, 0) + f * S[k].length;
    const est = w.a.a0 + ((w.a.a1 - w.a.a0) * off) / tot;
    const near = f ? null : w.a.ph.map((p) => p[0]).filter((t) => Math.abs(t - est) < 1.3).sort((x, y) => Math.abs(x - est) - Math.abs(y - est))[0];
    return r(lead + (near ?? est));
  };
  const blk = (id, t0, t1, inner, track = 1) => { html += `    <div id="${id}" class="fxb clip" data-start="${r(t0)}" data-duration="${r(t1 - t0)}" data-track-index="${track}" data-layout-allow-overflow>\n${inner}\n    </div>\n`; };
  const snd = (name, t, vol) => audio.push(sfx(name, t, vol, D));
  const fin = (sel, t, extra = "", d = 0.4) => `      tl.fromTo("${sel}", { opacity: 0${extra ? ", " + extra.split("|")[0] : ""} }, { opacity: 1${extra ? ", " + extra.split("|")[1] : ""}, duration: ${d}, ease: "power2.out" }, ${r(t)});\n`;
  const fout = (sel, t) => `      tl.to("${sel}", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(t - 0.32)});\n`;

  for (let wi = 0; wi < win.length; wi++) {
    const w = win[wi], fx = w.l.fx; if (!fx) continue;
    const id = `x${++n}`, t0 = r(Math.max(0.05, w.t0 - 0.1)), tE = r(Math.min(D - 0.05, w.end - 0.12));
    const P = fx.doc || fx.quote || fx.pair || fx.dd;
    const a0 = P && P.from != null ? Math.max(t0, U(w, P.from) - 0.1) : t0, a1 = P && P.until != null ? Math.min(tE, U(w, P.until) - 0.1) : tE;
    if (P) { if (a1 - a0 < 1.5) throw new Error(`${cid} line ${w.q}: plate shorter than 1.5 s`); spans.push([a0, a1]); }

    if (fx.doc) {
      const d = fx.doc; if (d.rows.length > 5) throw new Error(`${cid} line ${w.q}: more than 5 rows`);
      // one size for the whole plate, set by its longest row (a Tamil letter of this face is about 0.73 em wide); 62 letters is the limit at 34 px
      const mx = Math.max(...d.rows.map(([t]) => [...t].length)); if (mx > 62) throw new Error(`${cid} line ${w.q}: a row of ${mx} letters (limit 62): ${d.rows.find(([t]) => [...t].length === mx)[0]}`);
      const fs = Math.max(34, Math.min(45, Math.floor(1560 / (0.73 * mx))));
      const T = d.rows.map(([, at], k) => Math.min(a1 - 1.0, Math.max(a0 + 0.35 + k * 0.25, at != null ? U(w, at) - 0.05 : 0)));
      blk(id, a0, a1, `      <div id="${id}-d" class="fx-doc"><div id="${id}-k" class="fx-k">${esc(d.k)}</div><div id="${id}-r" class="fx-rule"></div>
${d.rows.map(([t, , cls = ""], k) => `        <div id="${id}-w${k}" class="fx-row ${cls}" style="font-size: ${fs}px">${esc(t)}</div>`).join("\n")}${d.foot ? `\n        <div id="${id}-f" class="fx-foot">${esc(d.foot)}</div>` : ""}
      </div>`, 2);
      js += fin(`#${id}-k`, a0 + 0.15) + `      tl.fromTo("#${id}-r", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.25)});\n` +
        d.rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "y: 14|y: 0")).join("") + (d.foot ? fin(`#${id}-f`, Math.min(a1 - 0.9, T.at(-1) + 0.5)) : "") + fout(`#${id}-d`, a1);
      snd("click-soft", T[0], 0.12);
    }
    if (fx.quote) {
      if ([...(fx.quote.src || "")].length > 90) throw new Error(`quote source line over 90 letters (it is one line and runs off the frame): ${fx.quote.src}`);
      const q = fx.quote, len = [...q.t].length, fs = len <= 70 ? 56 : len <= 120 ? 50 : len <= 170 ? 44 : 39;
      blk(id, a0, a1, `      <div id="${id}-q" class="fx-q"><div id="${id}-m" class="fx-qm">“</div><div id="${id}-t" class="fx-qt" style="font-size: ${fs}px">${esc(q.t)}</div><div id="${id}-s" class="fx-qs">${esc(q.src)}</div></div>`, 2);
      js += fin(`#${id}-m`, a0 + 0.2, "", 0.3) + `      tl.fromTo("#${id}-t", { opacity: 0, scaleX: -1 }, { opacity: 1, scaleX: 1, duration: 0.8, ease: "power2.inOut" }, ${r(a0 + 0.25)});\n` + fin(`#${id}-s`, a0 + 1.1) + fout(`#${id}-q`, a1);
      snd("whoosh-short", a0 + 0.25, 0.08);
    }
    if (fx.pair) {
      const pn = Math.max([...fx.pair.a[0]].length, [...fx.pair.b[0]].length), pf = Math.min(150, Math.floor(620 / (0.74 * pn))); // both numbers the same size, each inside its 640 px half
      const p = fx.pair, ta = Math.max(a0 + 0.3, U(w, p.at[0]) - 0.05), tb = Math.max(ta + 0.5, U(w, p.at[1]) - 0.05);
      blk(id, a0, a1, `      <div id="${id}-p" class="fx-pair">${p.k ? `<div id="${id}-k" class="fx-pk">${esc(p.k)}</div>` : ""}
        <div id="${id}-a" class="fx-pa"><div class="fx-pn" style="font-size: ${pf}px">${esc(p.a[0])}</div><div class="fx-pl">${esc(p.a[1])}</div></div><div id="${id}-v" class="fx-pv"></div>
        <div id="${id}-b" class="fx-pb"><div class="fx-pn" style="font-size: ${pf}px">${esc(p.b[0])}</div><div class="fx-pl">${esc(p.b[1])}</div></div>
      </div>`, 2);
      js += (p.k ? fin(`#${id}-k`, a0 + 0.15) : "") + fin(`#${id}-a`, ta, "y: 16|y: 0") + `      tl.fromTo("#${id}-v", { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "expo.out" }, ${r(tb - 0.2)});\n` + fin(`#${id}-b`, tb, "y: 16|y: 0") + fout(`#${id}-p`, a1);
      snd("pop", ta, 0.08); snd("pop", tb, 0.1);
    }

    if (fx.dd) {
      const d = fx.dd, ts = Math.max(a0 + 0.9, U(w, d.at[0]) - 0.05), tc = Math.max(ts + 0.8, U(w, d.at[1]) - 0.05);
      const DO = "M60 30 L60 370 A170 170 0 0 0 60 30 Z", DI = "M104 84 L104 316 A116 116 0 0 0 104 84 Z"; // the outer and the inner D
      blk(id, a0, a1, `      <div id="${id}-p" class="fx-dd"><div id="${id}-k" class="fx-ddk">${esc(d.k)}</div>
        <div id="${id}-a" class="fx-dda"><svg viewBox="0 0 300 400"><path d="${DO}" fill="none" stroke="${K.ink}" stroke-width="5" stroke-linejoin="round"/><path d="${DI}" fill="none" stroke="${K.ink}" stroke-width="5" stroke-linejoin="round"/></svg><div class="fx-ddl">${esc(d.a)}</div></div>
        <div id="${id}-v" class="fx-ddv"></div>
        <div id="${id}-b" class="fx-ddb"><svg viewBox="0 0 300 400"><g id="${id}-c"><path d="M60 30 A170 170 0 0 1 60 370" fill="none" stroke="rgba(244,236,220,0.55)" stroke-width="4" stroke-dasharray="12 12"/><path d="M104 84 A116 116 0 0 1 104 316" fill="none" stroke="rgba(244,236,220,0.55)" stroke-width="4" stroke-dasharray="12 12"/></g><g id="${id}-s"><path d="M60 30 L60 370" fill="none" stroke="${K.ochre}" stroke-width="7" stroke-linecap="round"/><path d="M104 84 L104 316" fill="none" stroke="${K.ochre}" stroke-width="7" stroke-linecap="round"/></g></svg><div class="fx-ddl">${esc(d.b)}</div><div id="${id}-gs" class="fx-ddg s">━━ ${esc(d.s)}</div><div id="${id}-gc" class="fx-ddg c">╌╌ ${esc(d.c)}</div></div>
        <div id="${id}-f" class="fx-ddf">${esc(d.foot)}</div>
      </div>`, 2);
      js += fin(`#${id}-k`, a0 + 0.15) + fin(`#${id}-a`, a0 + 0.3, "y: 14|y: 0") + `      tl.fromTo("#${id}-v", { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "expo.out" }, ${r(ts - 0.3)});
      tl.set("#${id}-c", { opacity: 0 }, 0);\n` + fin(`#${id}-b`, ts, "y: 14|y: 0") + fin(`#${id}-gs`, ts + 0.3) + fin(`#${id}-c`, tc, "", 0.7) + fin(`#${id}-gc`, tc + 0.2) + fin(`#${id}-f`, Math.min(a1 - 0.9, tc + 0.8)) + fout(`#${id}-p`, a1);
      snd("pop", ts, 0.1); snd("click-soft", tc, 0.12);
    }

    // ── number card
    const STATS = fx.stat ? (Array.isArray(fx.stat[0]) ? fx.stat : [fx.stat]) : []; // one card, or several in turn: each leaves when the next arrives
    for (let si = 0; si < STATS.length; si++) {
      const [big, lab, src = "", at, hold = 0] = STATS[si], id = `x${n}s${si}`, s0 = Math.max(t0, U(w, at ?? w.a.un.length - 1) - 0.05), s1 = si + 1 < STATS.length ? U(w, STATS[si + 1][3]) - 0.15 : Math.min(D - 0.05, tE + hold);
      css += `
    #${id}-c { position: absolute; left: 64px; top: 150px; padding: 14px 40px 18px 30px; background: linear-gradient(170deg, rgba(59,42,27,0.95) 0%, rgba(18,11,6,0.95) 100%); border-left: 8px solid ${K.red}; box-shadow: 0 10px 40px rgba(0,0,0,0.6); opacity: 0; }
    #${id}-b { font: 600 108px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.ochre}; white-space: nowrap;${/[\u0B80-\u0BFF]/.test(big) ? " padding-bottom: 14px;" : ""} }
    #${id}-l { font: 600 34px/1.4 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; }
    #${id}-s { margin-top: 4px; font: 500 25px/1.4 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; }`;
      blk(id, s0, s1, `      <div id="${id}-c"><div id="${id}-b">${esc(big)}</div><div id="${id}-l">${esc(lab)}</div>${src ? `<div id="${id}-s">${esc(src)}</div>` : ""}</div>`, 1);
      js += `      tl.fromTo("#${id}-c", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${r(s0)});
      tl.to("#${id}-c", { opacity: 0, duration: 0.25, ease: "power2.in" }, ${r(s1 - 0.28)});\n`;
      snd("pop", s0 + 0.1, 0.1);
    }
  }
  // the darkening under the plates: one layer per run of plates (two plates less than 0.7 s apart share it, so the picture does not flash between them)
  const runs = [];
  for (const [a, b] of spans.sort((x, y) => x[0] - y[0])) { const L = runs.at(-1); if (L && a - L[1] < 0.7) L[1] = Math.max(L[1], b); else runs.push([a, b]); }
  let dim = "";
  runs.forEach(([a, b], k) => {
    dim += `    <div id="xd${k}" class="fxb clip" data-start="${r(a)}" data-duration="${r(b - a)}" data-track-index="0" data-layout-allow-overflow><div id="xd${k}-i" class="fx-dim"></div></div>\n`;
    js += `      tl.fromTo("#xd${k}-i", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${r(a)});\n      tl.to("#xd${k}-i", { opacity: 0, duration: 0.35, ease: "power2.in" }, ${r(b - 0.36)});\n`;
  });
  html = dim + html;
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
