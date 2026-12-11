// AW LOOK v3 — "the archaeological record": a paper-and-ink editorial film language for අනාවරණය.
// Proof reel on the EP02 hook (N01 lines 0–5, 48 s): hero numerals, an object mockup with callouts, a map
// rendered from real coastlines and zoomed in code, a document mockup typed in code, a stamp, a year strip.
//   node film/look.mjs   → film/LOOK/ (index.html + compositions/look.html + _still.html)
// The image assets (paper, specimen photos) are generated once and live in shared/look/; the map is drawn by
// tools/mapimg.py from Natural Earth land polygons. Everything that moves or says something is code.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, scene, index, sfx, FONTS, grain, rng } from "./lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = 48;
const LINES = (await import("../script/lines.json", { with: { type: "json" } })).default.filter((l) => l.clip === "N01").slice(0, 6);
const A = (await import("../narration/align.json", { with: { type: "json" } })).default.N01.lines;
const TAG = { F: ["සටහන් වූ කරුණ", "#c9a962", "#8a6d2f"], C: ["විද්වතාගේ අදහස", "#c1663d", "#a8452a"], T: ["කතාව හෝ විශ්වාසය", "#8ea872", "#5f7a48"], R: ["පරීක්ෂණයෙන්", "#b8ab96", "#7a6d5a"], O: ["අපේ තක්සේරුව", "#6fb3ad", "#2f7f79"] };

// ── fonts: the film's Sinhala faces + two Latin faces for the editorial layer
const FF = (fam, file, w, style = "normal") => `@font-face{font-family:"${fam}";src:url("assets/fonts/${file}");font-weight:${w};font-style:${style};font-display:block;}`;
const FONTS3 = [
  FONTS.serif, FONTS.sans, FONTS.oswald,
  ...[500, 600, 700].flatMap((w) => [FF("AW Cormorant", `cormorant-garamond-latin-${w}-normal.woff2`, w), FF("AW Cormorant", `cormorant-garamond-latin-${w}-italic.woff2`, w, "italic")]),
  ...[400, 500, 600].flatMap((w) => [FF("AW Plex Mono", `ibm-plex-mono-latin-${w}-normal.woff2`, w), FF("AW Plex Mono", `ibm-plex-mono-latin-${w}-italic.woff2`, w, "italic")]),
].join("\n    ");

// ── the map projection (constants written by tools/mapimg.py)
const M = { lon0: 24, lat1: 44, cos: 0.803857, k: 129.185 };
const mp = (lon, lat) => [r((lon - M.lon0) * M.cos * M.k), r((M.lat1 - lat) * M.k)];
const SITE = mp(38.922, 37.223);
const S0 = 1920 / 2700, TOP = -60; // fit scale and vertical offset of the map sheet
const wide = (name, lon, lat, kind) => { const [x, y] = mp(lon, lat); return `<div class="ml ${kind}" style="left:${x}px;top:${y}px">${name}</div>`; };

