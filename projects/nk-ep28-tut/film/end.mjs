// EP28 end card: the last entry of the register. The film closes on a question (which king began erasing the name?); this card answers it
// in a name-ring, counts what was shown (9 of 5,398) and ends on the subscribe button, pressed on the word. One spoken line written for
// this film (no fixed series line). Sentence times come from narration/end.json ({ dur, name, s: [[text, a, b], …] }).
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
const tName = r(L + E.name), tSub = r(S[2].t1 - 0.9); // the name is spoken; the press lands on "subscribe"

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 46%, #162a62 0%, #060b1c 80%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-sheet { position: absolute; left: 300px; top: 170px; width: 1320px; height: 740px; box-sizing: border-box; border: 3px solid ${K.gold}; background: linear-gradient(172deg, rgba(22,42,98,0.96) 0%, rgba(7,12,32,0.97) 100%); box-shadow: 0 22px 70px rgba(0,0,0,0.75); opacity: 0; }
    #e-in { position: absolute; left: 12px; top: 12px; width: 1290px; height: 710px; box-sizing: border-box; border: 1px solid rgba(226,185,85,0.55); }
    #e-file { position: absolute; left: 70px; top: 34px; width: 700px; font: 500 29px/1.5 "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; }
    #e-num { position: absolute; left: 760px; top: 34px; width: 484px; text-align: right; font: 500 29px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; }
    #e-rule { position: absolute; left: 70px; top: 92px; width: 1174px; height: 1px; background: ${K.gold}; opacity: 0.7; }
    #e-ans { position: absolute; left: 70px; top: 142px; width: 190px; height: 60px; background: ${K.gold}; color: #08102a; font: 700 34px/60px "NK Sans Tamil", sans-serif; text-align: center; white-space: nowrap; opacity: 0; }
    #e-ring { position: absolute; left: 300px; top: 116px; width: 640px; height: 112px; box-sizing: border-box; border: 4px solid ${K.gold}; border-radius: 56px; opacity: 0; }
    #e-knot { position: absolute; left: 954px; top: 116px; width: 7px; height: 112px; background: ${K.gold}; opacity: 0; }
    #e-q { position: absolute; left: 300px; top: 118px; width: 640px; text-align: center; font: 600 76px/106px "NK Oswald", sans-serif; color: ${K.dim}; opacity: 0; }
    #e-name { position: absolute; left: 300px; top: 118px; width: 640px; text-align: center; font: 700 62px/106px "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-who { position: absolute; left: 990px; top: 132px; width: 270px; font: 500 26px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; opacity: 0; }
    #e-l1 { position: absolute; left: 70px; top: 268px; width: 1174px; font: 600 46px/1.5 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    .e-pip { position: absolute; top: 352px; width: 36px; height: 36px; box-sizing: border-box; border: 2px solid rgba(226,185,85,0.7); background: ${K.gold}; opacity: 0; }
    #e-rest { position: absolute; left: 500px; top: 348px; width: 744px; font: 500 30px/44px "NK Sans Tamil", sans-serif; color: ${K.turq}; white-space: nowrap; opacity: 0; }
    #e-l2 { position: absolute; left: 70px; top: 436px; width: 1174px; height: 130px; font: 600 40px/1.6 "NK Sans Tamil", sans-serif; color: ${K.sand}; text-wrap: balance; opacity: 0; }
    #e-sub { position: absolute; left: 70px; top: 600px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #30333b; opacity: 0; }
    .e-stx { font: 600 40px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 50px; height: 36px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 14px solid ${YT}; border-top: 8px solid transparent; border-bottom: 8px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: 480px; top: 596px; width: 700px; font: 700 44px/1.5 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: 482px; top: 658px; width: 700px; font: 500 27px/1.4 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${K.gold}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.6)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
      <div id="e-sheet">
        <div id="e-in"></div>
        <div id="e-file">பொருள் பதிவேடு · கடைசி பதிவு</div>
        <div id="e-num">டுட்டன்காமன் கல்லறை · KV62</div>
        <div id="e-rule"></div>
        <div id="e-ans">பதில்</div>
        <div id="e-ring"></div><div id="e-knot"></div>
        <div id="e-q">?</div>
        <div id="e-name">ஹோரெம்ஹெப்</div>
        <div id="e-who">பேரை அழிக்க ஆரம்பிச்ச அரசர்</div>
        <div id="e-l1">${esc(S[1].text)}</div>
