// EP29 — அந்தமான் யாருக்கு? 1947: ஒரு தீவுக்கூட்டம், மூணு கோரிக்கை (Whose are the Andamans? 1947: one island chain, three claims). About 20 minutes.
// FORM: a hearing of three claims. The film first describes the thing claimed (the islands and their past), then hears each party in turn
// (Britain's Chiefs of Staff, the Muslim League, the Indian reply), then the outcome, and last a fourth party whom nobody asked: the
// islands' first peoples. Opening type YOU (direct address: look at the map), closing type REF (a reflection, no question, no request).
// See ../SERIES_LOG.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits, fx) from script/d.mjs → [say, tag, cap, fx]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen: F பதிவான உண்மை (a recorded fact) · D ஆவணத்தில் உள்ளது (in the published papers of 1947: minutes,
//         telegrams, letters; quotations are our Tamil translations) · U உறுதி இல்லை (told, estimated or disputed) · O கருத்து (our reading)
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs)
// Clip ids N01 … N15 in film order. A clip with a `title` opens a part: `stamp` is the line on its card, `sec` its number.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
export const TAGS = { F: "பதிவான உண்மை", D: "ஆவணத்தில் உள்ளது", U: "உறுதி இல்லை", O: "கருத்து" };
export const TITLE = ["அந்தமான் யாருக்கு?", "1947 · ஒரு தீவுக்கூட்டம், மூணு கோரிக்கை"];
import FX from "./fx_table.mjs";
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["0", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
