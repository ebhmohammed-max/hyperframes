// EP54: picture language per line (kept apart from the frozen spoken text). Format: see film/fx.mjs.
// A plate waits for words of its line: `from`, `until`, `at` are sentence numbers from 0 (a colon ends a sentence too, and so does the
// full stop of கி.மு.) or a piece of the SPOKEN text (numbers in words). `cuts` count the caption units (split at . ? ! only).
// PLATE RULE: every word and figure on a plate is said by the voice in that line (a figure may stand in numerals).
// A full plate (pair, doc, term, page) is cut in the rock and hides the picture; year and chips are cards over the picture.
// kind `page` = words WRITTEN at the time (ink on a clay sherd): a cup's label, Herodotus.
export default {
  N01: {
    0: { p: [{ k: "year", y: "2016", sub: "சக்காரா · எகிப்து-ஜெர்மன் அகழ்வுக் குழு", from: 2, until: 3 }, { k: "chips", w: ["42 டன் மண்"], at: 3, from: 3, low: true }] },
    1: { p: [{ k: "chips", w: ["13 மீட்டர் கீழ"], at: 0, until: 1 }, { k: "chips", w: ["சவப்பெட்டி இல்ல", "உடல் இல்ல"], ats: [1, 2], from: 1, until: 3 }, { k: "chips", w: ["கல் திண்ணை", "வடிகால்", "கரியும் சாம்பலும்"], ats: [3, 4, 6], from: 3, low: true }] },
    2: { p: [{ k: "chips", w: ["நூத்துக்கும் மேல"], at: 2, from: 2, until: 3 }, { k: "chips", w: ["மையால எழுத்து"], at: 3, from: 3, low: true }] },
    3: { reuse: ["chamber_empty"], p: [{ k: "term", w: "மம்மியாக்கற பட்டறை", kk: "இது கல்லறை இல்ல", at: 2, from: 1 }] },
    4: { reuse: ["cups_row"], p: [{ k: "chips", w: ["பெரும்பாலும் எழுத்துல இருந்து"], at: "பெரும்பாலும்", until: 1 }, { k: "chips", w: ["செஞ்ச இடமே கையில"], at: 1, from: 1, low: true }] },
    5: { reuse: ["saqqara_dawn"], p: [{ k: "doc", kk: "இந்தப் படம் அந்தக் கிணத்துல இறங்குது", rows: [["தரை", 1], ["13 மீட்டர்", 2, "hi"], ["30 மீட்டர்", 3, "hi"]], until: 4 }, { k: "doc", kk: "ஒவ்வொரு ஆழத்துலயும் ரெண்டு கேள்வி", rows: [["இங்க என்ன கிடைச்சது?", 5, "hi"], ["அது என்ன சொல்லுது?", 6]], from: 4 }] },
    6: { reuse: ["chamber_empty"], p: [{ k: "chips", w: ["படங்கள்: நாங்க உருவாக்கினது"], at: 2, from: 1, until: 3, low: true }, { k: "chips", w: ["எண்களும் பெயர்களும்: வெளியிட்டது"], at: "வெளியிட்டது", from: 3, low: true }] },
  },
  N02: {
    0: { p: [{ k: "chips", w: ["சக்காரா", "இடுகாடு"], ats: [0, "இடுகாடு"], until: 1 }, { k: "chips", w: ["மூவாயிரம் வருஷத்துக்கும் மேல"], at: 1, from: 1, until: 2, low: true }, { k: "chips", w: ["ஊனாஸ் பிரமிடுக்குத் தெற்க"], at: "ஊனாஸ்", from: 2, low: true }] },
    1: { p: [{ k: "year", y: "கி.மு. 664 – 525", sub: "இருபத்தாறாவது வம்சம்", until: "இன்னையில" }, { k: "chips", w: ["சுமார் 2,600 வருஷம் முன்னாடி"], at: "சுமார்", from: "இன்னையில", low: true }] },
    2: { p: [{ k: "chips", w: ["ரெண்டு பெரிய தொட்டி", "சரிவுப் பாதை"], ats: [1, 2], from: 1, low: true }] },
    3: { p: [{ k: "chips", w: ["நேட்ரான் உப்பு", "சுத்தற துணி"], ats: ["நேட்ரான்", "சுத்தற"], from: 1, low: true }] }, // the subscribe reminder stands top right in this line
    4: { p: [{ k: "chips", w: ["கிரேக்கப் பயணி"], at: "கிரேக்க", until: 1 }, { k: "chips", w: ["ஹெரோடோட்டஸ்", "கி.மு. அஞ்சாம் நூற்றாண்டு"], ats: [1, "அஞ்சாம்"], from: 1, low: true }] },
    5: { p: [{ k: "page", kk: "அவர் எழுதினது", rows: [["மூணு தரம்", 2], ["மூணு விலை", 3], ["எழுபது நாள் நேட்ரான் உப்புல", 4]], from: 2 }] },
    6: { reuse: ["traveller_nile"], p: [{ k: "chips", w: ["கேட்டதை எழுதினார்"], at: 1, until: 2 }, { k: "chips", w: ["பேர் இருக்கு", "பல இடத்துல ஊகம்தான்"], ats: [2, "பல இடத்துல"], from: 2, low: true }] },
    7: { p: [{ k: "pair", a: ["பேர்", "ஒரு பக்கம்"], b: ["பொருள்", "ஒரு பக்கம்"], at: [0, 1], until: 2 }, { k: "chips", w: ["13 மீட்டர் கீழ"], at: "பதிமூணு", from: 2, low: true }] },
  },
};