const G = grain("g", D, rng(3), { opacity: 0.13 });
const P = { paper: "#ece3d1", ink: "#1a1612", ink2: "#5a4e3e", terra: "#b4522b", bone: "#f2e8d5", night: "#0b0908" };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const css = `    ${FONTS3}
    ${G.css}
    #root { background: ${P.night}; }
    .sc { position: absolute; inset: 0; opacity: 0; }
    .bg { position: absolute; inset: 0; background-size: cover; background-position: center; }
    #s-hero .bg { background-image: url(assets/plates/001.jpg); }
    #s-pillar .bg { background-image: url(assets/look/pillar.jpg); }
    #s-plate .bg { background-image: url(assets/plates/002.jpg); }
    #s-map .bg { background-image: url(assets/look/paper.jpg); }
    #s-doc .bg { background: #221b15; }
    .shade { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, rgba(11,9,8,0.25) 0%, rgba(11,9,8,0.72) 100%); }
    #hero-num { position: absolute; left: 150px; top: 250px; font: 600 420px/1 "AW Cormorant"; letter-spacing: -0.02em; color: ${P.bone}; opacity: 0; }
    #hero-kick { position: absolute; left: 158px; top: 196px; font: 600 30px/1 "AW Sans"; letter-spacing: 6px; color: ${P.terra}; opacity: 0; }
    #hero-list { position: absolute; left: 158px; top: 742px; display: flex; gap: 44px; opacity: 0; }
    #hero-list span { position: relative; font: 500 42px/1 "AW Sans"; color: ${P.bone}; opacity: 0; }
    #hero-strike { position: absolute; left: 158px; top: 772px; height: 4px; width: 0; background: ${P.terra}; opacity: 0; }
    #hero-sub { position: absolute; left: 158px; top: 860px; font: 500 30px/1.4 "AW Sans"; color: rgba(242,232,213,0.72); opacity: 0; }
    .cb { position: absolute; left: 150px; bottom: 88px; width: 1560px; opacity: 0; }
    .tag { display: flex; align-items: center; gap: 14px; margin: 0 0 14px 6px; }
    .tag i { width: 12px; height: 12px; display: block; }
    .tag b { font: 600 26px/1 "AW Sans"; letter-spacing: 2px; }
    .cap { font: 500 46px/1.45 "AW Sans"; }
    .cap.dark { color: #fff; text-shadow: 0 2px 14px rgba(0,0,0,0.92), 0 0 2px rgba(0,0,0,0.8); }
    .cap.light { color: ${P.ink}; }
    .mono { font-family: "AW Plex Mono"; }
    .serif { font-family: "AW Serif"; }
    .callout { position: absolute; opacity: 0; }
    .callout .ln { position: absolute; background: rgba(242,232,213,0.8); }
    .callout .dt { position: absolute; width: 10px; height: 10px; border-radius: 50%; background: ${P.terra}; box-shadow: 0 0 0 3px rgba(11,9,8,0.6); }
    .callout .lb { position: absolute; left: 196px; top: -22px; white-space: nowrap; font: 500 28px/1.3 "AW Sans"; color: ${P.bone}; }
    .callout.left .lb { left: auto; right: 26px; top: 440px; text-align: right; }
    .callout .lb small { display: block; font: 500 22px/1.3 "AW Plex Mono"; color: rgba(242,232,213,0.7); letter-spacing: 1px; }
    #pill-w { position: absolute; left: 150px; top: 150px; opacity: 0; }
    #pill-w .n { font: 600 170px/1 "AW Cormorant"; color: ${P.bone}; }
    #pill-w .u { font: 600 44px/1 "AW Sans"; color: ${P.terra}; margin-left: 12px; }
    #pill-w .s { font: 500 28px/1.4 "AW Sans"; color: rgba(242,232,213,0.72); margin-top: 10px; }
    #pill-sweep { position: absolute; top: -100px; bottom: -100px; width: 520px; left: -600px; background: linear-gradient(90deg, rgba(255,248,232,0) 0%, rgba(255,248,232,0.28) 50%, rgba(255,248,232,0) 100%); mix-blend-mode: soft-light; }
    #map-wrap { position: absolute; left: 0; top: ${TOP}px; width: 2700px; height: 1938px; transform-origin: ${SITE[0]}px ${SITE[1]}px; }
    #map-wrap img { position: absolute; inset: 0; width: 2700px; height: 1938px; }
    .ml { position: absolute; transform: translate(-50%, -50%); white-space: nowrap; opacity: 0; }
    .ml.sea { font: 400 40px/1 "AW Serif"; letter-spacing: 10px; color: #5b6d69; }
    .ml.land { font: 600 48px/1 "AW Sans"; letter-spacing: 8px; color: rgba(90,78,62,0.85); }
    .ml.isle { font: 500 30px/1 "AW Sans"; letter-spacing: 4px; color: rgba(90,78,62,0.8); }
    .ml sup { font: 500 20px/1 "AW Plex Mono"; letter-spacing: 2px; color: rgba(90,78,62,0.7); display: block; margin-bottom: 4px; }
    #map-ov { position: absolute; inset: 0; opacity: 0; }
    #site-dot { position: absolute; left: 1180px; top: 600px; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; background: ${P.terra}; box-shadow: 0 0 0 6px rgba(180,82,43,0.25); }
    .ring { position: absolute; left: 1180px; top: 600px; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; border: 2px solid ${P.terra}; opacity: 0; }
    #site-lb { position: absolute; left: 1180px; top: 600px; margin: -212px 0 0 -10px; opacity: 0; }
    #site-lb .t { font: 700 60px/1.1 "AW Serif"; color: ${P.ink}; white-space: nowrap; }
    #site-lb .c { font: 500 24px/1.5 "AW Plex Mono"; color: ${P.ink2}; letter-spacing: 1px; margin-top: 6px; }
    #site-lb .d { font: 500 28px/1.4 "AW Sans"; color: ${P.ink2}; margin-top: 8px; white-space: nowrap; }
    #site-lb .d i { display: inline-block; width: 28px; height: 3px; background: ${P.terra}; margin: 0 10px 6px 0; }
    #region-lb { position: absolute; left: 150px; top: 150px; opacity: 0; }
    #region-lb .a { font: 500 24px/1.4 "AW Plex Mono"; letter-spacing: 3px; color: ${P.ink2}; }
    #region-lb .b { font: 700 40px/1.3 "AW Serif"; color: ${P.ink}; margin-top: 4px; }
    #scale { position: absolute; right: 150px; bottom: 210px; opacity: 0; }
    #scale .bar { height: 3px; background: ${P.ink}; width: 83px; position: relative; }
    #scale .bar::before, #scale .bar::after { content: ""; position: absolute; top: -7px; width: 3px; height: 17px; background: ${P.ink}; }
    #scale .bar::before { left: 0; } #scale .bar::after { right: 0; }
    #scale .t { font: 500 24px/1 "AW Plex Mono"; color: ${P.ink2}; margin-top: 12px; letter-spacing: 1px; }
    #oldest { position: absolute; right: 150px; top: 648px; opacity: 0; }
    #oldest .box { display: inline-block; padding: 14px 22px; background: ${P.ink}; color: ${P.bone}; font: 500 28px/1.4 "AW Sans"; white-space: nowrap; }
    #oldest .box b { color: #e2b48a; font-weight: 600; }
    .paper-tag { position: absolute; left: 150px; top: 300px; background: ${P.paper}; color: ${P.ink}; padding: 22px 30px 24px; font: 700 42px/1.2 "AW Serif"; box-shadow: 0 24px 60px rgba(0,0,0,0.55); transform: rotate(-2deg); opacity: 0; }
    .paper-tag small { display: block; font: 500 22px/1.3 "AW Plex Mono"; color: ${P.ink2}; letter-spacing: 2px; margin-top: 8px; }
    .corner { position: absolute; width: 46px; height: 46px; border: 3px solid ${P.terra}; opacity: 0; }
    #doc { position: absolute; left: 220px; top: 54px; width: 1480px; height: 760px; background: url(assets/look/paper.jpg) center/cover; box-shadow: 0 40px 90px rgba(0,0,0,0.7), 0 4px 14px rgba(0,0,0,0.5); transform: rotate(-1.2deg); }
    #doc .in { position: absolute; inset: 56px 80px; color: ${P.ink}; }
    #doc .hd { font: 500 22px/1.5 "AW Plex Mono"; letter-spacing: 2px; color: ${P.ink2}; }
    #doc .rule { height: 2px; background: ${P.ink}; margin: 18px 0 26px; transform-origin: 0 50%; }
    #doc .yr { position: absolute; left: 80px; top: 108px; font: 600 190px/1 "AW Cormorant"; color: ${P.terra}; }
    #doc .ttl { position: absolute; left: 80px; top: 322px; font: 700 54px/1.2 "AW Serif"; color: ${P.ink}; }
    #doc .ttl small { display: block; font: 500 22px/1.4 "AW Plex Mono"; letter-spacing: 3px; color: ${P.ink2}; margin-top: 8px; }
    #doc .fld { position: absolute; left: 760px; top: 118px; width: 620px; }
    #doc .fld .row { margin-bottom: 20px; }
    #doc .fld .k { font: 500 22px/1.3 "AW Plex Mono"; letter-spacing: 2px; color: ${P.ink2}; }
    #doc .fld .v { font: 600 34px/1.3 "AW Sans"; color: ${P.ink}; margin-top: 4px; }
    #doc .typed { display: inline-block; clip-path: inset(0 100% 0 0); }
    #doc .assess { position: absolute; left: 80px; top: 450px; width: 1320px; border-top: 2px solid rgba(26,22,18,0.35); padding-top: 24px; }
    #doc .assess .v { font: 600 40px/1.3 "AW Sans"; color: ${P.ink}; }
    #doc .assess .si { font: 600 36px/1.4 "AW Sans"; color: ${P.terra}; margin-top: 10px; }
    #stamp { position: absolute; right: 90px; bottom: 40px; padding: 10px 26px 12px; border: 5px double #a33a2a; color: #a33a2a; font: 700 48px/1.1 "AW Serif"; transform: rotate(-9deg); opacity: 0; mix-blend-mode: multiply; }
    #stamp small { display: block; font: 500 18px/1.2 "AW Plex Mono"; letter-spacing: 4px; text-align: center; margin-top: 6px; }
    #s-years .y { position: absolute; top: 380px; font: 600 230px/1 "AW Cormorant"; color: ${P.bone}; opacity: 0; }
    #s-years .ticks { position: absolute; left: 760px; top: 520px; width: 400px; height: 60px; }
    #s-years .ticks i { position: absolute; top: 20px; width: 3px; height: 24px; background: rgba(242,232,213,0.3); }
    #s-years .lbl { position: absolute; left: 760px; top: 590px; width: 400px; text-align: center; font: 500 30px/1.3 "AW Sans"; color: rgba(242,232,213,0.7); opacity: 0; }
    #wipe { position: absolute; inset: 0; background: url(assets/look/paper.jpg) center/cover; box-shadow: -60px 0 120px rgba(0,0,0,0.6); transform: translateX(1920px); }
    #fade { position: absolute; inset: 0; background: ${P.night}; opacity: 0; }
    #bar { position: absolute; left: 150px; top: 60px; display: flex; align-items: center; gap: 18px; opacity: 0; }
    #bar .m { width: 34px; height: 34px; border-radius: 50%; border: 2px solid ${P.bone}; position: relative; }
    #bar .m::after { content: ""; position: absolute; left: 9px; top: 9px; width: 12px; height: 12px; border-radius: 50%; background: ${P.bone}; }
    #bar .t { font: 600 26px/1 "AW Sans"; letter-spacing: 5px; color: ${P.bone}; }
`;

