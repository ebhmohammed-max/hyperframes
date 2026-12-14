// EP42 — முகலாயப் பேரரசு (the Mughal Empire). "10–15 minutes" asked.
// FORM: one family tree read from the top down, seven generations (தலைமுறை 1–7): Babur, Humayun, Akbar, Jahangir, Shah Jahan,
// Aurangzeb, and the generation after him. At each generation the same two questions: how many stood for the throne, and what
// did the winner pay for it. The spine on screen is the tree itself (film/tree.mjs): the brothers of each generation beside the
// winner, the losers marked with what became of them.
// (EP41 read a switch-off list in five steps; EP40 walked a cave in seven stations. This is a genealogy; its unit is a handover.)
// Opening type CLAIM (the argument first: the lack of a succession rule made the empire strong and the same lack ended it),
// closing type REF (a reflection, no question). Differs from EP40 EV/Q and EP41 YOU/FACT. See ../SERIES_LOG.md and OUTLINE.md.
// The film's improvement over EP41 (owner's wish, 14 Dec 2026): each KIND of statement has its own treatment on screen
// (script/fx_table.mjs, film/fx.mjs), and the facts were checked before the recording.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)            C அந்தக் காலத்தில் எழுதியது (written at the time: Babur, Abul Fazl, Bernier)
//         T சொல்லப்படுவது (a tradition)         E மதிப்பீடு (an estimate)
//         H வரலாற்றாசிரியர் பார்வை (a historian's reading)   O எங்க விளக்கம் (our explanation)
// Clip ids N01 … in film order. A clip with a `title` opens a generation: `sec` is its number (1–7), `title` the name,
// `stamp` one line under it, `card` [generation shown on the tree].
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
export const TAGS = { F: "பதிவான உண்மை", C: "அந்தக் காலத்தில் எழுதியது", T: "சொல்லப்படுவது", E: "மதிப்பீடு", H: "வரலாற்றாசிரியர் பார்வை", O: "எங்க விளக்கம்" };
export const TITLE = ["முகலாயப் பேரரசு", "ஒரு குடும்பம் · ஒரு அரியணை · அரியணையா, சவப்பெட்டியா?"];
export const NCH = 7;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
