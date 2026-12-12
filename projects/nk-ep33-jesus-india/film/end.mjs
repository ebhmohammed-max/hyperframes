// EP33 end card (own line for this film): one long shelf. On the first sentence the six books stand at its right end; on the second
// the long empty stretch before them is marked (about AD 30 to 1894: nothing on the shelf); then the request to subscribe.
// Timings from narration/end.json ({ dur, s: [[text, a, b], …] }), measured from the pauses in END.mp3 (text: narration/text/END.txt).
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K, REG_CSS, SHELF_CSS, shelfHtml, shelfJs } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const YT = "#e8201f";
const E = JSON.parse(readFileSync(join(ROOT, "narration/end.json"), "utf8"));
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const tSub = r(S[2].t1 - 1.0), tBtn = r(S[2].t0 + 0.9); // the press lands on "subscribe"
const X0 = 160, BY = 640, EX = 160, EW = 850; // left edge of the text; top of the board; the empty stretch
const SH = shelfHtml("es", { x: EX + EW, y: BY, W: 750, n: 6, sc: 1 });
const o1 = {
  html: `<div id="ea-em" class="rg-bd" style="left:${EX}px;top:${BY}px;width:${EW}px;height:18px"></div>` + SH.html +
    `<div id="ea-br" class="rg-a" style="left:${EX + 6}px;top:${BY - 64}px;width:${EW - 30}px;height:20px;border:3px solid ${K.red};border-bottom:none;box-sizing:border-box;opacity:0"></div>` +
    `<div id="ea-y0" class="rg-a ea-y" style="left:${EX}px;top:${BY + 30}px;opacity:0">சுமார் கிபி 30</div><div id="ea-y1" class="rg-a ea-y" style="left:${EX + EW - 40}px;top:${BY + 30}px;color:${K.gold};opacity:0">1894</div>` +
    `<div id="ea-el" class="rg-a" style="left:${EX}px;top:${BY - 140}px;width:${EW - 18}px;text-align:center;font:700 44px/1.5 'NK Serif Tamil',serif;color:${K.red};white-space:nowrap;opacity:0">அலமாரி காலி</div>`,
  js: `      tl.fromTo("#ea-em", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.out" }, 0.2);\n` + shelfJs(SH, 6, 0, 0.2, Array.from({ length: 6 }, (_, i) => r(S[0].t0 + 0.05 + i * 0.13))) +
    `      tl.fromTo("#ea-y1", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r(S[0].t1)});\n      tl.fromTo("#ea-y0", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r(S[1].t0 + 0.2)});\n` +
    `      tl.fromTo("#ea-br", { opacity: 0, scaleX: 0, transformOrigin: "100% 50%" }, { opacity: 1, scaleX: 1, duration: 0.9, ease: "power2.out" }, ${r(S[1].t0 + 0.4)});\n      tl.fromTo("#ea-el", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, ${r(S[1].t1 - 0.75)});\n`,
};

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
${REG_CSS}
${SHELF_CSS}
    .ea-y { font: 600 30px/1.3 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; }
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #2b1f16 0%, #1c140e 50%, ${K.deep} 86%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-sh { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: linear-gradient(180deg, rgba(18,12,8,0.82) 0%, rgba(18,12,8,0.25) 26%, rgba(18,12,8,0.12) 100%); }
    #e-sh2 { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: linear-gradient(180deg, rgba(18,12,8,0) 50%, rgba(18,12,8,0.9) 72%, rgba(18,12,8,0.94) 100%); opacity: 0; }
    #e-hd0 { position: absolute; left: 560px; top: 916px; width: 1200px; text-align: right; font: 500 25px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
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
      ${o1.html}
      <div id="e-hd0">அலமாரி: எங்கள் வரைவு · ஆறு நூல்கள், அச்சான வரிசையில் · 1894–1983</div>
      <div id="e-b0" class="e-big">${esc(S[0].text.replace(/\.$/, ""))}</div>
      <div id="e-b1" class="e-big">அதுக்கு முன்னாடி 1,800 வருஷம்</div>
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
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});\n` + f("#e-hd0", tBtn + 0.6) + o1.js +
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
writeFileSync(join(dir, "index.html"), index({ title: "EP33 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("impact-bass-2", S[1].t0 + 0.1, 0.18, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep33-end", name: "EP33 end card", createdAt: "2026-12-07T11:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
