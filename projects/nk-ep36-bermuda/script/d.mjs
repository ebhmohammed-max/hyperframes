// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years as words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption (years, counts of this film), longest first
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1945ல" → "1945-ல").
const E9 = "ஆயிரத்தி தொள்ளாயிரத்தி ", K2 = "ரெண்டாயிரத்தி ";
export const AUTO = {
  [E9 + "பதினெட்டு"]: "1918", [E9 + "இருபத்தஞ்சு"]: "1925", [E9 + "நாப்பத்தஞ்சு"]: "1945", [E9 + "நாப்பத்தெட்டு"]: "1948",
  [E9 + "ஐம்பது"]: "1950", [E9 + "அறுபத்திரெண்டு"]: "1962", [E9 + "அறுபத்திநாலு"]: "1964", [E9 + "எழுபத்திநாலு"]: "1974",
  [E9 + "எழுபதுகள்"]: "1970-கள்", [E9 + "எண்பதுகள்"]: "1980-கள்", [K2 + "இருபது"]: "2020",
  "ஃப்ளைட் பத்தொம்பது": "ஃப்ளைட் 19", "அஞ்சு ஊசி": "5 ஊசி",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
