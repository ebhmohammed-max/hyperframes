// EP38 — வெரோவோகோமோகோ (Werowocomoco, the town of the Powhatan paramount chief in Virginia). 20–30 minutes.
// Topic as given: "Archaeologists Unearthed Something in Virginia That Doesn't Match What We Know About Powhatan people".
// FORM: one trench read from the top down. The film goes down through four layers of time at one place, each older than the one
// above it (the ploughed surface of 1996–2003 → the two years of the English visits, 1607–1609 → the two ditches of the 1400s →
// the first ditch of about 1200), setting what the English wrote against what the ground gave; then it climbs back to the surface
// and to today, because the people of this story still live there. Every chapter opens on a layer card (a soil profile with the
// layer lit, its years, "அடுக்கு n / 4"). The four layers are a drawing of time, not the real section of the site: the film says so.
// Opening type NUM (a depth: one and a half feet), closing type REF (a reflection, no question, no request).
// See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         D காகிதத்தில் உள்ளது (a paper of the time: John Smith's books, the map sent to Spain in 1608, the ambassador's letter)
//         G மண்ணில் கிடைத்தது (found in the ground or measured: a feature, an object, a size, a laboratory date, tree rings)
//         R ஆய்வாளர் வாசிப்பு (what researchers or historians make of it: an interpretation, including older assumptions)
//         F பதிவான உண்மை (on record: modern events, names, dates, how a method works)
//         O எங்க வாசிப்பு (our reading)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–4 the layers, 5 the return to the
// surface), `title` the name of the layer, `stamp` its years.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
export const TAGS = { D: "காகிதத்தில் உள்ளது", G: "மண்ணில் கிடைத்தது", R: "ஆய்வாளர் வாசிப்பு", F: "பதிவான உண்மை", O: "எங்க வாசிப்பு" };
export const TITLE = ["ஒன்றரை அடி ஆழத்தில்", "பவ்ஹாட்டனின் தலைநகரம் · காகிதம் சொன்னது, மண் சொன்னது"];
export const NCH = 5;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00, ...ch01];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
