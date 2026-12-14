// AW EP05 helper library (EP01 → EP04 lineage) — the generic composition helpers adapted from the reference
// kit/gen/lib.mjs (scene/index/buildShots/rng/esc/sfx/grain) with Sinhala fonts (Noto Sans/
// Serif Sinhala + Oswald) and lang="si". Sample-specific data from the reference was left out.
export const r = (x) => Math.round(x * 1000) / 1000;
export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Deterministic PRNG for jitter tables written into the files. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── Fonts: Noto Sans Sinhala (captions, tags, UI), Noto Serif Sinhala (titles), Oswald (numbers).
// Each weight needs its Sinhala-subset and Latin-subset faces with unicode-ranges, so mixed
// Sinhala + digits text resolves inside one family.
const SIN = "U+0964-0965,U+0D81-0DF4,U+1CF2,U+200C-200D,U+25CC,U+111E1-111F4";
const LAT = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const FF = (family, file, weight, range = "") =>
  `@font-face{font-family:"${family}";src:url("assets/fonts/${file}");font-weight:${weight};font-style:normal;font-display:block;${range ? `unicode-range:${range};` : ""}}`;
const sansW = (w) =>
  FF("AW Sans", `noto-sans-sinhala-sinhala-${w}-normal.woff2`, w, SIN) +
  FF("AW Sans", `noto-sans-sinhala-latin-${w}-normal.woff2`, w, LAT);
const serifW = (w) =>
  FF("AW Serif", `noto-serif-sinhala-sinhala-${w}-normal.woff2`, w, SIN) +
  FF("AW Serif", `noto-serif-sinhala-latin-${w}-normal.woff2`, w, LAT);
// The stacks name "Noto Sans Sinhala" / "Noto Serif Sinhala" as fallbacks. hyperframes lint treats
// a family with no @font-face as an error (a cloud renderer has no OS copy), so the same files are
// declared again under those names: the fallback is real and the lint is clean.
const alias = (name, file) => (w) => FF(name, file(w), w);
const sansAlias = [400, 500, 600, 700].map(alias("Noto Sans Sinhala", (w) => `noto-sans-sinhala-sinhala-${w}-normal.woff2`)).join("\n    ");
const serifAlias = [400, 700].map(alias("Noto Serif Sinhala", (w) => `noto-serif-sinhala-sinhala-${w}-normal.woff2`)).join("\n    ");
export const FONTS = {
  sans: [400, 500, 600, 700].map(sansW).join("\n    ") + "\n    " + sansAlias,
  serif: [400, 700].map(serifW).join("\n    ") + "\n    " + serifAlias,
  oswald: FF("AW Oswald", "Oswald-VF.ttf", "200 700"),
  stack: '"AW Sans", "Noto Sans Sinhala", sans-serif',
  stackSerif: '"AW Serif", "Noto Serif Sinhala", serif',
  stackNum: '"AW Oswald", "AW Sans", sans-serif',
};

// ── Film grain: an oversized noise layer stepped to a new offset 12× a second (seeded table).
export function grain(id, dur, rand, { fps = 12, opacity = 0.16, z = 60, blend = "overlay" } = {}) {
  const N = 24;
  const tbl = Array.from({ length: N }, () => [Math.round(rand() * 240), Math.round(rand() * 240)]);
  return {
    css: `    #${id} { position: absolute; left: -256px; top: -256px; width: 2432px; height: 2432px; background: url("assets/tex/grain.png"); mix-blend-mode: ${blend}; opacity: ${opacity}; z-index: ${z}; pointer-events: none; }`,
    html: `    <div id="${id}" data-layout-ignore></div>\n`,
    js: `      { const G = ${JSON.stringify(tbl)}; for (let f = 0; f < ${Math.ceil(dur * fps)}; f++) tl.set("#${id}", { x: G[f % ${N}][0], y: G[f % ${N}][1] }, f / ${fps}); }\n`,
  };
}

// ── File writers
/** A scene file: everything inside <template>, root styled as #root. */
export function scene({ id, W = 1920, H = 1080, css = "", html = "", js = "" }) {
  return `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; }
${css}
  </style>
  <div id="root" data-composition-id="${id}" data-width="${W}" data-height="${H}">
${html}
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
${js}
      window.__timelines["${id}"] = tl;
    })();
  </script>
</template>
`;
}
/** index.html: scene hosts + audio only. */
export function index({ title, W = 1920, H = 1080, dur, bg = "#000", hosts, audio = [], lang = "si" }) {
  const hostTags = hosts
    .map(
      (h, i) => `      <div
        id="${h.id}"
        data-composition-id="${h.id}"
        data-composition-src="compositions/${h.id}.html"
        data-start="${h.start ?? 0}"
        data-duration="${h.dur ?? dur}"
        data-track-index="${i + 1}"
        data-track-kind="${h.kind ?? "graphics"}"
        data-width="${W}"
        data-height="${H}"
        style="z-index: ${h.z ?? i + 1}"
      ></div>`,
    )
    .join("\n");
  const audioTags = audio
    .map(
      (a, i) =>
        `      <audio id="${a.id}" class="clip" src="${a.src}" data-start="${r(a.start)}" data-duration="${r(a.dur)}"${
          a.mstart ? ` data-media-start="${r(a.mstart)}"` : ""
        } data-track-index="${hosts.length + i + 1}" data-volume="${a.vol ?? 1}"></audio>`,
    )
    .join("\n");
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <title>${title}</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: ${bg}; }
      #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: ${bg}; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${dur}" data-width="${W}" data-height="${H}">
