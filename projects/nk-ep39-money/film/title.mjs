// EP39 title (9 s, no voice): an empty account draws itself: the rule across, the rule down the middle, the two side names. Then one
// entry is written on each side in the same instant: what is owed to the bank on the left, what the bank owes on the right, the same
// sum. Then the title over it. (The film's claim as one picture: money is made by writing two lines.)
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { K } from "./fx.mjs";
export { K };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, TH = 0.5, TV = 0.85, TL = 1.2, TE = 2.1, TQ = 3.3, TN = 5.0, TS = 5.8;
const X = 260, W = 1400, Y = 290;

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, #17372b 0%, #0c1f18 55%, ${K.deep} 92%); }
    #t-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 50%, rgba(6,17,13,0.96) 0%, rgba(6,17,13,0.9) 45%, rgba(6,17,13,0.6) 88%); opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-pg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #t-h { position: absolute; left: ${X}px; top: ${Y}px; width: ${W}px; height: 4px; background: ${K.ink}; transform-origin: 50% 50%; }
    #t-v { position: absolute; left: ${X + W / 2 - 2}px; top: ${Y}px; width: 4px; height: 470px; background: ${K.ink}; transform-origin: 50% 0%; }
    .t-sd { position: absolute; top: ${Y + 22}px; width: ${W / 2 - 40}px; text-align: center; font: 600 32px/1.5 "NK Sans Tamil", sans-serif; white-space: nowrap; opacity: 0; }
    #t-sa { left: ${X}px; color: ${K.mint}; } #t-sb { left: ${X + W / 2 + 40}px; color: ${K.blue}; }
    .t-en { position: absolute; top: ${Y + 130}px; width: ${W / 2 - 40}px; text-align: center; opacity: 0; }
    #t-ea { left: ${X}px; } #t-eb { left: ${X + W / 2 + 40}px; }
    .t-ew { font: 600 46px/1.5 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; }
    .t-ev { font: 600 96px/1.3 "NK Oswald", sans-serif; letter-spacing: 0.01em; white-space: nowrap; }
    #t-ea .t-ev { color: ${K.mint}; } #t-eb .t-ev { color: ${K.blue}; }
    #t-eq { position: absolute; left: ${X + W / 2 - 46}px; top: ${Y + 212}px; width: 92px; height: 92px; border-radius: 46px; background: ${K.deep}; border: 3px solid ${K.red}; box-sizing: border-box; text-align: center; font: 600 62px/82px "NK Oswald", sans-serif; color: ${K.ink}; opacity: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 118px; width: 1920px; text-align: center; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 0; top: 388px; width: 1920px; text-align: center; font: 700 100px/1.42 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 560px; top: 556px; width: 800px; height: 2px; background: ${K.red}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 576px; width: 1920px; text-align: center; font: 600 40px/1.5 "NK Sans Tamil", sans-serif; color: ${K.mint}; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,0.9); opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-pg" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
      <div id="t-h"></div><div id="t-v"></div>
      <div id="t-sa" class="t-sd">சொத்துப் பக்கம்</div><div id="t-sb" class="t-sd">கடன் பக்கம்</div>
      <div id="t-ea" class="t-en"><div class="t-ew">தர வேண்டியது</div><div class="t-ev">₹10,00,000</div></div>
      <div id="t-eb" class="t-en"><div class="t-ew">கணக்கில்</div><div class="t-ev">₹10,00,000</div></div>
      <div id="t-eq">=</div>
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

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);
      tl.fromTo("#t-h", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${TH});
      tl.fromTo("#t-v", { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "expo.out" }, ${TV});
      tl.fromTo("#t-sa", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${TL});
      tl.fromTo("#t-sb", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${TL});
      tl.fromTo("#t-ea", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, ${TE});
      tl.fromTo("#t-eb", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, ${TE});
      tl.fromTo("#t-eq", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, ${TQ});
      tl.to("#t-sh", { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("click-soft", TH, 0.2, D), sfx("click-soft", TE, 0.3, D), sfx("pop", TQ, 0.14, D), sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D)];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP39 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep39-title", name: "EP39 title", createdAt: "2026-12-14T08:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
