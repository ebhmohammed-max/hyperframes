// EP52: picture language per line (kept apart from the frozen spoken text). Format: see film/fx.mjs.
// A plate waits for words of its line: `from`, `until`, `at` are sentence numbers from 0 (a colon ends a sentence too) or a piece of text.
// `cuts` count the caption units (split at . ? ! only: a colon does NOT end a unit).
// PLATE RULE: every word and figure on a plate is said by the voice in that line (a figure may stand in numerals).
// A line whose picture is a drawn diagram (look M) carries no plate, or a small slip beside the drawing; a full plate over a diagram with words is `deep: true`.
export default {
  N01: {
    0: { p: [{ k: "chips", w: ["திறக்கக் கூடாது", "உடைக்கக் கூடாது"], ats: [1, 2], from: 1, until: 3 }, { k: "chips", w: ["உள்ள என்ன இருக்கு?"], at: 3, from: 3 }] },
    1: { p: [{ k: "chips", w: ["எண்பத்திரெண்டு துண்டு", "பெரிய துண்டு ஒரு கை அளவு"], ats: [2, 3], from: 2 }] },
    2: { p: [{ k: "chips", w: ["கிட்டத்தட்ட ரெண்டாயிரம் வருஷம்"], at: 0, until: 1 }, { k: "chips", w: ["பிரிக்க முடியாது", "சுத்திப் பார்க்க முடியாது"], ats: [2, 3], from: 2 }] },
    3: { reuse: ["lump"], p: [{ k: "quote", t: "உலகத்தோட முதல் கம்ப்யூட்டர்", src: "இணையத்துல இன்னொரு பேர்", from: 1 }] },
    4: { reuse: ["ct_monitor"], p: [{ k: "chips", w: ["முப்பது பல் சக்கரம்", "எத்தனை பல்னு கணக்கு", "உள்ள பொறிச்சிருக்கற எழுத்து", "திறக்காமலே"], ats: [0, 1, 2, 3] }] },
    5: { reuse: ["lump_table", "radiograph", "ct_monitor", "d_model"], cuts: [3, 4, 5], p: [{ k: "chips", w: ["வெறும் கண்"], at: 2, from: 2, until: 3, low: true }, { k: "chips", w: ["கதிர்ப் படம்"], at: 3, from: 3, until: 4, low: true }, { k: "chips", w: ["அடுக்கு அடுக்கா பார்க்கற ஸ்கேன்"], at: 4, from: 4, until: 5, low: true }, { k: "chips", w: ["கணக்கால கட்டின ஒரு மாதிரி"], at: 5, from: 5, low: true }] },
    6: { p: [{ k: "doc", kk: "நாலு பார்வை · ஒவ்வொண்ணுக்கும் ஒரே கேள்வி", rows: [["இதுல என்ன படிக்க முடிஞ்சது?", 2, "hi"], ["என்ன முடியல?", 3]] }] },
  },
  N02: {
    0: { p: [{ k: "year", y: "1900", sub: "ஆன்டிகிதேரா · கிரேக்க நாடு", from: 2 }, { k: "chips", w: ["ஆழம் சுமார் நாப்பத்தஞ்சு மீட்டர்"], at: 5, from: 5, low: true }] },
    1: { reuse: ["seabed"], p: [{ k: "chips", w: ["வெண்கலச் சிலைகள்", "பளிங்குச் சிலைகள்", "கண்ணாடிப் பாத்திரங்கள்"], ats: ["வெண்கலச் சிலைகள்", "பளிங்குச் சிலைகள்", "கண்ணாடிப் பாத்திரங்கள்"], until: 2 }, { k: "chips", w: ["ஒரு வெண்கலக் கட்டி", "அதை யாரும் கவனிக்கல"], ats: [2, 3], from: 2 }] },
    2: { p: [{ k: "year", y: "1902", sub: "மே மாசம்" }, { k: "chips", w: ["ஒரு பல் சக்கரம்", "சின்னச் சின்ன கிரேக்க எழுத்துகள்"], ats: [1, 2], from: 1, low: true }] },
    3: { p: [{ k: "chips", w: ["கப்பல் மூழ்கினது கிறிஸ்துவுக்கு முன்னாடி"], at: 1, from: 1, until: 3, low: true }, { k: "chips", w: ["நிறைய பேர் நம்பல"], at: 3, from: 3, low: true }] }, // no year slip here: the subscribe reminder stands top right in this line
    4: { reuse: ["lump"], p: [{ k: "doc", kk: "கண்ணுக்குத் தெரிஞ்சது இவ்வளவுதான்", rows: [["மேல் பரப்புல சில சக்கரங்கள்", 1], ["சில சொற்கள்", 2], ["முதல் ஊகம்: வானத்தைக் கணக்குப் போடற ஏதோ ஒரு கருவி", 4, "hi"]] }] },
    5: { reuse: ["locked_box"], p: [{ k: "chips", w: ["எத்தனை சக்கரம்?", "எது எதோட சேருது?"], ats: [0, 1], until: 2 }, { k: "chips", w: ["உடைச்சா போச்சு"], at: 3, from: 3, until: 4 }, { k: "chips", w: ["கிட்டத்தட்ட எழுபது வருஷம்"], at: 4, from: 4 }] },
  },
  N03: {
    0: { p: [{ k: "year", y: "1971", sub: "டெரெக் பிரைஸ் · கரகலோஸ்", from: 2 }, { k: "chips", w: ["காமா கதிர்", "எக்ஸ் கதிர்"], ats: ["காமா", "எக்ஸ்"], from: "துண்டுகளை", low: true }] },
    1: { reuse: ["radiograph"], cuts: [2] }, // the film in the hands, then, with "but a problem", the diagram of why a ray picture is flat
    2: { reuse: ["radiograph"], p: [{ k: "doc", kk: "ஒரு வேலை செய்ய முடிஞ்சது: பல்லை எண்ணறது", rows: [["ஒரு சக்கரத்துக்கு எத்தனை பல்?", 2], ["அது எவ்வளவு வேகமா சுத்தும்", "அது எவ்வளவு"], ["அது வானத்துல எதைக் காட்டுது", 3, "hi"]], from: 1 }] },
    3: { reuse: ["radiograph"], cuts: [1] },
    5: { reuse: ["radiograph"], p: [{ k: "year", y: "1974", sub: "பிரைஸ் தன் முடிவை வெளியிட்டார்", until: 1 }, { k: "term", w: "காலண்டர் கம்ப்யூட்டர்", kk: "அவர் குடுத்த பேர்", at: 2, from: 1 }] },
    6: { p: [{ k: "chips", w: ["அடிப்படை சரி", "சில இடத்துல தப்பு"], ats: [0, "சில இடத்துல"], until: 2 }, { k: "chips", w: ["எந்தச் சக்கரம் எந்த அடுக்குல?"], at: "எந்தச் சக்கரம் எந்த", from: 2 }] },
  },
  N04: {
    0: { p: [{ k: "year", y: "2005", sub: "ஏதென்ஸ் அருங்காட்சியகம்", from: 2 }, { k: "chips", w: ["பல டன் எடை", "ஒரு எக்ஸ் கதிர் இயந்திரம்"], ats: ["பல டன்", "ஒரு எக்ஸ்"], from: "பல டன்", low: true }] },
    1: { reuse: ["d_slices", "ct_monitor"], cuts: [3], p: [{ k: "chips", w: ["ஒரு மில்லிமீட்டர்ல பத்துல ஒரு பங்கு"], at: 3, from: 3, low: true }] },
    2: { p: [{ k: "pair", kk: "முதல் தடவையா ஒவ்வொரு சக்கரமும் தனியா", a: ["30", "சக்கரம்"], b: ["27", "ஒரே துண்டுக்குள்ள"], at: [2, 3] }] },
    3: { p: [{ k: "chips", w: ["துருவுக்கு அடியில", "ஆயிரக்கணக்கான சின்ன எழுத்துகள்"], ats: ["துருவுக்கு", "ஆயிரக்கணக்கான"], from: 2, until: 3, low: true }, { k: "chips", w: ["ரெண்டாயிரம் வருஷமா யாரும் படிக்காதது"], at: 3, from: 3, low: true }] },
    4: { p: [{ k: "term", w: "பயன்பாட்டுக் குறிப்பு", kk: "இயந்திரத்தோட மூடியில பொறிச்சது", at: "பயன்பாட்டு", from: 1, until: 2 }, { k: "chips", w: ["எது எதைக் காட்டுதுன்னு இயந்திரமே சொல்லுது"], at: 2, from: 2 }] },
  },
  N05: {
    0: { p: [{ k: "chips", w: ["சில நாள் வேகமா", "சில நாள் மெதுவா"], ats: ["சில நாள் வேகமா", "சில நாள் மெதுவா"], from: 2, until: 3, low: true }, { k: "term", w: "ஹிப்பார்க்கஸ்", kk: "கிரேக்க வானியலாளர்", at: "ஹிப்பார்க்கஸ்", from: 3 }] },
    3: { reuse: ["inscription"], p: [{ k: "year", y: "2006", sub: "நேச்சர் இதழ்", until: 1 }, { k: "chips", w: ["மாசங்களோட பேர்கள்", "கொரிந்து நகரத்து வகைக் காலண்டர்"], ats: [2, 3], from: 1, low: true }] },
    4: { reuse: ["d_games", "olympia"], cuts: [6], p: [{ k: "chips", w: ["அடுத்த ஒலிம்பிக் எந்த வருஷம்"], at: "அடுத்த ஒலிம்பிக்", from: 7, low: true }] },
    5: { p: [{ k: "chips", w: ["பின் பக்கம்", "கிட்டத்தட்ட முழுசா புரிஞ்சது"], ats: ["பின் பக்கம்", "கிட்டத்தட்ட"], until: 1, low: true }, { k: "chips", w: ["முன் பக்கம்?", "பெரும்பகுதி காணாமப் போச்சு"], ats: [1, "பெரும்பகுதி"], from: 1 }] },
  },
  N06: {
    0: { p: [{ k: "chips", w: ["கண்ணால பார்க்கறது இல்ல", "கணக்கால பார்க்கறது"], ats: ["கண்ணால", 1], until: 2 }] },
    2: { reuse: ["inscription"], p: [{ k: "pair", kk: "முன் மூடியில படிக்க முடிஞ்ச ரெண்டு எண்", a: ["462", "வெள்ளி"], b: ["442", "சனி"], at: [2, 3], from: 1 }] },
    3: { p: [{ k: "pair", kk: "வெள்ளி அதே நிலைக்குத் திரும்புது", a: ["462", "வருஷம்"], b: ["289", "தடவை"], at: [0, 0.5], until: 2 }, { k: "chips", w: ["சின்ன எண்களா உடைக்கணும்"], at: "சின்ன எண்களா", from: 2 }] },
    4: { reuse: ["model_screen", "d_69"], cuts: [1], p: [{ k: "year", y: "2021", sub: "லண்டன் ஆய்வுக் குழு", until: 1 }] },
    5: { p: [{ k: "year", y: "2002", sub: "மைக்கேல் ரைட்", until: 1 }, { k: "chips", w: ["அந்தக் காலத் தொழில்நுட்பத்துல", "இது முடியும்"], ats: [1, "இது முடியும்"], from: 1, low: true }] },
    6: { reuse: ["model_screen"], p: [{ k: "chips", w: ["முடியும்ங்கறது வேற", "இருந்ததுங்கறது வேற"], ats: [0, 1], until: 2 }, { k: "quote", t: "சான்று அழிஞ்சு போனதால, எங்க மாதிரி அசலோட நகல்னு சொல்ல முடியாது", src: "லண்டன் குழுவே எழுதறாங்க", from: 2 }] },
  },
  N07: {
    0: { p: [{ k: "chips", w: ["எப்போ செஞ்சது?"], at: 3, from: 2, until: 4 }, { k: "chips", w: ["கப்பல் மூழ்கினது: கிறிஸ்துவுக்கு முன் 70 – 60"], at: 4, from: 4, until: 6, low: true }, { k: "chips", w: ["எவ்வளவு முன்னாடி?", "ஒரு தலைமுறை", "நூறு வருஷத்துக்கும் மேல"], ats: [7, 8, 9], from: 6 }] },
    1: { p: [{ k: "year", y: "2024", sub: "கிளாஸ்கோ ஆய்வாளர்கள்", from: 4, until: 5 }, { k: "pair", kk: "முழு வளையத்துல", a: ["354 / 355", "துளை"], b: ["365", "இல்ல"], at: [5, 6], from: 5, deep: true }] },
    2: { p: [{ k: "chips", w: ["டோனி ஃப்ரீத் இதை ஏத்துக்கல", "இது தப்புன்னு சொல்றார்"], ats: [2, 3], from: 2, until: 4, dim: true, deep: true }] }, // reported speech, so no quotation plate; the diagram comes back for "the debate goes on"
    3: { p: [{ k: "chips", w: ["இது சரியா ஓடிச்சா?"], at: 1, from: 0, until: 2 }, { k: "chips", w: ["முக்கோண வடிவம்", "கையால வெட்டினது"], ats: [2, 3], from: 2, until: 4, low: true }, { k: "year", y: "2025", sub: "ஒரு கணினிச் சோதனை", from: 4, until: 6 },
      { k: "doc", kk: "ரெண்டுல ஒண்ணு", rows: [["இது ஓடவே இல்ல", 7], ["இல்லன்னா அசல் பிழைகள் இதை விடக் குறைவு", "இல்லன்னா", "hi"]], from: 6, until: 8 }, { k: "chips", w: ["வெண்கலத்தோட அளவுகள் மாறியிருக்கலாம்"], at: "வெண்கலத்தோட", from: 8, low: true }] },
    4: { reuse: ["seabed_empty", "d_third"], cuts: [1] },
  },
  N08: {
    0: { p: [{ k: "term", w: "சிசரோ", kk: "ரோமானிய எழுத்தாளர்", at: "சிசரோ", from: 1, until: 2 }, { k: "chips", w: ["ஆர்க்கிமிடீஸ் செஞ்ச ஒரு கோளம்", "பொசிடோனியஸ் செஞ்சது இன்னொண்ணு"], ats: [2, 3], from: 2, until: 4, low: true }, { k: "chips", w: ["சூரியன், நிலா, அஞ்சு கோள்"], at: 4, from: 4, low: true }] },
    1: { reuse: ["empty_case", "d_alone", "empty_case"], cuts: [2, 6], p: [{ k: "chips", w: ["முதல் முயற்சியா இருக்க வாய்ப்பு குறைவு"], at: 1, from: 1, until: 2, low: true }, { k: "chips", w: ["இன்னும் ஒரு பல் கூட கிடைக்கல"], at: 6, from: 6, low: true }] },
  },
};
