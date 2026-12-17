// EP46 title (10 s, no voice): the glazed-brick wall. The chronicle tablet comes up at the left; the row of year 2 lights, then the
// row of year 3 under it. Beside it the title, and its three verbs on three clay chips, one after the other.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { L, WALL, CLAY, INCISED, annal, ANNAL_DEFS, tw } from "./annal.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TT = 0.5, T2 = 1.7, T3 = 2.5, TN = 3.3, TV = [5.0, 5.8, 6.6];
const tab = annal("t-tab", { x: 190, y: 150, w: 400, rowH: 34 }), VERBS = TITLE[1].split(" · "), X0 = 700, nfs = Math.min(132, Math.floor(1.75 * 1120 / tw(TITLE[0]))) /* tw() counts wide: measured on the render of 17 Dec, the name stood 546 px wide */;

const css = `    ${FONTS.sansTa}
    ${FONTS.anek}
    ${FONTS.oswald}
    #t-wall { position: absolute; inset: 0; ${WALL} }
    #t-shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 42% 46%, rgba(12,31,67,0.1) 0%, rgba(3,8,20,0.86) 100%); }
    .t-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: rgba(3,8,20,0.5); z-index: 60; }
    .t-bar::after { content: ""; position: absolute; left: 0; width: 1920px; height: 3px; background: ${L.gold}; opacity: 0.85; }
    #t-bar-t { top: 0; } #t-bar-b { bottom: 0; } #t-bar-t::after { bottom: 0; } #t-bar-b::after { top: 0; }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }
    #t-ch { position: absolute; left: ${X0}px; top: 236px; font: 600 34px/1.5 "NK Anek Tamil", sans-serif; letter-spacing: 0.12em; color: ${L.gold}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: ${X0 - 4}px; top: 290px; font: 700 ${nfs}px/1.42 "NK Anek Tamil", sans-serif; color: ${L.cream}; white-space: nowrap; text-shadow: 0 8px 40px rgba(0,0,0,0.7); opacity: 0; }
    #t-rule { position: absolute; left: ${X0}px; top: ${Math.round(306 + nfs * 1.42)}px; width: 600px; height: 4px; background: ${L.gold}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: ${X0}px; top: ${Math.round(346 + nfs * 1.42)}px; display: flex; flex-wrap: wrap; width: 1120px; gap: 22px 26px; }
    #t-row div { padding: 6px 30px 10px 30px; border-radius: 14px 18px 12px 20px / 18px 12px 20px 14px; ${CLAY} font: 700 48px/1.4 "NK Anek Tamil", sans-serif; ${INCISED} white-space: nowrap; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-wall" data-layout-ignore></div>
    <div id="t-shade" data-layout-ignore></div>
    <div id="t-bar-t" class="t-bar" data-layout-ignore></div>
    <div id="t-bar-b" class="t-bar" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <svg id="t-svg" viewBox="0 0 1920 1080"><defs>${ANNAL_DEFS}</defs>${tab.svg}</svg>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">${TITLE[0]}</div>
      <div id="t-rule"></div>
      <div id="t-row">${VERBS.map((v, k) => `<div id="t-v${k}" style="transform: rotate(${k % 2 ? 1.2 : -1.2}deg)">${v}</div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-svg", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, ${TT});
      tl.fromTo("#t-tab-h2", { opacity: 0 }, { opacity: 0.95, duration: 0.35, ease: "power2.out" }, ${T2});
      tl.fromTo("#t-tab-h3", { opacity: 0 }, { opacity: 0.95, duration: 0.35, ease: "power2.out" }, ${T3});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
${VERBS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.28, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("whoosh-short", TT, 0.12, D), sfx("click-soft", T2, 0.16, D), sfx("click-soft", T3, 0.16, D), sfx("impact-bass-1", TN + 0.05, 0.26, D), ...TV.map((t) => sfx("key-press", t, 0.2, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP46 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep46-title", name: "EP46 title", createdAt: "2026-12-17T12:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
