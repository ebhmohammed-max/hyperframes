// EP41 drawings made in code (nothing here is generated): the long section of the cave as a schematic with the seven stations of
// the walk, and the cross-section of the passage at a station drawn to scale beside the vimana of the Big Temple at Thanjavur.
// Figures: Limbert and others 2016 (FACT_SHEET.md). The long section is a SCHEMATIC: the order of things along the walk is right,
// the distances and heights are not to scale, and every card that shows it says so.
export const VIM = 66; // m, the vimana (216 ft as usually given)
export const COL = { rock: "#544a3c", rock2: "#3a3329", void: "#07090a", line: "#e9edf2", sky: "#9fd0e8", moss: "#a9d18e", lamp: "#f2b84b", river: "#5fb3d9", dim: "rgba(233,237,242,0.55)" };
export const SX = [44, 130, 270, 450, 660, 868, 962]; // x of the seven stations on the 1000-wide schematic
const SURF = "0,132 38,130 52,62 80,44 200,36 330,44 450,38 560,46 660,40 800,34 900,46 950,62 1000,72";
const VOID = "M 38 119 L 52 117 L 95 100 L 180 104 L 270 84 L 380 92 L 435 95 L 435 20 L 465 20 L 465 95 L 560 98 L 632 92 L 632 20 L 688 20 L 688 92 L 780 96 L 870 74 L 930 66 L 990 56 L 990 72 L 940 124 L 885 128 L 880 180 L 62 180 L 38 130 Z";

