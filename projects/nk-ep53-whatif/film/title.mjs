// EP52 title (10 s, no voice): the dark of the room. On the left a large wheel of 127 teeth, drawn in verdigris, turns slowly; it
// runs off the screen: the machine cannot be seen whole. On the right the series name, the film's name on two lines, and the four
// looks, which light up one after another: eye, rays, slices, model.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE, CLIPS } from "../script/script.mjs";
import { L, PAPER, fit } from "./look.mjs";
import { gear, meshPhase } from "./gears.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TD = 0.4, TN = 2.6, TV = [5.0, 5.7, 6.4, 7.1];
const LOOKS = CLIPS.filter((c) => c.title).slice(0, 4).map((c) => c.kind), NX = 900;
if (LOOKS.length !== TV.length) throw new Error("title: " + TV.length + " looks expected");
// the name on two lines, broken before its last word ("திறக்க முடியாத" / "இயந்திரம்"), so that it can stand large
const W1 = TITLE[0].split(" "), NAME = [W1.slice(0, -1).join(" "), W1.at(-1)];
const n1 = Math.min(...NAME.map((x) => fit(x, 800, 900, 112))), n2 = fit(TITLE[1], 600, 900, 60), Y1 = 250, Y2 = Y1 + 2 * Math.round(n1 * 1.24) + 14, YR = Y2 + Math.round(n2 * 1.4) + 24, YL = YR + 50;
const TH = -0.75, GX = 580 + 672 * Math.cos(TH), GY = 580 + 672 * Math.sin(TH); // where the small wheel stands on the large one

const css = `    ${FONTS.sansTa}
    ${FONTS.anek}
    #t-page { position: absolute; inset: 0; ${PAPER} }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-gw { position: absolute; left: -330px; top: -40px; width: 1160px; height: 1160px; opacity: 0; }
    #t-g1 { position: absolute; left: 0; top: 0; width: 1160px; height: 1160px; transform-origin: 50% 50%; }
    #t-g2 { position: absolute; left: ${Math.round(GX - 150)}px; top: ${Math.round(GY - 150)}px; width: 300px; height: 300px; transform-origin: 50% 50%; }
    #t-note { position: absolute; right: 100px; top: 982px; font: 500 26px/1.4 "NK Anek Tamil", sans-serif; color: ${L.dim}; white-space: nowrap; opacity: 0; }
    #t-ch { position: absolute; left: ${NX}px; top: ${Y1 - 64}px; font: 700 32px/1.5 "NK Anek Tamil", sans-serif; letter-spacing: 0.16em; color: ${L.red}; white-space: nowrap; opacity: 0; }
    #t-n1 { position: absolute; left: ${NX - 4}px; top: ${Y1}px; font: 800 ${n1}px/1.24 "NK Anek Tamil", sans-serif; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-n2 { position: absolute; left: ${NX}px; top: ${Y2}px; font: 600 ${n2}px/1.4 "NK Anek Tamil", sans-serif; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    #t-rule { position: absolute; left: ${NX}px; top: ${YR}px; width: 900px; height: 3px; background: ${L.faint}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: ${NX}px; top: ${YL}px; display: flex; gap: 30px; }
    .t-lk { display: flex; align-items: center; gap: 12px; opacity: 0; white-space: nowrap; }
    .t-lk i { display: flex; align-items: center; justify-content: center; width: 56px; height: 56px; box-sizing: border-box; border-radius: 50%; border: 4px solid ${L.red}; box-shadow: 0 0 22px rgba(91,214,187,0.4); font: 700 30px/1 "NK Anek Tamil", sans-serif; font-style: normal; font-variant-numeric: lining-nums; color: ${L.red}; }
    .t-lk b { font: 700 40px/1.3 "NK Anek Tamil", sans-serif; color: ${L.ink}; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-page" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-gw">
        <svg id="t-g1" viewBox="0 0 1160 1160">${gear(580, 580, 540, 127, { col: L.red, sw: 3.5, depth: 22, spokes: 4 })}</svg>
        <svg id="t-g2" viewBox="0 0 300 300">${gear(150, 150, 132, 31, { col: L.blue, sw: 3.5, depth: 22, spokes: 4, phase: meshPhase(0, 127, TH, 31) })}</svg>
      </div>
      <div id="t-note">விளக்கப் படம் · அளவுக்கு வரைஞ்ச நகல் இல்ல</div>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-n1">${NAME[0]}<br>${NAME[1]}</div>
      <div id="t-n2">${TITLE[1]}</div>
      <div id="t-rule"></div>
      <div id="t-row">${LOOKS.map((v, k) => `<div id="t-v${k}" class="t-lk"><i>${k + 1}</i><b>${v}</b></div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

// the two wheels mesh: 127 teeth against 31, so the small one turns 127/31 times as fast, the other way
const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-gw", { opacity: 0 }, { opacity: 1, duration: 1.0, ease: "power2.out" }, ${TD});
      tl.fromTo("#t-g1", { rotation: 0 }, { rotation: 14, duration: ${D - 0.2}, ease: "none" }, 0.2);
      tl.fromTo("#t-g2", { rotation: 0 }, { rotation: ${r((-14 * 127) / 31)}, duration: ${D - 0.2}, ease: "none" }, 0.2);
      tl.fromTo("#t-note", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 1.4);
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.5)});
      tl.fromTo("#t-n1", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-n2", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(TN + 0.7)});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 1.3)});
${LOOKS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("click-soft", t, 0.18, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP52 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep52-title", name: "EP52 title", createdAt: "2026-12-26T06:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
