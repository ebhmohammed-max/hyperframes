// EP45 — பட்டுப் பாதை: உண்மையில பயணம் செஞ்சது என்ன? ("The Real Impact of the Silk Road"), 120+ minutes asked.
// FORM: a caravan's load list. One network of routes on one map, eight loads, each followed in the direction it travelled and
// asked the same three questions: where did it set out, who carried it, how long did it take to arrive. Load 1 is the name
// itself (Berlin, 1877), then the carriers, a religion, the other faiths, paper and numbers, crops and tools, an empire and a
// disease, the sea. Each load ends with a consignment slip (film/fx.mjs, `slip`); the end card lays the eight slips side by side.
// (EP44 walked one sentence of law backwards; EP43 tested a story clause by clause. This is a list of cargoes on one map.)
// Opening type CLAIM, closing type REF. Differs from EP43 NUM/OPEN and EP44 LIFE/FACT. See ../SERIES_LOG.md and OUTLINE.md.
// The film is made in EIGHT PARTS of about 16 minutes (ten narration clips each: the tools allow ten recordings a turn).
//   part 1: N01–N10 (script/ch01.mjs) · part 2: N11–N20 (ch02.mjs) · … · part 8: N71–N79 and END.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)                      W அந்தக் காலத்து எழுத்து (what a text of the time says)
//         T சொல்லப்படுவது (the story as it is told)         E மதிப்பீடு (an estimate)
//         H ஆய்வாளர் விளக்கம் (a researcher's reading)      O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens a load: `sec` is its number (1–8), `title` the load,
// `stamp` the question asked of it, `card` [load lit on the list]. Clips after it in the same load have the same `sec` and no title.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
import ch05 from "./ch05.mjs";
import ch06 from "./ch06.mjs";
import ch07 from "./ch07.mjs";
import ch08 from "./ch08.mjs";
export const TAGS = { F: "பதிவான உண்மை", W: "அந்தக் காலத்து எழுத்து", T: "சொல்லப்படுவது", E: "மதிப்பீடு", H: "ஆய்வாளர் விளக்கம்", O: "எங்க விளக்கம்" };
export const TITLE = ["பட்டுப் பாதை", "உண்மையில பயணம் செஞ்சது என்ன? · ஒரு வரைபடம் · எட்டு சுமைகள்"];
export const NCH = 8;
export const LOADS = ["பேரு", "வணிகர்கள்", "ஒரு மதம்", "பல நம்பிக்கைகள்", "காகிதமும் எண்களும்", "பயிர்களும் கருவிகளும்", "பேரரசும் நோயும்", "கடல்"];
export const PARTS = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
