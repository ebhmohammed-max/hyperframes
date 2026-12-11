// AW EP03 — end card: the question left open, the mark, the sources.
import { r } from "./lib.mjs";
import { P, chrome, sfx } from "./base.mjs";

export default function END({ dur = 14 }) {
  const C = chrome({ chapter: [8, 8], dark: true, dur, seed: 5 });
  return {
    css: `
    ${C.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 50% 42%, #241c15 0%, #0d0b09 72%); }
    #q { position: absolute; left: 0; right: 0; top: 250px; z-index: 20; text-align: center; }
    #q .a { font: 700 92px/1.16 "AW Serif"; color: ${P.bone}; }
    #q .b { font: 500 34px/1.6 "AW Serif"; font-style: italic; color: rgba(246,238,218,0.72); margin-top: 20px; }
    #mk { position: absolute; left: 0; right: 0; top: 560px; z-index: 20; text-align: center; }
    #mk .m { font: 500 27px/1 "AW Sans"; letter-spacing: 5px; color: ${P.terra}; }
    #mk .t { font: 700 58px/1.2 "AW Serif"; color: ${P.bone}; margin-top: 16px; }
    #src { position: absolute; left: 300px; right: 300px; bottom: 96px; z-index: 20; text-align: center; }
    #src .h { font: 500 19px/1 "AW Plex Mono"; letter-spacing: 3px; color: rgba(246,238,218,0.45); }
    #src .s { font: 400 21px/1.7 "AW Sans"; color: rgba(246,238,218,0.62); margin-top: 12px; }
    #fade { position: absolute; inset: 0; z-index: 80; background: #000; opacity: 0; }`,
    html: `
    <div id="bg"></div>
    <div id="q"><div class="a">මොකක්ද මේ?</div><div class="b">ලෝකයේ ලොකුම තාරකා විද්‍යා පොත — නැත්නම් ජලය ඉල්ලූ මිනිසුන්ගේ පාඨමාලාව?</div></div>
    <div id="mk"><div class="m">අනාවරණය</div><div class="t">තවත් කතාංග</div></div>
    <div id="src"><div class="h">මූලාශ්‍ර</div><div class="s">UNESCO World Heritage List 700 · PNAS 2024 · Yamagata University Institute of Nazca · National Geographic History 2026 · Wikipedia</div></div>
    <div id="fade"></div>
    ${C.html}`,
    js: `
    ${C.js}
    tl.fromTo("#q .a", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.5);
    tl.fromTo("#q .b", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 1.1);
    tl.fromTo("#mk .m", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.2);
    tl.fromTo("#mk .t", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, 2.5);
    tl.fromTo("#src", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 3.2);
    tl.to("#fade", { opacity: 1, duration: 1.6, ease: "power1.in" }, ${dur - 2.0});`,
    audio: [
      { id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(dur - 0.02), vol: 0.3, mstart: 0 },
      sfx("impact-bass-2", 0.6, 0.2), sfx("whoosh-cinematic", 0.3, 0.16), sfx("riser", 0.9, 0.07),
    ],
  };
}
