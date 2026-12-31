// EP54 title (10 s, no voice): the shaft. On the left the ground in section, large and dim; the clay marker starts at the surface and
// goes down: at 13 m the workshop shaft lights up, at 30 m the burial shaft. On the right, on the rock, the series name on clay,
// the film's name on two lines in linen, its second line in gold, and the three depths, which come up as the marker reaches them.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { L, PAPER, fit, shaft, halves, HEAD, NUMF, PLEX } from "./look.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TN = 1.5, TV = [3.0, 4.9, 7.1]; // the name; the marker at 0 m, at 13 m, at 30 m
const STOPS = [["0", "தரை"], ["13", "பட்டறை"], ["30", "புதைகுழி"]], NX = 810, NW = 1010;
const NAME = halves(TITLE[0]);
const n1 = Math.min(...NAME.map((x) => fit(x, 700, NW, 108))), n2 = Math.min(46, fit(TITLE[1], 500, NW, 46)), Y1 = 236, Y2 = Y1 + 2 * Math.round(n1 * 1.36) + 22, YR = Y2 + Math.round(n2 * 1.5) + 26, YL = YR + 52;
const SH = shaft("t-sh", { x: 110, y: 100, w: 560, h: 880, depth: 0, upto: 0, fs: 34 });

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${PLEX}
    #t-page { position: absolute; inset: 0; ${PAPER} }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; font-variant-numeric: lining-nums; }
    #t-fw { position: absolute; left: 0; top: 0; width: 760px; height: 1080px; opacity: 0; }${SH.css}
    #t-ch { position: absolute; left: ${NX}px; top: ${Y1 - 80}px; padding: 0 22px 4px 22px; background: ${L.clay}; font: 700 30px/1.6 ${HEAD}; letter-spacing: 0.04em; color: ${L.clayInk}; white-space: nowrap; opacity: 0; }
    #t-n1 { position: absolute; left: ${NX - 4}px; top: ${Y1}px; font: 700 ${n1}px/1.36 ${HEAD}; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-n2 { position: absolute; left: ${NX}px; top: ${Y2}px; font: 400 ${n2}px/1.5 ${HEAD}; color: ${L.gold}; white-space: nowrap; opacity: 0; }
    #t-rule { position: absolute; left: ${NX}px; top: ${YR}px; width: ${NW}px; height: 4px; background: ${L.gold}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: ${NX}px; top: ${YL}px; display: flex; gap: 20px; }
    .t-lk { display: flex; align-items: baseline; gap: 10px; opacity: 0; white-space: nowrap; padding: 4px 18px 6px 14px; border-left: 8px solid ${L.red}; background: ${L.paper2}; }
    .t-lk i { font: 500 46px/1.2 ${NUMF}; font-style: normal; color: ${L.red}; }
    .t-lk u { font: 700 22px/1 ${HEAD}; text-decoration: none; color: ${L.red}; padding-right: 4px; }
    .t-lk b { font: 700 33px/1.4 ${HEAD}; color: ${L.ink}; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-page" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-fw">${SH.html}</div>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-n1">${NAME[0]}<br>${NAME[1]}</div>
      <div id="t-n2">${TITLE[1]}</div>
      <div id="t-rule"></div>
      <div id="t-row">${STOPS.map(([d, v], k) => `<div id="t-v${k}" class="t-lk"><i>${d}</i><u>மீ</u><b>${v}</b></div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const y13 = r(SH.Y(13) - SH.Y(0)), y30 = r(SH.Y(30) - SH.Y(0));
const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-fw", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0.4);
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-n1", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-n2", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(TN + 0.6)});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 1.1)});
      tl.fromTo("#t-sh-mk", { y: 0 }, { y: ${y13}, duration: 1.5, ease: "power2.inOut" }, ${r(TV[1] - 1.5)});
      tl.to("#t-sh-A", { opacity: 1, duration: 0.5, ease: "power2.out" }, ${r(TV[1] - 0.1)});
      tl.to("#t-sh-mk", { y: ${y30}, duration: 1.7, ease: "power2.inOut" }, ${r(TV[2] - 1.7)});
      tl.to("#t-sh-B", { opacity: 1, duration: 0.5, ease: "power2.out" }, ${r(TV[2] - 0.1)});
${STOPS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("key-press", t, 0.22, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP54 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep54-title", name: "EP54 title", createdAt: "2026-12-31T18:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
