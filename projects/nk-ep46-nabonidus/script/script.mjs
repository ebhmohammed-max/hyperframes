// EP46 — பாபிலோனின் கடைசி அரசன்: தோண்டினார், கண்டார், நகரத்தை விட்டுப் போனார்
// (topic given by the user: "The Last King Of Babylon Was Digging For Something — He Found It, Left The City"; 20–30 minutes).
// FORM: a chronicle. The film takes the shape of its main witness, the Babylonian chronicle of this reign (ABC 7): one entry per
// regnal year, in the order of the tablet, and a year that is broken on the tablet stays broken in the film. Seven entries:
// the accession year, year 2 (the digs), year 3 (he leaves), years 7–11 ("the king was in Tema", four times), year 13 (he returns),
// year 17 (the city changes hands), and one entry of our own time (those who dug him up). The find (year 2) and the departure
// (year 3) stand in neighbouring lines and no text has a "therefore" between them: the film says so and leaves it.
// (EP45 was a list of cargoes on one map; EP44 walked one sentence of law backwards through four papers. This goes forward by regnal year.)
// Opening type EV, closing type OPEN. Differs from EP44 LIFE/FACT and EP45 CLAIM/REF. See ../SERIES_LOG.md and OUTLINE.md.
// Two parts by recording turn (ten recordings a turn): part 1 N01–N10 (script/ch01.mjs), part 2 N11–N15 and END (ch02.mjs).
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)                      W அந்தக் காலத்து எழுத்து (what a text of the time says)
//         T சொல்லப்படுவது (the story as it is told)         E மதிப்பீடு (an estimate)
//         H ஆய்வாளர் விளக்கம் (a researcher's reading)      O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens an entry: `sec` is its number (1–7), `title` the year as the tablet
// names it, `yr` the year in our reckoning, `stamp` the entry in one sentence, `card` the rows of the tablet that this entry lights
// (0 = accession year, 1–17 = regnal years, 18 = the row below the tablet: our own time).
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
export const TAGS = { F: "பதிவான உண்மை", W: "அந்தக் காலத்து எழுத்து", T: "சொல்லப்படுவது", E: "மதிப்பீடு", H: "ஆய்வாளர் விளக்கம்", O: "எங்க விளக்கம்" };
export const TITLE = ["பாபிலோனின் கடைசி அரசன்", "தோண்டினார் · கண்டார் · நகரத்தை விட்டுப் போனார்"];
export const NCH = 7;
// The chronicle tablet, row by row (film/annal.mjs draws it). State of each regnal year ON THE TABLET (ABC 7, BM 35382):
//   "frag" some words can be read · "kept" the entry can be read · "blank" the year is named and nothing follows · "lost" broken away
export const ROWS = ["frag", "frag", "frag", "frag", "lost", "lost", "kept", "kept", "blank", "kept", "kept", "kept", "lost", "lost", "lost", "lost", "lost", "kept"];
export const PARTS = [ch01, ch02];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
