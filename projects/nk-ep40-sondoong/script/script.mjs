// EP40 — உலகின் மிகப் பெரிய குகை (Hang Sơn Đoòng, Vietnam). 10–15 minutes.
// Topic as given: "The World's Largest Cave: It Has a Forest, a River, and Clouds Inside".
// FORM: a survey line. The cave is walked once, from the entrance to the far exit, in the order the first survey team walked it
// in April 2009 and March 2010, and stopped at seven stations: (1) the entrance, (2) the river, (3) the great passage, (4) the
// first skylight, where the clouds form, (5) the forest, (6) the pearls and the wall, (7) the exit. At every station the same two
// questions: what is here, and why is it here. The title's three things (river, clouds, forest) come in the order the walker
// meets them, and the walk shows that they are three effects of one cause. Every chapter opens on a station card: "நிலையம் n / 7",
// the long section of the cave with the walker's place on it, and the cross-section of the passage at that station drawn to
// scale beside a yardstick the Tamil viewer knows (the vimana of the Big Temple at Thanjavur, 216 ft as usually given).
// (EP30 followed one flight and stopped at five places to test a claim about routes; this is a survey of one place in the
// surveyors' own order, with a measured section at each stop. EP38 read one trench downwards in time; EP39 was six double entries.)
// Opening type EV (an event: a storm in December 1990, a man at a hole that blows wind), closing type Q (a question left with
// the viewer: is another such hole blowing somewhere in that forest now). Differs from EP37 LIFE/FACT, EP38 NUM/REF, EP39 CLAIM/OPEN.
// See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with L(say, tag, digits) from script/d.mjs →
// [say, tag, cap]; picture language is added from script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = what kind of statement it is, shown on screen:
//         A அளந்த எண் (a measured figure of the survey: a length, a height, a width, the volume)
//         K ஆய்வாளர்கள் எழுதியது (what the explorers themselves wrote: Limbert and others, Boletín Geológico y Minero, 2016)
//         E மதிப்பீடு (an estimate or a dating: ages, flood flow)
//         F பதிவான உண்மை (on record: a date, an event, a rule, what the tour operator or the province has published)
//         O எங்க விளக்கம் (our explanation or our comparison: how limestone dissolves, why a cloud forms, the Thanjavur yardstick)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter (a station): `sec` is its number (1–7), `title` its name,
// `stamp` one line under the title, `card` [height in metres, width in metres (null where the paper gives none), height of the wall
// in metres (station 6 only)] of the passage at that station (null at the exit).
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
export const TAGS = { A: "அளந்த எண்", K: "ஆய்வாளர்கள் எழுதியது", E: "மதிப்பீடு", F: "பதிவான உண்மை", O: "எங்க விளக்கம்" };
export const TITLE = ["உலகின் மிகப் பெரிய குகை", "உள்ளே ஒரு ஆறு · மேகம் · ஒரு காடு"];
export const NCH = 7;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
