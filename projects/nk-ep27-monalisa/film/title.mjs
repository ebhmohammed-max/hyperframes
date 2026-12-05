// EP27 title (9 s, no voice): the cover of the case file drops on the desk, over the empty wall; a stamp lands on it.
// It follows N01 (the claim), so the film opens on the question and not on a title.   node film/title.mjs → film/TITLE/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, rng, sfx, FONTS } from "../kit/gen/lib.mjs";
import { grain } from "../kit/gen/caps.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const K = { paper: "#e9e0c9", card: "#cdb98a", ink: "#2b2319", red: "#a6281d", faint: "#7d7159" };
const D = 9, T = 1.0, ST = 4.2; // length, cover lands, stamp lands
const SH = JSON.parse(readFileSync(join(ROOT, "shots/prompts.json"), "utf8"));
const pl = (name) => { const x = SH.find((q) => q.name === name); if (!x) throw new Error("no shot named " + name); return String(x.n).padStart(3, "0"); };
const BG = pl("four_pegs_empty_wall");
const G = grain("t-grain", D, rng(27), { opacity: 0.13, fps: 24 });

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.elite}
    #t-bg { position: absolute; inset: 0; overflow: hidden; }
    #t-bg img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; filter: blur(5px) brightness(0.42) saturate(0.7); }
    #t-vig { position: absolute; inset: 0; z-index: 20; background: radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0.1) 30%, rgba(8,6,3,0.8) 100%); }
${G.css}
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-fold { position: absolute; left: 380px; top: 196px; width: 1160px; height: 690px; background: linear-gradient(176deg, #d6c394 0%, #c2ad7b 100%); border-radius: 4px 14px 6px 6px; box-shadow: 0 26px 80px rgba(0,0,0,0.75); opacity: 0; }
    #t-tab { position: absolute; left: 0; top: -44px; width: 330px; height: 48px; background: #d6c394; border-radius: 10px 10px 0 0; }
    #t-tabt { position: absolute; left: 26px; top: 6px; width: 290px; font: 400 26px/1.5 "NK Special Elite", "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; }
    #t-lab { position: absolute; left: 110px; top: 96px; width: 940px; height: 430px; background: linear-gradient(177deg, #f1ead6 0%, #e6dcc2 100%); box-shadow: 0 2px 6px rgba(0,0,0,0.3); }
    #t-ch { position: absolute; left: 50px; top: 30px; width: 840px; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.faint}; white-space: nowrap; opacity: 0; }
    #t-rule { position: absolute; left: 50px; top: 88px; width: 840px; height: 2px; background: ${K.ink}; opacity: 0.55; transform-origin: 0% 50%; }
    #t-name { position: absolute; left: 50px; top: 106px; width: 840px; font: 700 132px/1.42 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    #t-sub { position: absolute; left: 52px; top: 318px; width: 840px; font: 400 46px/1.5 "NK Special Elite", "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    #t-foot { position: absolute; left: 110px; top: 566px; width: 940px; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: #5d4f33; white-space: nowrap; opacity: 0; }
    #t-st { position: absolute; left: 610px; top: 12px; width: 280px; height: 64px; border: 4px solid ${K.red}; border-radius: 6px; color: ${K.red}; font: 700 36px/64px "NK Sans Tamil", sans-serif; text-align: center; white-space: nowrap; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-bg" class="clip" data-start="0" data-duration="${D}" data-track-index="1"><img id="t-bg-img" src="assets/plates/${BG}.jpg" alt="" /></div>
    <div id="t-vig" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
${G.html}    <div id="t-cov" class="clip" data-start="${r(T - 0.3)}" data-duration="${r(D - T + 0.3)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-fold">
        <div id="t-tab"><div id="t-tabt">கோப்பு எண் 27</div></div>
        <div id="t-lab">
          <div id="t-ch">நிலவன் கதைகள் · வழக்கு கோப்பு</div>
          <div id="t-rule"></div>
          <div id="t-name">காலி சுவர்</div>
          <div id="t-sub">மோனா லிசா திருட்டு · 1911</div>
          <div id="t-st">9 பதிவுகள்</div>
        </div>
        <div id="t-foot">பாரிஸ், 21 ஆகஸ்ட் 1911 → ஃப்ளோரன்ஸ், டிசம்பர் 1913</div>
      </div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-bg-img", { scale: 1.06, transformOrigin: "50% 50%" }, { scale: 1.16, duration: ${D}, ease: "none" }, 0);
${G.js}      tl.fromTo("#t-fold", { opacity: 0, y: -90, rotation: -5, scale: 1.12 }, { opacity: 1, y: 0, rotation: -1.2, scale: 1, duration: 0.45, ease: "power4.in" }, ${r(T - 0.3)});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, ${r(T + 0.45)});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(T + 0.55)});
      tl.fromTo("#t-name", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, ${r(T + 0.9)});
      tl.fromTo("#t-sub", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" }, ${r(T + 1.7)});
      tl.fromTo("#t-foot", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(T + 2.3)});
      tl.fromTo("#t-st", { opacity: 0, scale: 1.9, rotation: -16 }, { opacity: 0.92, scale: 1, rotation: -7, duration: 0.16, ease: "power4.in" }, ${ST});
      tl.to("#t-fold", { scale: 1.03, duration: ${r(D - ST - 0.3)}, ease: "none" }, ${r(ST + 0.3)});\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 }, sfx("whoosh-short", T - 0.3, 0.14, D), sfx("impact-bass-1", T + 0.12, 0.3, D), sfx("impact-bass-2", ST + 0.14, 0.26, D)];

const dir = join(ROOT, "film", "TITLE");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP27 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep27-title", name: "EP27 title", createdAt: "2026-11-20T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("TITLE:", D, "s");
