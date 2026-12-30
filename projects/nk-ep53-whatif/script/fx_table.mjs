// EP53: picture language per line (kept apart from the frozen spoken text). Format: see film/fx.mjs.
// A plate waits for words of its line: `from`, `until`, `at` are sentence numbers from 0 (a colon ends a sentence too) or a piece of text.
// `cuts` count the caption units (split at . ? ! only: a colon does NOT end a unit).
// PLATE RULE: every word and figure on a plate is said by the voice in that line (a figure may stand in numerals).
// A full plate (pair, doc, term, cols) takes the whole board; year and chips are cards over the picture.
export default {
  N01: {
    0: { p: [{ k: "chips", w: ["நூத்துக்கு 24"], at: 0, until: 2 }, { k: "pair", kk: "உலகம் முழுக்க உற்பத்தியானதுல, நூத்துக்கு", a: ["24", "1700ல"], b: ["4", "1950ல"], at: [2, 3], from: 2 }] },
    1: { reuse: ["bales"], p: [{ k: "chips", w: ["ஆங்கஸ் மேடிசன்", "மதிப்பீடு"], ats: ["ஆங்கஸ்", "மதிப்பீடு"], until: 1, low: true }, { k: "chips", w: ["நடுவுல இருக்கறது பிரிட்டிஷ் ஆட்சி"], at: 1, from: 1 }] },
    2: { reuse: ["bales"], p: [{ k: "doc", kk: "இணையத்துல ஒரு வரி பதில்", rows: [["பிரிட்டிஷ் வராம இருந்திருந்தா,", 1, "dim"], ["இந்தியா இன்னைக்கு உலகத்துலயே பணக்கார நாடு", "இந்தியா இன்னைக்கு", "dim"]] }] },
    3: { p: [{ k: "chips", w: ["நடக்காத வரலாறு", "ஆவணம் கிடையாது"], ats: [0, 1], until: 2 }, { k: "chips", w: ["நிரூபிக்க முடியாது", "மறுக்கவும் முடியாது"], ats: [2, 3], from: 2 }] },
    4: { reuse: ["fork_road"], p: [{ k: "doc", kk: "வரலாறே விட்டு வெச்சிருக்கு: மூணு ஒப்பீடு", rows: [["ஒண்ணு: பிரிட்டிஷ் நேரடியா ஆளாத இந்தியா", 1], ["ரெண்டு: யாருமே ஆளாத ஆசிய நாடுகள்", 3], ["மூணு: அவங்க வர்றதுக்கு முன்னாடி இருந்த இந்தியா", 5]] }] },
    5: { reuse: ["fork_road"], p: [{ k: "doc", kk: "ஒவ்வொண்ணுக்கும் ரெண்டு கேள்வி", rows: [["இது என்ன காட்டுது?", 2, "hi"], ["இது ஏன் முழுசான ஒப்பீடு இல்ல?", 3]], from: 1 }] },
    6: { reuse: ["bales"], p: [{ k: "chips", w: ["எண்கள்: ஆய்வாளர்களோட மதிப்பீடு"], at: 2, from: 2, until: 3, low: true }, { k: "chips", w: ["படங்கள்: நாங்க உருவாக்கினது"], at: 4, from: 3, low: true }] },
  },
  N02: {
    0: { p: [{ k: "year", y: "1757", sub: "ஜூன் 23 · பிளாசி", until: 4 }, { k: "chips", w: ["1947 வரைக்கும்", "190 வருஷம்"], ats: [4, "நூத்தி"], from: 4, low: true }] },
    1: { p: [{ k: "chips", w: ["ஒரே அரசு இல்ல"], at: 0, until: 1 }, { k: "chips", w: ["பேர் மட்டும்தான்"], at: 2, from: 1, until: 3 }, { k: "chips", w: ["வங்காளம்", "ஹைதராபாத்", "மைசூர்", "மராத்தியர்"], ats: ["வங்காளம்", "ஹைதராபாத்", "மைசூர்", "மராத்தியர்னு"], from: 3, low: true }] },
    2: { p: [{ k: "chips", w: ["கோவா: போர்ச்சுகீசியர்", "தரங்கம்பாடி: டேனிஷ்காரங்க", "நாகப்பட்டினம்: டச்சுக்காரங்க", "புதுச்சேரி: பிரெஞ்சுக்காரங்க"], ats: [1, 2, 3, 4], from: 1, low: true }] },
    3: { p: [{ k: "chips", w: ["பிரிட்டிஷும் பிரெஞ்சும்: மூணு போர்"], at: 0, until: 1, low: true }, { k: "year", y: "1760", sub: "வந்தவாசி", from: 1 }] }, // the subscribe reminder stands top right in this line; the year label is top left
    4: { reuse: ["wandiwash"], p: [{ k: "term", w: "பிரெஞ்சு ஆளாம இருந்திருந்தா?", kk: "இன்னைக்கு இந்தக் கேள்வியே வேற", at: 1 }] },
    5: { reuse: ["coast_fort"], p: [{ k: "doc", kk: "ரெண்டு வேற வேற உலகம்", rows: [["ஒண்ணு: வேற ஒரு ஐரோப்பிய நாடு ஆளுது", 1, "dim"], ["ரெண்டு: வெளியாள் யாருமே ஆளல", 3, "hi"], ["இந்திய அரசுகளே தொடருது", 5], ["வியாபாரம் மட்டும் நடக்குது", 6]] }] },
    6: { reuse: ["fork_road"], p: [{ k: "chips", w: ["ரெண்டாவது உலகம்"], at: 0, until: 1 }, { k: "chips", w: ["அதோட துண்டுகள் நிஜத்துலயே இருந்தது"], at: 2, from: 2, low: true }] },
  },
  N03: {}, N04: {}, N05: {}, N06: {}, N07: {},
};
