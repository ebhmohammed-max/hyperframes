// EP44 picture language, line by line (kept apart from the frozen spoken text). Kinds and their looks: film/fx.mjs.
// `cuts` counts caption sentences (split at . ? ! only); every other number counts pieces split at . ? ! and the colon.
// clip → { line number: { reuse, cuts, stat, p: [plates] } }.
// PLATE RULE: every word and figure on a plate is said by the voice in that line. Standing exceptions: the two sentences of law on the
// `law2` plate of N03 line 1 (said in full in N02 line 0 and N03 line 0), and the place words under the milestones.
const SAME = ["எதிர்ல வர்ற வண்டிகளைத்", "தன் வலது பக்கமா போக விடணும்."];
const L39 = [["ஓட்டுநர் வண்டியைத்", "தகுந்த அளவு சாலையோட", "இடது ஓரமா ஓட்டணும்;"], SAME];
const L17 = [["ஓட்டுநர் வண்டியை", "முடிஞ்ச அளவு சாலையோட", "இடது பக்கமா வச்சுக்கணும்;"], SAME];
export default {
  N01: {
    // the American road is seen in the clear while the three countries are named; the map comes with the share of the world
    1: { p: [{ k: "world", from: 1, lit: [["R", 1.1]], labs: [["மூணுல ரெண்டு பங்கு", 1.4, "rt big"], ["வலது பக்கம்", 1.75, "rt"]], keep: true, over: 0.3 }] },
    // the same map carries on: India, then Britain, then the question put to Britain
    2: { p: [{ k: "world", track: 4, pre: ["R"], lit: [["IN", 0], ["UK", 1]], names: [["இந்தியா", 79, 21, 0.3, "start", 18, 16], ["ஆங்கிலேயர்", -2, 54, 1, "start", 22, -8]], arc: 1.4, ask: 3 }] },
    3: { reuse: ["gazette_shelf"], p: [{ k: "road", from: 1, walk: 1, pops: 2 }] },
  },
  N02: {
    0: { p: [{ k: "page", kk: "மோட்டார் வாகன ஓட்டுதல் ஒழுங்குமுறை · 2017", rows: [["ஓட்டுநர் வண்டியை முடிஞ்ச அளவு", 3], ["சாலையோட இடது பக்கமா வச்சுக்கணும்;", 3.25, "hl"], ["எதிர்ல வர்ற வண்டிகளைத் தன்", 3.55], ["வலது பக்கமா போக விடணும்", 3.75]], from: 2 }] },
    1: { stat: ["1989", "இதுக்கு முன்னாடி இருந்த விதி", "", 1, 1.6], p: [{ k: "term", kk: "ரெண்டாவது விதியோட தலைப்பு", w: "Keep left", m: "கீப் லெஃப்ட்", at: 2, mat: 2, from: 1.7 }] },
  },
  N03: {
    0: { p: [{ k: "year", y: "1939", sub: "ஆங்கிலேயர் ஆட்சி", from: 1, until: 3 },
      { k: "page", kk: "மோட்டார் வாகனச் சட்டம் · பத்தாவது அட்டவணை · முதல் விதி", rows: [["ஓட்டுநர் வண்டியைத் தகுந்த அளவு", 5], ["சாலையோட இடது ஓரமா ஓட்டணும்;", 5.25, "hl"], ["எதிர்ல வர்ற வண்டிகளைத் தன்", 5.55], ["வலது பக்கமா போக விடணும்", 5.75]], from: 3 }] },
    1: { p: [{ k: "law2", a: ["1939", ...L39], b: ["2017", ...L17], at: [1, 2], same: 3.5, foot: [["78 வருஷம்", 5], ["ரெண்டு ஆட்சி", 5.35], ["ஒரே வரி", 5.7]], from: 0.6 }] },
  },
  N04: {
    0: { p: [{ k: "year", y: "1835", sub: "இங்கிலாந்து", from: 1, until: 3 },
      { k: "page", kk: "நெடுஞ்சாலைச் சட்டம் · பிரிவு 78", rows: [["எதிர்ல இன்னொரு வண்டி வந்தா,", 4], ["ஓட்டுறவர் தன் வண்டியைச்", 4.4], ["சாலையோட இடது பக்கமா வச்சுக்கணும்", 4.6, "hl"]], from: 3 }] },
    1: { p: [{ k: "chips", w: ["சரக்கு வண்டி", "குதிரை", "கோவேறு கழுதை"], ats: [1, 2, 3], from: 1, until: 4 }], stat: ["கார் இல்ல", "கார் வர இன்னும் அம்பது வருஷம்", "", 4] },
    2: { reuse: ["coach_road"], stat: ["6 வாரம்", "வரைக்கும் கடுங்காவல்", "அபராதம் கட்டலன்னா", 1] },
    3: { reuse: ["wagon_team"], p: [{ k: "doc", kk: "இந்தியா பின்பத்தறது", rows: [["காருக்காக எழுதின விதி இல்ல", 0.45, "dim"], ["குதிரை வண்டிக்காக எழுதின விதி", 1, "hi"]], from: 0.3 }] },
  },
  N05: {
    // the painting of the bridge, then the crowded bridge; the plan comes when the Act is quoted
    0: { cuts: [2], p: [{ k: "year", y: "1756", sub: "லண்டன் பாலம்", from: 1, until: 4 }, { k: "bridge", town: "லண்டன்", eastw: "கிழக்குப் பக்கம்", leftw: "இடது", cart: 5, east: 5.5, turn: 6, from: 5 }] },
    1: { reuse: ["bridge_traffic"], p: [{ k: "doc", kk: "பிரபலமான பதில்", rows: [["வலது கையில வாள்", 2], ["1300-ல போப் உத்தரவு", 4], ["ரெண்டுக்கும் ஆவணம் இல்ல", 5, "red"]], from: 1, until: 6 },
      { k: "term", kk: "தேடிப் பார்த்த ஆய்வாளர் பீட்டர் கின்கெய்ட்", w: "உத்தரவே கிடைக்கல", at: 6.5, from: 6 }] },
    // the coachman on his box is seen in the clear first; the diagram comes with the whip
    2: { p: [{ k: "seat", who: "en", kk: "இங்கிலாந்து வண்டி", rows: [["வலது கையில சாட்டை", 3], ["வலது ஓரமா உட்காருவார்", 3.5], ["எதிர் வண்டியோட சக்கரம் தெரியணும்", 4], ["தன் வண்டி இடது பக்கமா", 4.6, "hi"]], veh: 3, drv: 3, shift: 3.5, opp: 4, sight: 4.3, keeps: 4.6, from: 3 }] },
    3: { p: [{ k: "seat", who: "us", kk: "அமெரிக்கா · பெரிய சரக்கு வண்டி", rows: [["இருக்கையே இல்ல", 0.7], ["இடது பின் குதிரை மேல", 1], ["வலது பக்கமா போனாங்க", 2, "hi"]], veh: 0.6, drv: 1, opp: 1.6, sight: 1.8, keeps: 2, from: 0.55, until: 3 },
      { k: "year", y: "1792", sub: "பென்சில்வேனியா · சட்டமாச்சு", from: 3 }] },
  },
  N06: {
    0: { reuse: ["india_road_above"], p: [{ k: "world", lit: [["L", 0]], names: [["ஜப்பான்", 138, 36.5, 3, "start", 16, -12]], labs: [["54 நாடுகள்", 0.2, "hi big"], ["இடது பக்கம்", 0.5, "hi"], ["மூணுல ஒரு பங்கு", 1]] }] },
    // the photograph of that morning is seen in the clear before and after the clock
    1: { p: [{ k: "year", y: "1967", sub: "ஸ்வீடன் · செப்டம்பர் 3", from: 2, until: 3 }, { k: "clock", am: "காலை", rightw: "வலது பக்கம்", stop: 3.35, move: 3.6, go: 4, from: 3, until: 4.55 }] },
    2: { reuse: ["india_road_above"], p: [{ k: "pair", a: ["பர்மா", "1970-ல மாறுச்சு"], b: ["இந்தியா", "மாறல"], at: [0, 1] }] },
    3: { reuse: ["right_highway"], p: [{ k: "quote", t: "ரெண்டுல ஒண்ணைத் தேர்ந்தெடுக்கத் தொழில்நுட்பக் காரணம் எதுவும் இல்ல", src: "சாலை வரலாற்றாசிரியர் லே", from: 1 }] },
    4: { p: [{ k: "road", shown: 4, notes: [[3, "குதிரை வண்டிக்காக எழுதின விதி", 1, 0], [2, "இந்தியச் சட்டத்துல ஒரு வரி", 1.55, 1]], from: 1, until: 2 }] },
  },
};
