// EP37 — லியோனார்டோ டா வின்சி (Leonardo da Vinci, 1452–1519). 60+ minutes.
// FORM: twelve lines in his own hand. He left more than 7,000 pages of notes and almost nothing in them about himself, but in a few
// places he wrote a dated or datable line in the margin: a work begun, an arrival, a death. The film reads his life through twelve
// such lines in order of time. Every chapter opens on a line card (the line in Tamil, its date, the manuscript, "வரி n / 12") and then
// tells what stood round that line: papers of the time, the works, and what later writers added. Line 1 is his grandfather's, written
// on the night he was born; the film says so. An afterword follows the papers after his death.
// Opening type LIFE (an old man breaks off a sum because the soup is getting cold), closing type FACT (where that page is today).
// See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         H அவர் கையெழுத்தில் (a line in his own hand, from a notebook or a drawing; our translation, shortened)
//         D ஆவணத்தில் உள்ளது (a paper of the time by another hand: family note, tax return, court record, contract, account book, diary)
//         F பதிவான உண்மை (on record: a date, a size, a place, where a work is today, what scholars accept)
//         V பிற்கால எழுத்தாளர் சொல்வது (told by a writer after his death, chiefly Vasari 1550/1568; a story, not a record)
//         O எங்க வாசிப்பு (our reading)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–12, then "13" for the afterword),
// `title` the line itself, `stamp` its date, kind of paper and present home.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
export const TAGS = { H: "அவர் கையெழுத்தில்", D: "ஆவணத்தில் உள்ளது", F: "பதிவான உண்மை", V: "பிற்கால எழுத்தாளர் சொல்வது", O: "எங்க வாசிப்பு" };
export const TITLE = ["லியோனார்டோ டா வின்சி", "ஏழாயிரம் தாள்கள் · அவர் கையால் எழுதிய பன்னிரண்டு வரிகள்"];
export const NCH = 13;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03, ...ch04];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
