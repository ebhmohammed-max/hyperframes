// AW EP03 N09 — the lines are still being walked on: 2014, 2018, and the floods that climate
// change is bringing. Then the question the film leaves open.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, scrim, plate, glyph, draw, stamp, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N09({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [8, 8], dur, seed: 91 });
  const S = scrim("scrim", 0.82);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 08", stamp: "අද", title: "තවමත් අවදානමේ", t: 0.35 });
  const pl = plate("p1", "assets/plates/plain.jpg", { z: 4, kb: [1.04, 0, 0, 1.14, 0, -12] });
  const g = glyph("hb", GLYPH.hummingbird, { color: P.bone, opacity: 0.5, x: 1100, y: 160, wpx: 620, hpx: 620, z: 12, w: 2.4 });
  const st = stamp("st", "1,000+ · UNCHECKED", { x: 1210, y: 560, size: 26, rot: -7, t: 0, auto: false, color: "#c1663d" });
  return {
    css: `
    ${C.css}
    #shade { position: absolute; inset: 0; z-index: 6; background: linear-gradient(95deg, rgba(13,11,9,0.8) 0%, rgba(13,11,9,0.42) 42%, rgba(13,11,9,0.12) 100%); }
    ${pl.css}${S.css}${g.css}${st.css}${cd.css}
    #yr { position: absolute; left: 118px; top: 176px; z-index: 30; opacity: 0; }
    #yr .y, #trk .y { font: 500 27px/1 "AW Plex Mono"; letter-spacing: 5px; color: #e0895f; }
    #yr .t { font: 600 66px/1.25 "AW Serif"; color: ${P.bone}; margin-top: 14px; max-width: 980px; text-shadow: 0 6px 34px rgba(0,0,0,0.7); }
    #yr .d { font: 500 29px/1.45 "AW Sans"; color: rgba(246,238,218,0.82); margin-top: 12px; max-width: 900px; }
    #trk { position: absolute; left: 118px; top: 176px; z-index: 30; opacity: 0; }
    #trk .y { font: 500 26px/1 "AW Plex Mono"; letter-spacing: 5px; color: ${P.terra}; }
    #trk .t { font: 600 66px/1.25 "AW Serif"; color: ${P.bone}; margin-top: 14px; max-width: 980px; }
    #trk .ln { position: relative; width: 1100px; height: 70px; margin-top: 22px; }
    #trk .ln i { position: absolute; top: 30px; height: 4px; background: ${P.terra}; opacity: 0.95; box-shadow: 0 0 12px rgba(180,82,43,0.55); }
    #trk .ln i:after { content: ""; position: absolute; left: 0; top: -9px; width: 3px; height: 21px; background: ${P.terra}; }
    #q { position: absolute; left: 0; right: 0; top: 250px; z-index: 36; text-align: center; opacity: 0; }
    #q .a { font: 600 84px/1.35 "AW Serif"; color: ${P.bone}; text-shadow: 0 8px 46px rgba(0,0,0,0.8); }
    #q .a em { color: ${P.terra}; font-style: normal; }
    #q .b { font: 500 30px/1.4 "AW Sans"; color: rgba(246,238,218,0.8); margin-top: 20px; }
    ${cp.html}`,
    html: `
    ${pl.html}
    <div id="shade"></div>
    ${S.html}
    ${g.html}
    <div id="yr"><div class="y">2014</div><div class="t">පරිසර ක්‍රියාකාරීන් පිරිසක් මේ භූමියට ඇතුළෙන් ගියා.</div><div class="d">ඔවුන්ගේ පයින් පස්සේ අලුත් ඉරි ඇති වුණා.</div></div>
    <div id="trk"><div class="y">2018</div><div class="t">ට්‍රක් රථයක් මාර්ගයෙන් ඉවත් වෙලා රේඛා මතින් ධාවනය කළා.</div><div class="ln"><i style="left:0;width:0"></i><i style="left:0;width:0;top:44px"></i></div></div>
    ${st.html}
    <div id="q"><div class="a">ලෝකයේ ලොකුම තාරකා විද්‍යා පොත?<br>නැත්නම් <em>ජලය ඉල්ලූ මිනිසුන්ගේ පාඨමාලාව?</em></div><div class="b">ඒ ප්‍රශ්නට උත්තර හොයන්න, අපි තවමත් අහසට නැගලා බලනවා.</div></div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    ${pl.js}
    ${g.js}
    tl.fromTo("#yr", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, 1.2);
    tl.to("#yr", { opacity: 0, y: -14, duration: 0.5 }, 10.4);
    tl.fromTo("#trk", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, 11.6);
    tl.to("#trk .ln i:first-child", { width: 620, duration: 1.4, ease: "power2.inOut" }, 12.4);
    tl.to("#trk .ln i:last-child", { width: 430, duration: 1.1, ease: "power2.inOut" }, 12.9);
    tl.to("#trk", { opacity: 0, y: -14, duration: 0.5 }, 16.0);
    ${st.js}
    tl.fromTo("#st", { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: 0.28, ease: "power3.in" }, 20.4);
    tl.to("#st", { opacity: 0.85, duration: 0.2 }, 20.7);
    tl.to("#st", { opacity: 0, duration: 0.5 }, 26.4);
    ${draw("hb", 17.0, 2.2)}
    tl.to("#hb", { opacity: 0.32, duration: 1.4 }, 26.6);
    tl.fromTo("#q", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 34.6);
    tl.to("#hb", { opacity: 0.14, duration: 1.6 }, 34.6);`,
    audio: [
      { id: "vo", src: "assets/vo/N09.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("whoosh", 1.2, 0.16), sfx("whoosh-short", 11.6, 0.18),
      sfx("impact-bass-2", 20.4, 0.3), sfx("riser", 33.8, 0.14), sfx("whoosh-cinematic", 34.6, 0.2),
    ],
  };
}
