// EP45 end card: the whole map once more, the eight load slips laid side by side, each with the time its load took.
// "One map": the map comes up; "eight loads": the slips land one after another; "eight different times": the time on each
// slip lights up. Then the request to subscribe, the button and the cursor.
// Times: narration/end.json (tools/endjson.py, after narration/END.mp3 is recorded). Until then: `node film/end.mjs --draft`
// uses guessed times, for stills only; tools/join.sh never takes a draft (it needs the rendered END.mp4 with the voice).
import { mkdirSync, writeFileSync, symlinkSync, rmSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, esc, sfx, FONTS } from "../kit/gen/lib.mjs";
import { K } from "./fx.mjs";
import { LOADS } from "../script/script.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const YT = "#e8201f";
const DRAFT = process.argv.includes("--draft");
const TXT = readFileSync(join(ROOT, "narration/text/END.txt"), "utf8").trim();
const EJ = join(ROOT, "narration/end.json");
if (!existsSync(EJ) && !DRAFT) throw new Error("END: narration/end.json is missing (record END.mp3, run tools/endjson.py), or pass --draft for stills");
const E = existsSync(EJ) ? JSON.parse(readFileSync(EJ, "utf8")) : { dur: 8.4, s: TXT.split(/(?<=[.?!])\s+/).map((t, i) => [t, [0, 1.5, 3.0, 5.0][i], [1.1, 2.5, 4.5, 8.4][i]]) };
if (E.s.length !== 4) throw new Error("END: four sentences expected, got " + E.s.length);
const L = 1.0, VD = E.dur, D = Math.ceil(L + VD + 2.6); // seconds before the voice, voice length, film length
const S = E.s.map(([text, a, b]) => ({ text, t0: r(L + a), t1: r(L + b) }));
const ASK = S[3]; // the sentence that asks for the subscription
const tSub = r(ASK.t1 - 1.0), tBtn = r(ASK.t0 + 0.9); // the press lands on "subscribe"
const X0 = 520;
// the time on each slip, in the words of N80 line 1
const TIMES = ["நூறு வருஷம்", "அஞ்சு மாசம்", "ஆயிரம் வருஷம்", "ஒவ்வொண்ணுக்கும் ஒரு கணக்கு", "ஆயிரம் வருஷம்; அறுநூறு", "எழுநூறு வருஷம் வரைக்கும்", "ஒம்பது மாசம்; எட்டு வருஷம்", "நாப்பது நாள்"];
if (LOADS.length !== 8) throw new Error("END: eight loads expected");
const MAPN = String(JSON.parse(readFileSync(join(ROOT, "shots/prompts.json"), "utf8")).find((x) => x.name === "m_whole").n).padStart(3, "0");
const SW = 410, SH = 162, GAP = 20, SX = (1920 - 4 * SW - 3 * GAP) / 2, SY = 138;

