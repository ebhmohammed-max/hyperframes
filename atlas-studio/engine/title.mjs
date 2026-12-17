// Atlas Studio — episode title card (8 s, no narration): channel eyebrow, episode
// title, rule, one-line subtitle, over the episode's first image breathing dark.
// Room tone + cinematic whoosh + impact.   node engine/title.mjs <episode-dir> <img>
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readdirSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, rng, scene, writeProject } from "./lib.mjs";
import { sfx, roomTone, filmLook } from "./photo.mjs";

const ENGINE = join(dirname(fileURLToPath(import.meta.url)));
const STUDIO = join(ENGINE, "..");
const ROOT = process.argv[2];
const IMG = process.argv[3] || "aerial-enclosure";
const J = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const EP = J("episode.json");
const K = JSON.parse(readFileSync(join(STUDIO, "profiles", "looks", `${J("profile.json").look}.json`), "utf8"));
const FF = K.fonts.map((f) =>
  `@font-face{font-family:"${f.family}";src:url("assets/fonts/${f.file}") format("woff2");font-weight:${f.weight};font-display:block;}`).join("\n    ");

const D = 8, T1 = 2.4, T2 = 3.0;
const t = EP.title, fs = [...t].length <= 30 ? 96 : [...t].length <= 44 ? 78 : 64;
const rand = rng(7);
const LOOK = filmLook({ D, rand });

const css = `    ${FF}\n${LOOK.css}
    #t-img { position: absolute; inset: 0; }
    #t-img img { position: absolute; inset: 0; width: 1920px; height: 1080px; object-fit: cover; }
    #t-sh { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 44%, rgba(8,10,12,0.72) 0%, rgba(6,8,10,0.9) 60%); z-index: 42; }
    #t-in { position: absolute; inset: 0; z-index: 44; }
    #t-eyebrow { position: absolute; left: 0; top: 330px; width: 1920px; text-align: center; font: 600 30px/1.5 "${K.fontText}", sans-serif; color: ${K.accent}; letter-spacing: 0.34em; text-transform: uppercase; opacity: 0; }
    #t-main { position: absolute; left: 110px; top: 412px; width: 1700px; text-align: center; font: 800 ${fs}px/1.1 "${K.fontDisplay}", sans-serif; color: ${K.ink}; letter-spacing: -0.01em; text-wrap: balance; text-shadow: 0 10px 46px rgba(0,0,0,0.95); opacity: 0; }
    #t-rule { position: absolute; left: 760px; top: ${fs <= 78 ? 590 : 610}px; width: 400px; height: 3px; background: ${K.accent}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: ${fs <= 78 ? 622 : 642}px; width: 1920px; text-align: center; font: 600 34px/1.5 "${K.fontText}", sans-serif; color: ${K.accent}; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0; }
    #t-fade { position: absolute; inset: 0; background: #000; z-index: 90; }`;

const html = `    <div id="t-img" data-layout-ignore><img src="assets/img/${IMG}.jpg" alt="" /></div>
    <div id="t-sh" data-layout-ignore></div>
    <div id="t-in" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="4" data-layout-allow-overflow>
      <div id="t-eyebrow">ATLAS UNDERSTORY · EPISODE THREE</div>
      <div id="t-main">${t}</div>
      <div id="t-rule"></div>
      <div id="t-sub">${(EP.subtitle || "").toUpperCase()}</div>
    </div>
${LOOK.html}
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${r(D - 0.75)});
      tl.fromTo("#t-img img", { scale: 1.08 }, { scale: 1.16, duration: ${D}, ease: "none" }, 0);
      tl.fromTo("#t-eyebrow", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.55);
      tl.fromTo("#t-main", { opacity: 0, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }, ${T1});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(T1 + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${r(T2)});
${LOOK.js}`;

const audio = [roomTone(D, 0.06), sfx("whoosh-cinematic", T1 - 0.3, 0.16, D), sfx("impact-bass-1", T1 + 0.05, 0.26, D)];

const dir = join(ROOT, "film", "T00");
rmSync(dir, { recursive: true, force: true });
const A = join(dir, "assets");
for (const sub of ["fonts", "vendor", "sfx", "tex", "img"]) mkdirSync(join(A, sub), { recursive: true });
for (const f of readdirSync(join(ENGINE, "assets", "fonts"))) copyFileSync(join(ENGINE, "assets", "fonts", f), join(A, "fonts", f));
copyFileSync(join(ENGINE, "assets", "vendor", "gsap.min.js"), join(A, "vendor", "gsap.min.js"));
for (const f of readdirSync(join(ENGINE, "assets", "sfx"))) copyFileSync(join(ENGINE, "assets", "sfx", f), join(A, "sfx", f));
copyFileSync(join(ENGINE, "assets", "tex", "grain.png"), join(A, "tex", "grain.png"));
copyFileSync(join(ROOT, "img", `${IMG}.jpg`), join(A, "img", `${IMG}.jpg`));
writeProject(dir, { title: `${EP.id} title`, dur: D, bg: "#000", hosts: [{ id: "ttl", z: 1 }], audio, compositions: { ttl: scene({ id: "ttl", css, html, js }) } });
console.log(`T00: ${D}s title card over ${IMG}.jpg`);
