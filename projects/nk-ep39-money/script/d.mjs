// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years as words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption (years of this film), longest first
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1997ல" → "1997-ல").
const E9 = "ஆயிரத்தி தொள்ளாயிரத்தி ", M2 = "ரெண்டாயிரத்தி ";
export const AUTO = {
  [E9 + "இருபத்திமூணு"]: "1923", [E9 + "முப்பத்திநாலு"]: "1934", [E9 + "ஐம்பத்தாறு"]: "1956", [E9 + "எழுபத்தொண்ணு"]: "1971",
  [E9 + "தொண்ணூத்தேழு"]: "1997",
  [M2 + "மூணு"]: "2003", [M2 + "ஆறு"]: "2006", [M2 + "எட்டு"]: "2008", [M2 + "ஒம்பது"]: "2009", [M2 + "பதினாலு"]: "2014",
  [M2 + "பதினாறு"]: "2016", [M2 + "பதினேழு"]: "2017", [M2 + "பதினெட்டு"]: "2018", [M2 + "இருபது"]: "2020", [M2 + "இருபத்திரெண்டு"]: "2022", [M2 + "இருபத்தாறு"]: "2026",
  [M2 + "இருபத்தஞ்சு இருபத்தாறு"]: "2025–26",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
