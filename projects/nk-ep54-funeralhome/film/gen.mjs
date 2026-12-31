// EP54 (engine of EP53): the look is "the shaft" (film/look.mjs): the picture fills the screen; the spoken line is a clay label (ink on fired clay) that rests on a dark foot strip;
// the foot strip carries the grade of the sentence and the note on the picture; the shaft rail at the right shows the ground in section and the depth where the film stands.
// The part card: the section, large; the marker travels from the depth of the part before to the depth of this one.
// EP53 (engine of EP52): the look is "the fork board" (film/look.mjs): the picture stands top left, whole; the spoken line in ink on a cream band under it; the fork in an indigo column at the right.
// EP52 (engine of EP51): the look is "the dark room" (film/look.mjs): the picture fills the screen, the words stand on it; the part card carries the five lenses.
// (EP51, engine of EP50): the look is "the drawing sheet" (film/look.mjs): the part card carries the stone on the left (bare, engraved, read), seven ticks and the three words under test.
// EP47 film generator (engine from EP39 to EP46). THE LOOK IS NEW ("the weather register", film/look.mjs): the film is a page of
// rag paper. The picture is a print set into the page (window WIN, 1800 × 800 px); the running head stands in the top margin (evidence
// mark left, the part of the case right); the spoken words are printed in ink in the bottom margin; between parts the film turns to
// blank paper. No film grain, no flicker, no vignette, no black bars.
// Part cards: the case sheet on the left (six ruled rows; the rows already told are written and ticked, this part's row is written
// now, the rows to come are empty), beside it the part's place in the case, its title, its date and its matter.
// Pictures: G = a generated picture in the series style (realistic documentary still; the camera drifts slowly), M = a chart drawn in code (film/maps.mjs).
// one narration clip → one HyperFrames composition in film/Nxx/.
//   node film/gen.mjs N01            → film/N01/ (index.html + compositions/pic|cap|ovl.html)
//   node film/gen.mjs N01 --to 5     → only lines q00..q05 (preview), fades out after the last one
// Inputs: script/lines.json, narration/align.json, shots/prompts.json, script/script.mjs.
// Pictures are read from assets/plates/NNN.jpg (shared/plates → out/img).
import { mkdirSync, writeFileSync, readFileSync, existsSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, buildShots, rng, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TAGS, CLIPS } from "../script/script.mjs";
const FACTS = 0; // EP22 counter, unused here
import { buildFx, cardBg, FULL, K as PAL } from "./fx.mjs"; // graphics layer, chapter card picture, palette
import { L as LK, WIN, PIC, COL, BAND, RAIL, FOOT, PAPER, SLIP, OURS, shaft, depthOf, kindOf, tw, fit, halves, HEAD, NUMF, PLEX } from "./look.mjs";
import { TITLE } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const J = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const LINES = J("script/lines.json"), ALIGN = J("narration/align.json"), DROP = new Set([]) /* numbers of pictures that were not made; 019 was missing for one render and was made on 9 Dec 2026 */, SHOTS = J("shots/prompts.json").filter((x) => !DROP.has(x.n));

const CARD = 5.6; // part card, silent
const NCH_ = CLIPS.filter((c) => c.title).length;

// spoken weight of a piece of Tamil text (syllables)
function syl(t) {
  let n = 0; const cp = [...t];
  for (let i = 0; i < cp.length; i++) {
    const c = cp[i].codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0b94) n += 1;
    else if (c >= 0x0b95 && c <= 0x0bb9) n += cp[i + 1] === "\u0bcd" ? 0.3 : 1;
    else if (/[0-9]/.test(cp[i])) n += 2.2;
  }
  return Math.max(n, 0.6);
}
const units = (t) => t.split(/(?<=[.?!…])\s+/).map((s) => s.trim()).filter(Boolean);
/** Break one sentence into caption chunks of at most `max` characters, at commas first, then evenly by words. */
function chunks(t, max = 70) {
  if ([...t].length <= max) return [t];
  const parts = t.split(/(?<=,)\s+/);
  const out = [];
  for (const p of parts) {
    if ([...p].length <= max) { out.push(p); continue; }
    const ws = p.split(/\s+/), k = Math.ceil([...p].length / max), per = Math.ceil(ws.length / k);
    for (let i = 0; i < ws.length; i += per) out.push(ws.slice(i, i + per).join(" "));
  }
  // glue very short pieces to a neighbour
  for (let i = out.length - 1; i > 0; i--) if ([...out[i]].length < 12 && [...(out[i - 1] + out[i])].length <= max + 8) { out[i - 1] += " " + out[i]; out.splice(i, 1); }
  return out;
}

// Camera moves [scale, x, y] → [scale, x, y]; cycled with a seeded shuffle so neighbours differ.
const MOVES = [ // EP53: the picture is 1500 × 844 (film/look.mjs, PIC); a pan needs enough scale to keep the edge of the picture out of its window (1.07 for 40 px sideways, 1.08 for 24 px up or down)
  { o: "50% 50%", a: [1.0, 0, 0], b: [1.08, 0, 0] },
  { o: "50% 50%", a: [1.09, 0, 0], b: [1.01, 0, 0] },
  { o: "50% 50%", a: [1.07, 40, 0], b: [1.07, -40, 0] },
  { o: "50% 50%", a: [1.07, -40, 0], b: [1.07, 40, 0] },
  { o: "50% 50%", a: [1.08, 0, 24], b: [1.08, 0, -24] },
  { o: "35% 45%", a: [1.0, 0, 0], b: [1.1, 0, 0] },
  { o: "65% 55%", a: [1.1, 0, 0], b: [1.02, 0, 0] },
];

