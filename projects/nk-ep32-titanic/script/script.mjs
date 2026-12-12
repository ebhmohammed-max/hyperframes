// EP32 — டைட்டானிக்: ஆறு எச்சரிக்கை (The Titanic: six warnings). 10 to 15 April 1912, by the clock. About 11 minutes.
// FORM: a wireless log read by the clock. The film has no chapters by theme; it has seven clock times (ship's time), each on a card with
// a clock face, the date and a count of the ice messages so far. The spine is the six ice messages of Sunday 14 April as the British
// inquiry listed them: who sent each, at what time, and how far the paper got inside the ship. The night was reconstructed by the two
// inquiries of 1912 from exactly these things (the wireless messages and sworn testimony about the hours), so the film is told the way
// its sources are built.
// Opening type NUM (a number: six), closing type REF (a reflection, no question). See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and times spelled out, foreign names in Tamil letters)
//   tag = evidence label on screen:
//         F பதிவான உண்மை (on record: the text of a wireless message, a figure of the report, a rule in force)
//         S விசாரணையில் சொன்ன சாட்சியம் (said under oath by a survivor at one of the two inquiries; nobody else can confirm it)
//         V விசாரணையின் முடிவு (a finding or a calculation of the court)
//         D பதிவுகள் முரண்படுது (the records or the inquiries differ)
//         K எங்க கணக்கு (counted or drawn for this film) · O கருத்து (our reading)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a clock time: `sec` is its number (1–7), `stamp` the date on its card,
// `clock` [hour 0–23, minute] the ship's time the clock face shows, `count` how many of the six messages have come in by then.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", S: "விசாரணையில் சொன்ன சாட்சியம்", V: "விசாரணையின் முடிவு", D: "பதிவுகள் முரண்படுது", K: "எங்க கணக்கு", O: "கருத்து" };
export const TITLE = ["டைட்டானிக்: ஆறு எச்சரிக்கை", "1912 ஏப்ரல் 10–15 · விசாரணைப் பதிவுகளிலிருந்து, மணிக்கு மணி"];
import FX from "./fx_table.mjs";
export const CLIPS = [...ch00, ...ch01];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
