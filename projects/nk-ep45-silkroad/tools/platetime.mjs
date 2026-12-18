// Checks the TIMES of the plates against the spoken text: every timed piece of a plate (a chip, a row of a list, the word of a term,
// a quote) must come up in the sentence where the voice says it. Sentences are counted as film/fx.mjs counts them (split after . ? ! :).
// For each piece it finds the sentence that holds most of its words and reports the piece when its time points at another sentence.
// Numbers written in digits cannot be matched and are skipped (year plates, number cards). A report is a hint, not a proof: look at the line.
//   node tools/platetime.mjs            every clip          node tools/platetime.mjs N41 N42
import fs from "node:fs";
const L = JSON.parse(fs.readFileSync("script/lines.json", "utf8")), want = new Set(process.argv.slice(2));
const words = (t) => String(t).split(/[\s,;:.?!()"“”‘’–-]+/).filter((w) => w.length >= 3 && !/^[\d,.]+$/.test(w)).map((w) => [...w].slice(0, Math.max(3, [...w].length - 2)).join(""));
let bad = 0, seen = 0;
for (const l of L) {
  if ((want.size && !want.has(l.clip)) || !l.fx || !l.fx.p) continue;
  const S = (l.say || l.cap).split(/(?<=[.?!:])\s+/).filter(Boolean);
  const where = (t) => { const W = words(t); if (!W.length) return null; let best = -1, bn = 0; S.forEach((s, i) => { const n = W.filter((w) => s.includes(w)).length; if (n > bn) { bn = n; best = i; } }); return bn ? best : null; };
  const chk = (kind, t, at) => { if (at == null || t == null) return; const i = where(t); if (i == null) return; seen++; if (Math.floor(at) !== i) { bad++; console.log(`${l.clip} line ${l.q}: ${kind} "${t}" at ${at}, said in sentence ${i} (of ${S.length})`); } };
  for (const p of l.fx.p) {
    if (p.k === "chips") p.w.forEach((w, i) => chk("chip", w, (p.ats || [])[i] ?? p.from ?? 0));
    else if (p.k === "doc" || p.k === "page") (p.rows || []).forEach((r) => chk("row", r[0], r[1]));
    else if (p.k === "slip") (p.rows || []).forEach((r) => chk("slip", r[1], r[2]));
    else if (p.k === "term") { chk("term", p.w, p.at ?? p.from ?? 0); if (p.m) chk("term note", p.m, p.mat ?? p.at ?? p.from ?? 0); }
    else if (p.k === "quote") chk("quote", p.t, p.from ?? 0);
    else if (p.k === "pair") { chk("pair a", p.a[1], (p.at || [])[0]); chk("pair b", p.b[1], (p.at || [])[1]); }
  }
}
console.log(`${seen} timed pieces looked at, ${bad} point at another sentence`);
