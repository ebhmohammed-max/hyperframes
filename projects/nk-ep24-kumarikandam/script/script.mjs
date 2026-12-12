// EP24 — குமரிக்கண்டம்: கதையா, வரலாறா? (Kumari Kandam: legend or history?). About 25 minutes, hook + 7 chapters.
// Narration script, source of truth. One file per chapter (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line: [say, tag?, cap?, fx?]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen: T பழைய நூல் சொல்வது · C பிற்கால கூற்று · A அறிவியல் சான்று · F பதிவான உண்மை · O கருத்து
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs): stat, big, flash (+strike), line, map; cuts: [sentence numbers]; reuse: [shot names]
// Clip ids N01 … N22 in film order: hook N01–N02; ch1 N03–N05; ch2 N06–N08; ch3 N09–N11; ch4 N12–N14; ch5 N15–N17; ch6 N18–N20; ch7 N21–N22.
// A clip with a `title` opens a chapter (chapter card). The film keeps three things apart on screen: what the old texts say (T),
// what writers of the 19th and 20th centuries added (C), and what has been measured (A). Sources and doubts: FACT_SHEET.md.
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
import ch05 from "./ch05.mjs";
import ch06 from "./ch06.mjs";
import ch07 from "./ch07.mjs";
export const TAGS = { T: "பழைய நூல் சொல்வது", C: "பிற்கால கூற்று", A: "அறிவியல் சான்று", F: "பதிவான உண்மை", O: "கருத்து" };
export const TITLE = ["குமரிக்கண்டம்", "கதையா, வரலாறா?"];
export const CHAPTERS = [
  ["0", "HOOK", "குமரி முனை"], ["1", "பழைய நூல்கள்", "கடல்கோள்"], ["2", "லண்டன், 1864", "லெமூரியா"], ["3", "சென்னை, 1903", "ரெண்டு கதை, ஒரு பேரு"],
  ["4", "கடல் தரை", "நகரும் கண்டங்கள்"], ["5", "20,000 வருஷம் முன்னாடி", "கடல் ஏறின காலம்"], ["6", "வாய்மொழி", "நினைவு"], ["7", "இன்னிக்கு", "தீர்ப்பு"],
];
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03, ...ch04, ...ch05, ...ch06, ...ch07];
