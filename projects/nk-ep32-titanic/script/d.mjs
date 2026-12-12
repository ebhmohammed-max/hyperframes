// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and clock times as words)
//   digits = { "number words": "digits" }: the caption is `say` with these swapped in; a key that is not in `say` is an error
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1912ல" → "1912-ல").
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const [k, v] of Object.entries(digits).sort((a, b) => b[0].length - a[0].length)) { if (!cap.includes(k)) throw new Error(`"${k}" is not in: ${say}`); cap = cap.replaceAll(k, v); }
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
