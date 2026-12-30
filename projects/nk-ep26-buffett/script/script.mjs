// EP26 — ஒரு சகாப்தத்தின் முடிவு: வாரன் பஃபெட் (The End of an Era: Remembering Warren Buffett). About 11 minutes, hook + 7 chapters.
// Narration script, source of truth. One file per chapter (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits, fx) from script/d.mjs → [say, tag, cap, fx]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen: F பதிவான உண்மை · K அவரே சொன்னது (his own words or his own account) · E மதிப்பீடு (an estimate) · O கருத்து
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs): stat, big, flash (+strike), line, map; cuts: [sentence numbers]; reuse: [shot names]
// Clip ids N01 … N10 in film order: hook N01–N02; ch1 N03; ch2 N04; ch3 N05; ch4 N06; ch5 N07; ch6 N08; ch7 N09–N10.
// A clip with a `title` opens a chapter (chapter card). Quotations are spoken in Tamil; the English originals and their sources are in
// FACT_SHEET.md. The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
import ch05 from "./ch05.mjs";
import ch06 from "./ch06.mjs";
import ch07 from "./ch07.mjs";
export const TAGS = { F: "பதிவான உண்மை", K: "அவரே சொன்னது", E: "மதிப்பீடு", O: "கருத்து" };
export const TITLE = ["ஒரு சகாப்தத்தின் முடிவு", "வாரன் பஃபெட் 1930–2026"];
export const CHAPTERS = [
  ["0", "HOOK", "ஒமாஹா"], ["1", "1941", "ரெண்டு டாலர் லாபம்"], ["2", "1950", "ஆசிரியர்"], ["3", "1964", "பன்னெண்டரை சென்ட்"],
  ["4", "1972", "மிட்டாய் பெட்டி"], ["5", "2008", "எல்லாரும் பயந்தப்போ"], ["6", "2011", "ஒடிசாவிலிருந்து ஒருத்தர்"], ["7", "2026", "கடைசி கடிதம்"],
];
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03, ...ch04, ...ch05, ...ch06, ...ch07];
