// AW EP03 N01 — the hook: 500 m up, a 93 m hummingbird, and a question.
// Plate + a code-drawn geoglyph + a code-animated map inset. Nothing here is a photograph of a figure.
import { r } from "./lib.mjs";
import { P, chrome, caps, plate, scrim, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N01({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [1, 8], dur, seed: 11 });
  const S = scrim("scrim", 0.66);
  const cp = caps(L, A, { dark: true });
  const g = glyph("hum", GLYPH.hummingbird, { color: "#241a12", opacity: 0.62, x: 690, y: 300, wpx: 760, hpx: 760, z: 22, w: 3.4 });
  return {
    css: `
    ${C.css}
    ${plate("bg", "assets/plates/aerial.jpg", { z: 4, kb: [1.04, 0, 0, 1.16, -12, -18] }).css}
    ${g.css}${S.css}
    #alt { position: absolute; right: 132px; top: 210px; width: 2px; height: 560px; background: rgba(23,19,16,0.35); z-index: 30; }
    #alt .tick { position: absolute; right: 0; width: 14px; height: 1px; background: rgba(23,19,16,0.35); }
    #alt .kn { position: absolute; right: 22px; font: 500 22px/1 "AW Plex Mono"; color: rgba(23,19,16,0.75); letter-spacing: 1px; white-space: nowrap; }
    #alt .cap { position: absolute; right: -6px; top: -46px; font: 500 20px/1 "AW Plex Mono"; letter-spacing: 2px; color: rgba(23,19,16,0.6); white-space: nowrap; }
    #hlab { position: absolute; left: 1500px; top: 560px; z-index: 32; opacity: 0; }
    #hlab .t { font: 500 26px/1 "AW Sans"; letter-spacing: 2px; color: ${P.ink}; background: rgba(246,238,218,0.9); padding: 8px 12px; }
    #hlab .l { position: absolute; right: 100%; top: 50%; width: 120px; height: 1px; background: rgba(23,19,16,0.5); }
    #q { position: absolute; left: 118px; top: 300px; z-index: 34; }
    #q .a { font: 700 150px/1.05 "AW Serif"; color: ${P.bone}; text-shadow: 0 6px 40px rgba(0,0,0,0.5); }
    #q .b { font: 700 150px/1.05 "AW Serif"; color: ${P.terra}; margin-top: -6px; }
    #q .rl { width: 0; height: 4px; background: ${P.terra}; margin-top: 26px; }
    #q .s { font: 500 27px/1.5 "AW Sans"; color: rgba(246,238,218,0.9); margin-top: 26px; opacity: 0; }
    #map { position: absolute; right: 118px; top: 196px; width: 700px; height: 503px; z-index: 36; opacity: 0;
      box-shadow: 0 34px 70px rgba(0,0,0,0.55); background: ${P.paper}; }
    #map img { position: absolute; inset: 0; width: 700px; height: 503px; }
    #map .pin { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: ${P.terra}; box-shadow: 0 0 0 6px rgba(180,82,43,0.28); }
    #map .lm { position: absolute; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: ${P.ink}; }
    #map .lb { position: absolute; font: 600 26px/1 "AW Sans"; color: ${P.ink}; white-space: nowrap; }
    #map .lb small { display: block; font: 500 18px/1 "AW Plex Mono"; letter-spacing: 1px; color: ${P.ink2}; margin-top: 6px; }
    #map .km { position: absolute; font: 500 22px/1 "AW Plex Mono"; letter-spacing: 1px; color: ${P.terra2}; white-space: nowrap; }
    #map .ttl { position: absolute; left: 22px; top: 18px; font: 500 19px/1 "AW Plex Mono"; letter-spacing: 2px; color: rgba(23,19,16,0.65); }
    #tag { position: absolute; left: 118px; top: 726px; z-index: 36; opacity: 0; background: ${P.paper}; color: ${P.ink};
      padding: 16px 22px; font: 600 30px/1.3 "AW Sans"; box-shadow: 0 18px 44px rgba(0,0,0,0.45); transform: rotate(-1.2deg); }
    #tag small { display: block; font: 500 19px/1 "AW Plex Mono"; letter-spacing: 2px; color: ${P.terra2}; margin-bottom: 6px; }
    `,
    html: `
    ${plate("bg", "assets/plates/aerial.jpg").html}
    <div id="alt"><div class="cap">ALTITUDE</div></div>
    ${S.html}
    ${g.html}
    <div id="hlab"><div class="l"></div><div class="t">මීටර් 93</div></div>
    <div id="q"><div class="a">කවුද?</div><div class="b">ඇයි?</div><div class="rl"></div><div class="s">වසර දෙදහසකට පසුවත් පැහැදිලි උත්තරක් නෑ.</div></div>
    <div id="map">
      <img src="assets/look/peru-s.png" alt="">
      <div class="ttl">PERU · 14.99° S 74.94° W</div>
      <div class="lm" style="left: 213px; top: 59px"></div>
      <div class="lb" style="left: 232px; top: 46px">ලීමා<small>LIMA</small></div>
      <div class="pin" id="mpin" style="left: 326px; top: 223px"></div>
      <div class="lb" style="left: 348px; top: 208px">නාස්කා<small>NAZCA</small></div>
      <div class="km" style="left: 268px; top: 150px">කිලෝමීටර් 400</div>
    </div>
    <div id="tag"><small>UNESCO · 1994</small>ලෝක උරුමයක් බවට පත් වුණා</div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${plate("bg", "assets/plates/aerial.jpg").js}
    ${cp.js}
    // altimeter ticks count up to 500 m
    { const a = document.querySelector("#alt");
      for (let i = 0; i <= 10; i++) { const t = document.createElement("div"); t.className = "tick"; t.style.top = (i * 56) + "px"; a.appendChild(t);
        const k = document.createElement("div"); k.className = "kn"; k.style.top = (i * 56 - 11) + "px"; k.textContent = i * 50; a.appendChild(k); } }
    tl.fromTo("#alt", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.6);
    tl.fromTo("#alt .kn", { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.06 }, 0.7);
    tl.fromTo("#alt .kn", { color: "rgba(23,19,16,0.75)" }, { color: "rgba(180,82,43,1)", duration: 0.2, stagger: 0.06 }, 1.2);
    // the figure draws itself
    ${g.js}
    ${draw("hum", 2.0, 2.6)}
    tl.fromTo("#hlab", { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, 4.3);
    tl.to("#hum", { opacity: 0.34, duration: 0.8 }, 7.4);
    // the question
    tl.fromTo("#q .a", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 7.8);
    tl.fromTo("#q .b", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 8.5);
    tl.fromTo("#q .rl", { width: 0 }, { width: 320, duration: 0.7, ease: "power2.inOut" }, 9.1);
    tl.fromTo("#q .s", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 9.8);
    tl.to("#q", { opacity: 0, duration: 0.5 }, 15.2);
    // map inset: Nazca in Peru, 400 km south of Lima
    tl.fromTo("#map", { opacity: 0, y: 22, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" }, 16.0);
    tl.fromTo("#mpin", { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2.4)" }, 18.2);
    tl.fromTo("#map .lb", { opacity: 0, x: 8 }, { opacity: 1, x: 0, duration: 0.45, stagger: 0.18 }, 18.5);
    tl.fromTo("#map .km", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 19.4);
    tl.to("#map", { opacity: 0, y: -16, duration: 0.5 }, 26.6);
    // the tag
    tl.fromTo("#tag", { opacity: 0, y: 18, rotate: 1 }, { opacity: 1, y: 0, rotate: -1.2, duration: 0.5, ease: "power3.out" }, 27.2);
    tl.to("#tag", { opacity: 0, y: -12, duration: 0.45 }, 33.4);
    tl.to("#hum", { opacity: 0.72, duration: 1.2 }, 34.0);
    tl.to("#bg img", { scale: 1.24, duration: 4.2, ease: "power1.in" }, 34.2);`,
    audio: [
      { id: "vo", src: "assets/vo/N01.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh", 0.7, 0.22), sfx("click-soft", 1.1, 0.16), sfx("pop", 2.2, 0.22),
      sfx("whoosh-short", 7.9, 0.2), sfx("impact-bass-1", 8.6, 0.18), sfx("whoosh-short", 16.1, 0.2),
      sfx("pop", 18.3, 0.2), sfx("impact-bass-2", 27.3, 0.16),
    ],
  };
}
