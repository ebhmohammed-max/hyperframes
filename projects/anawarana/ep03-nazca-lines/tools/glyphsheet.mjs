// Render the glyph paths to a sheet: node tools/glyphsheet.mjs out.jpg
import { createRequire } from "node:module";
import { GLYPH } from "../film/glyphs.mjs";
const req = createRequire("/tmp/hf/x.js");
const puppeteer = req("puppeteer-core");
const chromium = req("@sparticuz/chromium").default || req("@sparticuz/chromium");
const names = Object.keys(GLYPH);
const html = `<!doctype html><html><body style="margin:0;background:#f0e6d2;width:1600px;height:800px;display:grid;grid-template-columns:repeat(4,400px);grid-auto-rows:400px">
${names.map((n) => `<div style="position:relative"><svg viewBox="0 0 200 200" width="400" height="400"><path d="${GLYPH[n]}" fill="none" stroke="#171310" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="position:absolute;left:12px;bottom:8px;font:14px monospace">${n}</div></div>`).join("")}
</body></html>`;
const b = await puppeteer.launch({ executablePath: "/tmp/chromium", args: [...chromium.args, "--allow-file-access-from-files"], headless: "shell" });
const p = await b.newPage();
await p.setViewport({ width: 1600, height: 800 });
await p.setContent(html);
await p.screenshot({ path: process.argv[2] || "/tmp/glyphs.jpg", type: "jpeg", quality: 88 });
await b.close();
console.log("ok", names.join(" "));
