// AW EP01 title (9 s, no voice): the empty evidence table arrives — three rows, only the theory names written;
// the verdict column is framed; then the title over it. (Nilavan system: the film's own form opens the film.)
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS, grain, rng } from "./lib.mjs";
import { tableHtml, tableJs, REG_CSS, SHEET_CSS, K } from "./reg.mjs";
import { TITLE } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, BAR = 104;
const G = grain("t-grain", D, rng(31), { opacity: 0.14, fps: 24 });
const TB = tableHtml("t-tb", { x: 160, y: 150, w: 1600, rh: 80 });
const TBJS = tableJs("t-tb", {}, 0.4, { fixed: true });

const css = `    ${FONTS.serif}
    ${FONTS.sans}
    ${FONTS.oswald}
${REG_CSS}
${SHEET_CSS}
${G.css}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #16233c 0%, #0d1524 55%, #070b12 90%); }
    #t-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 55%, rgba(7,11,18,0.94) 0%, rgba(7,11,18,0.86) 45%, rgba(7,11,18,0.6) 85%); opacity: 0; }
    #t-frame { position: absolute; left: 1310px; top: 150px; width: 452px; height: 306px; box-sizing: border-box; border: 3px solid ${K.gold}; opacity: 0; box-shadow: 0 0 26px rgba(217,164,65,0.35); }
    #t-frame-l { position: absolute; left: 1330px; top: 470px; font: 600 26px/1.5 ${FONTS.stackNum}; letter-spacing: 3px; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 160px; top: 470px; width: 1600px; text-align: center; font: 700 92px/1.4 ${FONTS.stackSerif}; color: #f3ead6; white-space: nowrap; opacity: 0; text-shadow: 0 8px 40px rgba(0,0,0,0.9); }
    #t-rule { position: absolute; left: 710px; top: 636px; width: 500px; height: 3px; background: #d9a441; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 160px; top: 664px; width: 1600px; text-align: center; font: 500 40px/1.5 ${FONTS.stack}; color: #d9a441; white-space: nowrap; opacity: 0; text-shadow: 0 2px 14px rgba(0,0,0,0.9); }
    #t-foot { position: absolute; left: 160px; top: 892px; width: 1600px; text-align: center; font: 500 27px/1.5 ${FONTS.stack}; color: rgba(243,234,214,0.6); white-space: nowrap; opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: ${BAR}px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-table" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
${TB}
      <div id="t-frame" data-layout-ignore></div>
      <div id="t-frame-l">තීරණය</div>
    </div>
    <div id="t-shade" data-layout-ignore></div>
    <div id="t-name">${TITLE[0]}</div>
    <div id="t-rule" data-layout-ignore></div>
    <div id="t-sub">${TITLE[1]}</div>
    <div id="t-foot">අනාවරණය · සිංහල කතා මාලාව සිංහලෙන්</div>
${G.html}    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-fade" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
${TBJS}      tl.fromTo("#t-frame", { opacity: 0, scale: 1.04, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }, 3.4);
      tl.fromTo("#t-frame-l", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 3.6);
      tl.to("#t-table", { opacity: 0.25, duration: 0.6, ease: "power2.inOut" }, 4.6);
      tl.fromTo("#t-shade", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 4.6);
      tl.fromTo("#t-name", { opacity: 0, scale: 1.08, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, 5.0);
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, 5.5);
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 5.9);
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 6.5);`;

const audio = [
  { id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  ...Array.from({ length: 3 }, (_, i) => sfx("click-soft", 0.65 + i * 0.18, 0.2, D)),
  sfx("key-press", 3.4, 0.25, D),
  sfx("whoosh-short", 4.7, 0.14, D),
  sfx("impact-bass-1", 5.05, 0.26, D),
];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "AW EP01 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio, lang: "si" }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "aw-ep01-title", name: "EP01 title", createdAt: "2026-12-08T00:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("TITLE:", D, "s");
