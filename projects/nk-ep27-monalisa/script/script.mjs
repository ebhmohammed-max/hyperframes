// EP27 — காலி சுவர்: மோனா லிசா திருட்டு, 1911 (The Empty Wall: the theft of the Mona Lisa). About 11 minutes.
// FORM: a police file, told in the order the investigators learned things. The thief is not named until entry 7; how he did it is told
// only then, as his statement. Not the series' usual "two hook clips, title, seven numbered chapters": one opening clip that states the
// claim, a file cover, then nine dated file entries. Opening type CLAIM, closing type FACT (see ../SERIES_LOG.md).
// Narration script, source of truth. One file per group of entries (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits, fx) from script/d.mjs → [say, tag, cap, fx]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen: F பதிவான உண்மை · V அவர் வாக்குமூலம் (Peruggia's own account, which varied) · K அவரே சொன்னது
//         (another person's own words) · U உறுதி இல்லை (told, but not confirmed) · O கருத்து (our reading, or historians')
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs)
// Clip ids N01 … N10 in film order. A clip with a `title` opens a file entry: `stamp` is the date typed on its card, `sec` its number.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
export const TAGS = { F: "பதிவான உண்மை", V: "அவர் வாக்குமூலம்", K: "அவரே சொன்னது", U: "உறுதி இல்லை", O: "கருத்து" };
export const TITLE = ["காலி சுவர்", "மோனா லிசா திருட்டு · 1911"];
import FX from "./fx_table.mjs";
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03, ...ch04];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["0", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
