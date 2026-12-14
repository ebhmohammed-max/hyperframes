// EP41 drawing made in code (nothing here is generated): the "lamp board". On top, the line from Earth to Voyager 1 with the time
// light needs for it at that date; under it the ten science instruments as ten lamps, in the order in which they went dark, with
// the year under each dark one. It is a SCHEMATIC: the place of the craft on the line is roughly in proportion to its distance
// (40 au in 1990, 122 in 2012, about 162 in 2023, about 173 in late 2026), nothing else is to scale, and the card says so.
// Years: NASA's instrument status table as quoted in FACT_SHEET.md (1998 and 2008 are from memory of that table: doubt 2).
export const COL = { on: "#f2b84b", line: "#e9edf2", dim: "rgba(233,237,242,0.5)", earth: "#7fb7ff", off: "rgba(233,237,242,0.32)" };
export const LAMPS = [["ஒளிமானி", 1980], ["கேமரா", 1990], ["அகச்சிவப்பு", 1998], ["பிளாஸ்மா", 2007], ["ரேடியோ", 2008], ["புற ஊதா", 2016], ["காஸ்மிக் கதிர்", 2025], ["துகள்", 2026], ["காந்தம்", 0], ["பிளாஸ்மா அலை", 0]];
export const LXS = LAMPS.map((_, k) => 50 + k * 100);

/** 1000 x 236 units. off = lamps dark at the end of this card (the first `off` of LAMPS); prev = lamps already dark when the card
 *  opens (lamps prev+1..off are drawn lit, with ids, so that the card can put them out); frac = place of the craft on the line
 *  (0..1); lt = text over the line. Ids: p-on{n} the light of lamp n, p-yr{n} its year, p-now the craft, p-lt the text. */
export function board(p, off = 0, { prev = off, frac = 1, lt = "" } = {}) {
  const X0 = 40, X1 = 40 + 900 * frac, T = `font-family="NK Sans Tamil, NK Oswald, sans-serif"`;
  const lamps = LAMPS.map(([name, yr], k) => {
    const n = k + 1, x = LXS[k], lit = n > prev, dark = n <= off;
    return `<g id="${p}-st${n}"><circle cx="${x}" cy="134" r="19" fill="none" stroke="${COL.off}" stroke-width="2.5"/>` +
      `<circle id="${p}-on${n}" cx="${x}" cy="134" r="19" fill="${COL.on}" opacity="${lit ? 1 : 0}" style="filter: drop-shadow(0 0 10px rgba(242,184,75,0.8))"/>` +
      `<text x="${x}" y="${k % 2 ? 204 : 180}" text-anchor="middle" ${T} font-weight="600" font-size="19" fill="${dark && !lit ? COL.dim : COL.line}">${name}</text>` +
      (yr ? `<text id="${p}-yr${n}" x="${x}" y="106" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="500" font-size="18" fill="${COL.dim}" opacity="${dark && !lit ? 1 : 0}">${yr}</text>` : "") + `</g>`;
  }).join("");
  return `<svg id="${p}" viewBox="0 0 1000 236" width="100%" height="100%" style="overflow: visible">
  <line x1="${X0}" y1="40" x2="960" y2="40" stroke="${COL.off}" stroke-width="2" stroke-dasharray="3 7"/>
  <line x1="${X0}" y1="40" x2="${X1.toFixed(1)}" y2="40" stroke="${COL.dim}" stroke-width="2.5"/>
  <circle cx="${X0}" cy="40" r="10" fill="${COL.earth}"/><text x="${X0}" y="72" text-anchor="middle" ${T} font-weight="600" font-size="19" fill="${COL.line}">பூமி</text>
  <g id="${p}-now"><circle cx="${X1.toFixed(1)}" cy="40" r="6.5" fill="${COL.on}"/><path d="M ${(X1 - 9).toFixed(1)} 28 A 13 13 0 0 0 ${(X1 - 9).toFixed(1)} 52" fill="none" stroke="${COL.on}" stroke-width="3" stroke-linecap="round"/></g>
  <text x="${Math.min(X1, 940).toFixed(1)}" y="72" text-anchor="${frac > 0.9 ? "end" : "middle"}" ${T} font-weight="600" font-size="19" fill="${COL.on}">வாயேஜர் 1</text>
  ${lt ? `<text id="${p}-lt" x="${((X0 + X1) / 2).toFixed(1)}" y="20" text-anchor="middle" ${T} font-weight="600" font-size="22" fill="${COL.line}">${lt}</text>` : ""}
  ${lamps}
</svg>`;
}
