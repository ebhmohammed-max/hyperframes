// EP47: render the charts (film/maps.mjs) to still pictures.
//   node tools/mapgen.mjs            every picture of look M in shots/prompts.json → out/raw/NNN.jpg (2880×1620); then tools/sheet.py makes the film copies
//   node tools/mapgen.mjs tarim li   only these map names
//   node tools/mapgen.mjs --sheet    all maps of film/maps.mjs → /tmp/maps/<name>.jpg (for looking at them)
//   node tools/mapgen.mjs --check    no pictures: only measure every name of every map against the safe zone (film/maps.mjs SAFE)
// Every run measures the names in the browser and prints those that the letterbox bars, the caption band or the camera drift could cut.
// Needs the headless browser of the kit (/tmp/chromium, tools/setup.sh) and ffmpeg.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { mapSvg, MAPS, WARN, SAFE } from "../film/maps.mjs";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CH = process.env.PRODUCER_HEADLESS_SHELL_PATH || "/tmp/chromium", FF = process.env.HYPERFRAMES_FFMPEG_PATH || "ffmpeg";
const args = process.argv.slice(2), check = args.includes("--check"), sheet = args.includes("--sheet") || check, only = args.filter((a) => !a.startsWith("--"));
const jobs = [];
if (sheet) for (const k of Object.keys(MAPS)) jobs.push([k, `/tmp/maps/${k}.jpg`]);
else for (const s of JSON.parse(readFileSync(join(ROOT, "shots/prompts.json"), "utf8"))) if (s.look === "M") jobs.push([s.map, join(ROOT, "out/raw", String(s.n).padStart(3, "0") + ".jpg")]);
mkdirSync("/tmp/maps", { recursive: true }); mkdirSync(join(ROOT, "out/raw"), { recursive: true });
// the headless shell of the kit does not finish with --screenshot: it is driven through puppeteer-core (part of the hyperframes install)
const { createRequire } = await import("node:module");
const puppeteer = createRequire("/tmp/hf/node_modules/")("puppeteer-core");
const browser = await puppeteer.launch({ executablePath: CH, headless: "shell", args: ["--no-sandbox", "--disable-gpu", "--allow-file-access-from-files"] });
const page = await browser.newPage(); let bad = 0; const BOX = {};
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1.5 });
for (const [name, out] of jobs) {
  if (only.length && !only.includes(name)) continue;
  if (!MAPS[name]) throw new Error("no map named " + name);
  const html = `<!doctype html><html><head><meta charset="utf8"><style>@font-face{font-family:"NK Sans Tamil";src:url("file://${join(ROOT, "shared/fonts/NotoSansTamil-VF.ttf")}");font-weight:100 900}@font-face{font-family:"NK Anek Tamil";src:url("file://${join(ROOT, "shared/fonts/AnekTamil-VF.ttf")}");font-weight:100 800}@font-face{font-family:"NK Tiro Tamil";src:url("file://${join(ROOT, "shared/fonts/TiroTamil-Regular.ttf")}");font-weight:400}html,body{margin:0;background:#ece5d6;overflow:hidden}svg{display:block}</style></head><body>${mapSvg(MAPS[name])}</body></html>`;
  const h = `/tmp/maps/${name}.html`, png = `/tmp/maps/${name}.png`;
  writeFileSync(h, html);
  await page.goto("file://" + h, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const boxes = await page.evaluate(() => [...document.querySelectorAll("svg text")].map((t) => { const b = t.getBBox(); return [t.textContent, b.x, b.y, b.x + b.width, b.y + b.height]; }));
  BOX[name] = boxes.map(([t, ...b]) => [t, ...b.map(Math.round)]);
  for (const [t, x0, y0, x1, y1] of boxes) if (x0 < SAFE[0] || y0 < SAFE[1] || x1 > SAFE[2] || y1 > SAFE[3]) { bad++; console.log(`  UNSAFE ${name}: "${t}" x ${Math.round(x0)}–${Math.round(x1)}, y ${Math.round(y0)}–${Math.round(y1)}`); }
  if (check) continue;
  await page.screenshot({ path: png });
  execFileSync(FF, ["-v", "error", "-y", "-i", png, "-q:v", "2", out]);
  console.log(name, "→", out);
}
await browser.close();
if (check && !only.length) writeFileSync(join(ROOT, "tools/mapboxes.json"), JSON.stringify(BOX) + "\n"); // where every name stands on every map: read by tools/overlap.mjs
for (const w of WARN) console.log("  UNSAFE " + w);
console.log(bad + WARN.length ? `${bad + WARN.length} names to move` : "every name stands inside the safe zone");
