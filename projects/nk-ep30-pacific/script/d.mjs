// Line helper. L(say, tag, digits, fx) → [say, tag, cap, fx]
//   say    = what the voice reads (numbers as words)
//   digits = { "number words": "digits" }: the caption is `say` with these swapped in; a key that is not in `say` is an error
//   YEARS  = year phrases swapped in every line without being listed (longest first), before `digits`
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1953ல" → "1953-ல").
const T = "ஆயிரத்து தொள்ளாயிரத்து ", F = "ஆயிரத்து ஐநூத்து ", M = "ரெண்டாயிரத்து ";
export const YEARS = [
  [F + "அறுபத்தொம்போது", "1569"],
  [T + "இருபதுகள்", "1920கள்"], [T + "அம்பத்திரெண்டு", "1952"], [T + "அம்பத்திமூணு", "1953"],
  [T + "எண்பத்தொம்போது", "1989"], [T + "எண்பத்தஞ்சு", "1985"],
  [M + "இருபத்தொண்ணு", "2021"], [M + "இருபத்தாறு", "2026"], [M + "பதினஞ்சு", "2015"], [M + "பதினாறு", "2016"], [M + "மூணு", "2003"],
];
export const L = (say, tag = "", digits = null, fx = null) => {
  let cap = say;
  for (const [k, v] of YEARS) cap = cap.replaceAll(k, v);
  if (digits) for (const [k, v] of Object.entries(digits)) { if (!cap.includes(k)) throw new Error(`"${k}" is not in: ${say}`); cap = cap.replaceAll(k, v); }
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  if (/ஆயிரத்து (தொள்ளாயிரத்து|எண்ணூத்து|எழுநூத்து|ஐநூத்து)|ரெண்டாயிரத்து/.test(cap)) throw new Error("year left in words: " + cap);
  const l = [say, tag, cap === say ? "" : cap]; if (fx) l.push(fx); return l;
};
