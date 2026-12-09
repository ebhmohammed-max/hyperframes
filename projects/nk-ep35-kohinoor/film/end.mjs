// EP34 end card (own line for this film): on "eight articles" the sheet of the agreement, every row ticked as read; on "one line" a small
// map of the strait on which the line of Article 1 draws itself; on "a question still without an answer" Article 6 is marked on the
// sheet with a question mark; then the request to subscribe.
// Timings from narration/end.json ({ dur, s: [[text, a, b], …] }), measured from the pauses in END.mp3 (text: narration/text/END.txt).
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K, REG_CSS, SHEET_CSS, sheetHtml, sheetJs, chart, stage, POS, ISLE, gc } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const YT = "#e8201f";
const E = JSON.parse(readFileSync(join(ROOT, "narration/end.json"), "utf8"));
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const ASK = S[3]; // the sentence that asks for the subscription
const tSub = r(ASK.t1 - 1.0), tBtn = r(ASK.t0 + 0.9); // the press lands on "subscribe"
const X0 = 160;
const SH = sheetHtml("es", { x: 160, y: 124, w: 560, rh: 44, lit: [6], read: 9 });
const M = stage("em", chart(79.6, 400, 8.98, 720, 478, "em", 0.5), 1040, 124);
M.draw("ln", POS.slice(1).flatMap((b, i) => gc(POS[i], b, 30).slice(i ? 1 : 0)), S[1].t0, 1.2, K.gold, 5);
POS.forEach((p, i) => M.dot("p" + i, p, r(S[1].t0 + i * 0.2), K.gold, 6));
M.dot("is", ISLE, S[1].t0 + 1.2, "#f0dfae", 5); M.ring("ir", ISLE, S[1].t0 + 1.3, 15, K.red);
const o1 = {
  html: SH.html + M.out() + `<div id="ea-q" class="rg-a" style="left:734px;top:${124 + 68 + 6 * 44 - 22}px;width:80px;text-align:center;font:700 76px/1.2 'NK Oswald',sans-serif;color:${K.red};opacity:0">?</div>`,
  js: sheetJs(SH, [6], S[0].t0 - 0.3, S[2].t0 + 0.2) + M.js + `      tl.fromTo("#ea-q", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, ${r(S[2].t0 + 0.5)});\n`,
};

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
${REG_CSS}
${SHEET_CSS}
    .ea-y { font: 600 30px/1.3 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; }
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #143540 0%, #0c222b 50%, ${K.deep} 86%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: linear-gradient(180deg, rgba(6,19,26,0.82) 0%, rgba(6,19,26,0.25) 26%, rgba(6,19,26,0.12) 100%); }
    #e-sh2 { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: linear-gradient(180deg, rgba(6,19,26,0) 50%, rgba(6,19,26,0.9) 72%, rgba(6,19,26,0.94) 100%); opacity: 0; }
    #e-hd0 { position: absolute; left: 560px; top: 916px; width: 1200px; text-align: right; font: 500 25px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .e-big { position: absolute; top: 604px; font: 700 44px/1.6 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; text-align: center; opacity: 0; text-shadow: 0 2px 16px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.9); }
    #e-b0 { left: 160px; width: 560px; } #e-b1 { left: 1040px; width: 720px; } #e-b2 { left: 560px; width: 800px; top: 674px; color: ${K.gold}; }
    #e-l3 { position: absolute; left: ${X0}px; top: 752px; width: 1480px; font: 600 32px/1.6 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-sub { position: absolute; left: ${X0}px; top: 812px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #30333b; opacity: 0; }
    .e-stx { font: 600 40px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 50px; height: 36px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 14px solid ${YT}; border-top: 8px solid transparent; border-bottom: 8px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: ${X0 + 410}px; top: 808px; width: 700px; font: 700 44px/1.5 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: ${X0 + 412}px; top: 870px; width: 700px; font: 500 27px/1.4 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.6)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
      ${o1.html}
      <div id="e-hd0">தாளும் வரைபடமும்: எங்கள் வரைவு · 1974 ஒப்பந்தம்</div>
      <div id="e-b0" class="e-big">${esc(S[0].text.replace(/\.$/, ""))}</div>
      <div id="e-b1" class="e-big">${esc(S[1].text.replace(/\.$/, ""))}</div>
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
let js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});\n` + f("#e-hd0", tBtn + 0.6) + o1.js +
  f("#e-b0", S[0].t0 + 0.1, "y: 12", "y: 0", 0.35) + f("#e-b1", S[1].t0 + 0.1, "y: 12", "y: 0", 0.35) + f("#e-b2", S[2].t0 + 0.1, "y: 12", "y: 0", 0.35) +
  f("#e-l3", ASK.t0 - 0.05, "y: 10", "y: 0", 0.3) + f("#e-sub", tBtn, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + f("#e-ch", tBtn + 0.25, "x: -12", "x: 0") + f("#e-hd", tBtn + 0.45) +
  `      tl.fromTo("#e-cur", { x: ${X0 + 760}, y: 960, opacity: 0 }, { x: ${X0 + 290}, y: 860, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${r(tSub - 0.8)});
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
writeFileSync(join(dir, "index.html"), index({ title: "EP34 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("whoosh-short", S[1].t0, 0.1, D), sfx("impact-bass-2", S[2].t0 + 0.4, 0.18, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep34-end", name: "EP34 end card", createdAt: "2026-12-07T11:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
