// EP44 title (9 s, no voice): the morning street, dark; the road lies across it; a walker crosses it from right to left, against time,
// and the four milestones come up blank as it passes them; then the title.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { K } from "./fx.mjs";
import { road, MX, WX0 } from "./road.mjs";
export { K };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, T0 = 0.6, TW = 1.5, TN = 5.2, TS = 6.0; // the section fades in, the walker sets out, the title, the second line
const TT = [0, 1, 2, 3].map((k) => r(TW + 0.5 + (k * (TN - 1.4 - TW)) / 3)); // when the walker passes each of the four stones

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, #1b222c 0%, #10151c 55%, ${K.deep} 92%); }
    #t-pic { position: absolute; inset: 0; overflow: hidden; }
    #t-img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; filter: saturate(0.7) brightness(0.42); }
    #t-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 50%, rgba(10,13,18,0.93) 0%, rgba(10,13,18,0.86) 45%, rgba(10,13,18,0.5) 88%); opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-pg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #t-long { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 118px; width: 1920px; text-align: center; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 0; top: 400px; width: 1920px; text-align: center; font: 700 100px/1.42 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 560px; top: 568px; width: 800px; height: 2px; background: ${K.red}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 588px; width: 1920px; text-align: center; font: 600 40px/1.5 "NK Sans Tamil", sans-serif; color: ${K.mint}; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,0.9); opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-pg" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
      <div id="t-pic"><img id="t-img" src="assets/plates/001.jpg" alt="" /></div>
      <svg id="t-long" viewBox="0 0 1920 1080">${road("tt", { y: 590 })}</svg>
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

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);
      tl.fromTo("#t-long", { opacity: 0, scale: 1.04, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, ${T0});
      tl.fromTo("#t-img", { scale: 1.06 }, { scale: 1.14, duration: ${D}, ease: "none" }, 0);
      tl.fromTo("#tt-w", { opacity: 0, x: 0 }, { opacity: 1, x: 0, duration: 0.3 }, ${TW});
      tl.to("#tt-w", { x: ${MX(4) - WX0 - 120}, duration: ${r(TN - 0.6 - TW)}, ease: "none" }, ${r(TW + 0.2)});
${TT.map((t, k) => `      tl.fromTo("#tt-s${k + 1}", { opacity: 0, y: -24 }, { opacity: 0.95, y: 0, duration: 0.3, ease: "power3.out" }, ${t});`).join("\n")}
      tl.to("#t-sh", { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  ...TT.map((t) => sfx("click-soft", t, 0.16, D)), sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D)];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP44 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep44-title", name: "EP44 title", createdAt: "2026-12-15T12:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
