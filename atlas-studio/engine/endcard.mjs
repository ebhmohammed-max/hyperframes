// Atlas Studio — episode end card (9 s, no narration): code-drawn bird glyph,
// episode identity, next-episode pull, sources credit line. No begging.
//   node engine/endcard.mjs <episode-dir> <next-label>
import { mkdirSync, copyFileSync, existsSync, readdirSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, rng, esc, scene, writeProject } from "./lib.mjs";
import { sfx, roomTone, filmLook } from "./photo.mjs";

const ENGINE = join(dirname(fileURLToPath(import.meta.url)));
const STUDIO = join(ENGINE, "..");
const ROOT = process.argv[2];
const NEXT = process.argv[3] || "NEXT · THE HILL OF GOLD";
const J = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const EP = J("episode.json");
const K = JSON.parse(readFileSync(join(STUDIO, "profiles", "looks", `${J("profile.json").look}.json`), "utf8"));
const FF = K.fonts.map((f) =>
  `@font-face{font-family:"${f.family}";src:url("assets/fonts/${f.file}") format("woff2");font-weight:${f.weight};font-display:block;}`).join("\n    ");

// stylised soapstone-raptor glyph, drawn from primitives (museum-modern, abstract)
const BIRD = `
  <g class="bird" fill="${K.accent}">
    <ellipse cx="100" cy="90" rx="26" ry="34"/>
    <circle cx="100" cy="52" r="16"/>
    <polygon points="112,46 134,54 112,62"/>
    <polygon points="86,118 114,118 124,152 76,152"/>
    <rect x="86" y="158" width="6" height="12"/><rect x="97" y="158" width="6" height="12"/><rect x="108" y="158" width="6" height="12"/>
    <rect x="80" y="166" width="40" height="8"/><rect x="84" y="174" width="32" height="76"/><rect x="74" y="250" width="52" height="8"/>
  </g>
  <path d="M84,76 Q98,96 116,82" stroke="${K.ground}" stroke-width="4" fill="none" opacity="0.85"/>`;

const D = 9, T1 = 1.1;
const rand = rng(11);
const LOOK = filmLook({ D, rand });

const css = `    ${FF}\n${LOOK.css}
    #e-bg { position: absolute; inset: 0; background: #07090b; }
    #e-in { position: absolute; inset: 0; z-index: 44; }
    #e-bird { position: absolute; left: 880px; top: 210px; width: 160px; height: 210px; opacity: 0; }
    #e-bird svg { width: 160px; height: 210px; }
    #e-eyebrow { position: absolute; left: 0; top: 500px; width: 1920px; text-align: center; font: 600 28px/1.5 "${K.fontText}", sans-serif; color: ${K.accent}; letter-spacing: 0.34em; text-transform: uppercase; opacity: 0; }
    #e-main { position: absolute; left: 160px; top: 540px; width: 1600px; text-align: center; font: 800 84px/1.1 "${K.fontDisplay}", sans-serif; color: ${K.ink}; letter-spacing: -0.01em; text-wrap: balance; opacity: 0; }
    #e-rule { position: absolute; left: 860px; top: 660px; width: 200px; height: 3px; background: ${K.accent}; transform-origin: 50% 50%; }
    #e-next { position: absolute; left: 0; top: 700px; width: 1920px; text-align: center; font: 600 30px/1.5 "${K.fontText}", sans-serif; color: rgba(232,236,239,0.85); letter-spacing: 0.22em; text-transform: uppercase; opacity: 0; }
    #e-src { position: absolute; left: 0; top: 880px; width: 1920px; text-align: center; font: 400 22px/1.5 "${K.fontText}", sans-serif; color: rgba(232,236,239,0.4); letter-spacing: 0.04em; opacity: 0; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 90; }`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-in" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="4" data-layout-allow-overflow>
      <div id="e-bird"><svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">${BIRD}</svg></div>
      <div id="e-eyebrow">Atlas Understory · Episode Three</div>
      <div id="e-main">${esc(EP.title)}</div>
      <div id="e-rule"></div>
      <div id="e-next">${esc(NEXT)}</div>
      <div id="e-src">Caton-Thompson 1931 · Scientific American 2005 · Chirikure et al. 2017 · UNESCO</div>
    </div>
${LOOK.html}
    <div id="e-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.8, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.9, ease: "power2.in" }, ${r(D - 1.0)});
      tl.fromTo("#e-bird", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.55);
      tl.fromTo("#e-eyebrow", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, ${r(T1)});
      tl.fromTo("#e-main", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, ${r(T1 + 0.2)});
      tl.fromTo("#e-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "expo.out" }, ${r(T1 + 0.6)});
      tl.fromTo("#e-next", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, ${r(T1 + 0.9)});
      tl.fromTo("#e-src", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(T1 + 1.5)});
${LOOK.js}`;

const audio = [roomTone(D, 0.06), sfx("whoosh-short", 0.35, 0.12, D), sfx("impact-bass-2", T1 + 0.15, 0.22, D)];

const dir = join(ROOT, "film", "E01");
rmSync(dir, { recursive: true, force: true });
const A = join(dir, "assets");
for (const sub of ["fonts", "vendor", "sfx", "tex"]) mkdirSync(join(A, sub), { recursive: true });
for (const f of readdirSync(join(ENGINE, "assets", "fonts"))) copyFileSync(join(ENGINE, "assets", "fonts", f), join(A, "fonts", f));
copyFileSync(join(ENGINE, "assets", "vendor", "gsap.min.js"), join(A, "vendor", "gsap.min.js"));
for (const f of readdirSync(join(ENGINE, "assets", "sfx"))) copyFileSync(join(ENGINE, "assets", "sfx", f), join(A, "sfx", f));
copyFileSync(join(ENGINE, "assets", "tex", "grain.png"), join(A, "tex", "grain.png"));
writeProject(dir, { title: `${EP.id} end`, dur: D, bg: "#000", hosts: [{ id: "end", z: 1 }], audio, compositions: { end: scene({ id: "end", css, html, js }) } });
console.log(`E01: ${D}s end card (glyph + ${EP.title} + next pull + sources)`);
