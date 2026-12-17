// Atlas Studio V2 picture engine — cinematic shot language for image-based films.
// Ported and rebuilt from the studied reference craft (arena/d486087a, read-only):
// per-shot Ken Burns camera moves, a 12-type transition library, 2.2:1 letterbox,
// stepped film grain, projector flicker, peak-aligned SFX, subtitle captions,
// and the hand-held letter prop (an Atlas original).
// Everything is static HTML + a paused GSAP timeline: render-safe, deterministic.
import { r, rng, esc, syl, units, chunks } from "./lib.mjs";

// ── Sound design ────────────────────────────────────────────────────────────
// Bundled effects (Pixabay licence, staged in engine/assets/sfx). peak = seconds
// into the file where the sound hits; the placer lands the peak one frame after
// the picture event so sound and image agree to the frame.
export const SFX = {
  riser: { dur: 4.3, peak: 3.47 },
  "impact-bass-1": { dur: 2.1, peak: 0.073 },
  "impact-bass-2": { dur: 2.59, peak: 0.03 },
  whoosh: { dur: 0.57, peak: 0.162 },
  "whoosh-short": { dur: 0.57, peak: 0.162 },
  "whoosh-cinematic": { dur: 4.4, peak: 2.5 },
  pop: { dur: 0.7, peak: 0.12 },
  "key-press": { dur: 0.4, peak: 0.076 },
  "click-soft": { dur: 0.36, peak: 0.073 },
};
let sfxN = 0;
/** Place an effect so its peak lands one frame after the event at time t. */
export function sfx(name, t, vol = 0.3, total = Infinity) {
  const m = SFX[name];
  let start = t + 1 / 30 - m.peak, mstart = 0;
  if (start < 0) { mstart = -start; start = 0; }
  const dur = Math.min(m.dur - mstart, total - start - 0.02);
  return { id: `fx${++sfxN}-${name}`, src: `assets/sfx/${name}.mp3`, start: r(start), dur: r(Math.max(0.1, dur)), vol, mstart: r(mstart) };
}
/** Low room-tone bed under a whole clip (the "silence that isn't silent"). */
export function roomTone(dur, vol = 0.05) {
  return { id: "amb-room", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(Math.max(0.1, dur - 0.02)), vol, mstart: 0 };
}

// ── Camera language ─────────────────────────────────────────────────────────
// Each move: transform-origin + a [scale, x, y] → [scale, x, y] drift. Cycled
// with a seeded shuffle so no two neighbours share a move.
export const MOVES = [
  { o: "50% 50%", a: [1.06, 0, 0], b: [1.14, 0, 0] },
  { o: "50% 45%", a: [1.15, 0, 0], b: [1.07, 0, 0] },
  { o: "40% 50%", a: [1.12, 34, 0], b: [1.12, -34, 0] },
  { o: "60% 50%", a: [1.12, -34, 0], b: [1.12, 34, 0] },
  { o: "50% 60%", a: [1.1, 0, 18], b: [1.15, 0, -14] },
  { o: "35% 40%", a: [1.07, 0, 0], b: [1.17, 0, 0] },
  { o: "65% 55%", a: [1.17, 0, 0], b: [1.08, 0, 0] },
];
// A picture held past HOLD seconds becomes two or three shots: the wide one, then
// closer crops (the "punch-in" that keeps a long beat alive).
export const PUNCH = [
  { o: "34% 46%", a: [1.26, 0, 0], b: [1.33, 0, 0] },
  { o: "66% 52%", a: [1.33, 0, 0], b: [1.26, 0, 0] },
  { o: "50% 38%", a: [1.24, 0, 0], b: [1.31, 0, 0] },
];
export const HOLD = 9.5;

