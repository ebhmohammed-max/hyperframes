// EP33 — இயேசு இந்தியாவுக்கு வந்தாரா? (Did Jesus come to India? The "lost years" and where the story comes from.) About 30 minutes.
// FORM: a bookshelf read in the order of printing. The film does not tell the journey; it tells the books that tell the journey, one
// after another by year (1894, 1899, 1908, 1929, 1983), and puts the same three questions to each: what does the writer say he saw,
// who saw it besides him, and where is it written before him. Each chapter card is the shelf with one more book on it and the number
// of years between the events (about AD 30) and that book. Between the books stand the people who went to check (1894–96) and, at
// the end, the three tests of the historians and the old record that India really has (the Thomas tradition), for comparison.
// Opening type CLAIM (the film's argument stated first), closing type FACT (a plain fact that answers the opening; no question, no
// request). See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         F பதிவான உண்மை (on record: a book exists and was printed then, a text says this, an object was found)
//         C சொன்னவர் வார்த்தை மட்டும் (the teller's own word: what a writer says he saw or was told; nobody else confirms it)
//         T போய் பார்த்தவர் கண்டது (what somebody who went to check found and published)
//         R நம்பிக்கை · மரபு (a belief of a faith or a tradition of a community; stated with respect, not weighed here)
//         A ஆய்வாளர்கள் முடிவு (a judgement of scholars of the texts)
//         O எங்க கருத்து (our reading)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–10), `stamp` the line on its card,
// `year` the year of the book the chapter puts on the shelf (0 = no new book), `shelf` how many books stand on the shelf by then.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
export const TAGS = { F: "பதிவான உண்மை", C: "சொன்னவர் வார்த்தை மட்டும்", T: "போய் பார்த்தவர் கண்டது", R: "நம்பிக்கை · மரபு", A: "ஆய்வாளர்கள் முடிவு", O: "எங்க கருத்து" };
export const TITLE = ["இயேசு இந்தியாவுக்கு வந்தாரா?", "தொலைந்த 18 வருஷம் · அந்தக் கதை எங்கிருந்து வந்தது, புத்தகம் புத்தகமா"];
export const NCH = 10;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
