// Stills of the maps without building a clip:  node tools/mapstill.mjs <out.jpg> kind[@f,f,…] …   (f = fraction of the map's time, default 0.5,0.97)
// Sentences are spaced 3 s apart, lines 12 s apart (4 sentences each), so u(i) = 1 + 3i and uu(j, i) = 1 + 12j + 3i.
import { writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { buildMap, MAP_CSS } from "../film/maps/maps.mjs";
const req = createRequire("/tmp/hf/x.js"), puppeteer = req("puppeteer-core");
const ROOT = resolve(new URL("..", import.meta.url).pathname), out = process.argv[2];
const LINES = { claim: 1, lemur: 2, drift: 2, mauritia: 2, iceage: 3, cape: 2, rise: 2, rise2: 1, verdict1: 1, verdict3: 1 };
const FF = (n, f, w) => `@font-face { font-family: "${n}"; src: url("file://${ROOT}/shared/fonts/${f}"); font-weight: ${w}; }`;
const jobs = process.argv.slice(3).map((a) => { const [k, f] = a.split("@"); return { k, fr: f ? f.split(",").map(Number) : [0.5, 0.97] }; });
const chromium = req("@sparticuz/chromium").default || req("@sparticuz/chromium");
const b = await puppeteer.launch({ executablePath: "/tmp/chromium", args: [...chromium.args, "--allow-file-access-from-files"], headless: "shell" });

const shots = [];
for (const { k, fr } of jobs) {
  const a0 = 1, a1 = 1 + 12 * LINES[k] - 0.3;
  const R = buildMap({ id: "m", kind: k, a0, a1, u: (i) => 1 + 3 * i, uu: (j, i) => 1 + 12 * j + 3 * i });
  const html = `<!doctype html><meta charset="utf8"><style>${FF("NK Sans Tamil", "NotoSansTamil-VF.ttf", "100 900")}${FF("NK Serif Tamil", "NotoSerifTamil-Regular.ttf", "400")}${FF("NK Serif Tamil", "NotoSerifTamil-Bold.ttf", "700")}${FF("NK Oswald", "Oswald-VF.ttf", "200 700")}
  body { margin: 0; background: #000; width: 1920px; height: 1080px; position: relative; overflow: hidden; } ${MAP_CSS} ${R.css}</style><body>${R.inner}
  <script src="file://${ROOT}/shared/vendor/gsap.min.js"></script><script>const tl = gsap.timeline({ paused: true });\n${R.js}\nwindow.tl = tl;</script>`;
  mkdirSync("/tmp/mapstill", { recursive: true }); const f = `/tmp/mapstill/${k}.html`; writeFileSync(f, html);
  const p = await b.newPage(); p.on("pageerror", (e) => console.log("PAGEERR", String(e).slice(0, 300)));  await p.setViewport({ width: 1920, height: 1080 }); await p.goto("file://" + f, { waitUntil: "load", timeout: 30000 }); await p.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 4000))]));
  for (const x of fr) { const t = a0 + (a1 - a0) * x; await p.evaluate((t) => { window.tl.seek(t); }, t); const png = `/tmp/mapstill/${k}_${String(x).replace(".", "")}.png`; await p.screenshot({ path: png }); shots.push([png, `${k} ${x}`]); }
  await p.close();
}
await b.close();
writeFileSync("/tmp/mapstill/list.json", JSON.stringify({ out, shots }));