// ── The shot builder ────────────────────────────────────────────────────────
// Each shot: { plate, t0, t1, o, a, b, cut?, ease? }. cut=1 → hard cut at entry
// (otherwise a transition). trans(i, shot, prev) picks the transition.
// Types: cut fade wipe wipeUp iris push zoomThrough whip blur slideUp diag zoom
export function buildShots(shots, opt = {}) {
  const {
    pfx = "p",
    W = 1920,
    H = 1080,
    trans = (i, s) => (s.cut ? { type: "fade", d: 0.5 } : { type: "fade", d: 0.9 }),
    src = (s) => `assets/img/${s.plate}.jpg`,
    track = 2,
    z0 = 1,
  } = opt;
  const tr = shots.map((s, i) => (i === 0 ? { type: "cut", d: 0 } : trans(i, s, shots[i - 1])));
  let html = "", js = "";
  shots.forEach((s, i) => {
    const d = tr[i].d;
    const dn = i + 1 < shots.length ? tr[i + 1].d : 0;
    const start = r(Math.max(0, s.t0 - d / 2));
    const end = r(i + 1 < shots.length ? shots[i + 1].t0 + dn / 2 : s.t1);
    const dur = r(end - start);
    const id = `${pfx}${i + 1}`;
    html += `    <div id="${id}" class="${pfx}-shot clip" data-start="${start}" data-duration="${dur}" data-track-index="${track + (i % 2)}" style="z-index: ${z0 + i}">
      <div id="${id}-tr" class="${pfx}-tr"><div id="${id}-kb" class="${pfx}-kb" style="transform-origin: ${s.o}"><img src="${src(s)}" alt="" /></div></div>
    </div>\n`;
    const A = s.a, B = s.b;
    js += `      tl.fromTo("#${id}-kb", { scale: ${A[0]}, x: ${A[1]}, y: ${A[2]} }, { scale: ${B[0]}, x: ${B[1]}, y: ${B[2]}, duration: ${dur}, ease: "${s.ease ?? "none"}" }, ${start});\n`;
    const T = tr[i];
    if (T.type === "fade") js += `      tl.fromTo("#${id}-tr", { opacity: 0 }, { opacity: 1, duration: ${d}, ease: "power1.inOut" }, ${start});\n`;
    if (T.type === "wipe") js += `      tl.fromTo("#${id}-tr", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: ${d}, ease: "power3.inOut" }, ${start});\n`;
    if (T.type === "wipeUp") js += `      tl.fromTo("#${id}-tr", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: ${d}, ease: "power3.inOut" }, ${start});\n`;
    if (T.type === "iris") js += `      tl.fromTo("#${id}-tr", { clipPath: "circle(0% at ${T.at ?? "50% 50%"})" }, { clipPath: "circle(75% at ${T.at ?? "50% 50%"})", duration: ${d}, ease: "power2.inOut" }, ${start});\n`;
    if (T.type === "push") {
      js += `      tl.fromTo("#${id}-tr", { x: ${W} }, { x: 0, duration: ${d}, ease: "power3.inOut" }, ${start});\n`;
      js += `      tl.fromTo("#${pfx}${i}-tr", { x: 0 }, { x: ${-W}, duration: ${d}, ease: "power3.inOut", immediateRender: false }, ${start});\n`;
    }
    if (T.type === "zoomThrough") {
      js += `      tl.fromTo("#${id}-tr", { opacity: 0, scale: 0.72 }, { opacity: 1, scale: 1, duration: ${d}, ease: "power3.out" }, ${start});\n`;
      js += `      tl.to("#${pfx}${i}-tr", { scale: 1.9, filter: "blur(14px)", duration: ${d}, ease: "power3.in" }, ${start});\n`;
    }
    if (T.type === "whip") {
      js += `      tl.fromTo("#${id}-tr", { x: ${W}, filter: "blur(22px)" }, { x: 0, filter: "blur(0px)", duration: ${d}, ease: "power4.inOut" }, ${start});\n`;
      js += `      tl.to("#${pfx}${i}-tr", { x: ${-W}, filter: "blur(22px)", duration: ${d}, ease: "power4.inOut" }, ${start});\n`;
    }
    if (T.type === "blur") {
      js += `      tl.fromTo("#${id}-tr", { opacity: 0, filter: "blur(30px)" }, { opacity: 1, filter: "blur(0px)", duration: ${d}, ease: "power2.inOut" }, ${start});\n`;
      js += `      tl.to("#${pfx}${i}-tr", { filter: "blur(30px)", duration: ${d}, ease: "power2.inOut" }, ${start});\n`;
    }
    if (T.type === "slideUp") js += `      tl.fromTo("#${id}-tr", { yPercent: 100 }, { yPercent: 0, duration: ${d}, ease: "expo.out" }, ${start});\n`;
    if (T.type === "diag") js += `      tl.fromTo("#${id}-tr", { clipPath: "polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)" }, { clipPath: "polygon(-60% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: ${d}, ease: "power2.inOut" }, ${start});\n`;
    if (T.type === "zoom") js += `      tl.fromTo("#${id}-tr", { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: ${d}, ease: "power3.out" }, ${start});\n`;
  });
  const css = `    .${pfx}-shot { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
    .${pfx}-tr, .${pfx}-kb { position: absolute; inset: 0; }
    .${pfx}-kb img { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; }`;
  return { html, js, css, tr };
}

