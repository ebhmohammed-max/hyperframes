// EP53 — பிரிட்டிஷ் இந்தியாவை ஆளாம இருந்திருந்தா? · வரலாறு விட்டு வெச்ச மூணு ஒப்பீடு. Topic and title given by the user (30 Dec 2026):
// "What If the British Never Ruled India?"; 8–12 minutes; "try some different things, complete visual and style change, the
// picture stays the same, improve the script, 1% better".
// FORM: A FORK AND THREE COMPARISONS. A history that did not happen has no document, so the film does not imagine it: it reads
// the three comparisons history left beside it (inside: the princely states; outside: the Asia nobody ruled; before: the line
// before 1757), asks each "what does it show, and why is it not a clean comparison?", and then fills the road not taken with only
// what they allow. What none of them can say stays blank.
// (EP52 looked four ways at one object; EP51 engraved a stone again; EP50 weighed six reasons on a balance.)
// Opening type NUM, closing type FACT. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record: a date, a law, a census)        E ஆய்வாளர் மதிப்பீடு (a researcher's estimate: Maddison, famine tolls)
//         S ஆய்வு முடிவு (the finding or argument of a named study)    T இணையத்துல சொல்றது (what goes round online)
//         O எங்க வாசிப்பு (ours: a reading, an inference)              X யாராலயும் சொல்ல முடியாது (no comparison answers it)
// A clip with a `title` opens a part: `sec` its number (1–5), `kind` the comparison in a word, `title` the matter, `yr` its span,
// `stamp` the question of the part. A clip without a title continues its part.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", E: "ஆய்வாளர் மதிப்பீடு", S: "ஆய்வு முடிவு", T: "இணையத்துல சொல்றது", O: "எங்க வாசிப்பு", X: "யாராலயும் சொல்ல முடியாது" };
export const TITLE = ["பிரிட்டிஷ் இந்தியாவை ஆளாம இருந்திருந்தா?", "வரலாறு விட்டு வெச்ச மூணு ஒப்பீடு"];
export const NCH = 5;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
