// EP47 title (10 s, no voice): the blank page. The year 1816 is set large; under it a strip of the twelve months is ruled, and the
// three months of summer are hatched over in blue, one after the other, each with an ice crystal. Then the title and two paper labels.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { L, PAPER, SLIP, tw } from "./look.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TY = 0.5, TM = 1.3, TS = [2.5, 3.1, 3.7], TN = 4.6, TV = [6.0, 6.8];
const SUBS = TITLE[1].split(" · "), X0 = 210, MW = 125, MX = 210, MYT = 706, nfs = Math.min(128, Math.floor(1040 / (1.12 * tw(TITLE[0]))));
const MONTHS = ["ஜன", "பிப்", "மார்", "ஏப்", "மே", "ஜூன்", "ஜூலை", "ஆக", "செப்", "அக்", "நவ", "டிச"], SUMMER = [5, 6, 7];
const star = (cx, cy, s) => [0, 60, 120].map((a) => `<line x1="${(cx - s * Math.cos((a * Math.PI) / 180)).toFixed(1)}" y1="${(cy - s * Math.sin((a * Math.PI) / 180)).toFixed(1)}" x2="${(cx + s * Math.cos((a * Math.PI) / 180)).toFixed(1)}" y2="${(cy + s * Math.sin((a * Math.PI) / 180)).toFixed(1)}" stroke="${L.blue}" stroke-width="4" stroke-linecap="round"/>`).join("");

const css = `    ${FONTS.sansTa}
    ${FONTS.anek}
    ${FONTS.corm}
    ${FONTS.tiro}
    #t-page { position: absolute; inset: 0; ${PAPER} }
    #t-cov { position: absolute; left: 0; top: 50px; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: ${X0}px; top: 150px; font: 600 32px/1.5 "NK Anek Tamil", sans-serif; letter-spacing: 0.14em; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    #t-yr { position: absolute; left: ${X0 - 8}px; top: 176px; font: 600 300px/1.1 "NK Cormorant", serif; letter-spacing: 0.01em; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: 870px; top: ${Math.round(372 - nfs * 0.7)}px; font: 400 ${nfs}px/1.4 "NK Tiro Tamil", serif; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-rule { position: absolute; left: 874px; top: ${Math.round(384 + nfs * 0.72)}px; width: 520px; height: 4px; background: ${L.red}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: 874px; top: ${Math.round(416 + nfs * 0.72)}px; display: flex; flex-wrap: wrap; width: 980px; gap: 18px 24px; }
    #t-row div { padding: 4px 28px 8px 28px; ${SLIP} font: 400 42px/1.4 "NK Tiro Tamil", serif; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

let strip = `<g id="t-mo" opacity="0"><line x1="${MX}" y1="${MYT}" x2="${MX + 12 * MW}" y2="${MYT}" stroke="${L.ink}" stroke-width="3"/><line x1="${MX}" y1="${MYT + 150}" x2="${MX + 12 * MW}" y2="${MYT + 150}" stroke="${L.ink}" stroke-width="3"/>`;
for (let k = 0; k <= 12; k++) strip += `<line x1="${MX + k * MW}" y1="${MYT}" x2="${MX + k * MW}" y2="${MYT + 150}" stroke="${L.ink}" stroke-width="${k % 12 ? 1.5 : 3}" opacity="${k % 12 ? 0.5 : 1}"/>`;
MONTHS.forEach((m, k) => { strip += `<text x="${MX + k * MW + MW / 2}" y="${MYT + 52}" text-anchor="middle" font-family="NK Anek Tamil, NK Sans Tamil" font-weight="600" font-size="34" fill="${SUMMER.includes(k) ? L.blue : L.ink2}">${m}</text>`; });
strip += `</g>`;
SUMMER.forEach((k, j) => { strip += `<g id="t-s${j}" opacity="0"><rect x="${MX + k * MW + 2}" y="${MYT + 2}" width="${MW - 4}" height="146" fill="url(#t-h)" opacity="0.5"/>${star(MX + k * MW + MW / 2, MYT + 104, 22)}</g>`; });

const html = `    <div id="t-page" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <svg id="t-svg" viewBox="0 0 1920 1080"><defs><pattern id="t-h" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="11" stroke="${L.blue}" stroke-width="3.4"/></pattern></defs>${strip}</svg>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-yr">1816</div>
      <div id="t-name">${TITLE[0]}</div>
      <div id="t-rule"></div>
      <div id="t-row">${SUBS.map((v, k) => `<div id="t-v${k}" style="transform: rotate(${k % 2 ? 0.8 : -0.8}deg)">${v}</div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, 0.3);
      tl.fromTo("#t-yr", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, ${TY});
      tl.fromTo("#t-mo", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, ${TM});
${SUMMER.map((_, j) => `      tl.fromTo("#t-s${j}", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${TS[j]});`).join("\n")}
      tl.fromTo("#t-name", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
${SUBS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("whoosh-short", TY, 0.12, D), ...TS.map((t) => sfx("click-soft", t, 0.18, D)), sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("key-press", t, 0.18, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP47 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep47-title", name: "EP47 title", createdAt: "2026-12-17T12:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