// ── Film look: letterbox, grain, flicker ─────────────────────────────────────
// The picture runs in a 2.2:1 widescreen frame (bars top and bottom), with
// stepped grain 24×/s and a faint projector flicker.
export function filmLook({ id = "look", D, rand, bar = 104, grainOp = 0.14, z = 55, W = 1920, H = 1080 }) {
  const N = 24;
  const tbl = Array.from({ length: N }, () => [Math.round(rand() * 240), Math.round(rand() * 240)]);
  let css = `    #${id}-bar-t, #${id}-bar-b { position: absolute; left: 0; width: ${W}px; height: ${bar}px; background: #000; z-index: ${z}; pointer-events: none; }
    #${id}-bar-t { top: 0; } #${id}-bar-b { bottom: 0; }
    #${id}-grain { position: absolute; left: -256px; top: -256px; width: 2432px; height: 2432px; background: url("assets/tex/grain.png"); mix-blend-mode: overlay; opacity: ${grainOp}; z-index: ${z + 1}; pointer-events: none; }
    #${id}-flick { position: absolute; inset: 0; z-index: ${z + 2}; background: #000; opacity: 0; pointer-events: none; }
    #${id}-vig { position: absolute; inset: 0; z-index: ${z - 1}; pointer-events: none; background: radial-gradient(ellipse 130% 110% at 50% 46%, transparent 62%, rgba(0,0,0,0.38) 100%); }`;
  let html = `    <div id="${id}-vig" data-layout-ignore></div>
    <div id="${id}-grain" data-layout-ignore></div>
    <div id="${id}-flick" data-layout-ignore></div>
    <div id="${id}-bar-t" data-layout-ignore></div>
    <div id="${id}-bar-b" data-layout-ignore></div>\n`;
  let js = `      { const G = ${JSON.stringify(tbl)}; for (let f = 0; f < ${Math.ceil(D * 24)}; f++) tl.set("#${id}-grain", { x: G[f % ${N}][0], y: G[f % ${N}][1] }, f / 24); }\n`;
  { const fr = rng(Math.floor(rand() * 1e6)), T = Array.from({ length: 36 }, () => Math.round(fr() * fr() * 55) / 1000);
    js += `      { const F = ${JSON.stringify(T)}; for (let f = 0; f < ${Math.ceil(D * 12)}; f++) tl.set("#${id}-flick", { opacity: F[f % 36] }, f / 12); }\n`; }
  return { css, html, js };
}

