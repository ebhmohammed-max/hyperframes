// EP54 (the shaft, film/look.mjs): a full plate is cut in the rock (lamp-black ground, linen letters, the figure it is about in fired clay);
// a label over the picture is a black card with a gold edge; words WRITTEN at the time (kind page) stand in ink on a clay sherd; faience = ours.
// Year label top LEFT of the picture; chips inside the free part of the picture (1,620 px, left of the shaft rail). Nothing is tilted.
// EP53 (the fork board, film/look.mjs): a full plate takes the whole board (cream, figures in ink); a label over the picture is a cream card with a hard shadow;
// vermilion = on record and the figure a plate is about, cobalt = ours. Year label top LEFT of the picture, chips inside the picture (1500 px).
// EP52 (the dark room, film/look.mjs): light on dark glass; verdigris = read on the machine and the figure a plate is about, bronze = ours.
// (EP49, the key ring, film/look.mjs.) The kinds route and nail (EP48) and thermo, peak, veil (EP47) are kept but not used.
// (The comment below is EP47's description of the grammar; in this film: leather tag = a text of the time, verdigris = ours, brass = the key.)
// EP47 picture language beyond the pictures themselves. One layer ("gfx", between the pictures and the running head), filled only
// where a script line asks for it in script/fx_table.mjs. THE LOOK IS NEW IN THIS FILM ("the weather register", film/look.mjs):
//   a paper slip with serif type = a text of the time (a quotation, a newspaper line, a register entry);
//   blue pencil (a pale blue card, sans type) = what is ours (a list we made, a number we worked out);
//   ink set straight on the page = a full plate: the print under it fades to a ghost, nothing is darkened;
//   vermilion = the figure a plate is about, and everything that belongs to the mountain.
// Kinds (the grammar of EP39–EP46, redrawn):
//   year   { y, sub?, from?, until? }            a date: a paper label, top right, over the print
//   stat   [big, label, source, at?, until?]     a count or a measure: a blue-pencil card on the left, over the print; or a list in turn
//   pair   { a: [big, label], b: [big, label], at: [i, j], kk?, … }   two figures weighed against each other, side by side
//   page   { kk, rows: [[text, at?, "no" | "yes" | "hl" | ""], …], … }   words WRITTEN at the time, line by line: a paper slip with ruled rows
//   quote  { t, src, … }                         one sentence of the time, large, in serif, on the page
//   term   { w, kk?, m?, at?, mat?, … }          a word or a name that the line explains: the word alone, large, its meaning under it
//   doc    { kk, rows: [[text, at?, cls?], …], foot?, … }            OUR list, point by point, with a blue-pencil rule (cls: hi, red, dim)
//   chips  { w: [words], at | ats: [i, …], dim?, … }   single words lifted out of the line, each on a small paper label
//   cols   { c: [[year, figure, value, at, at of figure], …], kk? }   counts on one zero-based scale
//   thermo { w: [[day, reading], …], at: [i, …], lo, hi, freeze }      NEW in EP47: a thermometer; the column falls from reading to reading
//   peak   { w: [height before, height after, share lost], at: [i, j, k], h: [before, after] }   NEW: the mountain before and after, heights to scale
//   veil   { w: [ash, how long, sulfur, how long], at: [i, j, k, l] }   NEW: ash falls, the sulfur veil stays and turns sunlight back (a diagram)
//   dots                                         counts at one scale (EP43; kept, not used)
// A line lists its plates in `p: [ { k: kind, … }, … ]`; from / until = sentence of the line where a plate comes and goes (default: the
// whole line); `over: s` lets a plate run s seconds into the next line and `track: n` gives it a track of its own.
// PLATE RULE: every word and figure on a plate is said by the voice in that line.
// Handled in film/gen.mjs: reuse [names], after [names], cuts [sentences].
import { r, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { tw, L, WIN, PAPER, SLIP, OURS, SHERD, PLEX } from "./look.mjs";
import { readFileSync, existsSync } from "node:fs";
// Real widths in px of the number-card values (at 108 px) and of the chips (at 66 px), measured in the browser by tools/statwidth.mjs
// (16 Dec 2026: the rough letter counts let the cards of N60 line 1 and N65 line 2 run off the right edge). Run that tool after any
// change of a card or a chip in script/fx_table.mjs; a text that is not in the file falls back on the rough count.
const WPATH = new URL("../tools/statwidth.json", import.meta.url), WREAL = existsSync(WPATH) ? JSON.parse(readFileSync(WPATH, "utf8")) : { stat: {}, chip: {} };
const STAT_MAX = 1640; // widest value of a number card: 96 + 34 px before it, 40 px after it, right edge inside the print

export const K = { ink: L.ink, dim: L.dim, mint: L.blue, blue: L.blueHi, red: L.red, deep: L.paper }; // ink, blue pencil (the accent of our own figures), pale blue, vermilion, the page
export const FULL = () => false; // no graphic of this film takes the pictures away from a line: they run on, as a ghost, under a plate
const DIMS = new Set(["doc", "page", "quote", "pair", "term", "dots", "cols", "thermo", "peak", "veil", "route", "nail"]), TRACK = { year: 3, chips: 5 };

export function buildFx({ cid, win, lead, D }) {
  const SER = `"NK Serif Tamil", "NK Sans Tamil", serif`, SAN = `"NK Serif Tamil", "NK Sans Tamil", serif`, NUM = `"NK Plex Mono", "NK Serif Tamil", monospace` /* EP48: the Cormorant figures are old-style (1 reads as I); the table sets every figure in the sans */;
  let css = `    ${FONTS.serifTa}\n    ${FONTS.sansTa}\n    ${PLEX}\n    ${FONTS.corm}
    .fxb { position: absolute; inset: 0; font-variant-numeric: lining-nums; }
    .fx-dim { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; background: rgba(22,17,13,0.965); opacity: 0; } /* EP52: a full plate darkens the whole picture, which stays as a ghost */
    .fx-doc { position: absolute; left: 180px; top: 164px; width: 1560px; }
    .fx-glz { padding: 6px 20px 10px 44px; border-left: 12px solid ${L.blue}; }
    .fx-k { font: 700 31px/1.5 ${SAN}; letter-spacing: 0.04em; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    .fx-rule { margin: 8px 0 18px 0; width: 300px; height: 3px; background: ${L.blue}; transform-origin: 0% 50%; }
    .fx-row { font: 700 45px/1.52 ${SAN}; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    .fx-row.hi { color: ${L.red}; } .fx-row.red { color: ${L.red}; } .fx-row.dim { color: ${L.dim}; font-weight: 500; }
    .fx-foot { margin-top: 18px; font: 500 25px/1.5 ${SAN}; color: ${L.dim}; white-space: nowrap; opacity: 0; }
    .fx-q { position: absolute; left: 0; top: 122px; width: 1920px; height: 700px; display: flex; justify-content: center; align-items: center; }
    .fx-qtab { position: relative; max-width: 1380px; padding: 30px 60px 26px 96px; }
    .fx-qm { position: absolute; left: 6px; top: 0px; font: 600 190px/1 "NK Cormorant", serif; color: ${L.red}; opacity: 0; }
    .fx-qt { display: block; font: 700 50px/1.55 ${SAN}; color: ${L.ink}; text-wrap: balance; opacity: 0; }
    .fx-qs { margin-top: 22px; padding-top: 14px; border-top: 2px solid ${L.faint}; font: 600 30px/1.5 ${SAN}; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    .fx-pair { position: absolute; left: 260px; top: 210px; width: 1400px; height: 500px; }
    .fx-pk { position: absolute; left: 0; top: 0; width: 1400px; text-align: center; font: 600 30px/1.5 ${SAN}; letter-spacing: 0.05em; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    .fx-pa, .fx-pb { position: absolute; top: 84px; width: 640px; text-align: center; padding: 18px 0 26px 0; opacity: 0; }
    .fx-pa { left: 0; } .fx-pb { left: 760px; }
    .fx-pn { font: 500 190px/1.2 ${NUM}; font-variant-numeric: lining-nums; white-space: nowrap; }
    .fx-pa .fx-pn { color: ${L.ink}; } .fx-pb .fx-pn { color: ${L.red}; }
    .fx-pl { margin-top: 12px; font: 600 36px/1.5 ${SAN}; white-space: nowrap; color: ${L.ink2}; }
    .fx-pv { position: absolute; left: 699px; top: 130px; width: 2px; height: 240px; background: ${L.ink}; transform-origin: 50% 0%; }
    .fx-page { position: absolute; left: 960px; top: 146px; width: max-content; min-width: 820px; max-width: 1560px; padding: 26px 60px 36px 60px; ${SHERD} transform-origin: 50% 50%; opacity: 0; }
    .fx-pgk { font: 700 29px/1.5 ${SAN}; letter-spacing: 0.03em; color: ${L.clayInk}; opacity: 0.82; white-space: nowrap; padding-bottom: 8px; margin-bottom: 6px; border-bottom: 3px double ${L.clayInk}; }
    .fx-pgr { display: flex; align-items: center; gap: 18px; padding: 5px 0; border-bottom: 1.5px solid rgba(23,15,10,0.32); font: 700 46px/1.5 ${SER}; color: ${L.clayInk}; white-space: nowrap; opacity: 0; }
    .fx-pgr svg { flex: none; }
    .fx-term { position: absolute; left: 160px; top: 236px; width: 1600px; text-align: center; }
    .fx-tk { font: 600 31px/1.5 ${SAN}; letter-spacing: 0.08em; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    .fx-tw { display: inline-block; padding: 0 12px 10px 12px; font: 700 94px/1.45 ${SAN}; color: ${L.ink}; white-space: nowrap; }
    .fx-tr { margin: 6px auto 20px auto; width: 260px; height: 4px; background: ${L.red}; transform-origin: 50% 50%; }
    .fx-tm { font: 600 46px/1.5 ${SAN}; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    .fx-yr { position: absolute; left: 48px; top: 44px; text-align: left; padding: 0 30px 10px 30px; ${SLIP} opacity: 0; }
    .fx-yn { font: 500 96px/1.36 ${NUM}; letter-spacing: 0.01em; color: ${L.ink}; white-space: nowrap; }
    .fx-ye { font: 700 52px/1 ${SAN}; letter-spacing: 0; color: ${L.ink2}; padding-right: 20px; }
    .fx-yb { margin: 0; width: 100%; height: 6px; background: ${L.red}; transform-origin: 0% 50%; }
    .fx-ys { margin-top: 8px; font: 700 31px/1.4 ${SAN}; color: ${L.ink2}; white-space: nowrap; }
    .fx-chs { position: absolute; left: 60px; top: 250px; width: 1620px; text-align: center; }
    .fx-chs.wide { left: 130px; top: 300px; width: 1660px; }
    .fx-chs.low { top: 612px; left: 60px; text-align: left; } /* EP51: low = small slips in a row under the drawn stone (or under the subject of a picture), left of the still's note */
    .fx-chs.low .fx-ch { font-size: 36px; margin: 6px 9px; padding: 5px 22px 6px 20px; }
    .fx-ch { display: inline-block; margin: 8px 16px; padding: 8px 34px 10px 30px; ${SLIP} font: 700 46px/1.46 ${SAN}; color: ${L.ink}; white-space: normal; max-width: 1320px; opacity: 0; }
    .fx-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }
    .fx-hl { background-image: linear-gradient(transparent 52%, rgba(240,115,63,0.3) 52%, rgba(240,115,63,0.3) 94%, transparent 94%); background-repeat: no-repeat; background-size: 0% 100%; padding: 0 4px; }
    .fx-dots { position: absolute; left: 130px; top: 150px; width: 1660px; height: 680px; }
    .fx-da { position: absolute; left: 0; top: 0; width: 380px; } .fx-db { position: absolute; left: 420px; top: 0; width: 1240px; }
    .fx-dl { font: 600 44px/1.4 ${SAN}; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    .fx-dn { font: 600 124px/1.12 ${NUM}; font-variant-numeric: lining-nums; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    .fx-d1 { position: absolute; left: 6px; top: 244px; width: 7px; height: 7px; border-radius: 50%; background: ${K.mint}; opacity: 0; }
    .fx-d1r { position: absolute; left: -11.5px; top: 226.5px; width: 38px; height: 38px; border-radius: 50%; border: 2.5px solid ${K.mint}; opacity: 0; }
    .fx-df { position: absolute; left: 420px; background-image: radial-gradient(circle at 50% 50%, ${K.mint} 0, ${K.mint} 3.3px, rgba(35,95,124,0) 3.9px); }`;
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
  const TXT = (x, y, t, size, fill, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "start"}" font-family="${o.serif ? "NK Serif Tamil, NK Sans Tamil, serif" : "NK Serif Tamil, NK Sans Tamil, serif"}" font-weight="${o.w || 600}" font-size="${size}" fill="${fill}"${o.id ? ` id="${o.id}"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}>${esc(t)}</text>`;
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
      if (DIMS.has(kind) || p.dim) spans.push([a0, a1, !!p.deep]); // `dim: true` on a chips plate: the picture goes dark under it (chips that lay on the town names of a map, tools/chipmap.mjs, 17 Dec 2026)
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
        js += `      tl.fromTo("#${id}-g", { opacity: 0, xPercent: -50, y: 70, rotation: 0 }, { opacity: 1, xPercent: -50, y: 0, rotation: 0, duration: 0.6, ease: "power3.out" }, ${r(a0 + 0.1)});\n` +
          p.rows.map((_, k) => fin(`#${id}-w${k}`, T[k], "", 0.35)).join("") + p.rows.map(([, , m], k) => m === "hl" ? `      tl.to("#${id}-h${k}", { backgroundSize: "100% 100%", duration: 0.7, ease: "power1.inOut" }, ${r(Math.min(a1 - 0.9, T[k] + 0.45))});\n` : "").join("") + `      tl.to("#${id}-g", { opacity: 0, y: -30, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
        snd("whoosh-short", a0 + 0.1, 0.07);
      } else if (kind === "quote") {
        if ([...(p.src || "")].length > 90) throw new Error(`quote source line over 90 letters: ${p.src}`);
        const len = [...p.t].length, fs = len <= 70 ? 58 : len <= 120 ? 52 : len <= 170 ? 46 : 40;
        blk(id, a0, a1, `      <div id="${id}-q" class="fx-q"><div id="${id}-b" class="fx-qtab"><div id="${id}-m" class="fx-qm">“</div><div id="${id}-t" class="fx-qt" style="font-size: ${fs}px">${esc(p.t)}</div><div id="${id}-s" class="fx-qs">${esc(p.src)}</div></div></div>`, 2);
        js += fin(`#${id}-b`, a0 + 0.05, "y: 40, rotation: -1.2|y: 0, rotation: 0", 0.5) + fin(`#${id}-m`, a0 + 0.3, "", 0.3) + fin(`#${id}-t`, a0 + 0.4, "", 0.6) + fin(`#${id}-s`, a0 + 1.1) + fout(`#${id}-q`, a1);
      } else if (kind === "pair") {
        const pn = Math.max(tw(p.a[0], true), tw(p.b[0], true)), pf = Math.min(190, Math.floor(640 / pn)); // both the same size, each inside its 640 px half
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
        js += `      tl.fromTo("#${id}-y", { opacity: 0, x: -90 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, ${r(a0 + 0.05)});
      tl.fromTo("#${id}-b", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.2)});
      tl.to("#${id}-y", { opacity: 0, x: -40, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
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
          const wide = WREAL.chip?.[t] != null ? WREAL.chip[t] > 1240 : CU(t) > (p.low ? 26 : 19); // 1,462 px: the text room of a chip that may be 1,540 px wide
          if (!wide || !t.includes(" ")) { CW.push(t); TC_.push(TC0[k]); return; }
          const ws = t.split(" "); let best = 1, bd = 1e9;
          for (let i = 1; i < ws.length; i++) { const d = Math.abs(CU(ws.slice(0, i).join(" ")) - CU(ws.slice(i).join(" "))); if (d < bd) { bd = d; best = i; } }
          CW.push(ws.slice(0, best).join(" "), ws.slice(best).join(" ")); TC_.push(TC0[k], TC0[k] + 0.25);
        });
        blk(id, a0, a1, `      <div id="${id}-c" class="fx-chs${p.low ? " low" : ""}${p.dim ? " wide" : ""}">${CW.map((t, k) => `<span id="${id}-c${k}" class="fx-ch" style="transform: rotate(0deg)">${esc(t)}</span>`).join("")}</div>`, 5);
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
          s_ += `<rect id="${id}-b${k}" x="${r(cx - CW / 2)}" y="${r(BASE - h)}" width="${CW}" height="${h}" fill="${(p.hi ?? N_ - 1) === k ? K.red : K.ink}" opacity="1"/>` +
            TXT(cx, r(BASE - h - 22), fig, 76, K.ink, { a: "middle", id: `${id}-v${k}`, op: 0 }).replace('NK Serif Tamil, NK Sans Tamil', 'NK Plex Mono, NK Serif Tamil') + TXT(cx, BASE + 58, yr, 50, K.mint, { a: "middle", id: `${id}-y${k}`, op: 0 }).replace('NK Serif Tamil, NK Sans Tamil', 'NK Plex Mono, NK Serif Tamil');
          j_ += `      tl.fromTo("#${id}-b${k}", { scaleY: 0, svgOrigin: "${cx} ${BASE}" }, { scaleY: 1, duration: 0.7, ease: "power3.out" }, ${r(t)});\n` + fin(`#${id}-y${k}`, t, "", 0.3) + fin(`#${id}-v${k}`, tv, "", 0.35);
          snd("click-soft", t, 0.16);
        });
        blk(id, a0, a1, `      <svg id="${id}-t" class="fx-svg" viewBox="0 0 1920 1080">${s_}</svg>`, 2);
        js += fin(`#${id}-t`, a0 + 0.1, "", 0.4) + j_ + fout(`#${id}-t`, a1);
      } else if (kind === "route") { // NEW in EP48: the last day and a half as heights. The points are the pollen findings; the straight lines between them are OURS (the path is not known).
        // p.pts: [[hours before death, metres, height label, at, time label], …] · p.sum: [text, at] · p.kk: heading. Plate rule, one exception: the heights and hours were said in the three lines before this one.
        const X0 = 560, X1 = 1560, Y0 = 330, Y1 = 680, H0 = p.lo ?? 500, H1 = p.hi ?? 3500, TT = p.pts[0][0];
        const xx = (h) => X0 + ((TT - h) / TT) * (X1 - X0), yy = (m) => Y1 - ((m - H0) / (H1 - H0)) * (Y1 - Y0);
        const T = p.pts.map((q, k) => at(q[3], 0.5 + k * 0.7)); for (let k = 1; k < T.length; k++) T[k] = Math.max(T[k], T[k - 1] + 0.9);
        let g_ = "", j_ = "";
        for (let m = 1000; m <= 3000; m += 1000) g_ += `<line x1="${X0 - 180}" y1="${yy(m).toFixed(1)}" x2="${X1 + 200}" y2="${yy(m).toFixed(1)}" stroke="${L.faint}" stroke-width="1.5" stroke-dasharray="4 10"/>` + TXT(X0 - 200, r(yy(m) + 12), `${m / 1000},000 மீ.`, 32, L.dim, { a: "end", w: 500 });
        p.pts.forEach(([h, m, lab, , tl_], k) => { const x = xx(h), y = yy(m), last = k === p.pts.length - 1, low = k > 0 && !last && m < p.pts[k - 1][1], col = last ? L.red : L.ink;
          if (k) { const px_ = xx(p.pts[k - 1][0]), py_ = yy(p.pts[k - 1][1]), len = Math.hypot(x - px_, y - py_);
            g_ += `<line id="${id}-s${k}" x1="${px_.toFixed(1)}" y1="${py_.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${L.blue}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${len.toFixed(1)}"/>`;
            j_ += `      tl.to("#${id}-s${k}", { attr: { "stroke-dashoffset": 0 }, duration: 0.8, ease: "power1.inOut" }, ${r(T[k] - 0.8)});\n`; }
          g_ += `<g id="${id}-p${k}" opacity="0"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="${L.paper}" stroke="${col}" stroke-width="4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${col}"/>` +
            TXT(r(x), r(low ? y + 78 : y - 40), lab, 54, col, { a: "middle" }) + `<line x1="${x.toFixed(1)}" y1="${(y + (low ? 96 : 24)).toFixed(1)}" x2="${x.toFixed(1)}" y2="${Y1 + 44}" stroke="${L.faint}" stroke-width="1.5"/>` + TXT(r(x), Y1 + 84, tl_, 32, L.ink2, { a: "middle", w: 500 }) + `</g>`;
          j_ += fin(`#${id}-p${k}`, T[k], "", 0.4); snd("click-soft", T[k], 0.14); });
        const ts = p.sum ? at(p.sum[1], 2.6) : 0;
        if (p.sum) { g_ += TXT(960, Y1 + 168, p.sum[0], 46, L.red, { a: "middle", id: `${id}-sum`, op: 0 }); j_ += fin(`#${id}-sum`, Math.max(ts, T.at(-1) + 0.6), "", 0.45); }
        if (p.kk) g_ += TXT(960, 190, p.kk, 31, L.blue, { w: 600, a: "middle" });
        blk(id, a0, a1, `      <svg id="${id}-r" class="fx-svg" viewBox="0 0 1920 1080"><line x1="${X0 - 180}" y1="${Y1 + 44}" x2="${X1 + 200}" y2="${Y1 + 44}" stroke="${L.ink}" stroke-width="2.5"/>${g_}</svg>`, 2);
        js += fin(`#${id}-r`, a0 + 0.1, "", 0.4) + j_ + fout(`#${id}-r`, a1);
        stills.push([r(T[1] + 0.5), `q${w.q} route mid`]);
      } else if (kind === "nail") { // NEW in EP48: a fingernail as a clock. A DIAGRAM, not a picture of his nail: it grows from the root (left) to the tip (right), so a line further right is older.
        // p.w: [[weeks before death, label, at], …] · p.span: weeks the drawn nail holds · p.strong: [index, at] the line that turns ember · p.kk: heading
        const X0 = 500, X1 = 1420, YC = 500, HH = 150, span = p.span || 18, xw = (wk) => X0 + (wk / span) * (X1 - X0 - 70);
        const T = p.w.map((q, k) => at(q[2], 0.5 + k * 0.6)); for (let k = 1; k < T.length; k++) T[k] = Math.max(T[k], T[k - 1] + 0.6);
        let g_ = "", j_ = "";
        p.w.forEach(([wk, lab], k) => { const x = xw(wk), below = k % 2 === 1;
          g_ += `<g id="${id}-l${k}" opacity="0"><path id="${id}-c${k}" d="M${x.toFixed(1)} ${YC - HH + 12}Q${(x + 16).toFixed(1)} ${YC} ${x.toFixed(1)} ${YC + HH - 12}" fill="none" stroke="${L.ink}" stroke-width="6" stroke-linecap="round"/>` + TXT(r(x), below ? YC + HH + 66 : YC - HH - 30, lab, 46, L.ink, { a: "middle" }) + `</g>`;
          j_ += fin(`#${id}-l${k}`, T[k], "", 0.4); snd("click-soft", T[k], 0.14); });
        if (p.strong) { const ts = Math.max(at(p.strong[1], 2.4), T.at(-1) + 0.6); j_ += `      tl.to("#${id}-c${p.strong[0]}", { attr: { stroke: "${L.red}", "stroke-width": 13 }, duration: 0.5, ease: "power2.out" }, ${r(ts)});\n`; stills.push([r(ts + 0.8), `q${w.q} nail strong`]); }
        blk(id, a0, a1, `      <svg id="${id}-n" class="fx-svg" viewBox="0 0 1920 1080">${p.kk ? TXT(X0 - 60, 232, p.kk, 31, L.blue, { w: 600 }) : ""}
        <path d="M${X0} ${YC - HH}L${X1 - 170} ${YC - HH}Q${X1} ${YC - HH} ${X1} ${YC}Q${X1} ${YC + HH} ${X1 - 170} ${YC + HH}L${X0} ${YC + HH}Z" fill="${L.paperHi}" stroke="${L.ink}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M${X0} ${YC - HH}Q${X0 + 70} ${YC} ${X0} ${YC + HH}" fill="${L.wash}" stroke="${L.blue}" stroke-width="3"/>${g_}</svg>`, 2);
        js += fin(`#${id}-n`, a0 + 0.1, "", 0.4) + j_ + fout(`#${id}-n`, a1);
      } else if (kind === "thermo") { // NEW in EP47: a thermometer. The column stands at the first reading, then falls to each next one as it is said.
        const lo = p.lo ?? 20, hi = p.hi ?? 60, Y0 = 210, Y1 = 770, X = 620, yv = (v) => Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0), H = Y1 + 34 - Y0;
        const T = p.w.map((_, k) => at(p.at[k], 0.4 + k * 0.5)); for (let k = 1; k < T.length; k++) T[k] = Math.max(T[k], T[k - 1] + 0.7);
        let ticks = ""; for (let v = lo; v <= hi; v += 2) ticks += `<line x1="${X - 26}" y1="${yv(v).toFixed(1)}" x2="${X - (v % 10 === 0 ? 62 : 42)}" y2="${yv(v).toFixed(1)}" stroke="${L.ink}" stroke-width="${v % 10 === 0 ? 3.5 : 2}"/>`;
        const fy = yv(p.freeze ?? 32), S0 = (Y1 + 34 - yv(Number(p.w[0][1]))) / H;
        let lab = "", jl = "";
        p.w.forEach(([day, val], k) => { const y = yv(Number(val)), last = k === p.w.length - 1;
          lab += `<g id="${id}-l${k}" opacity="0"><line x1="${X + 26}" y1="${y.toFixed(1)}" x2="${X + 130}" y2="${y.toFixed(1)}" stroke="${last ? L.red : L.ink}" stroke-width="3"/>${TXT(X + 150, y + 22, val, 84, last ? L.red : L.ink, { w: 600 }).replace('NK Serif Tamil, NK Sans Tamil', 'NK Plex Mono, NK Serif Tamil')}${TXT(X + 270, y + 16, day, 46, L.ink2, {})}</g>`;
          jl += fin(`#${id}-l${k}`, T[k] + (k ? 0.5 : 0.1), "x: -16|x: 0", 0.35) + (k ? `      tl.to("#${id}-c", { scaleY: ${r((Y1 + 34 - y) / H)}, duration: 0.6, ease: "power2.inOut" }, ${r(T[k])});\n` : ""); snd("click-soft", T[k] + (k ? 0.5 : 0.1), 0.14); });
        // the freezing point: a blue line with a small ice crystal, no word (the word is not in the line). The line stops at the tube: carried on to the right it struck through a reading one degree away (33 against 32)
        const cx = X - 250, star = [0, 60, 120].map((a_) => `<line x1="${(cx - 22 * Math.cos((a_ * Math.PI) / 180)).toFixed(1)}" y1="${(fy - 22 * Math.sin((a_ * Math.PI) / 180)).toFixed(1)}" x2="${(cx + 22 * Math.cos((a_ * Math.PI) / 180)).toFixed(1)}" y2="${(fy + 22 * Math.sin((a_ * Math.PI) / 180)).toFixed(1)}" stroke="${L.blue}" stroke-width="4" stroke-linecap="round"/>`).join("");
        blk(id, a0, a1, `      <svg id="${id}-s" class="fx-svg" viewBox="0 0 1920 1080">
        <rect x="${X - 20}" y="${Y0 - 30}" width="40" height="${Y1 - Y0 + 60}" rx="20" fill="${L.paperHi}" stroke="${L.ink}" stroke-width="3.5"/><circle cx="${X}" cy="${Y1 + 52}" r="44" fill="${L.paperHi}" stroke="${L.ink}" stroke-width="3.5"/>
        <circle cx="${X}" cy="${Y1 + 52}" r="34" fill="${L.red}"/><rect id="${id}-c" x="${X - 10}" y="${Y0}" width="20" height="${H}" fill="${L.red}"/>
        ${ticks}<g id="${id}-f" opacity="0"><line x1="${cx + 40}" y1="${fy.toFixed(1)}" x2="${X - 24}" y2="${fy.toFixed(1)}" stroke="${L.blue}" stroke-width="3" stroke-dasharray="12 9"/>${star}</g>${lab}</svg>`, 2);
        js += fin(`#${id}-s`, a0 + 0.1) + `      tl.fromTo("#${id}-c", { scaleY: 0, svgOrigin: "${X} ${Y1 + 34}" }, { scaleY: ${r(S0)}, duration: 0.8, ease: "power2.out" }, ${r(Math.max(a0 + 0.2, T[0] - 0.7))});\n` + jl + fin(`#${id}-f`, T[1] - 0.1, "", 0.5) + fout(`#${id}-s`, a1);
        stills.push([r(T.at(-1) + 1.2), `q${w.q} thermo full`]);
      } else if (kind === "peak") { // NEW in EP47: the mountain before and after. Heights to scale (p.h, metres); the width is not to scale.
        const [h0, h1] = p.h, BY = 790, M = 0.132, CX = 960, HW = 450, y0 = BY - h0 * M, y1 = BY - h1 * M, hw1 = (HW * (y1 - y0)) / (BY - y0), dip = 80;
        const [ta, tb, tc] = [at(p.at[0], 0.4), at(p.at[1], 1.4), at(p.at[2], 2.4)];
        const low = `M${CX - HW} ${BY}L${(CX - hw1).toFixed(1)} ${y1.toFixed(1)}Q${CX - hw1 * 0.5} ${(y1 + dip * 0.5).toFixed(1)} ${CX} ${(y1 + dip).toFixed(1)}Q${CX + hw1 * 0.5} ${(y1 + dip * 0.5).toFixed(1)} ${(CX + hw1).toFixed(1)} ${y1.toFixed(1)}L${CX + HW} ${BY}Z`;
        const top = `M${(CX - hw1).toFixed(1)} ${y1.toFixed(1)}L${CX - 14} ${(y0 + 6).toFixed(1)}Q${CX} ${(y0 - 8).toFixed(1)} ${CX + 14} ${(y0 + 6).toFixed(1)}L${(CX + hw1).toFixed(1)} ${y1.toFixed(1)}Q${CX + hw1 * 0.5} ${(y1 + dip * 0.5).toFixed(1)} ${CX} ${(y1 + dip).toFixed(1)}Q${CX - hw1 * 0.5} ${(y1 + dip * 0.5).toFixed(1)} ${(CX - hw1).toFixed(1)} ${y1.toFixed(1)}Z`;
        const dimL = (x, ya, col) => `<line x1="${x}" y1="${ya.toFixed(1)}" x2="${x}" y2="${BY}" stroke="${col}" stroke-width="3.5"/><line x1="${x - 16}" y1="${ya.toFixed(1)}" x2="${x + 16}" y2="${ya.toFixed(1)}" stroke="${col}" stroke-width="3.5"/><line x1="${x - 16}" y1="${BY}" x2="${x + 16}" y2="${BY}" stroke="${col}" stroke-width="3.5"/>`;
        const NF = (t) => t.replace('NK Serif Tamil, NK Sans Tamil', 'NK Plex Mono, NK Serif Tamil');
        blk(id, a0, a1, `      <svg id="${id}-s" class="fx-svg" viewBox="0 0 1920 1080">
        <line x1="150" y1="${BY}" x2="1770" y2="${BY}" stroke="${L.blue}" stroke-width="4"/>
        <path d="${low}" fill="${L.ink2}"/><path id="${id}-t0" d="${top}" fill="${L.ink2}"/><path id="${id}-t1" d="${top}" fill="rgba(240,115,63,0.14)" stroke="${L.red}" stroke-width="3.5" stroke-dasharray="12 9" opacity="0"/>
        <g id="${id}-a" opacity="0">${dimL(430, y0, L.ink)}<line x1="446" y1="${y0.toFixed(1)}" x2="${CX - 20}" y2="${y0.toFixed(1)}" stroke="${L.ink}" stroke-width="2" stroke-dasharray="6 8"/>${NF(TXT(410, y0 + 110, p.w[0], 68, L.ink, { a: "end", w: 600 }))}</g>
        <g id="${id}-b" opacity="0">${dimL(1490, y1, L.red)}<line x1="${(CX + hw1 + 8).toFixed(1)}" y1="${y1.toFixed(1)}" x2="1474" y2="${y1.toFixed(1)}" stroke="${L.red}" stroke-width="2" stroke-dasharray="6 8"/>${NF(TXT(1512, y1 + 150, p.w[1], 84, L.red, { w: 600 }))}</g>
        <g id="${id}-c" opacity="0">${p.w[2].split("|").map((ln, i) => TXT(CX + 160, y0 + 66 + i * 62, ln, 50, L.red, { w: 600 })).join("")}</g></svg>`, 2);
        js += fin(`#${id}-s`, a0 + 0.1) + fin(`#${id}-a`, ta, "y: 14|y: 0") + `      tl.to("#${id}-t0", { opacity: 0, y: -26, duration: 0.5, ease: "power2.in" }, ${r(tb - 0.15)});\n` + fin(`#${id}-t1`, tb + 0.1, "", 0.5) + fin(`#${id}-b`, tb + 0.2, "y: 14|y: 0") + fin(`#${id}-c`, tc, "x: -16|x: 0") + fout(`#${id}-s`, a1);
        snd("impact-bass-2", tb - 0.1, 0.12); snd("pop", tc, 0.08);
        stills.push([r(tb - 0.5), `q${w.q} peak before`]);
      } else if (kind === "veil") { // NEW in EP47: a DIAGRAM, not a measurement. The ash falls back; the sulfur veil stays and turns some sunlight back.
        const C = [960, 2300], RE = 1560, RV = 1716, yOn = (R, x) => C[1] - Math.sqrt(R * R - (x - C[0]) ** 2), rnd = (() => { let q = 4747; return () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; }; })();
        const [t1, t2, t3, t4] = [at(p.at[0], 0.5), at(p.at[1], 1.2), at(p.at[2], 2.4), at(p.at[3], 3.6)];
        const arc = (R, xa, xb) => `M${xa} ${yOn(R, xa).toFixed(1)}A${R} ${R} 0 0 1 ${xb} ${yOn(R, xb).toFixed(1)}`;
        const VX = 1330, vy = yOn(RE, VX), vv = yOn(RV, VX);
        // sunlight: parallel rays from the upper left; each meets the veil, then the ground
        const dir = [0.56, 0.83], hit = (P, R) => { const ox = P[0] - C[0], oy = P[1] - C[1], b_ = ox * dir[0] + oy * dir[1], c_ = ox * ox + oy * oy - R * R, t = -b_ - Math.sqrt(b_ * b_ - c_); return [P[0] + dir[0] * t, P[1] + dir[1] * t]; };
        let rays = "", low = "", back = "";
        for (let k = 0; k < 5; k++) {
          const P = [250 + k * 120, 130], A = hit(P, RV), B = hit(P, RE), nx = (A[0] - C[0]) / RV, ny = (A[1] - C[1]) / RV, dn = dir[0] * nx + dir[1] * ny, rf = [dir[0] - 2 * dn * nx, dir[1] - 2 * dn * ny], E = [A[0] + rf[0] * 190, A[1] + rf[1] * 190];
          rays += `<line x1="${P[0]}" y1="${P[1]}" x2="${A[0].toFixed(1)}" y2="${A[1].toFixed(1)}" stroke="${L.ochre}" stroke-width="5" stroke-linecap="round"/>`;
          low += `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${L.ochre}" stroke-width="5" stroke-linecap="round"/>`;
          if (k % 2 === 0) { const an = Math.atan2(rf[1], rf[0]); back += `<path d="M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${E[0].toFixed(1)} ${E[1].toFixed(1)}M${(E[0] - 24 * Math.cos(an - 0.45)).toFixed(1)} ${(E[1] - 24 * Math.sin(an - 0.45)).toFixed(1)}L${E[0].toFixed(1)} ${E[1].toFixed(1)}L${(E[0] - 24 * Math.cos(an + 0.45)).toFixed(1)} ${(E[1] - 24 * Math.sin(an + 0.45)).toFixed(1)}" fill="none" stroke="${L.ochre}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 9"/>`; }
        }
        let ash = ""; for (let i = 0; i < 150; i++) { const x = VX + 30 + rnd() * 330, ya = yOn(RV, x) + 16, yb = yOn(RE, x) - 14; ash += `<circle cx="${x.toFixed(1)}" cy="${(ya + rnd() * (yb - ya) * 0.7).toFixed(1)}" r="${(2.5 + rnd() * 3.5).toFixed(1)}"/>`; }
        let drops = ""; for (let x = 170; x <= 1760; x += 15) { const y = yOn(RV, x); drops += `<circle cx="${x}" cy="${(y + (rnd() - 0.5) * 12).toFixed(1)}" r="${(2.6 + rnd() * 1.6).toFixed(1)}"/>`; }
        blk(id, a0, a1, `      <svg id="${id}-s" class="fx-svg" viewBox="0 0 1920 1080"><defs><clipPath id="${id}-cl"><rect x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}"/></clipPath><clipPath id="${id}-vc"><rect id="${id}-vr" x="${WIN.x}" y="${WIN.y}" width="${WIN.w}" height="${WIN.h}"/></clipPath></defs>
        <g clip-path="url(#${id}-cl)"><circle cx="${C[0]}" cy="${C[1]}" r="${RE}" fill="${L.ink2}"/><path d="${arc(RE, 61, 1859)}" fill="none" stroke="${L.ink}" stroke-width="5"/>
        <path d="M${VX - 46} ${(yOn(RE, VX - 46) + 3).toFixed(1)}L${VX - 8} ${(vy - 44).toFixed(1)}L${VX + 8} ${(vy - 44).toFixed(1)}L${VX + 46} ${(yOn(RE, VX + 46) + 3).toFixed(1)}Z" fill="${L.ink}"/>
        <path id="${id}-pl" d="M${VX} ${(vy - 44).toFixed(1)}C${VX - 14} ${(vy - 90).toFixed(1)} ${VX + 16} ${(vv + 50).toFixed(1)} ${VX} ${vv.toFixed(1)}" fill="none" stroke="${L.red}" stroke-width="12" stroke-linecap="round" opacity="0"/>
        <circle cx="250" cy="96" r="150" fill="${L.ochre}" opacity="0.16"/><g>${rays}</g><g id="${id}-lo">${low}</g><g id="${id}-bk" opacity="0">${back}</g>
        <g id="${id}-ash" fill="${L.ink2}" opacity="0">${ash}</g><g clip-path="url(#${id}-vc)"><g id="${id}-v" fill="${L.blue}">${drops}</g><path d="${arc(RV, 170, 1760)}" fill="none" stroke="${L.blue}" stroke-width="22" opacity="0.2"/></g></g>
        <g id="${id}-a1" opacity="0">${TXT(1400, 470, p.w[0], 56, L.ink, { w: 700 })}</g><g id="${id}-a2" opacity="0">${p.w[1].split("|").map((ln, i) => TXT(1400, 524 + i * 52, ln, 42, L.ink2, {})).join("")}</g>
        <g id="${id}-s1" opacity="0">${TXT(1190, 490, p.w[2], 56, L.blue, { w: 700 })}</g><g id="${id}-s2" opacity="0">${TXT(1190, 546, p.w[3], 42, L.blue, {})}</g></svg>`, 2);
        js += fin(`#${id}-s`, a0 + 0.1) + fin(`#${id}-pl`, a0 + 0.5, "", 0.6) + fin(`#${id}-ash`, t1 - 0.2, "", 0.5) + fin(`#${id}-a1`, t1) + fin(`#${id}-a2`, t2) +
          `      tl.to("#${id}-ash", { y: 96, opacity: 0.12, duration: 1.8, ease: "power1.in" }, ${r(t2 + 0.3)});
      tl.fromTo("#${id}-vr", { attr: { x: ${VX}, width: 0 } }, { attr: { x: ${WIN.x}, width: ${WIN.w} }, duration: 1.6, ease: "power2.out" }, ${r(t3 - 0.1)});\n` + fout(`#${id}-a1`, t3 - 0.1) + fout(`#${id}-a2`, t3 - 0.1) + fin(`#${id}-s1`, t3 + 0.2) + fin(`#${id}-s2`, t4) +
          `      tl.to("#${id}-lo", { opacity: 0.3, duration: 0.8, ease: "power1.inOut" }, ${r(t3 + 1.2)});\n` + fin(`#${id}-bk`, t3 + 1.3, "", 0.7) + fout(`#${id}-s`, a1);
        snd("whoosh-short", t3 - 0.1, 0.08);
        stills.push([r(t2 + 0.2), `q${w.q} veil ash`]);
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
    #${id}-c { position: absolute; ${side === "r" ? "right: 96px; text-align: right;" : "left: 96px;"} top: 124px; padding: 6px 40px 14px 34px; ${OURS} opacity: 0; }
    #${id}-b { font: 600 ${bpx}px/1.2 "NK Anek Tamil", "NK Sans Tamil", sans-serif; color: ${L.red}; white-space: nowrap;${/[\u0B80-\u0BFF]/.test(big) ? " padding-bottom: 14px;" : ""} }
    #${id}-l { font: 600 34px/1.4 "NK Anek Tamil", "NK Sans Tamil", sans-serif; color: ${L.ink}; white-space: nowrap; }
    #${id}-s { margin-top: 4px; font: 500 25px/1.4 "NK Anek Tamil", "NK Sans Tamil", sans-serif; color: ${L.dim}; white-space: nowrap; }`;
      blk(id, s0, s1, `      <div id="${id}-c"><div id="${id}-b">${esc(big)}</div><div id="${id}-l">${esc(lab)}</div>${src ? `<div id="${id}-s">${esc(src)}</div>` : ""}</div>`, 1);
      js += `      tl.fromTo("#${id}-c", { opacity: 0, x: ${side === "r" ? 40 : -40} }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, ${r(s0)});
      tl.to("#${id}-c", { opacity: 0, duration: 0.25, ease: "power2.in" }, ${r(s1 - 0.28)});\n`;
      snd("pop", s0 + 0.1, 0.1);
    }
  }
  // the darkening under the plates: one layer per run of plates (two plates less than 0.7 s apart share it, so the picture does not flash between them)
  const runs = [];
  // EP52: `deep: true` on a plate: the darkening is almost full (a plate over a drawn diagram that carries words of its own, which must not show through)
  for (const [a, b, deep] of spans.sort((x, y) => x[0] - y[0])) { const L = runs.at(-1); if (L && a - L[1] < 0.7) { L[1] = Math.max(L[1], b); L[2] = L[2] || deep; } else runs.push([a, b, deep]); }
  let dim = "";
  runs.forEach(([a, b, deep], k) => {
    // EP48 (20 Dec 2026): a plate on the LAST line left 0.7 s before the clip end and took the darkening with it, so the picture came
    // up bright for a moment before the table covered it (seen at the end of N01). Such a darkening now stays to the end of the clip.
    const last = b > D - 1.3; if (last) b = D - 0.02;
    dim += `    <div id="xd${k}" class="fxb clip" data-start="${r(a)}" data-duration="${r(b - a)}" data-track-index="0" data-layout-allow-overflow><div id="xd${k}-i" class="fx-dim"${deep ? ' style="background: rgb(242,234,216)"' : ""}></div></div>\n`;
    js += `      tl.fromTo("#xd${k}-i", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${r(a)});\n` + (last ? "" : `      tl.to("#xd${k}-i", { opacity: 0, duration: 0.35, ease: "power2.in" }, ${r(b - 0.36)});\n`);
  });
  html = dim + html;
  if (!html) html = `    <div id="x0" class="fxb clip" data-start="0" data-duration="0.1" data-track-index="1"></div>\n`;
  return { css, html, js, audio, stills, runs };
}

/** Part card background: the blank page. */
export function cardBg() {
  return { css: `\n    #k-wall { position: absolute; inset: 0; ${PAPER} }`, html: `      <div id="k-wall"></div>\n`, js: "" };
}
