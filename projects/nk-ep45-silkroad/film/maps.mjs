// EP45: the route map, the film's spine. Every map of the film is one drawing made here from the same parts: the land (film/land.json,
// Natural Earth, no political borders), deserts and mountain ranges placed by hand, towns, and the routes between them. A map is a
// "spec": a window, the routes to draw and how, the towns to name. tools/mapgen.mjs renders each spec named in shots/shots.txt
// (look M) to a still picture; the film then shows it like any other picture (the camera only drifts a little).
// Accuracy: towns to about 0.1°; routes are smooth lines through the towns named, NOT surveyed tracks; ranges and deserts are signs.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const LAND = JSON.parse(readFileSync(join(HERE, "land.json"), "utf8"));
export const MP = { sea: "#0b1520", sea2: "#101d2b", land: "#39332a", land2: "#2e2a23", coast: "#7d6f55", sand: "#b89c63", peak: "#b9ab8c", gold: "#f0a93b", teal: "#5ec4c9", red: "#e0614a", ink: "#f3ead2", dim: "rgba(243,234,210,0.6)" };

// towns: key → [lon, lat, Tamil name]
export const T = {
  changan: [108.9, 34.3, "சாங்ஆன்"], lanzhou: [103.8, 36.06, ""], wuwei: [102.6, 37.9, "வூவேய்"], zhangye: [100.45, 38.93, ""], dunhuang: [94.66, 40.14, "துன்ஹுவாங்"],
  hami: [93.5, 42.8, ""], turfan: [89.2, 42.95, "துர்ஃபான்"], kucha: [82.96, 41.72, "குச்சா"], aksu: [80.26, 41.17, ""], kashgar: [75.99, 39.47, "காஷ்கர்"],
  miran: [88.8, 39.2, ""], niya: [82.7, 37.1, ""], khotan: [79.92, 37.11, "கோட்டான்"], yarkand: [77.24, 38.41, ""],
  fergana: [71.8, 40.4, "ஃபெர்கானா"], samarkand: [66.96, 39.65, "சமர்கண்ட்"], bukhara: [64.42, 39.77, "புகாரா"], merv: [61.83, 37.66, "மெர்வ்"], balkh: [66.9, 36.76, "பாக்ட்ரியா"],
  nishapur: [58.8, 36.2, ""], rayy: [51.4, 35.6, ""], hamadan: [48.5, 34.8, ""], ctesiphon: [44.58, 33.09, ""], palmyra: [38.27, 34.55, "பால்மைரா"], antioch: [36.16, 36.2, "அந்தியோக்கியா"],
  rome: [12.5, 41.9, "ரோம்"], berlin: [13.4, 52.5, "பெர்லின்"], gulf: [47.8, 30.3, ""], taxila: [72.8, 33.75, ""], barygaza: [72.99, 21.7, "பரூச்"],
  muziris: [76.2, 10.2, "முசிறி"], coimbatore: [76.96, 11.0, "கோயம்புத்தூர்"], karur: [78.08, 10.96, "கரூர்"], pudukkottai: [78.82, 10.38, "புதுக்கோட்டை"], madurai: [78.12, 9.92, "மதுரை"],
  // part 2 (the Sogdians)
  panjikent: [67.61, 39.49, "பஞ்சிகெந்த்"], kesh: [66.83, 39.05, "கெஷ்"], luoyang: [112.45, 34.62, "லுவோயாங்"], jiuquan: [98.5, 39.73, "ஜியுச்சுவான்"],
  mugh: [68.25, 39.42, "முக் மலை"], yaghnob: [68.9, 39.18, "யக்னோப்"], fanyang: [116.4, 39.9, ""], tower: [93.75, 40.35, ""],
  // part 3 (Buddhism)
  bodhgaya: [84.99, 24.7, "போதகயா"], kandahar: [65.7, 31.6, "காந்தஹார்"], mathura: [77.67, 27.49, "மதுரா"], gandhara: [71.6, 34.0, "காந்தாரம்"],
  bamiyan: [67.83, 34.82, "பாமியான்"], nalanda: [85.44, 25.14, "நாளந்தா"], kanchi: [79.7, 12.83, "காஞ்சிபுரம்"], nara: [135.8, 34.68, "நாரா"],
  goguryeo: [125.75, 39.0, "கொகுர்யோ"], baekje: [126.9, 36.3, "பேக்ஜே"],
  // part 4 (many beliefs)
  karabalgasun: [102.66, 47.43, "உய்குர் தலைநகர்"], quanzhou: [118.6, 24.9, "ஃபூஜியன்"], dandan: [81.07, 37.77, "தந்தான்-உய்லிக்"], talas: [71.4, 42.9, "தலாஸ்"],
  guangzhou: [113.26, 23.13, "குவாங்ஜோவ்"], kufa: [44.4, 32.03, ""],
  // part 5
  fangmatan: [105.9, 34.4, "ஃபாங்மாதான்"], xuanquan: [95.33, 40.27, "ஷுவான்ச்சுவான்"], loulan: [89.9, 40.5, "லௌலான்"], baghdad: [44.4, 33.3, "பாக்தாத்"],
  cairo: [31.24, 30.04, "எகிப்து"], xativa: [-0.52, 38.99, "ஷாத்திவா"], kashmir: [74.8, 34.1, "காஷ்மீர்"], sambor: [106.0, 12.77, "கம்போடியா"], gwalior: [78.17, 26.22, "குவாலியர்"],
  khwarazm: [60.6, 41.4, "குவாரிஸம்"], pisa: [10.4, 43.72, "பிசா"], bejaia: [5.08, 36.75, "பெஜாயா"], florence: [11.25, 43.77, "ஃப்ளோரன்ஸ்"], damascus: [36.3, 33.5, "டமாஸ்கஸ்"],
  gujarat: [72.6, 21.6, "குஜராத்"], malabar: [75.8, 11.25, "மலபார்"],
  // part 6 (crops and tools)
  magadha: [85.1, 25.6, "மகதம்"], kathmandu: [85.3, 27.7, "நேபாளம்"], cinabhukti: [74.9, 31.4, "சீனபுக்தி"], shanghai: [121.3, 31.1, "ஷாங்காய்"],
  changsha: [112.97, 28.2, "சாங்ஷா"], nanjing: [118.8, 32.06, "நான்ஜிங்"], hungary: [19.5, 47.0, "ஹங்கேரி"], pingcheng: [113.3, 40.08, ""], constantinople: [28.98, 41.01, ""],
  // part 7 (an empire and a disease)
  otrar: [68.3, 42.85, "ஒத்ரார்"], herat: [62.2, 34.35, "ஹெராத்"], karakorum: [102.8, 47.2, "காரகோரம்"], beshbaliq: [89.2, 44.1, "பெஷ்பாலிக்"], tana: [39.4, 47.2, "தானா"],
  beijing: [116.4, 39.9, "பெய்ஜிங்"], karajigach: [74.9, 42.8, "காரா-ஜிகாச்"], caffa: [35.38, 45.03, "கஃபா"], messina: [15.55, 38.19, "மெஸ்ஸினா"], marseille: [5.37, 43.3, "மார்செய்"],
  paris: [2.35, 48.86, "பாரிஸ்"], naples: [14.25, 40.85, "நேபிள்ஸ்"], genoa: [8.93, 44.41, "ஜெனோவா"], bordeaux: [-0.58, 44.84, "போர்தோ"], maragha: [46.2, 37.4, ""],
  // part 8 (the sea)
  coptos: [32.8, 26.0, ""], quseir: [34.28, 26.1, "குசேர் அல்-கதீம்"], khorrori: [54.43, 17.04, "கோர் ரோரி"], khuanlukpat: [99.1, 7.9, "குவான் லுக் பாட்"],
  arikamedu: [79.86, 11.9, "அரிக்கமேடு"], pattanam: [76.21, 10.16, "பட்டணம்"], takuapa: [98.35, 8.87, "தக்குவாபா"], barus: [98.4, 2.0, "பாரூஸ்"], nagai: [79.85, 10.77, ""],
  belitung: [107.9, -2.9, "பெலிதுங்"], thanjavur: [79.14, 10.79, "தஞ்சாவூர்"], kedah: [100.4, 5.7, "கடாரம்"], srivijaya: [104.75, -2.99, "ஸ்ரீவிஜயம்"], malacca: [101.3, 2.5, "மலாக்கா"],
  kaifeng: [114.3, 34.8, "சொங் அரசவை"], galle: [80.22, 6.03, "காலி"], calicut: [75.78, 11.25, "கோழிக்கோடு"],
  alexandria: [29.9, 31.2, ""], berenike: [35.47, 23.91, ""], ocelis: [43.4, 12.7, ""], ganges: [88.3, 22.2, ""], rinan: [107.6, 16.6, ""], kanyakumari: [77.54, 8.08, ""],
};
// routes: lists of town keys or [lon, lat] way points
export const R = {
  hexi: ["changan", "lanzhou", "wuwei", "zhangye", "dunhuang"],
  north: ["dunhuang", "hami", "turfan", "kucha", "aksu", "kashgar"],
  south: ["dunhuang", "miran", [85.5, 38.1], "niya", "khotan", "yarkand", "kashgar"],
  west: ["kashgar", [73.6, 39.9], "fergana", [69.3, 40.3], "samarkand", "bukhara", "merv", "nishapur", "rayy", "hamadan", "ctesiphon", [41.5, 34.3], "palmyra", "antioch"],
  bactria: ["yarkand", [74.6, 37.6], [71.0, 37.0], "balkh", "merv"],
  india: ["balkh", [69.2, 34.6], "taxila", [72.6, 29.5], [72.2, 25.5], "barygaza"],
  myth: ["changan", "rome"],
  zq1: ["changan", "lanzhou", [102.2, 38.6]],
  zq2: [[101.5, 41.5], [94, 43.6], [85, 44.2], [78.5, 42.6], "fergana", [69.3, 40.3], "samarkand", [66.8, 38.2], "balkh"],
  zq3: ["balkh", [71.0, 37.0], [74.6, 37.6], "khotan", "niya", [85.5, 38.1], "miran", [93.5, 38.2], [98.5, 37.2], "lanzhou", "changan"],
  li: ["dunhuang", "hami", "turfan", "kucha", "aksu", [76.5, 40.6], [73.6, 40.2], "fergana"],
  gan: ["kashgar", [73.6, 39.9], "fergana", [69.3, 40.3], "samarkand", "bukhara", "merv", "nishapur", "rayy", "hamadan", "ctesiphon", "gulf"],
  ganNo: ["gulf", [50.5, 27.5], [56.5, 26.2], [60, 22.5], [54, 14.5], [45, 12.2], [42.6, 14.5], [37.5, 22.5], [33.5, 28.2]],
  redsea: ["alexandria", [32.3, 29.9], [34.6, 26.6], "berenike", [38.6, 19.5], [41.6, 15.2], "ocelis"],
  monsoon: ["ocelis", [48, 12.6], [58, 12.6], [68, 11.6], "muziris"],
  cape: ["muziris", [76.4, 8.6], [77.6, 7.6], [79.6, 8.6], [80.6, 11.5], [81.5, 15], [85.5, 19.5], "ganges"],
  east166: ["muziris", [76.4, 8.6], [77.6, 7.4], [81, 5.4], [90, 6], [96.2, 6.2], [99.6, 3.6], [103.2, 1.2], [105.3, 4.5], [109.8, 11.5], "rinan"],
  // part 2
  letter: ["tower", "hami", "turfan", "kucha", "aksu", "kashgar", [73.6, 39.9], "fergana", [69.3, 40.3], "samarkand"], // the way the mailbag should have gone
  chain: ["dunhuang", "jiuquan", "zhangye", "wuwei", "lanzhou", "changan", [110.6, 34.5], "luoyang"],
  s2c: ["samarkand", [69.3, 40.3], "fergana", [73.6, 39.9], "kashgar", "aksu", "kucha", "turfan", "hami", "dunhuang", "zhangye", "wuwei", "lanzhou", "changan"],
  arab: ["merv", [63.2, 38.9], "bukhara", [65.8, 39.9], "samarkand"],
  anlu: ["fanyang", [115.2, 37.6], [113.6, 35.4], "luoyang", [110.6, 34.5], "changan"],
  script: ["samarkand", [72.5, 42.6], [80, 44.2], "turfan", [96, 46.2], [104, 47.3], [113, 45.6], [122.5, 43.2]],
  dharma: [[85, 24.7], [80.5, 27.2], [76.6, 30.2], "taxila", [69.2, 34.6], "balkh", [71.0, 37.0], [74.6, 37.6], "yarkand", "khotan", "niya", [85.5, 38.1], "miran", "dunhuang", "zhangye", "wuwei", "lanzhou", "changan", [114, 35.6], [120.5, 37.2], [127, 37.5], [130.6, 35.2], [135.8, 34.7]],
  gandh: ["bodhgaya", [81.5, 26.3], "mathura", [75.2, 31.2], "taxila", "gandhara", [69.2, 34.6], "bamiyan", "balkh"],
  fxland: ["changan", "lanzhou", "wuwei", "zhangye", "dunhuang", "miran", [85.5, 38.1], "niya", "khotan", "yarkand", [74.6, 37.6], [72.6, 35.4], "taxila", [75.2, 31.2], "mathura", [81.5, 26.3], "bodhgaya", [87.9, 22.3]],
  fxsea: [[87.9, 22.3], [88.2, 20.8], [86, 15], [82.4, 8.2], [82.4, 5.6], [90, 5.9], [95.4, 6.3], [98.6, 4.6], [100.8, 2.7], [103.7, 1.15], [105.6, 2.6], [108.2, 6], [110.6, 11], [112.4, 16], [116, 21.3], [119.6, 24.4], [122.4, 29], [122.9, 33.2], [121.2, 36]],
  xuan: ["changan", "lanzhou", "wuwei", "zhangye", "dunhuang", "hami", "turfan", "kucha", "aksu", [77.5, 42.5], [71.4, 42.9], [69.3, 41.3], "samarkand", "balkh", "bamiyan", [69.2, 34.6], "gandhara", "taxila", [75.2, 31.2], "mathura", [81.5, 26.3], "nalanda"],
  xsouth: ["nalanda", [85.8, 20.4], [81.2, 16.6], "kanchi"],
  korea: ["changan", [114, 35.6], [117, 39.4], [122, 41.2], "goguryeo"],
  japan: ["baekje", [128.6, 34.9], [130.9, 33.9], [133.4, 34.25], "nara"],
  gangesIn: ["changan", [104, 31], [100, 26.5], [94.5, 26.2], [90, 25], "ganges"],
  // part 4
  peroz: ["ctesiphon", "hamadan", "rayy", "nishapur", "merv", "balkh", [71.0, 37.0], [74.6, 37.6], "yarkand", "khotan", "niya", [85.5, 38.1], "miran", "dunhuang", "zhangye", "wuwei", "lanzhou", "changan"],
  maniW: ["ctesiphon", [41.5, 34.3], "palmyra", [35.5, 32.5], [31.2, 30.0], [22, 32.2], [10.3, 36.85]],
  maniE: ["ctesiphon", "hamadan", "rayy", "nishapur", "merv", "bukhara", "samarkand", [69.3, 40.3], "fergana", [73.6, 39.9], "kashgar", "aksu", "kucha", "turfan", "hami", "dunhuang", "zhangye", "wuwei", "lanzhou", "changan"],
  bogu: ["luoyang", [110.5, 38.5], [106.5, 43.2], "karabalgasun"],
  uymove: ["karabalgasun", [98.5, 46.0], [93.5, 44.6], "turfan"],
  book: ["merv", "bukhara", "samarkand", [69.3, 40.3], "fergana", [73.6, 39.9], "kashgar", "aksu", "kucha", "turfan"],
  talasT: ["changan", "lanzhou", "wuwei", "zhangye", "dunhuang", "hami", "turfan", "kucha", "aksu", [77.5, 42.5], "talas"],
  talasA: ["merv", "bukhara", "samarkand", [69.3, 41.3], "talas"],
  duland: ["talas", [69.3, 41.3], "samarkand", "bukhara", "merv", "nishapur", "rayy", "hamadan", "kufa"],
  dusea: ["kufa", "gulf", [50.5, 27.5], [56.5, 26.2], [60, 23.5], [66, 20], [72, 14], [76.4, 8.2], [80, 5.4], [90, 5.9], [95.4, 6.3], [98.6, 4.6], [100.8, 2.7], [103.7, 1.15], [105.6, 2.6], [108.2, 6], [110.6, 11], [112.6, 17.5], "guangzhou"],
  kara: ["kashgar", "yarkand", "khotan"],
  // part 5: paper westward (four legs), numbers west and east, the word "kagitham" to the Tamil country
  paper1: ["changan", "lanzhou", "wuwei", "zhangye", "dunhuang", "hami", "turfan", "kucha", "aksu", "kashgar", [73.6, 39.9], "fergana", [69.3, 40.3], "samarkand"],
  paper2: ["samarkand", "bukhara", "merv", "nishapur", "rayy", "hamadan", "baghdad"],
  paper3: ["baghdad", [41.5, 34.3], "damascus", [34.6, 31.4], "cairo"],
  paper4: ["cairo", [25.5, 31.4], [20.2, 31.6], [15.5, 31.3], [10.6, 33.9], [9.6, 36.2], [3.2, 36.4], [-1.6, 35.1], "xativa"],
  wordR: ["samarkand", "balkh", [69.2, 34.6], "taxila", [72.6, 29.5], [72.2, 25.5], "barygaza", [74.6, 17.2], [76.6, 12.6], "madurai"],
  num1: [[76.5, 25], [69, 27.6], [60.5, 30.4], [52, 32.4], "baghdad"],
  num2: ["baghdad", [41.5, 34.3], "damascus", [34.6, 31.4], "cairo", [25.5, 31.4], [20.2, 31.6], [15.5, 31.3], [10.6, 33.9], [9.6, 36.2], "bejaia", [7.6, 39.6], [9.4, 42.4], "pisa"],
  numE: [[76.5, 25], [80.5, 27.2], [76.6, 30.2], "taxila", [69.2, 34.6], "balkh", [71.0, 37.0], [74.6, 37.6], "yarkand", "khotan", "niya", [85.5, 38.1], "miran", "dunhuang", "zhangye", "wuwei", "lanzhou", "changan"],
  // part 6
  peachW: ["antioch", [33, 38.5], [28.5, 38.6], [23.7, 38.0], [19.5, 40.3], [16.5, 41.0], "rome"],
  seedE: ["fergana", [73.6, 40.2], [76.5, 40.6], "aksu", "kucha", "turfan", "hami", "dunhuang", "zhangye", "wuwei", "lanzhou", "changan"],
  nepalR: ["kathmandu", [87.5, 29.2], [91.1, 29.65], [95, 31.5], [100, 33.5], [104, 34.6], "changan"],
  hostage: ["wuwei", "zhangye", "dunhuang", "miran", "niya", "khotan", "yarkand", [74.6, 37.6], [73.5, 35.8], "taxila", "cinabhukti"],
  sugarD: ["changan", [104, 34.6], [100, 33.5], [95, 31.5], [91.1, 29.65], [87.5, 29.2], "kathmandu", "magadha"],
  sugarR: ["magadha", "kathmandu", [87.5, 29.2], [91.1, 29.65], [95, 31.5], [100, 33.5], [104, 34.6], "changan"],
  cottonE: ["turfan", "hami", "dunhuang", "zhangye", "wuwei", "lanzhou", "changan"],
  cottonS: [[80.3, 13.1], [82.5, 9], [90, 6], [96.2, 6.2], [99.6, 3.6], [103.2, 1.2], [105.3, 4.5], [109.8, 11.5], [110.6, 18.2], [113.5, 21.8], [118, 24], [121.6, 28], "shanghai"],
  princess: ["dunhuang", "miran", "niya", "khotan"],
  eggW: ["antioch", [33, 38.5], [30.5, 40.2], "constantinople"],
  steppeW: [[120.8, 41.8], [113, 44], [103, 47], [92, 48.5], [80, 47.5], [68, 47.5], [56, 48], [46, 47.5], [38, 47], [30, 46.5], [24, 46.5], "hungary"],
  glassR: ["balkh", [69.5, 37.2], [73.6, 39.0], "kashgar", "aksu", "kucha", "turfan", "hami", "dunhuang", "zhangye", "wuwei", [106, 38.5], [110, 39.5], "pingcheng"],
  karezR: ["rayy", "nishapur", "merv", "bukhara", "samarkand", "fergana", [73.6, 39.9], "kashgar", "aksu", "kucha", "turfan"],
  // part 7
  conquest: ["otrar", "bukhara", "samarkand", "balkh", "merv", "nishapur", "herat"],
  weavers1: ["herat", "merv", "bukhara", "samarkand", [69.3, 41.3], [71.4, 42.9], [77.5, 43.2], [83, 44.3], "beshbaliq"],
  weavers2: ["samarkand", [69.3, 41.3], [71.4, 42.9], [77.5, 43.2], [83, 44.3], "beshbaliq", "hami", "dunhuang", "zhangye", "wuwei", [106, 38.5], [110, 40], [114.9, 40.8]],
  steppeE: ["hungary", [24, 46.5], [30, 46.5], [38, 47], [46, 47.5], [56, 48], [68, 47.5], [80, 47.5], [92, 48.5], "karakorum"],
  pego: ["tana", [48.0, 46.35], [51.9, 47.1], [59.15, 42.3], "otrar", [80.6, 44.0], "hami", "zhangye", "wuwei", [106, 38.5], [110, 39.8], "beijing"],
  sauma1: ["beijing", [110, 39.8], [106, 38.5], "wuwei", "zhangye", "dunhuang", "miran", "niya", "khotan", "kashgar", [73.6, 39.9], "samarkand", "merv", "nishapur", "rayy", "maragha"],
  sauma2: ["maragha", [39.7, 41.0], [34, 42.3], "constantinople", [26.2, 40.0], [24.5, 37.5], [21.5, 36.3], [17, 37.6], [15.6, 38.1], "naples", "rome", "genoa", [5.5, 46.5], "paris", "bordeaux"],
  plagueL: ["karajigach", [71.4, 42.9], "otrar", [59.15, 42.3], [51.9, 47.1], [48.0, 46.35], "tana"],
  // part 8: up the Red Sea to a port, by camel to the Nile at Coptos, down the river to Alexandria (Muziris papyrus); the Bay of Bengal crossing
  redin: ["ocelis", [41.6, 15.2], [38.6, 19.5], "berenike"], desert: ["berenike", [34.2, 25.0], "coptos"],
  nile: ["coptos", [32.2, 26.3], [31.2, 27.2], [30.8, 28.6], [31.2, 30.0], [30.6, 30.9], "alexandria"], bay: ["nagai", [84, 9.5], [90, 8.5], [95, 8.6], "takuapa"],
  // part 8, N76–N80: the Chola fleet of 1025, the embassy to the Song court, Marco Polo's way home, Zheng He's fleets (all drawn by hand, coast to coast)
  raid: ["nagai", [84, 8.6], [90, 7.2], [95.2, 6.3], [98.2, 6.0], "kedah", [100.6, 3.6], [102.4, 1.9], [104.2, 0.6], [105.6, -1.2], "srivijaya"],
  songway: ["nagai", [82.5, 6.5], [90, 5.9], [95.4, 6.3], [98.6, 4.6], [100.8, 2.7], [103.7, 1.15], [105.6, 2.6], [108.2, 6], [110.6, 11], [112.6, 17.5], "guangzhou", [113.6, 28], "kaifeng"],
  polo: ["quanzhou", [117.5, 21.5], [112.6, 17.5], [110.6, 11], [108.2, 6], [105.6, 2.6], [103.7, 1.15], [100.8, 2.7], [98.6, 4.6], [95.4, 6.3], [88, 6.0], [82.2, 6.2], [80.4, 5.6], [79.2, 6.8], [78.5, 8.2], [78.2, 8.7]],
  zheng: [[120.8, 31.5], [122.6, 28.5], [119.8, 24.2], [114.5, 21], [112.6, 17.5], [110.6, 11], [108.2, 6], [105.6, 2.6], [103.7, 1.15], [100.8, 2.7], [98.6, 4.6], [95.4, 6.3], [88, 5.9], [81.6, 5.5], [79, 6.2], [76.2, 9.5], "calicut"],
  zhengG: ["calicut", [70, 16.5], [63, 22.3], [58.8, 24.6], [56.6, 26.3]], zhengA: ["calicut", [70, 7], [60, 3.5], [50, 0.5], [44, -1.5], [40.6, -3.0]],
  plagueS: ["tana", [37.2, 46.0], [36.6, 45.2], "caffa", [33, 43.6], [29.4, 41.4], "constantinople", [26.2, 40.0], [24.5, 37.5], [21.5, 36.3], [17, 37.2], "messina"],
};
// deserts [lon, lat, rx°, ry°, turn°], ranges (lists of [lon, lat]), lakes [lon, lat, rx°, ry°]
const DESERTS = [[83.2, 39.0, 6.6, 1.75, -4], [104.5, 42.6, 7.5, 2.1, 8], [62.5, 39.6, 3.6, 1.6, 20], [57, 33.3, 3.2, 1.6, -30], [46.5, 22, 5.5, 3.6, -30], [71, 27, 2.2, 1.7, 30], [40.5, 32.4, 2.8, 1.6, 10]];
const RANGES = [
  [[73.5, 41.3], [77, 41.9], [81, 42.5], [85, 43.3], [89.5, 43.6], [93.8, 43.3]], // Tian Shan
  [[76.5, 36.6], [79.5, 35.9], [83, 36.0], [87, 36.6], [91, 36.8], [94.5, 36.3]], // Kunlun
  [[72.0, 39.0], [73.2, 38.2], [74.3, 37.3], [73.0, 37.0], [71.8, 38.0]], // Pamir
  [[66.5, 35.0], [68.6, 35.5], [70.5, 36.0], [72.3, 36.3]], // Hindu Kush
  [[74.5, 35.2], [77.5, 33.6], [80.5, 31.2], [84, 29.2], [88, 28.2], [92, 28.2], [95.5, 28.8]], // Karakoram and Himalaya
  [[95.5, 39.4], [98, 38.9], [100.5, 38.1], [102.3, 37.2]], // Qilian
  [[45.5, 35.6], [47.5, 33.6], [50, 31.6], [52.5, 29.6]], // Zagros
  [[51, 36.3], [54, 36.6], [57, 37.3]], // Elburz and Kopet Dag
  [[40.5, 43.4], [43.5, 42.8], [46.5, 41.8]], // Caucasus
  [[74.2, 16.5], [75.2, 13.5], [76.5, 11.3], [77.0, 9.2]], // Western Ghats
];
// rivers (hand-placed lines, drawn only where a spec asks for them): Amu Darya, Syr Darya, Zarafshan, Ganges
const RIVERS = {
  amu: [[73.4, 37.2], [71.5, 37.9], [70.2, 37.6], [69.3, 37.1], [68.0, 37.2], [66.5, 37.4], [65.2, 38.0], [63.6, 39.1], [62.0, 40.3], [61.0, 41.4], [60.2, 42.5], [59.6, 43.6]],
  syr: [[75.5, 41.4], [73.2, 41.0], [71.6, 40.75], [70.4, 40.45], [69.5, 40.3], [68.9, 41.0], [68.2, 42.3], [67.0, 43.7], [65.5, 44.8], [63.0, 45.6], [61.4, 46.0]],
  zar: [[70.6, 39.42], [69.2, 39.42], [68.25, 39.45], [67.6, 39.52], [66.9, 39.74], [65.8, 40.0], [64.7, 39.85], [63.9, 39.5]],
  ganga: [[78.2, 30.1], [78.1, 28.9], [80.3, 26.5], [81.9, 25.4], [83.0, 25.3], [85.1, 25.6], [87.2, 25.2], [88.0, 24.4], [88.4, 22.6]],
};
const LAKES = [[60.0, 45.0, 1.5, 1.9], [77.3, 42.45, 1.1, 0.3], [75.0, 46.3, 2.6, 0.5], [100.2, 36.9, 0.6, 0.35]];

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

