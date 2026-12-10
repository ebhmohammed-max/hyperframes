// AW EP02 film generator — one narration clip → one HyperFrames composition in film/Nxx/.
//   node film/gen.mjs N01            → film/N01/ (index.html + compositions/pic|cap|ovl|gfx.html)
//   node film/gen.mjs N01 --to 5     → only lines q00..q05 (preview), fades out after the last one
// Inputs: script/lines.json, narration/align.json, shots/prompts.json, script/script.mjs.
// Pictures are read from assets/plates/NNN.jpg (shared/plates → out/img). Palette: deep navy
// ground, gold rules, cream cards (OUTLINE.md). Chapter card = the suspect/chapter card, no shelf.
import { mkdirSync, writeFileSync, readFileSync, existsSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, buildShots, rng, esc, sfx, FONTS, grain } from "./lib.mjs";
import { TAGS, CLIPS } from "../script/script.mjs";
import { buildFx, FULL } from "./fx.mjs";
import { boardHtml, boardJs, REG_CSS, SHEET_CSS, K } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const J = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const LINES = J("script/lines.json"), ALIGN = J("narration/align.json"), SHOTS = J("shots/prompts.json");

const C = { gold: "#e0c48a", cream: "#f2e8d5", navy: "rgba(26,23,18,0.9)", ink: "#100e0b",
  tag: { F: "#e0c48a", C: "#c1663d", T: "#7d9464", R: "#8d8271", O: "#4f8f8b" } };
const CARD = 4.4; // chapter card, silent

// Spoken weight of a piece of Sinhala text (syllables) — mirrors script/align.py:
// vowels U+0D85–0D94; consonants (U+0D9A–0DBA, U+0DC0–0DC6, U+0DC5) cost 0 when killed by the
// virama U+0DCA or when they follow virama+ZWJ (conjuncts like ්‍ර); digits cost 2.
function syl(t) {
  let n = 0; const cp = [...t];
  for (let i = 0; i < cp.length; i++) {
    const c = cp[i].codePointAt(0);
    if (c >= 0x0d85 && c <= 0x0d94) n += 1;
    else if ((c >= 0x0d9a && c <= 0x0dba) || (c >= 0x0dc0 && c <= 0x0dc6) || c === 0x0dc5) {
      if (i + 1 < cp.length && cp[i + 1] === "\u0dca") n += 0;
      else if (i >= 2 && cp[i - 2] === "\u0dca" && cp[i - 1] === "\u200d") n += 0;
      else n += 1;
    } else if (/[0-9]/.test(cp[i])) n += 2;
  }
  return Math.max(n, 0.6);
}
const units = (t) => t.split(/(?<=[.?!…])\s+/).map((s) => s.trim()).filter(Boolean);
/** Break one sentence into caption chunks of at most `max` characters, at commas first, then evenly by words. */
function chunks(t, max = 72) {
  if ([...t].length <= max) return [t];
  const parts = t.split(/(?<=,)\s+/);
  const out = [];
  for (const p of parts) {
    if ([...p].length <= max) { out.push(p); continue; }
    const ws = p.split(/\s+/), k = Math.ceil([...p].length / max), per = Math.ceil(ws.length / k);
    for (let i = 0; i < ws.length; i += per) out.push(ws.slice(i, i + per).join(" "));
  }
  for (let i = out.length - 1; i > 0; i--) if ([...out[i]].length < 12 && [...(out[i - 1] + out[i])].length <= max + 8) { out[i - 1] += " " + out[i]; out.splice(i, 1); }
  return out;
}

