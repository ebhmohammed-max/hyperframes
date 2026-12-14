// AW EP05 — the film's drawn figures beyond the machine itself: the broken ship on the seabed, the
// amphora, the standard-dress diver, the Youth of Antikythera, the corroded lump, the inscription
// tablet, the wooden case, the crank. All paths live in the given viewBox and draw on with base.draw().
export const GLYPH = {
  // A merchantman broken on the seabed: hull, snapped mast, two yards, a tiller.
  ship: {
    vb: "0 0 400 200",
    d: [
      "M40,150 C80,178 320,178 360,150 C330,194 70,194 40,150 Z",
      "M200,152 L196,72", "M196,72 L224,50", "M196,92 L128,124", "M196,92 L272,120",
      "M360,150 L390,136", "M40,150 L14,160",
    ].join(" "),
  },
  // A transport amphora: pointed foot, swelling body, two handles, a narrow neck.
  amphora: {
    vb: "0 0 100 160",
    d: "M44,18 L56,18 M46,18 L46,38 C30,44 22,64 22,86 C22,116 38,138 50,138 C62,138 78,116 78,86 C78,64 70,44 54,38 L54,18 M30,46 C12,54 12,78 26,84 M70,46 C88,54 88,78 74,84 M50,138 L50,150",
  },
  // A diver in the 1900 standard dress: bolted helmet with a front port, canvas suit, lead boots, air hose.
  diver: {
    vb: "0 0 120 240",
    d: [
      "M60,20 C78,20 90,32 90,48 C90,64 78,76 60,76 C42,76 30,64 30,48 C30,32 42,20 60,20 Z",
      "M60,34 C68,34 74,40 74,48 C74,56 68,62 60,62 C52,62 46,56 46,48 C46,40 52,34 60,34 Z",
      "M36,76 L30,96 L90,96 L84,76", "M30,96 L26,160 L94,160 L90,96",
      "M34,160 L30,220 L52,220 L54,160", "M66,160 L68,220 L90,220 L86,160",
      "M28,220 L54,220 L54,232 L24,232 Z", "M66,220 L92,220 L96,232 L66,232 Z",
      "M88,40 C112,40 114,72 100,92",
    ].join(" "),
  },
  // The Youth of Antikythera, as a kouros: head, shoulders, arms at the sides, legs, a plinth.
  statue: {
    vb: "0 0 120 400",
    d: [
      "M60,16 C74,16 80,30 80,42 C80,54 74,66 60,66 C46,66 40,54 40,42 C40,30 46,16 60,16 Z",
      "M60,66 L60,80", "M32,92 C40,84 52,80 60,80 C68,80 80,84 88,92",
      "M32,92 L30,200 L36,232", "M88,92 L90,150 L70,162",
      "M36,96 L34,190 L86,190 L84,96",
      "M40,190 L38,300 L46,300 L52,220 L68,220 L74,300 L82,300 L80,190",
      "M24,376 L96,376", "M20,376 L20,392 L100,392 L100,376",
    ].join(" "),
  },
  // A 1900 sailing boat at anchor: hull, mast, mainsail, jib.
  boat: { vb: "0 0 200 160", d: "M20,112 C60,142 140,142 180,112 Z M100,112 L100,18 M100,22 L160,104 L100,104 Z M96,42 L58,104 L96,104 Z" },
  // A corroded lump of bronze with one gear showing through.
  lump: {
    vb: "0 0 200 160",
    d: "M30,90 L46,50 L90,30 L140,34 L172,60 L180,100 L150,136 L96,140 L54,128 Z M120,86 m-16,0 a16,16 0 1 0 32,0 a16,16 0 1 0 -32,0 M120,70 L120,62 M132,76 L138,70 M136,86 L144,86 M120,102 L120,110 M108,96 L102,102 M104,86 L96,86",
  },
  // An inscription tablet.
  tablet: { vb: "0 0 240 120", d: "M10,10 L230,10 L230,110 L10,110 Z M30,32 L210,32 M30,54 L210,54 M30,76 L180,76 M30,98 L140,98" },
  // The wooden case, front and top: a box with a lid.
  case: { vb: "0 0 410 230", d: "M20,20 L380,20 L380,220 L20,220 Z M20,20 L50,6 L410,6 L380,20 M380,20 L410,6 L410,206 L380,220" },
  // A side crank.
  crank: { vb: "0 0 60 120", d: "M10,10 L10,60 L40,60 M40,60 L40,110" },
};
export const GLYPH_LEN = 2400;
