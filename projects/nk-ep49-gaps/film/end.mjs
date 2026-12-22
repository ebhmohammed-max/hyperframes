// EP48 end card: the table. On the left the clock, all ten readings written in. On the right the three short phrases of the voice,
// one under the other, each behind a tick like a reading of the clock ("an arrow", "a body" in chalk; "a file not closed" in ember).
// Then the request to subscribe, the button and the cursor. (EP47 had a paper page with the first two sentences side by side.)
// Times: narration/end.json (tools/endjson.py, after narration/END.mp3 is recorded). Until then: `node film/end.mjs --draft`
// uses guessed times, for stills only; tools/join.sh never takes a draft (it needs the rendered END.mp4 with the voice).
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { L as LK, PAPER, sheet, tw } from "./look.mjs";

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
const X0 = 930, SH = sheet("e-sh", { x: 130, y: 214, w: 720, upto: 99, all: true });

const f0 = Math.min(76, Math.floor(800 / (1.12 * Math.max(tw(S[0].text), tw(S[1].text), tw(S[2].text))))), LH = Math.round(f0 * 1.36), Y0 = 196;
const yRule = Y0 + 3 * LH + 26, yAsk = yRule + 30, yBtn = 716;
const css = `    ${FONTS.sansTa}
    ${FONTS.anek}
    ${FONTS.oswald}
    ${FONTS.corm}
    ${FONTS.tiro}
    #e-page { position: absolute; inset: 0; ${PAPER} }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #e-svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; opacity: 0; }${SH.css}
    #e-vr { position: absolute; left: 890px; top: 214px; width: 2px; height: 610px; background: ${LK.blue}; opacity: 0.45; transform-origin: 50% 0%; }
    .e-big { position: absolute; left: ${X0}px; padding-left: 54px; font: 400 ${f0}px/1.36 "NK Tiro Tamil", serif; color: ${LK.ink}; white-space: nowrap; opacity: 0; }
    .e-big::before { content: ""; position: absolute; left: 0; top: ${Math.round(LH / 2) - 1}px; width: 30px; height: 3px; background: ${LK.blue}; }
    #e-b0 { top: ${Y0}px; } #e-b1 { top: ${Y0 + LH}px; } #e-b2 { top: ${Y0 + 2 * LH}px; color: ${LK.red}; }
    #e-b2::before { left: 6px; top: ${Math.round(LH / 2) - 9}px; width: 18px; height: 18px; border-radius: 50%; background: ${LK.red}; box-shadow: 0 0 0 6px rgba(240,122,72,0.22); }
    #e-rule { position: absolute; left: ${X0}px; top: ${yRule}px; width: 520px; height: 3px; background: ${LK.blue}; transform-origin: 0% 50%; }
    #e-l3 { position: absolute; left: ${X0}px; top: ${yAsk}px; width: 880px; font: 500 34px/1.6 "NK Anek Tamil", sans-serif; color: ${LK.ink2}; opacity: 0; }
    #e-sub { position: absolute; left: ${X0}px; top: ${yBtn}px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.3); }
    #e-sub-grey { background: #33444d; opacity: 0; }
    .e-stx { font: 600 40px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 50px; height: 36px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 14px solid ${YT}; border-top: 8px solid transparent; border-bottom: 8px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: ${X0 + 410}px; top: ${yBtn - 6}px; width: 500px; font: 700 44px/1.5 "NK Anek Tamil", sans-serif; color: ${LK.ink}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: ${X0 + 412}px; top: ${yBtn + 60}px; width: 500px; font: 500 27px/1.4 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${LK.blue}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.5)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-page" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
      <div id="e-svg">${SH.html}</div>
      <div id="e-vr"></div>
      <div id="e-b0" class="e-big">${esc(S[0].text)}</div>
      <div id="e-b1" class="e-big">${esc(S[1].text)}</div>
      <div id="e-b2" class="e-big">${esc(S[2].text)}</div>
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
      tl.fromTo("#e-svg", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, 0.2);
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
writeFileSync(join(dir, "index.html"), index({ title: "EP48 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("click-soft", S[1].t0, 0.2, D), sfx("click-soft", S[2].t0, 0.16, D), sfx("click-soft", tSub, 0.4, D)].filter((a) => !(DRAFT && a.id === "vo")) }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep48-end", name: "EP48 end card", createdAt: "2026-12-20T06:00:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s", DRAFT && !existsSync(EJ) ? "DRAFT (guessed times, no voice)" : "");
