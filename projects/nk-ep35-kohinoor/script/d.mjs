// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years as words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption (years, counts of this film), longest first
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1974ல" → "1974-ல").
const E5 = "ஆயிரத்தி ஐநூத்தி ", E6 = "ஆயிரத்தி அறுநூத்தி ", E7 = "ஆயிரத்தி எழுநூத்தி ", E8 = "ஆயிரத்தி எண்ணூத்தி ", E9 = "ஆயிரத்தி தொள்ளாயிரத்தி ", K2 = "ரெண்டாயிரத்தி ";
export const AUTO = {
  [E5 + "இருபத்தாறு"]: "1526", [E6 + "அறுபத்தஞ்சு"]: "1665", [E7 + "முப்பத்தொம்பது"]: "1739", [E7 + "நாப்பத்தேழு"]: "1747",
  [E8 + "எட்டு"]: "1808", [E8 + "பதிமூணு"]: "1813", [E8 + "முப்பத்தொம்பது"]: "1839", [E8 + "நாப்பத்திமூணு"]: "1843", [E8 + "நாப்பத்தொம்பது"]: "1849",
  [E8 + "ஐம்பது"]: "1850", [E8 + "ஐம்பத்தொண்ணு"]: "1851",
  [E9 + "ரெண்டு"]: "1902", [E9 + "பதினொண்ணு"]: "1911", [E9 + "முப்பத்தேழு"]: "1937", [E9 + "நாப்பத்தேழு"]: "1947", [E9 + "எழுபத்தாறு"]: "1976",
  [K2 + "பதினேழு"]: "2017", [K2 + "இருபத்திமூணு"]: "2023",
  "நூத்தி எண்பத்தாறு": "186", "நூத்தி அஞ்சு புள்ளி ஆறு": "105.6",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
