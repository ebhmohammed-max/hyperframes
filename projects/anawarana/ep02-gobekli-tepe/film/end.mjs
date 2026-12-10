// AW EP02 end card (11 s, no voice): the case board completed — both readings filled, the verdict row
// written — then the channel signs off and the subscribe button is pressed by a cursor.
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS, grain, rng } from "./lib.mjs";
import { boardHtml, boardJs, REG_CSS, SHEET_CSS, K } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 11, BAR = 104;
const G = grain("e-grain", D, rng(77), { opacity: 0.14, fps: 24 });
const BD = boardHtml("e-bd", { x: 160, y: 100, w: 1600, fillA: [0, 1], fillB: [0, 1, 2], verdict: true });
const BDJS = boardJs("e-bd", { verdict: true }, 0.5, () => 1.4);
const YT = "#e8201f";

const css = `    ${FONTS.serif}
    ${FONTS.sans}
    ${FONTS.oswald}
${REG_CSS}
${SHEET_CSS}
${G.css}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #241f18 0%, #171310 55%, #0b0906 90%); }
    #e-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 34%, rgba(11,9,6,0.42) 0%, rgba(11,9,6,0.86) 58%, rgba(11,9,6,0.94) 100%); opacity: 0; }
    #e-eye { position: absolute; left: 916px; top: 446px; width: 88px; height: 88px; opacity: 0; }
    #e-name { position: absolute; left: 160px; top: 552px; width: 1600px; text-align: center; font: 700 72px/1.4 ${FONTS.stackSerif}; color: #f2e8d5; white-space: nowrap; opacity: 0; text-shadow: 0 8px 40px rgba(0,0,0,0.9); }
    #e-rule { position: absolute; left: 760px; top: 672px; width: 400px; height: 3px; background: ${K.lime}; transform-origin: 50% 50%; }
    #e-at { position: absolute; left: 160px; top: 694px; width: 1600px; text-align: center; font: 500 32px/1.5 ${FONTS.stackNum}; letter-spacing: 0.04em; color: ${K.lime}; white-space: nowrap; opacity: 0; }
    #e-line { position: absolute; left: 260px; top: 754px; width: 1400px; text-align: center; font: 500 33px/1.6 ${FONTS.stack}; color: rgba(242,232,213,0.8); opacity: 0; }
    #e-sub { position: absolute; left: 775px; top: 836px; width: 370px; height: 84px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 84px; border-radius: 42px; display: flex; align-items: center; justify-content: center; gap: 14px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #30333b; opacity: 0; }
    .e-stx { font: 600 36px/1 ${FONTS.stackNum}; letter-spacing: 0.04em; color: #fff; }
    #e-cur { position: absolute; left: 0; top: 0; width: 46px; height: 46px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.6)); z-index: 5; }
    .e-bar { position: absolute; left: 0; width: 1920px; height: ${BAR}px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-fade { position: absolute; inset: 0; z-index: 95; background: #000; opacity: 0; }`;

const eyeSvg = `<svg viewBox="0 0 128 128" width="88" height="88">
      <circle cx="64" cy="64" r="58" fill="none" stroke="${K.lime}" stroke-width="5"/>
      <path d="M20 64 Q64 26 108 64 Q64 102 20 64 Z" fill="none" stroke="${K.lime}" stroke-width="6"/>
      <circle cx="64" cy="64" r="17" fill="none" stroke="${K.lime}" stroke-width="6"/>
      <circle cx="64" cy="64" r="7" fill="${K.lime}"/>
    </svg>`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-board" class="clip" data-start="0" data-duration="${D}" data-track-index="1" data-layout-allow-overflow>
${BD}
    </div>
    <div id="e-shade" data-layout-ignore></div>
    <div id="e-eye" data-layout-ignore>${eyeSvg}</div>
    <div id="e-name">අනාවරණය</div>
    <div id="e-rule" data-layout-ignore></div>
    <div id="e-at">@anawarana_doc</div>
    <div id="e-line">මේ නඩුවේ තීන්දුව — කිසිම කියුමක් ජය ගන්නේ නැහැ.</div>
    <div id="e-sub">
      <div id="e-sub-red" class="e-face"><span class="e-stx">SUBSCRIBE</span></div>
      <div id="e-sub-grey" class="e-face"><span class="e-stx">SUBSCRIBED</span></div>
      <svg id="e-cur" viewBox="0 0 24 24"><path d="M4 2v17l4.6-4.3 3 6.8 2.7-1.2-3-6.7 6.3-.4z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>
    </div>
${G.html}    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-fade" data-layout-ignore></div>`;

const K1 = 7.3, BTN = 8.6, CUR = 8.45;
const js = `      tl.fromTo("#e-shade", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0.2);
${BDJS}      tl.fromTo("#e-eye", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, 2.6);
      tl.fromTo("#e-name", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 3.0);
      tl.fromTo("#e-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, 3.5);
      tl.fromTo("#e-at", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 3.8);
      tl.fromTo("#e-line", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 4.4);
      tl.to("#e-board", { opacity: 0.3, duration: 1.4, ease: "power2.inOut" }, 2.2);
      tl.fromTo("#e-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, ${r(K1 - 0.5)});
      tl.fromTo("#e-cur", { x: 640, y: 760, opacity: 0 }, { x: 905, y: 872, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${CUR});
      tl.to("#e-sub", { scale: 0.94, transformOrigin: "50% 50%", duration: 0.09, ease: "power2.out" }, ${BTN});
      tl.to("#e-sub", { scale: 1, duration: 0.16, ease: "back.out(3)" }, ${r(BTN + 0.09)});
      tl.to("#e-sub-red", { opacity: 0, duration: 0.18, ease: "power2.in" }, ${r(BTN + 0.1)});
      tl.to("#e-sub-grey", { opacity: 1, duration: 0.18, ease: "power2.out" }, ${r(BTN + 0.22)});
      tl.to("#e-cur", { opacity: 0, duration: 0.3 }, ${r(BTN + 0.5)});
      tl.to("#e-fade", { opacity: 1, duration: 1.0, ease: "power2.in" }, ${r(D - 1.1)});`;

const audio = [
  { id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  ...Array.from({ length: 3 }, (_, i) => sfx("click-soft", 0.9 + i * 0.2, 0.2, D)),
  sfx("pop", r(K1 - 0.4), 0.14, D),
  sfx("click-soft", BTN, 0.28, D),
  sfx("key-press", r(BTN + 0.12), 0.2, D),
];

const dir = join(ROOT, "film", "END");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/end.html"), scene({ id: "end", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "AW EP02 end", dur: D, bg: "#000", hosts: [{ id: "end" }], audio, lang: "si" }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "aw-ep02-end", name: "AW EP02 end", createdAt: "2026-12-09T15:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
