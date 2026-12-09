// AW EP01 — ස්ටෝන්හෙන්ජ්: ඇවිදින ගල් (Stonehenge: the stones that walked). About 10 minutes.
// FORM: three suspects on trial — ICE, SEA, LAND — each given the same evidence card and the same
// verdict format; then the fourth stone (Scotland, 2024) and the contested first home (Waun Mawn).
// Opening type CLAIM (the argument stated first), closing type FACT (a plain fact that answers the
// opening; no question, no request). See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins
// them in film order. One entry per spoken line, written with L(say, tag, digits) from script/d.mjs
// → [say, tag, cap]. The spoken text is frozen once its narration is recorded (see STATUS.md).
//   tag = evidence label on screen:
//         F සටහන් වූ කරුණ (on record: a paper, an excavation, a measured stone)
//         C විද්වතාගේ අදහස (a named researcher's interpretation)
//         T පරීක්ෂණයෙන් (from an experiment or measurement run in modern times)
//         R කතාව හෝ විශ්වාසය (legend or belief, stated with respect, not weighed)
//         O අපේ තක්සේරුව (our verdict, clearly ours)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–7),
// `stamp` the line on its card.
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
export const TAGS = { F: "සටහන් වූ කරුණ", C: "විද්වතාගේ අදහස", T: "පරීක්ෂණයෙන්", R: "කතාව හෝ විශ්වාසය", O: "අපේ තක්සේරුව" };
export const TITLE = ["ස්ටෝන්හෙන්ජ්: ඇවිදින ගල්", "ත්‍රිවිධ මත, එකම සාක්ෂි මේසය"];
export const NCH = 7;
export const CLIPS = [...ch00, ...ch01, ...ch02];
export const CHAPTERS = CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title]);
