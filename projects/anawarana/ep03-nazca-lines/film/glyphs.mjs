// The geoglyphs, drawn as paths in a 200×200 box. They are the film's "objects": every figure is
// authored here, drawn by code on a plate, and never taken from a photograph. Simplified to what
// the eye needs: one long beak, one swept wing, one spiral tail.
const P = (d) => d.replace(/\s+/g, " ").trim();

export const GLYPH = {
  // hummingbird: long beak to the right, head, swept wing, forked tail to the left
  hummingbird: P(`
    M 198 74 L 142 70 C 136 58 122 58 118 68 C 114 78 122 86 132 84
    C 120 96 106 104 92 110 L 30 134 L 56 112 L 30 98 L 92 108
    C 106 102 118 94 128 86
    M 110 84 C 98 64 88 44 84 24 C 96 42 108 62 116 82`),
  // spider: fat body, eight legs
  spider: P(`
    M 100 74 C 118 74 132 88 132 104 C 132 122 118 134 100 134 C 82 134 68 122 68 104 C 68 88 82 74 100 74
    M 84 84 C 66 70 48 60 28 56 M 84 96 C 62 90 40 88 18 92
    M 86 110 C 64 116 44 126 26 142 M 92 124 C 76 136 62 150 52 170
    M 116 84 C 134 70 152 60 172 56 M 116 96 C 138 90 160 88 182 92
    M 114 110 C 136 116 156 126 174 142 M 108 124 C 124 136 138 150 148 170`),
  // monkey: head, body, arms, legs, spiral tail
  monkey: P(`
    M 100 44 C 118 44 128 57 126 72 C 124 85 114 93 100 93 C 86 93 76 85 74 72 C 72 57 82 44 100 44
    M 100 93 C 119 93 131 105 131 123 C 131 143 119 157 100 157 C 81 157 69 143 69 123 C 69 105 81 93 100 93
    M 84 101 C 66 105 52 117 46 133 M 116 101 C 134 105 148 117 154 133
    M 88 153 C 82 165 80 177 84 189 M 112 153 C 118 165 120 177 116 189
    M 69 130 C 55 134 45 144 43 156 C 41 168 49 176 59 174 C 67 172 71 164 67 158 C 63 153 57 154 55 160`),
  // condor: wings spread wide, head raised
  condor: P(`
    M 100 96 C 76 88 52 78 24 62 L 40 96 C 62 106 82 112 100 116
    C 118 112 138 106 160 96 L 176 62 C 148 78 124 88 100 96
    M 100 96 C 98 84 100 72 106 62 C 112 52 122 48 130 50
    C 124 58 120 66 118 76 C 116 84 114 90 112 96`),
  // orca: body, dorsal fin, tail flukes
  orca: P(`
    M 24 112 C 52 92 92 82 128 86 C 152 89 172 98 184 110 C 172 122 152 131 128 134
    C 92 138 52 128 24 108 L 24 112
    M 108 86 C 112 66 120 52 132 44 C 130 62 126 76 120 88
    M 184 110 C 194 104 198 96 198 86
    M 24 112 C 16 120 12 130 14 140`),
  // hands: the figure with four fingers
  hands: P(`
    M 76 168 C 70 144 66 120 68 96 C 70 76 78 60 92 48
    M 92 48 C 96 30 100 16 106 8
    M 100 52 C 108 36 116 24 126 16
    M 108 60 C 118 46 128 36 140 30
    M 114 70 C 124 60 134 52 146 48
    M 92 48 C 88 70 86 94 88 116
    M 76 168 C 92 176 112 178 128 172 C 142 167 152 156 156 142`),
  // spiral: generated, not authored
  spiral: (() => {
    let d = "", cx = 100, cy = 100;
    for (let i = 0; i <= 150; i++) {
      const a = i / 150 * Math.PI * 5.4, rr = 4 + i / 150 * 74;
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
      d += (i ? " L " : "M ") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  })(),
  // trapezoid: the big geometric figure
  trapezoid: "M 40 58 L 160 58 L 184 150 L 16 150 Z",
  // triangle
  triangle: "M 100 34 L 168 154 L 32 154 Z",
};

/** Path length in viewBox units, for dash animation (browser measures it better; this is a fallback). */
export const GLYPH_LEN = 2400;
