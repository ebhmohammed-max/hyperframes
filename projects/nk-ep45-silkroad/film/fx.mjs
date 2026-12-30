// EP45 picture language beyond the pictures themselves (the plate kinds road, law2, world, seat, bridge and clock are EP44's and are not used here). One layer ("gfx", between the pictures and the tags), filled only where a
// script line asks for it in script/fx_table.mjs. Each KIND of statement has its own treatment, so that a viewer can tell from the
// look what kind of thing is being said (the kinds marked NEW were made for this film):
//   year   { y, sub?, from?, until? }            a date opens the line: outlined numerals, top right, over the picture (no darkening)
//   stat   [big, label, source, at?, until?]     a count or a measure: a number card on the left, over the picture; or a list of cards in turn
//   pair   { a: [big, label], b: [big, label], at: [i, j], kk?, … }   two things weighed against each other, side by side
//   page   { kk, rows: [[text, at?, "no" | "yes" | "hl" | ""], …], news?, … }   words WRITTEN at the time: a sheet of paper, dark ink
//   quote  { t, src, … }                         a judgement quoted: large serif on the dark
//   term   { w, kk?, m?, at?, mat?, … }          a word or a title that the line explains: the word alone, large, its meaning under it
//   doc    { kk, rows: [[text, at?, cls?], …], foot?, … }            a rule or an arrangement set out point by point (cls: hi, red, dim)
//   chips  { w: [words], at | ats: [i, …], dim?, … }   single words lifted out of the line, each in its own box (dim: true darkens the picture, for chips over a map's names)
//   dots, cols                                   counts at one scale (EP43; not used in this film)
//   loads  { kk, rows: [[text, at] × 8], lit? }  NEW in EP45: the load list, eight numbered bales in two columns
//          `one: true`: one column of eight smaller rows, for rows longer than a load name (N80 line 1: each load with its time;
//          a base letter is about 1.25 em wide, so a row of 34 letters is about 1,280 px at 30 px)
//   slip   { no, kk, rows: [[label, value, at] × 4] }  NEW in EP45: the consignment slip that closes a load
//   road   { shown, walk?, pops?, notes?, line? } EP44: the road with its four milestones (film/road.mjs), the film's spine
//   law2   { a: [year, [lines], [lines]], b: […], at: [i, j], same: i, foot: [[text, i], …] }   NEW: two sentences of law side by
//          side, each on its own sheet under its year; the half that did not change is run over with a highlighter in both
//   world  { pre?, lit, names?, labs?, arc?, ask?, keep? }   NEW: the world map of the two sides (film/world.mjs)
//   seat   { who: "en" | "us", kk, rows, veh, drv, shift?, opp, sight, keeps }   NEW: the driver's seat and the side of the road, from above (film/seat.mjs)
//   bridge { town, eastw, leftw, cart, east, turn }   NEW: London Bridge from above; the plan turns until the cart heads up the frame
//   clock  { am, rightw, stop, move, go }        NEW: ten minutes on a clock while cars change lanes
// A line lists its plates in `p: [ { k: kind, … }, … ]`; from / until = sentence of the line where a plate comes and goes (default: the
// whole line); `over: s` lets a plate run s seconds into the next line and `track: n` gives it a track of its own (a plate that the
// next line's plate takes over from). PLATE RULE: every word and figure on a plate is said by the voice in that line. Two standing
// exceptions: the two sentences of law on the `law2` plate (said in full in N02 and N03, compared in the line after), and the
// place words under the milestones of the road (each said when its milestone is reached).
// Handled in film/gen.mjs: reuse [names], after [names], cuts [sentences].
import { r, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { road, tw, MX, WX0, HALF } from "./road.mjs";
import { worldPlate, WORLD_CSS } from "./world.mjs";
import { seatPlate, bridgePlate, clockPlate, SEAT_CSS } from "./seat.mjs";
import { readFileSync, existsSync } from "node:fs";
// Real widths in px of the number-card values (at 108 px) and of the chips (at 66 px), measured in the browser by tools/statwidth.mjs
// (16 Dec 2026: the rough letter counts let the cards of N60 line 1 and N65 line 2 run off the right edge). Run that tool after any
// change of a card or a chip in script/fx_table.mjs; a text that is not in the file falls back on the rough count.
const WPATH = new URL("../tools/statwidth.json", import.meta.url), WREAL = existsSync(WPATH) ? JSON.parse(readFileSync(WPATH, "utf8")) : { stat: {}, chip: {} };
const STAT_MAX = 1702; // widest value of a number card: 64 + 8 + 30 px before it, 40 px after it, right edge inside 1,844 px

export const K = { ink: "#f3ead2", dim: "rgba(243,234,210,0.62)", mint: "#f0a93b", blue: "#5ec4c9", red: "#e0614a", deep: "#0a0d12" }; // lamp-lit paper white, saffron silk (the accent), sea-lane teal, cinnabar red, night
export const FULL = () => false; // no graphic of this film takes the pictures away from a line: they run on, darkened, under a plate
const DIMS = new Set(["loads", "slip", "doc", "page", "quote", "pair", "term", "dots", "cols", "road", "law2", "world", "seat", "bridge", "clock"]), TRACK = { year: 3, chips: 5 };

export function buildFx({ cid, win, lead, D }) {
  let css = `    ${FONTS.sansTa}\n    ${FONTS.serifTa}\n    ${FONTS.oswald}
    .fxb { position: absolute; inset: 0; }
    .fx-dim { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 40%, rgba(20,26,34,0.975) 0%, rgba(10,13,18,0.985) 70%); opacity: 0; }
    .fx-doc { position: absolute; left: 180px; top: 164px; width: 1560px; }
    .fx-k { font: 600 32px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; letter-spacing: 0.04em; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    .fx-rule { margin: 12px 0 22px 0; width: 300px; height: 3px; background: ${K.red}; transform-origin: 0% 50%; }
    .fx-row { font: 600 45px/1.52 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    .fx-row.hi { color: ${K.mint}; } .fx-row.red { color: #f2a08c; } .fx-row.dim { color: ${K.dim}; font-weight: 500; }
    .fx-foot { margin-top: 20px; font: 500 25px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .fx-lds { position: absolute; left: 170px; top: 190px; width: 1600px; }
    .fx-ldg { display: flex; flex-direction: row; gap: 70px; }
    .fx-ldc { display: flex; flex-direction: column; gap: 26px; width: max-content; }
    .fx-ld { display: flex; align-items: center; gap: 24px; opacity: 0; }
    .fx-ldn { flex: none; width: 76px; height: 62px; border: 3px solid ${K.mint}; border-radius: 8px; display: flex; align-items: center; justify-content: center; font: 600 36px/1 "NK Oswald", sans-serif; color: ${K.mint}; }
    .fx-ldt { font: 600 40px/1.5 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; }
    .fx-lds.one { top: 150px; } .fx-lds.one .fx-rule { margin: 8px 0 14px 0; } .fx-lds.one .fx-ldc { gap: 12px; } .fx-lds.one .fx-ld { gap: 18px; }
    .fx-lds.one .fx-ldn { width: 56px; height: 46px; border-width: 2px; font-size: 27px; } .fx-lds.one .fx-ldt { font-size: 30px; }
    .fx-ld.lit .fx-ldn { background: ${K.mint}; color: #14100a; } .fx-ld.lit .fx-ldt { color: ${K.mint}; }
    .fx-q { position: absolute; left: 290px; top: 150px; width: 1340px; height: 600px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; }
    .fx-qm { height: 58px; font: 700 150px/1 "NK Serif Tamil", serif; color: ${K.red}; opacity: 0; }
    .fx-qt { display: inline-block; font: 600 50px/1.55 "NK Serif Tamil", serif; color: ${K.ink}; text-wrap: balance; opacity: 0; }
    .fx-qs { margin-top: 26px; font: 600 34px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    .fx-pair { position: absolute; left: 260px; top: 210px; width: 1400px; height: 500px; }
    .fx-pk { position: absolute; left: 0; top: 0; width: 1400px; text-align: center; font: 600 29px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; letter-spacing: 0.04em; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .fx-pa, .fx-pb { position: absolute; top: 90px; width: 640px; text-align: center; opacity: 0; }
    .fx-pa { left: 0; } .fx-pb { left: 760px; }
    .fx-pn { font: 600 150px/1.3 "NK Oswald", "NK Serif Tamil", sans-serif; white-space: nowrap; }
    .fx-pa .fx-pn { color: ${K.ink}; } .fx-pb .fx-pn { color: ${K.mint}; }
    .fx-pl { margin-top: 20px; font: 600 36px/1.5 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; }
    .fx-pv { position: absolute; left: 699px; top: 120px; width: 3px; height: 240px; background: ${K.red}; transform-origin: 50% 0%; }
    .fx-page { position: absolute; left: 960px; top: 146px; width: max-content; min-width: 820px; max-width: 1560px; padding: 30px 60px 38px 60px; background: linear-gradient(175deg, #f3e8cc 0%, #e4d4ad 100%); border: 1px solid #b89b62; box-shadow: 0 18px 60px rgba(0,0,0,0.75), inset 0 0 70px rgba(120,80,30,0.28); transform-origin: 50% 50%; opacity: 0; }
    .fx-pgk { font: 600 30px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; letter-spacing: 0.03em; color: #8c2f1f; white-space: nowrap; padding-bottom: 8px; margin-bottom: 14px; border-bottom: 2px solid #8c2f1f; }
    .fx-pgr { display: flex; align-items: center; gap: 18px; font: 600 46px/1.5 "NK Serif Tamil", serif; color: #2a1c12; white-space: nowrap; opacity: 0; }
    .fx-pgr svg { flex: none; }
    .fx-term { position: absolute; left: 160px; top: 236px; width: 1600px; text-align: center; }
    .fx-tk { font: 600 30px/1.5 "NK Sans Tamil", "NK Oswald", sans-serif; letter-spacing: 0.08em; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    .fx-tw { display: inline-block; padding: 0 12px 10px 12px; font: 700 100px/1.45 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; }
    .fx-tr { margin: 6px auto 20px auto; width: 260px; height: 4px; background: ${K.mint}; transform-origin: 50% 50%; }
    .fx-tm { font: 600 46px/1.5 "NK Sans Tamil", sans-serif; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    .fx-yr { position: absolute; right: 86px; top: 128px; text-align: right; opacity: 0; filter: drop-shadow(0 4px 18px rgba(0,0,0,0.85)); }
    .fx-yn { font: 600 168px/1.02 "NK Oswald", sans-serif; letter-spacing: 0.02em; color: ${K.mint}; white-space: nowrap; text-shadow: 0 0 10px rgba(0,0,0,0.75), 0 4px 26px rgba(0,0,0,0.85); }
    .fx-ye { font: 700 58px/1 "NK Sans Tamil", sans-serif; letter-spacing: 0; color: ${K.ink}; padding-right: 22px; }
    .fx-yb { margin: 4px 0 0 auto; width: 100%; height: 5px; background: ${K.mint}; transform-origin: 100% 50%; }
    .fx-ys { margin-top: 8px; font: 600 36px/1.4 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; text-shadow: 0 0 6px rgba(0,0,0,0.95), 0 2px 14px rgba(0,0,0,0.9); }
    .fx-chs { position: absolute; left: 130px; top: 320px; width: 1660px; text-align: center; }
    .fx-ch { display: inline-block; margin: 0 16px; padding: 8px 36px 14px 36px; border: 3px solid ${K.ink}; background: rgba(10,13,18,0.88); box-shadow: 0 8px 30px rgba(0,0,0,0.6); font: 600 66px/1.4 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: normal; max-width: 1540px; opacity: 0; }
    .fx-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }
    .fx-slip { position: absolute; left: 960px; top: 168px; width: max-content; min-width: 1040px; max-width: 1560px; padding: 26px 64px 34px 64px; background: linear-gradient(175deg, #f3e8cc 0%, #e2d0a6 100%); border: 1px solid #b89b62; border-radius: 10px; box-shadow: 0 18px 60px rgba(0,0,0,0.75), inset 0 0 70px rgba(120,80,30,0.28); transform-origin: 50% 50%; opacity: 0; }
    .fx-slh { display: flex; align-items: center; gap: 22px; padding-bottom: 14px; margin-bottom: 16px; border-bottom: 3px double #8c2f1f; }
    .fx-slo { flex: none; width: 34px; height: 34px; border-radius: 50%; background: #10151c; box-shadow: inset 0 3px 6px rgba(0,0,0,0.8), 0 0 0 5px #c9b37e; }
    .fx-sln { flex: none; width: 74px; height: 58px; border: 3px solid #8c2f1f; border-radius: 8px; display: flex; align-items: center; justify-content: center; font: 600 36px/1 "NK Oswald", sans-serif; color: #8c2f1f; }
    .fx-slk { font: 600 34px/1.5 "NK Sans Tamil", sans-serif; letter-spacing: 0.04em; color: #8c2f1f; white-space: nowrap; }
    .fx-slr { display: flex; align-items: baseline; gap: 28px; padding: 5px 0; border-bottom: 1px dashed rgba(90,60,30,0.45); opacity: 0; }
    .fx-sll { flex: none; width: 330px; font: 600 30px/1.5 "NK Sans Tamil", sans-serif; color: #6b4a2a; white-space: nowrap; }
    .fx-slv { font: 700 52px/1.5 "NK Serif Tamil", serif; color: #2a1c12; white-space: nowrap; }
    .fx-page.news { padding-top: 22px; border-top: 7px double #2a1c12; background: linear-gradient(178deg, #efe9d6 0%, #ded3b4 100%); }
    .fx-page.news .fx-pgk { color: #2a1c12; border-bottom: 1.5px solid #2a1c12; letter-spacing: 0.06em; }
    .fx-hl { background-image: linear-gradient(transparent 52%, rgba(238,190,40,0.85) 52%, rgba(238,190,40,0.85) 94%, transparent 94%); background-repeat: no-repeat; background-size: 0% 100%; padding: 0 4px; }
    .fx-dots { position: absolute; left: 130px; top: 150px; width: 1660px; height: 680px; }
    .fx-da { position: absolute; left: 0; top: 0; width: 380px; } .fx-db { position: absolute; left: 420px; top: 0; width: 1240px; }
    .fx-dl { font: 600 44px/1.4 "NK Sans Tamil", "NK Oswald", sans-serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    .fx-dn { font: 600 124px/1.12 "NK Oswald", sans-serif; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    .fx-d1 { position: absolute; left: 6px; top: 244px; width: 7px; height: 7px; border-radius: 50%; background: ${K.mint}; opacity: 0; }
    .fx-d1r { position: absolute; left: -11.5px; top: 226.5px; width: 38px; height: 38px; border-radius: 50%; border: 2.5px solid ${K.mint}; opacity: 0; }
    .fx-df { position: absolute; left: 420px; background-image: radial-gradient(circle at 50% 50%, ${K.mint} 0, ${K.mint} 3.3px, rgba(242,194,48,0) 3.9px); }${WORLD_CSS}${SEAT_CSS}
    .fx-l2 { position: absolute; left: 0; top: 150px; width: 1920px; display: flex; flex-direction: column; align-items: center; }
    .fx-l2g { display: inline-flex; flex-direction: row; align-items: stretch; gap: 44px; }
    .fx-l2c { display: flex; flex-direction: column; align-items: stretch; background: linear-gradient(175deg, #f3ecd8 0%, #e3d8ba 100%); border: 1px solid #b8a777; box-shadow: 0 14px 50px rgba(0,0,0,0.7); opacity: 0; }
    .fx-l2y { flex: none; padding: 10px 0 14px 0; text-align: center; background: #15171b; font: 600 76px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: ${K.mint}; }
    .fx-l2t { padding: 20px 44px 26px 44px; font: 600 40px/1.5 "NK Serif Tamil", serif; color: #1f1a12; white-space: nowrap; }
    .fx-l2f { margin-top: 34px; display: flex; justify-content: center; align-items: baseline; gap: 56px; }
    .fx-l2w { font: 700 54px/1.5 "NK Serif Tamil", "NK Oswald", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; } .fx-l2w.hi { color: ${K.mint}; }`;
  let html = "", js = "", n = 0;
  const audio = [], spans = [];
  // U(w, i): when sentence i of the line begins (i may carry a fraction: 2.5 = the middle of sentence 2). The sentences are those of the spoken
  // text, split at . ? ! : ; its time is the measured start of that sentence (see below). Only when the line's units do not match
  // the alignment is it estimated from the share of the letters spoken before it and moved to the nearest phrase start within 1.3 s.
  const U = (w, i) => {
    const S = (w.l.say || w.l.cap).split(/(?<=[.?!:])\s+/).filter(Boolean), k = Math.min(Math.floor(i), S.length - 1), f = i - Math.floor(i);
    if (Math.floor(i) >= S.length) throw new Error(`${cid} line ${w.q}: sentence ${i} asked, the line has ${S.length}`);
    const tot = S.reduce((n, x) => n + x.length + 1, 0), off = S.slice(0, k).reduce((n, x) => n + x.length + 1, 0) + f * S[k].length;
    // First choice: the measured start of that sentence. narration/align.json holds, per line, `un` = start and end of every
    // sentence as the captions split them (at . ? ! …). A sentence that begins where such a unit begins takes the unit's start;
    // one that begins inside a unit (after a colon) or a fraction takes its share of that unit, moved to a phrase start inside it.
    // (Until 14 Dec 2026 the time was estimated over the whole line, which put 36 of 223 rows and figures 0.6 to 2.2 s off.)
    const Un = (w.l.say || w.l.cap).split(/(?<=[.?!…])\s+/).map((x) => x.trim()).filter(Boolean), un = w.a.un;
    if (un && un.length === Un.length) {
      for (let j = 0, c = 0; j < Un.length; c += Un[j].length + 1, j++) {
        if (off >= c + Un[j].length + 1 && j < Un.length - 1) continue;
        const [u0, u1] = un[j], g = Math.max(0, (off - c) / Math.max(1, Un[j].length));
        if (g < 1e-6) return r(lead + u0);
        const e = u0 + (u1 - u0) * g;
        const nr = f ? null : w.a.ph.map((p) => p[0]).filter((t) => t > u0 && t < u1 && Math.abs(t - e) < 1.3).sort((x, y) => Math.abs(x - e) - Math.abs(y - e))[0];
        return r(lead + (nr ?? e));
      }
    }
    const est = w.a.a0 + ((w.a.a1 - w.a.a0) * off) / tot;
    const near = f ? null : w.a.ph.map((p) => p[0]).filter((t) => Math.abs(t - est) < 1.3).sort((x, y) => Math.abs(x - est) - Math.abs(y - est))[0];
    return r(lead + (near ?? est));
  };
  const blk = (id, t0, t1, inner, track = 1) => { html += `    <div id="${id}" class="fxb clip" data-start="${r(t0)}" data-duration="${r(t1 - t0)}" data-track-index="${track}" data-layout-allow-overflow>\n${inner}\n    </div>\n`; };
  const snd = (name, t, vol) => audio.push(sfx(name, t, vol, D));
  const fin = (sel, t, extra = "", d = 0.4) => `      tl.fromTo("${sel}", { opacity: 0${extra ? ", " + extra.split("|")[0] : ""} }, { opacity: 1${extra ? ", " + extra.split("|")[1] : ""}, duration: ${d}, ease: "power2.out" }, ${r(t)});\n`;
  const fout = (sel, t) => `      tl.to("${sel}", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(t - 0.32)});\n`;

  const stills = []; // [film time, label]: one moment per plate at its fullest, for tools/stills.py
  const bl = (t) => [...t.replace(/[\u0BBE-\u0BCD\u0BD7]/g, "")].length; // letters that take width: Tamil vowel signs and the pulli ride on their consonant
  const TXT = (x, y, t, size, fill, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "start"}" font-family="${o.serif ? "NK Serif Tamil, serif" : "NK Sans Tamil, NK Oswald, sans-serif"}" font-weight="${o.w || 600}" font-size="${size}" fill="${fill}"${o.id ? ` id="${o.id}"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}>${esc(t)}</text>`;
  const TICK = (c, d) => `<svg width="38" height="38" viewBox="0 0 38 38"><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  for (let wi = 0; wi < win.length; wi++) {
    const w = win[wi], fx = w.l.fx; if (!fx) continue;
    const t0 = r(Math.max(0.05, w.t0 - 0.1)), tE = r(Math.min(D - 0.05, w.end - 0.12));
    const used = {};
    for (const p of fx.p || []) {
      const id = `x${++n}`, kind = p.k;
      const a0 = p.from != null ? Math.max(t0, U(w, p.from) - 0.1) : t0, a1 = p.until != null ? Math.min(tE, U(w, p.until) - 0.18) : Math.min(D - 0.05, tE + (p.over || 0));
      if (a1 - a0 < 1.2) throw new Error(`${cid} line ${w.q}: plate ${kind} shorter than 1.2 s`);
      const tr = p.track || TRACK[kind] || 2;
      for (const [b0, b1] of used[tr] || []) if (a0 < b1 && b0 < a1) throw new Error(`${cid} line ${w.q}: two plates of track ${tr} at the same time (${kind})`);
      (used[tr] ||= []).push([a0, a1]);
      if (DIMS.has(kind) || p.dim) spans.push([a0, a1]); // `dim: true` on a chips plate: the picture goes dark under it (chips that lay on the town names of a map, tools/chipmap.mjs, 17 Dec 2026)
      stills.push([r(a1 - 0.45), `q${w.q} ${kind}${p.m ? " " + p.m : ""}`]); if (["world", "page", "road", "seat", "law2", "bridge", "clock", "cols"].includes(kind) && a1 - a0 > 5) stills.push([r((a0 + a1) / 2), `q${w.q} ${kind} mid`]);
      const at = (i, min = 0.3) => Math.min(a1 - 0.8, Math.max(a0 + min, i != null ? U(w, i) - 0.05 : 0));

      if (kind === "loads") { // NEW in EP45: the load list. Eight numbered bales in two columns, each named as the voice names it; `lit` lights one of them
        const T = p.rows.map(([, i], k) => at(i, 0.35 + k * 0.2));
        const cell = ([t], k) => `<div id="${id}-w${k}" class="fx-ld${p.lit === k + 1 ? " lit" : ""}"><span class="fx-ldn">${k + 1}</span><span class="fx-ldt">${esc(t)}</span></div>`;
        blk(id, a0, a1, `      <div id="${id}-d" class="fx-lds${p.one ? " one" : ""}"><div id="${id}-k" class="fx-k">${esc(p.kk)}</div><div id="${id}-r" class="fx-rule"></div>
        <div class="fx-ldg">${p.one ? `<div class="fx-ldc">${p.rows.map((x, k) => cell(x, k)).join("")}</div>` : `<div class="fx-ldc">${p.rows.slice(0, 4).map((x, k) => cell(x, k)).join("")}</div><div class="fx-ldc">${p.rows.slice(4).map((x, k) => cell(x, k + 4)).join("")}</div>`}</div>
      </div>`, 2);
        js += fin(`#${id}-k`, a0 + 0.15) + `      tl.fromTo("#${id}-r", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.25)});\n` + p.rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "x: -24|x: 0")).join("") + fout(`#${id}-d`, a1);
        snd("click-soft", T[0], 0.12);
      } else if (kind === "doc") {
        if (p.rows.length > 5) throw new Error(`${cid} line ${w.q}: more than 5 rows`);
        const mx = Math.max(...p.rows.map(([t]) => tw(t, true))), fs = Math.min(60, Math.floor(1500 / (0.95 * mx))); if (fs < 36) throw new Error(`${cid} line ${w.q}: a doc row would be set at ${fs} px (break it in two)`);
        const dh = 82 + p.rows.length * fs * 1.52 + (p.foot ? 58 : 0), dtop = Math.max(150, Math.round(452 - dh / 2)); // EP43: the block is centred in the band above the captions, rows still flush left within it (EP42 left it in the top corner)
        const T = p.rows.map(([, i], k) => at(i, 0.35 + k * 0.25));
        blk(id, a0, a1, `      <div id="${id}-d" class="fx-doc" style="top: ${dtop}px; left: 0; width: 1920px; display: flex; justify-content: center"><div style="width: max-content; max-width: 1640px"><div id="${id}-k" class="fx-k">${esc(p.kk)}</div><div id="${id}-r" class="fx-rule"></div>
${p.rows.map(([t, , cls = ""], k) => `        <div id="${id}-w${k}" class="fx-row ${cls}" style="font-size: ${fs}px">${esc(t)}</div>`).join("\n")}${p.foot ? `\n        <div id="${id}-f" class="fx-foot">${esc(p.foot)}</div>` : ""}
      </div></div>`, 2);
        js += fin(`#${id}-k`, a0 + 0.15) + `      tl.fromTo("#${id}-r", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.25)});\n` +
          p.rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "x: -24|x: 0")).join("") + (p.foot ? fin(`#${id}-f`, Math.min(a1 - 0.9, T.at(-1) + 0.5)) : "") + fout(`#${id}-d`, a1);
        snd("click-soft", T[0], 0.12);
      } else if (kind === "slip") { // NEW in EP45: the consignment slip that closes a load. A paper tag with a punched hole: its number, then four rows (label, value), each written as the voice says it
        if (p.rows.length !== 4) throw new Error(`${cid} line ${w.q}: a slip has four rows`);
        const mx = Math.max(...p.rows.map(([, v]) => tw(v, true))), fs = Math.min(56, Math.floor(900 / (0.92 * mx))); if (fs < 36) throw new Error(`${cid} line ${w.q}: a slip value would be set at ${fs} px (shorten it)`);
        const T = p.rows.map(([, , i], k) => at(i, 0.5 + k * 0.25));
        blk(id, a0, a1, `      <div id="${id}-g" class="fx-slip"><div class="fx-slh"><span class="fx-slo"></span><span class="fx-sln">${p.no}</span><span class="fx-slk">${esc(p.kk)}</span></div>
${p.rows.map(([l, v], k) => `        <div id="${id}-w${k}" class="fx-slr"><span class="fx-sll">${esc(l)}</span><span class="fx-slv" style="font-size: ${fs}px">${esc(v)}</span></div>`).join("\n")}
      </div>`, 2);
        js += `      tl.fromTo("#${id}-g", { opacity: 0, xPercent: -50, y: 70, rotation: -3 }, { opacity: 1, xPercent: -50, y: 0, rotation: 0.6, duration: 0.6, ease: "power3.out" }, ${r(a0 + 0.1)});\n` +
          p.rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "x: -18|x: 0", 0.35)).join("") + `      tl.to("#${id}-g", { opacity: 0, y: -30, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
        snd("whoosh-short", a0 + 0.1, 0.07); T.forEach((t) => snd("click-soft", t, 0.1));
      } else if (kind === "page") {
        if (p.rows.length > 6) throw new Error(`${cid} line ${w.q}: more than 6 rows on a page`);
        const mx = Math.max(...p.rows.map(([t]) => tw(t, true))), fs = Math.min(58, Math.floor(1020 / (0.9 * mx))), ptop = Math.max(140, Math.round(452 - (134 + p.rows.length * fs * 1.5) / 2)); if (fs < 34) throw new Error(`${cid} line ${w.q}: a page row would be set at ${fs} px (break it in two)`);
        const T = p.rows.map(([, i], k) => at(i, 0.5 + k * 0.25));
        const M = { no: TICK("#a8281a", "M8 8L30 30M30 8L8 30"), yes: TICK("#2f6b3a", "M6 20L15 30L32 8") };
        blk(id, a0, a1, `      <div id="${id}-g" class="fx-page${p.news ? " news" : ""}" style="top: ${ptop}px"><div class="fx-pgk">${esc(p.kk)}</div>
