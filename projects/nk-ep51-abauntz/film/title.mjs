// EP51 title (10 s, no voice): the squared sheet. On the left the stone, bare; five of its figures are cut into it one after
// another (the lines draw themselves); on the right the series name, the film's name (two lines) and the three words of the
// title that goes round, each with a question mark: the film will test them.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { L, PAPER, SLIP, tw, SC } from "./look.mjs";
import { stoneG, VB } from "./stone.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TD = 0.5, TN = 4.3, TV = [5.9, 6.6, 7.3];
const SUBS = ["14,000 ?", "வரைபடம் ?", "உலகம் ?"], NX = 900, NAME = TITLE[0] + "<br>" + TITLE[1], nfs = Math.min(104, Math.floor(1160 / (1.12 * Math.max(...NAME.split("<br>").map((x) => tw(x)))))), NH = Math.round(nfs * 1.28) * 2; // the name on two lines, broken after the colon
if (SUBS.length !== TV.length) throw new Error("title: " + TV.length + " sub-lines expected");
// the stone: five figures, cut one after another (each path draws itself: pathLength 1, the dash offset runs from 1 to 0)
const CUT = [["ponds", 0.9, 1.0], ["stag", 1.7, 1.3], ["river", 2.8, 1.0], ["mount", 3.6, 0.5], ["vhorns", 3.9, 0.5]], SW = 720, SHT = Math.round((SW * VB[1]) / VB[0]);
const BAL = { css: `
    #t-st { position: absolute; left: 96px; top: 318px; overflow: visible; }
    ${CUT.map(([f]) => `#t-s-${f}`).join(", ")} { opacity: 0; }
    ${CUT.map(([f]) => `#t-s-${f} path`).join(", ")} { stroke-dasharray: 1; stroke-dashoffset: 1; }
    #t-note { position: absolute; left: 100px; top: ${318 + SHT + 26}px; font: 500 26px/1.4 "NK Anek Tamil", sans-serif; color: ${L.dim}; white-space: nowrap; }`,
  html: `<svg id="t-st" width="${SW}" height="${SHT}" viewBox="0 0 ${VB[0]} ${VB[1]}">${stoneG({ show: CUT.map((c) => c[0]), hot: CUT.map((c) => c[0]), col: SC, uid: "t-s", k: 1.3 }).replace(/<path d=/g, '<path pathLength="1" d=')}</svg><div id="t-note">விளக்கப் படம் · உண்மையான கீறல்களோட நகல் இல்ல</div>` };

const css = `    ${FONTS.sansTa}
    ${FONTS.anek}
    ${FONTS.tiro}
    #t-page { position: absolute; inset: 0; ${PAPER} }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: ${NX}px; top: 276px; font: 600 32px/1.5 "NK Anek Tamil", sans-serif; letter-spacing: 0.14em; color: ${L.blue}; white-space: nowrap; opacity: 0; }
        #t-name { position: absolute; left: ${NX - 4}px; top: 346px; font: 400 ${nfs}px/1.28 "NK Tiro Tamil", serif; color: ${L.ink}; white-space: nowrap; opacity: 0; }
        #t-rule { position: absolute; left: ${NX}px; top: ${346 + NH + 18}px; width: 520px; height: 4px; background: ${L.red}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: ${NX}px; top: ${346 + NH + 52}px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
    #t-row div { padding: 6px 28px 8px 28px; ${SLIP} font: 600 42px/1.4 "NK Anek Tamil", sans-serif; font-variant-numeric: lining-nums; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-row div { color: ${L.red}; }
    #t-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }${BAL.css}
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-page" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <div id="t-svg">${BAL.html}</div>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">${NAME}</div>
      <div id="t-rule"></div>
      <div id="t-row">${SUBS.map((v, k) => `<div id="t-v${k}">${v}</div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-svg", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, ${TD});
${CUT.map(([f, t, d]) => `      tl.to("#t-s-${f}", { opacity: 1, duration: 0.12 }, ${t});\n      tl.to("#t-s-${f} path", { strokeDashoffset: 0, duration: ${d}, ease: "power1.inOut" }, ${t});`).join("\n")}
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
${SUBS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("click-soft", 0.9, 0.16, D), sfx("click-soft", 1.7, 0.16, D), sfx("click-soft", 2.8, 0.16, D), sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("key-press", t, 0.18, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP51 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep51-title", name: "EP51 title", createdAt: "2026-12-24T06:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
