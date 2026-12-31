// EP54 (Noto Serif Tamil: "500" = the regular file, 700 = bold; every string of script/fx_table.mjs is measured in bold for film/look.mjs tw()): real widths of the large words (part-card titles, the film's name, the end sentences) in the browser, at 100 px.
//   node tools/measure.mjs   → tools/textw.json { "<weight>|<text>": width in px at 100 px }
// film/look.mjs (fit) reads the file; a text that is not in it falls back on the rough count tw().
import { writeFileSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const { CLIPS, TITLE } = await import("../script/script.mjs");
const END = readFileSync(join(ROOT, "narration/text/END.txt"), "utf8").trim().split(/(?<=[.?!])\s+/);
const W1 = TITLE[0].split(" ");
const halves = (t) => { const w = t.split(" "); let best = [t, ""], d = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "); if (Math.abs(a.length - b.length) < d) { d = Math.abs(a.length - b.length); best = [a, b]; } } return best; };
const jobs = [...CLIPS.filter((c) => c.title).flatMap((c) => [[700, c.title], ...halves(c.title).filter(Boolean).map((h) => [700, h]), [500, c.stamp]]), ...halves(TITLE[0]).map((h) => [700, h]), [700, TITLE[0]], [500, TITLE[1]], ...END.map((t) => [700, t])];
{ // every text of the plates (chips, rows, labels), in bold
  const FX = (await import("../script/fx_table.mjs")).default, seen = new Set(jobs.map(([w, t]) => w + "|" + t));
  const walk = (v) => { if (typeof v === "string") { if (/[\u0B80-\u0BFF]/.test(v) && !seen.has("700|" + v)) { seen.add("700|" + v); jobs.push([700, v]); } } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => { if (!["reuse", "at", "ats", "from", "until", "k"].includes(k)) walk(x); }); };
  walk(FX);
}
const puppeteer = createRequire("/tmp/hf/node_modules/")("puppeteer-core");
const browser = await puppeteer.launch({ executablePath: process.env.PRODUCER_HEADLESS_SHELL_PATH || "/tmp/chromium", headless: "shell", args: ["--no-sandbox", "--disable-gpu", "--allow-file-access-from-files"] });
const page = await browser.newPage();
const html = `<!doctype html><html><head><meta charset="utf8"><style>@font-face{font-family:"A";src:url("file://${join(ROOT, "shared/fonts/NotoSerifTamil-Regular.ttf")}");font-weight:500}@font-face{font-family:"A";src:url("file://${join(ROOT, "shared/fonts/NotoSerifTamil-Bold.ttf")}");font-weight:700}span{font-family:"A";font-size:100px;white-space:nowrap;position:absolute;left:0;top:0}</style></head><body>${jobs.map(([w, t], i) => `<span id="s${i}" style="font-weight:${w}">${t}</span>`).join("")}</body></html>`;
writeFileSync("/tmp/measure.html", html);
await page.goto("file:///tmp/measure.html", { waitUntil: "load" }); await page.evaluate(() => document.fonts.ready);
const ws = await page.evaluate(() => [...document.querySelectorAll("span")].map((s) => s.getBoundingClientRect().width));
await browser.close();
const out = {}; jobs.forEach(([w, t], i) => (out[w + "|" + t] = Math.round(ws[i])));
writeFileSync(join(ROOT, "tools/textw.json"), JSON.stringify(out, null, 1) + "\n");
for (const [k, v] of Object.entries(out)) console.log(v, k);
