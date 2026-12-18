// EP47 — கோடை வராத வருஷம் (1816, the year without a summer). Topic chosen by the user from four offered; 8–12 minutes asked;
// "try some different things, 1% better": the user asked for the biggest change to be in THE LOOK (see OUTLINE.md).
// FORM: a case history. The year 1816 is examined the way a patient is: two symptoms as they were recorded (snow in June in New
// England; rain without end in western Europe), the causes people named at the time (sunspots, lightning rods, icebergs), then the
// cause, which had happened fourteen months earlier on the other side of the earth, then the test that proved it (a paper of 1913,
// the ice cores, a model study of 2019), and last one symptom that does not hold up (the "Madras freeze" of April 1815).
// The film goes in the order in which the people of 1816 could know things, not in the order in which they happened: the volcano
// is not named before part 4. (EP46 was a chronicle by regnal year; EP45 a list of cargoes on one map.)
// Opening type NUM (half a degree), closing type FACT (what half a degree of average meant for one region's summer).
// Differs from EP45 CLAIM/REF and EP46 EV/OPEN. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)                      W அந்தக் காலத்து எழுத்து (what a text of the time says)
//         T சொல்லப்படுவது (the story as it is told)         E மதிப்பீடு (an estimate)
//         H ஆய்வாளர் விளக்கம் (a researcher's reading)      O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens a part: `sec` is its number (1–6), `kind` its place in the case history,
// `yr` the date, `stamp` the place or the matter in a few words.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", W: "அந்தக் காலத்து எழுத்து", T: "சொல்லப்படுவது", E: "மதிப்பீடு", H: "ஆய்வாளர் விளக்கம்", O: "எங்க விளக்கம்" };
export const TITLE = ["கோடை வராத வருஷம்", "ஜூன் மாசப் பனி · நூறு வருஷம் தெரியாத காரணம்"];
export const NCH = 6;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
