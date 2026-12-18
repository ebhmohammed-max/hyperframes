// EP30 title (9 s, no voice): the Earth seen from above the Pacific, drawn in code. The route grows from Los Angeles to Tokyo as a great
// circle, the aircraft on it, and the five places of the film light up as it passes. Then the question that is the film's title.
// No picture is used: the globe, the coastlines (film/land50.json) and the route are the same code as the plates of the film.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K, REG_CSS, ortho, stage, gc, LAX, NRT, FR } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, T = 0.9, FLY = 2.6, TN = 3.4, TS = 4.3, TF = 5.5; // length, route starts, flight time, title, second line, foot
const ARC = gc(LAX, NRT, 120), o = stage("tg", ortho(-172, 6, 580, 960, 1070, "tg"), 0, 0);
o.dot("a", LAX, 0.6, K.sand, 8); o.dot("b", NRT, 0.6, K.sand, 8);
o.lab("al", LAX, "லாஸ் ஏஞ்சலஸ்", 0.7, 16, 6, "font-size:30px"); o.lab("bl", NRT, "டோக்கியோ", 0.7, -170, 6, "font-size:30px");
o.draw("arc", ARC, T, FLY, K.gold, 6); o.fly("pl", ARC, T, FLY, 36);
FR.forEach((f, i) => o.ring("m" + i, gc(LAX, NRT, 1, f, f)[0], T + FLY * f + 0.05, 15));

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
${REG_CSS}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 30%, #16284a 0%, #0b1730 46%, ${K.deep} 84%); }
    #t-globe { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
    #t-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 420px; background: linear-gradient(180deg, rgba(5,10,22,0.85) 0%, rgba(5,10,22,0.6) 70%, rgba(5,10,22,0) 100%); }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 140px; width: 1920px; text-align: center; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 0; top: 196px; width: 1920px; text-align: center; font: 700 82px/1.42 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 660px; top: 330px; width: 600px; height: 2px; background: ${K.gold}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 348px; width: 1920px; text-align: center; font: 600 48px/1.5 "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,0.9); opacity: 0; }
    #t-foot { position: absolute; left: 0; top: 890px; width: 1920px; text-align: center; font: 500 32px/1.5 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 10px ${K.deep}, 0 0 20px ${K.deep}; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-globe" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
      <div id="t-gl" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${o.out()}</div>
    </div>
    <div id="t-sh" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.3" data-duration="${r(D - 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">பசிபிக் மேல விமானம் பறக்காதா?</div>
      <div id="t-rule"></div>
      <div id="t-sub">லாஸ் ஏஞ்சலஸ் → டோக்கியோ · ஒரு பயணம், அஞ்சு இடம்</div>
      <div id="t-foot">குறியீட்டு வரைபடம் · வழி: கோளத்தின் மேல் கணக்கிட்ட குறுகிய பாதை · 8,754 கி.மீ.</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-gl", { scale: 1.0, transformOrigin: "50% 70%" }, { scale: 1.05, duration: ${D}, ease: "none" }, 0);
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);
${o.js}      tl.fromTo("#t-name", { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${TF});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 }, ...FR.map((f) => sfx("click-soft", T + FLY * f + 0.05, 0.25, D)), sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D)];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP30 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep30-title", name: "EP30 title", createdAt: "2026-12-05T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("TITLE:", D, "s");
