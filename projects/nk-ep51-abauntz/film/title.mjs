// EP50 title (10 s, no voice): the ground of the film. On the left the balance, empty, its beam rocking to rest; on the right the
// series name, the film's name (a question) and its three sub-lines (the third in cinnabar).
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { L, PAPER, SLIP, tw, balance } from "./look.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TD = 0.5, TN = 4.3, TV = [5.9, 6.6, 7.3];
const SUBS = TITLE[1].split(" · "), NX = 900, NAME = TITLE[0].includes(": ") ? TITLE[0].replace(": ", ":<br>") : TITLE[0].replace(/ (?=[^ ]*$)/, "<br>"), nfs = Math.min(104, Math.floor(1160 / (1.12 * Math.max(...NAME.split("<br>").map((x) => tw(x)))))), NH = Math.round(nfs * 1.28) * 2; // the name on two lines, broken after the colon
if (SUBS.length !== TV.length) throw new Error("title: " + TV.length + " sub-lines expected");
// the balance, nothing on it yet (upto 0): the beam is set rocking and comes to rest level
const BAL = balance("t-bal", { x: 110, y: 296, w: 700, upto: 0 }), PV = BAL.pivot.join(" "), ROCK = [[1.1, -4, 0.01], [1.1, 3.2, 0.8], [1.9, -2.2, 0.75], [2.65, 1.3, 0.7], [3.35, -0.6, 0.6], [3.95, 0, 0.5]];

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
    #t-v2 { color: ${L.red} !important; }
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
${ROCK.map(([t, a_, d], k) => k ? `      tl.to("#t-bal-arm", { rotation: ${a_}, svgOrigin: "${PV}", duration: ${d}, ease: "sine.inOut" }, ${t});` : `      tl.set("#t-bal-arm", { rotation: ${a_}, svgOrigin: "${PV}" }, 0);`).join("\n")}
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
${SUBS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("click-soft", 1.1, 0.2, D), sfx("click-soft", 3.95, 0.16, D), sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("key-press", t, 0.18, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP50 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep50-title", name: "EP50 title", createdAt: "2026-12-23T06:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
