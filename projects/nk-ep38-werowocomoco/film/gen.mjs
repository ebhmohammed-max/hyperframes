// EP38 film generator (from EP37; the look is this film's own: soil brown, clay ochre, paper cream; layer cards: a soil profile of
// four layers of time, the layer of this chapter lit, its years, "அடுக்கு n / 4"; maps, book pages and drawings of the time as matted
// reproductions with a credit in the lower bar):
// one narration clip → one HyperFrames composition in film/Nxx/.
//   node film/gen.mjs N01            → film/N01/ (index.html + compositions/pic|cap|ovl.html)
//   node film/gen.mjs N01 --to 5     → only lines q00..q05 (preview), fades out after the last one
// Inputs: script/lines.json, narration/align.json, shots/prompts.json, script/script.mjs.
// Pictures are read from assets/plates/NNN.jpg (shared/plates → out/img).
import { mkdirSync, writeFileSync, readFileSync, existsSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, buildShots, rng, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { grain } from "../kit/gen/caps.mjs";
import { TAGS, CLIPS } from "../script/script.mjs";
const FACTS = 0; // EP22 counter, unused here
import { buildFx, cardBg, FULL } from "./fx.mjs"; // EP17 additions: graphics layer and chapter card picture

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const J = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const LINES = J("script/lines.json"), ALIGN = J("narration/align.json"), DROP = new Set([]) /* numbers of pictures that were not made; 019 was missing for one render and was made on 9 Dec 2026 */, SHOTS = J("shots/prompts.json").filter((x) => !DROP.has(x.n));

const C = { gold: "#f3d48a", cream: "#f6efdc", navy: "rgba(34,22,13,0.9)", ink: "#140d07" };
const CARD = 4.4; // object card, silent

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
function chunks(t, max = 76) {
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
const MOVES = [
  { o: "50% 50%", a: [1.06, 0, 0], b: [1.14, 0, 0] },
  { o: "50% 45%", a: [1.15, 0, 0], b: [1.07, 0, 0] },
  { o: "40% 50%", a: [1.12, 34, 0], b: [1.12, -34, 0] },
  { o: "60% 50%", a: [1.12, -34, 0], b: [1.12, 34, 0] },
  { o: "50% 60%", a: [1.1, 0, 18], b: [1.15, 0, -14] },
  { o: "35% 40%", a: [1.07, 0, 0], b: [1.17, 0, 0] },
  { o: "65% 55%", a: [1.17, 0, 0], b: [1.08, 0, 0] },
];

// Hook effects, per hook clip: [line q, effect, volume, where: "start" | "last" (last sentence of the line) | sentence number]
const HOOK_FX = {
  N01: [],
};
// EP23: a picture held longer than HOLD seconds is shown as two or three shots (wide, then closer crops), cut at pauses
const HOLD = 9.5;
// EP23, second review ("make it feel like a film"): the picture runs in a 2.2:1 widescreen frame. Black bars of BAR px top and bottom;
// the evidence tag sits inside the top bar, captions sit just above the bottom bar like film subtitles.
const BAR = 104;
const SHIFT = {}; // shot name → px down, for a picture whose heads sit above the upper bar (filled in as the pictures are reviewed)
// Pictures whose subject sits low, where the captions are: own framing per shot of that picture (first shot, then the closer one).
// The picture is scaled about the subject and moved up; the bottom edge must stay under the lower bar: o_y + (1080 − o_y)·scale + y ≥ 1080 − BAR + 10.
const FRAME = {};
const PUNCH = [
  { o: "34% 46%", a: [1.26, 0, 0], b: [1.33, 0, 0] },
  { o: "66% 52%", a: [1.33, 0, 0], b: [1.26, 0, 0] },
  { o: "50% 38%", a: [1.24, 0, 0], b: [1.31, 0, 0] },
];
const WMOVES = [{ o: "50% 42.4%", a: [1.0, 0, 0], b: [1.04, 0, 0] }, { o: "50% 42.4%", a: [1.04, 0, 0], b: [1.0, 0, 0] }]; // centre of the mat box (tools/mat.py)
/** Credit line of a reproduction: maker, work, date, collection (the shot row, or shots/credits.json when the file is not exactly the
 *  work the row names). `not` = a picture of another Algonquian town or people (John White's North Carolina drawings of 1585), shown
 *  because nothing was drawn at Werowocomoco: the line then opens with "வெரோவோகோமோகோ அல்ல". */
const CREDITS = existsSync(join(ROOT, "shots/credits.json")) ? JSON.parse(readFileSync(join(ROOT, "shots/credits.json"), "utf8")) : {};
const credit = (w0, n) => {
  const w = CREDITS[n] || w0;
  const not = /North Carolina/.test(w0);
  const t = w.replace(/\)\.\s+[^()]*$/, ")").trim(); // the remark after the collection is said by the mark, not printed
  return { not, t };
};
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
    // EP38: a reproduction (look W) that could not be found is left out when the line has a plate that carries its words (script/fx_table.mjs:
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
      shots.push({ plate: String(s.n).padStart(3, "0"), t0: r(E[j]), t1: r(E[j + 1]), cut: j > 0 ? 1 : 0, q: w.q, ...(s.look === "W" ? { w: 1, ...WMOVES[wm++ % 2] } : MOVES[mv]) });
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
      if (k < 2 || s.w) { outS.push(s); continue; } // a reproduction is never cut into closer crops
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
  const P = buildShots(shots, { trans: (i, s) => (isHook ? (s.cut ? { type: i % 2 ? "zoom" : "fade", d: 0.2 } : { type: "fade", d: 0.32 }) : s.cut ? { type: "fade", d: 0.5 } : { type: "fade", d: 0.9 }) }); // chapters: long film dissolves
  const G = grain("p-grain", D, rng(11 + ci), { opacity: 0.15, fps: 24 });
  // film look: a faint projector flicker (a black layer whose opacity jumps a little, 12 times a second)
  { const fr = rng(501 + ci), T = Array.from({ length: 36 }, () => Math.round(fr() * fr() * 55) / 1000);
    G.css += `\n    #p-flick { position: absolute; inset: 0; z-index: 61; background: #000; opacity: 0; pointer-events: none; }`;
    G.html += `    <div id="p-flick" data-layout-ignore></div>\n`;
    G.js += `      { const F = ${JSON.stringify(T)}; for (let f = 0; f < ${Math.ceil(D * 12)}; f++) tl.set("#p-flick", { opacity: F[f % 36] }, f / 12); }\n`; }

  // layer card: on the left a soil profile of four layers, drawn top down, each with its years; the layer of this chapter is lit and a
  // marker comes down to it. On the right "அடுக்கு n / 4", the chapter title, its years and a line of what lies in it. The last chapter
  // ("back up") lights the surface instead and the marker rises. The profile is a drawing of time, not the section of the real trench:
  // the card says so in small letters, as the narration does (N01).
  let cardCss = "", cardHtml = "", cardJs = "";
  if (hasCard) {
    const PC = "#e0a35a", RED = "#cf6a3f", no = Number(clip.sec), up = no > 4;
    const [date = "", sub = ""] = clip.stamp.split(" · ");
    const tl_ = [...clip.title].length, two = tl_ > 20, fs = tl_ <= 14 ? 104 : tl_ <= 20 ? 86 : 74; // a long title takes two balanced lines
    const first = SHOTS.find((x) => x.clip === cid && x.look !== "W" && existsSync(join(ROOT, "out/img", pad3(x.n) + ".jpg")));
    const BG = first ? cardBg(pad3(first.n), CARD) : { css: "", html: "", js: "" };
    const LY = CLIPS.filter((c) => c.title && Number(c.sec) <= 4).map((c) => c.stamp.split(" · ")[0]); // the years of the four layers
    if (LY.length !== 4) throw new Error("four layers expected, got " + LY.length);
    const HS = [116, 150, 150, 150], COL = ["#4b3625", "#6d5338", "#a9803d", "#8d532c"], TOP = 244, X = 170, W = 340;
    const ys = HS.map((_, k) => TOP + HS.slice(0, k).reduce((a_, b_) => a_ + b_, 0));
    const yNow = up ? TOP - 3 : ys[no - 1] + HS[no - 1] / 2, yFrom = up ? ys[3] + HS[3] / 2 : TOP - 3;
    const layers = HS.map((h, k) => `<div id="k-ly${k}" class="k-ly" style="top: ${ys[k]}px; height: ${h}px; background: ${COL[k]}"><span class="k-yr">${esc(LY[k])}</span><span class="k-lno">${k + 1}</span></div>`).join("\n        ");
    cardCss = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #k-card { position: absolute; inset: 0; z-index: 80; }
    #k-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #3b2a1b 0%, #24180e 55%, #120b06 92%); }
${BG.css}
    #k-all { position: absolute; inset: 0; }
    #k-surf { position: absolute; left: ${X - 26}px; top: ${TOP - 6}px; width: ${W + 52}px; height: 6px; background: ${up ? PC : "#8c9a55"}; transform-origin: 0% 50%; }
    .k-ly { position: absolute; left: ${X}px; width: ${W}px; transform-origin: 50% 0%; display: flex; align-items: center; justify-content: space-between; box-sizing: border-box; padding: 0 22px; border-bottom: 2px solid rgba(18,11,6,0.55); }
    .k-yr { font: 600 33px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; letter-spacing: 0.03em; color: #f6efdc; white-space: nowrap; text-shadow: 0 2px 8px rgba(0,0,0,0.7); }
    .k-lno { font: 500 26px/1.2 "NK Oswald", sans-serif; color: rgba(246,239,220,0.55); white-space: nowrap; }
    #k-dim { position: absolute; left: ${X}px; top: ${TOP}px; width: ${W}px; height: ${HS.reduce((a_, b_) => a_ + b_, 0)}px; opacity: 0; }
    .k-dm { position: absolute; left: 0; width: ${W}px; background: rgba(14,9,5,0.72); }
    #k-now { position: absolute; left: ${X - 5}px; top: ${up ? TOP - 12 : ys[no - 1] - 3}px; width: ${W + 4}px; height: ${up ? 12 : HS[no - 1]}px; border: 3px solid ${PC}; box-shadow: 0 0 34px rgba(224,163,90,0.5); opacity: 0; }
    #k-mark { position: absolute; left: ${X + W + 18}px; top: ${yFrom - 2}px; width: 58px; height: 4px; background: ${RED}; opacity: 0; }
    #k-note { position: absolute; left: ${X - 26}px; top: ${ys[3] + HS[3] + 22}px; width: ${W + 52}px; text-align: center; font: 500 22px/1.4 "NK Sans Tamil", sans-serif; color: rgba(246,239,220,0.5); white-space: nowrap; opacity: 0; }
    #k-tx { position: absolute; left: 650px; top: 190px; width: 1130px; height: 640px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; }
    #k-lab { font: 600 44px/1.4 "NK Sans Tamil", sans-serif; color: ${PC}; white-space: nowrap; opacity: 0; }
    #k-lab b { font: 600 62px/1 "NK Oswald", sans-serif; padding: 0 6px 0 12px; color: #f6efdc; }
    #k-lab i { font: 500 40px/1 "NK Oswald", sans-serif; font-style: normal; color: rgba(246,239,220,0.6); }
    #k-title { margin-top: 8px; width: 1130px; font: 700 ${fs}px/${two ? 1.34 : 1.42} "NK Serif Tamil", serif; color: #f4ecdc; ${two ? "text-wrap: balance" : "white-space: nowrap"}; opacity: 0; }
    #k-rule { margin-top: 22px; width: 380px; height: 3px; background: ${RED}; transform-origin: 0% 50%; }
    #k-date { margin-top: 20px; font: 600 50px/1.4 "NK Oswald", "NK Sans Tamil", sans-serif; letter-spacing: 0.03em; color: ${PC}; white-space: nowrap; opacity: 0; }
    #k-sub { font: 500 33px/1.5 "NK Sans Tamil", sans-serif; color: rgba(244,236,220,0.82); white-space: nowrap; opacity: 0; }`;
    cardHtml = `    <div id="k-card" class="clip" data-start="0" data-duration="${r(CARD + 0.5)}" data-track-index="4" data-layout-allow-overflow>
      <div id="k-bg"></div>
${BG.html}      <div id="k-all">
        <div id="k-surf"></div>
        ${layers}
        <div id="k-dim">${HS.map((h, k) => (!up && k === no - 1 ? "" : `<div class="k-dm" style="top: ${ys[k] - TOP}px; height: ${h}px"></div>`)).join("")}</div>
        <div id="k-now"></div>
        <div id="k-mark"></div>
        <div id="k-note">காலத்தின் வரைபடம் · குழியின் உண்மையான சுவர் அல்ல</div>
        <div id="k-tx">
        <div id="k-lab">${up ? "மேற்பரப்பு" : `அடுக்கு<b>${no}</b><i>/ 4</i>`}</div>
        <div id="k-title">${esc(clip.title)}</div>
        <div id="k-rule"></div>
        <div id="k-date">${esc(date)}</div>
        <div id="k-sub">${esc(sub)}</div>
        </div>
      </div>
    </div>\n`;
    cardJs = BG.js + `      tl.fromTo("#k-surf", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "expo.out" }, 0.25);\n` +
      HS.map((_, k) => `      tl.fromTo("#k-ly${k}", { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.32, ease: "power2.out" }, ${r(0.4 + k * 0.16)});\n`).join("") +
      `      tl.fromTo("#k-mark", { opacity: 0, y: 0 }, { opacity: 1, y: 0, duration: 0.2, ease: "power1.out" }, 1.05);
      tl.to("#k-mark", { y: ${r(yNow - yFrom)}, duration: ${r(0.35 + Math.abs(yNow - yFrom) / 900)}, ease: "power2.inOut" }, 1.15);
      tl.fromTo("#k-dim", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 1.55);
      tl.fromTo("#k-now", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.7);
      tl.fromTo("#k-note", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.2);
      tl.fromTo("#k-lab", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, 0.55);
      tl.fromTo("#k-title", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.8);
      tl.fromTo("#k-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, 1.3);
      tl.fromTo("#k-date", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.6);
      tl.fromTo("#k-sub", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.85);
      tl.to("#k-all", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(CARD - 0.35)});
      tl.to("#k-card", { opacity: 0, duration: 0.5, ease: "power1.inOut" }, ${CARD});\n`;
  }
  // credits of the reproductions: one line inside the lower bar while the work is on screen (artist, work, collection)
  let credCss = "", credHtml = "", credJs = "";
  {
    const runs = [];
    for (const sh of shots) { if (!sh.w) continue; const last = runs.at(-1); if (last && last.plate === sh.plate && Math.abs(last.t1 - sh.t0) < 0.05) last.t1 = sh.t1; else runs.push({ plate: sh.plate, t0: sh.t0, t1: sh.t1 }); }
    if (runs.length) credCss = `    ${FONTS.sansTa}
    ${FONTS.oswald}
    .p-cred { position: absolute; left: 0; bottom: 0; width: 1920px; height: ${BAR}px; z-index: 86; display: flex; align-items: center; justify-content: center; }
    .p-cred-in { font: 500 24px/1.4 "NK Oswald", "NK Sans Tamil", sans-serif; letter-spacing: 0.04em; color: rgba(246,239,220,0.82); white-space: nowrap; opacity: 0; }
    .p-cred-not { color: #e0a35a; padding-right: 14px; }`;
    runs.forEach((rn, k) => {
      const row = SHOTS.find((x) => x.n === Number(rn.plate)), c_ = credit(row.work, row.n), n_ = [...c_.t].length, fs = n_ <= 125 ? 24 : n_ <= 150 ? 21 : 18;
      const a0 = r(Math.max(hasCard ? CARD + 0.3 : 0.2, rn.t0 + 0.25)), a1 = r(Math.min(D - 0.1, rn.t1 - 0.1));
      if (a1 - a0 < 0.8) return;
      credHtml += `    <div id="cr${k}" class="p-cred clip" data-start="${a0}" data-duration="${r(a1 - a0)}" data-track-index="6" data-layout-allow-overflow><div id="cr${k}-in" class="p-cred-in" style="font-size: ${fs}px">${c_.not ? `<span class="p-cred-not">வெரோவோகோமோகோ அல்ல ·</span>` : ""}${esc(c_.t)}</div></div>\n`;
      credJs += `      tl.fromTo("#cr${k}-in", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${a0});
      tl.to("#cr${k}-in", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
    });
  }
  const fadeOut = partial || !next || !!next.title || (isHook && next.sec !== "HOOK"); // the end of the hook and of every chapter fades to black
  const outD = partial ? 0.7 : 1.4;
  const pic = scene({
    id: "pic",
    css: `${P.css}
${G.css}
${cardCss}
${credCss}
    #p-vig { position: absolute; inset: 0; z-index: 50; pointer-events: none; background: linear-gradient(180deg, rgba(14,9,6,0) 58%, rgba(14,9,6,0.7) 100%), radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(14,9,6,0.46) 100%); }
    .p-bar { position: absolute; left: 0; width: 1920px; height: ${BAR}px; background: #000; z-index: 85; pointer-events: none; }
    #p-bar-t { top: 0; } #p-bar-b { bottom: 0; }
    #p-out { position: absolute; inset: 0; z-index: 90; }
    #p-out-fill { position: absolute; inset: 0; background: #000; opacity: 0; }`,
    html: `${P.html}    <div id="p-vig" data-layout-ignore></div>
    <div id="p-bar-t" class="p-bar" data-layout-ignore></div>
    <div id="p-bar-b" class="p-bar" data-layout-ignore></div>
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
  merged.forEach((c, i) => {
    const start = r(Math.max(0.05, c.t0 - 0.07));
    const nx = merged[i + 1];
    const end = r(Math.min(nx ? nx.t0 - 0.09 : D - 0.1, c.vEnd + 0.5));
    const id = `c${++n}`;
    cHtml += `    <div id="${id}" class="c-cap clip" data-start="${start}" data-duration="${r(end - start)}" data-track-index="1"><div id="${id}-in" class="c-in"${(SMALLCAP[cid] || []).includes(id) ? ' style="font-size:45px"' : ""}>${esc(c.text).replace(/(\S+-\S+)/g, '<span style="white-space:nowrap">$1</span>')}</div></div>\n`; // a token like 10-ல must not break at its hyphen
    cJs += `      tl.fromTo("#${id}-in", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, ${start});
      tl.to("#${id}-in", { opacity: 0, duration: 0.1, ease: "power2.in" }, ${r(end - 0.11)});\n`;
  });
  const cap = scene({
    id: "cap",
    css: `    ${FONTS.sansTa}
    .c-cap { position: absolute; left: 190px; width: 1540px; bottom: ${BAR + 18}px; text-align: center; }
    .c-in { opacity: 0; font: 560 52px/1.4 "NK Sans Tamil", sans-serif; color: #ffffff; text-wrap: balance; text-shadow: 0 0 5px rgba(0,0,0,0.95), 0 2px 12px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.75); }`,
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
    oHtml += `    <div id="${id}" class="o-tag clip" data-start="${start}" data-duration="${r(end - start)}" data-track-index="1"><div id="${id}-in" class="o-in o-${tag}">${no ? `<span class="o-no">${no}<span class="o-of">/${FACTS}</span></span>` : `<span class="o-dot"></span>`}<span class="o-tx">${esc(TAGS[tag])}</span></div></div>\n`;
    oJs += `      tl.fromTo("#${id}-in", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.28, ease: "power3.out" }, ${start});
      tl.to("#${id}-in", { opacity: 0, duration: 0.2, ease: "power2.in" }, ${r(end - 0.22)});\n`;
    i = j;
  }
  // ── subscribe pop-up (chapter 1 only): silent, 5 s, top right
  let sCss = "", sHtml = "", sJs = "";
  if (cid === "N02" && !partial) {
    const w5 = win.find((x) => x.q === 0) ?? win[Math.min(2, win.length - 1)]; // EP22: fact 3, the brain (about 60 s into the film; the stat card is on the left, the pop-up on the right)
    const T0 = r(w5.t0), BX = 648, BY = 76;
    const BELL = "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z";
    sCss = `
    #s-pop { position: absolute; left: 1036px; top: ${BAR + 24}px; width: 820px; height: 400px; }
    #s-card { position: absolute; left: 0; top: 0; width: 820px; height: 148px; border-radius: 26px; background: ${C.navy}; border: 1.5px solid rgba(243,212,138,0.55); box-shadow: 0 10px 40px rgba(0,0,0,0.55); opacity: 0; }
    #s-logo { position: absolute; left: 20px; top: 20px; width: 108px; height: 108px; border-radius: 54px; border: 2.5px solid ${C.gold}; object-fit: cover; }
    #s-name { position: absolute; left: 150px; top: 28px; width: 360px; font: 650 35px/1.4 "NK Sans Tamil", sans-serif; color: ${C.cream}; white-space: nowrap; }
    #s-at { position: absolute; left: 152px; top: 88px; width: 360px; font: 500 26px/1.3 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${C.gold}; white-space: nowrap; }
    #s-btn { position: absolute; left: 528px; top: 34px; width: 270px; height: 80px; }
    .s-face { position: absolute; inset: 0; border-radius: 40px; display: flex; align-items: center; justify-content: center; gap: 10px; font: 600 35px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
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
          <div id="s-grey" class="s-face"><svg id="s-bell" width="32" height="32" viewBox="0 0 24 24"><path d="${BELL}" fill="${C.gold}"/></svg><span>SUBSCRIBED</span></div>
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
  const ovl = scene({
    id: "ovl",
    css: `    ${FONTS.sansTa}
    ${FONTS.oswald}${sCss}
    .o-tag { position: absolute; left: 64px; top: 21px; width: 680px; height: 64px; }
    .o-in { opacity: 0; display: inline-flex; align-items: center; gap: 16px; padding: 7px 4px 7px 0; }
    .o-dot { width: 4px; height: 40px; background: #e0a35a; }
    .o-H .o-dot { background: #cf6a3f; } .o-H .o-tx { color: #f0b08a; }
    .o-O .o-dot { background: rgba(244,236,220,0.45); } .o-O .o-tx { color: rgba(243,234,214,0.75); font-style: italic; }
    .o-no { font: 600 34px/1.2 "NK Oswald", sans-serif; color: ${C.gold}; letter-spacing: 0.02em; padding-right: 14px; border-right: 1.5px solid rgba(243,212,138,0.45); white-space: nowrap; }
    .o-of { font-size: 24px; color: rgba(243,212,138,0.7); }
    .o-tx { font: 600 30px/1.4 "NK Sans Tamil", sans-serif; color: #f3ead6; white-space: nowrap; }`,
    html: (oHtml || `    <div id="g0" class="o-tag clip" data-start="0" data-duration="0.1" data-track-index="1"></div>\n`) + sHtml, js: oJs + sJs,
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
  const FXR = buildFx({ cid, win, lead, D, plateOf, shotsOf: (q) => SHOTS.filter((s) => s.clip === cid && s.q === q).map((s) => ({ plate: pad3(s.n), name: s.name })) });
  const gfx = scene({ id: "gfx", css: FXR.css, html: FXR.html, js: FXR.js });
  audio.push(...FXR.audio);

  // ── write
  const dir = join(ROOT, "film", cid);
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "index.html"), index({ title: `EP38 ${cid} ${clip.slug}`, dur: D, bg: "#000", hosts: [{ id: "pic" }, { id: "gfx" }, { id: "ovl" }, { id: "cap", kind: "captions" }], audio }));
  writeFileSync(join(dir, "compositions/pic.html"), pic);
  writeFileSync(join(dir, "compositions/gfx.html"), gfx);
  writeFileSync(join(dir, "compositions/cap.html"), cap);
  writeFileSync(join(dir, "compositions/ovl.html"), ovl);
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: `nk-ep38-${cid}`, name: `EP38 ${cid}`, createdAt: "2026-12-09T08:00:00.000Z" }, null, 2) + "\n");
  const link = join(dir, "assets");
  rmSync(link, { recursive: true, force: true });
  symlinkSync("../../shared", link);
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