// Hook effects, per hook clip: [line q, effect, volume, where: "start" | "last" (last sentence of the line) | sentence number]
const HOOK_FX = {
  N01: [],
};
// EP23: a picture held longer than HOLD seconds is shown as two or three shots (wide, then closer crops), cut at pauses
const HOLD = 9.5;
// EP23, second review ("make it feel like a film"): the picture runs in a 2.2:1 widescreen frame. Black bars of BAR px top and bottom;
// the evidence tag sits inside the top bar, captions sit just above the bottom bar like film subtitles.
const BAR = WIN.y; // kept for the code that places things below the top margin
// EP51: generated pictures that stand for a NAMED object in a museum (the Pavlov tusk, the Mezhyrich plaque, the Catalhoyuk mural,
// the Saint-Belec slab, the Babylonian tablet). While one of them shows, the lower bar says that it is a likeness, not a
// photograph of the object (shots/expand.py promises it). The same line the reproductions of earlier films used for their credit.
const LIKE = { has: (nm) => { const s_ = SHOTS.find((x) => x.name === nm); return !!s_ && (s_.look === "G" || s_.look === "A"); } }, LIKE_NOTE = "உருவாக்கின படம்"; // EP53: EVERY generated picture carries the note (the voice says so in N01, line 6)
const SHIFT = {}; // shot name → px down, for a picture whose heads sit above the upper bar (filled in as the pictures are reviewed)
// Pictures whose subject sits low, where the captions are: own framing per shot of that picture (first shot, then the closer one).
// The picture is scaled about the subject and moved up; the bottom edge must stay under the lower bar: o_y + (1080 − o_y)·scale + y ≥ 1080 − BAR + 10.
const FRAME = {};
const PUNCH = [ // closer views of a print held long: not as close as on a photograph (the prints are about 1,300 px wide)
  { o: "34% 46%", a: [1.18, 0, 0], b: [1.24, 0, 0] },
  { o: "66% 52%", a: [1.24, 0, 0], b: [1.18, 0, 0] },
  { o: "50% 40%", a: [1.17, 0, 0], b: [1.23, 0, 0] },
];
const DMOVES = [{ o: "50% 50%", a: [1.0, 0, 0], b: [1.07, 0, 0] }, { o: "50% 50%", a: [1.07, 0, 0], b: [1.0, 0, 0] }, { o: "50% 50%", a: [1.05, 16, 0], b: [1.05, -16, 0] }]; // a detail is already a crop of a painting: no further punch-in
const MMOVES = Array.from({ length: 4 }, () => ({ o: "50% 50%", a: [1.0, 0, 0], b: [1.0, 0, 0] })); // a drawn diagram does not move: from one still to the next only what is new appears
const WMOVES = [{ o: "50% 42.4%", a: [1.0, 0, 0], b: [1.04, 0, 0] }, { o: "50% 42.4%", a: [1.04, 0, 0], b: [1.0, 0, 0] }]; // centre of the mat box (tools/mat.py)
/** Credit line of a reproduction (look W): what it is, who published it, when (the shot row, or shots/credits.json). */
const CREDITS = existsSync(join(ROOT, "shots/credits.json")) ? JSON.parse(readFileSync(join(ROOT, "shots/credits.json"), "utf8")) : {};
const CARDQ = existsSync(join(ROOT, "tools/statwidth.json")) ? JSON.parse(readFileSync(join(ROOT, "tools/statwidth.json"), "utf8")).cardq || {} : {}; // real widths of the load-card questions at 64 px
const credit = (w0, n) => ({ not: false, t: (CREDITS[n] || w0 || "").trim() });
const pad3 = (n) => String(n).padStart(3, "0");
const plateOf = (name) => { const s_ = SHOTS.find((x) => x.name === name); if (!s_) throw new Error("no shot named " + name); return pad3(s_.n); };
const hasShot = (name) => SHOTS.some((x) => x.name === name);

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
  let mv = Math.floor(rand() * MOVES.length), wm = 0;
  // EP26: the line that follows a map takes its first picture 1 s early, so the dissolve happens under the map and the map fades out onto
  // the new picture (otherwise the picture from before the map shows again for a moment). Not in the hook, where cuts are 0.3 s.
  const afterMap = new Set();
  if (!isHook) win.forEach((w, wi) => { const f = w.l.fx; if (f && f.map && f.map !== "tvm" && f.mapUntil == null) afterMap.add(wi + (f.mapLines || 1)); });
  for (const w of win) {
    const fx = w.l.fx || {}, only = new Set(fx.only || []);
    // EP17: a line under a full-screen graphic has no pictures of its own (the last picture runs on underneath); pictures named in `only` belong to the graphic
    // EP39: a reproduction (look W) that could not be found is left out when the line has a plate that carries its words (script/fx_table.mjs:
    // quote or doc). The page is then not shown at all: nothing is drawn in its place. When the file arrives, the page comes back by itself.
    const own = SHOTS.filter((s) => s.clip === cid && s.q === w.q && !only.has(s.name) && !(s.look === "W" && (fx.quote || fx.doc) && !existsSync(join(ROOT, "out/img", pad3(s.n) + ".jpg"))));
    // a line with `reuse` shows the reused pictures first, then its own pictures if it has any (N34 line 4: the 1914 square, then the police line 167).
    let S = FULL(fx) ? [] : fx.reuse ? [...fx.reuse.map((nm) => SHOTS.find((s) => s.name === nm)), ...own.filter((o) => !fx.reuse.includes(o.name))] : own; // a picture named in `reuse` is not shown twice (N50 line 2)
    if (fx.after && !FULL(fx)) S.push(...fx.after.map((nm) => SHOTS.find((s) => s.name === nm))); // EP23 maps: a picture of the next line shown after the line's own (N68 line 4: the map ends on it)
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
    if (fx.flash && k === fx.flash.length && w.a.un.length === k) E = [from, ...w.a.un.slice(1).map((u) => lead + u[0] - 0.1), to]; // one picture per flashed word
    if (fx.cuts && fx.cuts.length === k - 1) E = [from, ...fx.cuts.map((u) => lead + w.a.un[u][0] - 0.1), to]; // EP20: picture changes at the named sentences
    S.forEach((s, j) => {
      mv = (mv + 1 + Math.floor(rand() * 3)) % MOVES.length;
      // a reproduction (look W) is shown whole: its mat keeps the work inside the band between the bars, so the camera only breathes (at most 4%)
      shots.push({ plate: String(s.n).padStart(3, "0"), t0: r(E[j]), t1: r(E[j + 1]), cut: j > 0 ? 1 : 0, q: w.q, ...(s.look === "M" ? { m: 1, ...MMOVES[wm++ % 4] } : s.look === "W" ? { w: 1, ...WMOVES[wm++ % 2] } : s.look === "D" ? { w: 1, det: 1, ...DMOVES[wm++ % 3] } : MOVES[mv]) });
    });
  }
  if (!shots.length) throw new Error(cid + ": no picture in the whole clip; give a line a reuse entry in script/fx_table.mjs");
  shots[0].t0 = 0; shots.at(-1).t1 = D;
  // EP23: long holds become two or three shots of the same picture
  {
    const allP = win.flatMap((w) => [w.t0 - 0.14, ...w.a.ph.slice(1).map((p) => lead + p[0] - 0.08)]);
    const outS = []; let pk = Math.floor(rand() * PUNCH.length);
    for (const s of shots) {
      const dur = s.t1 - s.t0, k = Math.min(3, Math.ceil(dur / HOLD));
      if (k < 2 || s.w || s.m) { outS.push(s); continue; } // a reproduction is never cut into closer crops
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
  // pictures whose subject sits high in the frame are moved down behind the top bar (the gap this opens is hidden by the bar)
  for (const s of shots) { const dy = SHIFT[(SHOTS.find((x) => x.n === Number(s.plate)) || {}).name]; if (dy) { s.a = [s.a[0], s.a[1], s.a[2] + dy]; s.b = [s.b[0], s.b[1], s.b[2] + dy]; } }
  { const seen = {}; for (const s of shots) { const nm = (SHOTS.find((x) => x.n === Number(s.plate)) || {}).name, F = FRAME[nm]; if (F) { const j = seen[nm] || 0; seen[nm] = j + 1; Object.assign(s, F[Math.min(j, F.length - 1)]); } } }
  const missing = [...new Set(shots.map((s) => s.plate))].filter((n) => !existsSync(join(ROOT, "out/img", n + ".jpg"))); // every picture the clip really shows (own and reused) that has no file yet
  // EP17: the hook cuts harder (short zoom-ins inside a line); the chapters keep the soft fades
  const P = buildShots(shots, { trans: (i, s) => (isHook ? (s.cut ? { type: i % 2 ? "zoom" : "fade", d: 0.2 } : { type: "fade", d: 0.32 }) : s.cut ? { type: "fade", d: 0.5 } : { type: "fade", d: 0.8 }) });
  const G = { css: "", html: "", js: "" }; // no grain and no flicker in this film: a print does not flicker

  // EP47 part card (silent, CARD seconds): the page; the case sheet on the left, this part's row written now; on the right the
  // part's place in the case ("அறிகுறி 1"), its title, its date on a paper label, and its matter in a few words.
  let cardCss = "", cardHtml = "", cardJs = "";
  if (hasCard) {
    const no = Number(clip.sec), X0 = 810, W = 1010;
    // a title that would have to shrink under 78 px on one line stands on two
    const one = fit(clip.title, 700, W, 100), TL = one >= 78 ? [clip.title] : halves(clip.title), tfs = Math.min(...TL.map((x) => fit(x, 700, W, 100))), TH = Math.round(tfs * (TL.length > 1 ? 1.36 : 1.5) * TL.length);
    const q1 = fit(clip.stamp, 500, W, 44), qfs = q1 >= 38 ? q1 : 40; // a long question wraps onto two lines rather than shrink
    const dNow = depthOf(no), dPrev = depthOf(no - 1), [dTxt, dMore] = clip.yr.split(" · "), [dNum, dWord] = dTxt.split(" ");
    const BG = cardBg(), SH = shaft("k-sh", { x: 110, y: 100, w: 560, h: 880, depth: dNow, upto: no, fs: 34 });
    const lit = no === 2 ? "A" : no === 4 ? "B" : "", tGo = 0.95, tAt = dNow === dPrev ? 1.3 : 2.3; // the marker leaves, the marker arrives
    const TY = 410;
    cardCss = `    ${FONTS.serifTa}
    ${PLEX}
    #k-card { position: absolute; inset: 0; z-index: 88; font-variant-numeric: lining-nums; }
${BG.css}
    #k-all { position: absolute; inset: 0; }
    #k-shw { position: absolute; left: 0; top: 0; width: 760px; height: 1080px; opacity: 0; }${SH.css}
    #k-top { position: absolute; left: ${X0}px; top: ${TY - 268}px; display: flex; align-items: center; gap: 26px; white-space: nowrap; opacity: 0; }
    #k-no { font: 500 34px/1.5 ${NUMF}; letter-spacing: 0.1em; color: ${LK.dim}; }
    #k-no b { font-weight: 500; color: ${LK.ink}; }
    #k-lab { padding: 0 24px 4px 24px; background: ${LK.clay}; font: 700 38px/1.5 ${HEAD}; color: ${LK.clayInk}; }
    #k-dep { position: absolute; left: ${X0 - 6}px; top: ${TY - 196}px; font: 500 128px/1.2 ${NUMF}; color: ${LK.red}; white-space: nowrap; opacity: 0; }
    #k-dep i { font: 700 50px/1 ${HEAD}; font-style: normal; padding-left: 22px; }
    #k-dep u { font: 700 36px/1 ${HEAD}; text-decoration: none; color: ${LK.gold}; padding-left: 30px; }
    #k-t { position: absolute; left: ${X0 - 4}px; top: ${TY}px; font: 700 ${tfs}px/${TL.length > 1 ? 1.36 : 1.5} ${HEAD}; color: ${LK.ink}; white-space: nowrap; opacity: 0; }
    #k-rule { position: absolute; left: ${X0}px; top: ${TY + 20 + TH}px; width: ${W}px; height: 4px; background: ${LK.gold}; transform-origin: 0% 50%; }
    #k-q { position: absolute; left: ${X0}px; top: ${TY + 48 + TH}px; font: 400 ${qfs}px/1.5 ${HEAD}; color: ${LK.ink2}; ${q1 >= 38 ? "white-space: nowrap;" : `width: ${W}px; text-wrap: balance;`} opacity: 0; }`;
    cardHtml = `    <div id="k-card" class="clip" data-start="0" data-duration="${r(CARD + 0.5)}" data-track-index="4" data-layout-allow-overflow>
${BG.html}      <div id="k-all">
        <div id="k-shw">${SH.html}</div>
        <div id="k-top"><span id="k-no">பகுதி <b>${no}</b> / ${NCH_}</span><span id="k-lab">${esc(clip.kind)}</span></div>
        <div id="k-dep">${esc(dNum)}<i>${esc(dWord || "")}</i>${dMore ? `<u>${esc(dMore)}</u>` : ""}</div>
        <div id="k-t">${TL.map(esc).join("<br>")}</div>
        <div id="k-rule"></div>
        <div id="k-q">${esc(clip.stamp)}</div>
      </div>
    </div>\n`;
    const kf = (sel, t, a = "", b = "", d = 0.45, e = "power2.out") => `      tl.fromTo("${sel}", { opacity: 0${a ? ", " + a : ""} }, { opacity: 1${b ? ", " + b : ""}, duration: ${d}, ease: "${e}" }, ${t});\n`;
    cardJs = BG.js + kf("#k-shw", 0.2, "", "", 0.6) + kf("#k-top", 0.5, "x: 20", "x: 0") +
      `      tl.fromTo("#k-sh-mk", { y: ${r(SH.Y(dPrev) - SH.Y(dNow))} }, { y: 0, duration: ${r(tAt - tGo)}, ease: "power2.inOut" }, ${tGo});\n` +
      (lit ? `      tl.fromTo("#k-sh-${lit}", { opacity: 0.34 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, ${r(tAt - 0.1)});\n` : "") +
      kf("#k-dep", r(tAt - 0.05), "y: 24", "y: 0", 0.45, "power3.out") + kf("#k-t", r(tAt + 0.45), "x: 30", "x: 0", 0.6, "power3.out") +
      `      tl.fromTo("#k-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, ${r(tAt + 0.9)});\n` + kf("#k-q", r(tAt + 1.3), "y: 12", "y: 0", 0.5, "power3.out") +
      `      tl.to("#k-all", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(CARD - 0.35)});
      tl.to("#k-card", { opacity: 0, duration: 0.5, ease: "power1.inOut" }, ${CARD});\n`;
  }
  // credits of the reproductions: one line inside the lower bar while the work is on screen (artist, work, collection)
  let credCss = "", credHtml = "", credJs = "";
  {
    const runs = [];
    for (const sh of shots) { if (!sh.w && !LIKE.has((SHOTS.find((x) => x.n === Number(sh.plate)) || {}).name)) continue; const last = runs.at(-1); if (last && last.plate === sh.plate && Math.abs(last.t1 - sh.t0) < 0.05) last.t1 = sh.t1; else runs.push({ plate: sh.plate, t0: sh.t0, t1: sh.t1 }); }
    if (runs.length) credCss = `    ${FONTS.serifTa}
    ${PLEX}
    .p-cred { position: absolute; left: 0; top: ${FOOT.y}px; width: ${RAIL.x - 30}px; height: ${FOOT.h}px; z-index: 86; display: flex; align-items: center; justify-content: flex-end; }
    .p-cred-in { font: 400 24px/1.4 ${HEAD}; letter-spacing: 0.03em; color: ${LK.dim}; white-space: nowrap; opacity: 0; }
    .p-like { }
    .p-like-in { }`; // EP54: the note stands in the foot strip, at the right, beside the shaft rail
    runs.forEach((rn, k) => {
      const row = SHOTS.find((x) => x.n === Number(rn.plate)), par = row.of ? SHOTS.find((x) => x.n === row.of) : null, c_ = LIKE.has(row.name) ? { t: LIKE_NOTE } : credit(par ? "Detail: " + par.work : row.work, row.n), n_ = [...c_.t].length, fs = n_ <= 125 ? 24 : n_ <= 150 ? 21 : 18;
      const a0 = r(Math.max(hasCard ? CARD + 0.3 : 0.2, rn.t0 + 0.25)), a1 = r(Math.min(D - 0.1, rn.t1 - 0.1));
      if (a1 - a0 < 0.8) return;
      credHtml += `    <div id="cr${k}" class="p-cred${LIKE.has(row.name) ? " p-like" : ""} clip" data-start="${a0}" data-duration="${r(a1 - a0)}" data-track-index="6" data-layout-allow-overflow><div id="cr${k}-in" class="p-cred-in${LIKE.has(row.name) ? " p-like-in" : ""}" style="font-size: ${fs}px">${esc(c_.t)}</div></div>\n`;
      credJs += `      tl.fromTo("#cr${k}-in", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${a0});
      tl.to("#cr${k}-in", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
    });
  }
  const fadeOut = partial || !next || !!next.title || (isHook && next.sec !== "HOOK"); // the end of the hook and of every part turns to blank paper
  const outD = partial ? 0.7 : 0.9; // the page turns blank between two parts
  const pic = scene({
    id: "pic",
    css: `${P.css}
${G.css}
${cardCss}
${credCss}
    .p-shot { left: ${PIC.x}px; top: ${PIC.y}px; width: ${PIC.w}px; height: ${PIC.h}px; }
    .p-kb img { width: ${PIC.w}px; height: ${PIC.h}px; }
    #p-band { position: absolute; left: 0; top: ${FOOT.y}px; width: 1920px; height: ${FOOT.h}px; background: ${LK.paper}; z-index: 84; }
    #p-colbg { position: absolute; left: ${RAIL.x}px; top: 0; width: ${RAIL.w}px; height: 1080px; background: ${LK.paper}; z-index: 84; box-sizing: border-box; border-left: 2px solid rgba(239,228,205,0.32); }
    #p-edge { position: absolute; left: 0; top: ${FOOT.y - 2}px; width: ${RAIL.x}px; height: 2px; background: rgba(239,228,205,0.32); z-index: 85; }
    #p-out { position: absolute; inset: 0; z-index: 90; }
    #p-out-fill { position: absolute; inset: 0; ${PAPER} opacity: 0; }`,
    html: `${P.html}    <div id="p-band" data-layout-ignore></div><div id="p-colbg" data-layout-ignore></div><div id="p-edge" data-layout-ignore></div>
${G.html}${cardHtml}${credHtml}${fadeOut ? `    <div id="p-out" class="clip" data-start="${r(D - outD)}" data-duration="${outD}" data-track-index="3"><div id="p-out-fill"></div></div>` : ""}`,
    js: `${P.js}${G.js}${cardJs}${credJs}${fadeOut ? `      tl.fromTo("#p-out-fill", { opacity: 0 }, { opacity: 1, duration: ${r(outD - 0.05)}, ease: "power2.in" }, ${r(D - outD)});` : ""}`,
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
    if (p && p.q === c.q && [...(p.text + c.text)].length <= 40 && !/…$/.test(p.text)) { p.text += " " + c.text; p.vEnd = c.vEnd; }
    else merged.push({ ...c });
  }
  // an era word (கி.பி. / கி.மு.) is never left alone at the end of a caption: it moves to the caption that carries its year
  for (let i = 0; i < merged.length - 1; i++) {
    const m = merged[i].text.match(/^(.*?)\s*(கி\.(?:பி|மு)\.)$/s);
    if (!m || merged[i + 1].q !== merged[i].q) continue;
    const keep = m[1] && [...m[1]].length > 10; // a word or two left behind ("அங்க", "பெரியது") goes along with the era word
    merged[i + 1].text = (keep || !m[1] ? "" : m[1] + " ") + m[2] + " " + merged[i + 1].text;
    if (keep) merged[i].text = m[1]; else { merged[i + 1].t0 = merged[i].t0; merged.splice(i, 1); i--; }
  }
  merged.forEach((c, i) => {
    const start = r(Math.max(0.05, c.t0 - 0.07));
    const nx = merged[i + 1];
    const end = r(Math.min(nx ? nx.t0 - 0.09 : D - 0.1, c.vEnd + 0.5));
    const id = `c${++n}`;
    cHtml += `    <div id="${id}" class="c-cap clip" data-start="${start}" data-duration="${r(end - start)}" data-track-index="1"><div id="${id}-in" class="c-in"${(SMALLCAP[cid] || []).includes(id) ? ' style="font-size:39px"' : ""}>${esc(c.text).replace(/(\S+-\S+)/g, '<span style="white-space:nowrap">$1</span>')}</div></div>\n`; // a token like 10-ல must not break at its hyphen
    cJs += `      tl.fromTo("#${id}-in", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, ${start});
      tl.to("#${id}-in", { opacity: 0, duration: 0.1, ease: "power2.in" }, ${r(end - 0.11)});\n`;
  });
  const cap = scene({
    id: "cap",
    css: `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    .c-cap { position: absolute; left: 0; width: ${RAIL.x - 60}px; top: ${BAND.y}px; height: ${BAND.h}px; display: flex; align-items: flex-end; justify-content: flex-start; text-align: left; }
    .c-in { opacity: 0; display: inline-block; max-width: 1560px; padding: 12px 42px 15px 62px; background: ${LK.clay}; box-shadow: 0 -8px 36px rgba(0,0,0,0.38); font: 700 44px/1.4 ${HEAD}; color: ${LK.clayInk}; text-wrap: balance; }`,
    html: cHtml, js: cJs,
  });

  // ── evidence tags (small, top left) — consecutive lines with the same tag share one pill
  let oHtml = "", oJs = "", tn = 0;
  for (let i = 0; i < win.length; i++) {
    const tag = win[i].l.tag; if (!tag) continue;
    const no = (win[i].l.fx || {}).no; // EP22: a numbered fact has a pill of its own, with the counter n/27 in front
    let j = i; while (!no && j + 1 < win.length && win[j + 1].l.tag === tag && !(win[j + 1].l.fx || {}).no) j++;
    const start = r(win[i].t0 - 0.05), end = r(Math.min(win[j].t1 + 0.45, win[j].end - 0.05));
    const id = `g${++tn}`;
    oHtml += `    <div id="${id}" class="o-tag clip" data-start="${start}" data-duration="${r(end - start)}" data-track-index="1"><div id="${id}-in" class="o-in o-${tag}"><span class="o-bar"></span>${no ? `<span class="o-no">${no}<span class="o-of">/${FACTS}</span></span>` : `<span class="o-dot"></span>`}<span class="o-tx">${esc(TAGS[tag])}</span></div></div>\n`;
    oJs += `      tl.fromTo("#${id}-in", { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power2.out" }, ${start});
      tl.to("#${id}-in", { opacity: 0, duration: 0.2, ease: "power2.in" }, ${r(end - 0.22)});\n`;
    i = j;
  }
  // ── subscribe pop-up (chapter 1 only): silent, 5 s, top right
  let sCss = "", sHtml = "", sJs = "";
  if (cid === "N02" && !partial) {
    const w5 = win[3]; // EP47: line 3 of N02 (about 1 min 45 s into the film; the number card of that line stands top left) // EP46: line 3 of N02 (about 2 min into the film; the map of Harran, its plate stands top left) // EP45: line 3 of N02 (about 2 min 15 s into the film; the plates of that line stand left and centre) // EP44: line 1 of N02 (about 55 s into the film; the picture is clear until "Keep left" comes up near the end of the line; the pop-up sits top right) // // EP43: line 3 of N02 (the picture is clear for its first three sentences; the resolution plate comes after) // EP39: the last line of N02, which has no plate (the pop-up sits top right) // EP22: fact 3, the brain (about 60 s into the film; the stat card is on the left, the pop-up on the right)
    const T0 = r(w5.t0), BX = 648, BY = 76;
    const BELL = "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z";
    sCss = `
    #s-pop { position: absolute; left: 870px; top: 40px; width: 820px; height: 400px; }
    #s-card { position: absolute; left: 0; top: 0; width: 820px; height: 148px; ${SLIP} opacity: 0; }
    #s-logo { position: absolute; left: 20px; top: 20px; width: 108px; height: 108px; border-radius: 54px; border: 2.5px solid ${LK.ink}; object-fit: cover; }
    #s-name { position: absolute; left: 150px; top: 28px; width: 360px; font: 700 35px/1.4 ${HEAD}; color: ${LK.ink}; white-space: nowrap; }
    #s-at { position: absolute; left: 152px; top: 88px; width: 360px; font: 500 26px/1.3 "NK Plex Mono", monospace; letter-spacing: 0.03em; color: ${LK.blue}; white-space: nowrap; }
    #s-btn { position: absolute; left: 528px; top: 34px; width: 270px; height: 80px; }
    .s-face { position: absolute; inset: 0; border-radius: 40px; display: flex; align-items: center; justify-content: center; gap: 10px; font: 600 35px/1 "NK Plex Mono", monospace; letter-spacing: 0.04em; color: #fff; }
    #s-red { background: #e8201f; box-shadow: 0 6px 26px rgba(232,32,31,0.45); }
    #s-grey { background: #30333b; border: 2px solid rgba(255,255,255,0.14); opacity: 0; font-size: 31px; }
    #s-cur { position: absolute; left: 0; top: 0; width: 50px; height: 50px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.7)); }`;
    sHtml = `    <div id="s-pop" class="clip" data-start="${T0}" data-duration="5" data-track-index="2" data-layout-allow-overflow>
      <div id="s-card">
        <img id="s-logo" src="assets/brand/logo_512.jpg" alt="" />
        <div id="s-name">நிலவன் கதைகள்</div>
        <div id="s-at">@NilavanKadhaigal</div>
        <div id="s-btn">
          <div id="s-red" class="s-face">SUBSCRIBE</div>
          <div id="s-grey" class="s-face"><svg id="s-bell" width="32" height="32" viewBox="0 0 24 24"><path d="${BELL}" fill="#f0d27a"/></svg><span>SUBSCRIBED</span></div>
        </div>
      </div>
      <svg id="s-cur" viewBox="0 0 24 24"><path d="M4 2v17l4.6-4.3 3 6.8 2.7-1.2-3-6.7 6.3-.4z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>
    </div>\n`;
    const K = r(T0 + 2.1); // the click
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
  const FXR = buildFx({ cid, win, lead, D, plateOf, shotsOf: (q) => SHOTS.filter((s) => s.clip === cid && s.q === q).map((s) => ({ plate: pad3(s.n), name: s.name })) });
  // the shaft rail: the series name, the ground in section with the marker at the depth of the part that runs, and under it the depth in figures, the place and the part
  const partNo = clip.sec === "HOOK" ? 0 : Number(clip.sec), dRail = depthOf(partNo), FK = shaft("o-sh", { x: 14, y: 70, w: RAIL.w - 28, h: 700, depth: dRail, upto: partNo, mini: true });
  const run0 = r(hasCard ? CARD + 0.4 : 0.3), runHtml = `    <div id="o-col" class="clip" data-start="${run0}" data-duration="${r(D - run0 - 0.05)}" data-track-index="3" data-layout-allow-overflow><div id="o-col-in"><div id="o-ch">நிலவன்<br>கதைகள்</div>${FK.html}<div id="o-pt"><div id="o-pn">${dRail}<i>மீ</i></div><div id="o-pk">${esc(kindOf(partNo))}</div>${partNo ? `<div id="o-pp">${partNo} / ${NCH_}</div>` : ""}</div></div></div>\n`;
  // a full graphic takes the whole board: the column gives way while it stands
  let runJs = `      tl.fromTo("#o-col-in", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, ${run0});\n`;
  for (const [a, b] of FXR.runs) { const a_ = Math.max(a, run0 + 0.55), b_ = Math.min(b, D - 0.7); if (b_ - a_ < 0.9) continue; runJs += `      tl.to("#o-col-in", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a_)});\n` + (b > D - 1.3 ? "" : `      tl.to("#o-col-in", { opacity: 1, duration: 0.35, ease: "power2.out" }, ${r(b_ - 0.3)});\n`); }
  runJs += `      tl.to("#o-col-in", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(D - 0.6)});\n`;
  const ovl = scene({
    id: "ovl",
    css: `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${PLEX}${sCss}
    .o-tag { position: absolute; left: 0; top: ${FOOT.y}px; width: 1100px; height: ${FOOT.h}px; }
    .o-in { opacity: 0; position: absolute; left: 0; top: 0; height: ${FOOT.h}px; display: flex; align-items: center; gap: 16px; padding-left: 62px; }
    .o-bar { position: absolute; left: 0; top: 0; width: 36px; height: ${FOOT.h}px; box-sizing: border-box; background: ${LK.ink}; }
    .o-dot { width: 22px; height: 22px; box-sizing: border-box; background: ${LK.ink}; }
    .o-tx { font: 700 28px/1.4 ${HEAD}; letter-spacing: 0.03em; color: ${LK.ink}; white-space: nowrap; }
    .o-F .o-bar, .o-F .o-dot { background: ${LK.red}; } .o-F .o-tx { color: ${LK.red}; }
    .o-W .o-bar, .o-W .o-dot { background: ${LK.gold}; } .o-W .o-tx { color: ${LK.gold}; }
    .o-S .o-bar { background: ${LK.white}; } .o-S .o-dot { background: ${LK.white}; border-radius: 50%; } .o-S .o-tx { color: ${LK.white}; }
    .o-R .o-bar { background: transparent; border: 5px solid ${LK.red}; } .o-R .o-dot { background: transparent; border: 5px solid ${LK.red}; border-radius: 50%; } .o-R .o-tx { color: ${LK.red}; }
    .o-O .o-bar, .o-O .o-dot { background: ${LK.blue}; } .o-O .o-tx { color: ${LK.blue}; }
    .o-X .o-bar { background: repeating-linear-gradient(135deg, ${LK.ink} 0 4px, transparent 4px 12px); } .o-X .o-dot { background: repeating-linear-gradient(135deg, ${LK.ink} 0 3px, transparent 3px 7px); border: 3px solid ${LK.ink}; } .o-X .o-tx { color: ${LK.ink}; }
    #o-col { position: absolute; left: ${RAIL.x}px; top: 0; width: ${RAIL.w}px; height: 1080px; }
    #o-col-in { position: absolute; inset: 0; opacity: 0; }
    #o-ch { position: absolute; left: 0; top: 12px; width: ${RAIL.w}px; text-align: center; font: 700 19px/1.3 ${HEAD}; color: rgba(239,228,205,0.72); }${FK.css}
    #o-pt { position: absolute; left: 12px; top: 800px; width: ${RAIL.w - 24}px; border-top: 2px solid rgba(239,228,205,0.4); padding-top: 14px; text-align: center; }
    #o-pn { font: 500 76px/1 ${NUMF}; color: ${LK.red}; white-space: nowrap; font-variant-numeric: lining-nums; }
    #o-pn i { font: 700 30px/1 ${HEAD}; font-style: normal; padding-left: 8px; }
    #o-pk { margin-top: 12px; font: 700 27px/1.3 ${HEAD}; color: ${LK.ink}; white-space: nowrap; }
    #o-pp { margin-top: 8px; font: 500 23px/1.3 ${NUMF}; letter-spacing: 0.1em; color: ${LK.dim}; white-space: nowrap; }`,
    html: (oHtml || `    <div id="g0" class="o-tag clip" data-start="0" data-duration="0.1" data-track-index="1"></div>\n`) + sHtml + runHtml, js: oJs + sJs + runJs,
  });

  // ── sound: narration, plus effects in the hook only
  const audio = [{ id: "vo", src: `assets/vo/${cid}.mp3`, start: lead, dur: r(Math.min(AL.dur, aEnd)), vol: 1 }];
  audio.push({ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 }); // low room tone under every clip (file: 100 s, −30 dB)
  if (HOOK_FX[cid])
    for (const [q, name, vol, where] of HOOK_FX[cid]) {
      const w = win.find((x) => x.q === q); if (!w) continue;
      const t = where === "last" ? lead + w.a.un.at(-1)[0] : typeof where === "number" ? lead + w.a.un[where][0] - 0.05 : q === 0 ? 0.1 : w.t0 - 0.14;
      audio.push(sfx(name, t, vol, D));
    }

  // ── EP17 graphics layer (film/fx.mjs)
  const gfx = scene({ id: "gfx", css: FXR.css, html: FXR.html, js: FXR.js });
  audio.push(...FXR.audio);

  // ── write
  const dir = join(ROOT, "film", cid);
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "index.html"), index({ title: `EP54 ${cid} ${clip.slug}`, dur: D, bg: LK.paper, hosts: [{ id: "pic" }, { id: "gfx" }, { id: "ovl" }, { id: "cap", kind: "captions" }], audio }));
  writeFileSync(join(dir, "compositions/pic.html"), pic);
  writeFileSync(join(dir, "compositions/gfx.html"), gfx);
  writeFileSync(join(dir, "compositions/cap.html"), cap);
  writeFileSync(join(dir, "compositions/ovl.html"), ovl);
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: `nk-ep54-${cid}`, name: `EP54 ${cid}`, createdAt: "2026-12-31T18:00:00.000Z" }, null, 2) + "\n");
  const link = join(dir, "assets");
  rmSync(link, { recursive: true, force: true });
  symlinkSync("../../shared", link);
  { // moments for tools/stills.py: the card, every plate, and every picture that no plate moment already shows
    const ST = [...(hasCard ? [[4.5, "card"]] : []), ...FXR.stills];
    for (const sh of shots) { const m = r((Math.max(sh.t0, hasCard ? CARD + 0.6 : 0) + sh.t1) / 2); if (!FXR.stills.some(([t]) => t > sh.t0 && t < sh.t1)) ST.push([m, `q${sh.q} pic ${sh.plate}`]); }
    writeFileSync(join(dir, "stills.json"), JSON.stringify(ST.sort((x, y) => x[0] - y[0])));
  }
  console.log(`${cid}: ${D}s, ${shots.length} pictures, ${merged.length} captions, ${tn} tags, ${audio.length - 1} effects${missing.length ? `, MISSING ${missing.length}: ${missing[0]}…${missing.at(-1)}` : ""}`);
  return { D, shots, caps: merged };
}

// Captions that would wrap to three lines at 52 px (seen on rendered frames or stills): set in 45 px.
const SMALLCAP = {}; // captions that would stand on three lines at full size (node tools/caplines.mjs)
const args = process.argv.slice(2);
if (args.length) {
  const to = args.includes("--to") ? Number(args[args.indexOf("--to") + 1]) : null;
  for (const a of args.filter((x) => /^N\d\d$/.test(x))) build(a, { to });
}
