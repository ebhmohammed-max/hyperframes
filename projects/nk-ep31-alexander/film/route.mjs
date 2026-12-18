// EP31 route data: the way points of the campaign in order, by year of the reign, with coordinates [longitude, latitude].
// Used by the year cards (distance marched so far), by the maps (film/reg.mjs) and printed as a table:   node film/route.mjs
// The coordinates are those of the modern places usually identified with the ancient ones; where the identification is disputed the
// point is marked "?" in the note. The distance is the sum of the straight (great-circle) legs between way points: a LOWER bound of
// what the army walked (roads wind, and the campaigns of 329–327 BC in Bactria and Sogdiana went back and forth far more than shown).
// Year: 1 = 336–335 BC, 2 = 334, 3 = 333, 4 = 332, 5 = 331, 6 = 330, 7 = 329, 8 = 328, 9 = 327, 10 = 326, 11 = 325, 12 = 324, 13 = 323.
export const ROUTE = [
  // id, lon, lat, year in which he arrives, Tamil name, note
  ["pella", 22.52, 40.76, 1, "பெல்லா", "the capital"],
  ["corinth", 22.88, 37.91, 1, "கொரிந்த்", "336: the League"],
  ["pella1", 22.52, 40.76, 1, "பெல்லா", ""],
  ["amphipolis1", 23.85, 40.82, 1, "ஆம்ஃபிபோலிஸ்", "spring 335"],
  ["haemus", 25.0, 42.75, 1, "ஹீமஸ் மலை", "Shipka pass ?"],
  ["danube", 25.6, 43.68, 1, "டான்யூப்", "crossing ?"],
  ["pelion", 20.85, 40.72, 1, "பீலியன்", "Illyria ?"],
  ["thebes", 23.32, 38.32, 1, "தீப்ஸ்", "autumn 335"],
  ["pella2", 22.52, 40.76, 1, "பெல்லா", ""],
  ["amphipolis", 23.85, 40.82, 2, "ஆம்ஃபிபோலிஸ்", "spring 334"],
  ["sestos", 26.4, 40.28, 2, "ஹெலஸ்பான்ட்", "the crossing"],
  ["troy", 26.24, 39.96, 2, "ட்ராய்", ""],
  ["granicus", 27.28, 40.22, 2, "கிரானிகஸ்", "Biga river, May 334"],
  ["sardis", 28.04, 38.49, 2, "சார்டிஸ்", ""],
  ["ephesus", 27.34, 37.94, 2, "எஃபிசஸ்", ""],
  ["miletus", 27.28, 37.53, 2, "மிலேட்டஸ்", ""],
  ["halicarnassus", 27.42, 37.04, 2, "ஹாலிகார்னாசஸ்", "Bodrum"],
  ["phaselis", 30.55, 36.52, 2, "ஃபசேலிஸ்", ""],
  ["perge", 30.85, 36.96, 2, "பெர்கே", ""],
  ["gordion", 31.99, 39.65, 3, "கோர்டியம்", "winter 334/333"],
  ["ancyra", 32.86, 39.93, 3, "அங்கீரா", "Ankara"],
  ["gates", 34.78, 37.28, 3, "சிலிசிய கணவாய்", ""],
  ["tarsus", 34.89, 36.92, 3, "டார்சஸ்", ""],
  ["issus", 36.17, 36.84, 3, "இஸ்ஸஸ்", "November 333"],
  ["marathus", 35.92, 34.84, 3, "மாராதஸ்", "Amrit"],
  ["sidon", 35.37, 33.56, 3, "சீடான்", ""],
  ["tyre", 35.2, 33.27, 4, "டயர்", "January–July 332"],
  ["gaza", 34.46, 31.5, 4, "காசா", ""],
  ["pelusium", 32.55, 31.04, 4, "பெலூசியம்", ""],
  ["memphis", 31.25, 29.85, 4, "மெம்ஃபிஸ்", ""],
  ["alexandria", 29.92, 31.2, 5, "அலெக்சாண்ட்ரியா", "early 331"],
  ["paraetonium", 27.24, 31.35, 5, "பாரடோனியம்", "Marsa Matruh"],
  ["siwa", 25.52, 29.2, 5, "சிவா", ""],
  ["memphis1", 31.25, 29.85, 5, "மெம்ஃபிஸ்", "by the desert or by the coast: the accounts differ"],
  ["tyre1", 35.2, 33.27, 5, "டயர்", ""],
  ["thapsacus", 38.3, 36.0, 5, "யூப்ரடீஸ் பாலம்", "Thapsacus ?"],
  ["nisibis", 41.22, 37.07, 5, "", "northern Mesopotamia"],
  ["tigris", 42.4, 36.9, 5, "டைக்ரிஸ்", "crossing ?"],
  ["gaugamela", 43.44, 36.56, 5, "கௌகமேலா", "1 October 331"],
  ["arbela", 44.01, 36.19, 5, "அர்பேலா", "Erbil"],
  ["babylon", 44.42, 32.54, 5, "பாபிலோன்", ""],
  ["susa", 48.26, 32.19, 5, "சூசா", "December 331"],
  ["persiangates", 51.6, 30.71, 6, "பாரசீக வாசல்", "?"],
  ["persepolis", 52.89, 29.93, 6, "பெர்சிபோலிஸ்", ""],
  ["ecbatana", 48.52, 34.8, 6, "எக்பதானா", "Hamadan"],
  ["rhagae", 51.44, 35.59, 6, "ராகே", "near Tehran"],
  ["hecatompylos", 54.03, 35.96, 6, "ஹெகடோம்பைலோஸ்", "near where Darius died"],
  ["zadracarta", 54.43, 36.84, 6, "ஜாட்ராகார்ட்டா", "Gorgan ?"],
  ["susia", 59.5, 36.48, 6, "", "Tus"],
  ["herat", 62.2, 34.35, 6, "ஹெராத்", "Artacoana, Alexandria in Aria"],
  ["phrada", 62.11, 32.37, 6, "ஃப்ராடா", "Farah: Philotas"],
  ["kandahar", 65.71, 31.61, 6, "காந்தஹார்", "Alexandria in Arachosia"],
  ["begram", 69.31, 34.99, 7, "காபூல் பகுதி", "Alexandria under the Caucasus, winter 330/329"],
  ["khawak", 69.78, 35.67, 7, "இந்து குஷ்", "Khawak pass ?"],
  ["drapsaca", 68.86, 36.73, 7, "", "Kunduz"],
  ["bactra", 66.9, 36.76, 7, "பாக்ட்ரா", "Balkh"],
  ["oxus", 66.25, 37.35, 7, "ஆக்சஸ்", "crossing at Kilif ?"],
  ["maracanda", 66.96, 39.65, 7, "சமர்கண்ட்", "Samarkand"],
  ["eschate", 69.62, 40.28, 7, "கடைசி அலெக்சாண்ட்ரியா", "Khujand, on the Jaxartes"],
  ["maracanda1", 66.96, 39.65, 7, "சமர்கண்ட்", ""],
  ["bactra1", 66.9, 36.76, 7, "பாக்ட்ரா", "winter 329/328"],
  ["maracanda2", 66.96, 39.65, 8, "சமர்கண்ட்", "328: Cleitus"],
  ["nautaca", 66.83, 39.05, 8, "நௌடாகா", "Shahrisabz ?, winter 328/327"],
  ["rock", 67.2, 38.2, 9, "சொக்டியானா பாறை", "?"],
  ["bactra2", 66.9, 36.76, 9, "பாக்ட்ரா", ""],
  ["begram1", 69.31, 34.99, 9, "காபூல் பகுதி", "back over the Hindu Kush"],
  ["massaga", 72.0, 34.7, 9, "மசாகா", "Swat ?"],
  ["aornos", 72.8, 34.75, 9, "ஆர்னோஸ்", "Pir Sar ?"],
  ["hund", 72.43, 34.02, 10, "சிந்து பாலம்", "Hund"],
  ["taxila", 72.82, 33.75, 10, "தட்சசீலம்", ""],
  ["hydaspes", 73.6, 32.8, 10, "ஜீலம் (ஹைடாஸ்பீஸ்)", "the battle, site not known"],
  ["sangala", 74.9, 31.7, 10, "சங்கலா", "?"],
  ["hyphasis", 75.15, 31.6, 10, "பியாஸ் (ஹைஃபாசிஸ்)", "the turn"],
  ["hydaspes1", 73.6, 32.8, 10, "ஜீலம்", "the fleet, November 326"],
  ["malli", 71.47, 30.2, 11, "மாளவர் கோட்டை", "Multan ?"],
  ["confluence", 70.45, 28.95, 11, "", "the Indus"],
  ["patala", 68.0, 24.9, 11, "பட்டாலா", "the Indus delta"],
  ["lasbela", 66.31, 26.23, 11, "", ""],
  ["pasni", 63.47, 25.26, 11, "மக்ரான் பாலைவனம்", "the Makran coast"],
  ["pura", 60.46, 27.19, 11, "பூரா", "Bampur"],
  ["carmania", 57.5, 28.0, 11, "கார்மேனியா", "December 325"],
  ["pasargadae", 53.18, 30.2, 12, "பசார்கடே", "the tomb of Cyrus"],
  ["persepolis1", 52.89, 29.93, 12, "பெர்சிபோலிஸ்", ""],
  ["susa1", 48.26, 32.19, 12, "சூசா", "the weddings"],
  ["opis", 44.6, 33.2, 12, "ஓபிஸ்", ""],
  ["ecbatana1", 48.52, 34.8, 12, "எக்பதானா", "Hephaestion"],
  ["babylon1", 44.42, 32.54, 13, "பாபிலோன்", "323"],
];
export const WP = Object.fromEntries(ROUTE.map((w, i) => [w[0], { i, ll: [w[1], w[2]], year: w[3], name: w[4] }]));
const D = Math.PI / 180, RE = 6371.0088;
export const km = (a, b) => { const s = Math.sin(((b[1] - a[1]) * D) / 2) ** 2 + Math.cos(a[1] * D) * Math.cos(b[1] * D) * Math.sin(((b[0] - a[0]) * D) / 2) ** 2; return 2 * RE * Math.asin(Math.sqrt(s)); };
/** km along the way points from the first to way point `id` (inclusive) */
export const upTo = (id) => { let s = 0; for (let i = 1; i <= WP[id].i; i++) s += km([ROUTE[i - 1][1], ROUTE[i - 1][2]], [ROUTE[i][1], ROUTE[i][2]]); return s; };
/** the points of the route from way point a to way point b */
export const slice = (a, b) => ROUTE.slice(WP[a].i, WP[b].i + 1).map((w) => [w[1], w[2]]);
/** km marched by the end of year y (0 = none) */
export const byYear = (y) => { const last = ROUTE.filter((w) => w[3] <= y).at(-1); return last && y > 0 ? upTo(last[0]) : 0; };
/** rounded down to the hundred, for the cards: "at least" */
export const floor100 = (x) => Math.floor(x / 100) * 100;

