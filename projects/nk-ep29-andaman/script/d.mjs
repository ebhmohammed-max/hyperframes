// Line helper. L(say, tag, digits, fx) → [say, tag, cap, fx]
//   say    = what the voice reads (numbers as words)
//   digits = { "number words": "digits" }: the caption is `say` with these swapped in; a key that is not in `say` is an error
//   YEARS  = year phrases swapped in every line without being listed (longest first), before `digits`
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1947ல" → "1947-ல").
const T = "ஆயிரத்து தொள்ளாயிரத்து ", E = "ஆயிரத்து எண்ணூத்து ", S = "ஆயிரத்து எழுநூத்து ", M = "ரெண்டாயிரத்து ";
export const YEARS = [
  [T + "நாற்பத்தொண்ணு", "1941"], [T + "நாற்பத்திரெண்டு", "1942"], [T + "நாற்பத்திமூணு", "1943"], [T + "நாற்பத்திநாலு", "1944"],
  [T + "நாற்பத்தஞ்சு", "1945"], [T + "நாற்பத்தேழு", "1947"], [T + "முப்பத்திமூணு", "1933"], [T + "முப்பத்தேழு", "1937"],
  [T + "பதினொண்ணு", "1911"], [T + "அம்பத்தாறு", "1956"], [T + "எழுபத்தொம்போது", "1979"],
  [E + "அம்பத்தேழு", "1857"], [E + "அம்பத்தெட்டு", "1858"], [E + "அம்பத்தொம்போது", "1859"], [E + "அறுபத்தெட்டு", "1868"],
  [E + "எழுபத்திரெண்டு", "1872"], [E + "எண்பத்திரெண்டு", "1882"], [E + "தொண்ணூத்தாறு", "1896"],
  [S + "அம்பத்தாறு", "1756"], [S + "எண்பத்தொம்போது", "1789"],
  [M + "இருபத்திநாலு", "2024"], [M + "பதினொண்ணு", "2011"], [M + "ஒண்ணு", "2001"],
];
export const L = (say, tag = "", digits = null, fx = null) => {
  let cap = say;
  for (const [k, v] of YEARS) cap = cap.replaceAll(k, v);
  if (digits) for (const [k, v] of Object.entries(digits)) { if (!cap.includes(k)) throw new Error(`"${k}" is not in: ${say}`); cap = cap.replaceAll(k, v); }
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  if (/ஆயிரத்து (தொள்ளாயிரத்து|எண்ணூத்து|எழுநூத்து)|ரெண்டாயிரத்து/.test(cap)) throw new Error("year left in words: " + cap);
  const l = [say, tag, cap === say ? "" : cap]; if (fx) l.push(fx); return l;
};
