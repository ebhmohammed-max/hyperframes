// AW EP01 title card (9 s, no voice): navy ground, the eye motif, the episode title and its
// second line, gold rule, channel foot. Bars top and bottom like the rest of the film.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS, grain, rng } from "./lib.mjs";
import { TITLE } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, BAR = 104;
const G = grain("t-grain", D, rng(31), { opacity: 0.14, fps: 24 });
const LOGO = existsSync(join(ROOT, "shared/brand/logo_800.png"));

const css = `    ${FONTS.serif}
    ${FONTS.sans}
    ${FONTS.oswald}
${G.css}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #16233c 0%, #0d1524 55%, #070b12 90%); }
    #t-eye { position: absolute; left: 896px; top: 214px; width: 128px; height: 128px; opacity: 0; }
    #t-name { position: absolute; left: 160px; top: 400px; width: 1600px; text-align: center; font: 700 92px/1.4 ${FONTS.stackSerif}; color: #f3ead6; white-space: nowrap; opacity: 0; text-shadow: 0 8px 40px rgba(0,0,0,0.9); }
    #t-rule { position: absolute; left: 710px; top: 566px; width: 500px; height: 3px; background: #d9a441; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 160px; top: 596px; width: 1600px; text-align: center; font: 500 42px/1.5 ${FONTS.stack}; color: #d9a441; white-space: nowrap; opacity: 0; text-shadow: 0 2px 14px rgba(0,0,0,0.9); }
    #t-foot { position: absolute; left: 160px; top: 892px; width: 1600px; text-align: center; font: 500 27px/1.5 ${FONTS.stack}; color: rgba(243,234,214,0.6); white-space: nowrap; opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: ${BAR}px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const eyeSvg = `<svg viewBox="0 0 128 128" width="128" height="128">
      <circle cx="64" cy="64" r="58" fill="none" stroke="#d9a441" stroke-width="5"/>
      <path d="M20 64 Q64 26 108 64 Q64 102 20 64 Z" fill="none" stroke="#d9a441" stroke-width="6"/>
      <circle cx="64" cy="64" r="17" fill="none" stroke="#d9a441" stroke-width="6"/>
      <circle cx="64" cy="64" r="7" fill="#d9a441"/>
    </svg>`;

const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-eye" data-layout-ignore>${eyeSvg}</div>
    <div id="t-name">${TITLE[0]}</div>
    <div id="t-rule" data-layout-ignore></div>
    <div id="t-sub">${TITLE[1]}</div>
    <div id="t-foot">අනාවරණය · ලෝභභයිතිහාසය, මිථ්‍යා, අභිරහස් — විචාරශීලීව</div>
${G.html}    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-fade" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-eye", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, 0.3);
      tl.fromTo("#t-name", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.9);
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, 1.5);
      tl.fromTo("#t-sub", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 1.9);
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 2.6);
      tl.to(["#t-eye", "#t-name", "#t-rule", "#t-sub", "#t-foot"], { opacity: 0, duration: 0.6, ease: "power2.in" }, ${r(D - 1.2)});
      tl.fromTo("#t-fade", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.in" }, ${r(D - 0.9)});
`;

const audio = [
  { id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("riser", 0.4, 0.22, D),
  sfx("impact-bass-1", 3.6, 0.3, D),
];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
const comp = scene({ id: "title", css, html, js });
writeFileSync(join(dir, "index.html"), index({ title: "AW EP01 TITLE", dur: D, bg: "#000", hosts: [{ id: "title" }], audio }));
writeFileSync(join(dir, "compositions/title.html"), comp);
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "aw-ep01-title", name: "AW EP01 TITLE", createdAt: "2026-12-08T11:00:00.000Z" }, null, 2) + "\n");
const link = join(dir, "assets");
rmSync(link, { recursive: true, force: true });
symlinkSync("../../shared", link);
console.log(`TITLE: ${D}s`);
