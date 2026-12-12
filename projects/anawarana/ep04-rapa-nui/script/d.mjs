// Line helper. L(say, tag, cap) → [say, tag, cap]
//   say = what the voice reads (numbers written out in Sinhala words)
//   tag = evidence label on screen (see script.mjs)
//   cap = what the caption shows (digits where the voice says words); defaults to `say`
export const L = (say, tag = "", cap = "") => [say, tag, cap || say];
