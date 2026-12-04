// EP29 end card: the hearing in three rows. "Three claims" brings the three name chips, "six weeks" fills six blocks, "one outcome"
// dims two chips and keeps one; then the subscribe button, pressed on the word. One spoken line written for this film (no fixed
// series line). Sentence times come from narration/end.json ({ dur, s: [[text, a, b], …] }), measured from the pauses in END.mp3.
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K } from "./reg.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const YT = "#e8201f";
const E = JSON.parse(readFileSync(join(ROOT, "narration/end.json"), "utf8"));
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const tSub = r(S[3].t1 - 1.0), tBtn = r(S[3].t0 + 0.9); // the press lands on "subscribe"
const P = [["பிரிட்டன்", K.brit], ["பாகிஸ்தான்", K.pak], ["இந்தியா", K.ind]];
const X0 = 220, X1 = 830, Y = [200, 366, 532];

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #11485b 0%, #0a2a38 50%, #04121a 86%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-hd0 { position: absolute; left: ${X0}px; top: 128px; width: 900px; font: 500 28px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    .e-big { position: absolute; left: ${X0}px; width: 560px; font: 700 68px/1.6 "NK Serif Tamil", serif; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    .e-ln { position: absolute; left: ${X0}px; width: 1480px; height: 1px; background: rgba(230,192,103,0.35); }
    .e-chip { position: absolute; top: ${Y[0] + 4}px; width: 280px; height: 104px; box-sizing: border-box; border: 2px solid; border-top-width: 12px; background: rgba(4,18,26,0.6); text-align: center; font: 700 38px/84px "NK Serif Tamil", serif; white-space: nowrap; opacity: 0; }
    .e-wk { position: absolute; top: ${Y[1] + 14}px; width: 120px; height: 84px; box-sizing: border-box; border: 2px solid rgba(230,192,103,0.7); opacity: 0; }
    .e-wf { position: absolute; left: 0; top: 0; width: 116px; height: 80px; background: ${K.gold}; opacity: 0; }
    #e-wl { position: absolute; left: ${X1 + 784}px; top: ${Y[1] + 36}px; width: 300px; font: 500 26px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; opacity: 0; }
    #e-out { position: absolute; left: ${X1}px; top: ${Y[2] + 12}px; width: 900px; font: 600 50px/1.5 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-out b { color: ${K.ind}; font-weight: 700; }
    #e-l3 { position: absolute; left: ${X0}px; top: 720px; width: 1480px; font: 600 34px/1.6 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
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
      <div id="e-hd0">அந்தமான் யாருக்கு? · 1947</div>
${S.slice(0, 3).map((s, i) => `      <div id="e-b${i}" class="e-big" style="top:${Y[i]}px">${esc(s.text.replace(/\.$/, ""))}</div>\n      <div class="e-ln" style="top:${Y[i] + 140}px"></div>`).join("\n")}
${P.map(([s, c], i) => `      <div id="e-c${i}" class="e-chip" style="left:${X1 + i * 300}px;border-color:${c};color:${c}">${s}</div>`).join("\n")}
${Array.from({ length: 6 }, (_, i) => `      <div id="e-w${i}" class="e-wk" style="left:${X1 + i * 128}px"><div id="e-f${i}" class="e-wf"></div></div>`).join("\n")}
      <div id="e-wl">9 ஜூன் → 18 ஜூலை</div>
      <div id="e-out">தீவுகள் <b>இந்தியாவின்</b> பகுதி</div>
      <div id="e-l3">${esc(S[3].text)}</div>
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
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});\n` + f("#e-hd0", 0.4) +
  f("#e-b0", S[0].t0 - 0.05, "x: -16", "x: 0", 0.3) + P.map((_, i) => f(`#e-c${i}`, S[0].t0 + 0.15 + i * 0.2, "y: -24", "y: 0", 0.3, "back.out(1.8)")).join("") +
  f("#e-b1", S[1].t0 - 0.05, "x: -16", "x: 0", 0.3) + `      tl.fromTo(".e-wk", { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.05 }, ${r(S[1].t0)});\n      tl.fromTo(".e-wf", { opacity: 0 }, { opacity: 0.85, duration: 0.15, stagger: 0.09 }, ${r(S[1].t0 + 0.15)});\n` + f("#e-wl", S[1].t1) +
  f("#e-b2", S[2].t0 - 0.05, "x: -16", "x: 0", 0.3) + f("#e-out", S[2].t0 + 0.25, "y: 10", "y: 0") +
  `      tl.to(["#e-c0", "#e-c1"], { opacity: 0.28, duration: 0.4, ease: "power2.inOut" }, ${r(S[2].t0 + 0.2)});
      tl.to("#e-c2", { boxShadow: "0 0 34px 4px rgba(242,164,68,0.55)", scale: 1.06, duration: 0.4, ease: "power2.out" }, ${r(S[2].t0 + 0.2)});\n` +
  f("#e-l3", S[3].t0 - 0.05, "y: 10", "y: 0", 0.3) + f("#e-sub", tBtn, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + f("#e-ch", tBtn + 0.25, "x: -12", "x: 0") + f("#e-hd", tBtn + 0.45) +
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
writeFileSync(join(dir, "index.html"), index({ title: "EP29 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("click-soft", S[0].t0 + 0.2, 0.3, D), sfx("impact-bass-2", S[2].t0 + 0.2, 0.2, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep29-end", name: "EP29 end card", createdAt: "2026-12-04T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