/** Long section, 1000 x 236 units. now = station 1..7 (0 = none lit); p = id prefix. Elements: #p-st{k} station marks, #p-now the lit ring. */
export function longSection(p, now = 0, { river = true, trees = true, cloud = false } = {}) {
  const st = SX.map((x, k) => {
    const n = k + 1, on = n === now, done = n < now;
    return `<line x1="${x}" y1="${n === 1 ? 134 : n === 7 ? 78 : 184}" x2="${x}" y2="204" stroke="${on ? COL.lamp : COL.dim}" stroke-width="1.5" stroke-dasharray="3 4"/>` +
      `<g id="${p}-st${n}"><circle cx="${x}" cy="218" r="${on ? 15 : 12}" fill="${on ? COL.lamp : done ? "rgba(233,237,242,0.5)" : "none"}" stroke="${on ? COL.lamp : COL.dim}" stroke-width="2"/>` +
      `<text x="${x}" y="225" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="${on ? 21 : 18}" fill="${on || done ? "#0a0c0d" : COL.line}">${n}</text></g>`;
  }).join("");
  const walker = now ? `<circle id="${p}-now" cx="${SX[now - 1]}" cy="${now === 1 ? 124 : now === 7 ? 66 : now === 6 ? 172 : now === 4 ? 146 : now === 5 ? 134 : 172}" r="7" fill="${COL.lamp}"/>` : "";
  return `<svg id="${p}" viewBox="0 0 1000 236" width="100%" height="100%" style="overflow: visible">
  <defs><clipPath id="${p}-cl"><polygon points="${SURF} 1000,200 0,200"/></clipPath>
    <linearGradient id="${p}-sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${COL.sky}" stop-opacity="0.95"/><stop offset="0.45" stop-color="${COL.sky}" stop-opacity="0.5"/><stop offset="1" stop-color="${COL.sky}" stop-opacity="0"/></linearGradient>
    <linearGradient id="${p}-rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${COL.rock}"/><stop offset="1" stop-color="${COL.rock2}"/></linearGradient></defs>
  <polygon points="${SURF} 1000,200 0,200" fill="url(#${p}-rk)"/>
  <g clip-path="url(#${p}-cl)"><path d="${VOID}" fill="${COL.void}"/>
    <polygon points="435,20 465,20 500,180 400,180" fill="url(#${p}-sk)" opacity="0.55"/><polygon points="632,20 688,20 730,180 590,180" fill="url(#${p}-sk)" opacity="0.6"/></g>
  <polyline points="${SURF}" fill="none" stroke="${COL.moss}" stroke-width="4" stroke-linejoin="round"/>
  <polygon points="408,180 450,152 492,180" fill="${COL.rock}"/><polygon points="604,180 660,140 716,180" fill="${COL.rock}"/>
  ${trees ? `<g id="${p}-trees">` + [636, 648, 660, 672, 684].map((x, i) => `<line x1="${x}" y1="${148 + Math.abs(x - 660) * 0.7}" x2="${x}" y2="${134 + Math.abs(x - 660) * 0.7}" stroke="${COL.moss}" stroke-width="2"/><circle cx="${x}" cy="${131 + Math.abs(x - 660) * 0.7}" r="${i % 2 ? 5 : 6}" fill="${COL.moss}"/>`).join("") + "</g>" : ""}
  ${cloud ? `<g id="${p}-cloud">${[[428, 118, 26, 10], [452, 110, 30, 12], [476, 119, 24, 9], [446, 124, 34, 9]].map(([x, y, a_, b_]) => `<ellipse cx="${x}" cy="${y}" rx="${a_}" ry="${b_}" fill="#ffffff" opacity="0.82"/>`).join("")}</g>` : ""}
  ${river ? `<g id="${p}-riv"><path d="M 96 177 L 396 177" fill="none" stroke="${COL.river}" stroke-width="3.5" stroke-linecap="round"/><path d="M 396 177 Q 418 178 424 198" fill="none" stroke="${COL.river}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/></g>` : ""}
  ${st}${walker}
</svg>`;
}

const vim = (s, x, y0, col, id = "") => { // the vimana as a plain stepped silhouette, 66 m high on a base about 30 m wide
  const P = [[-15, 0], [-15, -16], [-13, -16], [-11.5, -23], [-12.5, -23], [-10, -31], [-11, -31], [-8.5, -39], [-9.5, -39], [-7, -47], [-8, -47], [-5.5, -55], [-6.5, -55], [-5, -58], [-5.5, -60], [-3, -63.5], [0, -66]];
  const pts = [...P, ...P.slice(0, -1).reverse().map(([a, b]) => [-a, b])].map(([a, b]) => `${(x + a * s).toFixed(1)},${(y0 + b * s).toFixed(1)}`).join(" ");
  return `<polygon ${id ? `id="${id}" ` : ""}points="${pts}" fill="${col}"/>`;
};

/** Cross-section to scale. s = px per metre; cx, y0 = centre and floor line; h, w in metres (w null: height only); open = a collapse
 *  open to the sky; opt: { vim: n vimanas stacked beside (default 1), wall: m, stal: m, trees: m, p: id prefix }.
 *  Returns { svg, top } (svg = inner elements with ids p-sec, p-v0.., p-wall, p-stal, p-tr; top = y of the highest point). */
export function section({ s, cx, y0, h, w, open = false, p = "s", nv = 1, wall = 0, stal = 0, trees = 0 }) {
  const H = h * s, W = (w || 40) * s, xl = cx - W / 2, xr = cx + W / 2, f = (n) => n.toFixed(1);
  let o = "";
  if (!w) o += `<g id="${p}-sec"><line x1="${f(cx)}" y1="${f(y0)}" x2="${f(cx)}" y2="${f(y0 - H)}" stroke="${COL.line}" stroke-width="3"/><line x1="${f(cx - 18)}" y1="${f(y0 - H)}" x2="${f(cx + 18)}" y2="${f(y0 - H)}" stroke="${COL.line}" stroke-width="3"/></g>`;
  else if (open) o += `<g id="${p}-sec"><defs><linearGradient id="${p}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${COL.sky}" stop-opacity="0.55"/><stop offset="1" stop-color="${COL.sky}" stop-opacity="0.04"/></linearGradient></defs>
    <rect x="${f(xl)}" y="${f(y0 - H)}" width="${f(W)}" height="${f(H)}" fill="url(#${p}-g)"/>
    <path d="M ${f(xl - 60)} ${f(y0 - H)} L ${f(xl)} ${f(y0 - H)} L ${f(xl)} ${f(y0)} L ${f(xr)} ${f(y0)} L ${f(xr)} ${f(y0 - H)} L ${f(xr + 60)} ${f(y0 - H)}" fill="none" stroke="${COL.line}" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="${f(xl - 60)}" y1="${f(y0 - H)}" x2="${f(xl)}" y2="${f(y0 - H)}" stroke="${COL.moss}" stroke-width="6"/><line x1="${f(xr)}" y1="${f(y0 - H)}" x2="${f(xr + 60)}" y2="${f(y0 - H)}" stroke="${COL.moss}" stroke-width="6"/></g>`;
  else o += `<g id="${p}-sec"><path d="M ${f(xl)} ${f(y0)} L ${f(xl)} ${f(y0 - H * 0.5)} Q ${f(xl)} ${f(y0 - H)} ${f(cx)} ${f(y0 - H)} Q ${f(xr)} ${f(y0 - H)} ${f(xr)} ${f(y0 - H * 0.5)} L ${f(xr)} ${f(y0)} Z" fill="${COL.void}" stroke="${COL.line}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
  if (trees) o += `<g id="${p}-tr">${[-0.3, -0.12, 0.05, 0.22, 0.36].map((k, i) => { const x = cx + k * W, t = trees * s * (0.82 + 0.18 * ((i * 7) % 3) / 2); return `<line x1="${f(x)}" y1="${f(y0)}" x2="${f(x)}" y2="${f(y0 - t)}" stroke="${COL.moss}" stroke-width="3"/><ellipse cx="${f(x)}" cy="${f(y0 - t)}" rx="${f(t * 0.28)}" ry="${f(t * 0.34)}" fill="${COL.moss}"/>`; }).join("")}</g>`;
  if (stal) o += `<path id="${p}-stal" d="M ${f(cx + W * 0.18)} ${f(y0)} L ${f(cx + W * 0.22)} ${f(y0 - stal * s * 0.6)} L ${f(cx + W * 0.25)} ${f(y0 - stal * s)} L ${f(cx + W * 0.29)} ${f(y0 - stal * s * 0.55)} L ${f(cx + W * 0.34)} ${f(y0)} Z" fill="#cdbf9f"/>`;
  if (wall) o += `<rect id="${p}-wall" x="${f(cx + 40)}" y="${f(y0 - wall * s)}" width="${f(46)}" height="${f(wall * s)}" fill="#b39a72"/>`;
  const vx = !w ? cx - 70 : h < VIM * 1.15 ? xl - 15 * s - 46 : open ? cx : cx - W * 0.2; // a passage lower than the vimana has it standing outside, on the left
  for (let k = 0; k < nv; k++) o += vim(s, vx, y0 - k * VIM * s, k ? "rgba(242,184,75,0.6)" : COL.lamp, `${p}-v${k}`);
  o += `<line x1="${f(xl - (open ? 60 : 30))}" y1="${f(y0)}" x2="${f(xr + (open ? 60 : 30))}" y2="${f(y0)}" stroke="${COL.dim}" stroke-width="2"/>`;
  return { svg: o, top: y0 - H, xl, xr, vx };
}
