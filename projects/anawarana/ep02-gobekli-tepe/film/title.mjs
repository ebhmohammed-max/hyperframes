// AW EP02 title (9 s, no voice): the empty case board arrives — three questions, both reading columns
// still blank — then the title over it. The film's own form opens the film.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS, grain, rng } from "./lib.mjs";
import { boardHtml, boardJs, REG_CSS, SHEET_CSS, K } from "./reg.mjs";
import { TITLE } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, BAR = 104;
const G = grain("t-grain", D, rng(31), { opacity: 0.14, fps: 24 });
const BD = boardHtml("t-bd", { x: 160, y: 118, w: 1600 });
const BDJS = boardJs("t-bd", {}, 0.4, () => 1.2);

const css = `    ${FONTS.serif}
    ${FONTS.sans}
    ${FONTS.oswald}
${REG_CSS}
${SHEET_CSS}
${G.css}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #241f18 0%, #171310 55%, #0b0906 90%); }
    #t-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 58%, rgba(11,9,6,0.86) 0%, rgba(11,9,6,0.72) 45%, rgba(11,9,6,0.42) 85%); opacity: 0; }
    #t-band { position: absolute; left: 0; top: 322px; width: 1920px; height: 372px; background: linear-gradient(180deg, rgba(11,9,6,0) 0%, rgba(11,9,6,0.86) 20%, rgba(11,9,6,0.86) 80%, rgba(11,9,6,0) 100%); opacity: 0; }
    #t-name { position: absolute; left: 160px; top: 470px; width: 1600px; text-align: center; font: 700 80px/1.4 ${FONTS.stackSerif}; color: #f2e8d5; white-space: nowrap; opacity: 0; text-shadow: 0 8px 40px rgba(0,0,0,0.9); }
    #t-rule { position: absolute; left: 710px; top: 640px; width: 500px; height: 3px; background: ${K.lime}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 160px; top: 668px; width: 1600px; text-align: center; font: 500 40px/1.5 ${FONTS.stack}; color: ${K.lime}; white-space: nowrap; opacity: 0; text-shadow: 0 2px 14px rgba(0,0,0,0.9); }
    #t-foot { position: absolute; left: 160px; top: 892px; width: 1600px; text-align: center; font: 500 27px/1.5 ${FONTS.stack}; color: rgba(242,232,213,0.6); white-space: nowrap; opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: ${BAR}px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-board" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
${BD}
    </div>
    <div id="t-shade" data-layout-ignore></div>
    <div id="t-band" data-layout-ignore></div>
    <div id="t-name">${TITLE[0]}</div>
    <div id="t-rule" data-layout-ignore></div>
    <div id="t-sub">${TITLE[1]}</div>
    <div id="t-foot">අනාවරණය · සිංහල කතා මාලාව සිංහලෙන්</div>
${G.html}    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-fade" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
${BDJS}      tl.fromTo("#t-shade", { opacity: 0 }, { opacity: 1, duration: 1.0, ease: "power2.inOut" }, 2.6);
      tl.fromTo("#t-band", { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, 2.9);
      tl.fromTo("#t-name", { opacity: 0, y: 22, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: "power3.out" }, 3.1);
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "expo.out" }, 4.0);
      tl.fromTo("#t-sub", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 4.3);
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 4.9);
      tl.to("#t-board", { opacity: 0.34, duration: 1.2, ease: "power2.inOut" }, 3.0);
      tl.to("#t-fade", { opacity: 1, duration: 0.9, ease: "power2.in" }, ${r(D - 0.95)});
`;

const sc = scene({ id: "title", css, html, js });
const audio = [{ id: "riser", ...sfx("riser", 3.1, 0.34, D) }];
const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "index.html"), index({ title: "AW EP02 TITLE", dur: D, bg: "#000", hosts: [{ id: "title" }], audio }));
writeFileSync(join(dir, "compositions/title.html"), sc);
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "aw-ep02-title", name: "AW EP02 TITLE", createdAt: "2026-12-09T15:00:00.000Z" }, null, 2) + "\n");
const link = join(dir, "assets");
rmSync(link, { recursive: true, force: true });
symlinkSync("../../shared", link);
console.log(`TITLE: ${D}s`);
