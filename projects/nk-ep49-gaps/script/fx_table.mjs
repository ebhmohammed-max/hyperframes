// EP49 picture language, line by line (film/fx.mjs says what each kind is). Kept apart from the spoken text, which is frozen once recorded.
// A plate waits for words of its line: `from`, `until`, `at` name a piece of the line's text (or a sentence number).
// SURFACE: chips, year = a leather tag = words of the line itself. doc, stat, pair, term = verdigris and ivory = ours.
// PLATE RULE: every row and figure on a plate is said by the voice in that line (headings `kk` name the matter).
// Sentence numbers count from 0 and a colon ends a sentence too (film/fx.mjs, U).
// `reuse`: the line shows a picture that belongs to another line (by its name in shots/shots.txt).
// State: N01 and N02 are written. N03–N07 are still to be written (their pictures 011–022 are not made yet).
export default {
  N01: {
    0: { p: [{ k: "chips", w: ["ஒரு வெற்றிடம்"], at: "வெற்றிடம்" }] },
    1: { p: [{ k: "chips", w: ["ஒண்ணுமே நடக்கல?", "அது தப்பு"], ats: ["ஒண்ணுமே", 1] }] },
    2: { p: [{ k: "chips", w: ["பூட்டு இருக்கு", "சாவி தொலைஞ்சு போச்சு"], ats: ["பூட்டு", "சாவி"], from: 2 }] },
    3: { reuse: ["shelf_gap"], p: [{ k: "doc", kk: "ஒரு காலத்துல வெற்றிடம்", rows: [["ஒரு பேரரசர்", 0], ["ஒரு பேரரசு", 1], ["ஒரு நாகரிகம்", 2], ["ஒரு நகரத்தோட மக்கள்", 3], ["ஒரு கொள்ளை நோயோட தொடக்கம்", 4]] }] },
    4: { reuse: ["old_lock"], p: [{ k: "doc", kk: "அஞ்சு தடவையும் சாவி கிடைச்சது", rows: [["ஒரு சொல்", 2, "hi"], ["ஒரு வாக்கியம்", 3, "hi"], ["ஒரு முத்திரை", 4, "hi"], ["ஒரு ஒளிக்கீற்று", 5, "hi"], ["ஒரு பல்", 6, "hi"]] }] },
    5: { reuse: ["old_lock"], p: [{ k: "chips", w: ["ஆறாவதா ஒரு பூட்டு", "இன்னும் சாவி இல்ல"], ats: [1, 2], from: 1 }] },
    6: { reuse: ["shelf_gap"], p: [{ k: "doc", kk: "மேல இடது மூலையில ஒரு குறி", rows: [["பதிவான உண்மை", "உண்மையா"], ["மதிப்பீடு", "மதிப்பீடா"], ["ஒருத்தரோட விளக்கம்", "ஒருத்தரோட"]] }] },
  },
  N02: {
    0: { p: [{ k: "chips", w: ["பதினாலாம் நூற்றாண்டு", "ஃபிரோஸ் ஷா துக்ளக்"], ats: [0, "ஃபிரோஸ்"], until: 2 }] },
    1: { p: [{ k: "chips", w: ["யாராலயும் படிக்க முடியல", "வெறும் கோடுகள்தான்"], ats: [0, 2] }] },
    2: { p: [{ k: "year", y: "1837", sub: "ஜேம்ஸ் பிரின்செப்", until: 2 }, { k: "chips", w: ["சாஞ்சி ஸ்தூபி"], at: 2, from: 2 }] },
    3: { reuse: ["sanchi_rail"], p: [{ k: "chips", w: ["அதே ரெண்டு எழுத்து"], at: 0, until: 2 }, { k: "term", w: "தானம்", kk: "கடைசிச் சொல்", at: "தானம்", from: 2 }] },
    4: { reuse: ["pillar_delhi"], p: [{ k: "chips", w: ["எழுத்துகள் ஒவ்வொண்ணா திறந்தது"], at: 0, until: 2 }, { k: "quote", t: "தேவானம்பிய பியதசி ராஜா இப்படிச் சொல்றார்", src: "எல்லாமே ஒரே வரியில தொடங்குது", from: 2 }] },
    5: { reuse: ["rock_edict"], p: [{ k: "chips", w: ["பியதசி யார்?", "அரசர் பட்டியல் எதுலயும் அந்தப் பேரு இல்ல"], ats: [0, 1] }] },
    6: { p: [{ k: "chips", w: ["ஜார்ஜ் டர்னர்", "தீபவம்சம்"], ats: ["ஜார்ஜ்", "தீபவம்சம்"], until: 2 }, { k: "chips", w: ["பியதசி", "அசோகர்"], ats: ["பியதசிங்கற", "அசோகருக்குச்"], from: 2 }] },
    7: { p: [{ k: "year", y: "1915", sub: "கர்நாடகம் · மஸ்கி", until: 1 }, { k: "chips", w: ["அசோகங்கற பேரே இருந்தது", "சந்தேகம் தீர்ந்தது"], ats: [1, 2], from: 1 }] },
    8: { reuse: ["rock_edict"], stat: ["ஒரு லட்சம் பேர்", "கலிங்கப் போர்ல செத்ததா · அவரே கல்லுல எழுதினது", "", 1] },
  },
};
