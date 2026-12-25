// EP51: picture language per line (kept apart from the frozen spoken text). Format: see film/fx.mjs.
// A plate waits for words of its line: `from`, `until`, `at` are sentence numbers from 0 (a colon ends a sentence too) or a piece of text.
// `cuts` count the caption units (split at . ? ! only: a colon does NOT end a unit).
// PLATE RULE: every word and figure on a plate is said by the voice in that line (a figure may stand in numerals).
// The stills of the drawn stone in N06–N08 carry no plate: the still is the graphic, its phase and its notes stand on it.
export default {
  N01: {
    0: { p: [{ k: "chips", w: ["17.5 சென்டிமீட்டர்", "947 கிராம்"], ats: [1, 2], from: 1 }] },
    1: { reuse: ["cave_mouth", "red_layer"], p: [{ k: "year", y: "1993", sub: "அபவுன்ட்ஸ் குகை · நவார்ரா, ஸ்பெயின்" }] },
    3: { reuse: ["dig_trench"], p: [{ k: "chips", w: ["பதினஞ்சு வருஷம்"], at: 0, until: 1 }, { k: "chips", w: ["2009", "இது ஒரு வரைபடம்", "13,660 வருஷம்"], ats: [1, 2, 3], from: 1 }] },
    4: { reuse: ["stone_hand"], p: [{ k: "quote", t: "பதினாலாயிரம் வருஷப் பழைய உலக வரைபடம்", src: "இணையத்துல அது இப்படி மாறிச்சு", from: 1 }] },
    5: { p: [{ k: "doc", kk: "அந்த வரியில மூணு சொல்", rows: [["பதினாலாயிரம்", 1], ["வரைபடம்", 2], ["உலகம்", 3], ["மூணையும் தனித்தனியா சோதிக்கணும்", 4, "dim"]] }] },
    6: { reuse: ["core_rind", "engrave_hands"], p: [{ k: "chips", w: ["இதை எப்படி செஞ்சாங்க?"], at: 1, until: 3 }, { k: "chips", w: ["அந்தக் கல்லை மறுபடி செதுக்கப் போறோம்", "அவங்க செதுக்கின அதே வரிசையில"], ats: [4, 5], from: 4 }] },
  },
  N02: {
    0: { p: [{ k: "chips", w: ["கல் எங்க கிடைச்சது?"], at: 1, until: 3 }, { k: "term", w: "லமிஞ்சுலோ", m: "லமியாக்களோட குழி", at: 3, mat: 4, from: 3 }] },
    1: { p: [{ k: "year", y: "1976", sub: "பிலார் உத்ரியா", until: 2 }, { k: "chips", w: ["ரோமானியர் காலத்துக் காசுகள்", "வெண்கலக் காலக் கோடரிகள்", "நூறு பேரோட புதைகுழிகள்", "பனியுக வேட்டைக்காரர்கள்"], ats: [3, 4, 5, 6], from: 3 }], cuts: [2] },
    2: { p: [{ k: "chips", w: ["அணை கட்டத் திட்டம்"], at: 1, until: 3 }, { k: "year", y: "1988", sub: "மீட்பு அகழாய்வு", from: 3 }] },
    3: { p: [{ k: "chips", w: ["சிவப்பு வண்டல் அடுக்கு"], at: 3, from: 3, until: 4 }, { k: "chips", w: ["ரெண்டு கீறல் கல்", "அடுத்த வருஷம் மூணாவது"], ats: [4, 5], from: 4 }] }, // no year slip here: the subscribe reminder of the film stands top right in this line
    4: { reuse: ["dig_trench"], p: [{ k: "doc", kk: "அந்த அடுக்குல மொத்தம் கிடைச்சது", rows: [["45 · கல் கருவி", 1], ["6 · எலும்புக் கருவி", 2], ["283 · விலங்கு எலும்புத் துண்டு", 3], ["5 · கலைக் கல்", 4, "hi"], ["மூணு கீறினது · ரெண்டு சிவப்புச் சாயம் பூசினது", 5, "dim"]] }] },
    5: { reuse: ["hearth_group"], p: [{ k: "chips", w: ["கொஞ்சம் பேர்தான்", "கொஞ்ச நாள்தான்"], ats: [2, 3], from: 2 }] },
    6: {}, // the bare stone: nothing laid over it
  },
  N03: {
    0: { reuse: ["stone_hand"], p: [{ k: "chips", w: ["பதினாலாயிரம் வருஷம்னு எப்படித் தெரியும்?"], at: 1, until: 2 }] },
    1: { p: [{ k: "chips", w: ["மூணாவது கல்லோட அடியில ஒரு கரித்துண்டு"], at: 0, until: 2 }, { k: "chips", w: ["கார்பன் பதினாலு"], at: 2, from: 2 }] },
    2: { p: [{ k: "pair", kk: "கரித்துண்டோட வயசு", a: ["11,760 ± 90", "கார்பன் வருஷம்"], b: ["13,660", "காலண்டர் வருஷம் · சுமார்"], at: [1, 4] }] },
    3: { reuse: ["red_layer"], p: [{ k: "chips", w: ["இந்த வயசு வரைபடக் கல்லோடது இல்ல", "ஒரே அடுக்கு, அதனால ஒரே காலம்"], ats: [3, 5], from: 3 }] },
    4: { p: [{ k: "chips", w: ["மரம் இல்லாத திறந்த நிலம்", "இன்னையை விட குளிர்"], ats: [4, 5], from: 4 }] },
    5: { p: [{ k: "chips", w: ["முதலிடம் குதிரைக்கு", "அப்புறம் மான், காட்டு ஆடு"], ats: [0, 1], until: 3 }, { k: "chips", w: ["வசந்தம் முடிஞ்சு கோடை தொடங்கற நேரம்"], at: 3, from: 3 }] },
    6: { reuse: ["stone_hand"], p: [{ k: "chips", w: ["முதல் சொல் தேறிடுச்சு"], at: 0, until: 1 }, { k: "term", w: "கிட்டத்தட்ட சரி", kk: "பதினாலாயிரம்", at: 2, from: 1 }] },
  },
  N04: {
    0: { p: [{ k: "chips", w: ["சுண்ணாம்புக் கல் மாதிரி", "ஆனா அது வேற"], ats: [2, 4], from: 2 }] },
    1: { p: [{ k: "chips", w: ["கெட்டியான ஒரு கரு", "மென்மையான களிமண் தோல்"], ats: [0, 1], until: 4 }, { k: "chips", w: ["ஒரு கூர்மையான முனை போதும்"], at: 4, from: 4 }] },
    2: { stat: ["17.5 × 10", "சென்டிமீட்டர் · நீளம், அகலம்", "", 1, 2] },
    3: { reuse: ["core_rind"], p: [{ k: "chips", w: ["பெரும்பகுதி ஒரே இடத்துல", "நம்ம கல் கிடந்த அதே நடைவழியில"], ats: [3, 4], from: 3 }], stat: ["13", "கல் உளி · அந்த அடுக்குல", "", 1, 3] },
    4: { p: [{ k: "chips", w: ["உளியைத் தீட்டின கல்லா இருக்கலாம்"], at: 2, from: 2 }] },
    5: { p: [{ k: "quote", t: "இந்த உளிகள்தான் இந்தக் கல்லைக் கீறினதுன்னு எங்களால உறுதி செய்ய முடியல", src: "அவங்க ஆய்வுக் கட்டுரையில ஒரு வரி", from: 1, until: 2 }] },
    6: { p: [{ k: "chips", w: ["மேல் பக்கம் குழியா இருக்கு", "ஒரு சின்னத் துளை", "அந்தப் பக்கம் கருப்பா இருந்தது"], ats: [2, 3, 4], from: 2, until: 5 }, { k: "chips", w: ["கொழுப்பு ஊத்தி எரிக்கற விளக்கு"], at: 5, from: 5 }] },
  },
  N05: {
    1: { reuse: ["st_tangle"], cuts: [3], p: [{ k: "chips", w: ["வெட்டற கோடு பின்னாடி வந்தது"], at: 3, from: 3, until: 4, low: true }, { k: "chips", w: ["முப்பரிமாண ஸ்கேனர்", "கல்லைத் தொடாமலே"], ats: [5, 6], from: 5 }] },
    2: { p: [{ k: "chips", w: ["தலை", "கழுத்து", "முதுகு", "வயிறு", "கால்", "கொம்பு"], ats: [2, 3, 4, 5, 6, 7], from: 2, low: true }] },
    3: { p: [{ k: "chips", w: ["எந்தக் கை?"], at: 1, until: 3 }, { k: "chips", w: ["உடம்பை தலைக்கு இடப்பக்கம்", "வலது கைக்காரர்கள் வலப்பக்கம்"], ats: [5, 6], from: 5, low: true }] },
    4: { p: [{ k: "chips", w: ["செதுக்கினவர் வலது கைக்காரர்"], at: 2, from: 2, low: true }] },
    5: { p: [{ k: "chips", w: ["மெல்லிய கோடு", "அகலமான முனை, ஆழமான கோடு"], ats: [2, 3], from: 2, low: true }] },
    6: { reuse: ["stone_lamp"], p: [{ k: "chips", w: ["ஒரே கையா இருக்கலாம்"], at: 2, from: 2 }] },
    7: { reuse: ["core_rind", "engrave_hands", "stone_lamp", "st_bare"], cuts: [1, 2, 3], p: [{ k: "chips", w: ["ஒரு மென்மையான கல்", "ஒரு கல் உளி", "ஒரு விளக்கு", "ஒரு வலது கை"], ats: [0, 1, 2, 3], until: 4 }] },
  },
  N06: { 4: { reuse: ["st_p1d"], cuts: [3] }, 5: { reuse: ["ice_valley", "st_p1d"] } }, // line 4: the stag stays while the voice reads its open mouth; side B comes with the sentence that names it
  N08: { 3: { reuse: ["st_p3b"] }, 5: { reuse: ["st_bside"] } },
  N09: {
    0: { p: [{ k: "chips", w: ["குறுகலான இடுக்கு", "பாறை மலை: சான் கிரெகோரியோ", "கீழ ஒரு ஓடை"], ats: [1, 3, 4], from: 1 }] },
    2: { cuts: [4], p: [{ k: "chips", w: ["ஒண்ணுக்கு அம்பதாயிரம் அளவு"], at: 1, until: 3 }, { k: "chips", w: ["ரெண்டு கிளை ஓடை"], at: 3, from: 3, until: 4 }] },
    3: { cuts: [2], p: [{ k: "chips", w: ["காட்டு ஆடு: பாறையில வாழற விலங்கு"], at: 1, until: 2 }] },
    4: { reuse: ["cave_mouth"], p: [{ k: "chips", w: ["இந்த இடுக்குதான் குகையோட பலம்"], at: 0 }] },
    5: { cuts: [1, 2] }, // the three names come one by one with the three sentences that say them
    6: { reuse: ["st_up3", "topo_sheet"], cuts: [2], p: [{ k: "chips", w: ["கல் பக்கத்துல நிலம்", "ஒரு கணக்கு அதுல இல்ல"], ats: [2, 3], from: 2 }] },
  },
  N10: {
    0: { p: [{ k: "chips", w: ["குகைக்குத் தெற்க நிலம் தட்டையாகுது"], at: 1, until: 3 }, { k: "chips", w: ["ஓடைகள் வளைஞ்சு வளைஞ்சு போகுது", "தண்ணி தேங்கி குட்டைகள்"], ats: [3, 4], from: 3 }] },
    1: { reuse: ["st_lowq"], cuts: [3, 4] },
    2: { reuse: ["st_named"] },
    4: { p: [{ k: "doc", kk: "ஆறு சுருள் குறிகள்: அதே ஆய்வாளர்களோட பட்டியல்", rows: [["குகைகளா?", 1], ["ஊத்துகளா?", 2], ["கல்லோ உணவோ கிடைக்கற இடமா?", 3], ["வீசி எறியற ஆயுதமா?", 4], ["மானோட கத்தல் சத்தமா?", 5]], from: 1 }] },
    5: { p: [{ k: "chips", w: ["2011", "ரெண்டு கூடாரம் தெரியற மாதிரி இருக்கு"], ats: [0, 1], low: true }] }, // under the stone: a year slip top right lay on its figures
  },
};
