// EP51: the look of the film, "the drawing sheet" (the user asked again for different things; the pictures keep the series style).
// EP47 was LIGHT (rag paper, ink). EP48 DARK and COLD (slate). EP49 DARK and WARM (umber, brass). EP50 DARK GREEN (felt, cinnabar).
// This film is LIGHT again, but it is not EP47's printed page: it is the squared sheet on which an excavator draws a find.
//   · the ground is a pale limestone buff with a faint squared ruling (20 px, every fifth line a little stronger);
//   · graphite is what is on record and what anybody can see; RED OCHRE is the line being cut now, the figure a plate is about and,
//     on the stone, everything that is a READING (a river, a mountain) or a GUESS (dashed); slate blue is ours;
//   · a label is a slip of tracing paper with square corners;
//   · the spine of the film is THE STONE (stone(), below; it takes the place of EP50's balance): the stone itself (bare until the
//     film has engraved it in part 3, with its lines after that, with the readings in ochre after part 4), a row of seven ticks
//     for the parts, and the three words of the title that goes round, each with a question mark until the film has tested it.
//   · between two parts the film turns to the empty sheet.
// What is NOT new: the engine (film/gen.mjs, film/fx.mjs), the place of the window, of the captions and of the plates.
import { CLIPS } from "../script/script.mjs";
import { stoneG, ALL_A, VB } from "./stone.mjs";

export const L = {
  paper: "#ece6d8", paper2: "#e1d9c7", paperHi: "#f8f4eb", ink: "#27221c", ink2: "#50483c", dim: "rgba(39,34,28,0.68)", faint: "rgba(39,34,28,0.26)",
  red: "#ad3716", blue: "#27607f", blueHi: "#1b4a64", wash: "#d5e2e8", ochre: "#8a6a3c",
};
/** the colours of the drawn stone */
export const SC = { stone: "#d6ccb4", stone2: "#ad9f80", edge: "#6d6350", ink: "#2b2620", hot: L.red, read: L.red };
/** the picture window */
export const WIN = { x: 60, y: 92, w: 1800, h: 800 };
/** the ground: limestone buff, a soft light from above, a faint squared ruling (a CSS background) */
export const PAPER = `background-color: ${L.paper}; background-image: radial-gradient(ellipse at 50% 28%, rgba(255,252,244,0.75) 0%, rgba(236,230,216,0) 66%), repeating-linear-gradient(90deg, rgba(39,34,28,0.07) 0px, rgba(39,34,28,0.07) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 100px), repeating-linear-gradient(0deg, rgba(39,34,28,0.07) 0px, rgba(39,34,28,0.07) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 100px), repeating-linear-gradient(90deg, rgba(39,34,28,0.035) 0px, rgba(39,34,28,0.035) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 20px), repeating-linear-gradient(0deg, rgba(39,34,28,0.035) 0px, rgba(39,34,28,0.035) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) 20px);`;
/** a slip of tracing paper laid on the picture: a text or a label */
export const SLIP = `background: linear-gradient(176deg, #fbf8f1 0%, #efe9db 100%); border: 1.5px solid rgba(39,34,28,0.55); border-radius: 2px; box-shadow: 0 14px 30px rgba(40,30,15,0.3), 0 2px 4px rgba(40,30,15,0.22);`;
/** slate blue: what is ours */
export const OURS = `background: linear-gradient(176deg, #e4eef2 0%, #d2e0e7 100%); border: 1.5px solid rgba(39,96,127,0.75); border-radius: 2px; box-shadow: 0 14px 30px rgba(40,30,15,0.3), 0 2px 4px rgba(40,30,15,0.22);`;