// Camera moves [scale, x, y] → [scale, x, y]; cycled with a seeded shuffle so neighbours differ.
const MOVES = [
  { o: "50% 50%", a: [1.06, 0, 0], b: [1.14, 0, 0] },
  { o: "50% 45%", a: [1.15, 0, 0], b: [1.07, 0, 0] },
  { o: "40% 50%", a: [1.12, 34, 0], b: [1.12, -34, 0] },
  { o: "60% 50%", a: [1.12, -34, 0], b: [1.12, 34, 0] },
  { o: "50% 60%", a: [1.1, 0, 18], b: [1.15, 0, -14] },
  { o: "35% 40%", a: [1.07, 0, 0], b: [1.17, 0, 0] },
  { o: "65% 55%", a: [1.17, 0, 0], b: [1.08, 0, 0] },
];
// A picture held longer than HOLD seconds is shown as two or three shots (wide, then closer crops).
const HOLD = 9.5;
// The picture runs in a 2.2:1 widescreen frame: black bars of BAR px top and bottom; the evidence
// tag sits inside the top bar, captions sit just above the bottom bar like film subtitles.
const BAR = 104;
const SHIFT = {}; // shot name → px down (filled in as pictures are reviewed)
const FRAME = {}; // shot name → own framing (filled in as pictures are reviewed)
const PUNCH = [
  { o: "34% 46%", a: [1.26, 0, 0], b: [1.33, 0, 0] },
  { o: "66% 52%", a: [1.33, 0, 0], b: [1.26, 0, 0] },
  { o: "50% 38%", a: [1.24, 0, 0], b: [1.31, 0, 0] },
];
const pad3 = (n) => String(n).padStart(3, "0");

