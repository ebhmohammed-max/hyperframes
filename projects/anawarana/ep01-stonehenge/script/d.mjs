// Line helper. L(say, tag, digits) → [say, tag, cap]
//   say    = what the voice reads (numbers and years spelled out in Sinhala words)
//   digits = { "number words": "digits" } for this line only; a key that is not in `say` is an error
//   AUTO   = number words that are always shown as digits in the caption, longest key first.
// Captions show digits; the voice reads number words. Keys include the inflected forms used in
// the script ("එක්දාස් නවසිය විසිතුනේදී" → "1923 දී"), so no suffix is ever orphaned onto a digit.
const E1 = "එක්දාස් නවසිය ", E2 = "දෙදහස් ";
export const AUTO = {
  // year ranges and years, spelled as the script says them
  [E2 + "විසිහතරේ සිට දෙදහස් විසිහය දක්වා"]: "2014–2016 දී",
  "අවුරුදු පන්දහස් හාරසීයේ සිට පන්දහස් දෙසීය දක්වා": "අවුරුදු 5,400–5,200",
  "අවුරුදු පන්දහස් හාරසීයේ සිට පන්දහස දක්වා": "අවුරුදු 5,400–5,000",
  "පන්දහස් අවුරුදුවලට පෙර": "5,000 අවුරුදු පෙර",
  "අවුරුදු පන්දහසකට පෙර": "අවුරුදු 5,000 ට පෙර",
  "අවුරුදු පන්දහස් එකසීයක්": "අවුරුදු 5,100",
  [E1 + "විසිතුනේදී"]: "1923 දී",
  [E1 + "විසිතුන"]: "1923",
  [E1 + "දෙකේ"]: "1902 දී",
  [E1 + "හැත්තෑඑකේ"]: "1971 දී",
  [E1 + "පනස්අටේදී"]: "1958 දී",
  [E1 + "විසිහතරේදී"]: "1924 දී",
  [E2 + "විසිඑකේදී"]: "2021 දී",
  [E2 + "විසිහතරේදී"]: "2024 දී",
  [E2 + "විසිපහේදී"]: "2025 දී",
  [E2 + "විසිහයේදී"]: "2026 දී",
  [E2 + "විසිහතර"]: "2024",
  [E2 + "විසිපහ"]: "2025",
  [E2 + "විසිහය"]: "2026",
  [E2 + "එක"]: "2001", // only if ever needed; kept short so longer keys win
  [E2 + "දෙසිය"]: "2,000",
  [E2 + "දෙදහ"]: "2,000",
  // distances, weights, counts
  "දෙදහස් සිට හතරදහස් කිලෝග්‍රෑම්": "2,000–4,000 කිලෝග්‍රෑම්",
  "කිලෝමීටර් දෙසීය විසිපහකටත් වඩා": "කිලෝමීටර් 225 ට වඩා",
  "කිලෝමීටර් දෙසීය විසිපහ": "කිලෝමීටර් 225",
  "කිලෝමීටර් හත්සියයකටත් වඩා": "කිලෝමීටර් 700 ට වඩා",
  "කිලෝමීටර් හත්සියයක්": "කිලෝමීටර් 700 ක්",
  "කිලෝමීටර් හත්සිය": "කිලෝමීටර් 700",
  "කිලෝමීටර් දෙසීය": "කිලෝමීටර් 200",
  "කිලෝමීටර් විසිපහක": "කිලෝමීටර් 25 ක",
  "කිලෝමීටර් විසිපහ": "කිලෝමීටර් 25",
  "කිලෝමීටර් හතරකට": "කිලෝමීටර් 4 ට",
  "ටොන් තුනහමාරක්": "ටොන් 3.5",
  "ටොන් හතරක": "ටොන් 4 ක",
  "ටොන් හයක්": "ටොන් 6",
  "මීටර් එකසීයහමාරයි": "මීටර් 110",
  "අඩි හයක්": "අඩි 6",
  "මිනිස්සු හැටක්": "මිනිසුන් 60",
  "මිනිස්සු දෙසීයකටත් වැඩි": "මිනිසුන් 200+",
  "සැතපුම් එකහමාරයි": "සැ.මී. 1.5",
  "පවුම් ලක්ෂයක්": "£100,000",
  "අසූවක් පමණ": "80 පමණ",
  "හතළිහකටත් වැඩියි": "40 ට වැඩි",
  "පනස් දෙකයි": "52",
  "පනසකම": "50 කම",
  "දෙසීයකටත් වැඩි": "200+ ට වැඩි",
  "දාහකටත් වැඩි": "1,000+ ට වැඩි",
};
export const L = (say, tag = "", digits = null) => {
  let cap = say;
  if (digits) for (const k of Object.keys(digits)) if (!say.includes(k)) throw new Error(`"${k}" is not in: ${say}`);
  const all = { ...AUTO, ...(digits || {}) };
  for (const [k, v] of Object.entries(all).sort((a, b) => b[0].length - a[0].length)) if (cap.includes(k)) cap = cap.replaceAll(k, v);
  return [say, tag, cap === say ? "" : cap];
};