// Rivers, drawn by hand from a few points each (schematic; for orientation only).
export const RIVERS = {
  nile: [[31.8, 31.5], [31.25, 30.05], [31.18, 27.18], [32.72, 26.16], [32.64, 25.69], [32.9, 24.09], [32.9, 22.0]],
  euphrates: [[38.75, 38.8], [37.98, 37.02], [38.3, 36.0], [39.0, 35.95], [40.14, 35.33], [40.92, 34.45], [42.83, 33.64], [43.78, 33.35], [44.42, 32.48], [46.26, 31.05], [47.43, 31.0], [48.55, 29.95]],
  tigris: [[40.23, 37.91], [42.19, 37.33], [43.13, 36.34], [43.68, 34.6], [44.4, 33.33], [45.82, 32.5], [47.15, 31.84], [47.43, 31.0]],
  danube: [[18.9, 45.9], [20.46, 44.82], [22.5, 44.6], [22.88, 43.99], [25.35, 43.62], [25.97, 43.85], [27.26, 44.12], [28.05, 45.43], [29.6, 45.2]],
  indus: [[74.6, 35.5], [72.87, 34.93], [72.7, 34.09], [72.24, 33.9], [71.55, 32.96], [70.9, 31.83], [70.45, 28.95], [68.86, 27.7], [68.37, 25.4], [67.45, 24.0]],
  jhelum: [[74.8, 34.08], [73.47, 34.37], [73.65, 33.15], [73.73, 32.93], [72.35, 32.3], [72.15, 31.15], [71.0, 29.35], [70.45, 28.95]],
  beas: [[76.0, 32.0], [75.3, 31.5], [74.95, 31.15], [73.9, 30.6], [72.6, 29.9], [71.0, 29.35]],
  oxus: [[69.5, 37.2], [68.3, 37.1], [67.28, 37.22], [66.25, 37.35], [63.58, 39.1], [60.6, 41.55], [59.0, 43.7]],
  jaxartes: [[72.0, 40.9], [69.62, 40.28], [69.2, 40.22], [68.0, 41.2], [65.5, 44.85], [61.0, 46.1]],
};

if (process.argv[1] && process.argv[1].endsWith("route.mjs")) {
  const YEARS = [null, "336–335", "334", "333", "332", "331", "330", "329", "328", "327", "326", "325", "324", "323"];
  console.log("year  BC        way points  km in the year  km so far (end of year)  card (start of year)");
  for (let y = 1; y <= 13; y++) {
    const n = ROUTE.filter((w) => w[3] === y).length, a = byYear(y - 1), b = byYear(y);
    console.log(String(y).padStart(4), YEARS[y].padEnd(9), String(n).padStart(10), String(Math.round(b - a)).padStart(15), String(Math.round(b)).padStart(24), String(floor100(a)).padStart(21));
  }
  console.log("total", Math.round(byYear(13)), "km along", ROUTE.length, "way points (straight legs: a lower bound)");
}
