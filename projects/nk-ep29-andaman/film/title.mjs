// EP29 title (9 s, no voice): the island chain from above. Three name chips drop in, one per party (Britain, Pakistan, India, in the
// colours the part cards use), then the question that is the film's title, then the six weeks it took. It follows N01, which ends on
// "a fourth party nobody asked", so the title shows only the three who did the asking.
//   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, rng, sfx, FONTS } from "../kit/gen/lib.mjs";
import { grain } from "../kit/gen/caps.mjs";
import { K } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 9, T = 1.0, TN = 3.3, TS = 4.1, TF = 5.4; // length, first chip, title, second line, foot
const SH = JSON.parse(readFileSync(join(ROOT, "shots/prompts.json"), "utf8"));
const pl = (name) => { const x = SH.find((q) => q.name === name); if (!x) throw new Error("no shot named " + name); return String(x.n).padStart(3, "0"); };
const BG = pl("island_chain_from_high_above");
const G = grain("t-grain", D, rng(29), { opacity: 0.1, fps: 24 });
const P = [["பிரிட்டன்", K.brit], ["பாகிஸ்தான்", K.pak], ["இந்தியா", K.ind]];

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #t-bg { position: absolute; inset: 0; overflow: hidden; }
    #t-bg img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; filter: brightness(0.5) saturate(0.85); }
    #t-vig { position: absolute; inset: 0; z-index: 20; background: radial-gradient(ellipse at 50% 50%, rgba(4,18,26,0.45) 10%, rgba(4,18,26,0.9) 100%); }
${G.css}
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: 0; top: 170px; width: 1920px; text-align: center; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .t-chip { position: absolute; top: 250px; width: 380px; height: 104px; box-sizing: border-box; border: 2px solid; border-top-width: 12px; background: rgba(4,18,26,0.7); text-align: center; font: 700 50px/84px "NK Serif Tamil", serif; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 0; top: 410px; width: 1920px; text-align: center; font: 700 150px/1.42 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.8); opacity: 0; }
    #t-rule { position: absolute; left: 660px; top: 652px; width: 600px; height: 2px; background: ${K.gold}; transform-origin: 50% 50%; }
    #t-sub { position: absolute; left: 0; top: 676px; width: 1920px; text-align: center; font: 600 52px/1.5 "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    #t-foot { position: absolute; left: 0; top: 790px; width: 1920px; text-align: center; font: 500 32px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" class="clip" data-start="0" data-duration="${D}" data-track-index="1"><img id="t-bg-img" src="assets/plates/${BG}.jpg" alt="" /></div>
    <div id="t-vig" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
${G.html}    <div id="t-cov" class="clip" data-start="0.3" data-duration="${r(D - 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-ch">நிலவன் கதைகள் · 1947</div>
${P.map(([s, c], i) => `      <div id="t-c${i}" class="t-chip" style="left:${350 + i * 420}px;border-color:${c};color:${c}">${s}</div>`).join("\n")}
      <div id="t-name">அந்தமான் யாருக்கு?</div>
      <div id="t-rule"></div>
      <div id="t-sub">ஒரு தீவுக்கூட்டம் · மூணு கோரிக்கை</div>
      <div id="t-foot">9 ஜூன் → 18 ஜூலை 1947 · சுமார் ஆறு வாரம்</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

let js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-bg-img", { scale: 1.06, transformOrigin: "50% 50%" }, { scale: 1.16, duration: ${D}, ease: "none" }, 0);
${G.js}      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.6);\n`;
P.forEach((_, i) => { js += `      tl.fromTo("#t-c${i}", { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.8)" }, ${r(T + i * 0.55)});\n`; });
js += `      tl.fromTo("#t-name", { opacity: 0, scale: 1.12, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
      tl.fromTo("#t-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${TS});
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${TF});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 }, ...P.map((_, i) => sfx("click-soft", T + i * 0.55 + 0.1, 0.3, D)), sfx("whoosh-short", TN - 0.3, 0.14, D), sfx("impact-bass-1", TN + 0.05, 0.28, D)];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP29 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep29-title", name: "EP29 title", createdAt: "2026-12-04T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("TITLE:", D, "s");
