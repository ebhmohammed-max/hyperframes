// EP35 — கோஹினூர் (the Koh-i-Noor diamond). About 10 minutes.
// FORM: a ledger of handovers. The film does not tell the stone's story as a legend and does not hear the claimants one after
// another; it opens a register with one row for every time the record shows the stone changing hands, and every row has the same
// columns: the year, from whom, to whom, and HOW (war, after a killing, from a refugee, by a treaty after a war). The rows before
// the first sure mention (the 1740s) are "pencil rows". Then four handovers (1739, 1747, 1813, 1849), then the one change that
// was not of hands but of the stone itself (the recut of 1852), then the claims of today, each of which stops the ledger at a
// different row. Each chapter card is the ledger with the row being read lit and its HOW column still empty; the column fills as
// the film goes on.
// Opening type EV (the plain event: Lahore, 29 March 1849, the one handover with a signed paper), closing type REF (a reflection
// on the HOW column; no question, no request). See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         D ஆவணத்தில் உள்ளது (in a document of the time: Marvi's history, Elphinstone's account, the court chronicle of Lahore,
//           the terms of 29 March 1849; our translation)
//         F பதிவான உண்மை (on record: a date, an event, a weight, a court order)
//         L பின்னாளில் எழுதிய கதை (a story first written down long after the event)
//         U உறுதியில்லை (not certain: an identification the scholars do not agree on)
//         G ஒரு தரப்பு சொல்வது (what one party says, in its own terms; the plate says whose; not weighed here)
//         O எங்க வாசிப்பு (our reading or our count)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–7), `stamp` the line on its card,
// `row` the row of the ledger the chapter reads (0 = before the record … 6 = today).
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
export const TAGS = { D: "ஆவணத்தில் உள்ளது", F: "பதிவான உண்மை", L: "பின்னாளில் எழுதிய கதை", U: "உறுதியில்லை", G: "ஒரு தரப்பு சொல்வது", O: "எங்க வாசிப்பு" };
export const TITLE = ["கோஹினூர்", "ஒரு கல்லு, நாலு கைமாற்றம் · யார்கிட்ட இருந்து, யாருக்கு, எப்படி"];
export const NCH = 7;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00, ...ch01];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
