// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years as words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption (years of this film), longest first
//   A digit that touches a Tamil letter gets a hyphen in the caption ("2009ல" → "2009-ல").
const E9 = "ஆயிரத்தி தொள்ளாயிரத்தி ", M2 = "ரெண்டாயிரத்தி ";
export const AUTO = {
  [E9 + "எழுபத்தேழு"]: "1977", [E9 + "எழுபத்தொம்பது"]: "1979", [E9 + "எண்பது"]: "1980", [E9 + "எண்பத்தொண்ணு"]: "1981", [E9 + "தொண்ணூறு"]: "1990",
  [M2 + "நாலு"]: "2004", [M2 + "ஏழு"]: "2007", [M2 + "பன்னெண்டு"]: "2012", [M2 + "இருபத்திமூணு"]: "2023", [M2 + "இருபத்திநாலு"]: "2024",
  [M2 + "இருபத்தஞ்சு"]: "2025", [M2 + "இருபத்தாறு"]: "2026",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