/** rough width of a Tamil text in em (EP44's estimate; the faces of this film are a little narrower, so it errs on the safe side) */
export function tw(s, serif = false) {
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * (serif ? 1.12 : 1.0);
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
/** the three words of the title that goes round: [word, verdict, number of the part AFTER which the verdict has been said]
 *  (14,000: end of part 1, N03 · map: end of part 5, N11 · world: in part 7, N14, so only the end card shows it) */
export const WORDS = [["14,000", "கிட்டத்தட்ட சரி", 1], ["வரைபடம்", "இருக்கலாம்; உறுதி இல்ல", 5], ["உலகம்", "இல்ல", 7]];
/** The spine. `upto` = number of the part that begins (1–7; 0 = nothing yet). The stone is bare while upto ≤ 3, carries its lines
 *  from part 4 on and the readings in ochre from part 5 on. The tick of the part that begins is the group `${id}-now` (revealed by
 *  the caller). A word keeps its question mark until the part that tests it is over. `all` = everything said (the end card).
 *  → { html, css, n } for a block of width w at (x, y). (Exported as balance(), sheet(), ring() and clock() too.) */
export function stone(id, { x, y, w, upto, all = false }) {
  const parts = CLIPS.filter((c) => c.title), n = parts.length, done = all ? n : Math.max(0, Math.min(n, upto - 1));
  const lines = all || upto >= 4, named = all || upto >= 5, sh = Math.round((w * VB[1]) / VB[0]);
  const svg = `<svg width="${w}" height="${sh}" viewBox="0 0 ${VB[0]} ${VB[1]}">${stoneG({ show: lines ? ALL_A : [], named, col: SC, uid: id + "-st", k: 1.25 })}</svg>`;
  const ticks = parts.map((c, k) => { const st = all || k + 1 < upto ? "done" : k + 1 === upto ? "now" : "todo"; return `<div class="st-tk st-${st}"${st === "now" ? ` id="${id}-now"` : ""}><b>${k + 1}</b><span>${st === "todo" ? "" : esc(c.kind)}</span></div>`; }).join("");
  const words = WORDS.map(([wd, v, after]) => { const ok = all || done >= after; return `<div class="st-w${ok ? " st-ok" : ""}"><b>${esc(wd)}</b><i>${ok ? esc(v) : "?"}</i></div>`; }).join("");
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; }
    #${id} .st-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px; border-bottom: 2px solid ${L.red}; font: 600 28px/1.4 "NK Anek Tamil", sans-serif; letter-spacing: 0.08em; color: ${L.red}; white-space: nowrap; }
    #${id} .st-head i { font-style: normal; color: ${L.dim}; letter-spacing: 0.04em; font-variant-numeric: lining-nums; }
    #${id} svg { display: block; margin: 10px auto 0 auto; overflow: visible; }
    #${id} .st-row { display: flex; gap: 6px; margin-top: 6px; }
    #${id} .st-tk { flex: 1 1 0; height: 62px; box-sizing: border-box; border: 2px solid ${L.faint}; display: flex; flex-direction: column; align-items: center; justify-content: center; font: 600 19px/1.15 "NK Anek Tamil", sans-serif; color: ${L.paperHi}; white-space: nowrap; overflow: hidden; }
    #${id} .st-tk b { font: 600 22px/1.1 "NK Anek Tamil", sans-serif; font-variant-numeric: lining-nums; }
    #${id} .st-done { background: ${L.ink2}; border-color: ${L.ink2}; }
    #${id} .st-now { background: ${L.paperHi}; border: 3px solid ${L.red}; color: ${L.red}; }
    #${id} .st-todo { color: ${L.faint}; }
    #${id} .st-ws { margin-top: 14px; border-top: 1.5px solid ${L.faint}; }
    #${id} .st-w { display: flex; align-items: baseline; gap: 18px; padding: 5px 2px 3px 2px; border-bottom: 1.5px solid ${L.faint}; white-space: nowrap; }
    #${id} .st-w b { width: 200px; font: 400 34px/1.35 "NK Tiro Tamil", "NK Serif Tamil", serif; color: ${L.ink}; font-variant-numeric: lining-nums; }
    #${id} .st-w i { font: 600 30px/1.35 "NK Anek Tamil", sans-serif; font-style: normal; color: ${L.dim}; }
    #${id} .st-ok i { color: ${L.red}; }`;
  const html = `<div id="${id}"><div class="st-head"><span>கல்</span><i>${done} / ${n} பகுதி</i></div>${svg}<div class="st-row">${ticks}</div><div class="st-ws">${words}</div></div>`;
  return { html, css, n, pivot: [500, 290] };
}
export const balance = stone, sheet = stone, ring = stone, clock = stone;
