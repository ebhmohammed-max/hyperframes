// EP50 — செங்கிஸ் கான்: இந்தியாவுக்குப் பயந்தாரா? (the user's title asks WHY he was afraid; no source says he was, so the film
// asks WHETHER: YOUTUBE_POLICY.md forbids a title the film does not keep. Topic given by the user, 23 Dec 2026: "Genghis Khan : Why was the
// world's most cruel king afraid of India ?"; 8–12 minutes; "try some different things to this. 1% better than before").
// The subject was touched twice before: EP15 (his life) and EP25, chapter 1 (the Indus, 1221, inside a film on a hundred years of
// Mongol raids). This film takes the ONE question of the title and nothing else.
// FORM: a balance. The title's claim ("he was afraid of India") and the five reasons the old texts and the historians give for the
// turning back are laid on a balance one by one, as six weights: fear, the heat, the road, the omens, home, one man. Each weight
// gets its weight from three things: who says it, when it was written, and whether what he did agrees with it. The balance
// (film/look.mjs, balance()) tilts as the weights are placed. (EP49 set five unrelated cases side by side as a ring of keys; EP48
// ran a clock backwards through one body; EP25 told a century of raids battle by battle and gave four reasons in a last chapter.)
// Opening type EV (the event stated plainly), closing type FACT (a plain fact that answers the opening; no question, no request).
// Differs from EP48 YOU/REF and EP49 CLAIM/OPEN. See ../SERIES_LOG.md and OUTLINE.md.
// Narration script, source of truth. One entry per spoken line, written with S(text, tag) from script/d.mjs → [say, tag, cap];
// picture language is added from script/fx_table.mjs as a fourth field.
//   tag = what kind of statement it is, shown on screen:
//         F பதிவான உண்மை (on record)                      W பழைய ஏடு சொல்றது (what an old chronicle says; none is an eyewitness)
//         T இணையத்துல சொல்றது (the claim as it goes round)   H ஆய்வாளர் விளக்கம் (a researcher's reading)
//         O எங்க வாசிப்பு (our reading: what we found, or did not find, in what we read)
// Clip ids N01 … in film order. A clip with a `title` opens a part: `sec` is the number of the weight (1–6), `kind` the weight in a
// word, `title` the matter, `yr` who says it (the field keeps its old name: the engine and script/build.mjs read it), `stamp` the
// question of the part, `side` the pan (l = the claim of the title, r = a reason of the old texts) and `wt` its weight (0 none,
// 1 a little, 2 heavy, 3 the heaviest): the weights are OUR judgement, said as such in the film.
// The spoken text of a clip is frozen once its narration is recorded (see STATUS.md).
import ch01 from "./ch01.mjs";
export const TAGS = { F: "பதிவான உண்மை", W: "பழைய ஏடு சொல்றது", T: "இணையத்துல சொல்றது", H: "ஆய்வாளர் விளக்கம்", O: "எங்க வாசிப்பு" };
export const TITLE = ["செங்கிஸ் கான்: இந்தியாவுக்குப் பயந்தாரா?", "ஒரு கேள்வி · ஒரு தராசு · ஆறு எடைக்கல்"];
export const NCH = 6;
export const PARTS = [ch01];
let FX = {};
try { FX = (await import("./fx_table.mjs")).default; } catch (e) { if (process.env.FX_STRICT) throw e; }
export const CLIPS = PARTS.flatMap((p, k) => p.map((c) => ({ ...c, part: k + 1 })));
for (const c of CLIPS) c.lines.forEach((l, q) => { const f = FX[c.id] && FX[c.id][q]; if (f) l[3] = f; }); // picture language, kept apart from the frozen spoken text
export const CHAPTERS = [["HOOK", "", "தொடக்கம்"], ...CLIPS.filter((c) => c.title).map((c) => [c.sec, c.stamp, c.title])];
