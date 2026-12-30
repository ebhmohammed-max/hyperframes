// EP44 — ஏன் இடது பக்கம்? ("Why does India drive on the left?"). "Under 5 minutes" asked.
// FORM: a rule followed upstream. The keep-left rule is a sentence on paper; the film takes the sentence in force today and walks
// backwards along the papers it came from, stopping at four milestones: 2017 (the regulation in force), 1939 (the Tenth Schedule
// of the Motor Vehicles Act of British India, where the same sentence stands), 1835 (the Highway Act of England, written for
// carts, horses and mules), 1756 (London Bridge) and, behind the last paper, the explanation historians give (the driver's seat).
// The spine on screen is a road with four milestones (film/road.mjs); the walker goes against the direction of time.
// (EP43 checked a story clause by clause; EP42 went down a family tree. This runs backwards through one sentence's ancestors.)
// Opening type LIFE (the morning turn to the left), closing type FACT (the sentence of 1939 is still in force).
// Differs from EP42 CLAIM/REF and EP43 NUM/OPEN. See ../SERIES_LOG.md and OUTLINE.md.
// What is new against EP43 (owner's wish, 15 Dec 2026: "try some different things, 1% better"): see OUTLINE.md, "What is new".
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)            C சட்டத்தின் வாசகம் (the wording of a law or regulation)
//         T சொல்லப்படுவது (the story as it is told)         E மதிப்பீடு (an estimate)
//         H ஆய்வாளர் விளக்கம் (a researcher's explanation)   O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens a milestone: `sec` is its number (1–4), `title` its year,
// `stamp` the question asked there, `card` [milestone lit on the road].
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
export const TAGS = { F: "பதிவான உண்மை", C: "சட்டத்தின் வாசகம்", T: "சொல்லப்படுவது", E: "மதிப்பீடு", H: "ஆய்வாளர் விளக்கம்", O: "எங்க விளக்கம்" };
export const TITLE = ["ஏன் இடது பக்கம்?", "இந்தியாவோட சாலை விதி · பின்னோக்கி · நாலு மைல்கல்"];
export const NCH = 4;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
