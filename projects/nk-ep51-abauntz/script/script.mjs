// EP51 — 14,000 வருஷப் பழைய "வரைபடம்": இதை எப்படி செஞ்சாங்க? Topic given by the user, 24 Dec 2026: "How Did They Make This 14,000 Year
// old map of the world?"; 15–20 minutes; "try some different things to this. 1% better than before".
// The object is block 1 of Abauntz cave (Navarra, Spain), 13,660 cal BP. The film keeps the user's question (how was it made) and
// tests the three words of the title that goes round: 14,000 (nearly right), map (a reading, disputed), world (no: the land within
// an hour's walk of the cave). The film's own title drops "of the world" and puts "map" in quotation marks: YOUTUBE_POLICY.md
// forbids a title the film does not keep.
// FORM: the stone is engraved again. A drawn stone (film/look.mjs, stone()) gains its lines part by part, in the order the
// excavators worked out, and every line on it has one of three grades: clear / their reading / a guess. (EP50 weighed six reasons
// on a balance; EP49 a ring of keys; EP48 a clock run backwards.) The drawn stone is OUR diagram after the published description,
// not a copy of the tracing: said in the opening and written on the screen.
// Opening type OBJ, closing type RET. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (measured, found, dated)        W அகழ்ந்தவங்க வாசிப்பு (the excavators' reading)
//         E அவங்களோட ஊகம் (offered by them as a guess)   H மத்த ஆய்வாளர் சொல்றது (another researcher)
//         T இணையத்துல சொல்றது                            O எங்க வாசிப்பு (ours)
// A clip with a `title` opens a part: `sec` its number (1–7), `kind` the part in a word, `title` the matter, `yr` a label,
// `stamp` the question of the part. A clip without a title continues its part.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", W: "அகழ்ந்தவங்க வாசிப்பு", E: "அவங்களோட ஊகம்", H: "மத்த ஆய்வாளர் சொல்றது", T: "இணையத்துல சொல்றது", O: "எங்க வாசிப்பு" };
export const TITLE = ["14,000 வருஷப் பழைய “வரைபடம்”", "இதை எப்படி செஞ்சாங்க?"];
export const NCH = 7;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
