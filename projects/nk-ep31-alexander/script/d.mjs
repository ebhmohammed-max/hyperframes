// Line helper. L(say, tag, digits, fx) → [say, tag, cap, fx]
//   say    = what the voice reads (numbers as words; years before Christ as "கிமு " + number words)
//   digits = { "number words": "digits" }: the caption is `say` with these swapped in; a key that is not in `say` is an error
//   YEARS  = "கிமு <words>" for 300–360 swapped in every line without being listed → "கி.மு. <digits>"
//   A digit that touches a Tamil letter gets a hyphen in the caption ("336ல" → "336-ல").
const U = ["", "ஒண்ணு", "ரெண்டு", "மூணு", "நாலு", "அஞ்சு", "ஆறு", "ஏழு", "எட்டு", "ஒம்போது"];
const TEN = { 0: ["", ""], 1: null, 2: ["இருபது", "இருபத்"], 3: ["முப்பது", "முப்பத்"], 4: ["நாப்பது", "நாப்பத்"], 5: ["அம்பது", "அம்பத்"], 6: ["அறுபது", "அறுபத்"] };
const TEENS = ["பத்து", "பதினொண்ணு", "பன்னெண்டு", "பதிமூணு", "பதினாலு", "பதினஞ்சு", "பதினாறு", "பதினேழு", "பதினெட்டு", "பத்தொம்போது"];
const FUSE = { "ஒண்ணு": "தொண்ணு", "அஞ்சு": "தஞ்சு", "ஆறு": "தாறு", "ஏழு": "தேழு", "எட்டு": "தெட்டு", "ஒம்போது": "தொம்போது" };
export const words = (n) => { // spoken Tamil for 300–369, as the narration says it
  const t = Math.floor((n % 100) / 10), u = n % 10;
  if (n % 100 === 0) return "முந்நூறு";
  let rest;
  if (t === 0) rest = U[u];
  else if (t === 1) rest = TEENS[u];
  else if (u === 0) rest = TEN[t][0];
  else rest = TEN[t][1] + (FUSE[U[u]] || "தி" + U[u]);
  return "முந்நூத்தி " + rest;
};
export const YEARS = [];
for (let n = 300; n <= 369; n++) YEARS.push(["கிமு " + words(n), "கி.மு. " + n]);
YEARS.sort((a, b) => b[0].length - a[0].length);
export const L = (say, tag = "", digits = null, fx = null) => {
  let cap = say;
  for (const [k, v] of YEARS) cap = cap.replaceAll(k, v);
  if (digits) for (const [k, v] of Object.entries(digits)) { if (!cap.includes(k)) throw new Error(`"${k}" is not in: ${say}`); cap = cap.replaceAll(k, v); }
  cap = cap.replace(/(\d)(?=[\u0B80-\u0BFF])/g, "$1-");
  if (/கிமு /.test(cap)) throw new Error("year left in words: " + cap);
  const l = [say, tag, cap === say ? "" : cap]; if (fx) l.push(fx); return l;
};
