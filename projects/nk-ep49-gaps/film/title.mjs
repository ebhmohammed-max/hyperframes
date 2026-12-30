// EP49 title (10 s, no voice): the ground of the film. A lock plate with a keyhole; round it five brass keys come one by one, and a
// sixth place stays a dashed outline. Then the series name, the film's name and its three sub-lines (the third in brass).
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { L, PAPER, SLIP, tw } from "./look.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TD = 0.5, TK = [1.3, 1.75, 2.2, 2.65, 3.1], TQ = 3.75, TN = 4.7, TV = [6.1, 6.8, 7.5];
const SUBS = TITLE[1].split(" · "), CX = 470, CY = 530, R = 150, NX = 900, NAME = TITLE[0].replace(/ (?=[^ ]*$)/, "<br>"), nfs = Math.min(104, Math.floor(900 / (1.12 * Math.max(...NAME.split("<br>").map((x) => tw(x)))))), NH = Math.round(nfs * 1.28) * 2; // the name on two lines, broken before its last word
if (SUBS.length !== TV.length) throw new Error("title: " + TV.length + " sub-lines expected");
// the lock: a round plate with a keyhole. Around it, on a ring, six places: five brass keys come one by one (the five gaps that
// were closed), the sixth place stays a dashed outline (the gap that is still open).
let dial = `<circle cx="${CX}" cy="${CY}" r="${R}" fill="${L.paper2}" stroke="${L.ink2}" stroke-width="3"/><circle cx="${CX}" cy="${CY}" r="${R - 16}" fill="none" stroke="${L.faint}" stroke-width="1.5"/>`;
dial += `<path d="M${CX} ${CY - 52}a30 30 0 0 1 17 55l12 62h-58l12 -62a30 30 0 0 1 17 -55z" fill="#050302" stroke="${L.red}" stroke-width="3"/>`;
dial += `<circle cx="${CX}" cy="${CY}" r="${R + 74}" fill="none" stroke="${L.faint}" stroke-width="1.5" stroke-dasharray="3 9"/>`;
const keyAt = (k, id, dashed) => { const a = -150 + k * 60, c = dashed ? L.ink2 : L.red, x0 = CX + R + 34; // bow near the lock, bit outwards
  return `<g id="${id}" opacity="0" transform="rotate(${a} ${CX} ${CY})"><circle cx="${x0 + 22}" cy="${CY}" r="19" fill="${dashed ? "none" : L.paper}" stroke="${c}" stroke-width="${dashed ? 3 : 6}"${dashed ? ' stroke-dasharray="6 7"' : ""}/><path d="M${x0 + 41} ${CY}H${x0 + 150}M${x0 + 116} ${CY}v22M${x0 + 138} ${CY}v17" fill="none" stroke="${c}" stroke-width="${dashed ? 3 : 6}" stroke-linecap="round"${dashed ? ' stroke-dasharray="6 7"' : ""}/></g>`; };
for (let k = 0; k < 5; k++) dial += keyAt(k, "t-k" + k, false);
dial += keyAt(5, "t-k5", true);

const css = `    ${FONTS.sansTa}
    ${FONTS.anek}
    ${FONTS.tiro}
    #t-page { position: absolute; inset: 0; ${PAPER} }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: ${NX}px; top: 226px; font: 600 32px/1.5 "NK Anek Tamil", sans-serif; letter-spacing: 0.14em; color: ${L.blue}; white-space: nowrap; opacity: 0; }
        #t-name { position: absolute; left: ${NX - 4}px; top: 296px; font: 400 ${nfs}px/1.28 "NK Tiro Tamil", serif; color: ${L.ink}; white-space: nowrap; opacity: 0; }
        #t-rule { position: absolute; left: ${NX}px; top: ${296 + NH + 18}px; width: 520px; height: 4px; background: ${L.red}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: ${NX}px; top: ${296 + NH + 52}px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
    #t-row div { padding: 6px 28px 8px 28px; ${SLIP} font: 600 42px/1.4 "NK Anek Tamil", sans-serif; font-variant-numeric: lining-nums; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-v2 { color: ${L.red} !important; }
    #t-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-page" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <svg id="t-svg" viewBox="0 0 1920 1080">${dial}</svg>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">${NAME}</div>
      <div id="t-rule"></div>
      <div id="t-row">${SUBS.map((v, k) => `<div id="t-v${k}">${v}</div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-svg", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, ${TD});
${TK.map((t, k) => `      tl.fromTo("#t-k${k}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, ${t});`).join("\n")}
      tl.fromTo("#t-k5", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" }, ${TQ});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
${SUBS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  ...TK.map((t) => sfx("click-soft", t, 0.2, D)), sfx("whoosh-short", TQ, 0.1, D), sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("key-press", t, 0.18, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP49 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep49-title", name: "EP49 title", createdAt: "2026-12-22T06:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