export function build(cid, opt = {}) {
  const clip = CLIPS.find((c) => c.id === cid), ci = CLIPS.indexOf(clip);
  const AL = ALIGN[cid];
  let L = LINES.filter((l) => l.clip === cid);
  const partial = opt.to != null && opt.to < L.length - 1;
  if (partial) L = L.filter((l) => l.q <= opt.to);
  const isHook = clip.sec === "HOOK", hasCard = !!clip.title, next = CLIPS[ci + 1];
  const lead = hasCard ? CARD + 0.25 : 0.4;
  const aEnd = partial ? AL.lines[opt.to + 1].a0 - 0.12 : AL.dur;
  const D = r(lead + aEnd + (partial ? 0.9 : 0.6));
  const rand = rng(1100 + ci * 17);

  // ── line windows on the film clock
  const win = L.map((l, i) => {
    const a = AL.lines[l.q];
    return { q: l.q, t0: r(lead + a.a0), t1: r(lead + a.a1), end: r(i + 1 < L.length ? lead + AL.lines[l.q + 1].a0 : D), a, l };
  });

  // ── pictures
  const shots = [];
  let mv = Math.floor(rand() * MOVES.length);
  const afterMap = new Set();
  if (!isHook) win.forEach((w, wi) => { const f = w.l.fx; if (f && f.map && f.mapUntil == null) afterMap.add(wi + (f.mapLines || 1)); });
  for (const w of win) {
    const fx = w.l.fx || {}, only = new Set(fx.only || []);
    const own = SHOTS.filter((s) => s.clip === cid && s.q === w.q && !only.has(s.name));
    let S = FULL(fx) ? [] : own;
    const early = afterMap.has(win.indexOf(w)) && shots.length ? 1.0 : 0;
    const from = shots.length || w === win[0] ? (shots.length ? w.t0 - 0.14 - early : 0) : w.t0 - 0.14, to = w.end - 0.14, k = S.length;
    if (!k) { if (shots.length) shots.at(-1).t1 = r(to); continue; }
    if (early) shots.at(-1).t1 = r(from);
    // cut points: prefer pauses inside the line, at least 1.3 s apart; otherwise spread evenly
    const pauses = w.a.ph.slice(1).map((p) => lead + p[0] - 0.08);
    const cuts = [];
    for (let j = 1; j < k; j++) {
      const target = from + ((to - from) * j) / k;
      const near = pauses.filter((p) => Math.abs(p - target) < (to - from) / k / 2.6).sort((x, y) => Math.abs(x - target) - Math.abs(y - target))[0];
      cuts.push(near ?? target);
    }
    const edges = [from, ...cuts, to];
    const ok = edges.every((e, i) => i === 0 || e - edges[i - 1] >= 1.3);
    let E = ok ? edges : Array.from({ length: k + 1 }, (_, j) => from + ((to - from) * j) / k);
    if (fx.cuts && fx.cuts.length === k - 1) E = [from, ...fx.cuts.map((u) => lead + w.a.un[u][0] - 0.1), to];
    S.forEach((s, j) => {
      mv = (mv + 1 + Math.floor(rand() * 3)) % MOVES.length;
      shots.push({ plate: String(s.n).padStart(3, "0"), t0: r(E[j]), t1: r(E[j + 1]), cut: j > 0 ? 1 : 0, q: w.q, ...MOVES[mv] });
    });
  }
  if (shots.length) { shots[0].t0 = 0; shots.at(-1).t1 = D; }
  // long holds become two or three shots of the same picture
  {
    const allP = win.flatMap((w) => [w.t0 - 0.14, ...w.a.ph.slice(1).map((p) => lead + p[0] - 0.08)]);
    const outS = []; let pk = Math.floor(rand() * PUNCH.length);
    for (const s of shots) {
      const dur = s.t1 - s.t0, k = Math.min(3, Math.ceil(dur / HOLD));
      if (k < 2) { outS.push(s); continue; }
      const E = [s.t0];
      for (let j = 1; j < k; j++) {
        const target = s.t0 + (dur * j) / k;
        const near = allP.filter((p) => Math.abs(p - target) < dur / k / 2.5 && p - E.at(-1) >= 3.2 && s.t1 - p >= 3.2).sort((x, y) => Math.abs(x - target) - Math.abs(y - target))[0];
        E.push(r(near ?? target));
      }
      E.push(s.t1);
      for (let j = 0; j < k; j++) {
        if (j === 0) outS.push({ ...s, t1: E[1] });
        else { pk = (pk + 1) % PUNCH.length; outS.push({ ...s, t0: E[j], t1: E[j + 1], cut: 1, ...PUNCH[pk] }); }
      }
    }
    shots.length = 0; shots.push(...outS);
  }
  for (const s of shots) { const dy = SHIFT[(SHOTS.find((x) => x.n === Number(s.plate)) || {}).name]; if (dy) { s.a = [s.a[0], s.a[1], s.a[2] + dy]; s.b = [s.b[0], s.b[1], s.b[2] + dy]; } }
  { const seen = {}; for (const s of shots) { const nm = (SHOTS.find((x) => x.n === Number(s.plate)) || {}).name, F = FRAME[nm]; if (F) { const j = seen[nm] || 0; seen[nm] = j + 1; Object.assign(s, F[Math.min(j, F.length - 1)]); } } }
  const missing = SHOTS.filter((s) => s.clip === cid && !existsSync(join(ROOT, "shared/plates", pad3(s.n) + ".jpg"))).map((s) => pad3(s.n));
  const P = buildShots(shots, { trans: (i, s) => (isHook ? (s.cut ? { type: i % 2 ? "zoom" : "fade", d: 0.2 } : { type: "fade", d: 0.32 }) : s.cut ? { type: "fade", d: 0.5 } : { type: "fade", d: 0.9 }) });
  const G = grain("p-grain", D, rng(11 + ci), { opacity: 0.15, fps: 24 });
  // film look: a faint projector flicker (a black layer whose opacity jumps a little, 12× a second)
  { const fr = rng(501 + ci), T = Array.from({ length: 36 }, () => Math.round(fr() * fr() * 55) / 1000);
    G.css += `\n    #p-flick { position: absolute; inset: 0; z-index: 61; background: #000; opacity: 0; pointer-events: none; }`;
    G.html += `    <div id="p-flick" data-layout-ignore></div>\n`;
    G.js += `      { const F = ${JSON.stringify(T)}; for (let f = 0; f < ${Math.ceil(D * 12)}; f++) tl.set("#p-flick", { opacity: F[f % 36] }, f / 12); }\n`; }

  // ── chapter card: the evidence table of the film arrives, this chapter's row lit, its evidence written;
  // under it the chapter number, title, gold rule and stamp. No picture on the card.
  let cardCss = "", cardHtml = "", cardJs = "";
  if (hasCard) {
    const CH = CLIPS.filter((c) => c.title), no = CH.indexOf(clip) + 1;
    const tl_ = [...clip.title].length;
    const tSize = tl_ <= 16 ? 76 : tl_ <= 26 ? 64 : 54;
    const bd = clip.board, fillA = bd && bd.col === 0 ? (bd.q || []).map((q) => q - 1) : [], fillB = bd && bd.col === 1 ? (bd.q || []).map((q) => q - 1) : [];
    const TB = boardHtml("k-bd", { x: 160, y: 118, w: 1600, fillA, fillB, lit: null });
    const TBJS = boardJs("k-bd", { lit: null }, 0.3, () => 1.2);
    cardCss = `    ${FONTS.serif}\n    ${FONTS.sans}\n    ${FONTS.oswald}\n${REG_CSS}\n${SHEET_CSS}\n    #k-card { position: absolute; inset: 0; z-index: 80; }\n    #k-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #241f18 0%, #171310 55%, #0b0906 90%); }\n    #k-all { position: absolute; inset: 0; }\n    #k-no { position: absolute; left: 160px; top: 700px; width: 1600px; font: 600 28px/1.5 ${FONTS.stackNum}; letter-spacing: 4px; color: ${C.gold}; white-space: nowrap; opacity: 0; }\n    #k-title { position: absolute; left: 160px; top: 746px; width: 1600px; font: 700 ${tSize}px/1.4 ${FONTS.stackSerif}; color: #f2e8d5; opacity: 0; text-shadow: 0 6px 30px rgba(0,0,0,0.7); }\n    #k-rule { position: absolute; left: 160px; top: ${tSize > 64 ? 862 : 838}px; width: 420px; height: 3px; background: ${C.gold}; transform-origin: 0% 50%; }\n    #k-stamp { position: absolute; left: 160px; top: ${tSize > 64 ? 884 : 860}px; width: 1600px; font: 500 26px/1.5 ${FONTS.stack}; color: rgba(242,232,213,0.62); white-space: nowrap; opacity: 0; }`;
    cardHtml = `    <div id="k-card" class="clip" data-start="0" data-duration="${r(CARD + 0.5)}" data-track-index="4" data-layout-allow-overflow>
      <div id="k-bg"></div>
      <div id="k-all">
${TB}
        <div id="k-no">කොටස ${no} / ${CH.length}</div>
        <div id="k-title">${esc(clip.title)}</div>
        <div id="k-rule"></div>
        <div id="k-stamp">${esc(clip.stamp)}</div>
      </div>
    </div>\n`;
    cardJs = `${TBJS}      tl.fromTo("#k-no", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 0.6);
      tl.fromTo("#k-title", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 1.0);
      tl.fromTo("#k-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, 1.5);
      tl.fromTo("#k-stamp", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.7);
      tl.to("#k-all", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(CARD - 0.35)});
      tl.to("#k-card", { opacity: 0, duration: 0.5, ease: "power1.inOut" }, ${CARD});\n`;
  }
  const fadeOut = partial || !next || !!next.title || (isHook && next.sec !== "HOOK");
  const outD = partial ? 0.7 : 1.4;
  const pic = scene({
    id: "pic",
    css: `${P.css}
${G.css}
${cardCss}
    #p-vig { position: absolute; inset: 0; z-index: 50; pointer-events: none; background: linear-gradient(180deg, rgba(8,12,20,0) 58%, rgba(12,10,8,0.72) 100%), radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(12,10,8,0.46) 100%); }
    .p-bar { position: absolute; left: 0; width: 1920px; height: ${BAR}px; background: #000; z-index: 85; pointer-events: none; }
    #p-bar-t { top: 0; } #p-bar-b { bottom: 0; }
    #p-out { position: absolute; inset: 0; z-index: 90; }
    #p-out-fill { position: absolute; inset: 0; background: #000; opacity: 0; }`,
    html: `${P.html}    <div id="p-vig" data-layout-ignore></div>
    <div id="p-bar-t" class="p-bar" data-layout-ignore></div>
    <div id="p-bar-b" class="p-bar" data-layout-ignore></div>
${G.html}${cardHtml}${fadeOut ? `    <div id="p-out" class="clip" data-start="${r(D - outD)}" data-duration="${outD}" data-track-index="3"><div id="p-out-fill"></div></div>` : ""}`,
    js: `${P.js}${G.js}${cardJs}${fadeOut ? `      tl.fromTo("#p-out-fill", { opacity: 0 }, { opacity: 1, duration: ${r(outD - 0.05)}, ease: "power2.in" }, ${r(D - outD)});` : ""}`,
  });

  // ── captions: one chunk on screen at a time, timed inside each sentence by syllable weight
  let cHtml = "", cJs = "", n = 0;
  const caps = [];
  for (const w of win) {
    const U = units(w.l.cap);
    const un = w.a.un.length === U.length ? w.a.un : null;
    const totW = U.reduce((s, u) => s + syl(u), 0);
    let acc = 0;
    U.forEach((u, ui) => {
      const u0 = un ? lead + un[ui][0] : w.t0 + ((w.t1 - w.t0) * acc) / totW;
      const u1 = un ? lead + un[ui][1] : w.t0 + ((w.t1 - w.t0) * (acc + syl(u))) / totW;
      acc += syl(u);
      const ch = chunks(u), cw = ch.reduce((s, c) => s + syl(c), 0);
      let a2 = 0;
      for (const c of ch) { caps.push({ text: c, t0: u0 + ((u1 - u0) * a2) / cw, vEnd: u0 + ((u1 - u0) * (a2 + syl(c))) / cw, q: w.q }); a2 += syl(c); }
    });
  }
  // short neighbours inside one line share a caption (two lines on screen)
  const merged = [];
  for (const c of caps) {
    const p = merged.at(-1);
    if (p && p.q === c.q && [...(p.text + c.text)].length <= 44 && !/…$/.test(p.text)) { p.text += " " + c.text; p.vEnd = c.vEnd; }
    else merged.push({ ...c });
  }
  merged.forEach((c, i) => {
    const start = r(Math.max(0.05, c.t0 - 0.07));
    const nx = merged[i + 1];
    const end = r(Math.min(nx ? nx.t0 - 0.09 : D - 0.1, c.vEnd + 0.5));
    const id = `c${++n}`;
    cHtml += `    <div id="${id}" class="c-cap clip" data-start="${start}" data-duration="${r(end - start)}" data-track-index="1"><div id="${id}-in" class="c-in">${esc(c.text)}</div></div>\n`;
    cJs += `      tl.fromTo("#${id}-in", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, ${start});
      tl.to("#${id}-in", { opacity: 0, duration: 0.1, ease: "power2.in" }, ${r(end - 0.11)});\n`;
  });
  const cap = scene({
    id: "cap",
    css: `    ${FONTS.sans}
    .c-cap { position: absolute; left: 190px; width: 1540px; bottom: ${BAR + 18}px; text-align: center; }
    .c-in { opacity: 0; font: 500 50px/1.45 ${FONTS.stack}; color: #ffffff; text-wrap: balance; text-shadow: 0 0 5px rgba(0,0,0,0.95), 0 2px 12px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.75); }`,
    html: cHtml, js: cJs,
  });

  // ── evidence tags (top left, inside the top bar) — consecutive lines with the same tag share one pill
  let oHtml = "", oJs = "", tn = 0;
  for (let i = 0; i < win.length; i++) {
    const tag = win[i].l.tag; if (!tag) continue;
    let j = i; while (j + 1 < win.length && win[j + 1].l.tag === tag) j++;
    const start = r(win[i].t0 - 0.05), end = r(Math.min(win[j].t1 + 0.45, win[j].end - 0.05));
    const id = `g${++tn}`;
    const col = C.tag[tag] || C.gold;
    oHtml += `    <div id="${id}" class="o-tag clip" data-start="${start}" data-duration="${r(end - start)}" data-track-index="1"><div id="${id}-in" class="o-in" style="border-color:${col}"><span class="o-dot" style="background:${col}"></span><span class="o-tx">${esc(TAGS[tag])}</span></div></div>\n`;
    oJs += `      tl.fromTo("#${id}-in", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.28, ease: "power3.out" }, ${start});
      tl.to("#${id}-in", { opacity: 0, duration: 0.2, ease: "power2.in" }, ${r(end - 0.22)});\n`;
    i = j;
  }
  // ── subscribe pop-up (chapter 1 only): silent, 5 s, top right
  let sCss = "", sHtml = "", sJs = "";
  const LOGO = existsSync(join(ROOT, "shared/brand/logo_800.png"));
  if (cid === "N02" && !partial && LOGO) {
    const w0 = win[Math.min(2, win.length - 1)];
    const T0 = r(w0.t0), BX = 648, BY = 76;
    const BELL = "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z";
    sCss = `
    #s-pop { position: absolute; left: 1036px; top: ${BAR + 24}px; width: 820px; height: 400px; }
    #s-card { position: absolute; left: 0; top: 0; width: 820px; height: 148px; border-radius: 26px; background: ${C.navy}; border: 1.5px solid rgba(217,164,65,0.55); box-shadow: 0 10px 40px rgba(0,0,0,0.55); opacity: 0; }
    #s-logo { position: absolute; left: 20px; top: 20px; width: 108px; height: 108px; border-radius: 54px; border: 2.5px solid ${C.gold}; object-fit: cover; }
    #s-name { position: absolute; left: 150px; top: 28px; width: 360px; font: 650 35px/1.4 ${FONTS.stack}; color: ${C.cream}; white-space: nowrap; }
    #s-at { position: absolute; left: 152px; top: 88px; width: 360px; font: 500 26px/1.3 ${FONTS.stackNum}; letter-spacing: 0.03em; color: ${C.gold}; white-space: nowrap; }
    #s-btn { position: absolute; left: 528px; top: 34px; width: 270px; height: 80px; }
    .s-face { position: absolute; inset: 0; border-radius: 40px; display: flex; align-items: center; justify-content: center; gap: 10px; font: 600 35px/1 ${FONTS.stackNum}; letter-spacing: 0.04em; color: #fff; }
    #s-red { background: #e8201f; box-shadow: 0 6px 26px rgba(232,32,31,0.45); }
    #s-grey { background: #30333b; border: 2px solid rgba(255,255,255,0.14); opacity: 0; font-size: 31px; }
    #s-cur { position: absolute; left: 0; top: 0; width: 50px; height: 50px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.7)); }`;
    sHtml = `    <div id="s-pop" class="clip" data-start="${T0}" data-duration="5" data-track-index="2" data-layout-allow-overflow>
      <div id="s-card">
        <img id="s-logo" src="assets/brand/logo_800.png" alt="" />
        <div id="s-name">අනාවරණය</div>
        <div id="s-at">@anawarana_doc</div>
        <div id="s-btn">
          <div id="s-red" class="s-face">SUBSCRIBE</div>
          <div id="s-grey" class="s-face"><svg id="s-bell" width="32" height="32" viewBox="0 0 24 24"><path d="${BELL}" fill="${C.gold}"/></svg><span>SUBSCRIBED</span></div>
        </div>
      </div>
      <svg id="s-cur" viewBox="0 0 24 24"><path d="M4 2v17l4.6-4.3 3 6.8 2.7-1.2-3-6.7 6.3-.4z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>
    </div>\n`;
    const K = r(T0 + 2.1);
    sJs = `      tl.fromTo("#s-card", { opacity: 0, x: 70 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, ${r(T0 + 0.05)});
      tl.fromTo("#s-cur", { x: 760, y: 300, opacity: 0 }, { x: ${BX}, y: ${BY}, opacity: 1, duration: 0.75, ease: "power2.inOut" }, ${r(K - 0.9)});
      tl.to("#s-cur", { scale: 0.8, duration: 0.08, ease: "power2.in" }, ${r(K - 0.06)});
      tl.to("#s-cur", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(K + 0.04)});
      tl.to("#s-btn", { scale: 0.92, duration: 0.08, ease: "power2.in" }, ${r(K - 0.04)});
      tl.to("#s-btn", { scale: 1, duration: 0.3, ease: "back.out(2.4)" }, ${r(K + 0.05)});
      tl.to("#s-red", { opacity: 0, duration: 0.14 }, ${K});
      tl.to("#s-grey", { opacity: 1, duration: 0.14 }, ${K});
      tl.fromTo("#s-bell", { rotation: 0 }, { rotation: 16, duration: 0.09, yoyo: true, repeat: 5, ease: "sine.inOut", transformOrigin: "50% 10%" }, ${r(K + 0.12)});
      tl.to("#s-cur", { x: 800, y: 290, opacity: 0, duration: 0.6, ease: "power2.in" }, ${r(K + 0.8)});
      tl.to("#s-card", { opacity: 0, x: 50, duration: 0.4, ease: "power2.in" }, ${r(T0 + 4.5)});\n`;
  }
  const ovl = scene({
    id: "ovl",
    css: `    ${FONTS.sans}
    ${FONTS.oswald}${sCss}
    .o-tag { position: absolute; left: 64px; top: 21px; width: 760px; height: 64px; }
    .o-in { opacity: 0; display: inline-flex; align-items: center; gap: 14px; padding: 7px 24px 7px 16px; background: #0e1524; border: 1.5px solid ${C.gold}; }
    .o-dot { width: 12px; height: 12px; transform: rotate(45deg); }
    .o-tx { font: 600 30px/1.4 ${FONTS.stack}; color: #f3ead6; white-space: nowrap; }`,
    html: (oHtml || `    <div id="g0" class="o-tag clip" data-start="0" data-duration="0.1" data-track-index="1"></div>\n`) + sHtml, js: oJs + sJs,
  });

  // ── sound: narration, plus low room tone under every clip
  const audio = [{ id: "vo", src: `assets/vo/${cid}.mp3`, start: lead, dur: r(Math.min(AL.dur, aEnd)), vol: 1 }];
  audio.push({ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 });

  // ── graphics layer (film/fx.mjs): maps, verdicts, numbers drawn in code
  const FXR = buildFx({ cid, win, lead, D, pic: shots.map((s) => [s.t0, s.t1]), plateOf: (name) => { const s_ = SHOTS.find((x) => x.name === name); if (!s_) throw new Error("no shot named " + name); return pad3(s_.n); }, shotsOf: (q) => SHOTS.filter((s) => s.clip === cid && s.q === q).map((s) => ({ plate: pad3(s.n), name: s.name })) });
  const gfx = scene({ id: "gfx", css: FXR.css, html: FXR.html, js: FXR.js });
  audio.push(...FXR.audio);

  // ── write
  const dir = join(ROOT, "film", cid);
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "index.html"), index({ title: `AW EP02 ${cid} ${clip.slug}`, dur: D, bg: "#000", hosts: [{ id: "pic" }, { id: "gfx" }, { id: "ovl" }, { id: "cap", kind: "captions" }], audio }));
  writeFileSync(join(dir, "compositions/pic.html"), pic);
  writeFileSync(join(dir, "compositions/gfx.html"), gfx);
  writeFileSync(join(dir, "compositions/cap.html"), cap);
  writeFileSync(join(dir, "compositions/ovl.html"), ovl);
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: `aw-ep02-${cid}`, name: `AW EP02 ${cid}`, createdAt: "2026-12-08T11:00:00.000Z" }, null, 2) + "\n");
  const link = join(dir, "assets");
  rmSync(link, { recursive: true, force: true });
  symlinkSync("../../shared", link);
  console.log(`${cid}: ${D}s, ${shots.length} pictures, ${merged.length} captions, ${tn} tags${missing.length ? `, MISSING ${missing.length}: ${missing[0]}…` : ""}`);
  return { D, shots, caps: merged };
}

const args = process.argv.slice(2);
if (args.length) {
  const to = args.includes("--to") ? Number(args[args.indexOf("--to") + 1]) : null;
  for (const a of args.filter((x) => /^N\d\d$/.test(x))) build(a, { to });
}
