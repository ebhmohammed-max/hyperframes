// EP52: the look of the film, "the dark room" (the user: "complete visual and style change … but picture stays the same").
// EP47 to EP51 were PAGES: a ground of paper or felt, the picture set into it as a print with margins, the words in the margin.
// This film has no page at all:
//   · THE PICTURE FILLS THE SCREEN, edge to edge. The words stand ON it: the spoken line in white over a soft shadow at the foot,
//     the evidence mark and the part as two small readings at the head. Four thin corner marks frame the view, as in a finder.
//   · every graphic is light on dark glass, with round corners (the films before it had paper slips with square corners);
//   · two colours carry meaning. VERDIGRIS (the green of the corroded bronze) = what was read on the machine itself and the
//     thing a plate is about. BRONZE = what is ours or a model: a reckoning, a reconstruction, a drawn diagram.
//   · headings are set in a heavy sans, not in the serif of the five films before.
//   · the spine of the film is THE FIVE LENSES (lenses(), below): eye, rays, slices, model, gaps. A lens that the film has looked
//     through is filled and says in three words what it gave; the lens of the part that begins is ringed in verdigris.
//   · between two parts the screen goes to the dark of the room.
// What is NOT new: the engine (film/gen.mjs, film/fx.mjs), the place of the captions and of the plates, and the pictures
// themselves, which keep the series style (realistic documentary stills).
import { CLIPS } from "../script/script.mjs";

export const L = {
  paper: "#0a0e12", paper2: "#131a20", paperHi: "#f4f1e8", ink: "#f2efe6", ink2: "#cdc9be", dim: "rgba(242,239,230,0.7)", faint: "rgba(242,239,230,0.26)",
  red: "#5bd6bb", blue: "#eaae56", blueHi: "#f5c67c", wash: "rgba(234,174,86,0.18)", ochre: "#eaae56", coral: "#ff8566",
};
/** the plate zone (the place of the plates is that of the films before; the picture itself fills the screen) */
export const WIN = { x: 60, y: 92, w: 1800, h: 800 };
/** the dark of the room: the ground of the cards, the title and the end */
export const PAPER = `background-color: ${L.paper}; background-image: radial-gradient(ellipse at 50% 26%, rgba(46,78,74,0.5) 0%, rgba(10,14,18,0) 68%);`;
/** dark glass: a text or a label laid over the picture */
export const SLIP = `background: rgba(9,12,16,0.86); border: 1.5px solid rgba(242,239,230,0.44); border-radius: 14px; box-shadow: 0 16px 44px rgba(0,0,0,0.55);`;
/** bronze glass: what is ours */
export const OURS = `background: rgba(28,20,8,0.9); border: 1.5px solid rgba(234,174,86,0.88); border-radius: 14px; box-shadow: 0 16px 44px rgba(0,0,0,0.55);`;

