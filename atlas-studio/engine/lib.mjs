// Atlas Studio engine — shared composition primitives.
// Emits static, hand-editable HyperFrames HTML: index.html with scene hosts + audio,
// and one <template> scene file per host. Nothing is created at render time.
// The API surface (data-composition-src/-id, data-start/-duration, data-track-index,
// window.__timelines with a paused GSAP timeline per scene) is the framework's public
// contract; everything above it (timing model, caption engine, cue builders) is ours.
import { mkdirSync, writeFileSync } from "node:fs";

export const r = (x) => Math.round(x * 1000) / 1000;
/** Deterministic PRNG (mulberry32) — same seed, same film, every render. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** Spoken weight of English text ≈ syllables: vowel groups per word, minimum 1. */
export function syl(t) {
  let n = 0;
  for (const w of String(t).toLowerCase().split(/\s+/)) {
    const g = w.replace(/[^a-z]/g, "").match(/[aeiouy]+/g);
    n += Math.max(1, g ? g.length : 1);
  }
  return Math.max(n, 0.6);
}
/** Split text into sentence-ish units. */
export const units = (t) =>
  String(t).split(/(?<=[.?!…])\s+/).map((s) => s.trim()).filter(Boolean);

/** Break one sentence into caption chunks of at most `max` chars, at commas first. */
export function chunks(t, max = 64) {
  if ([...t].length <= max) return [t];
  const parts = t.split(/(?<=,)\s+/);
  const out = [];
  for (const p of parts) {
    if ([...p].length <= max) { out.push(p); continue; }
    const ws = p.split(/\s+/), k = Math.ceil([...p].length / max), per = Math.ceil(ws.length / k);
    for (let i = 0; i < ws.length; i += per) out.push(ws.slice(i, i + per).join(" "));
  }
  for (let i = out.length - 1; i > 0; i--)
    if ([...out[i]].length < 10 && [...(out[i - 1] + " " + out[i])].length <= max + 6) { out[i - 1] += " " + out[i]; out.splice(i, 1); }
  return out;
}

/** A scene file: <template> with #root, its style, its HTML, its paused GSAP timeline. */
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

/** index.html: root composition = scene hosts + audio tracks. Nothing visual lives here. */
export function index({ title, W = 1920, H = 1080, dur, bg = "#000", hosts, audio = [], lang = "en", extraHead = "" }) {
  const hostTags = hosts
    .map(
      (h, i) => `      <div
        id="${h.id}"
        data-composition-id="${h.id}"
        data-composition-src="compositions/${h.id}.html"
        data-start="${r(h.start ?? 0)}"
        data-duration="${r(h.dur ?? dur)}"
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
          a.mstart != null ? ` data-media-start="${r(a.mstart)}"` : ""
        } data-track-index="${hosts.length + i + 1}" data-volume="${a.vol ?? 1}"></audio>`,
    )
    .join("\n");
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=${W}, height=${H}" />
    <title>${esc(title)}</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: ${bg}; }
      #root { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; background: ${bg}; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${r(dur)}" data-width="${W}" data-height="${H}">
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

/** Write one HyperFrames project directory (index + compositions + config). */
export function writeProject(dir, { title, dur, hosts, audio, bg, lang, registry, compositions, W = 1920, H = 1080 }) {
  mkdirSync(dir + "/compositions", { recursive: true });
  writeFileSync(dir + "/index.html", index({ title, dur, hosts, audio, bg, lang, W, H }));
  for (const [name, html] of Object.entries(compositions))
    writeFileSync(`${dir}/compositions/${name}.html`, html);
  writeFileSync(
    dir + "/hyperframes.json",
    JSON.stringify(
      {
        $schema: "https://hyperframes.heygen.com/schema/hyperframes.json",
        registry,
        paths: { blocks: "compositions", components: "compositions/components", assets: "assets" },
        media: { autoProxy: true },
      },
      null, 2,
    ) + "\n",
  );
}
