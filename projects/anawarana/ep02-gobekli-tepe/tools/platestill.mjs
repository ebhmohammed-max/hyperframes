// Stills of the code-drawn plates without building a clip (for checking layout before a render):
//   node tools/platestill.mjs <out-dir> [clip …]        → <out-dir>/<clip>_<line>_<f>.png for every plate of script/fx_table.mjs
// Sentences are spaced 1.6 s apart and lines 14 s apart, so the times are not the film's; every element is in its final place at the end.
import { writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import FX from "../script/fx_table.mjs";
import { buildReg, REG_CSS as REG0, SHEET_CSS } from "../film/reg.mjs";
const REG_CSS = REG0 + SHEET_CSS;
const req = createRequire("/tmp/hf/x.js");
const puppeteer = req("puppeteer-core");
const ROOT = resolve(new URL("..", import.meta.url).pathname), out = resolve(process.argv[2]), only = process.argv.slice(3);
const FF = (n, f, w) => `@font-face { font-family: "${n}"; src: url("file://${ROOT}/shared/fonts/${f}"); font-weight: ${w}; }`;
const chromium = req("@sparticuz/chromium").default || req("@sparticuz/chromium");
const b = await puppeteer.launch({ executablePath: "/tmp/chromium", args: [...chromium.args, "--allow-file-access-from-files"], headless: "shell" });
mkdirSync(out, { recursive: true });
const FR = (process.env.AT || "0.5,0.97").split(",").map(Number);
for (const [clip, lines] of Object.entries(FX)) {
  if (only.length && !only.includes(clip)) continue;
  for (const [q, fx] of Object.entries(lines)) {
    if (!fx.reg) continue;
    const n = fx.regLines || 1, T = (i, k = 0) => 1 + 14 * k + 1.6 * i, t0 = 0.9, tE = 1 + 14 * n - 0.4;
    const g = buildReg(fx, { id: "p", t0, tE, T });
    const html = `<!doctype html><meta charset="utf8"><style>${FF("AW Sans", "noto-sans-sinhala-sinhala-500-normal.woff2", 500)}${FF("AW Sans", "noto-sans-sinhala-sinhala-600-normal.woff2", 600)}${FF("AW Sans", "noto-sans-sinhala-sinhala-700-normal.woff2", 700)}${FF("AW Serif", "noto-serif-sinhala-sinhala-700-normal.woff2", 700)}${FF("AW Oswald", "Oswald-VF.ttf", "200 700")}
  body { margin: 0; background: #0d1524; width: 1920px; height: 1080px; position: relative; overflow: hidden; } ${REG_CSS}${g.css}</style><body>${g.html}
  <script src="file://${ROOT}/shared/vendor/gsap.min.js"></script><script>const tl = gsap.timeline({ paused: true });\n${g.js}\nwindow.tl = tl;</script>`;
    const f = `${out}/${clip}_${q}.html`;
    writeFileSync(f, html);
    const p = await b.newPage();
    p.on("pageerror", (e) => console.log("PAGEERR", clip, q, String(e).slice(0, 300)));
    await p.setViewport({ width: 1920, height: 1080 });
    await p.goto("file://" + f, { waitUntil: "load", timeout: 30000 });
    await p.evaluate(() => Promise.race([document.fonts.ready.then(() => 1), new Promise((r) => setTimeout(r, 4000))]));
    for (const x of FR) {
      await p.evaluate((t) => { window.tl.seek(t); }, g.a0 + (g.a1 - g.a0) * x);
      await p.screenshot({ path: `${out}/${clip}_${q}_${String(x).replace(".", "")}.png` });
    }
    const bad = await p.evaluate(() => [...document.querySelectorAll(".rg-t,.rg-b,.rg-c,.rg-n,.rg-h,.rg-row,.rg-cell")].map((e) => [e.id || e.className, e.getBoundingClientRect()]).filter(([, b]) => b.width && (b.right > 1760 || b.left < 160 || b.bottom > 900)).map(([i, b]) => `${i} x ${Math.round(b.left)}..${Math.round(b.right)} bottom ${Math.round(b.bottom)}`));
    if (bad.length) console.log("  OUTSIDE", clip, q, bad.join(" | "));
    await p.close();
    console.log(clip, q, fx.reg[0]);
  }
}
await b.close();
