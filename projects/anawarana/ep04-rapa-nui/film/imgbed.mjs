// AW EP03 — the AI-still bed: story-aligned stills layered UNDER a clip's graphics (z 7), with Ken
// Burns per shot, 0.8 s cross-dissolves, a caption veil (optionally weighted to the left where number
// stacks sit) and the standing "AI imaging" credit. The last shot holds to the end of the clip — a
// fade-out there dips every chapter to black for a frame.
//   imageBed("bed", "N03", dur, { veil: 0.62, side: "left", seed: 31 }) → { css, html, js }
// Reads shared/img/<clip lower-case>-NN.jpg at build time; copies reach the renderer as assets/img/
// through gen.mjs (shared/ is copied whole into film/<ID>/assets). See PLAYBOOK §12 and Appendix A.
import { readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { rng, r } from "./lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export function imageBed(id, clip, dur, { veil = 0.6, dim = 0.38, side = null, seed = 7, z = 7, credit = "AI නිරූපණය", X = 0.8 } = {}) {
  const dir = join(ROOT, "shared", "img");
  const pre = clip.toLowerCase() + "-";
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.toLowerCase().startsWith(pre) && /\.(jpe?g|png)$/i.test(f)).sort() : [];
  if (!files.length) return { css: "", html: "", js: "" };   // no stills for this clip → no bed, nothing breaks
  const rand = rng(seed);
  const N = files.length;
  const cuts = Array.from({ length: N + 1 }, (_, i) => r((dur * (i + (i === 0 ? 0.4 : 0))) / (N + 0.4)));
  const shots = files.map((f, i) => ({ src: `assets/img/${f}`, t0: cuts[i], t1: cuts[i + 1] }));
  const css = `
    #${id} { position: absolute; inset: 0; z-index: ${z}; overflow: hidden; }
    #${id} .sh { position: absolute; inset: 0; opacity: 0; }
    #${id} .sh img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; }
    #${id} .dm { position: absolute; inset: 0; background: rgba(13,11,9,${r(dim)}); }
    #${id} .veil { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(13,11,9,0) 42%, rgba(13,11,9,${r(veil * 0.55)}) 68%, rgba(13,11,9,${veil}) 100%); }
    ${side === "left" ? `#${id} .vl { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(13,11,9,${r(veil * 0.85)}) 0%, rgba(13,11,9,${r(veil * 0.45)}) 38%, rgba(13,11,9,0) 62%); }` : ""}
    #${id} .cr { position: absolute; right: 118px; bottom: 52px; font: 500 18px/1 "AW Sans"; letter-spacing: 1px; color: rgba(246,238,218,0.45); }`;
  const html = `    <div id="${id}">\n` + shots.map((s, i) => `      <div class="sh" id="${id}-${i}"><img src="${s.src}" alt="" /></div>\n`).join("")
    + `      <div class="dm"></div><div class="veil"></div>${side === "left" ? `<div class="vl"></div>` : ""}<div class="cr">${credit}</div>\n    </div>\n`;
  let js = "";
  shots.forEach((s, i) => {
    const zoomIn = i % 2 === 0;                                   // alternate in/out so cuts never look alike
    const sA = zoomIn ? 1.04 : 1.10, sB = zoomIn ? 1.10 : 1.04;
    const dx = r((rand() - 0.5) * 30), dy = r((rand() - 0.5) * 24);
    const start = r(Math.max(0, s.t0 - X / 2)), len = r(s.t1 - s.t0 + X);
    js += `      tl.fromTo("#${id}-${i} img", { scale: ${sA}, x: 0, y: 0 }, { scale: ${sB}, x: ${dx}, y: ${dy}, duration: ${len}, ease: "none" }, ${start});\n`;
    js += i === 0
      ? `      tl.set("#${id}-${i}", { opacity: 1 }, 0);\n`
      : `      tl.to("#${id}-${i}", { opacity: 1, duration: ${X}, ease: "power1.inOut" }, ${r(s.t0 - X / 2)});\n`;
    if (i < shots.length - 1) js += `      tl.to("#${id}-${i}", { opacity: 0, duration: ${X}, ease: "power1.inOut" }, ${r(s.t1 - X / 2)});\n`;
  });
  return { css, html, js };
}
