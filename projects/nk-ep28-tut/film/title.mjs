// EP28 title (9 s, no voice): a page of the object register over the crowded chamber. The entry number runs up to 5,398, the title
// comes in under it, nine squares fill for the nine objects of the film. It follows N01 (the count), so the film opens on the number.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, rng, sfx, FONTS } from "../kit/gen/lib.mjs";
import { grain } from "../kit/gen/caps.mjs";
import { K } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, T = 0.9, TN = 3.3, TP = 4.6; // length, plate in, title in, squares
const SH = JSON.parse(readFileSync(join(ROOT, "shots/prompts.json"), "utf8"));
const pl = (name) => { const x = SH.find((q) => q.name === name); if (!x) throw new Error("no shot named " + name); return String(x.n).padStart(3, "0"); };
const BG = pl("chamber_crammed_with_objects");
const G = grain("t-grain", D, rng(28), { opacity: 0.1, fps: 24 });
const VALS = [1, 14, 91, 207, 256, 261, 317, 620, 1480, 2750, 3900, 4710, 5120, 5310, 5380, 5398];

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #t-bg { position: absolute; inset: 0; overflow: hidden; }
    #t-bg img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; filter: blur(4px) brightness(0.5) saturate(0.8); }
    #t-vig { position: absolute; inset: 0; z-index: 20; background: radial-gradient(ellipse at 50% 48%, rgba(6,11,28,0.25) 20%, rgba(6,11,28,0.88) 100%); }
${G.css}
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-pl { position: absolute; left: 360px; top: 200px; width: 1200px; height: 680px; box-sizing: border-box; border: 3px solid ${K.gold}; background: linear-gradient(172deg, rgba(22,42,98,0.95) 0%, rgba(7,12,32,0.96) 100%); box-shadow: 0 26px 80px rgba(0,0,0,0.75); opacity: 0; }
    #t-in { position: absolute; left: 12px; top: 12px; width: 1170px; height: 650px; box-sizing: border-box; border: 1px solid rgba(226,185,85,0.55); }
    #t-ch { position: absolute; left: 60px; top: 40px; width: 700px; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    #t-no { position: absolute; left: 640px; top: 40px; width: 494px; text-align: right; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-rule { position: absolute; left: 60px; top: 100px; width: 1074px; height: 1px; background: ${K.gold}; opacity: 0.7; transform-origin: 0% 50%; }
    .t-v { position: absolute; left: 60px; top: 112px; width: 1074px; height: 200px; font: 600 170px/200px "NK Oswald", sans-serif; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 60px; top: 318px; width: 1074px; font: 700 92px/1.42 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #t-sub { position: absolute; left: 62px; top: 474px; width: 1074px; font: 500 44px/1.5 "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    .t-pip { position: absolute; top: 566px; width: 40px; height: 40px; box-sizing: border-box; border: 2px solid rgba(226,185,85,0.7); opacity: 0; }
    .t-fill { position: absolute; left: 4px; top: 4px; width: 28px; height: 28px; background: ${K.gold}; opacity: 0; }
    #t-foot { position: absolute; left: 580px; top: 566px; width: 554px; text-align: right; font: 500 27px/40px "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" class="clip" data-start="0" data-duration="${D}" data-track-index="1"><img id="t-bg-img" src="assets/plates/${BG}.jpg" alt="" /></div>
    <div id="t-vig" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
${G.html}    <div id="t-cov" class="clip" data-start="${r(T - 0.3)}" data-duration="${r(D - T + 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-pl">
        <div id="t-in"></div>
        <div id="t-ch">நிலவன் கதைகள் · பொருள் பதிவேடு</div>
        <div id="t-no">கல்லறை எண் KV62</div>
        <div id="t-rule"></div>
${VALS.map((v, i) => `        <div id="t-v${i}" class="t-v">${v.toLocaleString("en-US")}</div>`).join("\n")}
        <div id="t-name">ஐயாயிரம் பொருள்</div>
        <div id="t-sub">டுட்டன்காமன் கல்லறை · 1922</div>
${Array.from({ length: 9 }, (_, i) => `        <div id="t-p${i}" class="t-pip" style="left:${60 + i * 52}px"><div id="t-f${i}" class="t-fill"></div></div>`).join("\n")}
        <div id="t-foot">9 பொருள் · 9 கேள்வி</div>
      </div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const C0 = T + 0.5, C1 = TN - 0.3, step = (C1 - C0) / (VALS.length - 1);
let js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-bg-img", { scale: 1.06, transformOrigin: "50% 50%" }, { scale: 1.16, duration: ${D}, ease: "none" }, 0);
${G.js}      tl.fromTo("#t-pl", { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }, ${r(T - 0.3)});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, ${r(T + 0.2)});
      tl.fromTo("#t-no", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, ${r(T + 0.3)});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(T + 0.3)});\n`;
VALS.forEach((_, i) => {
  const t = r(C0 + i * step);
  js += `      tl.set("#t-v${i}", { opacity: 1 }, ${t});\n`;
  if (i < VALS.length - 1) js += `      tl.set("#t-v${i}", { opacity: 0 }, ${r(C0 + (i + 1) * step)});\n`;
});
js += `      tl.fromTo("#t-v${VALS.length - 1}", { scale: 1.12, transformOrigin: "0% 60%" }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, ${r(C1)});
      tl.fromTo("#t-name", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-sub", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }, ${r(TN + 0.7)});
      tl.fromTo(".t-pip", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.06, ease: "power2.out" }, ${TP});
      tl.fromTo(".t-fill", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, stagger: 0.14, ease: "back.out(2)" }, ${r(TP + 0.6)});
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TP + 1.9)});
      tl.to("#t-pl", { scale: 1.03, duration: ${r(D - TP - 0.3)}, ease: "none" }, ${r(TP + 0.3)});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 }, sfx("whoosh-short", T - 0.3, 0.14, D), sfx("impact-bass-1", C1, 0.28, D), sfx("impact-bass-2", TN + 0.1, 0.22, D),
  ...Array.from({ length: 9 }, (_, i) => sfx("click-soft", TP + 0.6 + i * 0.14, 0.16, D))];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP28 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep28-title", name: "EP28 title", createdAt: "2026-11-20T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("TITLE:", D, "s");
