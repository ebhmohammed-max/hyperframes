// AW EP04 — the film's drawn figures. Every object the film names is a stroke here: the moai (front
// and profile), the palm, the gnawed nut, the rat, the ahu section, the canoe and the ship.
// All paths live in a 0 0 200 400 (or given) box and are drawn on with base.draw().
export const GLYPH = {
  // Front view: brow ridge, long nose, thin lips, long ears, hands with long fingers on the belly.
  moaiFront: {
    vb: "0 0 200 400",
    d: [
      "M 100,18 C 128,18 148,34 150,62 L 152,96 C 152,120 148,140 146,158 L 150,196 C 152,214 156,226 166,238 L 168,300 L 166,372 L 34,372 L 32,300 L 34,238 C 44,226 48,214 50,196 L 54,158 C 52,140 48,120 48,96 L 50,62 C 52,34 72,18 100,18 Z",
      "M 60,80 Q 100,66 140,80",           // brow ridge
      "M 100,84 C 100,110 96,135 88,152 L 112,152 C 104,135 100,110 100,84", // the long nose
      "M 66,96 L 88,96", "M 112,96 L 134,96", // eyes
      "M 82,170 L 118,170", "M 86,181 L 114,181", // lips
      "M 46,84 L 44,152", "M 154,84 L 156,152",   // long ears
      "M 70,266 L 70,300 L 130,300 L 130,266",    // hands on the belly
      "M 84,268 L 84,300", "M 100,268 L 100,300", "M 116,268 L 116,300",
    ].join(" "),
  },
  // Profile, facing left: the nose, the chin, the forward lean of a road moai. Pivot at the base.
  moaiSide: {
    vb: "0 0 200 400",
    d: [
      "M 66,16 C 100,6 142,12 150,44 L 154,120 L 158,300 L 160,372 L 44,372 C 40,330 44,300 46,268 L 47,232 C 47,222 52,216 58,212 L 60,206 L 54,200 L 62,196 L 55,192 L 40,180 L 44,166 L 56,150 L 58,128 L 64,96 Z",
      "M 150,62 L 140,124",       // the ear in profile
      "M 68,142 L 80,146",        // the eye
      "M 64,286 L 96,286", "M 70,296 L 96,296", "M 76,306 L 96,306", // the fingers
    ].join(" "),
  },
  // The red scoria topknot (pukao).
  pukao: { vb: "0 0 200 160", d: "M 40,140 C 40,60 70,20 100,20 C 130,20 160,60 160,140 Z M 40,140 L 160,140" },
  // A palm: the extinct Paschalococos, a straight trunk and a crown of fronds.
  palm: {
    vb: "0 0 200 300",
    d: [
      "M 96,290 L 100,120",
      "M 100,120 C 70,96 44,92 20,104",
      "M 100,120 C 76,88 62,62 62,40",
      "M 100,120 C 104,84 118,60 140,48",
      "M 100,120 C 124,96 150,90 178,98",
      "M 100,120 C 90,86 82,66 84,44",
    ].join(" "),
  },
  // A palm nut with a rat's gnawed hole.
  nut: { vb: "0 0 200 200", d: "M 60,100 C 60,58 140,58 140,100 C 140,142 60,142 60,100 Z M 96,96 L 106,90 L 114,98 L 108,110 L 98,108 Z" },
  // The Polynesian rat.
  rat: {
    vb: "0 0 200 130",
    d: "M 26,84 C 40,50 118,44 150,66 C 164,74 170,86 162,96 L 58,104 C 40,104 22,98 26,84 Z M 150,66 L 156,52 L 166,62 M 162,92 C 184,94 192,108 184,120",
  },
  // A ceremonial platform in section: the fill, the front wall, the ramp.
  ahu: { vb: "0 0 400 170", d: "M 24,152 L 64,58 L 336,58 L 376,152 Z M 64,58 L 24,152 M 336,58 L 376,152 M 24,152 L 376,152 M 120,58 L 120,152 M 200,58 L 200,152 M 280,58 L 280,152" },
  // A canoe with an outrigger.
  canoe: { vb: "0 0 400 160", d: "M 40,104 C 90,128 310,128 360,104 C 340,140 60,140 40,104 Z M 120,104 L 120,64 L 300,64 L 300,104 M 300,64 L 330,44" },
  // A 19th-century ship: hull, two masts, yards.
  ship: { vb: "0 0 400 200", d: "M 30,140 L 54,176 L 346,176 L 370,140 Z M 140,140 L 140,36 M 140,60 L 96,96 M 140,60 L 184,96 M 140,92 L 108,128 M 140,92 L 172,128 M 268,140 L 268,52 M 268,74 L 232,104 M 268,74 L 304,104" },
  // A single toki (basalt pick).
  toki: { vb: "0 0 200 120", d: "M 24,60 L 128,60 L 176,40 L 176,80 L 128,60 M 24,60 L 24,44 L 24,76" },
};
export const GLYPH_LEN = 2400;
