// Line helper (EP45 on). S(text, tag) → [say, tag, cap]
//   In `text` a number is written as a token: {1526} (the voice reads the number in spoken Tamil, the caption shows the digits)
//   or {12,000|பன்னெண்டாயிரம்} (caption | what the voice says). A digit that touches a Tamil letter gets a hyphen in the caption.
const U = ["", "ஒண்ணு", "ரெண்டு", "மூணு", "நாலு", "அஞ்சு", "ஆறு", "ஏழு", "எட்டு", "ஒம்பது", "பத்து", "பதினொண்ணு", "பன்னெண்டு", "பதிமூணு", "பதினாலு", "பதினஞ்சு", "பதினாறு", "பதினேழு", "பதினெட்டு", "பத்தொம்பது"];
const T0 = ["", "", "இருபது", "முப்பது", "நாப்பது", "அம்பது", "அறுபது", "எழுபது", "எண்பது", "தொண்ணூறு"];
const TS = ["", "", "இருபத்த", "முப்பத்த", "நாப்பத்த", "அம்பத்த", "அறுபத்த", "எழுபத்த", "எண்பத்த", "தொண்ணூத்த"];
const SU = ["", "ொண்ணு", "ிரெண்டு", "ிமூணு", "ிநாலு", "ஞ்சு", "ாறு", "ேழு", "ெட்டு", "ொம்பது"];
const H0 = ["", "நூறு", "இருநூறு", "முன்னூறு", "நானூறு", "ஐநூறு", "அறுநூறு", "எழுநூறு", "எண்ணூறு", "தொள்ளாயிரம்"];
const HC = ["", "நூத்தி", "இருநூத்தி", "முன்னூத்தி", "நானூத்தி", "ஐநூத்தி", "அறுநூத்தி", "எழுநூத்தி", "எண்ணூத்தி", "தொள்ளாயிரத்தி"];
export const words = (n) => {
  if (n < 20) return U[n];
  if (n < 100) return n % 10 ? TS[Math.floor(n / 10)] + SU[n % 10] : T0[n / 10];
  if (n < 1000) return n % 100 ? HC[Math.floor(n / 100)] + " " + words(n % 100) : H0[n / 100];
  if (n < 2000) return n % 1000 ? "ஆயிரத்தி " + words(n % 1000) : "ஆயிரம்";
  throw new Error("write the words for " + n);
};
export const S = (text, tag = "") => {
  const say = text.replace(/\{([^{}|]+)(?:\|([^{}]+))?\}/g, (_, c, s) => s ?? words(Number(c)));
  let cap = text.replace(/\{([^{}|]+)(?:\|([^{}]+))?\}/g, (_, c) => c).replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  if (/[{}]/.test(say + cap)) throw new Error("token left in: " + text);
  return [say, tag, cap === say ? "" : cap];
};
