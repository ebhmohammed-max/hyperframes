// EP49: the look of the film, "the key ring" (the user allowed a new screen design; the pictures keep the series style).
// EP47 was LIGHT (rag paper, ink). EP48 was DARK and COLD (a slate table, a measuring grid, ice blue, ember).
// This film is DARK and WARM: an archive room by lamplight.
//   · the ground is umber, with a pool of lamp light and no grid; the picture stands in a window with a brass hairline;
//   · ivory is what is on record; BRASS is the key (the figure a plate is about, the key of the part, everything that opened
//     something); verdigris green is ours (what we worked out, what we explain);
//   · a label is a dark leather tag with rounded corners;
//   · the spine of the film is THE KEY RING (ring(), below; it takes the place of EP48's clock): six rows, one per lock.
//     A row that has been told carries a brass key, its year, the key in two words and the matter; the row being opened is
//     written now; the rows to come show a closed lock and nothing else. The sixth row never gets a key: it keeps its lock.
//   · between two parts the film turns to the empty ground.
// What is NOT new: the engine (film/gen.mjs, film/fx.mjs), the place of the window, of the captions and of the plates.
import { CLIPS } from "../script/script.mjs";

export const L = {
  paper: "#17100a", paper2: "#21170e", paperHi: "#30231a", ink: "#f5ecd9", ink2: "#cdbfa3", dim: "rgba(245,236,217,0.62)", faint: "rgba(245,236,217,0.26)",
  red: "#eab54a", blue: "#78c9b2", blueHi: "#c2eadd", wash: "#17352e", ochre: "#cf8f5c",
};
/** the picture window */
export const WIN = { x: 60, y: 92, w: 1800, h: 800 };
/** the ground: umber, a pool of lamp light, a very faint weave (a CSS background) */
export const PAPER = `background-color: ${L.paper}; background-image: radial-gradient(ellipse at 50% 36%, rgba(124,86,40,0.42) 0%, rgba(23,16,10,0) 66%), repeating-linear-gradient(0deg, rgba(245,236,217,0.02) 0px, rgba(245,236,217,0.02) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 7px); background-size: 100% 100%, 100% 100%;`;
/** a leather tag laid on the picture: a text or a label */
export const SLIP = `background: linear-gradient(176deg, #35271a 0%, #231910 100%); border: 1.5px solid rgba(245,236,217,0.5); border-radius: 7px; box-shadow: 0 16px 36px rgba(0,0,0,0.55), 0 2px 5px rgba(0,0,0,0.4);`;
/** verdigris: what is ours */
export const OURS = `background: linear-gradient(176deg, #1c3b34 0%, #122722 100%); border: 1.5px solid rgba(120,201,178,0.7); border-radius: 7px; box-shadow: 0 16px 36px rgba(0,0,0,0.55), 0 2px 5px rgba(0,0,0,0.4);`;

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
/** a key, drawn: bow left, bit right (64 × 26) */
export const KEY = (c, w = 3.2) => `<svg class="kr-ic" width="64" height="26" viewBox="0 0 64 26"><circle cx="11" cy="13" r="8.2" fill="none" stroke="${c}" stroke-width="${w}"/><path d="M19.5 13H60M47 13V21.5M56 13V20" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/></svg>`;
/** a closed lock, drawn (64 × 26, the lock stands in the middle) */
export const LOCK = (c, w = 2.8) => `<svg class="kr-ic" width="64" height="26" viewBox="0 0 64 26"><rect x="22" y="11" width="20" height="14" rx="2.5" fill="none" stroke="${c}" stroke-width="${w}"/><path d="M26 11V7.5A6 6 0 0 1 38 7.5V11" fill="none" stroke="${c}" stroke-width="${w}"/><circle cx="32" cy="18" r="1.9" fill="${c}"/></svg>`;
/** The key ring. `upto` = number of the lock being opened (1–6). Rows before it carry a brass key, the year, the key in words and
 *  the matter; its own row is written now (id `${id}-now`, revealed by the caller); rows after it show a closed lock and nothing
 *  else: the ring never names a part before its turn. The last row (the lock without a key) keeps its lock even when told.
 *  → { html, css, n } for a block of width w at (x, y). (Exported as sheet() and clock() too: the engine calls it by those names.) */
export function ring(id, { x, y, w, upto, rowH = 86, all = false }) {
  const parts = CLIPS.filter((c) => c.title), n = parts.length, YW = 96, KW = 244, IC = 76;
  let rows = "";
  parts.forEach((c, k) => {
    const no = k + 1, st = all || no < upto ? "done" : no === upto ? "now" : "todo", open = no < n;
    const fs = Math.max(25, Math.min(31, Math.floor((w - IC - YW - KW - 8) / (1.08 * tw(c.stamp)))));
    rows += `<div class="kr-row kr-${st}${open ? "" : " kr-shut"}"${st === "now" ? ` id="${id}-now"` : ""}>${st === "todo" || !open ? LOCK(st === "todo" ? "rgba(245,236,217,0.4)" : L.ink) : KEY(L.red)}${st === "todo" ? "" : `<span class="kr-y">${esc(c.yr)}</span><span class="kr-k">${esc(c.kind)}</span><span class="kr-t" style="font-size: ${fs}px">${esc(c.stamp)}</span>`}</div>`;
  });
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; }
    #${id} .kr-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px; border-bottom: 2px solid ${L.red}; font: 600 28px/1.4 "NK Anek Tamil", sans-serif; letter-spacing: 0.08em; color: ${L.red}; white-space: nowrap; }
    #${id} .kr-head i { font-style: normal; color: ${L.dim}; letter-spacing: 0.04em; }
    #${id} .kr-body { padding-top: 10px; }
    #${id} .kr-row { display: flex; align-items: center; height: ${rowH}px; white-space: nowrap; border-bottom: 1px solid rgba(245,236,217,0.12); }
    #${id} .kr-ic { flex: none; width: 64px; margin-right: ${IC - 64}px; }
    #${id} .kr-y { flex: none; width: ${YW}px; font: 600 31px/1.3 "NK Anek Tamil", sans-serif; font-variant-numeric: lining-nums tabular-nums; color: ${L.ink2}; }
    #${id} .kr-k { flex: none; width: ${KW}px; font: 600 29px/1.3 "NK Anek Tamil", sans-serif; color: ${L.red}; }
    #${id} .kr-t { font: 400 31px/1.3 "NK Tiro Tamil", "NK Serif Tamil", serif; color: ${L.ink2}; }
    #${id} .kr-now .kr-y, #${id} .kr-now .kr-t { color: ${L.ink}; }
    #${id} .kr-shut .kr-k { color: ${L.ink}; }`;
  const html = `<div id="${id}"><div class="kr-head"><span>சாவிக் கொத்து</span><i>வருஷ வரிசையில</i></div><div class="kr-body">${rows}</div></div>`;
  return { html, css, n };
}
export const sheet = ring, clock = ring;