const css = `    ${FONTS.serifTa}
    ${FONTS.sansTa}
    ${FONTS.oswald}
    #e-bg { position: absolute; inset: 0; background: ${K.deep}; }
    #e-map { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; opacity: 0; }
    #e-veil { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 40%, rgba(10,13,18,0.5) 0%, rgba(10,13,18,0.86) 70%, rgba(10,13,18,0.96) 100%); opacity: 0; }
    .e-bar { position: absolute; left: 0; width: 1920px; height: 104px; background: #000; z-index: 60; }
    #e-bar-t { top: 0; } #e-bar-b { bottom: 0; }
    #e-all { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    .e-slip { position: absolute; width: ${SW}px; height: ${SH}px; box-sizing: border-box; padding: 10px 14px 0 20px; background: #ece0c2; border-left: 7px solid ${K.mint}; box-shadow: 0 8px 26px rgba(0,0,0,0.6); opacity: 0; }
    .e-no { font: 500 20px/1.2 "NK Oswald", sans-serif; letter-spacing: 0.12em; color: #8a5a1c; white-space: nowrap; }
    .e-nm { font: 700 25px/1.6 "NK Serif Tamil", serif; color: #1d1a15; white-space: nowrap; }
    .e-tm { font: 600 22px/1.4 "NK Sans Tamil", sans-serif; color: #7a2e12; width: 366px; opacity: 0; }
    /* the three phrases: one centred row with equal gaps (three fixed columns of 520 px let the third, 585 px wide, run to the right: seen on the render of 17 Dec) */
    #e-row { position: absolute; left: 0; top: 540px; width: 1920px; display: flex; justify-content: center; gap: 84px; }
    .e-big { flex: none; font: 700 44px/1.6 "NK Serif Tamil", serif; white-space: nowrap; opacity: 0; text-shadow: 0 2px 16px rgba(0,0,0,0.95); }
    #e-b0 { color: ${K.ink}; } #e-b1 { color: ${K.ink}; } #e-b2 { color: ${K.mint}; }
    #e-l3 { position: absolute; left: 0; top: 664px; width: 1920px; text-align: center; font: 600 36px/1.6 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    #e-sub { position: absolute; left: ${X0}px; top: 768px; width: 370px; height: 96px; opacity: 0; }
    .e-face { position: absolute; left: 0; top: 0; width: 370px; height: 96px; border-radius: 48px; display: flex; align-items: center; justify-content: center; gap: 16px; }
    #e-sub-red { background: ${YT}; box-shadow: 0 6px 24px rgba(232,32,31,0.4); }
    #e-sub-grey { background: #3a362f; opacity: 0; }
    .e-stx { font: 600 40px/1 "NK Oswald", sans-serif; letter-spacing: 0.04em; color: #fff; }
    .e-play { width: 50px; height: 36px; border-radius: 10px; background: #fff; display: flex; align-items: center; justify-content: center; }
    .e-play i { display: block; width: 0; height: 0; border-left: 14px solid ${YT}; border-top: 8px solid transparent; border-bottom: 8px solid transparent; margin-left: 4px; }
    #e-ch { position: absolute; left: ${X0 + 410}px; top: 762px; width: 700px; font: 700 44px/1.5 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; opacity: 0; }
    #e-hd { position: absolute; left: ${X0 + 412}px; top: 826px; width: 700px; font: 500 27px/1.4 "NK Oswald", sans-serif; letter-spacing: 0.03em; color: ${K.mint}; white-space: nowrap; opacity: 0; }
    #e-cur { position: absolute; left: 0; top: 0; width: 54px; height: 54px; opacity: 0; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.6)); z-index: 5; }
    #e-fade { position: absolute; inset: 0; background: #000; z-index: 95; }`;

