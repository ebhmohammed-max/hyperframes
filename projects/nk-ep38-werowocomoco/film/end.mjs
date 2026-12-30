// EP38 end card (own line for this film): on "one and a half feet deep" the depth, on "four hundred years" the four layers of the
// profile are laid one under the other, on "a field of which not five parts in a hundred are dug" a field of a hundred squares with four
// of them opened; then the request to subscribe.
// Timings from narration/end.json ({ dur, s: [[text, a, b], …] }), measured from the pauses in END.mp3 (text: narration/text/END.txt).
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K as K0 } from "./title.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const K = { sand: K0.ink, dim: K0.dim, gold: K0.ochre, red: K0.red, deep: K0.deep };
const YT = "#e8201f";
const E = JSON.parse(readFileSync(join(ROOT, "narration/end.json"), "utf8"));
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const ASK = S[3]; // the sentence that asks for the subscription
const tSub = r(ASK.t1 - 1.0), tBtn = r(ASK.t0 + 0.9); // the press lands on "subscribe"
const X0 = 160;
const COL = ["#4b3625", "#6d5338", "#a9803d", "#8d532c"], YRS = ["2003", "1607", "1400", "1200"]; // the four layers of the profile (film/gen.mjs)
const STEP = Math.min(0.22, (S[1].t1 - S[1].t0) / 4);
const DUG = new Set([23, 24, 47, 68]); // four squares of a hundred: "not even five in a hundred"

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #3b2a1b 0%, #24180e 50%, ${K.deep} 88%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-num { position: absolute; left: 160px; top: 318px; width: 400px; text-align: center; font: 600 104px/1.1 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    .e-ln { position: absolute; left: 640px; width: 320px; height: 70px; transform-origin: 50% 0%; display: flex; align-items: center; box-sizing: border-box; padding-left: 20px; border-bottom: 2px solid rgba(18,11,6,0.55); font: 600 28px/1 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: rgba(246,239,220,0.9); white-space: nowrap; }
    #e-q { position: absolute; left: 1250px; top: 236px; width: 300px; height: 300px; opacity: 0; }
    .e-sq { position: absolute; width: 26px; height: 26px; background: rgba(140,154,85,0.3); }
    .e-sq.e-dug { background: ${K.gold}; }
    .e-big { position: absolute; top: 566px; font: 700 31px/1.6 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; text-align: center; opacity: 0; text-shadow: 0 2px 16px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.9); }
    #e-b0 { left: 160px; width: 400px; } #e-b1 { left: 600px; width: 400px; } #e-b2 { left: 1120px; width: 560px; color: ${K.gold}; white-space: normal; text-wrap: balance; line-height: 1.45; } /* a long sentence: two lines under the grid */
    #e-l3 { position: absolute; left: ${X0}px; top: 752px; width: 1480px; font: 600 32px/1.6 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-sub { position: absolute; left: ${X0}px; top: 812px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #3a322b; opacity: 0; }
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
      <div id="e-num">1½ அடி</div>
      ${COL.map((c, k) => `<div id="e-n${k}" class="e-ln" style="top: ${250 + k * 70}px; background: ${c}">${YRS[k]}</div>`).join("")}
      <div id="e-q">${Array.from({ length: 100 }, (_, k) => `<div class="e-sq${DUG.has(k) ? " e-dug" : ""}" style="left: ${(k % 10) * 30}px; top: ${Math.floor(k / 10) * 30}px"></div>`).join("")}</div>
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
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});\n` + f("#e-num", S[0].t0 + 0.05, "scale: 1.15", "scale: 1", 0.4, "power3.out") + f("#e-q", S[2].t0 + 0.05, "y: 14", "y: 0", 0.45) +
  COL.map((c, k) => `      tl.fromTo("#e-n${k}", { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.3, ease: "power2.out" }, ${r(S[1].t0 + k * STEP)});\n`).join("") +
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
writeFileSync(join(dir, "index.html"), index({ title: "EP38 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("click-soft", S[1].t0, 0.2, D), sfx("impact-bass-2", S[2].t0 + 0.4, 0.18, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep38-end", name: "EP38 end card", createdAt: "2026-12-10T08:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
