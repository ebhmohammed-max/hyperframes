// AW EP01 end card (11 s, no voice): the closing fact line already spoken over N09; here the
// channel signs off — eye motif, channel name, handle, next-work line. Bars like the film.
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS, grain, rng } from "./lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 11, BAR = 104;
const G = grain("e-grain", D, rng(77), { opacity: 0.14, fps: 24 });

const css = `    ${FONTS.serif}
    ${FONTS.sans}
    ${FONTS.oswald}
${G.css}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #16233c 0%, #0d1524 55%, #070b12 90%); }
    #e-eye { position: absolute; left: 916px; top: 250px; width: 88px; height: 88px; opacity: 0; }
    #e-name { position: absolute; left: 160px; top: 388px; width: 1600px; text-align: center; font: 700 76px/1.4 ${FONTS.stackSerif}; color: #f3ead6; white-space: nowrap; opacity: 0; }
    #e-rule { position: absolute; left: 760px; top: 520px; width: 400px; height: 3px; background: #d9a441; transform-origin: 50% 50%; }
    #e-at { position: absolute; left: 160px; top: 548px; width: 1600px; text-align: center; font: 500 34px/1.5 ${FONTS.stackNum}; letter-spacing: 0.04em; color: #d9a441; white-space: nowrap; opacity: 0; }
    #e-line { position: absolute; left: 260px; top: 664px; width: 1400px; text-align: center; font: 500 36px/1.6 ${FONTS.stack}; color: rgba(243,234,214,0.78); opacity: 0; }
    .e-bar { position: absolute; left: 0; width: 1920px; height: ${BAR}px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-fade { position: absolute; inset: 0; z-index: 95; background: #000; opacity: 0; }`;

const eyeSvg = `<svg viewBox="0 0 128 128" width="88" height="88">
      <circle cx="64" cy="64" r="58" fill="none" stroke="#d9a441" stroke-width="5"/>
      <path d="M20 64 Q64 26 108 64 Q64 102 20 64 Z" fill="none" stroke="#d9a441" stroke-width="6"/>
      <circle cx="64" cy="64" r="17" fill="none" stroke="#d9a441" stroke-width="6"/>
      <circle cx="64" cy="64" r="7" fill="#d9a441"/>
    </svg>`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-eye" data-layout-ignore>${eyeSvg}</div>
    <div id="e-name">අනාවරණය</div>
    <div id="e-rule" data-layout-ignore></div>
    <div id="e-at">@anawarana_doc</div>
    <div id="e-line">ගල් ඇවිද්දේ මිනිසුන් — ඒ ගමනේ ඉතුරු පිටු තාම හිස්.</div>
${G.html}    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-fade" data-layout-ignore></div>`;

const js = `      tl.fromTo("#e-eye", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, 0.4);
      tl.fromTo("#e-name", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 1.0);
      tl.fromTo("#e-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, 1.6);
      tl.fromTo("#e-at", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, 2.0);
      tl.fromTo("#e-line", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 3.2);
      tl.to("#e-fade", { opacity: 1, duration: 1.0, ease: "power2.in" }, ${r(D - 1.1)});
`;

const audio = [
  { id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: 0.3, mstart: 0 },
  sfx("whoosh-cinematic", 0.2, 0.2, D),
];

const dir = join(ROOT, "film", "END");
mkdirSync(join(dir, "compositions"), { recursive: true });
const comp = scene({ id: "end", css, html, js });
writeFileSync(join(dir, "index.html"), index({ title: "AW EP01 END", dur: D, bg: "#000", hosts: [{ id: "end" }], audio }));
writeFileSync(join(dir, "compositions/end.html"), comp);
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "aw-ep01-end", name: "AW EP01 END", createdAt: "2026-12-08T11:00:00.000Z" }, null, 2) + "\n");
const link = join(dir, "assets");
rmSync(link, { recursive: true, force: true });
symlinkSync("../../shared", link);
console.log(`END: ${D}s`);
