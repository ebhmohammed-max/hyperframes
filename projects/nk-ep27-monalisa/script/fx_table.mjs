// EP27 picture language per line (clip → line number → fx). Kept apart from the spoken text (script/chNN.mjs), which is frozen once recorded.
// Keys: film/fx.mjs (stat, reuse, after, cuts) and film/case.mjs (case, caseFrom, caseUntil). Sentence numbers are 0-based.
export default {
  N01: {
    3: { reuse: ["crowd_before_empty_wall"] },
    4: { case: ["months", 29, "கிட்டத்தட்ட 28 மாதம்"], caseFrom: 2 },
  },
  N02: {
    2: { case: ["wall", "empty"], caseUntil: 3, reuse: ["photo_studio_1911_empty_stand"] },
    3: { reuse: ["copyist_painter_easel_gallery"], stat: ["11:00", "செவ்வாய், 22 ஆகஸ்ட் 1911", "", 1] },
    5: { case: ["hours"] },
  },
  N03: {
    0: { stat: ["60", "போலீஸ் அதிகாரிகள்", "லூவ்ர் · 22 ஆகஸ்ட் 1911", 0] },
    2: { case: ["clues"] },
    4: { stat: ["800", "பேர் · திங்கட்கிழமை உள்ளே", "பொதுமக்களுக்கு விடுமுறை", 2] },
    5: { reuse: ["police_enter_museum_1911"], stat: ["2–3 நாள்", "பொறுப்பு அதிகாரியின் கணிப்பு", "", 2] },
  },
  N04: {
    0: { stat: ["6,500", "நோட்டீஸ்கள்", "", 3] },
    1: { case: ["rewards"] },
    2: { reuse: ["salon_wall_many_paintings_1911"] },
    6: { reuse: ["four_pegs_empty_wall"] },
  },
  N05: {
    2: { stat: ["7 செப். 1911", "அப்போலினேர் கைது", "", 3] },
    6: { case: ["suspects"], caseUntil: 3, reuse: ["four_pegs_empty_wall"] },
  },
  N06: {
    0: { case: ["months", 17, "இன்னும் கிடைக்கவில்லை"] },
    1: { stat: ["257", "லூவ்ர் ஊழியர்களின் ரேகை", "எதுவும் பொருந்தவில்லை", 2] },
    2: { case: ["prints"], caseFrom: 1 },
    5: { case: ["wall", "other", 1] },
  },
  N07: {
    0: { case: ["map", "letter"], caseFrom: 2 },
    2: { reuse: ["antique_dealer_reads_letter"] },
    3: { stat: ["5 லட்சம்", "லிரா · அவன் கேட்டது", "பையில்: 1.95 ஃபிராங்க்", 2] },
    6: { case: ["crack"], caseFrom: 3 },
    7: { reuse: ["detective_knocks_tenement_door"] },
  },
  N08: {
    1: { reuse: ["frame_and_glass_on_staircase"] },
    2: { cuts: [3], stat: ["7:00", "திங்கள் காலை", "அவர் வாக்குமூலம்", 1] },
    3: { reuse: ["salon_wall_many_paintings_1911"], cuts: [4] },
    4: { reuse: ["back_of_old_panel"], case: ["size"], caseFrom: 3 },
    5: { case: ["route"] },
    6: { after: ["small_room_table_trunk"], cuts: [3] },
  },
  N09: {
    1: { reuse: ["salon_wall_many_paintings_1911"], stat: ["1516", "லியோனார்டோ பிரான்ஸுக்கு வந்த ஆண்டு", "நெப்போலியன் பிறப்பு: 1769", 2] }, // the gallery, so the courtroom is not held for 35 s
    2: { reuse: ["handwritten_letter_closeup"], cuts: [2] },
    3: { reuse: ["courtroom_florence_1914"] },
    4: { case: ["term"] },
    5: { case: ["map", "tour"], caseFrom: 2 },
  },
  N10: {
    0: { case: ["wall", "back"] },
    1: { stat: ["1,00,000+", "பார்வையாளர்கள் · முதல் 2 நாள்", "லூவ்ர் · ஜனவரி 1914", 0] },
    3: { stat: ["0", "ஆதாரம்", "1932-ல் வந்த ஒரு கட்டுரை மட்டும்", 5] },
    5: { reuse: ["trunk_under_bed_opened"] },
    6: { reuse: ["house_painter_from_behind"], stat: ["8 அக். 1925", "44-வது பிறந்தநாள்", "", 1] }, // ends on the man seen from behind, as he first appears in entry 7
    7: { reuse: ["gallery_crowd_today_glass"] },
  },
};
