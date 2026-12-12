// EP30 picture language per line (clip → line number → fx). Kept apart from the spoken text (script/chNN.mjs), which is frozen once recorded.
// Keys: film/reg.mjs (reg, regFrom, regUntil, regLines, regHold = seconds past the end of the line), film/fx.mjs (stat [big, label, source, at],
// or a list of them), film/gen.mjs (reuse, after, cuts).
// After a change here: node script/build.mjs (it copies this table into script/lines.json), then node film/gen.mjs <clips>.
// Sentence numbers are 0-based and follow narration/align.json ("un"), not the caption punctuation.
// Texts on the plates are in written Tamil. A plate that gives a belief or a gist and not a quotation says so in its note.
export default {
  N01: {
    1: { reg: ["geo", "seat"] },
    2: { reg: ["quote", "இணையத்தில் சுற்றும் பதில்", [["விமானங்கள் பசிபிக் பெருங்கடல் மேல்", 2], ["நேராகப் பறப்பதே இல்லை.", 2.45], ["நடுக்கடலில் இறங்க இடம் இல்லை.", 3]], "பரவலான நம்பிக்கை · சாராம்சம்"], regFrom: 2 },
    3: { stat: [["பாதி உண்மை", "இந்த பதிலில்", "", 0], ["பாதி தவறு", "மீதி", "", 1]] },
    4: { reg: ["geo", "five"] },
  },
  N02: {
    1: { reg: ["geo", "lat"] },
    2: { reg: ["geo", "merc"], regFrom: 2 },
    3: { reg: ["geo", "line"] },
    4: { reg: ["geo", "arc"], regFrom: 2 },
    5: { reg: ["bars", "லாஸ் ஏஞ்சலஸ் → டோக்கியோ", "எங்கள் கணக்கு · கோளத்தின் மேல்", [["வரைபடத்து நேர்கோடு", "9,236 கி.மீ.", 1, "red", 1], ["நூல் போகும் வழி", "8,754 கி.மீ.", 0.948, "gold", 2]], [1, 3, "வித்தியாசம் 483 கி.மீ. · அரை மணி நேரத்துக்கு மேல் பறக்கும் தூரம்"]] },
    6: { reg: ["geo", "both"] },
  },
  N03: {
    2: { stat: ["60 நிமிஷம்", "2 இன்ஜின் விமானத்துக்கு விதி", "அமெரிக்கா · 1953", 1] },
    3: { reg: ["geo", "ring60"] },
  },
  N04: {
    0: { stat: ["120 நிமிஷம்", "1985", "1 பிப். 1985 · போயிங் 767 · பாஸ்டன் → பாரிஸ்", 1] },
    1: { reg: ["geo", "ring180"], regLines: 2 },
  },
  N05: {
    0: { reg: ["geo", "top"], regFrom: 2 },
    1: { reg: ["geo", "near"], regLines: 2 },
    4: { stat: [["11", "அவசரத் தரையிறக்கம் · மிட்வே", "2003 → 2021 · குறைந்தது", 0], ["2026", "ஓடுபாதை பழுதாகிறது", "அமெரிக்க விமானப் போக்குவரத்துத் துறை கருத்து கேட்டது", 1]] },
    5: { reuse: ["volcanic_island_chain_in_mist"], stat: ["2 லாபம்", "குறுகிய வழி · பக்கத்தில் நிலம்", "", 2] },
  },
  N06: {
    1: { reg: ["geo", "jet"] },
    2: { stat: ["1920-கள்", "வசாபுரோ ஓயிஷி", "ஃபுஜி மலை அருகே · பலூன்களால் அளந்தார்", 1] },
    3: { stat: ["18 → 11½ மணி", "டோக்கியோ → ஹொனலுலு · பான் ஆம்", "18 நவ. 1952", 1] },
  },
  N07: {
    0: { reg: ["geo", "tracks"] },
    1: { reg: ["bars", "அதே இரண்டு ஊர் · பயண நேரம்", "ANA கால அட்டவணை · கோடை 2015", [["லாஸ் ஏஞ்சலஸ் → டோக்கியோ", "11:50 மணி", 1, "gold", 0.55], ["டோக்கியோ → லாஸ் ஏஞ்சலஸ்", "9:45 மணி", 0.824, "turq", 1]], [1, 3, "2 மணி நேர வித்தியாசம்"]] },
    3: { reg: ["geo", "ai"], regFrom: 1 },
  },
  N08: {
    1: { reg: ["geo", "done"] },
    2: { reg: ["geo", "cross", "syd"], regFrom: 1 },
    3: { reg: ["geo", "cross", "hnl"] },
    4: { reg: ["geo", "cross", "scl"] },
    5: { stat: ["330 நிமிஷம்", "ஆக்லாந்து → புவனஸ் ஐரிஸ் · 2 இன்ஜின்", "ஏர் நியூசிலாந்து · 1 டிச. 2015", 1] },
  },
  N09: {
    0: { stat: ["16½ கோடி ச.கி.மீ.", "பசிபிக் பெருங்கடல்", "எல்லா நிலத்தையும் சேர்த்தாலும் அதைவிடப் பெரியது", 0] },
    1: { reg: ["list", "ஒரு வழி பார்க்கும் 3 விஷயம்", [["உருண்டை மேல் குறுகிய வழி எது", 1], ["அன்றைய காற்று எந்தப் பக்கம்", 2], ["ஒரு இன்ஜின் நின்றால் இறங்க இடம் எங்கே", 3]]] },
    3: { reg: ["geo", "final"] },
  },
};
