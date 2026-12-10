// AW EP02 — ගොබක්ලි තේපේ: කන්ද යටේ තිබුණු ලෝකය (Göbekli Tepe: the world under the hill).
// About 15 minutes. FORM: two readings of one site put to the same three questions — a case board
// the viewer can read himself, the way EP01's evidence table let him read the transport question.
// Opening type CLAIM (the argument stated first), closing type OPEN (the board stays open).
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins
// them in film order. One entry per spoken line, written with L(say, tag, digits) from script/d.mjs
// → [say, tag, cap]. The spoken text is frozen once its narration is recorded (see STATUS.md).
//   tag = evidence label on screen:
//         F සටහන් වූ කරුණ (on record: a paper, an excavation, a measured stone)
//         C විද්වතාගේ අදහස (a named researcher's interpretation)
//         T පරීක්ෂණයෙන් (from an experiment or measurement run in modern times)
//         R කතාව හෝ විශ්වාසය (legend or belief, stated with respect, not weighed)
//         O අපේ තක්සේරුව (our verdict, clearly ours)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–10),
// `stamp` the line on its card.
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
export const TAGS = { F: "සටහන් වූ කරුණ", C: "විද්වතාගේ අදහස", T: "පරීක්ෂණයෙන්", R: "කතාව හෝ විශ්වාසය", O: "අපේ තක්සේරුව" };
export const TITLE = ["ගොබක්ලි තේපේ: කන්ද යටේ තිබුණු ලෝකය", "කියුම් දෙකක්, ප්‍රශ්න තුනක්"];
export const NCH = 15;
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03, ...ch04];
export const CHAPTERS = CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title]);