// ── Subtitle captions ───────────────────────────────────────────────────────
// One caption per sentence unit (measured by the aligner), sitting just above
// the bottom bar like film subtitles. A unit longer than `max` chars becomes
// two groups; short neighbours merge. Words of a split sentence arrive with
// their own weight-estimated time so the caption grows with the voice.
export function subtitles(win, { lead, pfx = "c", max = 64, kit, bar = 104, skip = new Set() }) {
  let html = "", js = "";
  let n = 0;
  const groups = [];
  for (const w of win) {
    if (skip.has(w.q) || !w.l.text) continue;
    const U = w.a.un && w.a.un.length ? w.a.un : [[w.a.a0, w.a.a1]];
    const parts = units(w.l.text);
    // align measured units to sentence parts (same split rule as the aligner)
    if (parts.length === U.length) {
      parts.forEach((p, k) => groups.push({ q: w.q, text: p, t0: lead + U[k][0], t1: lead + U[k][1] }));
    } else {
      const tot = parts.reduce((a, p) => a + syl(p), 0);
      let t = w.a.a0;
      parts.forEach((p) => {
        const d = ((w.a.a1 - w.a.a0) * syl(p)) / tot;
        groups.push({ q: w.q, text: p, t0: r(lead + t), t1: r(lead + t + d) });
        t += d;
      });
    }
  }
  // split long groups; each chunk gets its proportional share of the sentence window
  const shown = [];
  for (const g of groups) {
    const cs = chunks(g.text, max);
    if (cs.length === 1) { shown.push({ ...g, text: cs[0], split: false }); continue; }
    const wts = cs.map(syl), tot = wts.reduce((a, b) => a + b, 0);
    let t = g.t0;
    cs.forEach((c, k) => {
      const d = ((g.t1 - g.t0) * wts[k]) / tot;
      shown.push({ ...g, text: c, t0: r(t), t1: r(t + d), split: k > 0 });
      t += d;
    });
  }
  shown.forEach((g) => {
    const start = r(Math.max(0.1, g.t0 - 0.08));
    const nextStart = shown[shown.indexOf(g) + 1] ? shown[shown.indexOf(g) + 1].t0 - 0.08 : Infinity;
    const end = r(Math.min(g.t1 + 0.32, nextStart - 0.04));
    const id = `${pfx}${++n}`;
    const ws = g.text.split(/\s+/);
    // weight-estimated word times inside the group
    const wt = ws.map(syl); const tot = wt.reduce((a, b) => a + b, 0);
    let t = g.t0;
    const wTimes = ws.map((_, k) => { const d = ((g.t1 - g.t0) * wt[k]) / tot; const s = t; t += d; return s; });
    html += `    <div id="${id}" class="${pfx}-cap clip" data-start="${start}" data-duration="${r(end - start)}" data-track-index="1"><div id="${id}-in" class="${pfx}-in">${ws
      .map((x, k) => `<span id="${id}-w${k}" class="${pfx}-w">${esc(x)}</span>`)
      .join(" ")}</div></div>\n`;
    js += `      tl.fromTo("#${id}-in", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, ${start});\n`;
    if (g.split) {
      wTimes.forEach((t0, k) => {
        if (k === 0) return;
        const at = r(Math.max(start + 0.05, lead >= 0 ? t0 - 0.03 : t0));
        js += `      tl.fromTo("#${id}-w${k}", { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "power2.out" }, ${at});\n`;
      });
    }
    js += `      tl.to("#${id}-in", { opacity: 0, duration: 0.14, ease: "power2.in" }, ${r(end - 0.15)});\n`;
  });
  const css = `    ${pfx}-cap { position: absolute; }
    .${pfx}-cap { left: 0; bottom: ${bar + 26}px; width: 100%; display: flex; justify-content: center; z-index: 70; }
    .${pfx}-in { max-width: 1560px; text-align: center; font: 600 44px/1.32 "${kit.fontText}", sans-serif; color: ${kit.ink}; letter-spacing: 0.005em; text-wrap: balance; text-shadow: 0 2px 18px rgba(0,0,0,0.85), 0 0 4px rgba(0,0,0,0.6); }
    .${pfx}-w { opacity: 1; }`;
  return { html, js, css, groups: shown };
}

