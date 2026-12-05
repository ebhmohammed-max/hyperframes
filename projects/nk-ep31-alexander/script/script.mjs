// EP31 — மாவீரன் அலெக்சாண்டர்: 13 வருஷம், வருஷத்துக்கு ஒரு அத்தியாயம் (Alexander the Great: thirteen years, one chapter a year). About 65–70 minutes.
// FORM: annals. After an opening and a chapter on what came before, the film counts the thirteen calendar years of the reign
// (336/335 BC … 323 BC), one chapter a year, each under a card with the year, his age and the distance marched so far; a last chapter
// follows the body and the empire after his death. Every statement carries a label saying what kind of knowledge it is, because the
// five surviving accounts were written about 300 to 500 years after him and often disagree.
// Opening type EV (the plain statement of an event: the soldiers file past the dying king), closing type OPEN (an unsolved question of
// the record, not put to the viewer: where the body is). See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits, fx) from script/d.mjs → [say, tag, cap, fx]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         F பதிவான உண்மை (independent evidence: excavation, inscription, coin, a record written at the time, or plain geography)
//         A பழைய நூல்கள் சொல்வது (told by the surviving ancient accounts)
//         D நூல்கள் முரண்படுது (the accounts differ, or the ancients themselves doubt it)
//         G பின்னால வந்த கதை (a legend that grew later)
//         K எங்க கணக்கு (computed for this film) · O கருத்து (our reading)
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (0 = before the count, 1–13 = the years,
// 14 = after), `stamp` the line on its card.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
export const TAGS = { F: "பதிவான உண்மை", A: "பழைய நூல்கள் சொல்வது", D: "நூல்கள் முரண்படுது", G: "பின்னால வந்த கதை", K: "எங்க கணக்கு", O: "கருத்து" };
export const TITLE = ["மாவீரன் அலெக்சாண்டர்", "13 வருஷம் · வருஷத்துக்கு ஒரு அத்தியாயம்"];
import FX from "./fx_table.mjs";
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03, ...ch04];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
