// EP38 title (9 s, no voice): the ground is cut open from the top: a surface line, then four layers one under the other, each with its
// years, each older than the one above; then the title over them.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE, CLIPS } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const K = { ink: "#f4ecdc", dim: "rgba(244,236,220,0.6)", ochre: "#e0a35a", red: "#cf6a3f", deep: "#120b06" }; // paper cream, ochre, red chalk on brown ink
const D = 9, T0 = 0.9, STEP = 0.8, TN = 5.0, TS = 5.8;
// the years of the four layers: the first part of the stamp of each chapter that opens a layer
const YEARS = CLIPS.filter((c) => c.title && Number(c.sec) <= 4).map((c) => c.stamp.split(" · ")[0]);
if (YEARS.length !== 4) throw new Error("four layers expected, got " + YEARS.length);
const COL = ["#4b3625", "#6d5338", "#a9803d", "#8d532c"], HS = [130, 160, 160, 160]; // plough soil, grey-brown, yellow clay, orange sand (film/gen.mjs)
const X = 300, W = 1320, Y0 = 232;
const YS = HS.map((_, k) => Y0 + HS.slice(0, k).reduce((a, b) => a + b, 0));

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, #3b2a1b 0%, #24180e 55%, ${K.deep} 92%); }
    #t-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 50%, rgba(18,11,6,0.95) 0%, rgba(18,11,6,0.88) 45%, rgba(18,11,6,0.55) 88%); opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-pg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #t-surf { position: absolute; left: ${X - 40}px; top: ${Y0 - 6}px; width: ${W + 80}px; height: 6px; background: #8c9a55; transform-origin: 0% 50%; }
    .t-ln { position: absolute; left: ${X}px; width: ${W}px; transform-origin: 50% 0%; box-sizing: border-box; border-bottom: 2px solid rgba(18,11,6,0.55); }
    .t-yr { position: absolute; left: ${X + W - 330}px; width: 300px; text-align: right; font: 600 40px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; letter-spacing: 0.03em; color: ${K.ink}; white-space: nowrap; text-shadow: 0 2px 8px rgba(0,0,0,0.7); opacity: 0; }
    .t-no { position: absolute; left: ${X + 30}px; width: 60px; font: 500 30px/1.2 "NK Oswald", sans-serif; color: rgba(244,236,220,0.5); white-space: nowrap; opacity: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 118px; width: 1920px; text-align: center; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 0; top: 388px; width: 1920px; text-align: center; font: 700 100px/1.42 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 560px; top: 556px; width: 800px; height: 2px; background: ${K.red}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 576px; width: 1920px; text-align: center; font: 600 40px/1.5 "NK Sans Tamil", sans-serif; color: ${K.ochre}; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,0.9); opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const lines = `<div id="t-surf"></div>\n      ` + HS.map((h, k) => `<div id="t-l${k}" class="t-ln" style="top: ${YS[k]}px; height: ${h}px; background: ${COL[k]}"></div><div id="t-y${k}" class="t-yr" style="top: ${YS[k] + h / 2 - 24}px">${YEARS[k]}</div><div id="t-n${k}" class="t-no" style="top: ${YS[k] + h / 2 - 18}px">${k + 1}</div>`).join("\n      ");
const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-pg" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
      ${lines}
    </div>
    <div id="t-sh" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.3" data-duration="${r(D - 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">${TITLE[0]}</div>
      <div id="t-rule"></div>
      <div id="t-sub">${TITLE[1]}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

let js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);\n`;
js += `      tl.fromTo("#t-surf", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, 0.35);\n`;
HS.forEach((h, k) => {
  const t = r(T0 + k * STEP);
  js += `      tl.fromTo("#t-l${k}", { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.55, ease: "power2.out" }, ${t});
      tl.fromTo("#t-y${k}", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${r(t + 0.3)});
      tl.fromTo("#t-n${k}", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${r(t + 0.2)});\n`;
});
js += `      tl.to("#t-sh", { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  ...HS.map((_, k) => sfx("click-soft", T0 + k * STEP, 0.22, D)), sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D)];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP38 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep38-title", name: "EP38 title", createdAt: "2026-12-10T08:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s", YEARS.join(" "));
}