${hostTags}
${audioTags}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
}

// ── Picture builder: each shot is one timed clip (.tr carries the transition, .kb the move).
export function buildShots(shots, opt = {}) {
  const {
    pfx = "p",
    W = 1920,
    H = 1080,
    trans = (i, s) => (s.cut ? { type: "cut", d: 0 } : { type: "fade", d: 0.8 }),
    src = (s) => `assets/plates/${s.plate}.jpg`,
    kbEase = "none",
    kbScale = 1,
    z0 = 1,
    track = 1,
  } = opt;
  const tr = shots.map((s, i) => (i === 0 ? { type: "cut", d: 0 } : trans(i, s, shots[i - 1])));
  let html = "";
  let js = "";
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
    const sc = (v) => r(1 + (v - 1) * (v > 1.3 ? 1 : kbScale));
    js += `      tl.fromTo("#${id}-kb", { scale: ${sc(A[0])}, x: ${r(A[1] * kbScale)}, y: ${r(A[2] * kbScale)} }, { scale: ${sc(B[0])}, x: ${r(B[1] * kbScale)}, y: ${r(B[2] * kbScale)}, duration: ${dur}, ease: "${s.ease ?? kbEase}" }, ${start});\n`;
    const T = tr[i];
    if (T.type === "fade") js += `      tl.fromTo("#${id}-tr", { opacity: 0 }, { opacity: 1, duration: ${d}, ease: "power1.inOut" }, ${start});\n`;
    if (T.type === "wipe") js += `      tl.fromTo("#${id}-tr", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: ${d}, ease: "power3.inOut" }, ${start});\n`;
    if (T.type === "zoom") js += `      tl.fromTo("#${id}-tr", { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: ${d}, ease: "power3.out" }, ${start});\n`;
    if (T.type === "push") {
      js += `      tl.fromTo("#${id}-tr", { x: ${W} }, { x: 0, duration: ${d}, ease: "power3.inOut" }, ${start});\n`;
      js += `      tl.fromTo("#${pfx}${i}-tr", { x: 0 }, { x: ${-W}, duration: ${d}, ease: "power3.inOut", immediateRender: false }, ${start});\n`;
    }
  });
  const css = `    .${pfx}-shot { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
    .${pfx}-tr, .${pfx}-kb { position: absolute; inset: 0; }
    .${pfx}-kb img { position: absolute; left: 0; top: 0; width: ${W}px; height: ${H}px; object-fit: cover; }`;
  return { html, js, css, tr };
}

// ── Bundled sound effects (reference set, Pixabay licence). peak = seconds into the file.
const SFX = {
  riser: { dur: 4.3, peak: 3.47 },
  "impact-bass-1": { dur: 2.1, peak: 0.073 },
  "impact-bass-2": { dur: 2.59, peak: 0.03 },
  whoosh: { dur: 0.57, peak: 0.162 },
  "whoosh-short": { dur: 0.57, peak: 0.162 },
  "whoosh-cinematic": { dur: 4.4, peak: 2.5 },
  pop: { dur: 0.7, peak: 0.12 },
  "key-press": { dur: 0.4, peak: 0.076 },
  "click-soft": { dur: 0.36, peak: 0.073 },
  // EP05: the machine's own sounds, synthesised by tools/mksfx.py (peak times printed there)
  tick: { dur: 0.16, peak: 0.0 },
  ratchet: { dur: 1.1, peak: 0.984 },
  chime: { dur: 2.6, peak: 0.017 },
  bubbles: { dur: 1.8, peak: 0.224 },
  creak: { dur: 1.2, peak: 0.089 },
  boom: { dur: 2.8, peak: 0.058 },
  wash: { dur: 2.4, peak: 1.221 },
};
let sfxN = 0;
/** Place an effect so its peak lands one frame after the picture event at time t. */
export function sfx(name, t, vol = 0.3, total = Infinity) {
  const m = SFX[name];
  let start = t + 1 / 30 - m.peak, mstart = 0;
  if (start < 0) { mstart = -start; start = 0; }
  const dur = Math.min(m.dur - mstart, total - start - 0.02);
  return { id: `fx${++sfxN}-${name}`, src: `assets/sfx/${name}.mp3`, start: r(start), dur: r(dur), vol, mstart: r(mstart) };
}
