// EP48 title (10 s, no voice): the empty evidence table. A clock dial is ruled on it; its one hand (ember) runs BACKWARDS, a turn and
// a half, and stops. Then the title and two evidence tags. The dial carries no numbers: the readings belong to the parts.
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS } from "../kit/gen/lib.mjs";
import { TITLE } from "../script/script.mjs";
import { L, PAPER, SLIP, tw } from "./look.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 10, TD = 0.5, TH = 1.4, TE = 4.4, TN = 4.7, TV = [6.1, 6.9];
const SUBS = TITLE[1].split(" · "), CX = 480, CY = 520, R = 270, NX = 890, nfs = Math.min(124, Math.floor(920 / (1.12 * tw(TITLE[0]))));
let dial = `<circle cx="${CX}" cy="${CY}" r="${R}" fill="${L.paper2}" stroke="${L.blue}" stroke-width="3"/><circle cx="${CX}" cy="${CY}" r="${R + 22}" fill="none" stroke="${L.faint}" stroke-width="1.5"/>`;
for (let k = 0; k < 60; k++) { const a = (k * 6 * Math.PI) / 180, big = k % 5 === 0, r0 = R - (big ? 34 : 18), x0 = CX + r0 * Math.sin(a), y0 = CY - r0 * Math.cos(a), x1 = CX + (R - 6) * Math.sin(a), y1 = CY - (R - 6) * Math.cos(a);
  dial += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${big ? L.ink : L.dim}" stroke-width="${big ? 4 : 2}"/>`; }
// the arrow of the turn: an arc on the upper left, pointing anticlockwise
const arc = (a0, a1, rr) => { const p = (a) => [CX + rr * Math.sin((a * Math.PI) / 180), CY - rr * Math.cos((a * Math.PI) / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${rr} ${rr} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
const AR = R + 52, [hx, hy] = [CX + AR * Math.sin((-62 * Math.PI) / 180), CY - AR * Math.cos((-62 * Math.PI) / 180)];
dial += `<g id="t-arc" opacity="0"><path d="${arc(-8, -62, AR)}" fill="none" stroke="${L.red}" stroke-width="5" stroke-linecap="round"/><path d="M${(hx + 26).toFixed(1)} ${(hy - 6).toFixed(1)}L${hx.toFixed(1)} ${hy.toFixed(1)}L${(hx + 4).toFixed(1)} ${(hy - 28).toFixed(1)}" fill="none" stroke="${L.red}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
dial += `<g id="t-hand"><line x1="${CX}" y1="${CY + 44}" x2="${CX}" y2="${CY - R + 46}" stroke="${L.red}" stroke-width="9" stroke-linecap="round"/></g><circle cx="${CX}" cy="${CY}" r="17" fill="${L.red}"/><circle cx="${CX}" cy="${CY}" r="6" fill="${L.paper}"/>`;

const css = `    ${FONTS.sansTa}
    ${FONTS.anek}
    ${FONTS.tiro}
    #t-page { position: absolute; inset: 0; ${PAPER} }
    #t-cov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; z-index: 40; }
    #t-ch { position: absolute; left: ${NX}px; top: 250px; font: 600 32px/1.5 "NK Anek Tamil", sans-serif; letter-spacing: 0.14em; color: ${L.blue}; white-space: nowrap; opacity: 0; }
    #t-name { position: absolute; left: ${NX - 4}px; top: ${Math.round(440 - nfs * 0.7)}px; font: 400 ${nfs}px/1.4 "NK Tiro Tamil", serif; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-rule { position: absolute; left: ${NX}px; top: ${Math.round(452 + nfs * 0.72)}px; width: 520px; height: 4px; background: ${L.red}; transform-origin: 0% 50%; }
    #t-row { position: absolute; left: ${NX}px; top: ${Math.round(488 + nfs * 0.72)}px; display: flex; flex-direction: column; align-items: flex-start; gap: 18px; }
    #t-row div { padding: 6px 28px 8px 28px; ${SLIP} font: 600 42px/1.4 "NK Anek Tamil", sans-serif; font-variant-numeric: lining-nums; color: ${L.ink}; white-space: nowrap; opacity: 0; }
    #t-v0 { color: ${L.red} !important; }
    #t-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }
    #t-fade { position: absolute; inset: 0; z-index: 95; background: #000; }`;

const html = `    <div id="t-page" data-layout-ignore></div>
    <div id="t-cov" class="clip" data-start="0.2" data-duration="${r(D - 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <svg id="t-svg" viewBox="0 0 1920 1080">${dial}</svg>
      <div id="t-ch">நிலவன் கதைகள்</div>
      <div id="t-name">${TITLE[0]}</div>
      <div id="t-rule"></div>
      <div id="t-row">${SUBS.map((v, k) => `<div id="t-v${k}">${v}</div>`).join("")}</div>
    </div>
    <div id="t-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="7" data-layout-ignore></div>`;

const js = `      tl.fromTo("#t-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#t-fade", { opacity: 1, duration: 0.7, ease: "power2.in" }, ${D - 0.75});
      tl.fromTo("#t-svg", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, ${TD});
      tl.fromTo("#t-arc", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${TH});
      tl.fromTo("#t-hand", { rotation: 0, svgOrigin: "${CX} ${CY}" }, { rotation: -540, duration: ${r(TE - TH)}, ease: "power2.inOut" }, ${TH});
      tl.fromTo("#t-ch", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out" }, ${r(TN - 0.4)});
      tl.fromTo("#t-name", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${TN});
      tl.fromTo("#t-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(TN + 0.5)});
${SUBS.map((_, k) => `      tl.fromTo("#t-v${k}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, ${TV[k]});`).join("\n")}\n`;

const audio = [{ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("whoosh-short", TH, 0.12, D), sfx("click-soft", TE, 0.2, D), sfx("impact-bass-1", TN + 0.05, 0.22, D), ...TV.map((t) => sfx("key-press", t, 0.18, D))];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = join(ROOT, "film", "TITLE");
  mkdirSync(join(dir, "compositions"), { recursive: true });
  writeFileSync(join(dir, "compositions/ttl.html"), scene({ id: "ttl", css, html, js }));
  writeFileSync(join(dir, "index.html"), index({ title: "EP48 title", dur: D, bg: "#000", hosts: [{ id: "ttl" }], audio }));
  writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
  writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep48-title", name: "EP48 title", createdAt: "2026-12-19T06:00:00.000Z" }, null, 2) + "\n");
  rmSync(join(dir, "assets"), { recursive: true, force: true });
  symlinkSync("../../shared", join(dir, "assets"));
  console.log("TITLE:", D, "s");
}
