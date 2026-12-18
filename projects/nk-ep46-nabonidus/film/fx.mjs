// EP46 picture language beyond the pictures themselves. One layer ("gfx", between the pictures and the tags), filled only where a
// script line asks for it in script/fx_table.mjs. THE LOOK IS NEW IN THIS FILM ("clay and lapis", film/annal.mjs):
//   clay   = words of the time. A quotation, a line of the chronicle, a king's own sentence stands on a clay tablet in incised type.
//   lapis  = what is ours. A list we made, a number we worked out, a date in our reckoning stands on blue glaze in cream and gold.
// So a viewer can tell from the material who is speaking. The plates stand over a wall of glazed brick, not over black.
// Kinds (the same grammar as EP39–EP45, redrawn):
//   year   { y, sub?, from?, until? }            a date in our reckoning: a glazed tile, top right, over the picture (no darkening)
//   stat   [big, label, source, at?, until?]     a count or a measure: a glazed tile on the left, over the picture; or a list of tiles in turn
//   pair   { a: [big, label], b: [big, label], at: [i, j], kk?, … }   two figures weighed against each other, side by side
//   page   { kk, rows: [[text, at?, "no" | "yes" | "hl" | ""], …], … }   words WRITTEN at the time, line by line: a clay tablet with ruled rows
//   quote  { t, src, … }                         one sentence of the time, large, on a clay tablet
//   term   { w, kk?, m?, at?, mat?, … }          a word or a name that the line explains: the word alone, large, its meaning under it
//   doc    { kk, rows: [[text, at?, cls?], …], foot?, … }            OUR list, point by point, on blue glaze (cls: hi, red, dim)
//   chips  { w: [words], at | ats: [i, …], dim?, … }   single words lifted out of the line, each on a small clay chip
//   annal  { kk?, on?: [rows], lit?: [[row, at], …], rows?: [[text, at, "ours"?], …], label? }   NEW in EP46: the chronicle tablet
//          (film/annal.mjs) on the left, eighteen rows as the tablet has them; rows light as the voice reaches their year; beside it
//          up to five strips: clay for a sentence of the tablet, glaze (cls "ours") for a remark of ours
//   shaft  { w: [depth, in metres, the comparison, its second line], at: [i, j, k] }   NEW in EP46: a section through the ground, to scale
//   dots, cols                                   counts at one scale (EP43; kept, not used so far)
// A line lists its plates in `p: [ { k: kind, … }, … ]`; from / until = sentence of the line where a plate comes and goes (default: the
// whole line); `over: s` lets a plate run s seconds into the next line and `track: n` gives it a track of its own.
// PLATE RULE: every word and figure on a plate is said by the voice in that line.
// Handled in film/gen.mjs: reuse [names], after [names], cuts [sentences].
import { r, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { tw, L, WALL, CLAY, INCISED, annal, ANNAL_DEFS } from "./annal.mjs";
import { readFileSync, existsSync } from "node:fs";
// Real widths in px of the number-card values (at 108 px) and of the chips (at 66 px), measured in the browser by tools/statwidth.mjs
// (16 Dec 2026: the rough letter counts let the cards of N60 line 1 and N65 line 2 run off the right edge). Run that tool after any
// change of a card or a chip in script/fx_table.mjs; a text that is not in the file falls back on the rough count.
const WPATH = new URL("../tools/statwidth.json", import.meta.url), WREAL = existsSync(WPATH) ? JSON.parse(readFileSync(WPATH, "utf8")) : { stat: {}, chip: {} };
const STAT_MAX = 1702; // widest value of a number card: 64 + 8 + 30 px before it, 40 px after it, right edge inside 1,844 px

export const K = { ink: L.cream, dim: L.dim, mint: L.gold, blue: L.lapisHi, red: L.red, deep: L.lapis2 }; // cream, gold glaze (the accent), bright lapis, red ochre, the dark of the wall
export const FULL = () => false; // no graphic of this film takes the pictures away from a line: they run on, darkened, under a plate
const DIMS = new Set(["annal", "shaft", "doc", "page", "quote", "pair", "term", "dots", "cols"]), TRACK = { year: 3, chips: 5 };

export function buildFx({ cid, win, lead, D }) {
  const SER = `"NK Tiro Tamil", "NK Serif Tamil", serif`, SAN = `"NK Anek Tamil", "NK Sans Tamil", sans-serif`, NUM = `"NK Oswald", "NK Anek Tamil", sans-serif`;
  let css = `    ${FONTS.sansTa}\n    ${FONTS.serifTa}\n    ${FONTS.oswald}\n    ${FONTS.anek}\n    ${FONTS.tiro}
    .fxb { position: absolute; inset: 0; }
    .fx-dim { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; ${WALL} opacity: 0; }
    .fx-dim::after { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, rgba(12,31,67,0.25) 0%, rgba(4,9,22,0.82) 100%); }
    .fx-doc { position: absolute; left: 180px; top: 164px; width: 1560px; }
    .fx-glz { padding: 26px 54px 34px 54px; border-radius: 6px; background: linear-gradient(175deg, rgba(34,74,150,0.96) 0%, rgba(17,43,96,0.97) 100%); border: 3px solid ${L.gold}; box-shadow: 0 18px 50px rgba(0,0,0,0.6), inset 0 2px 0 rgba(255,255,255,0.22), inset 0 -18px 40px rgba(3,10,30,0.5); }
    .fx-k { font: 600 31px/1.5 ${SAN}; letter-spacing: 0.05em; color: ${L.gold}; white-space: nowrap; opacity: 0; }
    .fx-rule { margin: 10px 0 20px 0; width: 300px; height: 3px; background: ${L.gold}; transform-origin: 0% 50%; }
    .fx-row { font: 600 45px/1.52 ${SAN}; color: ${L.cream}; white-space: nowrap; opacity: 0; }
    .fx-row.hi { color: ${L.gold}; } .fx-row.red { color: #ffb09c; } .fx-row.dim { color: ${L.dim}; font-weight: 500; }
    .fx-foot { margin-top: 18px; font: 500 25px/1.5 ${SAN}; color: ${L.dim}; white-space: nowrap; opacity: 0; }
    .fx-q { position: absolute; left: 0; top: 130px; width: 1920px; height: 660px; display: flex; justify-content: center; align-items: center; }
    .fx-qtab { position: relative; max-width: 1380px; padding: 44px 76px 40px 76px; border-radius: 30px 36px 28px 38px / 34px 28px 38px 30px; ${CLAY} }
    .fx-qm { position: absolute; left: 26px; top: 6px; font: 400 120px/1 ${SER}; color: ${L.brick}; opacity: 0; }
    .fx-qt { display: block; font: 400 50px/1.6 ${SER}; ${INCISED} text-wrap: balance; opacity: 0; }
    .fx-qs { margin-top: 22px; padding-top: 14px; border-top: 2px solid rgba(74,46,23,0.5); font: 600 31px/1.5 ${SAN}; color: #1d4f9c; white-space: nowrap; opacity: 0; }
    .fx-pair { position: absolute; left: 260px; top: 210px; width: 1400px; height: 500px; }
    .fx-pk { position: absolute; left: 0; top: 0; width: 1400px; text-align: center; font: 600 30px/1.5 ${SAN}; letter-spacing: 0.05em; color: ${L.dim}; white-space: nowrap; opacity: 0; }
    .fx-pa, .fx-pb { position: absolute; top: 84px; width: 640px; text-align: center; padding: 18px 0 26px 0; border-radius: 6px; opacity: 0; }
    .fx-pa { left: 0; ${CLAY} } .fx-pb { left: 760px; background: linear-gradient(175deg, rgba(34,74,150,0.96) 0%, rgba(17,43,96,0.97) 100%); border: 3px solid ${L.gold}; box-shadow: 0 18px 50px rgba(0,0,0,0.6); }
    .fx-pn { font: 600 150px/1.3 ${NUM}; white-space: nowrap; }
    .fx-pa .fx-pn { ${INCISED} } .fx-pb .fx-pn { color: ${L.gold}; }
    .fx-pl { margin-top: 12px; font: 600 36px/1.5 ${SAN}; white-space: nowrap; }
    .fx-pa .fx-pl { ${INCISED} } .fx-pb .fx-pl { color: ${L.cream}; }
    .fx-pv { position: absolute; left: 699px; top: 150px; width: 3px; height: 200px; background: ${L.gold}; transform-origin: 50% 0%; }
    .fx-page { position: absolute; left: 960px; top: 146px; width: max-content; min-width: 820px; max-width: 1560px; padding: 30px 64px 40px 64px; border-radius: 30px 36px 28px 38px / 34px 28px 38px 30px; ${CLAY} transform-origin: 50% 50%; opacity: 0; }
    .fx-pgk { font: 600 30px/1.5 ${SAN}; letter-spacing: 0.03em; color: #1d4f9c; white-space: nowrap; padding-bottom: 8px; margin-bottom: 6px; border-bottom: 3px solid rgba(74,46,23,0.55); }
    .fx-pgr { display: flex; align-items: center; gap: 18px; padding: 5px 0; border-bottom: 1.5px solid rgba(74,46,23,0.34); box-shadow: 0 1.5px 0 rgba(255,240,208,0.4); font: 400 46px/1.5 ${SER}; ${INCISED} white-space: nowrap; opacity: 0; }
    .fx-pgr svg { flex: none; }
    .fx-term { position: absolute; left: 160px; top: 236px; width: 1600px; text-align: center; }
    .fx-tk { font: 600 31px/1.5 ${SAN}; letter-spacing: 0.08em; color: ${L.gold}; white-space: nowrap; opacity: 0; }
    .fx-tw { display: inline-block; padding: 0 12px 10px 12px; font: 700 100px/1.45 ${SAN}; color: ${L.cream}; white-space: nowrap; text-shadow: 0 6px 30px rgba(0,0,0,0.6); }
    .fx-tr { margin: 6px auto 20px auto; width: 260px; height: 4px; background: ${L.gold}; transform-origin: 50% 50%; }
    .fx-tm { font: 600 46px/1.5 ${SAN}; color: ${L.gold}; white-space: nowrap; opacity: 0; }
    .fx-yr { position: absolute; right: 70px; top: 128px; text-align: right; padding: 4px 30px 14px 30px; background: linear-gradient(175deg, rgba(34,74,150,0.95) 0%, rgba(14,36,84,0.96) 100%); border: 3px solid ${L.gold}; border-radius: 4px; box-shadow: 0 10px 34px rgba(0,0,0,0.6), inset 0 2px 0 rgba(255,255,255,0.2); opacity: 0; }
    .fx-yn { font: 600 132px/1.08 ${NUM}; letter-spacing: 0.02em; color: ${L.gold}; white-space: nowrap; }
    .fx-ye { font: 700 52px/1 ${SAN}; letter-spacing: 0; color: ${L.cream}; padding-right: 20px; }
    .fx-yb { margin: 2px 0 0 auto; width: 100%; height: 4px; background: ${L.gold}; transform-origin: 100% 50%; }
    .fx-ys { margin-top: 8px; font: 600 34px/1.4 ${SAN}; color: ${L.cream}; white-space: nowrap; }
    .fx-chs { position: absolute; left: 130px; top: 320px; width: 1660px; text-align: center; }
    .fx-ch { display: inline-block; margin: 0 16px; padding: 8px 38px 12px 38px; border-radius: 16px 20px 14px 22px / 20px 14px 22px 16px; ${CLAY} font: 700 64px/1.4 ${SAN}; ${INCISED} white-space: normal; max-width: 1540px; opacity: 0; }
    .fx-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }
    .fx-hl { background-image: linear-gradient(transparent 52%, rgba(47,111,208,0.42) 52%, rgba(47,111,208,0.42) 94%, transparent 94%); background-repeat: no-repeat; background-size: 0% 100%; padding: 0 4px; }
    .fx-an { position: absolute; inset: 0; opacity: 0; }
    .fx-an-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    .fx-an-r { position: absolute; left: 640px; top: 150px; width: 1160px; }
    .fx-an-row { width: max-content; max-width: 1140px; margin: 12px 0; padding: 7px 30px 9px 30px; border-radius: 12px 16px 12px 18px / 16px 12px 18px 12px; ${CLAY} font: 400 42px/1.45 ${SER}; ${INCISED} white-space: nowrap; opacity: 0; }
    .fx-an-row.ours { border-radius: 4px; background: linear-gradient(175deg, rgba(34,74,150,0.96) 0%, rgba(17,43,96,0.97) 100%); border: 2px solid ${L.gold}; box-shadow: 0 10px 30px rgba(0,0,0,0.5); font: 600 40px/1.45 ${SAN}; color: ${L.cream}; text-shadow: none; }
    .fx-dots { position: absolute; left: 130px; top: 150px; width: 1660px; height: 680px; }
    .fx-da { position: absolute; left: 0; top: 0; width: 380px; } .fx-db { position: absolute; left: 420px; top: 0; width: 1240px; }
    .fx-dl { font: 600 44px/1.4 ${SAN}; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    .fx-dn { font: 600 124px/1.12 ${NUM}; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    .fx-d1 { position: absolute; left: 6px; top: 244px; width: 7px; height: 7px; border-radius: 50%; background: ${K.mint}; opacity: 0; }
    .fx-d1r { position: absolute; left: -11.5px; top: 226.5px; width: 38px; height: 38px; border-radius: 50%; border: 2.5px solid ${K.mint}; opacity: 0; }
    .fx-df { position: absolute; left: 420px; background-image: radial-gradient(circle at 50% 50%, ${K.mint} 0, ${K.mint} 3.3px, rgba(242,194,48,0) 3.9px); }`;
  let html = "", js = "", n = 0;
  const audio = [], spans = [];
  // U(w, i): when sentence i of the line begins (i may carry a fraction: 2.5 = the middle of sentence 2). The sentences are those of the spoken
  // text, split at . ? ! : ; its time is the measured start of that sentence (see below). Only when the line's units do not match
  // the alignment is it estimated from the share of the letters spoken before it and moved to the nearest phrase start within 1.3 s.
  // EP46: i may also be a piece of the line's text ("அகிது விழா"): the first sentence that holds it; if the piece stands inside the
  // sentence and not at its start, the moment is that share of the sentence. So a plate names the words it waits for, not a count.
  const U = (w, i) => {
    const S = (w.l.say || w.l.cap).split(/(?<=[.?!:])\s+/).filter(Boolean);
    if (typeof i === "string") { const k_ = S.findIndex((x) => x.includes(i)); if (k_ < 0) throw new Error(`${cid} line ${w.q}: no sentence holds "${i}"`); const pos = S[k_].indexOf(i); i = pos < 3 ? k_ : k_ + Math.min(0.95, pos / S[k_].length); }
    const k = Math.min(Math.floor(i), S.length - 1), f = i - Math.floor(i);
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
  const TXT = (x, y, t, size, fill, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "start"}" font-family="${o.serif ? "NK Tiro Tamil, NK Serif Tamil, serif" : "NK Anek Tamil, NK Sans Tamil, NK Oswald, sans-serif"}" font-weight="${o.w || 600}" font-size="${size}" fill="${fill}"${o.id ? ` id="${o.id}"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}>${esc(t)}</text>`;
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
      stills.push([r(a1 - 0.45), `q${w.q} ${kind}${p.m ? " " + p.m : ""}`]); if (["annal", "page", "cols"].includes(kind) && a1 - a0 > 5) stills.push([r((a0 + a1) / 2), `q${w.q} ${kind} mid`]);
      const at = (i, min = 0.3) => Math.min(a1 - 0.8, Math.max(a0 + min, i != null ? U(w, i) - 0.05 : 0));

      if (kind === "doc") {
        if (p.rows.length > 5) throw new Error(`${cid} line ${w.q}: more than 5 rows`);
        const mx = Math.max(...p.rows.map(([t]) => tw(t, true))), fs = Math.min(60, Math.floor(1500 / (0.95 * mx))); if (fs < 36) throw new Error(`${cid} line ${w.q}: a doc row would be set at ${fs} px (break it in two)`);
        const dh = 82 + p.rows.length * fs * 1.52 + (p.foot ? 58 : 0), dtop = Math.max(150, Math.round(452 - dh / 2)); // EP43: the block is centred in the band above the captions, rows still flush left within it (EP42 left it in the top corner)
        const T = p.rows.map(([, i], k) => at(i, 0.35 + k * 0.25));
        blk(id, a0, a1, `      <div id="${id}-d" class="fx-doc" style="top: ${dtop}px; left: 0; width: 1920px; display: flex; justify-content: center"><div class="fx-glz" style="width: max-content; max-width: 1640px"><div id="${id}-k" class="fx-k">${esc(p.kk)}</div><div id="${id}-r" class="fx-rule"></div>
${p.rows.map(([t, , cls = ""], k) => `        <div id="${id}-w${k}" class="fx-row ${cls}" style="font-size: ${fs}px">${esc(t)}</div>`).join("\n")}${p.foot ? `\n        <div id="${id}-f" class="fx-foot">${esc(p.foot)}</div>` : ""}
      </div></div>`, 2);
        js += fin(`#${id}-k`, a0 + 0.15) + `      tl.fromTo("#${id}-r", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.25)});\n` +
          p.rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "x: -24|x: 0")).join("") + (p.foot ? fin(`#${id}-f`, Math.min(a1 - 0.9, T.at(-1) + 0.5)) : "") + fout(`#${id}-d`, a1);
        snd("click-soft", T[0], 0.12);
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
        blk(id, a0, a1, `      <div id="${id}-q" class="fx-q"><div id="${id}-b" class="fx-qtab"><div id="${id}-m" class="fx-qm">“</div><div id="${id}-t" class="fx-qt" style="font-size: ${fs}px">${esc(p.t)}</div><div id="${id}-s" class="fx-qs">${esc(p.src)}</div></div></div>`, 2);
        js += fin(`#${id}-b`, a0 + 0.05, "y: 40, rotation: -1.2|y: 0, rotation: 0", 0.5) + fin(`#${id}-m`, a0 + 0.3, "", 0.3) + fin(`#${id}-t`, a0 + 0.4, "", 0.6) + fin(`#${id}-s`, a0 + 1.1) + fout(`#${id}-q`, a1);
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
            TXT(cx, r(BASE - h - 22), fig, 76, K.ink, { a: "middle", id: `${id}-v${k}`, op: 0 }).replace('NK Anek Tamil, NK Sans Tamil, NK Oswald', 'NK Oswald, NK Anek Tamil') + TXT(cx, BASE + 58, yr, 50, K.mint, { a: "middle", id: `${id}-y${k}`, op: 0 }).replace('NK Anek Tamil, NK Sans Tamil, NK Oswald', 'NK Oswald, NK Anek Tamil');
          j_ += `      tl.fromTo("#${id}-b${k}", { scaleY: 0, svgOrigin: "${cx} ${BASE}" }, { scaleY: 1, duration: 0.7, ease: "power3.out" }, ${r(t)});\n` + fin(`#${id}-y${k}`, t, "", 0.3) + fin(`#${id}-v${k}`, tv, "", 0.35);
          snd("click-soft", t, 0.16);
        });
        blk(id, a0, a1, `      <svg id="${id}-t" class="fx-svg" viewBox="0 0 1920 1080">${s_}</svg>`, 2);
        js += fin(`#${id}-t`, a0 + 0.1, "", 0.4) + j_ + fout(`#${id}-t`, a1);
      } else if (kind === "annal") { // NEW in EP46: the chronicle tablet on the left, strips beside it
        const rows = p.rows || []; if (rows.length > 5) throw new Error(`${cid} line ${w.q}: more than 5 strips beside the tablet`);
        const mx = Math.max(1, ...rows.map(([t]) => tw(t, true))), fs = Math.min(44, Math.floor(1060 / (0.9 * mx))); if (fs < 30) throw new Error(`${cid} line ${w.q}: a strip would be set at ${fs} px (shorten it)`);
        const tab = annal(`${id}-t`, { x: 150, y: 132, w: 400, rowH: 34, lit: p.on || [], label: p.label || "" });
        const T = rows.map(([, i], k) => at(i, 0.5 + k * 0.3));
        blk(id, a0, a1, `      <div id="${id}-a" class="fx-an"><svg class="fx-an-svg" viewBox="0 0 1920 1080"><defs>${ANNAL_DEFS}</defs>${tab.svg}</svg>
        <div class="fx-an-r">${p.kk ? `<div id="${id}-k" class="fx-k">${esc(p.kk)}</div><div id="${id}-r" class="fx-rule"></div>` : ""}
${rows.map(([t, , cls = ""], k) => `          <div id="${id}-w${k}" class="fx-an-row ${cls}" style="font-size: ${cls === "ours" ? fs - 2 : fs}px">${esc(t)}</div>`).join("\n")}
        </div></div>`, tr);
        js += `      tl.fromTo("#${id}-a", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, ${r(a0 + 0.1)});\n` + (p.kk ? fin(`#${id}-k`, a0 + 0.3) + `      tl.fromTo("#${id}-r", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.4)});\n` : "") +
          (p.lit || []).map(([row, i], k) => { const t = at(i, 0.5 + k * 0.25); snd("click-soft", t, 0.16); return `      tl.fromTo("#${id}-t-h${row}", { opacity: 0 }, { opacity: 0.95, duration: 0.3, ease: "power2.out" }, ${r(t)});\n`; }).join("") +
          rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "x: -20|x: 0", 0.35)).join("") + fout(`#${id}-a`, a1);
        snd("whoosh-short", a0 + 0.1, 0.07);
      } else if (kind === "shaft") { // NEW in EP46: a section through the ground, drawn to scale: the shaft of 18 cubits (about 9 m), a three-storey house standing in it
        const GY = 300, M = 46, D9 = 9 * M, X0 = 770, X1 = 1150, BY = GY + D9, rnd = (() => { let q = 4646; return () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; }; })();
        const [ta, tb, tc] = [at(p.at[0], 0.4), at(p.at[1], 1.2), at(p.at[2], 2.0)];
        const BANDS = [["#a9814f", 70], ["#b98f5c", 95], ["#94683c", 60], ["#c19a66", 110], ["#8a6238", 79]]; let y = GY, earth = "";
        for (const [c, h] of BANDS) { earth += `<rect x="560" y="${y}" width="800" height="${h}" fill="${c}"/>`; for (let yy = y + 12; yy < y + h; yy += 13) { let d = ""; for (let xx = 562 + rnd() * 40; xx < 1330; xx += 46 + rnd() * 30) d += `M${xx.toFixed(0)} ${yy}h${(20 + rnd() * 16).toFixed(0)}`; earth += `<path d="${d}" stroke="#4a2e17" stroke-width="1.5" opacity="0.28"/>`; } y += h; }
        earth += `<rect x="560" y="${BY}" width="800" height="46" fill="#5b3a22"/>` + Array.from({ length: 17 }, (_, k) => `<rect x="${564 + k * 48}" y="${BY + 4}" width="44" height="17" fill="#7a4a2a" stroke="#2e1a0c" stroke-width="1.5"/><rect x="${540 + k * 48}" y="${BY + 25}" width="44" height="17" fill="#74462a" stroke="#2e1a0c" stroke-width="1.5"/>`).join("");
        let ticks = ""; for (let k = 0; k <= 18; k++) ticks += `<line x1="${X0 - (k % 6 === 0 ? 34 : 20)}" y1="${(GY + (k * D9) / 18).toFixed(1)}" x2="${X0 - 6}" y2="${(GY + (k * D9) / 18).toFixed(1)}" stroke="${L.cream}" stroke-width="${k % 6 === 0 ? 4 : 2.5}"/>`;
        const FL = D9 / 3, HX0 = X0 + 70, HX1 = X1 - 70; let house = `<rect x="${HX0}" y="${GY + 6}" width="${HX1 - HX0}" height="${D9 - 6}" fill="rgba(246,236,214,0.08)" stroke="${L.cream}" stroke-width="4" stroke-dasharray="14 9"/>`;
        for (let f = 0; f < 3; f++) { house += `<line x1="${HX0}" y1="${(GY + f * FL).toFixed(1)}" x2="${HX1}" y2="${(GY + f * FL).toFixed(1)}" stroke="${L.cream}" stroke-width="3" stroke-dasharray="14 9"/>`; for (let wx = 0; wx < 3; wx++) house += `<rect x="${HX0 + 30 + wx * 74}" y="${(GY + f * FL + 44).toFixed(1)}" width="38" height="56" fill="none" stroke="${L.cream}" stroke-width="3"/>`; }
        const man = (x) => `<g fill="${L.cream}"><circle cx="${x}" cy="${GY - 71}" r="8"/><rect x="${x - 8}" y="${GY - 61}" width="16" height="36" rx="5"/><rect x="${x - 7}" y="${GY - 27}" width="6" height="27"/><rect x="${x + 1}" y="${GY - 27}" width="6" height="27"/></g>`; // 1.7 m at this scale
        blk(id, a0, a1, `      <svg id="${id}-s" class="fx-svg" viewBox="0 0 1920 1080"><defs><clipPath id="${id}-cl"><rect x="560" y="${GY - 130}" width="800" height="${D9 + 176 + 130}" rx="10"/></clipPath></defs>
        <g clip-path="url(#${id}-cl)">${earth}<line x1="560" y1="${GY}" x2="1360" y2="${GY}" stroke="${L.umber}" stroke-width="6"/>
        <rect x="560" y="${GY - 120}" width="130" height="120" fill="#b98f5c" stroke="#4a2e17" stroke-width="3"/><rect x="1200" y="${GY - 92}" width="160" height="92" fill="#b98f5c" stroke="#4a2e17" stroke-width="3"/>${man(724)}
        <rect x="${X0}" y="${GY}" width="${X1 - X0}" height="${D9}" fill="${L.lapis2}"/><rect id="${id}-cv" x="${X0}" y="${GY}" width="${X1 - X0}" height="${D9}" fill="#a9814f"/>
        <rect id="${id}-f" x="${X0}" y="${BY}" width="${X1 - X0}" height="46" fill="none" stroke="${L.gold}" stroke-width="6" opacity="0"/></g>
        <g id="${id}-t" opacity="0">${ticks}<line x1="${X0 - 6}" y1="${GY}" x2="${X0 - 6}" y2="${BY}" stroke="${L.cream}" stroke-width="3"/></g>
        <g id="${id}-a" opacity="0">${TXT(520, GY + D9 / 2 - 10, p.w[0], 96, L.gold, { a: "end", w: 700 })}</g>
        <g id="${id}-b" opacity="0">${TXT(520, GY + D9 / 2 + 62, p.w[1], 46, L.cream, { a: "end" })}</g>
        <g id="${id}-h" opacity="0">${house}</g>
        <g id="${id}-c" opacity="0">${p.w.slice(2).map((t, k, A) => TXT(1400, GY + D9 / 2 - 40 + k * 68, t, 50, k === A.length - 1 ? L.gold : L.cream, k === A.length - 1 ? { w: 700 } : {})).join("")}</g></svg>`, 2);
        js += fin(`#${id}-s`, a0 + 0.1) + `      tl.fromTo("#${id}-cv", { scaleY: 1 }, { scaleY: 0, transformOrigin: "50% 100%", duration: ${r(Math.max(1.2, tb - ta + 0.6))}, ease: "power1.inOut" }, ${r(ta)});\n` + fin(`#${id}-t`, ta + 0.2) + fin(`#${id}-a`, ta + 0.1, "x: 20|x: 0") + fin(`#${id}-b`, tb, "x: 20|x: 0") +
          `      tl.fromTo("#${id}-f", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${r(tb + 0.7)});\n` + fin(`#${id}-h`, tc, "", 0.6) + fin(`#${id}-c`, tc + 0.2, "x: -20|x: 0") + fout(`#${id}-s`, a1);
        snd("whoosh-short", ta, 0.07); snd("pop", tc, 0.08);
      } else throw new Error(`${cid} line ${w.q}: no plate kind ${kind}`);
    }

    // ── number card
    const STATS = fx.stat ? (Array.isArray(fx.stat[0]) ? fx.stat : [fx.stat]) : []; // one card, or several in turn: each leaves when the next arrives
    for (let si = 0; si < STATS.length; si++) {
      if (si && typeof STATS[si][3] === "number" && !(STATS[si][3] > STATS[si - 1][3])) throw new Error(`${cid} line ${w.q}: number cards of a list must arrive at later sentences (card ${si})`);
      const [big, lab, src = "", at_, until, side] = STATS[si], id = `x${++n}s${si}`, s0 = Math.max(t0, U(w, at_ ?? w.a.un.length - 1) - 0.05);
      const s1 = Math.min(si + 1 < STATS.length ? U(w, STATS[si + 1][3]) - 0.15 : tE, until != null ? U(w, until) - 0.2 : 1e9);
      stills.push([r(s1 - 0.4), `q${w.q} stat ${big}`]);
      if (s1 - s0 < 1.0) throw new Error(`${cid} line ${w.q}: number card ${big} shorter than 1 s`);
      const bw = WREAL.stat?.[big] ?? tw(big) * 104, bpx = bw > STAT_MAX ? Math.floor(108 * STAT_MAX / bw) : 108; // a value too wide for the frame is set smaller
      if (bpx < 88) throw new Error(`${cid} line ${w.q}: number card "${big}" would be set at ${bpx} px: shorten the value, put the rest in the label`);
      css += `
    #${id}-c { position: absolute; ${side === "r" ? "right: 64px; text-align: right;" : "left: 64px;"} top: 150px; padding: 10px 40px 16px 34px; background: linear-gradient(175deg, rgba(34,74,150,0.95) 0%, rgba(14,36,84,0.96) 100%); border: 3px solid ${L.gold}; border-radius: 4px; box-shadow: 0 10px 40px rgba(0,0,0,0.6), inset 0 2px 0 rgba(255,255,255,0.2); opacity: 0; }
    #${id}-b { font: 600 ${bpx}px/1.2 "NK Oswald", "NK Anek Tamil", sans-serif; color: ${L.gold}; white-space: nowrap;${/[\u0B80-\u0BFF]/.test(big) ? " padding-bottom: 14px;" : ""} }
    #${id}-l { font: 600 34px/1.4 "NK Anek Tamil", "NK Sans Tamil", sans-serif; color: ${L.cream}; white-space: nowrap; }
    #${id}-s { margin-top: 4px; font: 500 25px/1.4 "NK Anek Tamil", "NK Sans Tamil", sans-serif; color: ${L.dim}; white-space: nowrap; }`;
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

/** Year card background: the glazed-brick wall. */
export function cardBg() {
  return { css: `\n    #k-wall { position: absolute; inset: 0; ${WALL} }\n    #k-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 42% 46%, rgba(12,31,67,0.1) 0%, rgba(3,8,20,0.86) 100%); }`, html: `      <div id="k-wall"></div>\n      <div id="k-shade"></div>\n`, js: "" };
}
