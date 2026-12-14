// AW EP05 N02 — the wreck, as a section through the sea: the surface, a 45-metre scale, the seabed.
// A diver goes down and comes back with a bronze arm; statues rise; the lump stays. One dark card
// for the men who did not come back — stated, not depicted.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { seaSection } from "./machine.mjs";

const BED = { veil: 0.6, side: "left", seed: 21 , dim: 0.37};

export default function N02({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [1, 8], dur, seed: 21 });
  const bed = imageBed("bed", "N02", dur, BED);
  const cp = caps(L, A, { dark: true });
  const sea = seaSection("sea", { z: 20, color: "#a6afbb", sw: 2 });
  const boat = glyph("boat", GLYPH.boat, { color: P.bone, opacity: 0.9, x: 1480, y: 70, wpx: 220, hpx: 176, z: 26, w: 3.5 });
  const diver = glyph("diver", GLYPH.diver, { color: P.bone, opacity: 0, x: 840, y: 170, wpx: 90, hpx: 180, z: 28, w: 3, nodraw: true });
  const lump = glyph("lump", GLYPH.lump, { color: P.bronze, opacity: 0, x: 930, y: 668, wpx: 90, hpx: 72, z: 29, w: 3, nodraw: true });
  const statues = [0, 1, 2].map((i) => glyph(`st${i}`, GLYPH.statue, { color: P.bone, opacity: 0, x: 1010 + i * 130, y: 590 - (i === 1 ? 50 : 0), wpx: 110, hpx: 200 + (i === 1 ? 50 : 0), z: 27, w: 3, nodraw: true }));
  const wreck = glyph("wreck", GLYPH.ship, { color: P.ash2, opacity: 1, x: 560, y: 540, wpx: 420, hpx: 210, z: 24, w: 3 });
  const amps = [0, 1, 2, 3].map((i) => glyph(`am${i}`, GLYPH.amphora, { color: P.ash2, opacity: 0, x: 600 + i * 96, y: 650 + (i % 2) * 14, wpx: 56, hpx: 90, z: 25, w: 2.6, nodraw: true }));
  const [t0, t1, t2, t3, t4, t5, t6, t7] = A.map((a) => a.a0);
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${sea.css}${boat.css}${diver.css}${lump.css}${wreck.css}${statues.map((s) => s.css).join("")}${amps.map((s) => s.css).join("")}
    #bg { position: absolute; inset: 0; z-index: 2; background: linear-gradient(180deg, #16212c 0%, #0b1016 26%, #07090c 100%); }
    #dmk { position: absolute; left: 226px; top: 180px; z-index: 30; opacity: 0; }
    #dmk .t { position: absolute; left: 0; top: -9px; width: 0; height: 0; border-left: 9px solid ${P.verdigris}; border-top: 7px solid transparent; border-bottom: 7px solid transparent; }
    #dmk .n { position: absolute; left: 16px; top: -18px; font: 500 30px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.verdigris}; letter-spacing: 1px; white-space: nowrap; }
    #lab, #lab2 { position: absolute; z-index: 34; opacity: 0; }
    #lab .a, #lab2 .a { font: 500 22px/1 "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.bronze}; }
    #lab .b, #lab2 .b { font: 600 34px/1.3 "AW Sans", sans-serif; color: ${P.bone}; margin-top: 6px; }
    .stat { position: absolute; z-index: 36; opacity: 0; }
    .stat .n { font: 600 96px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: -2px; }
    .stat .n span { font: 500 30px/1 "AW Sans", sans-serif; color: ${P.ash2}; margin-left: 10px; letter-spacing: 0; }
    .stat .c { font: 500 22px/1.3 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 8px; white-space: nowrap; }
    #dark { position: absolute; inset: 0; z-index: 50; background: rgba(5,6,8,0.72); opacity: 0; }
    #dark .a { position: absolute; left: 0; right: 0; top: 420px; text-align: center; font: 600 58px/1.3 "AW Serif", "Noto Serif Sinhala", serif; color: ${P.stone}; }
    #dark .b { position: absolute; left: 0; right: 0; top: 520px; text-align: center; font: 500 28px/1.4 "AW Sans", sans-serif; color: rgba(241,233,214,0.55); }
    #q { position: absolute; left: 1080px; top: 600px; z-index: 36; opacity: 0; }
    #q .a { font: 700 64px/1 "AW Sans", sans-serif; color: ${P.verdigris}; }
    #q .b { font: 500 24px/1.4 "AW Sans", sans-serif; color: rgba(241,233,214,0.75); margin-top: 4px; white-space: nowrap; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    ${sea.html}
    ${boat.html}
    ${wreck.html}
    ${amps.map((a) => a.html).join("")}
    ${statues.map((s) => s.html).join("")}
    ${lump.html}
    ${diver.html}
    <div id="dmk"><div class="t"></div><div class="n"><span id="dmn">0</span> m</div></div>
    <div id="lab" style="left:1010px;top:640px"><div class="a">ප්‍රතිමා</div><div class="b">ලෝකඩ් සහ මාර්බල්</div></div>
    <div class="stat" id="s10" style="left:1470px;top:300px"><div class="n">10<span>මාස</span></div><div class="c">නාවික හමුදාවේ කිමිදුම්</div></div>
    <div class="stat" id="s5" style="left:1470px;top:470px"><div class="n">5<span>විනාඩි</span></div><div class="c">එක පැයකට වඩා යටින් ඉන්න බැරි වුණා</div></div>
    <div id="dark"><div class="a">එක් කිමිදුම්න් මිය ගියා. තව දෙනෙක් අත් පය පක්පුරු වුණා.</div><div class="b">ඩෙකොම්ප්‍රෙෂන් සික්නස් — 1900 දී ඒ ගැන දැනගෙන හිටියේ ටිකක් විතරයි.</div></div>
    <div id="lab2" style="left:640px;top:1000px"><div class="a">නැව</div><div class="b">ක්‍රි.ව. 70–60 · ග්‍රීක භාණ්ඩ රෝමයට ගෙන යන වෙළඳ නැවක්</div></div>
    <div id="q"><div class="a">?</div><div class="b">මේ කැබැල්ල කවුරුවත් දැක්බෙන්නේ නෑ</div></div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${boat.js}${diver.js}${lump.js}${wreck.js}${statues.map((s) => s.js).join("")}${amps.map((a) => a.js).join("")}
    tl.fromTo("#boat", { y: 0 }, { y: 8, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: ${Math.ceil(dur / 2.4)} }, 0);
    tl.fromTo("#sea", { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.2);
    ${draw("boat", t0, 1.4)}
    tl.fromTo("#dmk", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${r(t1)});
    tl.fromTo("#diver", { opacity: 0, y: 0 }, { opacity: 1, duration: 0.5 }, ${r(t1)});
    { const o = { v: 0 }; tl.to(o, { v: 45, duration: ${r(Math.max(1.5, t2 - t1 - 0.8))}, ease: "power2.in", onUpdate: () => { document.querySelector("#dmn").textContent = Math.round(o.v); document.querySelector("#dmk").style.top = (150 + (o.v / 45) * 590) + "px"; } }, ${r(t1 + 0.3)});
      tl.to("#diver", { y: 400, duration: ${r(Math.max(1.5, t2 - t1 - 0.8))}, ease: "power2.in" }, ${r(t1 + 0.3)}); }
    ${statues.map((s, i) => `tl.fromTo("#st${i}", { opacity: 0, y: 20 }, { opacity: 0.85, y: 0, duration: 0.8, ease: "power2.out" }, ${r(t2 + 0.9 + i * 0.35)});`).join("\n    ")}
    tl.fromTo("#lab", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(t2 + 1.6)});
    tl.fromTo("#lump", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.6 }, ${r(t3 + 0.8)});
    tl.to("#diver", { y: 220, duration: 1.6, ease: "power2.inOut" }, ${r(t3 + 0.9)});
    tl.to("#lump", { y: -180, duration: 1.6, ease: "power2.inOut" }, ${r(t3 + 0.9)});
    tl.to("#lab", { opacity: 0, duration: 0.5 }, ${r(t4 - 0.2)});
    tl.fromTo("#s10", { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, ${r(t4 + 0.5)});
    tl.fromTo("#s5", { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, ${r(t4 + 3.2)});
    tl.to("#dark", { opacity: 1, duration: 1.0 }, ${r(t5 - 0.4)});
    tl.to("#s10, #s5, #dmk", { opacity: 0, duration: 0.6 }, ${r(t5 - 0.4)});
    tl.to("#dark", { opacity: 0, duration: 0.9 }, ${r(t6 - 0.3)});
    ${draw("wreck", t6 + 0.2, 2.2)}
    ${amps.map((a, i) => `tl.fromTo("#am${i}", { opacity: 0, y: 10 }, { opacity: 0.8, y: 0, duration: 0.5 }, ${r(t6 + 1.4 + i * 0.2)});`).join("\n    ")}
    ${statues.map((s, i) => `tl.to("#st${i}", { y: -${420 + (i === 1 ? 40 : 0)}, duration: 2.6, ease: "power2.inOut" }, ${r(t6 + 0.6 + i * 0.4)});
    tl.to("#st${i}", { opacity: 0, duration: 0.6 }, ${r(t6 + 3.6)});`).join("\n    ")}
    tl.to("#lump", { opacity: 0.35, duration: 0.8 }, ${r(t6 + 0.5)});
    tl.fromTo("#q", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7 }, ${r(t6 + 3.8)});
    tl.to("#q", { opacity: 0, duration: 0.6 }, ${r(t7 - 0.2)});
    tl.fromTo("#lab2", { opacity: 0 }, { opacity: 1, duration: 0.7 }, ${r(t7 + 0.4)});
    tl.to("#lab2", { opacity: 0, duration: 0.6 }, ${r(dur - 1.2)});`,
    audio: [
      { id: "vo", src: "assets/vo/N02.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("wash", 0.3, 0.3), sfx("creak", t0 + 0.4, 0.18), sfx("bubbles", t1 + 0.4, 0.22),
      sfx("bubbles", t1 + 2.6, 0.16), sfx("boom", t5 - 0.3, 0.18), sfx("wash", t6, 0.2),
      sfx("chime", t6 + 0.8, 0.12), sfx("click-soft", t6 + 3.8, 0.12), sfx("impact-bass-1", t7 + 0.3, 0.14),
    ],
  };
}
