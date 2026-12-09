// Captions that wrap to three lines or more (they climb into the plate above them).
//   node tools/caplines.mjs [clip …]      needs the built clip folders (node film/gen.mjs <clips>)
// Prints "<clip> <caption id> <lines> <start s> <text>" for every caption taller than two lines, then a total.
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
const req = createRequire("/tmp/hf/x.js"), puppeteer = req("puppeteer-core");
const ROOT = resolve(new URL("..", import.meta.url).pathname);
const chromium = req("@sparticuz/chromium").default || req("@sparticuz/chromium");
const only = process.argv.slice(2);
const clips = (only.length ? only : readdirSync(`${ROOT}/film`).filter((d) => /^N\d\d$/.test(d)).sort()).filter((c) => existsSync(`${ROOT}/film/${c}/compositions/cap.html`));
const b = await puppeteer.launch({ executablePath: "/tmp/chromium", args: [...chromium.args, "--allow-file-access-from-files"], headless: "shell" });
const p = await b.newPage();
await p.setViewport({ width: 1920, height: 1080 });
let bad = 0, all = 0;
for (const c of clips) {
  const h = readFileSync(`${ROOT}/film/${c}/compositions/cap.html`, "utf8");
  const caps = [...h.matchAll(/<div id="(c\d+)" class="c-cap clip" data-start="([\d.]+)"[^>]*><div id="c\d+-in" class="c-in"([^>]*)>(.*?)<\/div><\/div>/g)].map((m) => ({ id: m[1], t: m[2], st: m[3], html: m[4] }));
  const page = `<!doctype html><meta charset="utf8"><style>@font-face { font-family: "AW Sans"; src: url("file://${ROOT}/shared/fonts/noto-sans-sinhala-sinhala-500-normal.woff2"); font-weight: 500; }
  body { margin: 0; width: 1920px; } .w { width: 1540px; text-align: center; } .c-in { font: 560 52px/1.4 "AW Sans", sans-serif; text-wrap: balance; }</style><body>${caps.map((x) => `<div class="w"><div class="c-in" id="${x.id}"${x.st}>${x.html}</div></div>`).join("")}`;
  writeFileSync("/tmp/caplines.html", page);
  await p.goto("file:///tmp/caplines.html", { waitUntil: "load" });
  await p.evaluate(() => Promise.race([document.fonts.ready.then(() => 1), new Promise((r) => setTimeout(r, 4000))]));
  const hs = await p.evaluate(() => [...document.querySelectorAll(".c-in")].map((e) => [e.id, Math.round(e.getBoundingClientRect().height / (parseFloat(getComputedStyle(e).fontSize) * 1.4))]));
  all += caps.length;
  for (const [id, n] of hs) if (n > 2) { bad++; const x = caps.find((k) => k.id === id); console.log(c, id, n, x.t, x.html.replace(/<[^>]+>/g, "")); }
}
await b.close();
console.log(`${bad} of ${all} captions in ${clips.length} clips stand on more than two lines`);
