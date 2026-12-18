// EP31 title (9 s, no voice): the map of the campaign drawn in code from real coastlines (film/land50.json). The route grows from Pella
// to the river Beas and back to Babylon (film/route.mjs), thirteen bars fill one by one, then the title.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K, REG_CSS, merc, stage, VIEWS } from "./reg.mjs";
import { slice, byYear, floor100, WP, RIVERS } from "./route.mjs";
import { TITLE } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, T = 0.8, GO = 4.2, TN = 5.1, TS = 5.9, TF = 6.6; // length, route starts, drawing time, title, second line, foot
const V = VIEWS.all, o = stage("tg", merc(V[0], V[1], V[2], 1920, 872, "tg", 10), 0, 104);
for (const n of Object.keys(RIVERS)) o.svg += `<path d="${o.M.path(RIVERS[n])}" fill="none" stroke="${K.turq}" stroke-width="2" opacity="0.5"/>`;
const P = slice("pella2", "babylon1");
o.draw("rt", P, T, GO, K.gold, 5); o.fly("mk", P, T, GO, 60);
o.dot("a", WP.pella.ll, 0.5, K.sand, 8); o.lab("al", WP.pella.ll, "பெல்லா", 0.6, -30, 18, "font-size:28px");
o.dot("b", WP.babylon.ll, T + GO * 0.98, K.sand, 8); o.lab("bl", WP.babylon.ll, "பாபிலோன்", T + GO * 0.98, 14, 10, "font-size:28px");
o.dot("c", WP.hyphasis.ll, T + GO * 0.72, K.sand, 8); o.lab("cl", WP.hyphasis.ll, "பியாஸ் நதி", T + GO * 0.72, -60, -50, "font-size:28px");
const KM = floor100(byYear(13)).toLocaleString("en-IN");

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
${REG_CSS}
    #t-bg { position: absolute; inset: 0; background: #0a0605; }
    #t-map { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
    #t-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 50%, rgba(10,6,5,0.78) 0%, rgba(10,6,5,0.55) 45%, rgba(10,6,5,0.2) 80%); opacity: 0; }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 150px; width: 1920px; text-align: center; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; text-shadow: 0 0 10px ${K.deep}; }
    .t-pip { position: absolute; top: 204px; width: 62px; height: 14px; box-sizing: border-box; border: 2px solid rgba(233,196,106,0.75); opacity: 0; }
    .t-pf { position: absolute; left: 0; top: 0; width: 58px; height: 10px; background: ${K.gold}; transform-origin: 0% 50%; }
    #t-name { position: absolute; left: 0; top: 420px; width: 1920px; text-align: center; font: 700 112px/1.42 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 610px; top: 596px; width: 700px; height: 2px; background: ${K.gold}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 612px; width: 1920px; text-align: center; font: 600 50px/1.5 "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,0.9); opacity: 0; }
    #t-foot { position: absolute; left: 0; top: 906px; width: 1920px; text-align: center; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 10px ${K.deep}, 0 0 20px ${K.deep}; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const pips = Array.from({ length: 13 }, (_, i) => `      <div id="t-p${i}" class="t-pip" style="left:${460 + i * 78}px"><div id="t-f${i}" class="t-pf"></div></div>`).join("\n");
const html = `    <div id="t-bg" data-layout-ignore></div>
    <div id="t-map" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
      <div id="t-gl" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${o.out()}</div>
    </div>
    <div id="t-sh" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.3" data-duration="${r(D - 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-ch">நிலவன் கதைகள்</div>
${pips}
      <div id="t-name">${TITLE[0]}</div>
      <div id="t-rule"></div>
      <div id="t-sub">${TITLE[1]}</div>
      <div id="t-foot">வரைபடம்: எங்கள் வரைவு · பாதை: இடத்துக்கு இடம் நேர்கோடு · குறைந்தது ${KM} கி.மீ · கி.மு. 336–323</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);
${o.js}${Array.from({ length: 13 }, (_, i) => `      tl.fromTo("#t-p${i}", { opacity: 0 }, { opacity: 1, duration: 0.2 }, ${r(T - 0.2 + i * 0.03)});\n      tl.fromTo("#t-f${i}", { scaleX: 0 }, { scaleX: 1, duration: ${r(GO / 13)}, ease: "none" }, ${r(T + (GO * i) / 13)});\n`).join("")}      tl.to("#t-sh", { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, scale: 1.1, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${TF});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 }, sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D)];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP31 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep31-title", name: "EP31 title", createdAt: "2026-12-05T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("TITLE:", D, "s");
