// EP41 — வாயேஜர் 1 (Voyager 1). "6+ minutes" asked; the film is about 7 minutes.
// Topic as chosen: "Voyager 1: the farthest thing humans have made, and what it still sends back".
// FORM: a switch-off list. Voyager 1 left with ten science instruments and a power supply that loses about 4 watts a year; the
// engineers keep a list of what to turn off, and in which order. The film reads that list in order, in five steps (கட்டம்):
// (1) the eyes: the cameras, off in 1990 after the last look back; (2) the border: 2012, crossed with the instrument for it already
// dead; (3) the repair: 2023–2025, fixed from a day away; (4) the last two: 2025–2026, and the state in December 2026; (5) after:
// what happens when the last lamp is out. Every chapter opens on the lamp board (film/probe.mjs): ten lamps, the dark ones with
// their year, and the line from Earth to the craft with the light time at that date.
// (EP40 walked a place in seven stations; EP39 was six double entries; EP32 counted down hours of one night. This is a list of
// subtractions over 49 years.)
// Opening type YOU (direct address: you send a "hello" by radio now; at one place it arrives tomorrow at this time), closing type
// FACT (a plain fact that answers the opening: the reply takes another day, and every second the distance grows by 17 km).
// Differs from EP39 CLAIM/OPEN and EP40 EV/Q. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with L(say, tag, digits) from script/d.mjs →
// [say, tag, cap]; picture language is added from script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = what kind of statement it is, shown on screen:
//         A அளந்த எண் (a measured figure: a distance, a speed, a date of an event on the craft)
//         K நாசா சொன்னது (what NASA / JPL has published about the craft: status, causes, repairs)
//         E மதிப்பீடு (an estimate or a forecast)
//         F பதிவான உண்மை (on record: the history of the flight)
//         O எங்க விளக்கம் (our explanation or our comparison)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–5), `title` its name, `stamp` one
// line under the title, `card` [lamps dark at the end of the chapter, place of the craft on the Earth–Voyager line (0..1), the
// text over that line].
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
export const TAGS = { A: "அளந்த எண்", K: "நாசா சொன்னது", E: "மதிப்பீடு", F: "பதிவான உண்மை", O: "எங்க விளக்கம்" };
export const TITLE = ["வாயேஜர் 1", "மனிதன் செய்ததில் மிகத் தொலைவில் · இன்னும் என்ன அனுப்புகிறது?"];
export const NCH = 5;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
