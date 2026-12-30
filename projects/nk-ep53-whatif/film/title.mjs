// EP53 title (10 s, no voice): the fork board. On the left the indigo field with the fork, large: the red branch that was taken, the
// dashed branch that was not. On the right, on cream, the series name, the film's name on two lines, its second line in cobalt, and
// the three comparisons, which come up one after another: inside, outside, before.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE, CLIPS } from "../script/script.mjs";
import { L, PAPER, fit, fork, halves, HEAD, NUMF } from "./look.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TD = 0.4, TN = 2.4, TV = [5.2, 5.9, 6.6];
const CMP = CLIPS.filter((c) => c.title).slice(1, 4).map((c) => c.kind), NX = 790, NW = 1040;
if (CMP.length !== TV.length) throw new Error("title: " + TV.length + " comparisons expected");
const NAME = halves(TITLE[0]);
const n1 = Math.min(...NAME.map((x) => fit(x, 700, NW, 118))), n2 = fit(TITLE[1], 500, NW, 58), Y1 = 250, Y2 = Y1 + 2 * Math.round(n1 * 1.26) + 20, YR = Y2 + Math.round(n2 * 1.4) + 26, YL = YR + 54;
const FK = fork("t-fk", { x: 130, y: 120, w: 440, h: 840, upto: 0, dark: true, fs: 42 });

const css = `    ${FONTS.hind}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #t-page { position: absolute; inset: 0; ${PAPER} }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-col { position: absolute; left: 0; top: 0; width: 700px; height: 1080px; background: ${L.col}; transform-origin: 0% 50%; }
    #t-fw { position: absolute; left: 0; top: 0; width: 700px; height: 1080px; opacity: 0; }${FK.css}
    #t-ch { position: absolute; left: ${NX}px; top: ${Y1 - 76}px; padding: 0 20px 2px 20px; background: ${L.red}; font: 700 32px/1.6 ${HEAD}; letter-spacing: 0.14em; color: ${L.paper}; white-space: nowrap; opacity: 0; }
    #t-n1 { position: absolute; left: ${NX - 4}px; top: ${Y1}px; font: 700 ${n1}px/1.26 ${HEAD}; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-n2 { position: absolute; left: ${NX}px; top: ${Y2}px; font: 500 ${n2}px/1.4 ${HEAD}; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    #t-rule { position: absolute; left: ${NX}px; top: ${YR}px; width: ${NW}px; height: 6px; background: ${L.ink}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: ${NX}px; top: ${YL}px; display: flex; gap: 34px; }
    .t-lk { display: flex; align-items: center; gap: 16px; opacity: 0; white-space: nowrap; padding: 4px 30px 6px 20px; background: ${L.paper}; border: 3px solid ${L.ink}; box-shadow: 8px 8px 0 rgba(20,26,51,0.88); }
    .t-lk i { font: 600 50px/1 ${NUMF}; font-style: normal; font-variant-numeric: lining-nums; color: ${L.red}; }
    .t-lk b { font: 700 44px/1.4 ${HEAD}; color: ${L.ink}; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-page" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-col"></div>
      <div id="t-fw">${FK.html}</div>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-n1">${NAME[0]}<br>${NAME[1]}</div>
      <div id="t-n2">${TITLE[1]}</div>
      <div id="t-rule"></div>
      <div id="t-row">${CMP.map((v, k) => `<div id="t-v${k}" class="t-lk"><i>${k + 1}</i><b>${v}</b></div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-col", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.out" }, 0.25);
      tl.fromTo("#t-fw", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, ${r(TD + 0.5)});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.5)});
      tl.fromTo("#t-n1", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-n2", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(TN + 0.7)});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 1.3)});
${CMP.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 18, rotation: ${k % 2 ? 2 : -2} }, { opacity: 1, y: 0, rotation: ${k % 2 ? 1 : -1}, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("key-press", t, 0.22, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP53 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep53-title", name: "EP53 title", createdAt: "2026-12-30T06:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
