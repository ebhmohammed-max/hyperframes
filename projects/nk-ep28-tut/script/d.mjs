// Line helper. L(say, tag, digits, fx) → [say, tag, cap, fx]
//   say    = what the voice reads (numbers as words)
//   digits = { "number words": "digits" }: the caption is `say` with these swapped in; a key that is not in `say` is an error
export const L = (say, tag = "", digits = null, fx = null) => {
  let cap = "";
  if (digits) { cap = say; for (const [k, v] of Object.entries(digits)) { if (!cap.includes(k)) throw new Error(`"${k}" is not in: ${say}`); cap = cap.replaceAll(k, v); } }
  const l = [say, tag, cap]; if (fx) l.push(fx); return l;
};