/** projection for a window [lon0, lon1, centre latitude]; the centre latitude lands on y = 470 (the middle of what stays clear) */
export function proj([lon0, lon1, latc], cy = 470) {
  const k = 1920 / (((lon1 - lon0) * Math.PI) / 180), px = 1920 / (lon1 - lon0);
  const P = (lon, lat) => [(lon - lon0) * px, cy - (merc(lat) - merc(latc)) * k];
  P.px = px; return P;
}
const pt = (P, w) => (typeof w === "string" ? P(T[w][0], T[w][1]) : P(w[0], w[1]));
/** smooth path through points (Catmull-Rom → cubic Bézier) */
function spline(pts) {
  if (pts.length === 2) return `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], t = 0.18;
    d += `C${(p1[0] + (p2[0] - p0[0]) * t).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * t).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * t).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** spec → SVG (1920×1080).
 *  win [lon0, lon1, latc] · routes [[name, style, {arrow?}]] style: hi | lo | sea | sealo | myth | red | dash
 *  towns [[key, side, opt?]] side: r l t b (where the name stands), opt {big, dim, name}
 *  words [[text, lon, lat, size, colour?, spacing?]] names of lands, deserts, peoples, set wide and faint
 *  marks [[kind, lon, lat, …]]: ["x", lon, lat] a place where a journey was stopped · ["coin", lon, lat] a hoard
 *  dim: true → the whole map darker (when plates stand over it) */