// captions + tags, one per narration line (light/dark by scene)
const CAPS = LINES.map((l, i) => {
  const dark = i !== 2, t = TAG[l.tag] || TAG.F;
  return `<div class="cb" id="cb${i}"><div class="tag" style="color:${dark ? t[1] : t[2]}"><i style="background:${dark ? t[1] : t[2]}"></i><b>${t[0]}</b></div><div class="cap ${dark ? "dark" : "light"}">${esc(l.cap)}</div></div>`;
}).join("\n");

const html = `<div id="g" data-layout-ignore></div>
<div class="sc" id="s-hero"><div class="bg" id="hero-bg"></div><div class="shade"></div>
  <div id="hero-kick">ක්‍රිස්තු පූර්ව</div><div id="hero-num">9600</div>
  <div id="hero-list"><span>ගොවිතැන</span><span>මැටි භාජන</span><span>ලෝහ</span><span>රෝඩය</span><span>ලිවීම</span></div>
  <div id="hero-strike"></div></div>
<div class="sc" id="s-pillar"><div class="bg" id="pill-bg"></div><div class="shade" style="background:radial-gradient(ellipse at 50% 50%, rgba(11,9,8,0) 30%, rgba(11,9,8,0.5) 100%)"></div><div id="pill-sweep"></div>
  <div id="pill-w"><span class="n">20</span><span class="u">ටොන්</span><div class="s">එක් කුළුණක බර · උස මීටර් 3–5.5</div></div>
  <div class="callout" id="co-h"><div class="ln" style="left:0;top:0;width:170px;height:2px"></div><div class="dt" style="left:165px;top:-4px"></div><div class="lb">අත් · අත්පටි<small>ARMS · HANDS · BELT</small></div></div>
  <div class="callout" id="co-f"><div class="ln" id="co-f-d" style="left:0;top:0;width:124px;height:2px;transform-origin:0 50%;transform:rotate(-50deg)"></div><div class="ln" id="co-f-h" style="left:80px;top:-95px;width:60px;height:2px"></div><div class="dt" style="left:-4px;top:-4px"></div><div class="lb" style="left:150px;top:-118px">නරියෝ<small>FOXES</small></div></div>
  <div class="callout left" id="co-t"><div class="ln" style="left:0;top:0;width:2px;height:940px"></div><div class="dt" style="left:-4px;top:0"></div><div class="dt" style="left:-4px;top:932px"></div><div class="lb">මීටර් 3–5.5<small>HEIGHT</small></div></div></div>
<div class="sc" id="s-map"><div class="bg"></div>
  <div id="map-wrap"><img src="assets/look/map.jpg" alt="">
    ${wide("කළු මුහුද", 34.5, 42.6, "sea")}${wide("මධ්‍යධරණී මුහුද", 29.3, 33.6, "sea")}${wide("තුර්කිය", 33.0, 39.4, "land")}${wide("සිරියා", 37.2, 35.2, "land")}${wide("ඉරාකය", 42.6, 33.2, "land")}${wide("ඉරානය", 47.6, 36.6, "land")}${wide("සයිප්‍රසය", 33.25, 35.15, "isle")}</div>
  <div id="map-ov"><div id="region-lb"><div class="a">TÜRKİYE · ŞANLIURFA</div><div class="b">තුර්කිය · ෂන්ලියුර්ෆා පළාත</div></div>
    <div class="ring" id="ring1"></div><div class="ring" id="ring2"></div><div id="site-dot"></div>
    <div id="site-lb"><div class="t">ගොබක්ලි තේපේ</div><div class="c">37.22° N · 38.92° E</div><div class="d"><i></i>ෂන්ලියුර්ෆා නගරයට කිලෝමීටර් 15 ක් ඊසාන දෙසින්</div></div>
    <div id="oldest"><div class="box"><b>ක්‍රි.පූ. 9600</b> — ලොව පැරණිම ගල් නිර්මාණ අතුරින් එකක්</div></div>
    <div id="scale"><div class="bar"></div><div class="t">100 km</div></div></div></div>
<div class="sc" id="s-plate"><div class="bg" id="plate-bg"></div><div class="shade" style="background:linear-gradient(180deg, rgba(11,9,8,0.1) 0%, rgba(11,9,8,0.55) 100%)"></div>
  <div class="paper-tag" id="ptag">කුඩා ගොවි පවුලක්<small>THE FAMILY THAT PLOUGHED THE HILL</small></div>
  <div class="corner" id="c1" style="left:600px;top:280px;border-right:0;border-bottom:0"></div><div class="corner" id="c2" style="left:1580px;top:280px;border-left:0;border-bottom:0"></div><div class="corner" id="c3" style="left:600px;top:640px;border-right:0;border-top:0"></div><div class="corner" id="c4" style="left:1580px;top:640px;border-left:0;border-top:0"></div></div>
<div class="sc" id="s-doc"><div class="bg"></div>
  <div id="doc"><div class="in">
    <div class="hd">İSTANBUL ÜNİVERSİTESİ · UNIVERSITY OF CHICAGO — JOINT SURVEY</div><div class="rule" id="doc-rule"></div>
    <div class="yr" id="doc-yr">1963</div>
    <div class="ttl" id="doc-ttl">අඩවි වාර්තාව<small>SITE RECORD · ÖRENCİK</small></div>
    <div class="fld">
      <div class="row"><div class="k">LOCATION</div><div class="v"><span class="typed" id="f1">ඔරෙන්ජික් · ෂන්ලියුර්ෆා</span></div></div>
      <div class="row"><div class="k">FEATURE</div><div class="v"><span class="typed" id="f2">හුණුගල් කුළුණු උඩ පැති</span></div></div>
      <div class="row"><div class="k">SURVEY</div><div class="v"><span class="typed" id="f3">1963 · මූලික ඃඳහන</span></div></div>
    </div>
    <div class="assess"><div class="k" style="font:500 22px/1.3 'AW Plex Mono';letter-spacing:2px;color:#5a4e3e">ASSESSMENT</div><div class="v"><span class="typed" id="f4">Medieval Islamic cemetery</span></div><div class="si"><span class="typed" id="f5">මධ්‍යකාලීන ඉස්ලාමීය සුසාන භූමියක්</span></div></div>
    <div id="stamp">සුසාන භූමිය<small>RECORDED · 1963</small></div>
  </div></div></div>
<div class="sc" id="s-years"><div class="y" id="y1" style="left:250px">1963</div><div class="y" id="y2" style="left:1230px">1994</div><div class="ticks" id="ticks">${Array.from({ length: 31 }, (_, i) => `<i style="left:${i * 13.2}px"></i>`).join("")}</div><div class="lbl" id="ylbl">තිස් අවුරුදු තිස්හමාරයක් · කිසිම ප්‍රශ්නයක් නැත</div></div>
<div id="wipe"></div><div id="fade"></div>
${CAPS}
<div id="bar"><div class="m"></div><div class="t">අනාවරණය</div></div>`;

