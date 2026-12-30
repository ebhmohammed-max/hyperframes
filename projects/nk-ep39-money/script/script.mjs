// EP39 — பணம் எப்படி உருவாகுது? (How is money created?) 20–30 minutes.
// Topic as given: "How is Money Created? – Everything You Need to Know".
// FORM: six transactions, each written on both sides of a balance sheet. Money is made by double entry, so the film is told in
// double entries: (1) a note, (2) a loan, (3) what limits the loan, (4) the Reserve Bank's own money, (5) the government,
// (6) where money is destroyed; then the three books are read together. Every chapter opens on a two-sided card: whose book it
// is, what is written on the asset side, what is written on the liability side, "கணக்கு n / 6". One invented borrower (Selvi,
// a loan of ten lakh rupees) is carried through transactions 2, 3 and 6; the film says she is an example.
// (EP35 used a register of rows with four columns; this is a different thing: two sides that must stay equal.)
// Opening type CLAIM (most money is not printed; banks write it when they lend: stated first, then shown), closing type OPEN
// (whether private banks should hold the power to create money: a dispute of the record itself, stated and left; not put to
// the viewer, no request).
// See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One file per group of clips (script/chNN.mjs); this file joins them in film order.
// One entry per spoken line, written with L(say, tag, digits) from script/d.mjs → [say, tag, cap]; picture language is added from
// script/fx_table.mjs as a fourth field.
//   say = what the voice reads (numbers and years spelled out, foreign names in Tamil letters)
//   tag = what kind of statement it is, shown on screen:
//         S சட்டம் · விதி (a law or a rule in force: the RBI Act, the Coinage Act, capital and reserve rules, the FRBM Act)
//         B மத்திய வங்கி சொல்வது (what a central bank has itself published: the Bank of England's article of 2014, the RBI)
//         N வெளியான எண் (a published figure, with its date)
//         F பதிவான உண்மை (on record: an event, a date, what is printed on a note, what a government or a campaign said)
//         O எங்க விளக்கம் (our explanation, our example or our comparison; Selvi and her loan are of this kind)
//   cap = caption text when it differs from `say` (digits)
// Clip ids N01 … in film order. A clip with a `title` opens a chapter: `sec` is its number (1–6 the transactions, 7 the reading of the
// three books together), `title` its name, `stamp` "<whose book> · <one line under the title>", `card` [asset side, liability side].
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch00 from "./ch00.mjs";
import ch01 from "./ch01.mjs";
export const TAGS = { S: "சட்டம் · விதி", B: "மத்திய வங்கி சொல்வது", N: "வெளியான எண்", F: "பதிவான உண்மை", O: "எங்க விளக்கம்" };
export const TITLE = ["பணம் எப்படி உருவாகுது?", "அச்சகத்தில் அல்ல · ஒரு கணக்குப் புத்தகத்தில்"];
export const NCH = 7;
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = [...ch00, ...ch01];
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