${Array.from({ length: 9 }, (_, i) => `        <div id="e-p${i}" class="e-pip" style="left:${70 + i * 46}px"></div>`).join("\n")}
        <div id="e-rest">பதிவேட்டில் இன்னும் 5,389 பொருள்</div>
        <div id="e-l2">${esc(S[2].text)}</div>
        <div id="e-sub">
          <div id="e-sub-red" class="e-face"><span class="e-play"><i></i></span><span class="e-stx">SUBSCRIBE</span></div>
          <div id="e-sub-grey" class="e-face"><span class="e-stx">SUBSCRIBED</span></div>
        </div>
        <div id="e-ch">நிலவன் கதைகள்</div>
        <div id="e-hd">@NilavanKadhaigal</div>
        <svg id="e-cur" viewBox="0 0 24 24"><path d="M4 2v17l4.6-4.3 3 6.8 2.7-1.2-3-6.7 6.3-.4z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>
      </div>
    </div>
    <div id="e-fade" class="clip" data-start="0" data-duration="${D}" data-track-index="4" data-layout-ignore></div>`;

const tBtn = r(S[2].t0 + 1.0), f = (sel, t, from = "", to = "", d = 0.4, ease = "power2.out") => `      tl.fromTo("${sel}", { opacity: 0${from ? ", " + from : ""} }, { opacity: 1${to ? ", " + to : ""}, duration: ${d}, ease: "${ease}" }, ${r(t)});\n`;
let js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});
      tl.fromTo("#e-sheet", { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, 0.3);
      tl.to("#e-sheet", { scale: 1.02, duration: ${r(D - 1)}, ease: "none" }, 0.8);\n` +
  f("#e-ring", 0.6, "scale: 0.94", "scale: 1") + f("#e-knot", 0.7) + f("#e-q", 0.7) + f("#e-ans", S[0].t0, "x: -14", "x: 0", 0.3) +
  `      tl.to("#e-q", { opacity: 0, duration: 0.15 }, ${r(tName - 0.1)});\n` + f("#e-name", tName, "scale: 1.15", "scale: 1", 0.35, "back.out(2)") + f("#e-who", tName + 0.4) +
  `      tl.to("#e-ring", { boxShadow: "0 0 30px 4px rgba(226,185,85,0.6)", duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, ${tName});\n` +
  f("#e-l1", S[1].t0 - 0.05, "y: 10", "y: 0", 0.3) + `      tl.fromTo(".e-pip", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, stagger: 0.09, ease: "back.out(2)" }, ${r(S[1].t0 + 2.0)});\n` + f("#e-rest", S[1].t1 - 0.2) +
  f("#e-l2", S[2].t0 - 0.05, "y: 10", "y: 0", 0.3) + f("#e-sub", tBtn, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + f("#e-ch", tBtn + 0.25, "x: -12", "x: 0") + f("#e-hd", tBtn + 0.45) +
  `      tl.fromTo("#e-cur", { x: 760, y: 780, opacity: 0 }, { x: 290, y: 648, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${r(tSub - 0.8)});
      tl.to("#e-cur", { scale: 0.8, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.06)});
      tl.to("#e-cur", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(tSub + 0.04)});
      tl.to("#e-sub", { scale: 0.92, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.04)});
      tl.to("#e-sub", { scale: 1, duration: 0.3, ease: "back.out(2.4)" }, ${r(tSub + 0.05)});
      tl.to("#e-sub-red", { opacity: 0, duration: 0.14 }, ${tSub});
      tl.to("#e-sub-grey", { opacity: 1, duration: 0.14 }, ${tSub});
      tl.to("#e-cur", { x: 420, y: 820, opacity: 0, duration: 0.7, ease: "power2.in" }, ${r(tSub + 0.9)});\n`;

const dir = join(ROOT, "film", "END");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/end.html"), scene({ id: "end", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP28 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("impact-bass-2", tName, 0.22, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep28-end", name: "EP28 end card", createdAt: "2026-11-20T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
