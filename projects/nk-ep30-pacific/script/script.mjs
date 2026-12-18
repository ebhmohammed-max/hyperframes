// EP30 — பசிபிக் மேல விமானம் பறக்காதா? லாஸ் ஏஞ்சலஸ் → டோக்கியோ: ஒரு பயணம், அஞ்சு இடம் (Do planes not fly over the Pacific? One flight, five places). About 9 minutes.
// FORM: one flight followed from gate to gate. The film rides an illustrative Los Angeles → Tokyo flight and pauses at five places on its
// shortest path; at each place one thing is explained where it matters (the flat map at the gate, the engine rule on leaving the coast,
// the nearest runways at the top of the arc, the wind past the date line, the flights that do cross mid-ocean on the descent).
// Opening type LIFE (a passenger and the seat-back map), closing type FACT (planes do cross the Pacific; what they do not fly is the
// straight line of a flat map). See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits, fx) from script/d.mjs → [say, tag, cap, fx]
//   say = what the voice reads (numbers spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen: F பதிவான உண்மை (a recorded fact) · K எங்க கணக்கு (computed for this film from airport coordinates on a
//         sphere, see FACT_SHEET.md) · M பரவலான நம்பிக்கை (the popular belief the film tests) · O கருத்து (our reading)
//   cap = caption text when it differs from `say` (digits)
//   fx  = added picture language for this line (film/fx.mjs)
// Clip ids N01 … N09 in film order. A clip with a `title` opens a place: `stamp` is the line on its card, `sec` its number.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", K: "எங்க கணக்கு", M: "பரவலான நம்பிக்கை", O: "கருத்து" };
export const TITLE = ["பசிபிக் மேல விமானம் பறக்காதா?", "லாஸ் ஏஞ்சலஸ் → டோக்கியோ · ஒரு பயணம், அஞ்சு இடம்"];
import FX from "./fx_table.mjs";
export const CLIPS = [...ch00, ...ch01];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["0", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
