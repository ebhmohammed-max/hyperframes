// EP45 title (10 s, no voice): the map, dark. The line everyone has in mind is drawn from China to Rome, in red; it gives way to the
// net of routes, in saffron; then the title, and under it the eight bales of the load list, lit one by one.
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE, NCH } from "../script/script.mjs";
import { K } from "./fx.mjs";
export { K };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SH = JSON.parse(readFileSync(join(ROOT, "shots/prompts.json"), "utf8")), pic = (name) => String(SH.find((x) => x.name === name).n).padStart(3, "0");
const D = 10, TM = 0.9, TNET = 3.3, TN = 5.3, TS = 6.1, TB = 6.9; // the red line, the net, the title, the second line, the bales

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #t-bg { position: absolute; inset: 0; background: ${K.deep}; }
    #t-pic { position: absolute; inset: 0; overflow: hidden; }
    .t-img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; }
    #t-i2, #t-i3 { opacity: 0; }
    #t-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 50%, rgba(10,13,18,0.97) 0%, rgba(10,13,18,0.965) 55%, rgba(10,13,18,0.95) 100%); opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-pg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 118px; width: 1920px; text-align: center; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 0; top: 300px; width: 1920px; text-align: center; font: 700 150px/1.42 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 660px; top: 530px; width: 600px; height: 4px; background: ${K.mint}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 556px; width: 1920px; text-align: center; font: 600 44px/1.5 "NK Sans Tamil", sans-serif; color: ${K.mint}; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,0.9); opacity: 0; }
    #t-row { position: absolute; left: 0; top: 700px; width: 1920px; display: flex; justify-content: center; gap: 22px; }
    #t-row div { width: 84px; height: 64px; border: 3px solid ${K.mint}; border-radius: 8px; display: flex; align-items: center; justify-content: center; font: 600 34px/1 "NK Oswald", sans-serif; color: ${K.mint}; background: rgba(10,13,18,0.6); opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const [SUB1, ...SUBR] = TITLE[1].split(" · ");
const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-pg" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
      <div id="t-pic"><img id="t-i1" class="t-img" src="assets/plates/${pic("m_blank")}.jpg" alt="" /><img id="t-i2" class="t-img" src="assets/plates/${pic("m_myth")}.jpg" alt="" /><img id="t-i3" class="t-img" src="assets/plates/${pic("m_netRome")}.jpg" alt="" /></div>
    </div>
    <div id="t-sh" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.3" data-duration="${r(D - 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">${TITLE[0]}</div>
      <div id="t-rule"></div>
      <div id="t-sub">${SUB1}</div>
      <div id="t-row">${Array.from({ length: NCH }, (_, k) => `<div id="t-b${k + 1}">${k + 1}</div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);
      tl.fromTo("#t-pic", { scale: 1.0, transformOrigin: "50% 44%" }, { scale: 1.06, duration: ${D}, ease: "none" }, 0);
      tl.to("#t-i2", { opacity: 1, duration: 0.9, ease: "power2.out" }, ${TM});
      tl.to("#t-i3", { opacity: 1, duration: 1.0, ease: "power1.inOut" }, ${TNET});
      tl.to("#t-sh", { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});
${Array.from({ length: NCH }, (_, k) => `      tl.fromTo("#t-b${k + 1}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" }, ${r(TB + k * 0.16)});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("whoosh-short", TM, 0.12, D), sfx("whoosh-short", TNET, 0.12, D), sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D),
  ...Array.from({ length: NCH }, (_, k) => sfx("click-soft", TB + k * 0.16, 0.12, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP45 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep45-title", name: "EP45 title", createdAt: "2026-12-15T12:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
