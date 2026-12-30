// EP49 — வரலாற்றுல இருந்த இடைவெளிகள் (the user's topic: "Hidden Gaps In History We Now Understand"); 8–12 minutes asked;
// "try some different things, 1% better": the user allowed a new form and a new screen design; the picture style and the voice stay.
// FORM: a ring of keys. Five gaps in history that were closed, taken in the order of the year in which the key was found, and the
// unit is the key, not the event: one word (1837, Ashoka), one sentence (1915, the Hittites), one seal (1924, the Indus cities),
// one beam of light (2012, the city round Angkor), one tooth (2022, where the Black Death began). Each key is small and each
// lock is large. The sixth lock has no key: the Indus signs, on the very seal that was key 3.
// (EP48 ran a clock backwards through one body; EP47 was one case history told in the order of learning.)
// Opening type CLAIM (a gap is a lock whose key is lost, not an empty place), closing type OPEN (the lock that is still shut;
// not put to the viewer, no request). Differs from EP47 NUM/FACT and EP48 YOU/REF. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)                      W அந்தக் காலத்து எழுத்து (what a text of the time says)
//         T சொல்லப்படுவது (the story as it is told)         E மதிப்பீடு (an estimate)
//         H ஆய்வாளர் விளக்கம் (a researcher's reading)      O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens a part: `sec` is the number of the lock (1–6), `kind` the key,
// `yr` the year the key was found, `stamp` the matter in a word or two, `title` the gap.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", W: "அந்தக் காலத்து எழுத்து", E: "மதிப்பீடு", H: "ஆய்வாளர் விளக்கம்", O: "எங்க விளக்கம்" };
export const TITLE = ["வரலாற்றுல இருந்த இடைவெளிகள்", "அஞ்சு பூட்டு · அஞ்சு சின்ன சாவி · திறக்காத ஒண்ணு"];
export const NCH = 6;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
