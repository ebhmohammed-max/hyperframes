// node script/build.mjs → narration/text/Nxx.txt, script/lines.json, SCRIPT_TA.md
import { writeFileSync, mkdirSync } from "node:fs";
import { CLIPS, TAGS, TITLE } from "./script.mjs";
mkdirSync("narration/text", { recursive: true });
const lines = [];
let md = "# EP31 — " + TITLE.join(": ") + "\n\nNarration script. Spoken Tamil. Labels in brackets are the on-screen evidence tags: " +
  Object.values(TAGS).join(" · ") + ". Captions show digits; the voice reads numbers as words. Sources and doubts: FACT_SHEET.md.\n";
let total = 0;
for (const c of CLIPS) {
  const txt = c.lines.map((l) => l[0]).join(" ");
  writeFileSync(`narration/text/${c.id}.txt`, txt + "\n");
  total += txt.length;
  console.log(c.id, c.slug.padEnd(7), String(c.lines.length).padStart(3), "lines", String(txt.length).padStart(5), "chars", "~" + Math.round(txt.length / 15.4) + "s", txt.length > 1500 ? "  <<< OVER 1500" : "");
  if (c.sec === "HOOK") md += c.id === "N01" ? "\n## HOOK — cold open\n" : "";
  else if (c.title) md += `\n## ${c.sec === "0" ? "முன்கதை" : c.sec === "14" ? "பிறகு" : "வருஷம் " + c.sec + " / 13"} · ${c.stamp} — ${c.title}\n`;
  md += `\n_${c.id}_\n\n`;
  c.lines.forEach((l, q) => {
    lines.push({ clip: c.id, slug: c.slug, q, say: l[0], cap: l[2] || l[0], tag: l[1] || "", fx: l[3] || null });
    md += `- ${l[2] || l[0]}${l[1] ? "  [" + TAGS[l[1]] + "]" : ""}\n`;
  });
  if (c.id === "N01") md += "\n## TITLE\n\n_No narration. Title: " + TITLE.join(" · ") + "_\n";
}
writeFileSync("script/lines.json", JSON.stringify(lines, null, 1));
writeFileSync("SCRIPT_TA.md", md);
writeFileSync("script/clips.json", JSON.stringify(CLIPS.map((c) => ({ id: c.id, slug: c.slug, sec: c.sec, title: c.title, stamp: c.stamp || "", ch: c.sec === "HOOK" ? 0 : Number(c.sec.split(" ")[0]) })), null, 1));
console.log("total", CLIPS.length, "clips", lines.length, "lines", total, "chars", "~" + (total / 15.4 / 60).toFixed(1) + " min");
