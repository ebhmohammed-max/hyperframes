// EP43 — நாகப்பாம்புக்குப் பரிசு ("The British Paid People to Kill Cobras: Why?"). "6–8 minutes" asked.
// FORM: a well-known story checked sentence by sentence. The "cobra effect" tale is told once, as everybody tells it, in four
// sentences (N01). Then each sentence is laid beside the papers of the time and gets a mark: 1 the reward (true; why it was paid),
// 2 the breeding (a rumour on record, no breeder on record), 3 the reward stopped (true in Madras; the reason was cost),
// 4 more snakes than before (nobody counted snakes; the deaths did not fall). The spine on screen is the story itself
// (film/story.mjs): the four sentences on one sheet, and the marks arrive on it one by one.
// (EP42 went down a family tree; EP41 read a switch-off list. This takes one short text and marks it like an examiner.)
// Opening type NUM (two counts a year apart), closing type OPEN (a question of the record, stated and left).
// Differs from EP41 YOU/FACT and EP42 CLAIM/REF. See ../SERIES_LOG.md and OUTLINE.md.
// What is new against EP42 (owner's wish, 15 Dec 2026: "try some different things, 1% better"): see OUTLINE.md, "What is new".
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)            C அந்தக் காலத்தில் எழுதியது (written at the time: resolutions, reports, newspapers, letters)
//         T சொல்லப்படுவது (the story as it is told)         E மதிப்பீடு (an estimate)
//         H வரலாற்றாசிரியர் பார்வை (a historian's reading)   O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens a sentence of the story: `sec` is its number (1–4), `title` its verb,
// `stamp` the question asked of it, `card` [sentence shown on the sheet].
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
export const TAGS = { F: "பதிவான உண்மை", C: "அந்தக் காலத்தில் எழுதியது", T: "சொல்லப்படுவது", E: "மதிப்பீடு", H: "வரலாற்றாசிரியர் பார்வை", O: "எங்க விளக்கம்" };
export const TITLE = ["நாகப்பாம்புக்குப் பரிசு", "ஆங்கிலேய அரசு ஏன் கொடுத்துச்சு? · ஒரு கதை · நாலு வாக்கியம்"];
export const NCH = 4;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
