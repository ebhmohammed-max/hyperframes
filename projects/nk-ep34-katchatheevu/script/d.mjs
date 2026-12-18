// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years as words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption (years, counts of this film), longest first
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1974ல" → "1974-ல").
const E9 = "ஆயிரத்தி தொள்ளாயிரத்தி ", K2 = "ரெண்டாயிரத்தி ";
export const AUTO = {
  [E9 + "எழுபத்திநாலு"]: "1974", [E9 + "எழுபத்தாறு"]: "1976", [E9 + "இருபத்தொண்ணு"]: "1921", [E9 + "அறுபது"]: "1960",
  [K2 + "எட்டு"]: "2008", [K2 + "பதிமூணு"]: "2013", [K2 + "பதினேழு"]: "2017", [K2 + "இருபத்திநாலு"]: "2024",
  [K2 + "இருபத்தஞ்சு"]: "2025", [K2 + "இருபத்தாறு"]: "2026",
  "மூவாயிரத்தி தொள்ளாயிரத்தி தொண்ணூத்தாறு": "3,996", "ஆறாயிரத்தி நூத்தி எண்பத்திநாலு": "6,184", "ஆயிரத்தி நூத்தி எழுபத்தஞ்சு": "1,175",
  "இருநூத்தி எண்பத்தஞ்சு": "285", "நூத்தி பதினெட்டு": "118", "முந்நூறு": "300",
  "பதினெட்டு வருஷம்": "18 வருஷம்", "ஐம்பது வருஷ": "50 வருஷ", "இருபது வருஷ": "20 வருஷ", "பத்து வருஷ": "10 வருஷ",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