const html = `    <div id="e-bg" data-layout-ignore></div>
    <img id="e-map" src="assets/plates/${MAPN}.jpg" alt="" data-layout-ignore />
    <div id="e-veil" data-layout-ignore></div>
    <div id="e-bar-t" class="e-bar" data-layout-ignore></div>
    <div id="e-bar-b" class="e-bar" data-layout-ignore></div>
    <div id="e-all" class="clip" data-start="0" data-duration="${D}" data-track-index="2" data-layout-allow-overflow>
${LOADS.map((nm, i) => `      <div id="e-s${i}" class="e-slip" style="left: ${SX + (i % 4) * (SW + GAP)}px; top: ${SY + Math.floor(i / 4) * (SH + GAP)}px;"><div class="e-no">${i + 1}</div><div class="e-nm">${esc(nm)}</div><div id="e-t${i}" class="e-tm">${esc(TIMES[i])}</div></div>`).join("\n")}
      <div id="e-row">
      <div id="e-b0" class="e-big">${esc(S[0].text.replace(/\.$/, ""))}</div>
      <div id="e-b1" class="e-big">${esc(S[1].text.replace(/\.$/, ""))}</div>
      <div id="e-b2" class="e-big">${esc(S[2].text.replace(/\.$/, ""))}</div>
      </div>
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
// each phrase arrives when it is said: the map, then the slips one by one, then the time on each slip
const stepS = Math.min(0.14, Math.max(0.06, (S[1].t1 - S[1].t0) / 8)), stepT = Math.min(0.16, Math.max(0.06, (S[2].t1 - S[2].t0) / 8));
let js = `      tl.fromTo("#e-fade", { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.out" }, 0);
      tl.to("#e-fade", { opacity: 1, duration: 0.8, ease: "power2.in" }, ${D - 0.85});
      tl.fromTo("#e-map", { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 0.2);
      tl.fromTo("#e-veil", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.inOut" }, ${r(S[1].t0 - 0.25)});
\n` +
  LOADS.map((_, i) => f("#e-s" + i, S[1].t0 + 0.05 + i * stepS, "y: 16", "y: 0", 0.3)).join("") +
  LOADS.map((_, i) => f("#e-t" + i, S[2].t0 + 0.05 + i * stepT, "x: -8", "x: 0", 0.3)).join("") +
  f("#e-b0", S[0].t0 + 0.1, "y: 12", "y: 0", 0.35) + f("#e-b1", S[1].t0 + 0.1, "y: 12", "y: 0", 0.35) + f("#e-b2", S[2].t0 + 0.1, "y: 12", "y: 0", 0.35) +
  f("#e-l3", ASK.t0 - 0.05, "y: 10", "y: 0", 0.3) + f("#e-sub", tBtn, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + f("#e-ch", tBtn + 0.25, "x: -12", "x: 0") + f("#e-hd", tBtn + 0.45) +
  `      tl.fromTo("#e-cur", { x: ${X0 + 760}, y: 940, opacity: 0 }, { x: ${X0 + 290}, y: 816, opacity: 1, duration: 0.7, ease: "power2.inOut" }, ${r(tSub - 0.8)});
      tl.to("#e-cur", { scale: 0.8, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.06)});
      tl.to("#e-cur", { scale: 1, duration: 0.16, ease: "power2.out" }, ${r(tSub + 0.04)});
      tl.to("#e-sub", { scale: 0.92, duration: 0.08, ease: "power2.in" }, ${r(tSub - 0.04)});
      tl.to("#e-sub", { scale: 1, duration: 0.3, ease: "back.out(2.4)" }, ${r(tSub + 0.05)});
      tl.to("#e-sub-red", { opacity: 0, duration: 0.14 }, ${tSub});
      tl.to("#e-sub-grey", { opacity: 1, duration: 0.14 }, ${tSub});
      tl.to("#e-cur", { x: ${X0 + 420}, y: 950, opacity: 0, duration: 0.7, ease: "power2.in" }, ${r(tSub + 0.9)});\n`;

const dir = join(ROOT, "film", "END");
mkdirSync(join(dir, "compositions"), { recursive: true });
writeFileSync(join(dir, "compositions/end.html"), scene({ id: "end", css, html, js }));
writeFileSync(join(dir, "index.html"), index({ title: "EP45 end card", dur: D, bg: "#000", hosts: [{ id: "end" }], audio: [{ id: "vo", src: "assets/vo/END.mp3", start: L, dur: r(VD), vol: 1 }, sfx("whoosh-short", S[0].t0, 0.12, D), sfx("click-soft", S[1].t0, 0.2, D), sfx("click-soft", S[2].t0, 0.16, D), sfx("click-soft", tSub, 0.4, D)].filter((a) => !(DRAFT && a.id === "vo")) }));
writeFileSync(join(dir, "hyperframes.json"), JSON.stringify({ $schema: "https://hyperframes.heygen.com/schema/hyperframes.json", registry: "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry", paths: { blocks: "compositions", components: "compositions/components", assets: "assets" }, media: { autoProxy: true } }, null, 2) + "\n");
writeFileSync(join(dir, "meta.json"), JSON.stringify({ id: "nk-ep45-end", name: "EP45 end card", createdAt: "2026-12-16T08:30:00.000Z" }, null, 2) + "\n");
rmSync(join(dir, "assets"), { recursive: true, force: true });
symlinkSync("../../shared", join(dir, "assets"));
console.log("END:", D, "s", DRAFT && !existsSync(EJ) ? "DRAFT (guessed times, no voice)" : "");
