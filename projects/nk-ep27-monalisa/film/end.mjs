// EP27 end card: the last sheet of the file. One spoken line written for this film (no fixed series line), the "closed" stamp,
// and a subscribe button the cursor presses on the word. Sentence times come from narration/end.json ({ dur, s: [[text, a, b], …] }).
//   node film/end.mjs → film/END/
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const K = { ink: "#2b2319", red: "#a6281d", faint: "#7d7159", yt: "#e8201f" };
const E = JSON.parse(readFileSync(join(ROOT, "narration/end.json"), "utf8"));
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const tSub = r(S[S.length - 1].t1 - 0.9); // the press lands on "subscribe"

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.elite}
    ${FONTS.oswald}
    #e-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 46%, #2c251b 0%, #0f0c08 78%); }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-sheet { position: absolute; left: 300px; top: 170px; width: 1320px; height: 740px; background: linear-gradient(177deg, #efe7d2 0%, #e3d9be 100%); box-shadow: 0 22px 70px rgba(0,0,0,0.75); border-radius: 3px; opacity: 0; }
    #e-file { position: absolute; left: 70px; top: 40px; width: 800px; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: ${K.faint}; white-space: nowrap; }
    #e-num { position: absolute; right: 70px; top: 40px; width: 380px; text-align: right; font: 400 30px/1.5 "NK Special Elite", "NK Sans Tamil", sans-serif; color: ${K.faint}; white-space: nowrap; }
    #e-rule { position: absolute; left: 70px; top: 100px; width: 1180px; height: 2px; background: ${K.ink}; opacity: 0.5; }
    .e-ln { position: absolute; left: 70px; width: 1180px; font: 600 52px/1.5 "NK Sans Tamil", sans-serif; color: ${K.ink}; text-wrap: balance; opacity: 0; }
    #e-st { position: absolute; left: 820px; top: 124px; width: 420px; height: 96px; border: 6px solid ${K.red}; border-radius: 6px; color: ${K.red}; font: 700 50px/96px "NK Sans Tamil", sans-serif; text-align: center; white-space: nowrap; opacity: 0; }
    #e-sub { position: absolute; left: 70px; top: 560px; width: 400px; height: 104px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 400px; height: 104px; border-radius: 52px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${K.yt}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #30333b; opacity: 0; }
    .e-stx { font: 600 44px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 54px; height: 38px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 15px solid ${K.yt}; border-top: 9px solid transparent; border-bottom: 9px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: 510px; top: 566px; width: 700px; font: 700 46px/1.5 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: 512px; top: 632px; width: 700px; font: 500 28px/1.4 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${K.faint}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.6)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
      <div id="e-sheet">
        <div id="e-file">கோப்பு எண் 27 · மோனா லிசா திருட்டு</div>
        <div id="e-num">கடைசி பக்கம்</div>
        <div id="e-rule"></div>
${S.map((s, i) => `        <div id="e-l${i}" class="e-ln" style="top:${i ? 330 : 150}px;${i ? "" : "width:720px;"}">${esc(s.text)}</div>`).join("\n")}
        <div id="e-st">கோப்பு மூடப்பட்டது</div>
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

const tBtn = r(S[S.length - 1].t0 + 0.2);
let js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});
      tl.fromTo("#e-sheet", { opacity: 0, y: 46, rotation: 1.6 }, { opacity: 1, y: 0, rotation: 0.5, duration: 0.5, ease: "power3.out" }, 0.3);
      tl.to("#e-sheet", { scale: 1.02, duration: ${r(D - 1)}, ease: "none" }, 0.8);\n`;
S.forEach((s, i) => { js += `      tl.fromTo("#e-l${i}", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, ${r(s.t0 - 0.05)});\n`; });
js += `      tl.fromTo("#e-st", { opacity: 0, scale: 1.9, rotation: -14 }, { opacity: 0.92, scale: 1, rotation: -5, duration: 0.16, ease: "power4.in" }, ${r(S[0].t1 - 0.4)});
      tl.fromTo("#e-sub", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.8)" }, ${tBtn});
      tl.fromTo("#e-ch", { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, ${r(tBtn + 0.25)});
      tl.fromTo("#e-hd", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" }, ${r(tBtn + 0.45)});
      tl.fromTo("#e-cur", { x: 760, y: 760, opacity: 0 }, { x: 300, y: 610, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${r(tSub - 0.8)});
      tl.to("#e-cur", { scale: 0.8, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.06)});
      tl.to("#e-cur", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(tSub + 0.04)});
      tl.to("#e-sub", { scale: 0.92, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.04)});
      tl.to("#e-sub", { scale: 1, duration: 0.3, ease: "back.out(2.4)" }, ${r(tSub + 0.05)});
      tl.to("#e-sub-red", { opacity: 0, duration: 0.14 }, ${tSub});
      tl.to("#e-sub-grey", { opacity: 1, duration: 0.14 }, ${tSub});
      tl.to("#e-cur", { x: 420, y: 800, opacity: 0, duration: 0.7, ease: "power2.in" }, ${r(tSub + 0.9)});\n`;

const dir = join(ROOT, "film", "END");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/end.html"), scene({ id: "end", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP27 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("impact-bass-2", S[0].t1 - 0.25, 0.22, D), sfx("click-soft", tSub, 0.4, D)] }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep27-end", name: "EP27 end card", createdAt: "2026-11-20T09:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s");
