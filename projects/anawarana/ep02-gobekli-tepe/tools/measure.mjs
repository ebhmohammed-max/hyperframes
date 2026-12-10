// Measure rendered text width with the film's own fonts, so titles and captions are fitted
// against the real 1920x1080 frame instead of guessed.
//   . /tmp/hfenv.sh && node tools/measure.mjs '<json>'   → prints id, width px, and the largest
//   integer size that fits the given box.
// json: [{ id, text, font, weight, size, box }]   font = "serif" | "sans" | "num"
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";

const req = createRequire("/tmp/hf/x.js");
const puppeteer = req("puppeteer-core");
const ROOT = resolve(new URL("..", import.meta.url).pathname);
const items = JSON.parse(process.argv[2]);
if (!Array.isArray(items) || !items.length) { console.error("usage: node tools/measure.mjs '<json array>'"); process.exit(2); }

const F = {
  serif: [["AW Serif", "noto-serif-sinhala-sinhala-700-normal.woff2", 700]],
  sans: [["AW Sans", "noto-sans-sinhala-sinhala-500-normal.woff2", 500], ["AW Sans", "noto-sans-sinhala-sinhala-600-normal.woff2", 600], ["AW Sans", "noto-sans-sinhala-sinhala-700-normal.woff2", 700]],
  num: [["AW Oswald", "Oswald-VF.ttf", "200 700"]],
};
const face = (n, f, w) => `@font-face{font-family:"${n}";src:url("file://${ROOT}/shared/fonts/${f}");font-weight:${w};}`;
let css = "";
for (const [k, v] of Object.entries(F)) css += v.map(([n, f, w]) => face(n, f, w)).join("");
const html = `<!doctype html><meta charset="utf8"><style>${css}
  body { margin: 0; background: #000; }
  .m { position: absolute; left: 0; top: 0; white-space: nowrap; color: #fff; }</style><body>
  ${items.map((it) => `<div class="m" id="m${it.id}">${it.text.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</div>`).join("")}
  <script>window.done = document.fonts.ready.then(() => true);</script>`;

const b = await puppeteer.launch({ executablePath: process.env.HYPERFRAMES_BROWSER_PATH || "/tmp/chromium", args: ["--no-sandbox", "--allow-file-access-from-files", "--font-render-hinting=none"], headless: "shell" });
// The page must be a real file: Chromium refuses file:// font URLs inside about:blank, and a
// fallback font measures quite differently from Noto Sinhala.
mkdirSync("/tmp/hfq", { recursive: true });
writeFileSync("/tmp/hfq/measure.html", html);
const p = await b.newPage();
await p.goto("file:///tmp/hfq/measure.html", { waitUntil: "load" });
await p.evaluate(() => document.fonts.ready);
for (const it of items) {
  const fam = { serif: '"AW Serif", "Noto Serif Sinhala", serif', sans: '"AW Sans", "Noto Sans Sinhala", sans-serif', num: '"AW Oswald", sans-serif' }[it.font || "sans"];
  const w = await p.evaluate((id, fam, size, weight) => {
    const el = document.getElementById("m" + id);
    el.style.font = `${weight} ${size}px/1.2 ${fam}`;
    return el.getBoundingClientRect().width;
  }, it.id, fam, it.size, it.weight || (it.font === "serif" ? 700 : 500));
  let fit = it.size;
  if (it.box) { while (fit > 10 && w * (fit / it.size) > it.box) fit -= 1; }
  console.log(`${it.id}\t${Math.round(w)}px\tsize ${it.size}${it.box ? `\tfits ${it.box} at ${fit}px (x${(fit / it.size).toFixed(2)})` : ""}`);
}
await b.close();
