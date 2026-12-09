// EP34 title (9 s, no voice): the Palk Strait from real coastlines; the six positions of Article 1 appear from north to south and the
// line draws itself through them; the island is marked beside position 4; then the title over the map.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K, REG_CSS, chart, stage, POS, ISLE, gc } from "./reg.mjs";
import { TITLE } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, T = 0.8, GO = 3.2, TN = 5.1, TS = 5.9, TF = 6.6; // length, first position, time for the line, title, second line, foot
const o = stage("tg", chart(79.62, 700, 8.97, 1920, 872, "tg", 0.5), 0, 104);
const LINE = POS.slice(1).flatMap((b, i) => gc(POS[i], b, 30).slice(i ? 1 : 0));
POS.forEach((p, i) => { const t = r(T + (GO * i) / 5); o.dot("p" + i, p, t, K.gold, 9); o.lab("n" + i, p, String(i + 1), t, i === 0 ? 16 : -40, -26, `font: 600 36px/1.2 "NK Oswald", sans-serif;color:${K.gold}`); });
o.draw("ln", LINE, T, GO, K.gold, 6);
o.dot("is", ISLE, T + GO + 0.2, "#f0dfae", 6); o.ring("ir", ISLE, T + GO + 0.3, 24, K.red);

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
${REG_CSS}
    #t-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, #173a46 0%, #0c222b 55%, #050f14 90%); }
    #t-map { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
    #t-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 50%, rgba(6,19,26,0.82) 0%, rgba(6,19,26,0.6) 45%, rgba(6,19,26,0.25) 80%); opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 150px; width: 1920px; text-align: center; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; text-shadow: 0 0 10px ${K.deep}; }
    .t-pip { position: absolute; top: 200px; width: 78px; height: 50px; box-sizing: border-box; background: linear-gradient(175deg, #efe8d6 0%, #e0d7c0 100%); box-shadow: 0 6px 20px rgba(0,0,0,0.6); opacity: 0; font: 600 34px/50px "NK Oswald", sans-serif; color: #1b2530; text-align: center; }
    #t-name { position: absolute; left: 0; top: 388px; width: 1920px; text-align: center; font: 700 100px/1.42 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 560px; top: 556px; width: 800px; height: 2px; background: ${K.gold}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 576px; width: 1920px; text-align: center; font: 600 40px/1.5 "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,0.9); opacity: 0; }
    #t-foot { position: absolute; left: 0; top: 906px; width: 1920px; text-align: center; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 10px ${K.deep}, 0 0 20px ${K.deep}; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-map" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
      <div id="t-gl" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${o.out()}</div>
    </div>
    <div id="t-sh" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.3" data-duration="${r(D - 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">${TITLE[0]}</div>
      <div id="t-rule"></div>
      <div id="t-sub">${TITLE[1]}</div>
      <div id="t-foot">வரைபடம்: எங்கள் வரைவு · கரைகள்: Natural Earth · கோடு: 1974 ஒப்பந்தம், விதி 1</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);
${o.js}      tl.to("#t-sh", { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${TF});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 }, ...Array.from({ length: 6 }, (_, i) => sfx("click-soft", T + (GO * i) / 5, 0.3, D)), sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D)];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP34 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep34-title", name: "EP34 title", createdAt: "2026-12-07T11:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("TITLE:", D, "s");
