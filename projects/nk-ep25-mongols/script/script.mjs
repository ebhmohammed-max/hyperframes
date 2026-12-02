// EP25 — மங்கோலியர்கள்: இந்தியாவை ஏன் வெல்லலை? (Why did the Mongols fail to conquer India?). About 25 minutes, hook + 7 chapters.
// Narration script, source of truth. One file per chapter (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits, fx) from script/d.mjs → [say, tag, cap, fx]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen: F பதிவான உண்மை · K பழைய நூல் சொல்வது · E இன்றைய ஆய்வாளர் பார்வை · S பிற்கால கதை · O கருத்து
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs): stat, big, flash (+strike), line, map; cuts: [sentence numbers]; reuse: [shot names]
// Clip ids N01 … N22 in film order: hook N01–N02; ch1 N03–N05; ch2 N06–N08; ch3 N09–N11; ch4 N12–N14; ch5 N15–N17; ch6 N18–N20; ch7 N21–N22.
// A clip with a `title` opens a chapter (chapter card). The film keeps apart on screen: what is recorded beyond dispute (F), what a
// chronicler of the time wrote, numbers included (K), how historians read it today (E), and stories added later (S).
// Sources and doubts: FACT_SHEET.md. The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
import ch02 from "./ch02.mjs";
import ch03 from "./ch03.mjs";
import ch04 from "./ch04.mjs";
import ch05 from "./ch05.mjs";
import ch06 from "./ch06.mjs";
import ch07 from "./ch07.mjs";
export const TAGS = { F: "பதிவான உண்மை", K: "பழைய நூல் சொல்வது", E: "இன்றைய ஆய்வாளர் பார்வை", S: "பிற்கால கதை", O: "கருத்து" };
export const TITLE = ["மங்கோலியர்கள்", "இந்தியாவை ஏன் வெல்லலை?"];
export const CHAPTERS = [
  ["0", "HOOK", "சிந்து நதிக்கரை"], ["1", "1221", "திரும்பிப் போன கான்"], ["2", "1241", "லாகூர்"], ["3", "1266", "பால்பன் போட்ட கோடு"],
  ["4", "1299", "கீலி"], ["5", "1303", "இன்னும் ஒரு மாசம்"], ["6", "1305", "கடைசி படையெடுப்பு"], ["7", "தீர்ப்பு", "ஏன் தோத்தாங்க?"],
];
export const CLIPS = [...ch00, ...ch01, ...ch02, ...ch03, ...ch04, ...ch05, ...ch06, ...ch07];
