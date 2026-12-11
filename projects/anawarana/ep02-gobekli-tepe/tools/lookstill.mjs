// Stills of the LOOK composition at given times: node tools/lookstill.mjs <out-dir> t1 t2 …
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
const req = createRequire("/tmp/hf/x.js");
const puppeteer = req("puppeteer-core");
const chromium = req("@sparticuz/chromium").default || req("@sparticuz/chromium");
const ROOT = resolve(new URL("..", import.meta.url).pathname), out = resolve(process.argv[2]), times = process.argv.slice(3).map(Number);
mkdirSync(out, { recursive: true });
const b = await puppeteer.launch({ executablePath: "/tmp/chromium", args: [...chromium.args, "--allow-file-access-from-files"], headless: "shell" });
const p = await b.newPage();
await p.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
p.on("pageerror", (e) => console.log("PAGEERR", String(e).slice(0, 300)));
p.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE", m.text().slice(0, 200)); });
await p.goto(`file://${ROOT}/film/LOOK/_still.html`, { waitUntil: "load" });
await p.evaluate(() => document.fonts.ready);
for (const t of times) {
  await p.evaluate((t) => { window.tl.seek(t, false); }, t);
  await new Promise((r) => setTimeout(r, 120));
  const f = `${out}/look_${t.toFixed(1).padStart(5, "0")}.jpg`;
  await p.screenshot({ path: f, type: "jpeg", quality: 88 });
  console.log("STILL", f);
}
await b.close();