/** towns asked for that lie outside the window of their map: filled by mapSvg, printed by tools/mapgen.mjs.
 *  (Whether every name stands inside the part of the frame that is always seen is measured in the browser by tools/mapgen.mjs: SAFE.) */
export const WARN = [];
export const SAFE = [76, 150, 1844, 770]; // inside the letterbox bars, above the caption band, with room for the camera's drift
export function mapSvg(spec) {
  const P = proj(spec.win, spec.cy || 470), px = P.px, rnd = rng(7 + Math.round(spec.win[0] * 13 + spec.win[1] * 7));
  let land = "";
  for (const ring of LAND) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const q = [];
    for (let i = 0; i < ring.length; i += 2) { const [x, y] = P(ring[i], Math.max(-60, Math.min(75, ring[i + 1]))); q.push(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < -200 || x0 > 2120 || y1 < -200 || y0 > 1280) continue;
    if (x1 - x0 < 2.5 && y1 - y0 < 2.5) continue;
    let d = `M${q[0].toFixed(1)} ${q[1].toFixed(1)}`, lx = q[0], ly = q[1];
    for (let i = 2; i < q.length; i += 2) { if (Math.abs(q[i] - lx) + Math.abs(q[i + 1] - ly) < 0.9 && i < q.length - 2) continue; d += `L${q[i].toFixed(1)} ${q[i + 1].toFixed(1)}`; lx = q[i]; ly = q[i + 1]; }
    land += d + "Z";
  }
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<defs>
  <radialGradient id="g-sea" cx="50%" cy="44%" r="75%"><stop offset="0" stop-color="${MP.sea2}"/><stop offset="1" stop-color="${MP.sea}"/></radialGradient>
  <radialGradient id="g-land" cx="50%" cy="44%" r="70%"><stop offset="0" stop-color="${MP.land}"/><stop offset="1" stop-color="${MP.land2}"/></radialGradient>
  <radialGradient id="g-vig" cx="50%" cy="44%" r="72%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
  <filter id="f-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="f-coast" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>
  <clipPath id="c-land"><path d="${land}"/></clipPath>
</defs>
<rect width="1920" height="1080" fill="url(#g-sea)"/>
<path d="${land}" fill="none" stroke="#35506a" stroke-width="16" opacity="0.5" filter="url(#f-coast)"/>
<path d="${land}" fill="url(#g-land)" stroke="${MP.coast}" stroke-width="1.4" stroke-linejoin="round"/>
<g clip-path="url(#c-land)">`;
  // lakes
  for (const [lo, la, rx, ry] of LAKES) { const [x, y] = P(lo, la); s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rx * px).toFixed(1)}" ry="${(ry * px * 1.25).toFixed(1)}" fill="${MP.sea2}" stroke="${MP.coast}" stroke-width="1"/>`; }
  // deserts: scattered grains inside an ellipse
  for (const [lo, la, rx, ry, turn] of DESERTS) {
    const [cx, cy] = P(lo, la), a = rx * px, b = ry * px * 1.25, n = Math.min(2600, Math.round((a * b) / 26)), tr = (turn * Math.PI) / 180;
    let g = "";
    for (let i = 0; i < n; i++) {
      const ang = rnd() * Math.PI * 2, rad = Math.sqrt(rnd()) * (0.75 + 0.25 * rnd()), ex = Math.cos(ang) * rad * a, ey = Math.sin(ang) * rad * b;
      const x = cx + ex * Math.cos(tr) - ey * Math.sin(tr), y = cy + ex * Math.sin(tr) + ey * Math.cos(tr);
      if (x < -10 || x > 1930 || y < -10 || y > 1090) continue;
      g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8 + rnd() * 1.1).toFixed(1)}"/>`;
    }
    s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(a * 0.96).toFixed(1)}" ry="${(b * 0.96).toFixed(1)}" transform="rotate(${turn} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${MP.sand}" opacity="0.13" filter="url(#f-coast)"/><g fill="${MP.sand}" opacity="0.5">${g}</g>`;
  }
  // ranges: rows of small peaks along a line
  const pk = Math.max(9, Math.min(26, px * 0.36));
  for (const line of RANGES) {
    const pts = line.map(([lo, la]) => P(lo, la)); let g = "";
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / (pk * 1.25)));
      for (let j = 0; j < n; j++) for (let row = 0; row < 2; row++) {
        const f = (j + (row ? 0.5 : 0) + rnd() * 0.3) / n, x = x0 + (x1 - x0) * f + (rnd() - 0.5) * pk * 0.5, y = y0 + (y1 - y0) * f + (row ? pk * 0.75 : 0) + (rnd() - 0.5) * pk * 0.4, h = pk * (0.75 + rnd() * 0.55), w = h * 0.95;
        if (x < -30 || x > 1950 || y < -30 || y > 1110) continue;
        g += `<path d="M${(x - w).toFixed(1)} ${(y + h * 0.45).toFixed(1)}L${x.toFixed(1)} ${(y - h * 0.55).toFixed(1)}L${(x + w).toFixed(1)} ${(y + h * 0.45).toFixed(1)}" fill="${MP.land2}" stroke="${MP.peak}" stroke-width="${Math.max(1.2, pk * 0.09).toFixed(1)}" stroke-linejoin="round"/><path d="M${x.toFixed(1)} ${(y - h * 0.55).toFixed(1)}L${(x + w * 0.28).toFixed(1)} ${(y + h * 0.05).toFixed(1)}L${(x - w * 0.1).toFixed(1)} ${(y + h * 0.3).toFixed(1)}" fill="none" stroke="${MP.peak}" stroke-width="${Math.max(1, pk * 0.06).toFixed(1)}" opacity="0.55"/>`;
      }
    }
    s += `<g opacity="0.8">${g}</g>`;
  }
  for (const k of spec.rivers || []) { const d = spline(RIVERS[k].map(([lo, la]) => P(lo, la))); s += `<path d="${d}" fill="none" stroke="#3f7f9c" stroke-width="${Math.max(3, Math.min(7, px * 0.05)).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`; }
  s += `</g>`;
  if (spec.dim) s += `<rect width="1920" height="1080" fill="#05080c" opacity="0.35"/>`;
  // words of lands and peoples
  for (const [text, lo, la, size, col, sp] of spec.words || []) { const [x, y] = P(lo, la); s += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="NK Sans Tamil" font-weight="500" font-size="${size}" letter-spacing="${sp ?? 0.16}em" fill="${col || MP.dim}" opacity="0.92" paint-order="stroke" stroke="#0a0d12" stroke-width="5" stroke-opacity="0.55">${esc(text)}</text>`; }
  // routes
  const ST = { hi: [MP.gold, 6, "", 1, 1], lo: [MP.gold, 3.2, "", 0.5, 0], dash: [MP.gold, 4.5, "14 12", 0.95, 0], sea: [MP.teal, 6, "", 1, 1], sealo: [MP.teal, 3.6, "4 10", 0.75, 0], myth: [MP.red, 7, "", 1, 1], red: [MP.red, 5, "12 12", 0.95, 0], white: [MP.ink, 5, "", 1, 1] };
  let rs = "", glow = "";
  for (const [name, style, o = {}] of spec.routes || []) {
    const [col, w, dash, op, gl] = ST[style], pts = R[name].map((q) => pt(P, q)), d = spline(pts);
    if (gl) glow += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w * 3}" stroke-linecap="round" opacity="0.4"/>`;
    rs += `<path d="${d}" fill="none" stroke="#0a0d12" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round" opacity="${0.5 * op}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="${dash ? "butt" : "round"}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""} opacity="${op}"/>`;
    if (o.arrow) { const a = pts.at(-2), b = pts.at(-1), an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 26; rs += `<path d="M${(b[0] - L * Math.cos(an - 0.42)).toFixed(1)} ${(b[1] - L * Math.sin(an - 0.42)).toFixed(1)}L${(b[0] + 6 * Math.cos(an)).toFixed(1)} ${(b[1] + 6 * Math.sin(an)).toFixed(1)}L${(b[0] - L * Math.cos(an + 0.42)).toFixed(1)} ${(b[1] - L * Math.sin(an + 0.42)).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; }
  }
  s += `<g filter="url(#f-glow)">${glow}</g>${rs}`;
  // marks
  for (const [kind, lo, la, a] of spec.marks || []) {
    const [x, y] = P(lo, la);
    if (kind === "x") s += `<g stroke="${MP.red}" stroke-width="7" stroke-linecap="round"><path d="M${x - 16} ${y - 16}L${x + 16} ${y + 16}M${x + 16} ${y - 16}L${x - 16} ${y + 16}"/></g>`;
    else if (kind === "coin") s += `<circle cx="${x}" cy="${y}" r="${a || 15}" fill="${MP.gold}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="${(a || 15) * 0.55}" fill="${MP.gold}" stroke="#7a4f10" stroke-width="2"/>`;
    else if (kind === "fire") s += `<circle cx="${x}" cy="${y}" r="${a || 40}" fill="${MP.red}" opacity="0.28" filter="url(#f-glow)"/><circle cx="${x}" cy="${y}" r="${(a || 40) * 0.42}" fill="none" stroke="${MP.red}" stroke-width="5"/>`;
    else if (kind === "ring") s += `<circle cx="${x}" cy="${y}" r="${a || 60}" fill="none" stroke="${MP.ink}" stroke-width="3" stroke-dasharray="6 9" opacity="0.8"/>`;
  }
  // towns
  for (const [key, side = "r", o = {}] of spec.towns || []) {
    const [x, y] = P(T[key][0], T[key][1]), name = o.name ?? T[key][2], fs = o.big ? 44 : o.small ? 28 : 34, r_ = o.big ? 10 : 7, gap = r_ + 10;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r_ + 5}" fill="#0a0d12" opacity="0.55"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r_}" fill="${o.dim ? MP.peak : MP.ink}" stroke="${MP.gold}" stroke-width="${o.big ? 4 : 3}"/>`;
    if (!name) continue;
    if (x < 0 || x > 1920 || y < 0 || y > 1080) { WARN.push(`${spec._name || "?"}: town ${key} lies outside the window`); continue; }
    const tx = side === "r" ? x + gap : side === "l" ? x - gap : x, ty = side === "t" ? y - gap - 6 : side === "b" ? y + gap + fs * 0.82 : y + fs * 0.34, an = side === "r" ? "start" : side === "l" ? "end" : "middle";
    s += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${an}" font-family="NK Sans Tamil" font-weight="${o.big ? 700 : 600}" font-size="${fs}" fill="${o.dim ? MP.dim : MP.ink}" paint-order="stroke" stroke="#0a0d12" stroke-width="7" stroke-linejoin="round" stroke-opacity="0.8">${esc(name)}</text>`;
  }
  s += `<rect width="1920" height="1080" fill="url(#g-vig)"/></svg>`;
  return s;
}

