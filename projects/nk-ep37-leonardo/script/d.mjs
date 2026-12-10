// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years as words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption (years of this film), longest first
//   A digit that touches a Tamil letter gets a hyphen in the caption ("1452ல" → "1452-ல").
const E4 = "ஆயிரத்தி நானூத்தி ", E5 = "ஆயிரத்தி ஐநூத்தி ", E9 = "ஆயிரத்தி தொள்ளாயிரத்தி ";
export const AUTO = {
  [E4 + "ஐம்பத்திரெண்டு"]: "1452", [E4 + "ஐம்பத்தேழு"]: "1457", [E4 + "எழுபத்தொண்ணு"]: "1471", [E4 + "எழுபத்திரெண்டு"]: "1472",
  [E4 + "எழுபத்திமூணு"]: "1473", [E4 + "எழுபத்தாறு"]: "1476", [E4 + "எழுபத்தெட்டு"]: "1478", [E4 + "எழுபத்தொம்பது"]: "1479",
  [E4 + "எண்பத்தொண்ணு"]: "1481", [E4 + "எண்பத்திரெண்டு"]: "1482", [E4 + "எண்பத்திமூணு"]: "1483",
  [E4 + "எண்பத்திநாலு"]: "1484", [E4 + "எண்பத்தொம்பது"]: "1489", [E4 + "தொண்ணூறு"]: "1490", [E4 + "தொண்ணூத்திமூணு"]: "1493", [E4 + "தொண்ணூத்திநாலு"]: "1494",
  [E4 + "நாப்பது"]: "1440", [E4 + "தொண்ணூத்தஞ்சு"]: "1495", [E4 + "தொண்ணூத்தேழு"]: "1497", [E4 + "தொண்ணூத்தொம்பது"]: "1499",
  "ஆயிரத்தி ஐநூறு": "1500", [E5 + "ஒண்ணு"]: "1501", [E5 + "ரெண்டு"]: "1502", [E5 + "மூணு"]: "1503", [E5 + "நாலு"]: "1504", [E5 + "அஞ்சு"]: "1505",
  [E5 + "ஆறு"]: "1506", [E5 + "எட்டு"]: "1508", [E5 + "பதினேழு"]: "1517",
  "ஆயிரத்தி அறுநூத்தி ஐம்பத்திரெண்டு": "1652", "ஆயிரத்தி எழுநூத்தி தொண்ணூத்தாறு": "1796",
  [E9 + "நாப்பத்திமூணு"]: "1943", [E9 + "எழுபத்தெட்டு"]: "1978", [E9 + "தொண்ணூத்தொம்பது"]: "1999",
  [E5 + "பதினெட்டு"]: "1518", [E5 + "பத்தொம்பது"]: "1519",
  [E5 + "ஏழு"]: "1507", [E5 + "பத்து"]: "1510", [E5 + "பன்னெண்டு"]: "1512", [E5 + "பதிமூணு"]: "1513", [E5 + "நாப்பத்திமூணு"]: "1543",
  "ரெண்டாயிரத்தி அஞ்சு": "2005",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  return [say, tag, cap === say ? "" : cap];
};
