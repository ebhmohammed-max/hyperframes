// AW EP05 N06 — the pin and the slot. Two wheels, centres 1.1 mm apart; a pin on the lower wheel
// rides in a slot on the upper one, so the upper wheel turns faster and slower — the Moon's speed,
// in bronze. The wheels are drawn to the mechanism's own proportions (pin 9.6 mm out, 1.1 mm offset).
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, statement, sfx } from "./base.mjs";
import { gear } from "./machine.mjs";

const BED = { veil: 0.6, side: "left", seed: 61 , dim: 0.3};
const E = 1.1, RP = 9.6;                  // millimetres, from Freeth et al. 2006
const SCALE = 150 / RP;                   // px per mm on screen
const EX = E * SCALE;                     // centre offset in px (≈17)

export default function N06({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [5, 8], dur, seed: 61 });
  const bed = imageBed("bed", "N06", dur, BED);
  const cp = caps(L, A, { dark: true });
  const [t0, t1, t2, t3, t4, t5, t6] = A.map((a) => a.a0);
  // driver e3 at (1000,520) 420px → centre (1210,730); driven k2 centre (1210−EX, 730)
  const driver = gear("e3", { x: 1000, y: 520, w: 420, h: 420, z: 26, teeth: 64, tooth: 6, rim: 8, hub: 10, color: P.bronze, sw: 1.8, op: 0, pin: 71.4, vb: 200 });
  const driven = gear("k2", { x: 1210 - EX - 190, y: 540, w: 380, h: 380, z: 28, teeth: 50, tooth: 7, rim: 8, hub: 12, color: P.gold, sw: 1.8, op: 0, slot: [66, 90], vb: 200 });
  // the moon dial on the left and its speed curve
  const cx = 400, cy = 420, R = 230;
  const curve = (() => { let d = ""; for (let i = 0; i <= 180; i++) { const th = (i / 180) * Math.PI * 2; const w = (RP * (RP + E * Math.cos(th))) / (E * E + RP * RP + 2 * E * RP * Math.cos(th)); const x = 160 + (i / 180) * 340, y = 230 - (w - 1) * 900; d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1) + " "; } return d; })();
  const q = statement("q", "ඊළඟ අවුරුදු දහසේ උපකරණවලට වඩා සංකීර්ණයි.", { t: t5 + 2.6, size: 46, x: 150, y: 400, w: 780, align: "left", color: P.copper, sub: "Freeth et al., Nature 2006", subColor: P.ash2 });
  const N = 540, T = Math.max(6, dur - t3 - 1.0), dt = T / N;
  let keys = "";
  for (let i = 0; i <= N; i++) {
    const th = (i / N) * 3 * 360, thr = th * Math.PI / 180;
    const ph = (Math.atan2(RP * Math.sin(thr), E + RP * Math.cos(thr)) * 180) / Math.PI;
    keys += `      tl.set("#e3-g", { rotation: ${th.toFixed(2)} }, ${r(t3 + i * dt)}); tl.set("#k2-g", { rotation: ${(th + ph).toFixed(2)} }, ${r(t3 + i * dt)}); tl.set("#mdot", { rotation: ${(ph * 7).toFixed(2)} }, ${r(t3 + i * dt)});\n`;
  }
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${driver.css}${driven.css}${q.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 66% 48%, #171e2a 0%, #0a0d12 60%, #06080b 100%); }
    #moon { position: absolute; left: 170px; top: 190px; z-index: 24; opacity: 0; }
    #moon svg { width: 460px; height: 460px; overflow: visible; }
    #moon circle.ring { fill: none; stroke: ${P.bronze2}; stroke-width: 1.6; opacity: 0.7; }
    #moon .tick { stroke: ${P.bronze2}; stroke-width: 1.2; opacity: 0.6; }
    #moon .dot { fill: ${P.bone}; stroke: none; }
    #moon .arm { stroke: ${P.bronze}; stroke-width: 2; opacity: 0.8; }
    #moon .c { fill: ${P.verdigris}; stroke: none; }
    #moon text { font: 500 20px "AW Plex Mono", "AW Sans", sans-serif; fill: ${P.ash2}; letter-spacing: 2px; }
    #spd { position: absolute; left: 150px; top: 150px; z-index: 26; opacity: 0; }
    #spd svg { width: 520px; height: 300px; overflow: visible; }
    #spd .ax { stroke: ${P.ash}; stroke-width: 1; opacity: 0.5; }
    #spd .ref { stroke: ${P.ash}; stroke-width: 1.4; stroke-dasharray: 6 8; opacity: 0.7; }
    #spd .cv { fill: none; stroke: ${P.verdigris}; stroke-width: 3; }
    #spd text { font: 500 18px "AW Plex Mono", "AW Sans", sans-serif; fill: ${P.ash2}; letter-spacing: 1px; }
    .lab { position: absolute; z-index: 36; opacity: 0; white-space: nowrap; }
    .lab .a { font: 500 20px/1 "AW Sans", sans-serif; letter-spacing: 2px; color: ${P.verdigris}; }
    .lab .b { font: 600 30px/1.3 "AW Sans", sans-serif; color: ${P.bone}; margin-top: 4px; }
    .lab .ln { position: absolute; height: 1px; background: ${P.verdigris}; opacity: 0.8; }
    #ct { position: absolute; left: 940px; top: 460px; width: 560px; height: 560px; z-index: 24; opacity: 0; background: radial-gradient(ellipse at 50% 50%, #e9e2d2 0%, #cfc6b2 70%, #b9ae98 100%); border-radius: 280px; }
    #scan { position: absolute; left: 940px; top: 460px; width: 560px; height: 5px; z-index: 30; background: ${P.verdigris}; opacity: 0; box-shadow: 0 0 22px ${P.verdigris}; }
    #acc { position: absolute; left: 1430px; top: 200px; z-index: 36; opacity: 0; }
    #acc .a { font: 500 21px/1 "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; }
    #acc .b { font: 600 110px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: -2px; margin-top: 8px; }
    #acc .b span { font: 500 34px/1 "AW Sans", sans-serif; color: ${P.ash2}; margin-left: 10px; letter-spacing: 0; }
    #acc .c { font: 500 22px/1.4 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 6px; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    <div id="moon"><svg viewBox="0 0 460 460">
      <circle class="ring" cx="230" cy="230" r="200" /><circle class="ring" cx="230" cy="230" r="150" />
      ${Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2; return `<line class="tick" x1="${(230 + 200 * Math.cos(a)).toFixed(1)}" y1="${(230 + 200 * Math.sin(a)).toFixed(1)}" x2="${(230 + 186 * Math.cos(a)).toFixed(1)}" y2="${(230 + 186 * Math.sin(a)).toFixed(1)}" />`; }).join("")}
      <g id="mdot"><line class="arm" x1="230" y1="230" x2="380" y2="230" /><circle class="dot" cx="380" cy="230" r="12" /></g>
      <circle class="c" cx="230" cy="230" r="7" />
      <text x="230" y="452" text-anchor="middle">හඳ · දුර</text>
    </svg></div>
    <div id="spd"><svg viewBox="0 0 520 300">
      <line class="ax" x1="160" y1="10" x2="160" y2="280" /><line class="ax" x1="160" y1="230" x2="510" y2="230" />
      <line class="ref" x1="160" y1="230" x2="510" y2="230" />
      <path class="cv" id="cvp" d="${curve}" />
      <text x="170" y="60">වේගය</text><text x="470" y="290">කෝණය</text>
    </svg></div>
    ${driver.html}${driven.html}
    <div id="ct"></div><div id="scan"></div>
    <div class="lab" id="lpin" style="left:1400px;top:470px"><div class="a">පින්න · 9.6 mm</div><div class="b">එකේ පින්නක්, අනෙකේ ස්ලොට් එකක්</div></div>
    <div class="lab" id="loff" style="left:720px;top:790px"><div class="a">මධ්‍යස්ථාන දෙක අතර</div><div class="b">1.1 mm</div></div>
    <div id="acc"><div class="a">හඳෙයි වේගය · නිරවද්‍යතාව</div><div class="b">200<span>න් 1</span></div><div class="c">Carman &amp; Evans 2010</div></div>
    ${q.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${driver.js}${driven.js}${q.js}
    tl.fromTo("#moon", { opacity: 0 }, { opacity: 1, duration: 0.8 }, ${r(t0)});
    tl.set("#mdot", { svgOrigin: "230 230" }, 0);
    { const o = { v: 0 }; tl.to(o, { v: 540, duration: ${r(Math.max(2, t2 - t0 - 0.5))}, ease: "none", onUpdate: () => { gsap.set("#mdot", { rotation: o.v }); } }, ${r(t0 + 0.4)}); }
    tl.to("#moon", { opacity: 0.35, duration: 0.8 }, ${r(t2 + 0.4)});
    tl.fromTo("#e3", { opacity: 0, scale: 0.9, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }, ${r(t3)});
    tl.fromTo("#k2", { opacity: 0, x: 300, y: -230 }, { opacity: 1, x: 300, y: -230, duration: 0.7 }, ${r(t3 + 0.4)});
    tl.to("#k2", { x: 0, y: 0, duration: 1.4, ease: "power2.inOut" }, ${r(t3 + 2.4)});
    tl.fromTo("#lpin", { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t3 + 1.4)});
    tl.fromTo("#loff", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t3 + 3.2)});
    tl.to("#lpin, #loff", { opacity: 0, duration: 0.5 }, ${r(t4 - 0.2)});
    ${keys}
    tl.fromTo("#spd", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t4)});
    { const p = document.querySelector("#cvp"), l = p.getTotalLength(); tl.set(p, { strokeDasharray: l, strokeDashoffset: l }, 0); tl.to(p, { strokeDashoffset: 0, duration: ${r(Math.max(1.5, t5 - t4 - 0.6))}, ease: "power1.inOut" }, ${r(t4 + 0.2)}); }
    tl.to("#spd", { opacity: 0, duration: 0.5 }, ${r(t5 - 0.2)});
    tl.to("#moon", { opacity: 0, duration: 0.6 }, ${r(t5)});
    tl.fromTo("#ct", { opacity: 0 }, { opacity: 0.9, duration: 0.6 }, ${r(t5 + 0.2)});
    tl.to("#e3 path, #e3 circle, #k2 path, #k2 circle, #k2 rect", { stroke: "#1a2230", duration: 0.5 }, ${r(t5 + 0.3)});
    tl.fromTo("#scan", { opacity: 0.9, y: 0 }, { opacity: 0.9, y: 550, duration: 1.8, ease: "power1.inOut" }, ${r(t5 + 0.4)});
    tl.to("#scan", { opacity: 0, duration: 0.4 }, ${r(t5 + 2.2)});
    tl.to("#ct", { opacity: 0, duration: 0.6 }, ${r(t5 + 2.4)});
    tl.to("#e3 path, #e3 circle, #k2 path, #k2 circle, #k2 rect", { stroke: "${P.bronze}", duration: 0.5 }, ${r(t5 + 2.4)});
    tl.to("#k2 path, #k2 circle, #k2 rect", { stroke: "${P.gold}", duration: 0.5 }, ${r(t5 + 2.6)});
    tl.to("#e3, #k2", { opacity: 0.3, duration: 0.8 }, ${r(t5 + 2.4)});
    tl.fromTo("#acc", { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t5 + 3.4)});
    tl.to("#acc, #q", { opacity: 0, duration: 0.8 }, ${r(dur - 0.9)});`,
    audio: [
      { id: "vo", src: "assets/vo/N06.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("chime", t0 + 0.2, 0.1), sfx("tick", t0 + 0.6, 0.1), sfx("tick", t0 + 1.1, 0.1),
      sfx("ratchet", t3, 0.2), sfx("pop", t3 + 1.4, 0.12), sfx("pop", t3 + 3.2, 0.12),
      sfx("ratchet", t4, 0.18), sfx("whoosh-short", t5 + 0.2, 0.16), sfx("wash", t5 + 0.4, 0.12),
      sfx("impact-bass-1", t5 + 2.6, 0.16), sfx("chime", t5 + 3.4, 0.12),
    ],
  };
}
