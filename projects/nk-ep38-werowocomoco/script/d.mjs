// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years as words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption (years of this film), longest first
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1607ல" → "1607-ல").
const E6 = "ஆயிரத்தி அறுநூத்தி ", E9 = "ஆயிரத்தி தொள்ளாயிரத்தி ", M2 = "ரெண்டாயிரத்தி ";
export const AUTO = {
  [E6 + "ஆறு"]: "1606", [E6 + "ஏழு"]: "1607", [E6 + "எட்டு"]: "1608", [E6 + "ஒம்பது"]: "1609", [E6 + "பன்னெண்டு"]: "1612",
  [E6 + "பதினெட்டு"]: "1618", [E6 + "இருபத்திநாலு"]: "1624",
  "ஆயிரத்தி இருநூறு": "1200", "ஆயிரத்தி முந்நூத்தி ஐம்பது": "1350", "ஆயிரத்தி நானூறு": "1400",
  "ஆயிரத்தி நானூத்தி ஐம்பது": "1450", "ஆயிரத்தி நானூத்தி அறுபது": "1460", "ஆயிரத்தி ஐநூத்தி அறுபது": "1560",
  [E9 + "தொண்ணூத்திநாலு"]: "1994", [E9 + "தொண்ணூத்தாறு"]: "1996", [E9 + "தொண்ணூத்தெட்டு"]: "1998",
  [M2 + "ஒண்ணு"]: "2001", [M2 + "மூணு"]: "2003", [M2 + "அஞ்சு"]: "2005", [M2 + "ஏழு"]: "2007",
  [M2 + "பதினாறு"]: "2016", [M2 + "பதினெட்டு"]: "2018", [M2 + "இருபத்தாறு"]: "2026",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
