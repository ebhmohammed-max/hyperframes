// EP39 end card (own line for this film): a hundred rupees as one bar. On "thirteen rupees paper" the first thirteen parts light up
// (notes and coins), on "eighty-seven rupees account" the other eighty-seven (deposits), on "three promises" three small accounts are
// drawn under it; then the request to subscribe.
// Timings from narration/end.json ({ dur, s: [[text, a, b], …] }), measured from the pauses in END.mp3 (text: narration/text/END.txt).
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K } from "./fx.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const YT = "#e8201f";
const E = JSON.parse(readFileSync(join(ROOT, "narration/end.json"), "utf8"));
if (E.s.length !== 4) throw new Error("END: four sentences expected, got " + E.s.length);
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const ASK = S[3]; // the sentence that asks for the subscription
const tSub = r(ASK.t1 - 1.0), tBtn = r(ASK.t0 + 0.9); // the press lands on "subscribe"
const X0 = 220, BW = 1480, BY = 236, BH = 96, WA = Math.round(BW * 0.13), GAP = 8; // the bar of a hundred: 13 parts and 87 parts

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #17372b 0%, #0c1f18 50%, ${K.deep} 88%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-fr { position: absolute; left: ${X0 - 6}px; top: ${BY - 6}px; width: ${BW + 12}px; height: ${BH + 12}px; box-sizing: border-box; border: 2px solid rgba(241,236,221,0.35); opacity: 0; }
    .e-pc { position: absolute; top: ${BY}px; height: ${BH}px; transform-origin: 0% 50%; display: flex; align-items: center; justify-content: center; font: 600 62px/1 "NK Oswald", sans-serif; color: ${K.deep}; }
    #e-pa { left: ${X0}px; width: ${WA - GAP / 2}px; background: ${K.mint}; } #e-pb { left: ${X0 + WA + GAP / 2}px; width: ${BW - WA - GAP / 2}px; background: ${K.blue}; }
    .e-big { position: absolute; top: ${BY + BH + 22}px; font: 700 36px/1.6 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; text-shadow: 0 2px 16px rgba(0,0,0,0.95); }
    #e-b0 { left: ${X0}px; width: 520px; text-align: left; color: ${K.mint}; } #e-b1 { left: ${X0 + WA + GAP / 2}px; width: ${BW - WA - GAP / 2}px; text-align: right; color: ${K.blue}; }
    .e-t { position: absolute; top: 478px; width: 150px; height: 80px; opacity: 0; }
    .e-t u { position: absolute; left: 0; top: 0; width: 150px; height: 4px; background: ${K.ink}; }
    .e-t s { position: absolute; left: 73px; top: 0; width: 4px; height: 80px; background: ${K.ink}; }
    #e-b2 { top: 578px; left: 0; width: 1920px; text-align: center; }
    #e-l3 { position: absolute; left: ${X0}px; top: 742px; width: 1480px; font: 600 32px/1.6 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    #e-sub { position: absolute; left: ${X0}px; top: 808px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #2b3a34; opacity: 0; }
    .e-stx { font: 600 40px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 50px; height: 36px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 14px solid ${YT}; border-top: 8px solid transparent; border-bottom: 8px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: ${X0 + 410}px; top: 804px; width: 700px; font: 700 44px/1.5 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: ${X0 + 412}px; top: 866px; width: 700px; font: 500 27px/1.4 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.6)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
      <div id="e-fr"></div>
      <div id="e-pa" class="e-pc">13</div><div id="e-pb" class="e-pc">87</div>
      <div id="e-b0" class="e-big">${esc(S[0].text.replace(/\.$/, ""))}</div>
      <div id="e-b1" class="e-big">${esc(S[1].text.replace(/\.$/, ""))}</div>
      ${[0, 1, 2].map((k) => `<div id="e-t${k}" class="e-t" style="left: ${675 + k * 210}px"><u></u><s></s></div>`).join("")}
      <div id="e-b2" class="e-big">${esc(S[2].text.replace(/\.$/, ""))}</div>
      <div id="e-l3">${esc(ASK.text)}</div>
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
const STEP = Math.min(0.22, (S[2].t1 - S[2].t0) / 3);
let js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});\n` + f("#e-fr", 0.5) +
  f("#e-pa", S[0].t0 + 0.05, "scaleX: 0", "scaleX: 1", 0.4, "power3.out") + f("#e-pb", S[1].t0 + 0.05, "scaleX: 0", "scaleX: 1", 0.6, "power3.out") +
  f("#e-b0", S[0].t0 + 0.1, "y: 12", "y: 0", 0.35) + f("#e-b1", S[1].t0 + 0.1, "y: 12", "y: 0", 0.35) +
  [0, 1, 2].map((k) => f(`#e-t${k}`, S[2].t0 + 0.05 + k * STEP, "y: -10", "y: 0", 0.3)).join("") + f("#e-b2", S[2].t0 + 0.1, "y: 12", "y: 0", 0.35) +
  f("#e-l3", ASK.t0 - 0.05, "y: 10", "y: 0", 0.3) + f("#e-sub", tBtn, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + f("#e-ch", tBtn + 0.25, "x: -12", "x: 0") + f("#e-hd", tBtn + 0.45) +
  `      tl.fromTo("#e-cur", { x: ${X0 + 760}, y: 960, opacity: 0 }, { x: ${X0 + 290}, y: 856, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${r(tSub - 0.8)});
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
writeFileSync(join(dir, "index.html"), index({ title: "EP39 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("click-soft", S[1].t0, 0.2, D), sfx("impact-bass-2", S[2].t0 + 0.4, 0.18, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep39-end", name: "EP39 end card", createdAt: "2026-12-14T08:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
