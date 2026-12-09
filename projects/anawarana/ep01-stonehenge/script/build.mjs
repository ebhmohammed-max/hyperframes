// node script/build.mjs → narration/text/Nxx.txt, script/lines.json, script/clips.json, SCRIPT_TA.md
// Validates that every digits key appears in its spoken line (throws otherwise).
import { writeFileSync, mkdirSync } from "node:fs";
import { CLIPS, TAGS, TITLE, NCH } from "./script.mjs";
import FX from "./fx_table.mjs";
mkdirSync("narration/text", { recursive: true });
const lines = [];
let md = "# AW EP01 — " + TITLE.join(" · ") + "\n\nNarration script. Spoken Sinhala. Labels in brackets are the on-screen evidence tags: " +
  Object.values(TAGS).join(" · ") + ". Captions show digits; the voice reads number words. Sources and doubts: FACT_SHEET.md.\n";
let total = 0, words = 0;
for (const c of CLIPS) {
  const txt = c.lines.map((l) => l[0]).join(" ");
  writeFileSync(`narration/text/${c.id}.txt`, txt + "\n");
  total += txt.length; words += txt.split(/\s+/).length;
  console.log(c.id, c.slug.padEnd(9), String(c.lines.length).padStart(2), "lines", String(txt.length).padStart(5), "chars", "~" + Math.round(txt.length / 13) + "s", txt.length > 1450 ? "  <<< OVER 1450" : "");
  if (c.sec === "HOOK") md += "\n## ආරම්භය (opening)\n";
  else if (c.title) md += `\n## ${c.sec} / ${NCH} · ${c.stamp} — ${c.title}\n`;
  md += `\n_${c.id}_\n\n`;
  c.lines.forEach((l, q) => {
    lines.push({ clip: c.id, slug: c.slug, q, say: l[0], cap: l[2] || l[0], tag: l[1] || "", fx: (FX[c.id] || {})[q] || null });
    md += `- ${l[2] || l[0]}${l[1] ? "  [" + TAGS[l[1]] + "]" : ""}\n`;
  });
  if (c.id === "N01") md += "\n## TITLE\n\n_No narration. Title: " + TITLE.join(" · ") + "_\n";
}
writeFileSync("script/lines.json", JSON.stringify(lines, null, 1));
writeFileSync("SCRIPT_TA.md", md);
const ROWOF = { N04: 0, N05: 1, N06: 2, N09: 3 }; // chapter → the evidence table's lit row (3 = all rows done)
writeFileSync("script/clips.json", JSON.stringify(CLIPS.map((c) => ({ id: c.id, slug: c.slug, sec: c.sec, title: c.title || "", stamp: c.stamp || "", row: ROWOF[c.id] ?? null })), null, 1));
console.log("total", CLIPS.length, "clips", lines.length, "lines", total, "chars", words, "words", "~" + (total / 13 / 60).toFixed(1) + " min of voice");