/** rough width of a Tamil text in em (EP44's estimate; the faces of this film are a little narrower, so it errs on the safe side) */
export function tw(s, serif = false) {
  let n = 0;
  for (const ch of s) { const c = ch.codePointAt(0);
    if (c >= 0x0b85 && c <= 0x0bb9) n += 1; else if (c === 0x0bbe) n += 0.55; else if (c === 0x0bc6 || c === 0x0bc7) n += 0.75; else if (c === 0x0bc8) n += 0.85;
    else if (c >= 0x0bca && c <= 0x0bcc) n += 1.35; else if (c === 0x0bc1 || c === 0x0bc2) n += 0.3; else if (c >= 0x0bbf && c <= 0x0bcd) n += 0.08;
    else if (ch === " ") n += 0.32; else if (/[0-9]/.test(ch)) n += 0.52; else if (/[.,;:·'’]/.test(ch)) n += 0.3; else n += 0.6; }
  return n * (serif ? 1.12 : 1.0);
}

import { readFileSync, existsSync } from "node:fs";
const TWP = new URL("../tools/textw.json", import.meta.url), TW = existsSync(TWP) ? JSON.parse(readFileSync(TWP, "utf8")) : {};
/** largest font size (px, at most cap) at which the text, set in Anek Tamil of that weight, is no wider than maxPx.
 *  Real widths from tools/measure.mjs (tools/textw.json); a text not measured falls back on the rough count, with a margin. */
/** a heading broken into two lines near its middle, at a space */
export const halves = (t) => { const w = t.split(" "); let best = [t, ""], d = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "); if (Math.abs(a.length - b.length) < d) { d = Math.abs(a.length - b.length); best = [a, b]; } } return best; };
export function fit(text, weight, maxPx, cap) { const w = TW[weight + "|" + text]; return Math.min(cap, Math.floor(w ? (maxPx / w) * 100 * 0.98 : maxPx / (1.3 * tw(text)))); }
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
/** what each lens gave, in a few words (every word is said by the voice in that part) */
export const GAVE = ["சில சக்கரங்கள், சில சொற்கள்", "பல் எண்ணிக்கை: 127", "30 சக்கரம் · உள்ள எழுத்து", "69 சக்கரம்: 30 கையில, 39 கணக்குல", "நாலு கேள்வி"];
/** The spine. `upto` = number of the part that begins (1–5; 0 = nothing yet); `all` = everything said (the end card).
 *  The row of the part that begins is the element `${id}-now` (revealed by the caller). → { html, css, n } for a block of width w at (x, y). */
export function lenses(id, { x, y, w, upto, all = false }) {
  const parts = CLIPS.filter((c) => c.title), n = parts.length, done = all ? n : Math.max(0, Math.min(n, upto - 1));
  const rows = parts.map((c, k) => { const st = all || k + 1 < upto ? "done" : k + 1 === upto ? "now" : "todo";
    return `<div class="ln-r ln-${st}"${st === "now" ? ` id="${id}-now"` : ""}><span class="ln-o"><b>${k + 1}</b></span><span class="ln-t"><b>${esc(c.kind)}</b><i>${st === "done" ? esc(GAVE[k]) : st === "now" ? esc(c.yr) : ""}</i></span></div>`; }).join("");
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; }
    #${id} .ln-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 10px; border-bottom: 2px solid ${L.faint}; font: 700 30px/1.4 "NK Anek Tamil", sans-serif; letter-spacing: 0.1em; color: ${L.dim}; white-space: nowrap; }
    #${id} .ln-head i { font-style: normal; font-weight: 500; letter-spacing: 0.04em; font-variant-numeric: lining-nums; }
    #${id} .ln-r { display: flex; align-items: center; gap: 28px; height: 118px; border-bottom: 1.5px solid rgba(242,239,230,0.14); white-space: nowrap; }
    #${id} .ln-o { flex: 0 0 76px; width: 76px; height: 76px; box-sizing: border-box; border-radius: 50%; border: 3px solid ${L.faint}; display: flex; align-items: center; justify-content: center; }
    #${id} .ln-o b { font: 700 34px/1 "NK Anek Tamil", sans-serif; font-variant-numeric: lining-nums; color: ${L.faint}; }
    #${id} .ln-t { display: flex; flex-direction: column; }
    #${id} .ln-t b { font: 700 44px/1.25 "NK Anek Tamil", sans-serif; color: ${L.faint}; }
    #${id} .ln-t i { font: 500 28px/1.35 "NK Anek Tamil", sans-serif; font-style: normal; font-variant-numeric: lining-nums; color: ${L.dim}; }
    #${id} .ln-done .ln-o { background: ${L.ink2}; border-color: ${L.ink2}; } #${id} .ln-done .ln-o b { color: ${L.paper}; } #${id} .ln-done .ln-t b { color: ${L.ink2}; }
    #${id} .ln-now .ln-o { border: 5px solid ${L.red}; box-shadow: 0 0 0 9px rgba(91,214,187,0.16), 0 0 34px rgba(91,214,187,0.45); } #${id} .ln-now .ln-o b { color: ${L.red}; }
    #${id} .ln-now .ln-t b { color: ${L.ink}; font-size: 54px; } #${id} .ln-now .ln-t i { color: ${L.red}; }`;
  const html = `<div id="${id}"><div class="ln-head"><span>ஒரு இயந்திரம் · நாலு பார்வை</span><i>${done} / ${n}</i></div>${rows}</div>`;
  return { html, css, n };
}
export const sheet = lenses;
