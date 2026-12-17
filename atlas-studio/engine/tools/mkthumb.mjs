// Thumbnail generator: code-drawn 1280x720 in the episode's look kit,
// rendered as a real HyperFrames project (snapshot), so typography matches the film.
//   node engine/tools/mkthumb.mjs <out-dir> <eyebrow> <line1> <line2> <line3> [kit]
import { mkdirSync, writeFileSync, copyFileSync, readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { scene, index, writeProject } from "../lib.mjs";

const ENGINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const [outdir, eyebrow, line1, line2, line3, kit = "dusk-cartography", motif = "gear"] = process.argv.slice(2);
const K = JSON.parse(readFileSync(join(ENGINE, "..", "profiles", "looks", `${kit}.json`), "utf8"));
const FF = K.fonts.map((f) =>
  `@font-face{font-family:"${f.family}";src:url("assets/fonts/${f.file}") format("woff2");font-weight:${f.weight};font-display:block;}`).join("\n    ");

// gear with 48 teeth, drawn in code
const cx = 886, cy = 386, R = 218;
let teeth = "";
for (let i = 0; i < 48; i++) {
  const a = (i * 7.5 * Math.PI) / 180;
  teeth += `<rect x="${(cx - 7).toFixed(1)}" y="${(cy - R - 30).toFixed(1)}" width="14" height="34" rx="3" transform="rotate(${(i * 7.5).toFixed(2)} ${cx} ${cy})"/>`;
}
const gear = `
  <g class="gear" stroke="${K.accent}" fill="none">
    <circle cx="${cx}" cy="${cy}" r="${R}" stroke-width="7"/>
    <circle cx="${cx}" cy="${cy}" r="${R - 26}" stroke-width="2.5" stroke-dasharray="10 14" opacity="0.65"/>
    <circle cx="${cx}" cy="${cy}" r="58" stroke-width="6"/>
    <circle cx="${cx}" cy="${cy}" r="20" fill="${K.accent}" stroke="none"/>
    ${teeth.replace(/stroke="none"/g, `stroke="${K.accent}"`).replace(/<rect /g, `<rect stroke-width="5" fill="none" `)}
  </g>`;

let motifSvg = "";
if (motif === "bird") {
  // stylised soapstone-raptor on its column, right of text (same glyph as the end card)
  const bx = 770, by = 56, sc = 2.3;
  motifSvg = `
  <g class="motif" transform="translate(${bx} ${by}) scale(${sc})" fill="${K.accent}">
    <ellipse cx="100" cy="90" rx="26" ry="34"/>
    <circle cx="100" cy="52" r="16"/>
    <polygon points="112,46 134,54 112,62"/>
    <polygon points="86,118 114,118 124,152 76,152"/>
    <rect x="86" y="158" width="6" height="12"/><rect x="97" y="158" width="6" height="12"/><rect x="108" y="158" width="6" height="12"/>
    <rect x="80" y="166" width="40" height="8"/><rect x="84" y="174" width="32" height="76"/><rect x="74" y="250" width="52" height="8"/>
  </g>
  <path d="M ${bx + 84 * sc} ${by + 76 * sc} Q ${bx + 98 * sc} ${by + 96 * sc} ${bx + 116 * sc} ${by + 82 * sc}" stroke="${K.ground}" stroke-width="${4 * sc}" fill="none" opacity="0.9"/>`;
} else if (motif === "book") {
  // open codex, right of text: two pages, "text" line strokes, abstract glyph clusters (stylized, not facsimile)
  const gx = 905, gy = 385, PW = 300, PH = 420;
  let text = "";
  for (let r = 0; r < 9; r++) {
    const w1 = 210 - (r % 3) * 34;
    text += `<line x1="${gx - PW + 42}" y1="${gy - PH / 2 + 60 + r * 38}" x2="${gx - PW + 42 + w1}" y2="${gy - PH / 2 + 60 + r * 38}" opacity="0.8"/>`;
    const w2 = 190 - ((r + 1) % 3) * 30;
    text += `<line x1="${gx + 40}" y1="${gy - PH / 2 + 60 + r * 38}" x2="${gx + 40 + w2}" y2="${gy - PH / 2 + 60 + r * 38}" opacity="0.8"/>`;
  }
  const glyphs = [[gx + 90, gy - 90], [gx + 190, gy - 90], [gx + 90, gy + 10], [gx + 190, gy + 10], [gx + 90, gy + 110], [gx + 190, gy + 110]]
    .map(([x, y], i) => `<g class="glyph"><circle cx="${x}" cy="${y}" r="13"/><path d="M ${x} 0 m -13 0 a 13 13 0 1 0 26 0" transform="translate(0 ${y}) scale(1 0)"/><rect x="${x - 10}" y="${y + 18}" width="20" height="7" rx="3"/></g>`).join("");
  motifSvg = `
  <g class="motif" stroke="${K.accent}" fill="none" stroke-width="6">
    <path d="M ${gx} ${gy - PH / 2 - 14} L ${gx} ${gy + PH / 2 + 14}" stroke-width="8"/>
    <path d="M ${gx - PW} ${gy - PH / 2} q 60 -22 ${PW} -8 q 60 -14 ${PW} 8 L ${gx + PW} ${gy + PH / 2} q -60 22 -${PW} 8 q -60 14 -${PW} -8 Z"/>
    <g stroke-width="3" stroke="${K.ink}" opacity="0.55">${text}</g>
    <g stroke-width="5">${glyphs}</g>
  </g>`;
} else {
  motifSvg = gear;
}
const thumb = scene({
  id: "thumb", W: 1280, H: 720,
  css: `    ${FF}
    #root { background: ${K.ground}; }
    .vig { position: absolute; inset: 0; background: radial-gradient(ellipse 130% 100% at 42% 48%, transparent 55%, rgba(0,0,0,0.55) 100%); }
    .grid { position: absolute; inset: 0; opacity: 0.5; }
    .grid line { stroke: ${K.grid}; stroke-width: 1; }
    .txt { position: absolute; left: 72px; top: 150px; width: 640px; }
    .eyebrow { font: 500 24px "IBM Plex Mono", monospace; color: ${K.accent}; letter-spacing: 0.28em; margin-bottom: 26px; }
    .l1 { font: 800 66px/1.05 "${K.fontDisplay}", sans-serif; color: ${K.ink}; letter-spacing: -0.01em; }
    .l2 { font: 800 118px/1.0 "${K.fontDisplay}", sans-serif; color: ${K.accent}; letter-spacing: 0.01em; margin: 8px 0 24px; }
    .l3 { font: 600 30px "${K.fontText}", sans-serif; color: ${K.ink}; opacity: 0.8; letter-spacing: 0.24em; }
    .ep { position: absolute; left: 72px; bottom: 44px; font: 500 22px "IBM Plex Mono", monospace; color: ${K.ink}; opacity: 0.55; letter-spacing: 0.2em; }
    .svg { position: absolute; inset: 0; }`,
  html: `    <div class="vig"></div>
    <svg class="grid" width="1280" height="720">${[0, 1, 2, 3].map((i) => `<line x1="${i * 426}" y1="0" x2="${i * 426}" y2="720"/><line x1="0" y1="${i * 240}" x2="1280" y2="${i * 240}"/>`).join("")}</svg>
    <svg class="svg" width="1280" height="720" viewBox="0 0 1280 720">${motifSvg}
      <circle cx="${cx + R + 30}" cy="${cy - R - 30}" r="6" fill="${K.ink}"/></svg>
    <div class="txt">
      <div class="eyebrow">${eyebrow}</div>
      <div class="l1">${line1}</div>
      <div class="l2">${line2}</div>
      <div class="l3">${line3}</div>
    </div>
    <div class="ep">EPISODE ONE</div>\n`,
  js: `      tl.fromTo(".txt", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, 0.3);\n      tl.fromTo(".motif", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.2);\n`,
});

mkdirSync(join(outdir, "assets", "fonts"), { recursive: true });
mkdirSync(join(outdir, "assets", "vendor"), { recursive: true });
for (const f of readdirSync(join(ENGINE, "assets", "fonts"))) copyFileSync(join(ENGINE, "assets", "fonts", f), join(outdir, "assets", "fonts", f));
copyFileSync(join(ENGINE, "assets", "vendor", "gsap.min.js"), join(outdir, "assets", "vendor", "gsap.min.js"));
writeProject(outdir, {
  title: "thumbnail", dur: 2.5, bg: K.ground, hosts: [{ id: "thumb", z: 1 }],
  audio: [], compositions: { thumb }, W: 1280, H: 720,
});
console.log("thumbnail project written:", outdir);
