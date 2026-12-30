// Real widths of the number cards (`stat`) and of the chips, measured in the browser that renders the film.
//   node tools/statwidth.mjs [clips…]       no clip = all clips of script/fx_table.mjs
// A number card stands at left 64 px with 8 + 30 px before its value and 40 px after it; its right edge must stay inside 1,844 px,
// so a value may be 1,702 px wide at most (font 600 108 px, digits in Oswald). A chip wider than 1,462 px of text wraps inside its box.
// film/fx.mjs reads the result (tools/statwidth.json) and sets a too wide value in a smaller size.
// Needs puppeteer-core and the headless shell of tools/setup.sh (/tmp/hf/node_modules, $PRODUCER_HEADLESS_SHELL_PATH).
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, "..");
const require = createRequire("/tmp/hf/node_modules/");
const puppeteer = require("puppeteer-core");
const FX = (await import(pathToFileURL(path.join(ROOT, "script/fx_table.mjs")))).default;
const want = process.argv.slice(2), items = [];
for (const [c, ls] of Object.entries(FX)) {
  for (const [q, l] of Object.entries(ls)) {
    const S = l.stat ? (Array.isArray(l.stat[0]) ? l.stat : [l.stat]) : [];
    for (const s of S) { items.push({ c, q, k: "stat", t: s[0] }); items.push({ c, q, k: "lab", t: s[1] }); if (s[2]) items.push({ c, q, k: "sub", t: s[2] }); }
    for (const p of l.p || []) if (p.k === "chips") for (const t of p.w) items.push({ c, q, k: "chip", t });
  }
}
// The question on a load card (film/gen.mjs, #k-q: 600 64 px, one line): measured too, so that gen.mjs can set a long one smaller.
// (EP45 N61: the rough count of 0.62 em a letter let the question of load 7 run off both edges of the frame.)
for (const cl of JSON.parse(fs.readFileSync(path.join(ROOT, "script/clips.json"), "utf8"))) if (cl.title && cl.stamp) items.push({ c: cl.id, q: "card", k: "cardq", t: cl.stamp });
const F = pathToFileURL(path.join(ROOT, "shared/fonts")).href;
const CSS = { stat: 'font: 600 108px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif', lab: 'font: 600 34px/1.4 "NK Sans Tamil", sans-serif', sub: 'font: 500 25px/1.4 "NK Sans Tamil", sans-serif', chip: 'font: 600 66px/1.4 "NK Sans Tamil", sans-serif', cardq: 'font: 600 64px/1.42 "NK Sans Tamil", sans-serif' };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const html = `<!doctype html><html lang="ta"><head><meta charset="UTF-8"><style>
@font-face{font-family:"NK Sans Tamil";src:url("${F}/NotoSansTamil-VF.ttf");font-weight:100 900;}
@font-face{font-family:"NK Oswald";src:url("${F}/Oswald-VF.ttf");font-weight:200 700;}
span { white-space: nowrap; display: inline-block; }</style></head><body>
${items.map((it, i) => `<div><span id="i${i}" style='${CSS[it.k]}'>${esc(it.t)}</span></div>`).join("\n")}</body></html>`;
const tmp = "/tmp/statwidth.html"; fs.writeFileSync(tmp, html);
const br = await puppeteer.launch({ executablePath: process.env.PRODUCER_HEADLESS_SHELL_PATH || "/tmp/chromium", args: ["--no-sandbox", "--allow-file-access-from-files"] });
const pg = await br.newPage(); await pg.goto(pathToFileURL(tmp).href); await pg.evaluate(() => document.fonts.ready);
const ok = await pg.evaluate(() => document.fonts.check('600 108px "NK Sans Tamil"') && document.fonts.check('600 108px "NK Oswald"'));
if (!ok) { console.error("fonts not loaded"); process.exit(1); }
const W = await pg.evaluate((n) => Array.from({ length: n }, (_, i) => document.getElementById("i" + i).getBoundingClientRect().width), items.length);
await br.close();
const out = { stat: {}, chip: {}, cardq: {} }; let bad = 0;
items.forEach((it, i) => {
  it.w = Math.round(W[i]);
  if (it.k === "stat") out.stat[it.t] = it.w; else if (it.k === "chip") out.chip[it.t] = it.w; else if (it.k === "cardq") out.cardq[it.t] = it.w;
  const lim = it.k === "chip" ? 1462 : it.k === "cardq" ? 1640 : 1702, over = it.w > lim;
  if (over && it.k !== "chip" && it.k !== "cardq") bad++;
  if ((!want.length || want.includes(it.c)) && (over || process.env.ALL)) console.log(`${it.c} line ${it.q} ${it.k} ${it.w} px${over ? (it.k === "chip" ? " (wraps unless cut)" : it.k === "cardq" ? " (set smaller by gen.mjs)" : " OVER " + lim) : ""}  ${it.t}`);
});
fs.writeFileSync(path.join(HERE, "statwidth.json"), JSON.stringify(out, null, 1) + "\n");
console.log(`${items.length} texts measured; ${bad} card texts over 1702 px; widths of the values and of the chips in tools/statwidth.json`);
