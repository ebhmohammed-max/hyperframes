// Stills of the case board — the film's signature graphic — without building a clip.
//   . /tmp/hfenv.sh && node tools/boardstill.mjs <out-dir> [clip …]
// → <out-dir>/<clip>_q<line>_<n>.png, one per board state in script/fx_table.mjs, with every
// cell of that state already written. The times are synthetic (not the film's), so this checks
// layout, type fit and colour only.
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import FX from "../script/fx_table.mjs";
import { boardHtml, REG_CSS as R0, SHEET_CSS } from "../film/reg.mjs";

const REG_CSS = R0 + SHEET_CSS;
const req = createRequire("/tmp/hf/x.js");
const puppeteer = req("puppeteer-core");
const ROOT = resolve(new URL("..", import.meta.url).pathname);
const out = resolve(process.argv[2] || "out/qc");
const only = process.argv.slice(3);
const FF = (n, f, w) => `@font-face { font-family: "${n}"; src: url("file://${ROOT}/shared/fonts/${f}"); font-weight: ${w}; }`;
const faces = [
  ["AW Sans", "noto-sans-sinhala-sinhala-500-normal.woff2", 500],
  ["AW Sans", "noto-sans-sinhala-sinhala-600-normal.woff2", 600],
  ["AW Sans", "noto-sans-sinhala-sinhala-700-normal.woff2", 700],
  ["AW Serif", "noto-serif-sinhala-sinhala-700-normal.woff2", 700],
  ["AW Oswald", "Oswald-VF.ttf", "200 700"],
].map(([n, f, w]) => FF(n, f, w)).join("");

const b = await puppeteer.launch({
  executablePath: process.env.HYPERFRAMES_BROWSER_PATH || "/tmp/chromium",
  args: ["--no-sandbox", "--allow-file-access-from-files"], headless: "shell",
});
mkdirSync(out, { recursive: true });
const pg = await b.newPage();
await pg.setViewport({ width: 1920, height: 1080 });

for (const [clip, lines] of Object.entries(FX)) {
  if (only.length && !only.includes(clip)) continue;
  for (const [q, fx] of Object.entries(lines)) {
    if (!fx.board) continue;
    const B = fx.board;
    const html = `<!doctype html><meta charset="utf8"><style>${faces}
  body { margin: 0; background: #0b0906; width: 1920px; height: 1080px; position: relative; overflow: hidden; }
  #bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 42%, #241f18 0%, #171310 55%, #0b0906 90%); }
  #bd { position: absolute; inset: 0; } ${REG_CSS}</style>
  <div id="bg"></div><div id="bd">${boardHtml("s", { x: 160, y: 118, w: 1600, fillA: B.fillA || [], fillB: B.fillB || [], lit: B.lit ?? null, verdict: !!B.verdict })}</div>
`;
    const f = `${out}/${clip}_q${q}_${(B.cells || []).length}.png`;
    const tf = `${out}/.tmp_${clip}_${q}.html`;
    writeFileSync(tf, html);
    await pg.goto("file://" + tf, { waitUntil: "load" });
    await pg.evaluate(() => document.fonts.ready);
    // every cell written at once: the state at the end of the line. Elements the timeline
    // animates in start at opacity 0, so the header and rows are forced visible here.
    await pg.evaluate((cells) => {
      for (const el of document.querySelectorAll('#bd [id^="s-"]')) el.style.opacity = 1;
      for (const [row, col] of cells) {
        const el = document.getElementById(`s-${col === 1 ? "a" : "b"}${row}`);
        if (el) { el.style.opacity = 1; el.style.transform = "none"; }
      }
    }, (B.cells || []).map(([row, col]) => [row, col]));
    await pg.screenshot({ path: f });
    console.log(f);
  }
}
await b.close();
