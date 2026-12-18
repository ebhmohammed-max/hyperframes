// EP36 — பெர்முடா முக்கோணம் (the Bermuda Triangle). About 10 minutes.
// FORM: one map and five pins. The film does not tell the legend and then knock it down in one go, and it does not list theories.
// It draws the triangle the way the writers drew it (Miami, Bermuda, San Juan), then pushes five pins into the map, one for each of
// five famous cases (Flight 19, 1945; USS Cyclops, 1918; Star Tiger, 1948; the DC-3 of 1948; SS Cotopaxi, 1925). Every pin is asked
// the same two questions: what does the story say, and what does the paper of the day say (radio log, inquiry report, newspaper).
// When a pin has been read it takes one of two marks: "the record has an explanation" or "the record itself has no answer".
// The film keeps both kinds: three of the five are open in the record, and it says so. Each chapter card is the map with the pin
// of the chapter lit and the pins already read carrying their marks.
// Opening type YOU (the viewer is asked to draw the triangle), closing type Q (a question to the viewer, no request).
// See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         D ஆவணத்தில் உள்ளது (in a paper of the time: the radio conversations as the Navy board recorded them, an inquiry report;
//           our translation, shortened)
//         F பதிவான உண்மை (on record: a date, a count, a position, a finding)
//         L கதை சொல்வது (what the legend says, as its writers tell it)
//         K சரிபார்த்தவர் கண்டது (what someone who checked found: Kusche 1975, Lloyd's)
//         O எங்க வாசிப்பு (our reading or our count)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–7), `stamp` the line on its card,
// `pins` the pins of the map the chapter reads (1–5; none for the first and the last chapter).
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
export const TAGS = { D: "ஆவணத்தில் உள்ளது", F: "பதிவான உண்மை", L: "கதை சொல்வது", K: "சரிபார்த்தவர் கண்டது", O: "எங்க வாசிப்பு" };
export const TITLE = ["பெர்முடா முக்கோணம்", "ஒரு வரைபடம், அஞ்சு ஊசி · கதை சொன்னது, பதிவு சொன்னது"];
export const NCH = 7;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00, ...ch01];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