const NET = [["hexi", "lo"], ["north", "lo"], ["south", "lo"], ["west", "lo"], ["bactria", "lo"], ["india", "lo"]];
const NETHI = NET.map(([n]) => [n, "hi"]);
/** the maps of part 1 (clips N01–N10) and, from `sogd` on, of part 2 (N11–N20). Names stand only where the voice of that clip says them. */
export const MAPS = {
  // the picture in everyone's head: one line from China to Rome
  myth: { win: [2, 124, 34], routes: [["myth", "myth"]], towns: [["changan", "t", { big: 1 }], ["rome", "t", { big: 1 }]] },
  // the same view, the line gone, the land only (for the lists of the opening)
  blank: { win: [2, 124, 34], dim: true },
  // the whole network: "பாதைகள். ஒரு வலை."
  net: { win: [22, 120, 33], routes: [...NETHI, ["redsea", "sealo"], ["monsoon", "sealo"], ["cape", "sealo"]], towns: [["changan", "t"], ["antioch", "b"]] },
  netRome: { win: [2, 124, 34], routes: NETHI, towns: [["changan", "t", { big: 1 }], ["rome", "t", { big: 1 }]] },
  // N03: east to west in four views
  east: { win: [88, 115.5, 37.2], routes: [["hexi", "hi"], ["north", "lo"], ["south", "lo"]], towns: [["changan", "r", { big: 1 }], ["dunhuang", "r", { big: 1 }]] },
  tarim: { win: [70, 99.5, 39.8], routes: [["north", "hi"], ["south", "hi"], ["hexi", "lo"], ["west", "lo"]], towns: [["dunhuang", "t"], ["turfan", "r"], ["kucha", "t"], ["khotan", "b"], ["kashgar", "l"]], words: [["தக்லமக்கான்", 83.4, 38.75, 46, "rgba(243,234,210,0.72)", 0.3]] },
  west: { win: [26, 85, 37.6], routes: [["west", "hi"], ["north", "lo"], ["south", "lo"], ["bactria", "lo"]], towns: [["kashgar", "r"], ["fergana", "t"], ["samarkand", "b"], ["merv", "b"], ["antioch", "b", { big: 1 }]], words: [["பாமீர்", 73.4, 36.3, 34], ["பாரசீகம்", 53.5, 32.6, 44, null, 0.3]] },
  whole: { win: [20, 122, 33.5], routes: [["hexi", "hi"], ["north", "hi"], ["south", "hi"], ["west", "hi"]], towns: [["changan", "t", { big: 1 }], ["antioch", "t", { big: 1 }]] },
  // N04: Zhang Qian
  zq0: { win: [60, 120, 40.5], routes: [["hexi", "lo"]], towns: [["changan", "r", { big: 1 }]], words: [["சியோங்னு", 103, 45.6, 50, MP.red, 0.3], ["யுவேஜி ?", 69, 40.6, 44, MP.dim, 0.2]] },
  zq1: { win: [60, 120, 40.5], routes: [["zq1", "hi"]], towns: [["changan", "r", { big: 1 }]], marks: [["x", 102.2, 38.6]], words: [["சியோங்னு", 103, 45.6, 50, MP.red, 0.3]] },
  zq2: { win: [60, 120, 40.5], routes: [["zq1", "lo"], ["zq2", "hi", { arrow: 1 }]], towns: [["changan", "r"], ["fergana", "t"], ["balkh", "b", { big: 1 }]], words: [["சியோங்னு", 103, 45.6, 50, MP.red, 0.3], ["யுவேஜி", 66.5, 38.3, 38, MP.ink, 0.2]] },
  zq3: { win: [60, 120, 40.5], routes: [["zq1", "lo"], ["zq2", "lo"], ["zq3", "hi", { arrow: 1 }]], towns: [["changan", "r", { big: 1 }], ["balkh", "b"]], marks: [["x", 96, 37.7]], words: [["சியோங்னு", 103, 45.6, 50, MP.red, 0.3]] },
  shendu: { win: [58, 114, 30], routes: [["gangesIn", "dash"], ["india", "hi", { arrow: 0 }]], towns: [["changan", "t"], ["balkh", "r", { big: 1 }]], words: [["ஷெந்து · இந்தியா", 78.5, 23, 46, MP.ink, 0.2]] },
  // N05: the march for the horses
  li: { win: [64, 118, 38.8], routes: [["hexi", "lo"], ["li", "hi", { arrow: 1 }]], towns: [["changan", "b"], ["dunhuang", "b"], ["fergana", "t", { big: 1 }]], words: [["தக்லமக்கான்", 83.4, 38.75, 34, MP.dim, 0.3]] },
  // N07 / N08: two empires
  palmyra: { win: [14, 78, 35.5], routes: [...NET, ["west", "hi"]], towns: [["palmyra", "b", { big: 1 }]], marks: [["ring", 38.27, 34.55, 54]] },
  two: { win: [2, 124, 34], routes: NET, towns: [["rome", "t", { big: 1 }], ["changan", "t", { big: 1 }]], words: [["பார்த்தியர்", 54, 33.5, 44, MP.ink, 0.25]] },
  names: { win: [2, 124, 34], routes: NET, towns: [["rome", "r", { big: 1, name: "தா சின்" }], ["changan", "t", { big: 1, name: "செரெஸ்" }]] },
  gan: { win: [6, 98, 34], routes: [["gan", "hi", { arrow: 1 }], ["ganNo", "red"]], towns: [["kashgar", "t", { name: "" }], ["rome", "r", { name: "தா சின்", big: 1 }]], marks: [["x", 47.8, 30.3]], words: [["பார்த்தியா", 55, 33.4, 44, MP.ink, 0.25]] },
  sea166: { win: [24, 124, 21], routes: [["redsea", "sea"], ["monsoon", "sea"], ["east166", "sea", { arrow: 1 }], ...NET], towns: [["changan", "r"], ["rinan", "l", { name: "வியட்நாம்", big: 1 }]] },
  // N09: where the gold went
  tamil: { win: [70.5, 85.5, 11.4], cy: 440, towns: [["muziris", "l", { big: 1 }], ["coimbatore", "t"], ["karur", "r"], ["pudukkottai", "r"], ["madurai", "b"]], marks: [["coin", 76.96, 11.0, 24], ["coin", 78.08, 10.96, 24], ["coin", 78.82, 10.38, 24], ["coin", 78.12, 9.92, 24], ["coin", 77.3, 10.6, 15], ["coin", 77.0, 10.65, 15], ["coin", 76.6, 9.6, 15], ["coin", 79.1, 11.6, 15]] },
  monsoon: { win: [26, 86, 17.5], routes: [["redsea", "sea"], ["monsoon", "sea", { arrow: 1 }]], towns: [["muziris", "r", { big: 1 }]], words: [["அரேபியா", 47, 21.5, 40, MP.dim, 0.3]] },
  seahub: { win: [14, 126, 21], routes: [["redsea", "sea"], ["monsoon", "sea"], ["cape", "sea"], ["india", "hi"], ["gangesIn", "dash"], ...NET], towns: [["muziris", "l", { big: 1, name: "தமிழகம்" }], ["changan", "r"]] },
  // N10, last line: the hand-over to load 2 (the network, one town named)
  sam: { win: [30, 112, 38.5], routes: NET, towns: [["samarkand", "t", { big: 1 }]] },
  // ---- part 2 (N11–N20): the Sogdians ----
  // N11: the valley between two rivers, then its towns, then the four directions
  sogd: { win: [57, 77, 40.3], rivers: ["amu", "syr", "zar"], routes: [["west", "lo"]], words: [["சோக்தியானா", 66.4, 41.05, 54, MP.ink, 0.22], ["ஸராஃப்ஷான்", 69.9, 38.95, 32, "#8fc3d6", 0.1]] },
  sogd2: { win: [57, 77, 40.3], rivers: ["amu", "syr", "zar"], routes: [["west", "lo"]], towns: [["samarkand", "t", { big: 1 }], ["bukhara", "b", { big: 1 }], ["panjikent", "b"]], words: [["ஸராஃப்ஷான்", 70.6, 38.95, 32, "#8fc3d6", 0.1]] },
  four: { win: [30, 112, 38.5], routes: NET, towns: [["samarkand", "t", { big: 1 }]], words: [["பாரசீகம்", 52.5, 33, 46, MP.ink, 0.28], ["இந்தியா", 77.5, 29.6, 46, MP.ink, 0.28], ["சீனா", 102.5, 35.6, 46, MP.ink, 0.28], ["புல்வெளி", 67, 46.2, 46, MP.ink, 0.28]] },
  // N12 / N13: the mailbag that never arrived
  bag0: { win: [60, 118, 38.6], routes: [["hexi", "lo"], ["north", "lo"], ["south", "lo"], ["west", "lo"]], towns: [["dunhuang", "b", { big: 1 }]], marks: [["ring", 93.75, 40.35, 40]] },
  bag1: { win: [60, 118, 38.6], routes: [["hexi", "lo"], ["letter", "dash"]], towns: [["dunhuang", "b"], ["samarkand", "b", { big: 1 }]], marks: [["x", 93.75, 40.35]] },
  bag2: { win: [60, 118, 38.6], routes: [["chain", "lo"], ["letter", "dash"]], towns: [["dunhuang", "b"], ["samarkand", "b"], ["luoyang", "l", { big: 1 }]], marks: [["x", 93.75, 40.35], ["fire", 112.45, 34.62, 46]] },
  // N14: the chain of settlements
  chain: { win: [88, 117.5, 37.4], routes: [["chain", "hi"]], towns: [["dunhuang", "l"], ["jiuquan", "t"], ["wuwei", "r"], ["luoyang", "b"]] },
  kesh: { win: [57, 77, 40.3], rivers: ["amu", "syr", "zar"], routes: [["west", "lo"]], towns: [["samarkand", "t"], ["kesh", "b", { big: 1 }]] },
  wirkak: { win: [60, 118, 38.6], routes: [["s2c", "lo"]], towns: [["samarkand", "b"], ["wuwei", "t", { big: 1, name: "லியாங்ஜோவ்" }], ["changan", "b", { big: 1 }]] },
  // N15: the market of Turfan
  turfan2: { win: [70, 99.5, 39.8], routes: [["north", "lo"], ["south", "lo"], ["hexi", "lo"], ["west", "lo"]], towns: [["turfan", "r", { big: 1 }], ["dunhuang", "b"]], marks: [["ring", 89.2, 42.95, 56]] },
  // N17: the mountain archive and the army from the west
  mugh: { win: [65.4, 70.6, 39.5], rivers: ["amu", "zar"], towns: [["samarkand", "l"], ["panjikent", "t"], ["mugh", "b", { big: 1 }]] },
  arab: { win: [56, 76, 39.8], rivers: ["amu", "zar"], routes: [["arab", "white", { arrow: 1 }]], towns: [["samarkand", "t", { big: 1 }]] },
  // N18: the revolt
  anlu: { win: [97, 123, 37.2], routes: [["hexi", "lo"], ["anlu", "white", { arrow: 1 }]], towns: [["changan", "l", { big: 1 }], ["luoyang", "b"]] },
  // N19: the journey of an alphabet
  script: { win: [54, 132, 42], routes: [["script", "hi", { arrow: 1 }]], towns: [["samarkand", "b", { big: 1 }]], words: [["உய்குர்", 89, 46.2, 44, MP.ink, 0.25], ["மங்கோலியா", 105, 49.6, 44, MP.ink, 0.25], ["மஞ்சு", 123.5, 46.4, 44, MP.ink, 0.25]] },
  // N20: what is left; the journey's length; the next load
  yaghnob: { win: [65.4, 70.6, 39.5], rivers: ["amu", "zar"], towns: [["samarkand", "t"], ["yaghnob", "b", { big: 1 }]], marks: [["ring", 68.9, 39.18, 46]] },
  s2c: { win: [60, 118, 38.6], routes: [["s2c", "hi"]], towns: [["samarkand", "b", { big: 1 }], ["changan", "b", { big: 1 }]] },
  dharma: { win: [60, 142, 31], rivers: ["ganga"], routes: [["dharma", "hi", { arrow: 1 }]], words: [["இந்தியா", 78.5, 21.5, 46, MP.ink, 0.28], ["சீனா", 110, 30.5, 46, MP.ink, 0.28], ["கொரியா", 127.5, 40.6, 34, MP.ink, 0.2], ["ஜப்பான்", 134.5, 31.6, 34, MP.ink, 0.2]], marks: [["coin", 85, 24.7, 20]] },
  // part 3
  bodh: { win: [58, 100, 27], rivers: ["ganga"], towns: [["bodhgaya", "b", { big: 1 }]] },
  kand: { win: [58, 100, 27], rivers: ["ganga"], towns: [["bodhgaya", "b"], ["kandahar", "t", { big: 1 }]] },
  kushan: { win: [53, 102, 30.9], rivers: ["ganga"], routes: [["gandh", "hi"]], towns: [["balkh", "l"], ["mathura", "b", { big: 1 }], ["gandhara", "r", { big: 1 }]] },
  bamiyan: { win: [57, 85, 35.2], routes: [["gandh", "lo"]], towns: [["balkh", "t"], ["bamiyan", "l", { big: 1 }]] },
  luo: { win: [42, 122, 37], routes: NET, towns: [["luoyang", "b", { big: 1 }]] },
  kuma: { win: [74, 114, 37.9], routes: [["north", "hi"], ["hexi", "hi"], ["south", "lo"]], towns: [["kucha", "t", { big: 1 }], ["wuwei", "t", { name: "லியாங்ஜோவ்" }], ["changan", "b"]] },
  faxian: { win: [40, 140, 22.3], rivers: ["ganga"], routes: [["fxland", "hi"], ["fxsea", "sea"]], towns: [["changan", "r", { big: 1 }]], words: [["இலங்கை", 88.5, 9.3, 34, MP.ink, 0.1]] },
  xuan: { win: [56, 125, 33.5], rivers: ["ganga"], routes: [["xuan", "hi"]], towns: [["changan", "r"], ["bamiyan", "l"], ["nalanda", "r", { big: 1 }]] },
  kanchi: { win: [57, 103, 18.9], rivers: ["ganga"], routes: [["xsouth", "hi", { arrow: 1 }]], towns: [["nalanda", "r"], ["kanchi", "l", { big: 1 }]] },
  dun: { win: [84, 114, 37.3], routes: [["hexi", "lo"], ["north", "lo"], ["south", "lo"]], towns: [["dunhuang", "t", { big: 1 }], ["changan", "b"]] },
  korea: { win: [100, 142, 36], routes: [["korea", "hi", { arrow: 1 }], ["japan", "hi", { arrow: 1 }]], towns: [["changan", "b"], ["goguryeo", "t"], ["baekje", "l"], ["nara", "b", { big: 1 }]] },
  ends: { win: [57, 157, 23], towns: [["madurai", "l", { big: 1 }], ["nara", "b", { big: 1 }]] },
  // part 4
  five: { win: [20, 125, 33.5], routes: NET, words: [["பாரசீகம்", 53, 33, 46, MP.ink, 0.28], ["அரேபியா", 46, 22.5, 46, MP.ink, 0.28]] },
  fireroad: { win: [30, 126, 38.5], routes: [["s2c", "hi"], ["west", "lo"], ["chain", "lo"]], towns: [["changan", "t", { big: 1 }], ["luoyang", "b", { big: 1 }]], words: [["பாரசீகம்", 52.5, 33, 46, MP.ink, 0.28]] },
  peroz: { win: [38, 118, 36], routes: [["peroz", "white", { arrow: 1 }]], towns: [["merv", "t"], ["changan", "t", { big: 1 }]], words: [["பாரசீகம்", 51, 31.5, 46, MP.ink, 0.28]] },
  mani0: { win: [5, 125, 34], routes: NET, towns: [["ctesiphon", "b", { big: 1, name: "பாபிலோனியா" }]], marks: [["ring", 44.58, 33.09, 50]] },
  mani1: { win: [5, 125, 34], routes: [["maniW", "hi", { arrow: 1 }], ["maniE", "hi", { arrow: 1 }]], towns: [["ctesiphon", "b", { big: 1, name: "பாபிலோனியா" }]], words: [["எகிப்து", 28, 26, 38, MP.ink, 0.2], ["மத்திய ஆசியா", 66, 44.5, 38, MP.ink, 0.2]] },
  uyghur: { win: [72, 134, 41.0], routes: [["hexi", "lo"], ["bogu", "white", { arrow: 1 }]], towns: [["luoyang", "r", { big: 1 }], ["karabalgasun", "r", { big: 1 }]] },
  uymove: { win: [80, 120, 43.5], routes: [["bogu", "lo"], ["north", "lo"], ["hexi", "lo"], ["uymove", "hi", { arrow: 1 }]], towns: [["karabalgasun", "r"], ["turfan", "b", { big: 1 }]] },
  fujian: { win: [90, 134, 29.8], routes: [["hexi", "lo"]], towns: [["changan", "t"], ["quanzhou", "l", { big: 1 }]], marks: [["ring", 118.6, 24.9, 50]] },
  alopen: { win: [14, 124, 36.5], routes: [["maniE", "hi", { arrow: 1 }]], towns: [["changan", "t", { big: 1 }]], words: [["தாச்சின் ?", 38.5, 35.2, 40, MP.ink, 0.2]] },
  book: { win: [56, 96, 40.3], routes: [["book", "hi", { arrow: 1 }]], towns: [["merv", "b", { big: 1 }], ["turfan", "b", { big: 1 }]] },
  dandan: { win: [70, 99.5, 39.8], routes: [["north", "lo"], ["south", "lo"], ["hexi", "lo"]], towns: [["khotan", "b"], ["dandan", "t", { big: 1 }]], marks: [["ring", 81.07, 37.77, 44]], words: [["தக்லமக்கான்", 84.6, 39.4, 40, MP.dim, 0.3]] },
  dandan2: { win: [70, 99.5, 39.8], routes: [["north", "lo"], ["south", "lo"], ["hexi", "lo"]], towns: [["khotan", "b"], ["dandan", "t"], ["kashgar", "t", { big: 1 }]], marks: [["fire", 75.99, 39.47, 40]] },
  talas: { win: [50, 115, 40], routes: [["talasT", "white", { arrow: 1 }], ["talasA", "red", { arrow: 1 }]], towns: [["talas", "t", { big: 1 }], ["changan", "b"]] },
  duhuan: { win: [24, 124, 21], routes: [["duland", "lo"], ["dusea", "sea", { arrow: 1 }]], towns: [["guangzhou", "l", { big: 1 }]], words: [["ஈராக்", 41.5, 33.4, 38, MP.ink, 0.2]] },
  khotan2: { win: [70, 99.5, 39.8], routes: [["north", "lo"], ["south", "lo"], ["hexi", "lo"], ["kara", "white", { arrow: 1 }]], towns: [["kashgar", "t", { big: 1 }], ["khotan", "b", { big: 1 }]] },
  // part 5 (N41-N50)
  word: { win: [28, 122, 31], routes: [["wordR", "hi", { arrow: 1 }]], towns: [["samarkand", "l", { big: 1 }]], words: [["பாரசீகம்", 53, 32, 44, MP.ink, 0.28]] },
  word2: { win: [6, 122, 31], routes: [["paper1", "hi"], ["wordR", "hi", { arrow: 1 }]], towns: [["samarkand", "l", { big: 1 }]], words: [["பாரசீகம்", 53, 32, 44, MP.ink, 0.28], ["சீனா", 108, 30, 44, MP.ink, 0.28]] },
  fangmatan: { win: [88, 124, 35.5], routes: [["hexi", "lo"]], towns: [["fangmatan", "b", { big: 1 }], ["changan", "r"]] },
  xuanquan: { win: [84, 112, 39.5], routes: [["hexi", "lo"], ["north", "lo"], ["south", "lo"]], towns: [["xuanquan", "t", { big: 1 }], ["dunhuang", "b"]] },
  loulan: { win: [70, 99.5, 39.8], routes: [["north", "lo"], ["south", "lo"], ["hexi", "lo"]], towns: [["loulan", "t", { big: 1 }], ["dunhuang", "b"]] },
  paperbag: { win: [55, 115, 40], routes: [["letter", "white", { arrow: 1 }]], towns: [["dunhuang", "b"], ["samarkand", "b", { big: 1 }]] },
  baghdad: { win: [30, 80, 36], routes: [["paper2", "hi", { arrow: 1 }]], towns: [["samarkand", "t"], ["baghdad", "b", { big: 1 }]] },
  balkh5: { win: [38, 80, 35.5], routes: [["paper2", "lo"]], towns: [["balkh", "b", { big: 1, name: "பால்க்" }], ["baghdad", "b"]] },
  egypt5: { win: [14, 72, 34], routes: [["paper2", "lo"], ["paper3", "hi", { arrow: 1 }]], towns: [["baghdad", "t"], ["cairo", "b", { big: 1 }]] },
  xativa: { win: [-12, 60, 37], routes: [["paper3", "lo"], ["paper4", "hi", { arrow: 1 }]], towns: [["cairo", "b"], ["xativa", "t", { big: 1 }]] },
  papersum: { win: [-20, 125, 34], routes: [["paper1", "hi"], ["paper2", "hi"], ["paper3", "hi"], ["paper4", "hi", { arrow: 1 }]], towns: [["changan", "t", { big: 1 }], ["xativa", "t", { big: 1 }]] },
  kashmir: { win: [58, 96, 33], towns: [["kashmir", "r", { big: 1 }]] },
  seapaper: { win: [12, 88, 20], routes: [["redsea", "sea"], ["monsoon", "sea", { arrow: 1 }]], towns: [["cairo", "l", { big: 1, name: "கெய்ரோ" }], ["gujarat", "r"], ["malabar", "r"]] },
  sambor: { win: [66, 118, 19.5], towns: [["sambor", "t", { big: 1 }]] },
  gwalior: { win: [66, 118, 19.5], towns: [["sambor", "t"], ["gwalior", "r", { big: 1 }]] },
  numeast: { win: [60, 125, 31], routes: [["numE", "hi", { arrow: 1 }]], towns: [["changan", "t", { big: 1 }]] },
  numwest: { win: [28, 92, 29], routes: [["num1", "dash", { arrow: 1 }]], towns: [["baghdad", "t", { big: 1 }]] },
  khwarazm: { win: [35, 85, 38], towns: [["khwarazm", "t", { big: 1 }], ["baghdad", "b"]] },
  pisa: { win: [-12, 50, 38], routes: [["num2", "lo"]], towns: [["pisa", "t", { big: 1 }], ["bejaia", "b", { big: 1 }]] },
  numsum: { win: [-24, 100, 33], routes: [["num1", "dash"], ["num2", "hi", { arrow: 1 }]], towns: [["baghdad", "t"], ["pisa", "t", { big: 1 }]] },
  florence: { win: [-12, 50, 42], towns: [["florence", "t", { big: 1 }]] },
  damascus: { win: [12, 70, 36], towns: [["damascus", "b", { big: 1 }]] },
  two5: { win: [-20, 125, 34], routes: [["paper1", "white"], ["paper2", "white"], ["paper3", "white"], ["paper4", "white", { arrow: 1 }], ["num1", "hi"], ["num2", "hi", { arrow: 1 }], ["numE", "dash", { arrow: 1 }]] },
  // part 6 (N51-N60)
  fruit: { win: [20, 125, 35], routes: [["hexi", "lo"], ["north", "lo"], ["west", "lo"]], words: [["சீனா", 108, 30.5, 50, MP.ink, 0.3], ["பாரசீகம்", 53, 32, 46, MP.ink, 0.28], ["ஆர்மீனியா", 44.5, 40.6, 36, MP.ink, 0.2]] },
  seed: { win: [64, 118, 38.8], routes: [["seedE", "hi", { arrow: 1 }]], towns: [["fergana", "b", { big: 1 }], ["changan", "b", { big: 1 }]] },
  nepal: { win: [70, 125, 31], routes: [["nepalR", "dash", { arrow: 1 }]], towns: [["kathmandu", "l", { big: 1 }], ["changan", "r", { big: 1 }]] },
  peach: { win: [-8, 122, 36], routes: [["hexi", "hi"], ["north", "hi"], ["west", "hi"], ["peachW", "hi", { arrow: 1 }]], towns: [["rome", "b", { big: 1 }]], words: [["சீனா", 108, 30.5, 46, MP.ink, 0.3], ["பாரசீகம்", 53, 31.5, 42, MP.ink, 0.28], ["ஆர்மீனியா", 44.5, 41.2, 32, MP.ink, 0.2], ["கிரேக்கம்", 22.5, 34.2, 32, MP.ink, 0.2]] },
  cina: { win: [58, 112, 33], routes: [["hostage", "dash", { arrow: 1 }]], towns: [["cinabhukti", "b", { big: 1 }]] },
  sugar: { win: [70, 125, 31], rivers: ["ganga"], routes: [["sugarD", "hi", { arrow: 1 }]], towns: [["magadha", "b", { big: 1 }], ["changan", "r"]] },
  sugar2: { win: [70, 125, 31], rivers: ["ganga"], routes: [["sugarR", "hi", { arrow: 1 }]], towns: [["magadha", "b", { big: 1 }], ["changan", "r", { big: 1 }]] },
  cotton2: { win: [62, 125, 37], routes: [["cottonE", "hi", { arrow: 1 }]], towns: [["turfan", "t", { big: 1 }], ["dunhuang", "b"], ["changan", "b"]] },
  cotton3: { win: [60, 134, 20.5], routes: [["cottonS", "sea", { arrow: 1 }]], towns: [["shanghai", "b", { big: 1 }]] },
  khotan6: { win: [70, 99.5, 39.8], routes: [["north", "lo"], ["south", "lo"], ["hexi", "lo"], ["princess", "dash", { arrow: 1 }]], towns: [["khotan", "b", { big: 1 }]] },
  serinda: { win: [14, 118, 36.5], routes: [["north", "hi"], ["west", "hi"], ["eggW", "hi", { arrow: 1 }]], marks: [["ring", 28.98, 41.01, 40]], words: [["செரிந்தா ?", 84, 44.6, 40, MP.ink, 0.2], ["ரோமப் பேரரசு", 29.5, 36.3, 36, MP.ink, 0.2]] },
  stir1: { win: [84, 136, 33], towns: [["changsha", "t", { big: 1 }]] },
  stir1b: { win: [84, 136, 33], towns: [["changsha", "t"], ["nanjing", "r", { big: 1 }]], marks: [["ring", 120.8, 41.8, 40]] },
  stir2: { win: [0, 128, 43], routes: [["steppeW", "hi", { arrow: 1 }]], towns: [["hungary", "b", { big: 1 }]], words: [["சீனா", 110, 32, 46, MP.ink, 0.3]] },
  glass2: { win: [56, 124, 39], routes: [["glassR", "hi", { arrow: 1 }]], marks: [["ring", 113.3, 40.08, 40]], words: [["யுவேஜி", 66.5, 34.6, 40, MP.ink, 0.2], ["வடக்கு வெய்", 113.5, 36.4, 40, MP.ink, 0.2]] },
  karez: { win: [40, 102, 38], routes: [["karezR", "dash", { arrow: 1 }]], towns: [["turfan", "t", { big: 1 }]], words: [["ஈரான்", 54, 32.2, 46, MP.ink, 0.28]] },
  six: { win: [-8, 128, 38], routes: [["hexi", "hi"], ["north", "hi"], ["west", "hi"], ["peachW", "hi", { arrow: 1 }], ["steppeW", "white", { arrow: 1 }]], towns: [["rome", "b", { big: 1 }], ["turfan", "b"]], words: [["சீனா", 110, 31, 46, MP.ink, 0.3]] },
  mongol0: { win: [20, 142, 40], routes: NET, words: [["கொரியா", 127.6, 37.4, 36, MP.ink, 0.2], ["கருங்கடல்", 34.5, 41.8, 32, MP.dim, 0.2]] },
  // part 7 (N61-N70)
  conquest: { win: [40, 96, 38], routes: [["west", "lo"], ["north", "lo"]], towns: [["otrar", "t", { big: 1 }]] },
  conquest2: { win: [40, 96, 38], routes: [["conquest", "red", { arrow: 1 }]], towns: [["otrar", "t"], ["merv", "t", { big: 1 }], ["nishapur", "l", { big: 1, name: "நிஷாபூர்" }], ["herat", "r", { big: 1 }], ["balkh", "r", { big: 1, name: "பால்க்" }]] },
  weavers: { win: [46, 104, 38.5], routes: [["weavers1", "hi", { arrow: 1 }]], towns: [["herat", "l", { big: 1 }], ["beshbaliq", "r", { big: 1 }]], words: [["தியான் ஷான்", 80, 39.5, 30, MP.dim, 0.2]] },
  weavers2: { win: [56, 124, 40], routes: [["weavers2", "hi", { arrow: 1 }]], towns: [["samarkand", "b", { big: 1 }]], marks: [["ring", 114.9, 40.8, 40]], words: [["வட சீனா", 113, 36.2, 40, MP.ink, 0.2]] },
  karakorum: { win: [-6, 120, 47], towns: [["karakorum", "b", { big: 1 }]] }, // name below the dot: the year plate of N63 line 5 stands top right
  karakorum2: { win: [-6, 120, 47], routes: [["steppeE", "white", { arrow: 1 }]], towns: [["karakorum", "b", { big: 1 }], ["paris", "r", { big: 1 }], ["hungary", "b"]] },
  pego: { win: [24, 126, 45], routes: [["pego", "hi", { arrow: 1 }]], towns: [["tana", "b", { big: 1 }]], marks: [["ring", 116.4, 39.9, 40]] },
  pego2: { win: [24, 126, 45], routes: [["pego", "hi", { arrow: 1 }]], towns: [["tana", "b", { big: 1 }], ["beijing", "l", { big: 1, name: "சீனத் தலைநகர்" }]] },
  sauma: { win: [24, 126, 37], routes: [["sauma1", "hi", { arrow: 1 }]], towns: [["beijing", "l", { big: 1 }], ["khotan", "b"]], words: [["பாரசீகம்", 53, 31.6, 44, MP.ink, 0.28]] },
  sauma2: { win: [-10, 56, 42], routes: [["sauma2", "hi", { arrow: 1 }]], towns: [["constantinople", "b", { name: "கான்ஸ்டான்டினோபிள்" }], ["naples", "r"], ["rome", "l"], ["genoa", "t"], ["paris", "l", { big: 1 }], ["bordeaux", "b"]] },
  kj: { win: [56, 100, 41], routes: [["north", "lo"], ["west", "lo"]], towns: [["karajigach", "t", { big: 1 }]], words: [["தியான் ஷான்", 81.5, 41.4, 32, MP.dim, 0.2]] },
  caffa: { win: [14, 60, 43], towns: [["caffa", "t", { big: 1 }]] },
  caffa2: { win: [3, 49, 44.5], towns: [["caffa", "b"], ["tana", "r", { big: 1 }]] }, // window moved west: the number card of N68 line 6 stands top left
  plaguesea: { win: [0, 52, 42], routes: [["plagueS", "red", { arrow: 1 }]], towns: [["tana", "r"], ["messina", "l", { big: 1 }]] },
  spread: { win: [-30, 60, 50], marks: [["fire", 15.55, 38.19, 30], ["fire", 5.37, 43.3, 40], ["fire", -2.45, 50.6, 40], ["fire", 5.3, 60.4, 40], ["fire", 31.3, 58.5, 40]] },
  kj2: { win: [0, 90, 42], routes: [["plagueL", "dash"], ["plagueS", "red", { arrow: 1 }]], towns: [["karajigach", "t", { big: 1 }], ["messina", "b", { big: 1 }]] },
  // ---- part 8: the sea (N71–N75) ----
  opensea: { win: [34, 94, 14], routes: [["monsoon", "sea", { arrow: 1 }]], towns: [["muziris", "r", { big: 1 }]], words: [["அரேபியா", 47, 21.5, 40, "rgba(243,234,210,0.6)", 0.3]] },
  egy1: { win: [17, 51, 27.6], routes: [["redin", "sea", { arrow: 1 }]] },
  egy2: { win: [17, 51, 27.6], routes: [["redin", "sealo"], ["nile", "lo"], ["desert", "hi", { arrow: 1 }]], words: [["நைல்", 29.4, 28.0, 30, "rgba(243,234,210,0.6)", 0.3]] },
  egy3: { win: [17, 51, 27.6], routes: [["redin", "sealo"], ["desert", "lo"], ["nile", "hi", { arrow: 1 }]], towns: [["alexandria", "r", { big: 1, name: "அலெக்சாண்ட்ரியா" }]], words: [["நைல்", 29.4, 28.0, 30, "rgba(243,234,210,0.6)", 0.3]] },
  sherd1: { win: [17, 51, 27.6], towns: [["quseir", "l", { big: 1 }]], words: [["எகிப்து", 26.5, 28.6, 44, "rgba(243,234,210,0.6)", 0.3]] },
  sherd2: { win: [17, 51, 27.6], towns: [["quseir", "l"], ["berenike", "l", { big: 1, name: "பெரெனிகே" }]], words: [["எகிப்து", 26.5, 28.6, 44, "rgba(243,234,210,0.6)", 0.3]] },
  sherd3: { win: [26, 86, 17.5], towns: [["khorrori", "r", { big: 1 }], ["muziris", "r"]], marks: [["ring", 34.28, 26.1, 14], ["ring", 35.47, 23.91, 14]], words: [["ஓமன்", 56.5, 21.5, 38, "rgba(243,234,210,0.6)", 0.3]] },
  sherd4: { win: [66, 126, 9], towns: [["khuanlukpat", "r", { big: 1 }], ["muziris", "l"]], words: [["தாய்லாந்து", 101.3, 15.8, 38, "rgba(243,234,210,0.6)", 0.3]] },
  sherd5: { win: [14, 126, 20], towns: [["muziris", "b", { big: 1, name: "தமிழகம்" }]], marks: [["ring", 34.28, 26.1, 12], ["ring", 35.47, 23.91, 12], ["ring", 54.43, 17.04, 12], ["ring", 99.1, 7.9, 12]], words: [["எகிப்து", 29, 27.5, 36, "rgba(243,234,210,0.6)", 0.3], ["தாய்லாந்து", 101.5, 16.5, 36, "rgba(243,234,210,0.6)", 0.3]] },
  ports0: { win: [70.5, 85.5, 11.4], cy: 440, marks: [["ring", 79.86, 11.9, 22], ["ring", 76.21, 10.16, 22]] },
  arika: { win: [70.5, 85.5, 11.4], cy: 440, towns: [["arikamedu", "r", { big: 1 }]], marks: [["ring", 76.21, 10.16, 18]] },
  pattanam: { win: [70.5, 85.5, 11.4], cy: 440, towns: [["pattanam", "l", { big: 1 }], ["arikamedu", "r"]] },
  takuapa: { win: [66, 126, 7], routes: [["bay", "dash", { arrow: 1 }]], towns: [["takuapa", "r", { big: 1 }]], words: [["தாய்லாந்து", 101.3, 14.4, 38, "rgba(243,234,210,0.6)", 0.3]] },
  barus: { win: [66, 126, 7], towns: [["takuapa", "r"], ["barus", "r", { big: 1 }]] },
  // ---- part 8: N76–N80 ----
  belitung: { win: [70, 130, 2], towns: [["belitung", "r", { big: 1 }]], words: [["இந்தோனேசியா", 101.5, -1, 34, "rgba(243,234,210,0.6)", 0.3]] },
  chola0: { win: [66, 126, 5], towns: [["thanjavur", "l", { big: 1, name: "சோழர்" }]] },
  song: { win: [46, 144, 23], routes: [["songway", "sea", { arrow: 1 }]], towns: [["thanjavur", "l", { big: 1, name: "சோழ நாடு" }], ["kaifeng", "l", { big: 1 }]] },
  strait: { win: [66, 126, 5], towns: [["malacca", "t", { big: 1 }], ["srivijaya", "r", { name: "ஸ்ரீவிஜய அரசு" }]] },
  raid: { win: [66, 126, 5], routes: [["raid", "red", { arrow: 1 }]], towns: [["thanjavur", "l", { big: 1 }], ["kedah", "r"], ["srivijaya", "r"]] },
  qz: { win: [70, 130, 20], towns: [["quanzhou", "l", { big: 1, name: "குவான்ஜோவ்" }]] },
  polo: { win: [62, 134, 15.5], routes: [["polo", "sea", { arrow: 1 }]], towns: [["quanzhou", "l", { name: "குவான்ஜோவ்" }]] },
  zheng: { win: [26, 134, 14], routes: [["zheng", "sea"], ["zhengG", "sea", { arrow: 1 }], ["zhengA", "sea", { arrow: 1 }]] }, // the faint word சீனா stood where the year plates of N79 come (lines 0 and 7); taken out
  galle: { win: [70.5, 85.5, 8], cy: 440, towns: [["galle", "r", { big: 1 }]], words: [["இலங்கை", 80.8, 7.9, 30, "rgba(243,234,210,0.6)", 0.2]] },
  gama: { win: [50, 100, 12], towns: [["calicut", "r", { big: 1 }]] },
};
for (const [k, v] of Object.entries(MAPS)) v._name = k;
