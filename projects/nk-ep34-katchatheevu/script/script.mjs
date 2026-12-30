// EP34 — கச்சத்தீவு (Katchatheevu: the island in the Palk Strait and the agreement of 1974). About 10 minutes.
// FORM: an agreement read article by article. The film does not tell the quarrel in the order of events and does not hear the parties
// one after another; it puts the paper itself on the table (the India–Sri Lanka agreement of 26 and 28 June 1974, eight articles) and
// reads it in its own order: the preamble, Article 1 (the line), Article 4 (sovereignty), Article 5 (pilgrims and fishermen),
// Article 6 (traditional rights, and the letters of 1976 that answered it), then what is not on the paper (the sea today), then
// Article 8. Each chapter card is the sheet with its eight articles, the one being read lit. Under each article: what the sentence
// says, and how each side reads it (Government of India, Tamil Nadu, Sri Lanka, the fishermen of both shores), each in its own terms.
// Opening type LIFE (the pilgrim boats of the feast), closing type OPEN (a question of the record itself, stated and left; not put to
// the viewer, no request). See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         D ஒப்பந்தத்தில் உள்ளது (in the text of the agreement or of the letters of 1976; our translation, sometimes shortened)
//         F பதிவான உண்மை (on record: a date, a count, a court filing, a law)
//         G ஒரு தரப்பின் நிலை (the position of one party, in its own terms; the plate says whose; not weighed here)
//         P பத்திரிகை செய்தி (reported by the press; not read by us in the document itself)
//         O எங்க வாசிப்பு (our reading or our measurement)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–7), `stamp` the line on its card,
// `art` the article of the agreement the chapter reads (0 = the preamble, -1 = outside the paper).
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
export const TAGS = { D: "ஒப்பந்தத்தில் உள்ளது", F: "பதிவான உண்மை", G: "ஒரு தரப்பின் நிலை", P: "பத்திரிகை செய்தி", O: "எங்க வாசிப்பு" };
export const TITLE = ["கச்சத்தீவு", "ஒரு ஒப்பந்தம், எட்டு விதி · விதி விதியா படிப்போம்"];
export const NCH = 7;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00, ...ch01];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