const T = A.map((l) => [l.a0, l.a1]);
const ph = (i, j) => A[i].ph[j][0];
const js = `${G.js}
  // ── HERO
  tl.set("#s-hero", { opacity: 1 }, 0);
  tl.fromTo("#hero-bg", { scale: 1.1 }, { scale: 1.0, duration: 9.6, ease: "none" }, 0);
  tl.fromTo("#hero-kick", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, ${ph(0, 0)});
  tl.fromTo("#hero-num", { opacity: 0, scale: 1.08, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: "power3.out" }, ${ph(0, 0)});
  tl.set("#hero-list", { opacity: 1 }, ${ph(0, 1)});
  ${[1, 2, 3, 4, 5].map((j) => `tl.fromTo("#hero-list span:nth-child(${j})", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${ph(0, j)});`).join("\n  ")}
  tl.fromTo("#hero-strike", { opacity: 0, width: 0 }, { opacity: 1, width: 1000, duration: 0.9, ease: "power2.inOut" }, ${ph(0, 6)});
  tl.to("#hero-list span", { opacity: 0.45, duration: 0.6 }, ${ph(0, 6) + 0.3});
  tl.to("#s-hero", { opacity: 0, duration: 0.35 }, ${T[0][1] + 0.3});
  // ── PILLAR (object mockup)
  tl.set("#s-pillar", { opacity: 1 }, ${T[1][0] - 0.05});
  tl.fromTo("#pill-bg", { scale: 1.0 }, { scale: 1.07, duration: 8.6, ease: "none" }, ${T[1][0]});
  tl.fromTo("#pill-w", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${ph(1, 1)});
  tl.fromTo("#co-h", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${ph(1, 3)});
  tl.fromTo("#co-h .ln", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.out" }, ${ph(1, 3)});
  tl.set("#co-h", { left: 1102, top: 534 }, 0);
  tl.fromTo("#co-f", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${ph(1, 3) + 0.5});
  tl.fromTo("#co-f-d", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, ${ph(1, 3) + 0.5});
  tl.fromTo("#co-f-h", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, ${ph(1, 3) + 0.85});
  tl.set("#co-f", { left: 1102, top: 900 }, 0);
  tl.fromTo("#co-t", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${ph(1, 2)});
  tl.fromTo("#co-t .ln", { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.9, ease: "power2.inOut" }, ${ph(1, 2)});
  tl.set("#co-t", { left: 690, top: 84 }, 0);
  tl.fromTo("#pill-sweep", { left: -600 }, { left: 1920, duration: 1.8, ease: "power1.inOut" }, ${ph(1, 3)});
  tl.to("#s-pillar", { opacity: 0, duration: 0.3 }, ${T[1][1] + 0.45});
  // ── MAP
  tl.fromTo("#wipe", { x: 1920 }, { x: 0, duration: 0.45, ease: "power2.in" }, ${T[1][1] + 0.5});
  tl.set("#s-map", { opacity: 1 }, ${T[1][1] + 0.95});
  tl.to("#wipe", { x: -1920, duration: 0.5, ease: "power2.out" }, ${T[1][1] + 0.97});
  // transform-origin is the site itself, so the sheet must be shifted by -O*(1-s) to sit flush at the fit scale
  tl.set("#map-wrap", { scale: ${r(S0)}, x: ${r(-SITE[0] * (1 - S0))}, y: ${r(-SITE[1] * (1 - S0))} }, 0);
  tl.to(".ml", { opacity: 1, duration: 0.5, stagger: 0.07 }, ${T[1][1] + 1.1});
  tl.fromTo("#map-wrap", { scale: ${r(S0)} }, { scale: 1.6, duration: 3.2, ease: "power2.inOut" }, ${ph(2, 0) + 0.1});
  // the site sits at O + T, so T lands it on the (1180,600) anchor where the dot and label live
  tl.to("#map-wrap", { x: ${r(1180 - SITE[0])}, y: ${r(600 - SITE[1])}, duration: 3.2, ease: "power2.inOut" }, ${ph(2, 0) + 0.1});
  tl.to(".ml", { opacity: 0, duration: 0.5 }, ${ph(2, 0) + 0.45});
  tl.set("#map-ov", { opacity: 1 }, ${ph(2, 1)});
  tl.fromTo("#region-lb", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, ${ph(2, 1) + 1.2});
  tl.fromTo("#site-dot", { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, ${ph(2, 1) + 0.9});
  tl.fromTo("#ring1", { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 5, duration: 1.6, ease: "power2.out" }, ${ph(2, 1) + 0.9});
  tl.fromTo("#ring2", { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 5, duration: 1.6, ease: "power2.out" }, ${ph(2, 1) + 1.4});
  tl.fromTo("#site-lb", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, ${ph(2, 1) + 1.0});
  tl.fromTo("#scale", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${ph(2, 0) + 0.3});
  tl.to("#scale .bar", { width: 186, duration: 3.2, ease: "power2.inOut" }, ${ph(2, 0) + 0.1});
  tl.fromTo("#oldest", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, ${ph(2, 2)});
  tl.to("#s-map", { opacity: 0, duration: 0.3 }, ${T[2][1] + 0.35});
  // ── PLATE
  tl.set("#s-plate", { opacity: 1 }, ${T[2][1] + 0.65});
  tl.fromTo("#plate-bg", { scale: 1.0 }, { scale: 1.06, duration: 9, ease: "none" }, ${T[2][1] + 0.65});
  tl.fromTo("#ptag", { opacity: 0, x: -60, rotate: -6 }, { opacity: 1, x: 0, rotate: -2, duration: 0.6, ease: "power3.out" }, ${ph(3, 1)});
  ${[1, 2, 3, 4].map((c) => `tl.fromTo("#c${c}", { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, ${r(ph(3, 3) + 0.1 * c)});`).join("\n  ")}
  tl.to("#s-plate", { opacity: 0, duration: 0.3 }, ${T[3][1] + 0.4});
  // ── DOCUMENT
  tl.fromTo("#wipe", { x: 1920 }, { x: 0, duration: 0.45, ease: "power2.in" }, ${T[3][1] + 0.45});
  tl.set("#s-doc", { opacity: 1 }, ${T[3][1] + 0.9});
  tl.to("#wipe", { x: -1920, duration: 0.5, ease: "power2.out" }, ${T[3][1] + 0.92});
  tl.fromTo("#doc", { opacity: 0, x: 140 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ${T[3][1] + 0.95});
  tl.fromTo("#doc-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power2.out" }, ${ph(4, 0) + 0.2});
  tl.fromTo("#doc-yr", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, ${ph(4, 0) + 0.3});
  tl.fromTo("#doc-ttl", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${ph(4, 0) + 0.6});
  ${["f1", "f2", "f3"].map((f, i) => `tl.to("#${f}", { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "none" }, ${ph(4, 0) + 1.3 + i * 0.75});`).join("\n  ")}
  tl.to("#f4", { clipPath: "inset(0 0% 0 0)", duration: 1.0, ease: "none" }, ${ph(4, 2)});
  tl.to("#f5", { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "none" }, ${ph(4, 2) + 0.5});
  tl.fromTo("#stamp", { opacity: 0, scale: 1.7 }, { opacity: 0.92, scale: 1, duration: 0.3, ease: "power4.in" }, ${ph(4, 2) + 1.9});
  tl.to("#s-doc", { opacity: 0, duration: 0.4 }, ${T[4][1] + 0.3});
  // ── YEARS
  tl.set("#s-years", { opacity: 1 }, ${T[4][1] + 0.7});
  tl.fromTo("#y1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, ${T[4][1] + 0.75});
  tl.fromTo("#y2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, ${ph(5, 1)});
  tl.to("#ticks i", { backgroundColor: "#b4522b", duration: 0.2, stagger: 0.065 }, ${ph(5, 1) - 1.6});
  tl.fromTo("#ylbl", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${ph(5, 1) + 0.2});
  tl.to("#fade", { opacity: 1, duration: 0.6 }, 47.4);
  // ── captions + tags
  ${LINES.map((l, i) => `tl.fromTo("#cb${i}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, ${r(A[i].a0 - 0.1)});
  tl.to("#cb${i}", { opacity: 0, duration: 0.25 }, ${r(A[i].a1 + 0.35)});`).join("\n  ")}
  tl.fromTo("#bar", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.6);
  tl.to("#bar", { opacity: 0, duration: 0.3 }, ${T[1][1] + 0.5});
  tl.to("#bar", { opacity: 1, duration: 0.4 }, ${T[2][1] + 0.65});
`;

const audio = [{ id: "vo", src: "assets/vo/N01.mp3", start: 0, dur: D, vol: 1 }];
const fx = [["impact-bass-1", ph(0, 0), 0.5], ["click-soft", ph(0, 1), 0.15], ["click-soft", ph(0, 2), 0.15], ["click-soft", ph(0, 3), 0.15], ["click-soft", ph(0, 4), 0.15], ["click-soft", ph(0, 5), 0.15], ["whoosh-short", ph(0, 6), 0.3],
  ["impact-bass-2", T[1][0], 0.35], ["pop", ph(1, 1), 0.25], ["pop", ph(1, 2), 0.25], ["whoosh-short", ph(1, 3), 0.3],
  ["whoosh", T[1][1] + 0.5, 0.35], ["whoosh-cinematic", ph(2, 0) + 0.1, 0.22], ["pop", ph(2, 1) + 0.9, 0.3], ["click-soft", ph(2, 2), 0.2],
  ["whoosh", ph(3, 1), 0.3], ["click-soft", ph(3, 3), 0.15], ["click-soft", ph(3, 3) + 0.3, 0.15],
  ["whoosh", T[3][1] + 0.5, 0.35], ["key-press", ph(4, 0) + 1.3, 0.15], ["key-press", ph(4, 0) + 2.05, 0.15], ["key-press", ph(4, 0) + 2.8, 0.15], ["key-press", ph(4, 2) + 0.3, 0.15], ["key-press", ph(4, 2) + 0.8, 0.15], ["key-press", ph(4, 2) + 1.3, 0.15],
  ["impact-bass-2", ph(4, 2) + 1.9, 0.45], ["click-soft", ph(5, 1) - 1.4, 0.15], ["click-soft", ph(5, 1) - 1.0, 0.15], ["click-soft", ph(5, 1) - 0.6, 0.15]];
for (const [n, t, v] of fx) audio.push(sfx(n, t, v, D));

const OUT = join(ROOT, "film", "LOOK");
mkdirSync(join(OUT, "compositions"), { recursive: true });
writeFileSync(join(OUT, "compositions", "look.html"), scene({ id: "look", css, html, js }));
writeFileSync(join(OUT, "index.html"), index({ title: "AW LOOK v3 — proof", dur: D, hosts: [{ id: "look", dur: D }], audio }));
// standalone page for stills: same scene inline, timeline exposed as window.tl
writeFileSync(join(OUT, "_still.html"), `<!doctype html><html lang="si"><head><meta charset="utf-8"><script src="assets/vendor/gsap.min.js"></script><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1920px;height:1080px;overflow:hidden;background:#0b0908}#root{position:relative;width:1920px;height:1080px;overflow:hidden}${css}</style></head><body><div id="root" data-composition-id="look" data-width="1920" data-height="1080">${html}</div><script>const tl = gsap.timeline({ paused: true });${js}\nwindow.tl = tl;</script></body></html>`);
console.log("LOOK", OUT, "dur", D, "site", SITE, "audio", audio.length);
