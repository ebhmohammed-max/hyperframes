// EP52 — திறக்க முடியாத இயந்திரம் · ஆன்டிகிதேரா: நாலு பார்வை. (Not "2,000 வருஷப் பழைய …: எப்படி …?": that is the shape of EP51's title.) Topic chosen by the user from four (25 Dec 2026): the
// Antikythera mechanism; 8–12 minutes; "complete visual and style change, the picture stays the same, improve the script, 1% better".
// FORM: FOUR LOOKS. One corroded lump, and four ways of looking that were brought to it: the eye (1902), rays on film (1971–74),
// slices (X-ray CT, 2005–08), a model (2021). Each part asks the same thing: what could this look read, what could it not?
// Part 5: what no look gives (when, the ring of holes, did it run, the lost two thirds, the machines Cicero names).
// (EP51 engraved a stone again; EP50 weighed six reasons on a balance; EP49 a ring of keys.)
// Opening type YOU, closing type OPEN. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (found, dated, published)            R இயந்திரத்துல படிச்சது (counted or read on the object itself)
//         M ஆய்வாளர் மாதிரி (a reconstruction, a model)         D விவாதத்துல இருக்கு (argued at present)
//         A பழைய ஏடு சொல்றது (an ancient text)                  T இணையத்துல சொல்றது          O எங்க வாசிப்பு (ours)
// A clip with a `title` opens a part: `sec` its number (1–5), `kind` the look in a word, `title` the matter, `yr` the years,
// `stamp` the question of the part. A clip without a title continues its part.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", R: "இயந்திரத்துல படிச்சது", M: "ஆய்வாளர் மாதிரி", D: "விவாதத்துல இருக்கு", A: "பழைய ஏடு சொல்றது", T: "இணையத்துல சொல்றது", O: "எங்க வாசிப்பு" };
export const TITLE = ["திறக்க முடியாத இயந்திரம்", "ஆன்டிகிதேரா: நாலு பார்வை"];
export const NCH = 5;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