// ── The hand-held letter prop (Atlas original) ───────────────────────────────
// A hand enters from the lower-right holding an old letter up into frame;
// the paper settles tilted, the seal catches light, handwriting rows dim in.
// Pure code (SVG hand + paper): render-safe, stylized, no facsimile.
export function letterProp({ id = "prop", t, dur, lines = 3, seal = true, kit, W = 1920, H = 1080 }) {
  const px = 960, py = 560, pw = 620, phh = 440; // paper centre and size
  const rows = Array.from({ length: lines }, (_, i) => {
    const w = 470 - (i % 3) * 60;
    return `<line x1="${px - w / 2}" y1="${py - 130 + i * 34}" x2="${px - w / 2 + w}" y2="${py - 130 + i * 34}"/>`;
  }).join("");
  let css = `    #${id} { position: absolute; inset: 0; z-index: 50; }
    #${id}-hand { position: absolute; inset: 0; }
    #${id}-paper { transform-origin: ${px}px ${py + phh / 2}px; }
    #${id}-row { stroke: ${kit.ink}; stroke-width: 7; opacity: 0; stroke-linecap: round; }
    #${id}-seal { fill: #7a2f22; stroke: ${kit.accent}; stroke-width: 3; opacity: 0; }`;
  let html = `    <div id="${id}" class="clip" data-start="${r(t)}" data-duration="${r(dur)}" data-track-index="6" data-layout-allow-overflow>
      <svg id="${id}-hand" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
        <g id="${id}-paper">
          <path d="M ${px - pw / 2} ${py - phh / 2} L ${px + pw / 2} ${py - phh / 2} L ${px + pw / 2} ${py + phh / 2} L ${px - pw / 2} ${py + phh / 2} Z" fill="#efe7d4" stroke="rgba(0,0,0,0.35)" stroke-width="3"/>
          <path d="M ${px - pw / 2 + 26} ${py - phh / 2 + 26} L ${px + pw / 2 - 26} ${py - phh / 2 + 26}" stroke="${kit.accent}" stroke-width="4" opacity="0.8"/>
          <g id="${id}-rows">${rows}</g>
          ${seal ? `<circle id="${id}-seal" cx="${px + pw / 2 - 64}" cy="${py + phh / 2 - 64}" r="34"/>` : ""}
        </g>
        <g id="${id}-fingers" fill="#c99e7c" stroke="rgba(0,0,0,0.4)" stroke-width="4">
          <path d="M ${px + pw / 2 - 30} ${py + phh / 2 - 10} q 120 60 200 170 q 18 30 -14 40 q -40 12 -96 -30 q -70 -52 -110 -140 Z"/>
          <path d="M ${px + pw / 2 + 60} ${py + phh / 2 + 30} q 130 90 190 250 q 12 28 -18 36 q -44 8 -100 -44 q -78 -72 -102 -180 Z" opacity="0.92"/>
        </g>
      </svg>
    </div>\n`;
  let js = `      tl.fromTo("#${id}-hand", { x: 620, y: 380, rotation: 16 }, { x: 0, y: 0, rotation: 0, duration: 0.7, ease: "power3.out" }, ${r(t + 0.05)});
      tl.fromTo("#${id}", { opacity: 0 }, { opacity: 1, duration: 0.2 }, ${r(t)});\n`;
  rows.split("\n").forEach((_, i) => {
    js += `      tl.fromTo("#${id}-rows line:nth-child(${i + 1})", { opacity: 0, x: -14 }, { opacity: 0.55, x: 0, duration: 0.3, ease: "power2.out" }, ${r(t + 0.55 + i * 0.22)});\n`;
  });
  if (seal) js += `      tl.fromTo("#${id}-seal", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.34, ease: "back.out(2)" }, ${r(t + 0.5 + lines * 0.22 + 0.1)});\n`;
  js += `      tl.to("#${id}-paper", { rotation: -1.6, duration: ${r(dur)}, ease: "sine.inOut" }, ${r(t + 0.75)});
      tl.to("#${id}", { opacity: 0, y: 60, duration: 0.4, ease: "power2.in" }, ${r(t + dur - 0.42)});\n`;
  return { css, html, js, sfx: [sfx("whoosh-short", t + 0.4, 0.16, t + dur), sfx("pop", t + 0.5 + lines * 0.22 + 0.1, 0.14, t + dur)] };
}
