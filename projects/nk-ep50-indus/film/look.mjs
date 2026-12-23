// EP50: the look of the film, "the weighing room" (the user asked for different things; the pictures keep the series style).
// EP47 was LIGHT (rag paper, ink). EP48 was DARK and COLD (slate, a measuring grid, ice blue). EP49 was DARK and WARM (umber, brass).
// This film is DARK GREEN: the felt of a tent wall at night, bone white, cinnabar.
//   · the ground is a deep bottle green with a soft light from above and a faint vertical weave; the picture stands in a window
//     with a cinnabar hairline;
//   · bone white is what is on record; CINNABAR is the weight (the figure a plate is about, the stone being weighed);
//     wheat gold is ours (what we read, what we judge);
//   · a label is a dark green tag with square corners;
//   · the spine of the film is THE BALANCE (balance(), below; it takes the place of EP49's key ring). The left pan takes the
//     claim of the title (fear); the right pan takes the reasons the old texts give. A stone that has been weighed is drawn
//     solid, its height is its weight, and the beam tilts by the sum; a stone with no weight stays an empty outline; the
//     stone of the part that begins is a cinnabar outline: its weight is not known yet. A stone not yet reached is not drawn:
//     the balance never names a part before its turn.
//     The weights (0, 1, 2, 3) are OUR judgement, said as such in the film (tag O); they are not a measurement.
//   · between two parts the film turns to the empty ground.
// What is NOT new: the engine (film/gen.mjs, film/fx.mjs), the place of the window, of the captions and of the plates.
import { CLIPS } from "../script/script.mjs";

export const L = {
  paper: "#0c1512", paper2: "#13201b", paperHi: "#1f322b", ink: "#f0eadb", ink2: "#c4cbbc", dim: "rgba(240,234,219,0.62)", faint: "rgba(240,234,219,0.26)",
  red: "#f0733f", blue: "#e3c770", blueHi: "#f3e6b4", wash: "#3a3418", ochre: "#b9a17c",
};
/** the picture window */
export const WIN = { x: 60, y: 92, w: 1800, h: 800 };
/** the ground: bottle green, a soft light from above, a very faint vertical weave (a CSS background) */
export const PAPER = `background-color: ${L.paper}; background-image: radial-gradient(ellipse at 50% 30%, rgba(58,96,80,0.38) 0%, rgba(12,21,18,0) 68%), repeating-linear-gradient(90deg, rgba(240,234,219,0.018) 0px, rgba(240,234,219,0.018) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 9px); background-size: 100% 100%, 100% 100%;`;
/** a dark green tag laid on the picture: a text or a label */
export const SLIP = `background: linear-gradient(176deg, #22382f 0%, #14231e 100%); border: 1.5px solid rgba(240,234,219,0.5); border-radius: 3px; box-shadow: 0 16px 36px rgba(0,0,0,0.55), 0 2px 5px rgba(0,0,0,0.4);`;
/** wheat gold: what is ours */
export const OURS = `background: linear-gradient(176deg, #3d3619 0%, #27220f 100%); border: 1.5px solid rgba(227,199,112,0.7); border-radius: 3px; box-shadow: 0 16px 36px rgba(0,0,0,0.55), 0 2px 5px rgba(0,0,0,0.4);`;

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
/** height of a stone by its weight (0 = no weight: an empty outline) */
const SH = [40, 38, 50, 64], SW = 178, GAP = 5, DEG = 0.9;
/** The balance. `upto` = number of the stone being weighed (1–6; 0 = nothing yet). Stones before it are drawn as weighed (solid,
 *  height by weight; no weight = a dim dashed outline); its own stone is a cinnabar outline (group id `${id}-now`, revealed by the
 *  caller); stones after it are not drawn. `all` = every stone weighed (the end card). The beam tilts by the sum of the weighed
 *  stones only. The arm (beam, strings, pans, stones) is the group `${id}-arm`.
 *  → { html, css, n } for a block of width w at (x, y). (Exported as sheet(), ring() and clock() too: the engine calls it by those names.) */