${p.rows.map(([t, , m = ""], k) => `        <div id="${id}-w${k}" class="fx-pgr" style="font-size: ${fs}px">${M[m] || ""}<span${m === "hl" ? ` id="${id}-h${k}" class="fx-hl"` : ""}>${esc(t)}</span></div>`).join("\n")}
      </div>`, 2);
        js += `      tl.fromTo("#${id}-g", { opacity: 0, xPercent: -50, y: 70, rotation: 2.5 }, { opacity: 1, xPercent: -50, y: 0, rotation: ${p.news ? 0.8 : -0.7}, duration: 0.6, ease: "power3.out" }, ${r(a0 + 0.1)});\n` +
          p.rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "", 0.35)).join("") + p.rows.map(([, , m], k) => m === "hl" ? `      tl.to("#${id}-h${k}", { backgroundSize: "100% 100%", duration: 0.7, ease: "power1.inOut" }, ${r(Math.min(a1 - 0.9, T[k] + 0.45))});\n` : "").join("") + `      tl.to("#${id}-g", { opacity: 0, y: -30, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
        snd("whoosh-short", a0 + 0.1, 0.07);
      } else if (kind === "quote") {
        if ([...(p.src || "")].length > 90) throw new Error(`quote source line over 90 letters: ${p.src}`);
        const len = [...p.t].length, fs = len <= 70 ? 58 : len <= 120 ? 52 : len <= 170 ? 46 : 40;
        blk(id, a0, a1, `      <div id="${id}-q" class="fx-q"><div id="${id}-m" class="fx-qm">“</div><div id="${id}-t" class="fx-qt" style="font-size: ${fs}px">${esc(p.t)}</div><div id="${id}-s" class="fx-qs">${esc(p.src)}</div></div>`, 2);
        js += fin(`#${id}-m`, a0 + 0.15, "", 0.3) + fin(`#${id}-t`, a0 + 0.3, "y: 18|y: 0", 0.7) + fin(`#${id}-s`, a0 + 1.1) + fout(`#${id}-q`, a1);
      } else if (kind === "pair") {
        const pn = Math.max(tw(p.a[0], true), tw(p.b[0], true)), pf = Math.min(150, Math.floor(600 / pn)); // both the same size, each inside its 640 px half
        const lf = (t) => { const f_ = Math.min(36, Math.floor(620 / tw(t))); if (f_ < 27) throw new Error(`${cid} line ${w.q}: pair label too long: ${t}`); return f_; };
        const ta = at(p.at[0]), tb = Math.max(ta + 0.5, at(p.at[1]));
        blk(id, a0, a1, `      <div id="${id}-p" class="fx-pair">${p.kk ? `<div id="${id}-k" class="fx-pk">${esc(p.kk)}</div>` : ""}
        <div id="${id}-a" class="fx-pa"><div class="fx-pn" style="font-size: ${pf}px">${esc(p.a[0])}</div><div class="fx-pl" style="font-size: ${lf(p.a[1])}px">${esc(p.a[1])}</div></div><div id="${id}-v" class="fx-pv"></div>
        <div id="${id}-b" class="fx-pb"><div class="fx-pn" style="font-size: ${pf}px">${esc(p.b[0])}</div><div class="fx-pl" style="font-size: ${lf(p.b[1])}px">${esc(p.b[1])}</div></div>
      </div>`, 2);
        js += (p.kk ? fin(`#${id}-k`, a0 + 0.15) : "") + fin(`#${id}-a`, ta, "y: 16|y: 0") + `      tl.fromTo("#${id}-v", { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "expo.out" }, ${r(tb - 0.2)});\n` + fin(`#${id}-b`, tb, "y: 16|y: 0") + fout(`#${id}-p`, a1);
        snd("pop", ta, 0.08); snd("pop", tb, 0.1);
      } else if (kind === "term") {
        const fs = Math.min(128, Math.floor(1500 / tw(p.w, true))), tw_ = at(p.at, 0.35), tm = p.m ? Math.max(tw_ + 0.6, at(p.mat)) : 0;
        blk(id, a0, a1, `      <div id="${id}-t" class="fx-term">${p.kk ? `<div id="${id}-k" class="fx-tk">${esc(p.kk)}</div>` : ""}<div id="${id}-w" class="fx-tw" style="font-size: ${fs}px">${esc(p.w)}</div><div id="${id}-r" class="fx-tr"></div>${p.m ? `<div id="${id}-m" class="fx-tm">${esc(p.m)}</div>` : ""}</div>`, 2);
        js += (p.kk ? fin(`#${id}-k`, a0 + 0.15) : "") + `      tl.fromTo("#${id}-w", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: ${r(Math.min(1.1, 0.35 + bl(p.w) * 0.035))}, ease: "power2.out" }, ${r(tw_)});
      tl.fromTo("#${id}-r", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(tw_ + 0.3)});\n` + (p.m ? fin(`#${id}-m`, tm, "y: 12|y: 0") : "") + fout(`#${id}-t`, a1);
        snd("whoosh-short", tw_, 0.07);
      } else if (kind === "year") {
        blk(id, a0, a1, `      <div id="${id}-y" class="fx-yr"><div class="fx-yn">${/^(கி\.மு\.|கி\.பி\.) /.test(p.y) ? `<span class="fx-ye">${p.y.slice(0, 6)}</span>${esc(p.y.slice(7))}` : esc(p.y)}</div><div id="${id}-b" class="fx-yb"></div>${p.sub ? `<div class="fx-ys">${esc(p.sub)}</div>` : ""}</div>`, 3);
        js += `      tl.fromTo("#${id}-y", { opacity: 0, x: 90 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, ${r(a0 + 0.05)});
      tl.fromTo("#${id}-b", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.2)});
      tl.to("#${id}-y", { opacity: 0, x: 40, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
        snd("impact-bass-2", a0 + 0.05, 0.1);
      } else if (kind === "chips") {
        const tc = at(p.at), step = p.step || 0.6, TC0 = p.w.map((_, k) => p.ats ? at(p.ats[k], 0.3 + k * 0.3) : tc + k * step);
        // A chip is one line in a row of 1,660 px; a chip wider than about 1,630 px ran off the right edge (N50 line 0, N53 line 3, N54 line 6
        // on stills, 16 Dec 2026). CU is a rough width in letters: a consonant or vowel 1, a space 0.45, the wide vowel signs 0.5 to 1.5, other
        // signs 0. Over 22.5 (a chip of 23.7 still fitted, one of 24.1 did not) the chip is cut at the space nearest its middle into two chips, the second 0.25 s later. The style sheet also lets
        // a chip wrap at 1,540 px, so that nothing can leave the frame even where this estimate is wrong.
        const VW = { "\u0BBE": 0.5, "\u0BC6": 0.7, "\u0BC7": 0.7, "\u0BC8": 0.7, "\u0BCA": 1.2, "\u0BCB": 1.2, "\u0BCC": 1.5 };
        const CU = (t) => [...t].reduce((a, c) => a + (c === " " ? 0.45 : VW[c] ?? (/\p{M}/u.test(c) ? 0 : 1)), 0), CW = [], TC_ = [];
        p.w.forEach((t, k) => {
          const wide = WREAL.chip?.[t] != null ? WREAL.chip[t] > 1462 : CU(t) > 22.5; // 1,462 px: the text room of a chip that may be 1,540 px wide
          if (!wide || !t.includes(" ")) { CW.push(t); TC_.push(TC0[k]); return; }
          const ws = t.split(" "); let best = 1, bd = 1e9;
          for (let i = 1; i < ws.length; i++) { const d = Math.abs(CU(ws.slice(0, i).join(" ")) - CU(ws.slice(i).join(" "))); if (d < bd) { bd = d; best = i; } }
          CW.push(ws.slice(0, best).join(" "), ws.slice(best).join(" ")); TC_.push(TC0[k], TC0[k] + 0.25);
        });
        blk(id, a0, a1, `      <div id="${id}-c" class="fx-chs">${CW.map((t, k) => `<span id="${id}-c${k}" class="fx-ch" style="transform: rotate(${k % 2 ? 1.5 : -1.5}deg)">${esc(t)}</span>`).join("")}</div>`, 5);
        CW.forEach((_, k) => { js += `      tl.fromTo("#${id}-c${k}", { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.out" }, ${r(TC_[k])});\n`; snd("key-press", TC_[k], 0.2); });
        js += fout(`#${id}-c`, a1);
      } else if (kind === "dots") { // two counts at one scale: one dot = p.unit things. The second count floods in as a field of dots.
        const PITCH = 9.9, COLS = 125, full = Math.floor(p.count / COLS), rest = p.count - full * COLS, FY = 222;
        if (Math.abs(p.count * p.unit - p.total) > p.unit) throw new Error(`${cid} line ${w.q}: dots: ${p.count} × ${p.unit} is not ${p.total}`);
        const [tla, tna, tlb, tnb] = p.at.map((i, k) => at(i, 0.3 + k * 0.2));
        blk(id, a0, a1, `      <div id="${id}-d" class="fx-dots">
        <div class="fx-da"><div id="${id}-la" class="fx-dl">${esc(p.a[0])}</div><div id="${id}-na" class="fx-dn">${esc(p.a[1])}</div><div id="${id}-o" class="fx-d1"></div><div id="${id}-or" class="fx-d1r"></div></div>
        <div class="fx-db"><div id="${id}-lb" class="fx-dl">${esc(p.b[0])}</div><div id="${id}-nb" class="fx-dn">${esc(p.b[1])}</div></div>
        <div id="${id}-f1" class="fx-df" style="top: ${FY}px; width: ${r(COLS * PITCH)}px; height: ${r(full * PITCH)}px; background-size: ${PITCH}px ${PITCH}px"></div>
        <div id="${id}-f2" class="fx-df" style="top: ${r(FY + full * PITCH)}px; width: ${r(rest * PITCH)}px; height: ${PITCH}px; background-size: ${PITCH}px ${PITCH}px; opacity: 0"></div>
      </div>`, 2);
        const flood = Math.min(3.2, Math.max(1.6, a1 - tnb - 1.2));
        js += fin(`#${id}-la`, tla) + fin(`#${id}-na`, tna, "y: 14|y: 0") + fin(`#${id}-o`, tna + 0.25, "scale: 4|scale: 1", 0.4) +
          `      tl.fromTo("#${id}-or", { opacity: 0, scale: 0.4 }, { opacity: 0.9, scale: 1, duration: 0.5, ease: "power2.out" }, ${r(tna + 0.3)});\n` +
          fin(`#${id}-lb`, tlb) + fin(`#${id}-nb`, tnb, "y: 14|y: 0") +
          `      tl.fromTo("#${id}-f1", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: ${r(flood)}, ease: "power1.in" }, ${r(tnb + 0.15)});\n` +
          fin(`#${id}-f2`, tnb + 0.15 + flood, "", 0.2) + fout(`#${id}-d`, a1);
        snd("pop", tna + 0.25, 0.12); snd("whoosh-short", tnb + 0.15, 0.09); snd("impact-bass-2", tnb + 0.1 + flood, 0.14);
        stills.push([r(tnb - 0.3), `q${w.q} dots before`]);
      } else if (kind === "cols") { // counts of several years on one zero-based scale
        const N_ = p.c.length, mxv = Math.max(...p.c.map((c) => c[2])), BASE = 742, HMAX = 400, CW = 230, GAP = Math.min(460, 1400 / N_), X0 = 960 - ((N_ - 1) * GAP) / 2;
        let s_ = `<line x1="${r(X0 - GAP / 2)}" y1="${BASE}" x2="${r(X0 + (N_ - 1) * GAP + GAP / 2)}" y2="${BASE}" stroke="${K.dim}" stroke-width="3"/>`, j_ = "";
        if (p.kk) { s_ += TXT(960, 196, p.kk, 40, K.ink, { a: "middle", id: `${id}-k`, op: 0 }); j_ += fin(`#${id}-k`, at(p.kat ?? null, 0.3), "", 0.4); }
        p.c.forEach(([yr, fig, val, i, iv], k) => {
          const cx = r(X0 + k * GAP), h = r((val / mxv) * HMAX), t = at(i, 0.4 + k * 0.3), tv = iv != null ? Math.max(t + 0.45, at(iv)) : t + 0.45;
          s_ += `<rect id="${id}-b${k}" x="${r(cx - CW / 2)}" y="${r(BASE - h)}" width="${CW}" height="${h}" fill="${k === N_ - 1 ? K.red : K.mint}" opacity="0.92"/>` +
            TXT(cx, r(BASE - h - 22), fig, 76, K.ink, { a: "middle", id: `${id}-v${k}`, op: 0 }).replace('NK Sans Tamil, NK Oswald', 'NK Oswald, NK Sans Tamil') + TXT(cx, BASE + 58, yr, 50, K.mint, { a: "middle", id: `${id}-y${k}`, op: 0 }).replace('NK Sans Tamil, NK Oswald', 'NK Oswald, NK Sans Tamil');
          j_ += `      tl.fromTo("#${id}-b${k}", { scaleY: 0, svgOrigin: "${cx} ${BASE}" }, { scaleY: 1, duration: 0.7, ease: "power3.out" }, ${r(t)});\n` + fin(`#${id}-y${k}`, t, "", 0.3) + fin(`#${id}-v${k}`, tv, "", 0.35);
          snd("click-soft", t, 0.16);
        });
        blk(id, a0, a1, `      <svg id="${id}-t" class="fx-svg" viewBox="0 0 1920 1080">${s_}</svg>`, 2);
        js += fin(`#${id}-t`, a0 + 0.1, "", 0.4) + j_ + fout(`#${id}-t`, a1);
      } else if (kind === "road") { // the road and its milestones (film/road.mjs)
        const RY = 462, cyY = RY - HALF - 16 - 34;
        let s_ = road(id, { y: RY, shown: p.shown || 0, labels: 0 }), j_ = "";
        if (p.walk != null) { const t = at(p.walk, 0.5); j_ += `      tl.fromTo("#${id}-w", { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0.25 }, ${r(t)});\n      tl.to("#${id}-w", { x: ${MX(4) - WX0 - 150}, duration: ${r(Math.max(1.2, a1 - t - 0.9))}, ease: "power1.inOut" }, ${r(t + 0.2)});\n`; snd("whoosh", t, 0.08); }
        if (p.pops != null) { const t = at(p.pops, 0.8); for (let n_ = 1; n_ <= 4; n_++) { j_ += `      tl.fromTo("#${id}-s${n_}", { opacity: 0, y: -26 }, { opacity: 0.9, y: 0, duration: 0.28, ease: "power3.out" }, ${r(t + (n_ - 1) * 0.2)});\n`; snd("click-soft", t + (n_ - 1) * 0.2, 0.2); } }
        (p.notes || []).forEach(([n_, text, i, lvl = 0], k) => { // a note under a milestone, at its sentence; level 1 sits a row lower, a thin line leads to it
          const t = at(i, 0.6 + k * 0.3), wpx = tw(text) * 36, cx = Math.max(70 + wpx / 2, Math.min(1850 - wpx / 2, MX(n_))), ty = RY + HALF + 62 + lvl * 74;
          s_ += `<g id="${id}-nt${k}" opacity="0"><line x1="${MX(n_)}" y1="${RY - HALF - 16}" x2="${MX(n_)}" y2="${ty - 44}" stroke="${K.mint}" stroke-width="3"/>` + TXT(r(cx), ty, text, 36, K.ink, { a: "middle", w: 700 }) + `</g>`;
          j_ += fin(`#${id}-nt${k}`, t, "", 0.4); snd("pop", t, 0.08);
        });
        if (p.line != null) { const t = at(p.line, 1); j_ += `      tl.fromTo("#${id}-ln", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, ${r(t)});\n`; snd("impact-bass-2", t, 0.14); }
        blk(id, a0, a1, `      <svg id="${id}-t" class="fx-svg" viewBox="0 0 1920 1080">${s_}</svg>`, tr);
        js += fin(`#${id}-t`, a0 + 0.1, "", 0.45) + j_ + fout(`#${id}-t`, a1);
      } else if (kind === "law2") { // two sentences of law, one above the other; the half they share is marked in both
        const mx = Math.max(...[p.a, p.b].flatMap((x) => [...x[1], ...x[2]].map((t) => tw(t, true)))), fs = Math.min(44, Math.floor(780 / (0.95 * mx))); if (fs < 34) throw new Error(`${cid} line ${w.q}: a law sentence would be set at ${fs} px`);
        const ta = at(p.at[0], 0.4), tb = Math.max(ta + 0.6, at(p.at[1])), th = Math.max(tb + 0.6, at(p.same));
        const card = (x, c) => `<div id="${id}-${c}" class="fx-l2c"><div class="fx-l2y">${esc(x[0])}</div><div class="fx-l2t" style="font-size: ${fs}px">${x[1].map((t) => `<div>${esc(t)}</div>`).join("")}${x[2].map((t, k) => `<div><span id="${id}-${c}h${k}" class="fx-hl">${esc(t)}</span></div>`).join("")}</div></div>`;
        blk(id, a0, a1, `      <div id="${id}-t" class="fx-l2"><div class="fx-l2g">${card(p.a, "a")}${card(p.b, "b")}</div><div class="fx-l2f">${p.foot.map(([t], k) => `<span id="${id}-f${k}" class="fx-l2w${k === p.foot.length - 1 ? " hi" : ""}">${esc(t)}</span>`).join("")}</div></div>`, tr);
        js += fin(`#${id}-a`, ta, "x: -40|x: 0") + fin(`#${id}-b`, tb, "x: 40|x: 0") + ["a", "b"].map((c) => p.a[2].map((_, k) => `      tl.to("#${id}-${c}h${k}", { backgroundSize: "100% 100%", duration: 0.55, ease: "power1.inOut" }, ${r(th + k * 0.5)});\n`).join("")).join("") +
          p.foot.map(([, i], k) => fin(`#${id}-f${k}`, Math.max(th + 1.3 + k * 0.4, at(i)), "y: 12|y: 0")).join("") + fout(`#${id}-t`, a1);
        snd("whoosh-short", ta, 0.07); snd("whoosh-short", tb, 0.07); snd("click-soft", th, 0.18);
      } else if (kind === "world" || kind === "seat" || kind === "bridge" || kind === "clock") {
        const o = (kind === "world" ? worldPlate : kind === "seat" ? seatPlate : kind === "bridge" ? bridgePlate : clockPlate)(id, p, at, a0, a1);
        blk(id, a0, a1, o.html, tr); js += o.js; for (const [nm, t, v] of o.snd) snd(nm, Math.min(a1 - 0.3, Math.max(a0, t)), v);
      } else throw new Error(`${cid} line ${w.q}: no plate kind ${kind}`);
    }

    // ── number card
    const STATS = fx.stat ? (Array.isArray(fx.stat[0]) ? fx.stat : [fx.stat]) : []; // one card, or several in turn: each leaves when the next arrives
    for (let si = 0; si < STATS.length; si++) {
      if (si && !(STATS[si][3] > STATS[si - 1][3])) throw new Error(`${cid} line ${w.q}: number cards of a list must arrive at later sentences (card ${si})`);
      const [big, lab, src = "", at_, until, side] = STATS[si], id = `x${++n}s${si}`, s0 = Math.max(t0, U(w, at_ ?? w.a.un.length - 1) - 0.05);
      const s1 = Math.min(si + 1 < STATS.length ? U(w, STATS[si + 1][3]) - 0.15 : tE, until != null ? U(w, until) - 0.2 : 1e9);
      stills.push([r(s1 - 0.4), `q${w.q} stat ${big}`]);
      if (s1 - s0 < 1.0) throw new Error(`${cid} line ${w.q}: number card ${big} shorter than 1 s`);
      const bw = WREAL.stat?.[big] ?? tw(big) * 104, bpx = bw > STAT_MAX ? Math.floor(108 * STAT_MAX / bw) : 108; // a value too wide for the frame is set smaller
      if (bpx < 88) throw new Error(`${cid} line ${w.q}: number card "${big}" would be set at ${bpx} px: shorten the value, put the rest in the label`);
      css += `
    #${id}-c { position: absolute; ${side === "r" ? "right: 64px; border-right: 8px solid " + K.mint + "; border-left: 0 !important; text-align: right; padding: 14px 30px 18px 40px;" : "left: 64px; padding: 14px 40px 18px 30px;"} top: 150px; background: linear-gradient(170deg, rgba(26,33,43,0.95) 0%, rgba(10,13,18,0.95) 100%); border-left: 8px solid ${K.mint}; box-shadow: 0 10px 40px rgba(0,0,0,0.6); opacity: 0; }
    #${id}-b { font: 600 ${bpx}px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.mint}; white-space: nowrap;${/[\u0B80-\u0BFF]/.test(big) ? " padding-bottom: 14px;" : ""} }
    #${id}-l { font: 600 34px/1.4 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; }
    #${id}-s { margin-top: 4px; font: 500 25px/1.4 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; }`;
      blk(id, s0, s1, `      <div id="${id}-c"><div id="${id}-b">${esc(big)}</div><div id="${id}-l">${esc(lab)}</div>${src ? `<div id="${id}-s">${esc(src)}</div>` : ""}</div>`, 1);
      js += `      tl.fromTo("#${id}-c", { opacity: 0, x: ${side === "r" ? 40 : -40} }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${r(s0)});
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
  return { css, html, js, audio, stills };
}

/** Object card background: the object's picture, dark and slowly moving. */
export function cardBg(plate, CARD) {
  return {
    css: `
    #k-pic { position: absolute; inset: 0; overflow: hidden; }
    #k-pic img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; filter: blur(14px) saturate(0.6) brightness(0.4); }
    #k-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 46%, rgba(24,21,17,0.55) 0%, rgba(5,7,11,0.9) 80%); }`,
    html: `      <div id="k-pic"><img id="k-img" src="assets/plates/${plate}.jpg" alt="" /></div>\n      <div id="k-shade"></div>\n`,
    js: `      tl.fromTo("#k-img", { scale: 1.1 }, { scale: 1.18, duration: ${r(CARD + 0.5)}, ease: "none" }, 0);\n`,
  };
}
