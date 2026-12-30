// EP48 — பனி மனிதன் ஓட்ஸி (Ötzi the Iceman: a 5,300-year-old murder). Topic given by the user; 15–20 minutes asked;
// "try some different things": the user allowed a new form AND a new screen design; the picture style stays the series style.
// FORM: the clock run backwards. The film starts at the moment of death and steps back, one piece of evidence at a time, each
// with its own clock: the arrow (0), the stomach (−2 hours), the pollen in the gut (−33 hours), the cut hand (−1 day or more),
// then a stop at the scene (the axe that was left), the fingernail (−4 months), the tooth enamel and the genome (−45 years),
// then forward through the ice (+5,300 years), and last the state of the file: what is known and what is not.
// (EP47 was a case history told in the order of learning; EP46 a chronicle by regnal year.)
// Opening type YOU (the viewer holds the case), closing type REF (a reflection, no question, no request).
// Differs from EP46 EV/OPEN and EP47 NUM/FACT. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)                      W அந்தக் காலத்து எழுத்து (what a text of the time says)
//         T சொல்லப்படுவது (the story as it is told)         E மதிப்பீடு (an estimate)
//         H ஆய்வாளர் விளக்கம் (a researcher's reading)      O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens a part: `sec` is its number (1–10), `kind` the reading of the clock,
// `yr` the piece of evidence, `stamp` the matter in a few words.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", T: "சொல்லப்படுவது", E: "மதிப்பீடு", H: "ஆய்வாளர் விளக்கம்", O: "எங்க விளக்கம்" };
export const TITLE = ["பனி மனிதன் ஓட்ஸி", "5,300 வருஷம் பழைய கொலை · பின்னோக்கி ஓடும் கடிகாரம்"];
export const NCH = 10;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
