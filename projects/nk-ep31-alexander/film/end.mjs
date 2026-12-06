// EP31 end card: the film's last thought on the map of the title. "Thirteen years, more than twenty thousand kilometres": the whole
// route is drawn once more, from Pella to the Beas and back to Babylon. "That empire ended with him": the line fades to a trace.
// Then the subscribe button, pressed on the word. One spoken line written for this film (no fixed series line). Sentence times come
// from narration/end.json ({ dur, s: [[text, a, b], …] }), measured from the pauses in END.mp3 (text: narration/text/END.txt).
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K, REG_CSS, merc, stage, VIEWS } from "./reg.mjs";
import { slice, byYear, floor100, WP, RIVERS } from "./route.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const YT = "#e8201f";
const E = JSON.parse(readFileSync(join(ROOT, "narration/end.json"), "utf8"));
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const tSub = r(S[2].t1 - 1.0), tBtn = r(S[2].t0 + 0.9); // the press lands on "subscribe"
const X0 = 160, V = VIEWS.all, o1 = stage("ea", merc(V[0], V[1], V[2], 1920, 872, "ea", 10), 0, 104);
for (const n of Object.keys(RIVERS)) o1.svg += `<path d="${o1.M.path(RIVERS[n])}" fill="none" stroke="${K.turq}" stroke-width="2" opacity="0.4"/>`;
const P = slice("pella2", "babylon1"), GO = Math.max(1.2, r(S[0].t1 - S[0].t0 - 0.2));
o1.draw("rt", P, S[0].t0, GO, K.gold, 5); o1.fly("mk", P, S[0].t0, GO, 60, r(S[1].t0 + 0.3));
o1.dot("a", WP.pella.ll, 0.5, K.sand, 8); o1.lab("al", WP.pella.ll, "பெல்லா", 0.6, -30, 18, "font-size:28px");
o1.dot("c", WP.hyphasis.ll, S[0].t0 + GO * 0.72, K.sand, 8); o1.lab("cl", WP.hyphasis.ll, "பியாஸ் நதி", S[0].t0 + GO * 0.72, -60, -50, "font-size:28px");
o1.dot("b", WP.babylon.ll, S[0].t0 + GO * 0.98, K.sand, 8); o1.lab("bl", WP.babylon.ll, "பாபிலோன்", S[0].t0 + GO * 0.98, 14, 10, "font-size:28px");
const KM = floor100(byYear(13)).toLocaleString("en-IN");

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
${REG_CSS}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #33231a 0%, #1d130d 50%, ${K.deep} 86%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: linear-gradient(180deg, rgba(10,6,5,0.82) 0%, rgba(10,6,5,0.25) 26%, rgba(10,6,5,0.12) 100%); }
    #e-sh2 { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: linear-gradient(180deg, rgba(10,6,5,0) 50%, rgba(10,6,5,0.9) 72%, rgba(10,6,5,0.94) 100%); opacity: 0; }
    #e-hd0 { position: absolute; left: 960px; top: 846px; width: 800px; text-align: right; font: 500 25px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .e-big { position: absolute; left: 0; width: 1920px; font: 700 50px/1.6 "NK Serif Tamil", serif; color: ${K.gold}; white-space: nowrap; text-align: center; opacity: 0; text-shadow: 0 2px 16px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.9); }
    #e-b0 { top: 128px; color: ${K.sand}; } #e-b1 { top: 204px; }
    #e-l3 { position: absolute; left: ${X0}px; top: 728px; width: 1480px; font: 600 34px/1.6 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-sub { position: absolute; left: ${X0}px; top: 804px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #30333b; opacity: 0; }
    .e-stx { font: 600 40px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 50px; height: 36px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 14px solid ${YT}; border-top: 8px solid transparent; border-bottom: 8px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: ${X0 + 410}px; top: 800px; width: 700px; font: 700 44px/1.5 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: ${X0 + 412}px; top: 862px; width: 700px; font: 500 27px/1.4 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.6)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
      ${o1.out()}
      <div id="e-sh"></div>
      <div id="e-sh2"></div>
      <div id="e-hd0">வரைபடம்: எங்கள் வரைவு · குறைந்தது ${KM} கி.மீ · கி.மு. 336–323</div>
      <div id="e-b0" class="e-big">${esc(S[0].text.replace(/\.$/, ""))}</div>
      <div id="e-b1" class="e-big">${esc(S[1].text.replace(/\.$/, ""))}</div>
      <div id="e-l3">${esc(S[2].text)}</div>
      <div id="e-sub">
        <div id="e-sub-red" class="e-face"><span class="e-play"><i></i></span><span class="e-stx">SUBSCRIBE</span></div>
        <div id="e-sub-grey" class="e-face"><span class="e-stx">SUBSCRIBED</span></div>
      </div>
      <div id="e-ch">நிலவன் கதைகள்</div>
      <div id="e-hd">@NilavanKadhaigal</div>
      <svg id="e-cur" viewBox="0 0 24 24"><path d="M4 2v17l4.6-4.3 3 6.8 2.7-1.2-3-6.7 6.3-.4z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>
    </div>
    <div id="e-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="4" data-layout-ignore></div>`;

const f = (sel, t, from = "", to = "", d = 0.4, ease = "power2.out") => `      tl.fromTo("${sel}", { opacity: 0${from ? ", " + from : ""} }, { opacity: 1${to ? ", " + to : ""}, duration: ${d}, ease: "${ease}" }, ${r(t)});\n`;
let js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});\n` + f("#e-sh2", S[2].t0 - 0.35, "", "", 0.5) + f("#e-hd0", tBtn + 0.6) + o1.js + `      tl.to("#ea-rt", { opacity: 0.28, duration: 1.2, ease: "power1.inOut" }, ${r(S[1].t0 + 0.2)});\n` +
  f("#e-b0", S[0].t0 + 0.1, "y: 12", "y: 0", 0.35) + f("#e-b1", S[1].t0 + 0.1, "y: 12", "y: 0", 0.35) +
  f("#e-l3", S[2].t0 - 0.05, "y: 10", "y: 0", 0.3) + f("#e-sub", tBtn, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + f("#e-ch", tBtn + 0.25, "x: -12", "x: 0") + f("#e-hd", tBtn + 0.45) +
  `      tl.fromTo("#e-cur", { x: ${X0 + 760}, y: 960, opacity: 0 }, { x: ${X0 + 290}, y: 852, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${r(tSub - 0.8)});
      tl.to("#e-cur", { scale: 0.8, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.06)});
      tl.to("#e-cur", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(tSub + 0.04)});
      tl.to("#e-sub", { scale: 0.92, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.04)});
      tl.to("#e-sub", { scale: 1, duration: 0.3, ease: "back.out(2.4)" }, ${r(tSub + 0.05)});
      tl.to("#e-sub-red", { opacity: 0, duration: 0.14 }, ${tSub});
      tl.to("#e-sub-grey", { opacity: 1, duration: 0.14 }, ${tSub});
      tl.to("#e-cur", { x: ${X0 + 420}, y: 990, opacity: 0, duration: 0.7, ease: "power2.in" }, ${r(tSub + 0.9)});\n`;

const dir = join(ROOT, "film", "END");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/end.html"), scene({ id: "end", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP31 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("impact-bass-2", S[1].t0 + 0.1, 0.18, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep31-end", name: "EP31 end card", createdAt: "2026-12-06T07:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
