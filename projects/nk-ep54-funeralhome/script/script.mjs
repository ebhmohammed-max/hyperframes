// EP54 — மம்மி செஞ்ச பட்டறை கிடைச்சது · குவளை மேல எழுதினதும், குவளைக்குள்ள இருந்ததும். Topic and title given by the user (31 Dec 2026):
// "We Found an Ancient Egyptian Funeral Home Full of Mummies"; 8–12 minutes; "try some different things, complete visual and style
// change, the picture stays the same, improve the script, 1% better".
// FORM: ONE SHAFT FOLLOWED DOWN BY THE METRE (0 m, 13 m, 13 m inside the cups, 30 m, 0 m again). The film goes down where the
// excavators went down; each part hands a question to the next depth. See ch01.mjs.
// (EP53 set a question beside three comparisons; EP52 looked four ways at one object; EP51 engraved a stone again. EP38 read one
// trench as four layers of TIME; here depth is not time: it is function, 13 m the workshop, and price, 30 m the costliest tomb.)
// Opening type EV, closing type REF. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F கண்டெடுத்தது (found in the dig, or on record)          W அப்ப எழுதினது (written at the time: on a cup, by Herodotus)
//         S ஆய்வக முடிவு (a finding of the residue study, 2023)    R அகழ்வாளர் விளக்கம் (the excavators' reading of what was found)
//         O எங்க வாசிப்பு (ours: a reading, a comparison)          X இன்னும் தெரியாது (not known, or the reports disagree)
// A clip with a `title` opens a part: `sec` its number (1–5), `kind` the place in a word, `title` the matter, `yr` its depth,
// `stamp` the question of the part. A clip without a title continues its part.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "கண்டெடுத்தது", W: "அப்ப எழுதினது", S: "ஆய்வக முடிவு", R: "அகழ்வாளர் விளக்கம்", O: "எங்க வாசிப்பு", X: "இன்னும் தெரியாது" };
export const TITLE = ["மம்மி செஞ்ச பட்டறை கிடைச்சது", "குவளை மேல எழுதினதும், குவளைக்குள்ள இருந்ததும்"];
// depth in metres of each part (0 = the opening): the shaft gauge of film/look.mjs stands here while the part runs
export const DEPTH = [0, 0, 13, 13, 30, 0];
export const NCH = 5;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
