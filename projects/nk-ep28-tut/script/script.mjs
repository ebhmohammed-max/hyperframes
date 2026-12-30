// EP28 — ஐயாயிரம் பொருள்: டுட்டன்காமன் கல்லறை, 1922 (Five thousand things: the tomb of Tutankhamun). About 12 minutes.
// FORM: an object register. Each chapter opens one thing found in the tomb, under the number Howard Carter gave it, and that thing answers
// one question (how it was found, why it survived, who he was, how he died, was there a curse). Opening type NUM (a count), closing type Q
// (a question to the viewer, no comment request). See ../SERIES_LOG.md.
// Narration script, source of truth. One file per group of objects (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits, fx) from script/d.mjs → [say, tag, cap, fx]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen: F பதிவான உண்மை · K கார்ட்டர் எழுதினது (Carter's own account) · S ஆய்வு முடிவு (a named study's finding)
//         · U உறுதி இல்லை (told or disputed, not settled) · O கருத்து (our reading, or a historian's)
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs)
// Clip ids N01 … N10 in film order. A clip with a `title` opens an object: `stamp` is the line typed on its card, `sec` its number.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
export const TAGS = { F: "பதிவான உண்மை", K: "கார்ட்டர் எழுதினது", S: "ஆய்வு முடிவு", U: "உறுதி இல்லை", O: "கருத்து" };
export const TITLE = ["ஐயாயிரம் பொருள்", "டுட்டன்காமன் கல்லறை · 1922"];
import FX from "./fx_table.mjs";
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["0", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
