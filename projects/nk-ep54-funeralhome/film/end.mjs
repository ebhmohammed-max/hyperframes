// EP54 end card: the shaft. On the left the ground in section, both shafts lit, the marker back at the surface. On the right, on the
// rock, the three short sentences of the voice ("the name is outside the cup; the thing is inside the cup; only read together
// are they history"): the first in gold (written at the time), the second in natron white (found by the laboratory), the third
// in fired clay; then the request and the subscribe button. Timed on narration/end.json (tools/endjson.py).
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { L as LK, PAPER, shaft, fit, halves, HEAD, NUMF, PLEX } from "./look.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const YT = "#e8201f";
const DRAFT = process.argv.includes("--draft");
const TXT = readFileSync(join(ROOT, "narration/text/END.txt"), "utf8").trim();
const EJ = join(ROOT, "narration/end.json");
if (!existsSync(EJ) && !DRAFT) throw new Error("END: narration/end.json is missing (record END.mp3, run tools/endjson.py), or pass --draft for stills");
const E = existsSync(EJ) ? JSON.parse(readFileSync(EJ, "utf8")) : { dur: 8.6, s: TXT.split(/(?<=[.?!])\s+/).map((t, i) => [t, [0, 1.2, 2.3, 5.2][i], [0.9, 1.9, 4.7, 8.6][i]]) };
if (E.s.length !== 4) throw new Error("END: four sentences expected, got " + E.s.length);
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const ASK = S[3]; // the sentence that asks for the subscription
const tSub = r(ASK.t1 - 1.0), tBtn = r(ASK.t0 + 0.9); // the press lands on "subscribe"
const X0 = 810, SH = shaft("e-sh", { x: 110, y: 100, w: 560, h: 880, depth: 0, all: true, fs: 34 });

// the three sentences at one size; a sentence too long for one line of 990 px stands on two
const f0 = 52, LH = Math.round(f0 * 1.36), Y0 = 290, NL = S.slice(0, 3).map((x) => (fit(x.text, 700, 990, 999) >= f0 ? 1 : 2)), TOP = [Y0, Y0 + NL[0] * LH, Y0 + (NL[0] + NL[1]) * LH];
const yRule = Y0 + (NL[0] + NL[1] + NL[2]) * LH + 28, yAsk = yRule + 30, yBtn = Math.max(716, yAsk + 150);
const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${PLEX}
    #e-page { position: absolute; inset: 0; ${PAPER} }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-colbg { position: absolute; left: 0; top: 0; width: 700px; height: 1080px; background: ${LK.col}; }
    #e-svg { position: absolute; left: 0; top: 0; width: 700px; height: 1080px; opacity: 0; }${SH.css}
    #e-vr { display: none; }
    .e-big { position: absolute; left: ${X0}px; padding-left: 54px; font: 700 ${f0}px/1.36 ${HEAD}; color: ${LK.ink}; white-space: nowrap; opacity: 0; }
    .e-big::before { content: ""; position: absolute; left: 0; top: ${Math.round(LH / 2) - 3}px; width: 30px; height: 6px; background: ${LK.blue}; }
    #e-b0 { top: ${TOP[0]}px; color: ${LK.gold}; } #e-b0::before { background: ${LK.gold}; } #e-b1 { top: ${TOP[1]}px; color: ${LK.white}; } #e-b1::before { background: ${LK.white}; } #e-b2 { top: ${TOP[2]}px; color: ${LK.red}; }
    #e-b2::before { left: 0; top: ${Math.round(LH / 2) - 11}px; width: 22px; height: 22px; background: ${LK.red}; }
    #e-rule { position: absolute; left: ${X0}px; top: ${yRule}px; width: 520px; height: 3px; background: ${LK.blue}; transform-origin: 0% 50%; }
    #e-l3 { position: absolute; left: ${X0}px; top: ${yAsk}px; width: 960px; font: 400 33px/1.6 ${HEAD}; color: ${LK.ink2}; opacity: 0; }
    #e-sub { position: absolute; left: ${X0}px; top: ${yBtn}px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.3); }
    #e-sub-grey { background: #4a5560; opacity: 0; }
    .e-stx { font: 600 40px/1 "NK Plex Mono", monospace; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 50px; height: 36px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 14px solid ${YT}; border-top: 8px solid transparent; border-bottom: 8px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: ${X0 + 410}px; top: ${yBtn - 6}px; width: 500px; font: 700 44px/1.5 ${HEAD}; color: ${LK.ink}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: ${X0 + 412}px; top: ${yBtn + 60}px; width: 500px; font: 500 27px/1.4 "NK Plex Mono", monospace; letter-spacing: 0.03em; color: ${LK.blue}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.5)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-page" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
      <div id="e-colbg"></div>
      <div id="e-svg">${SH.html}</div>
      <div id="e-vr"></div>
      <div id="e-b0" class="e-big">${NL[0] === 1 ? esc(S[0].text) : halves(S[0].text).map(esc).join("<br>")}</div>
      <div id="e-b1" class="e-big">${NL[1] === 1 ? esc(S[1].text) : halves(S[1].text).map(esc).join("<br>")}</div>
      <div id="e-b2" class="e-big">${NL[2] === 1 ? esc(S[2].text) : halves(S[2].text).map(esc).join("<br>")}</div>
      <div id="e-rule"></div>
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
const CY = yBtn + 48;
let js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});
      tl.fromTo("#e-svg", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.2);
      tl.fromTo("#e-vr", { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power2.out" }, 0.4);
      tl.fromTo("#e-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.out" }, ${r(S[2].t1 + 0.1)});
\n` +
  f("#e-b0", S[0].t0 + 0.05, "x: 24", "x: 0", 0.35) + f("#e-b1", S[1].t0 + 0.05, "x: 24", "x: 0", 0.35) + f("#e-b2", S[2].t0 + 0.05, "x: 24", "x: 0", 0.35) +
  f("#e-l3", ASK.t0 - 0.05, "y: 10", "y: 0", 0.3) + f("#e-sub", tBtn, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + f("#e-ch", tBtn + 0.25, "x: -12", "x: 0") + f("#e-hd", tBtn + 0.45) +
  `      tl.fromTo("#e-cur", { x: ${X0 + 760}, y: ${CY + 124}, opacity: 0 }, { x: ${X0 + 290}, y: ${CY}, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${r(tSub - 0.8)});
      tl.to("#e-cur", { scale: 0.8, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.06)});
      tl.to("#e-cur", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(tSub + 0.04)});
      tl.to("#e-sub", { scale: 0.92, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.04)});
      tl.to("#e-sub", { scale: 1, duration: 0.3, ease: "back.out(2.4)" }, ${r(tSub + 0.05)});
      tl.to("#e-sub-red", { opacity: 0, duration: 0.14 }, ${tSub});
      tl.to("#e-sub-grey", { opacity: 1, duration: 0.14 }, ${tSub});
      tl.to("#e-cur", { x: ${X0 + 420}, y: ${CY + 134}, opacity: 0, duration: 0.7, ease: "power2.in" }, ${r(tSub + 0.9)});\n`;

const dir = join(ROOT, "film", "END");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/end.html"), scene({ id: "end", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP54 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("click-soft", S[1].t0, 0.2, D), sfx("click-soft", S[2].t0, 0.16, D), sfx("click-soft", tSub, 0.4, D)].filter((a) => !(DRAFT && a.id === "vo")) }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep54-end", name: "EP54 end card", createdAt: "2026-12-31T18:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s", DRAFT && !existsSync(EJ) ? "DRAFT (guessed times, no voice)" : "");