export function balance(id, { x, y, w, upto, all = false }) {
  const parts = CLIPS.filter((c) => c.title), n = parts.length, W = 720, H = 540, PX = 360, PY = 64, B = 250, HS = 300;
  const st = (k) => (all || k + 1 < upto ? "done" : k + 1 === upto ? "now" : "todo");
  let wl = 0, wr = 0;
  parts.forEach((c, k) => { if (st(k) === "done") { if (c.side === "l") wl += c.wt; else wr += c.wt; } });
  const th = ((wr - wl) * DEG * Math.PI) / 180, ex = B * Math.cos(th), ey = B * Math.sin(th);
  const pan = (sx, sy, side) => {
    const py = sy + HS; let g = `<path d="M${sx} ${sy}L${sx - 108} ${py}M${sx} ${sy}L${sx + 108} ${py}" fill="none" stroke="${L.ink2}" stroke-width="1.6" opacity="0.7"/>`;
    g += `<path d="M${sx - 122} ${py}Q${sx} ${py + 30} ${sx + 122} ${py}Z" fill="${L.paperHi}" stroke="${L.ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
    let top = py - 3;
    parts.forEach((c, k) => {
      if ((c.side === "l" ? "l" : "r") !== side || st(k) === "todo") return;
      const s_ = st(k), h = s_ === "now" ? 44 : SH[c.wt], y0 = top - h, lab = esc(c.kind), ty = y0 + h / 2 + 9;
      if (s_ === "now") g += `<g id="${id}-now"><rect x="${sx - SW / 2}" y="${y0}" width="${SW}" height="${h}" rx="5" fill="${L.paper}" stroke="${L.red}" stroke-width="3" stroke-dasharray="9 6"/><text x="${sx}" y="${ty}" text-anchor="middle" class="bl-s" fill="${L.red}">${lab}</text></g>`;
      else if (!c.wt) g += `<rect x="${sx - SW / 2}" y="${y0}" width="${SW}" height="${h}" rx="5" fill="${L.paper}" stroke="${L.ink2}" stroke-width="2" stroke-dasharray="5 6" opacity="0.8"/><text x="${sx}" y="${ty}" text-anchor="middle" class="bl-s" fill="${L.ink2}" opacity="0.85">${lab}</text>`;
      else g += `<rect x="${sx - SW / 2}" y="${y0}" width="${SW}" height="${h}" rx="5" fill="${c.wt === 3 ? L.red : L.ink}" opacity="${c.wt === 3 ? 1 : 0.62 + 0.16 * c.wt}"/><text x="${sx}" y="${ty}" text-anchor="middle" class="bl-s" fill="${L.paper}">${lab}</text>`;
      top = y0 - GAP;
    });
    return g;
  };
  const lx = PX - ex, ly = PY - ey, rx = PX + ex, ry = PY + ey;
  let svg = `<path d="M${PX} ${PY}V${H - 40}" stroke="${L.ink2}" stroke-width="7" stroke-linecap="round"/><path d="M${PX - 86} ${H - 34}H${PX + 86}" stroke="${L.ink2}" stroke-width="9" stroke-linecap="round"/>`;
  svg += `<g id="${id}-arm">${pan(lx, ly, "l")}${pan(rx, ry, "r")}<path d="M${lx.toFixed(1)} ${ly.toFixed(1)}L${rx.toFixed(1)} ${ry.toFixed(1)}" stroke="${L.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="6" fill="${L.ink}"/><circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="6" fill="${L.ink}"/></g>`;
  svg += `<circle cx="${PX}" cy="${PY}" r="13" fill="${L.paper}" stroke="${L.red}" stroke-width="4"/>`;
  svg += `<text x="${PX - B}" y="${H - 6}" text-anchor="middle" class="bl-c" fill="${L.red}">இணையம் சொல்றது</text><text x="${PX + B}" y="${H - 6}" text-anchor="middle" class="bl-c" fill="${L.blue}">ஏடுகள் சொல்றது</text>`;
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; }
    #${id} .bl-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px; border-bottom: 2px solid ${L.red}; font: 600 28px/1.4 "NK Anek Tamil", sans-serif; letter-spacing: 0.08em; color: ${L.red}; white-space: nowrap; }
    #${id} .bl-head i { font-style: normal; color: ${L.dim}; letter-spacing: 0.04em; }
    #${id} svg { display: block; margin-top: 14px; overflow: visible; }
    #${id} .bl-s { font: 600 26px "NK Anek Tamil", sans-serif; }
    #${id} .bl-c { font: 600 25px "NK Anek Tamil", sans-serif; letter-spacing: 0.02em; }`;
  const html = `<div id="${id}"><div class="bl-head"><span>தராசு</span><i>${all ? n : Math.max(0, Math.min(n, upto - 1))} / ${n} எடை போட்டாச்சு</i></div><svg width="${w}" height="${Math.round((H * w) / W)}" viewBox="0 0 ${W} ${H}">${svg}</svg></div>`;
  return { html, css, n, pivot: [PX, PY] };
}
export const sheet = balance, ring = balance, clock = balance;
