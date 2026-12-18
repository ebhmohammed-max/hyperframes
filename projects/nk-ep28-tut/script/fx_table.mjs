// EP28 picture language per line (clip → line number → fx). Kept apart from the spoken text (script/chNN.mjs), which is frozen once recorded.
// Keys: film/reg.mjs (reg, regFrom, regUntil, regLines, regHold = seconds past the end of the line), film/fx.mjs (stat [big, label, source, at]), film/gen.mjs (reuse, after, cuts).
// Sentence numbers are 0-based and follow narration/align.json ("un"), not the caption punctuation.
export default {
  N01: {
    0: { reg: ["count"], regLines: 2 },
    2: { stat: ["10 வருஷம்", "எல்லாவற்றையும் வெளியே கொண்டு வர", "1922 → 1932", 6] },
    4: { reuse: ["chamber_crammed_with_objects"] },
    5: { reg: ["nine"], regFrom: 1 },
  },
  N02: {
    1: { stat: ["5 வருஷம்", "கார்ட்டர் தோண்டியது", "அரசர்களின் பள்ளத்தாக்கு", 0] },
    2: { reuse: ["jackal_seal_in_plaster"] },
    3: { stat: ["1 நவ. 1922", "கடைசி சீசன் ஆரம்பம்", "", 0] },
    5: { reg: ["steps"], regUntil: 4 },
    6: { reg: ["quote", "தந்தி · கார்ட்டர் → கார்னார்வன் · 6 நவம்பர் 1922", [["'கடைசியா பள்ளத்தாக்குல", 2.45], ["அற்புதமான கண்டுபிடிப்பு.", 2.72], ["முத்திரை உடையாத ஒரு பெரிய கல்லறை.", 3], ["நீங்க வர்ற வரைக்கும் மூடி வச்சிருக்கேன்.'", 4]], "தமிழாக்கம் · சுருக்கம்"], regFrom: 2 },
  },
  N03: {
    0: { reg: ["plan", "enter"] },
    3: { reuse: ["candle_at_hole_in_door"] },
    4: { reuse: ["first_glimpse_gold_animals"] },
    5: { stat: ["700", "பொருள் · முதல் அறையில் மட்டும்", "சுமார்", 0] },
    6: { stat: ["எண் 14", "கார்ட்டர் கொடுத்த எண்", "தாமரை கோப்பை", 2] },
    7: { reg: ["quote", "தாமரை கோப்பை · விளிம்பில் உள்ள எழுத்து", [["'உன் உயிர் வாழட்டும்.", 0.6], ["லட்சோப லட்சம் வருஷம் நீ இருக்கணும்.", 1], ["வடக்கு காத்து முகத்துல பட உக்காந்து,", 2], ["உன் கண்கள் சந்தோஷத்தை பாக்கட்டும்.'", 2.5]], "தமிழாக்கம் · சுருக்கம்"], regFrom: 0.45 },
  },
  N04: {
    0: { stat: ["8", "தங்க மோதிரம் · ஒரு துணி முடிச்சில்", "", 1] },
    2: { stat: ["3,000", "வருஷத்துக்கு முன்னாடி", "", 1] },
    4: { stat: ["60%", "நகைகள் காணோம்", "கார்ட்டரின் கணக்கு · சுமார்", 2] },
    5: { reuse: ["knotted_cloth_eight_gold_rings"] },
    6: { reuse: ["stairway_down_to_sealed_door"] },
    7: { reg: ["section"], regFrom: 1 },
  },
  N05: {
    0: { stat: ["எண் 91", "கார்ட்டர் கொடுத்த எண்", "தங்க சிம்மாசனம்", 3] },
    4: { reuse: ["young_king_small_on_big_throne"], stat: ["8–9 வயசு", "அரசர் ஆனபோது", "", 2] },
    7: { reg: ["names"], regFrom: 1 },
    8: { reg: ["kings"], regFrom: 2 },
  },
  N06: {
    0: { stat: ["130", "கைத்தடிகள்", "கல்லறையில் மொத்தம்", 0] },
    2: { stat: ["18–19", "வயசுல மரணம்", "", 0] },
    3: { reg: ["find", "2010 ஆய்வு · சி.டி. ஸ்கேன், டி.என்.ஏ.", [["இடது பாதத்தில் ஒரு எலும்பு நோய்", 4, 0], ["மலேரியா கிருமியின் தடயம்", 0, 1], ["காலில் ஒரு எலும்பு முறிவு", 1, 1]], ["மூன்றும் சேர்ந்து உயிரை எடுத்திருக்கலாம்", 0, 2], "Hawass மற்றும் குழு · JAMA, 2010"], regFrom: 4, regLines: 3 },
    6: { reg: ["family"], regFrom: 1 },
    7: { reuse: ["many_walking_sticks_in_rows"] },
    8: { reuse: ["scanner_room_closed_tray"], stat: ["2005", "சி.டி. ஸ்கேன்", "'தலையில் அடி' கதையை மறுத்தது", 2] },
  },
  N07: {
    0: { stat: ["1925", "வலது தொடை மேல் ஒரு கத்தி", "", 1] },
    4: { reg: ["nickel"], regFrom: 1, regLines: 2, regHold: 1.5 },
    7: { reuse: ["iron_blade_drawn_beside_sheath"], stat: ["வானத்து இரும்பு", "இரும்புக்கு வந்த புது எகிப்திய சொல்", "", 1] },
    8: { reuse: ["dagger_in_gold_sheath_on_linen"] },
  },
  N08: {
    0: { reg: ["plan", "burial"] },
    1: { reg: ["nest"] }, // from the start of the line: picture 031 (the shrine) was not made, the plate draws the shrines itself
    2: { stat: ["110 கிலோ", "கடைசி சவப்பெட்டி · சொக்க தங்கம்", "", 1] },
    4: { stat: ["10 கிலோ +", "தங்க முகமூடி", "உயரம் 54 செ.மீ.", 1] },
    5: { reuse: ["gold_coffin_lid_in_stone_box"] },
    7: { reuse: ["gold_mask_blue_stripes"], stat: ["2014", "தாடி கழண்டது", "கெய்ரோ அருங்காட்சியகம்", 1] },
  },
  N09: {
    0: { reg: ["plan", "m317"] },
    2: { reuse: ["plain_wooden_box_among_chests"] },
    3: { reuse: ["two_tiny_gilded_coffins"] },
    4: { reg: ["after"], regFrom: 1 },
  },
  N10: {
    0: { reg: ["plan", "anubis"], regUntil: 1 },
    1: { reuse: ["hotel_room_cairo_mosquito_net"], stat: ["5 ஏப். 1923", "கார்னார்வன் பிரபு மரணம்", "கெய்ரோ", 2] },
    3: { reg: ["curse"] },
    4: { reuse: ["newspaper_presses_1923"] },
    6: { reg: ["ages"] },
    7: { reuse: ["register_table_cards_camera"], stat: ["64", "வயசு · கார்ட்டர் மரணம்", "1939", 1] },
    8: { reuse: ["flood_rubble_fills_valley"] },
    9: { reg: ["who"], regFrom: 2 },
  },
};
