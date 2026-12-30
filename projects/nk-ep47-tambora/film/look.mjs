// EP47: the look of the film, "the weather register" (asked for by the user: the biggest change of this film is the look).
// EP39–EP45 were dark, lamp-lit plates; EP46 was clay and lapis on a dark wall. This film is LIGHT: a page of rag paper.
//   · the picture is a print set into the page (a window of 1800 × 800 px with a plate mark), the page shows on all four sides;
//   · the running head stands in the top margin (the evidence mark on the left, the part of the case on the right);
//   · the spoken words are printed in ink in the bottom margin, not laid over the picture;
//   · a full plate does not darken the picture: the print fades to a ghost and the plate is set in ink on the page;
//   · ink (blue-black) is what the record says; a paper slip with serif type is a text of the time; blue pencil is what is ours;
//     vermilion is kept for the cause (the mountain) and for the figure a plate is about;
//   · between two parts the film turns to blank paper, not to black. No film grain, no flicker, no vignette.
// The spine of the film is the case sheet (sheet(), below): six ruled rows, one per part; a row is written when its part begins.
import { CLIPS } from "../script/script.mjs";

export const L = {
  paper: "#ece5d6", paper2: "#e2d9c6", paperHi: "#f7f2e7", ink: "#1b2730", ink2: "#3a4954", dim: "rgba(27,39,48,0.62)", faint: "rgba(27,39,48,0.3)",
  red: "#b5391b", blue: "#235f7c", blueHi: "#7fb0c4", wash: "#d9e4e6", ochre: "#a87a22",
};
/** the picture window inside the page */
export const WIN = { x: 60, y: 92, w: 1800, h: 800 };
const FIBRE = `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='480' height='480'><filter id='f' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.035 0.6' numOctaves='2' seed='7'/><feColorMatrix values='0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.16  0 0 0 0.16 -0.03'/></filter><rect width='480' height='480' filter='url(#f)'/></svg>`)}")`;
/** the page: cold cream rag paper with faint laid fibres (a CSS background) */
export const PAPER = `background-color: ${L.paper}; background-image: radial-gradient(ellipse at 20% 14%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 55%), radial-gradient(ellipse at 86% 92%, rgba(150,128,84,0.2) 0%, rgba(150,128,84,0) 60%), ${FIBRE};`;
/** a paper slip laid on the print: a text of the time, or a label */
export const SLIP = `background: linear-gradient(176deg, #faf6ec 0%, #f0e9d9 100%); border: 1.5px solid rgba(27,39,48,0.5); box-shadow: 0 16px 36px rgba(27,39,48,0.3), 0 2px 5px rgba(27,39,48,0.22);`;
/** blue pencil: what is ours */
export const OURS = `background: linear-gradient(176deg, #e6eef0 0%, ${L.wash} 100%); border: 1.5px solid rgba(35,95,124,0.6); box-shadow: 0 16px 36px rgba(27,39,48,0.3), 0 2px 5px rgba(27,39,48,0.22);`;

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
/** The case sheet. `upto` = number of the part being opened (1–6); rows before it are written and ticked, its own row is written
 *  now (id `${id}-now`, revealed by the caller), rows after it are ruled and empty: the sheet never names a part before its turn.
 *  → { html, css } for a block of width w at (x, y). */
export function sheet(id, { x, y, w, upto, rowH = 92, all = false }) {
  const parts = CLIPS.filter((c) => c.title), n = parts.length;
  let rows = ""; const KW = 150; // the column of the part's place in the case; the title takes a size that fits the rest of the row
  parts.forEach((c, k) => {
    const no = k + 1, st = all || no < upto ? "done" : no === upto ? "now" : "todo";
    rows += `<div class="sh-row sh-${st}"${st === "now" ? ` id="${id}-now"` : ""}><span class="sh-no">${no}</span>${st === "todo" ? "" : `<span class="sh-kind">${esc(c.kind)}</span><span class="sh-t" style="font-size: ${Math.max(26, Math.min(36, Math.floor((w - 44 - 18 - KW - 18 - 44) / (1.0 * tw(c.title)))))}px">${esc(c.title)}</span>`}${st === "done" ? `<svg class="sh-tick" width="30" height="30" viewBox="0 0 30 30"><path d="M5 16L12 24L26 6" fill="none" stroke="${L.blue}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ""}</div>`;
  });
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; }
    #${id} .sh-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 10px; border-bottom: 3px solid ${L.ink}; font: 600 30px/1.4 "NK Anek Tamil", sans-serif; letter-spacing: 0.06em; color: ${L.ink}; white-space: nowrap; }
    #${id} .sh-head b { font: 600 46px/1 "NK Cormorant", serif; letter-spacing: 0.02em; }
    #${id} .sh-row { position: relative; display: flex; align-items: baseline; gap: 18px; height: ${rowH}px; box-sizing: border-box; padding-top: ${Math.round(rowH * 0.2)}px; border-bottom: 1.5px solid ${L.faint}; white-space: nowrap; }
    #${id} .sh-no { flex: none; width: 44px; font: 600 40px/1.3 "NK Cormorant", serif; color: ${L.dim}; }
    #${id} .sh-kind { flex: none; width: ${KW}px; font: 600 26px/1.5 "NK Anek Tamil", sans-serif; letter-spacing: 0.03em; color: ${L.blue}; }
    #${id} .sh-t { font: 400 36px/1.5 "NK Tiro Tamil", "NK Serif Tamil", serif; color: ${L.ink}; }
    #${id} .sh-done .sh-t { color: ${L.ink2}; }
    #${id} .sh-now .sh-no, #${id} .sh-now .sh-kind { color: ${L.red}; }
    #${id} .sh-now .sh-t { font-weight: 400; color: ${L.ink}; }
    #${id} .sh-tick { position: absolute; right: 4px; top: ${Math.round(rowH * 0.34)}px; }`;
  const html = `<div id="${id}"><div class="sh-head"><span>நோய்க் குறிப்பு</span><span>வருஷம் <b>1816</b></span></div>${rows}</div>`;
  return { html, css, n };
}
