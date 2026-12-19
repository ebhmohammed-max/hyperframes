// EP48: the look of the film, "the evidence table" (asked for by the user: a different screen design; the pictures keep the series style).
// EP47 was LIGHT (a page of rag paper, ink, a case sheet). This film is DARK and COLD: a forensic table under a lamp.
//   · the ground is a dark slate cutting mat with a faint measuring grid; the picture stands in a window ruled in ice blue,
//     with four corner marks like a photograph laid on the table for measuring;
//   · chalk white is what was measured on the body; ice blue is ours (what we worked out, what we explain);
//     ember orange is kept for the clock (the reading of the part) and for the figure a plate is about; copper for the axe;
//   · a label is a dark evidence tag with a light rule, not a paper slip;
//   · the spine of the film is THE CLOCK (clock(), below; it takes the place of EP47's case sheet): one tick per part on a
//     vertical time axis, each with its reading (0, −2 மணி, −33 மணி … +5,300 வருஷம்). A part card shows the clock with the
//     new reading written in; the running head keeps the reading on screen for the whole part;
//   · between two parts the film turns to the empty table, not to paper and not to black.
import { CLIPS } from "../script/script.mjs";

export const L = {
  paper: "#0c1317", paper2: "#131d23", paperHi: "#1c2a32", ink: "#e9eff1", ink2: "#b7c5cb", dim: "rgba(233,239,241,0.62)", faint: "rgba(233,239,241,0.26)",
  red: "#f07a48", blue: "#7cc4dc", blueHi: "#bfe4f0", wash: "#15303b", ochre: "#d8a94a",
};
/** the picture window on the table */
export const WIN = { x: 60, y: 92, w: 1800, h: 800 };
/** the table: dark slate with a faint measuring grid of 60 px and a pool of lamp light (a CSS background) */
export const PAPER = `background-color: ${L.paper}; background-image: linear-gradient(rgba(124,196,220,0.06) 1px, rgba(0,0,0,0) 1px), linear-gradient(90deg, rgba(124,196,220,0.06) 1px, rgba(0,0,0,0) 1px), radial-gradient(ellipse at 50% 38%, rgba(46,70,84,0.5) 0%, rgba(12,19,23,0) 68%); background-size: 60px 60px, 60px 60px, 100% 100%;`;
/** an evidence tag laid on the picture: a text or a label */
export const SLIP = `background: linear-gradient(176deg, #1f2e37 0%, #141f26 100%); border: 1.5px solid rgba(233,239,241,0.55); box-shadow: 0 16px 36px rgba(0,0,0,0.55), 0 2px 5px rgba(0,0,0,0.4);`;
/** ice blue: what is ours */
export const OURS = `background: linear-gradient(176deg, #17343f 0%, #0f242d 100%); border: 1.5px solid rgba(124,196,220,0.7); box-shadow: 0 16px 36px rgba(0,0,0,0.55), 0 2px 5px rgba(0,0,0,0.4);`;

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
/** The clock. `upto` = number of the part being opened (1–10); ticks before it carry their reading and title, its own tick is written
 *  now (id `${id}-now`, revealed by the caller), ticks after it are bare: the clock never names a part before its turn.
 *  → { html, css } for a block of width w at (x, y). (Exported as sheet() too: the card and the end card call it by that name.) */
export function clock(id, { x, y, w, upto, rowH = 57, all = false }) {
  const parts = CLIPS.filter((c) => c.title), n = parts.length, KW = 232, AX = 22;
  let rows = "";
  parts.forEach((c, k) => {
    const no = k + 1, st = all || no < upto ? "done" : no === upto ? "now" : "todo";
    const fs = Math.min(31, Math.floor((w - AX - 34 - KW - 20) / (1.12 * tw(c.title))));
    rows += `<div class="ck-row ck-${st}"${st === "now" ? ` id="${id}-now"` : ""}><span class="ck-tick"></span>${st === "todo" ? "" : `<span class="ck-kind">${esc(c.kind)}</span><span class="ck-t" style="font-size: ${fs}px">${esc(c.title)}</span>`}</div>`;
  });
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; }
    #${id} .ck-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px; border-bottom: 2px solid ${L.blue}; font: 600 28px/1.4 "NK Anek Tamil", sans-serif; letter-spacing: 0.08em; color: ${L.blue}; white-space: nowrap; }
    #${id} .ck-head i { font-style: normal; color: ${L.dim}; letter-spacing: 0.04em; }
    #${id} .ck-body { position: relative; padding-top: 6px; }
    #${id} .ck-axis { position: absolute; left: ${AX}px; top: 0; width: 2px; height: ${n * rowH + 6}px; background: ${L.faint}; }
    #${id} .ck-row { position: relative; display: flex; align-items: center; height: ${rowH}px; padding-left: ${AX + 34}px; white-space: nowrap; }
    #${id} .ck-tick { position: absolute; left: ${AX - 8}px; top: ${Math.round(rowH / 2) - 1}px; width: 18px; height: 2px; background: ${L.dim}; }
    #${id} .ck-kind { flex: none; width: ${KW}px; font: 600 27px/1.3 "NK Anek Tamil", sans-serif; letter-spacing: 0.02em; color: ${L.blue}; font-variant-numeric: lining-nums tabular-nums; }
    #${id} .ck-t { font: 400 31px/1.3 "NK Tiro Tamil", "NK Serif Tamil", serif; color: ${L.ink2}; }
    #${id} .ck-now .ck-kind { color: ${L.red}; }
    #${id} .ck-now .ck-t { color: ${L.ink}; }
    #${id} .ck-now .ck-tick { left: ${AX - 13}px; top: ${Math.round(rowH / 2) - 7}px; width: 14px; height: 14px; border-radius: 50%; background: ${L.red}; box-shadow: 0 0 0 5px rgba(240,122,72,0.22); }
    #${id} .ck-done .ck-tick { background: ${L.blue}; }`;
  const html = `<div id="${id}"><div class="ck-head"><span>கடிகாரம்</span><i>தடயம் தடயமாக, பின்னோக்கி</i></div><div class="ck-body"><div class="ck-axis"></div>${rows}</div></div>`;
  return { html, css, n };
}
export const sheet = clock;
