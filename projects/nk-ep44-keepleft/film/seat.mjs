// EP44: three diagrams drawn in code, all seen from straight above.
//   seat    Peter Kincaid's explanation (FACT_SHEET.md, lines N05/2 and N05/3): where the driver sits decides which side he keeps.
//           The road runs up the frame, so that left on the road is left on the screen.
//   bridge  London Bridge under the Act of 1756: traffic leaving London keeps to the east side; the plan then turns until the
//           direction of travel points up, and the east side is seen to be the left.
//   clock   Sweden, 3 September 1967: 4:50 to 5:00, the cars change from the left lane to the right.
// Every builder: (id, p, at, a0, a1) → { html, js, snd }. `at(i)` is the film time of sentence i of the line.
import { r, esc } from "../kit/gen/lib.mjs";
import { T, tw } from "./road.mjs";

const WOOD = "#6a4a30", WOOD2 = "#8a6846", DARK = "#1c140d", HORSE = "#7b5a3d", CANVAS = "#ddd3ba";
const horse = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="40" fill="${HORSE}" stroke="${DARK}" stroke-width="2"/><ellipse cx="${x}" cy="${y - 46}" rx="9" ry="16" fill="${HORSE}" stroke="${DARK}" stroke-width="2"/>`;
const wheel = (x, y, h) => `<rect x="${x - 6}" y="${y - h / 2}" width="12" height="${h}" rx="4" fill="${DARK}" stroke="#3a2a1c" stroke-width="1.5"/>`;
/** A vehicle heading up the frame, its body centred near (0, 0). `en`: an English coach, a box seat across its front, one pair of horses.
 *  `us`: an American freight wagon under its canvas, no seat, two pairs of horses. `car`: a motor car of the 1960s. */
function vehicle(kind) {
  if (kind === "en") return wheel(-56, 94, 50) + wheel(56, 94, 50) + wheel(-54, 4, 38) + wheel(54, 4, 38) +
    `<rect x="-48" y="-20" width="96" height="142" rx="10" fill="${WOOD}" stroke="${DARK}" stroke-width="2.5"/><rect x="-36" y="-4" width="72" height="112" rx="6" fill="${WOOD2}" opacity="0.7"/>` +
    `<rect x="-46" y="-54" width="92" height="32" rx="5" fill="${WOOD2}" stroke="${DARK}" stroke-width="2.5"/><line x1="0" y1="-54" x2="0" y2="-150" stroke="${DARK}" stroke-width="5"/>` + horse(-25, -104) + horse(25, -104);
  if (kind === "us") return wheel(-58, 122, 56) + wheel(58, 122, 56) + wheel(-56, 16, 44) + wheel(56, 16, 44) +
    `<rect x="-50" y="-10" width="100" height="162" rx="16" fill="${CANVAS}" stroke="${DARK}" stroke-width="2.5"/>` + [20, 50, 80, 110, 136].map((y) => `<line x1="-50" y1="${y}" x2="50" y2="${y}" stroke="#a79b80" stroke-width="2.5"/>`).join("") +
    `<line x1="0" y1="-10" x2="0" y2="-214" stroke="${DARK}" stroke-width="5"/>` + horse(-25, -62) + horse(25, -62) + horse(-25, -164) + horse(25, -164);
  return `<rect x="-22" y="-44" width="44" height="88" rx="12" fill="#c9c4b6" stroke="${DARK}" stroke-width="2"/><rect x="-16" y="-20" width="32" height="34" rx="5" fill="#2b3340"/>`;
}
const SEAT = { // scale on the frame, how far the horses' heads and the tail reach from the centre, where the driver sits, the wheel he must clear (all in the vehicle's own measure)
  en: { s: 0.9, head: 166, tail: 122, mid: [0, -38], drv: [30, -38], wheelX: 56, wheelY: 4 },
  us: { s: 0.72, head: 226, tail: 152, mid: [-25, -62], drv: [-25, -62], wheelX: 56, wheelY: 16 },
};
const RC = 500, LANE = 108, RW = 222, RT = 112, RB = 800; // the road: centre, lane offset, half width, top, bottom

export function seatPlate(id, p, at, a0, a1) {
  const V = SEAT[p.who], side = p.who === "en" ? -1 : 1; // the side our vehicle keeps: −1 left, +1 right
  const ox = RC + side * LANE, oy = p.who === "en" ? 566 : 590, ex = RC - side * LANE, ey = p.who === "en" ? 322 : 306;
  const dx = r(ox + V.drv[0] * V.s), dy = r(oy + V.drv[1] * V.s), mx = r(ox + V.mid[0] * V.s), my = r(oy + V.mid[1] * V.s);
  const wx = r(ex + side * V.wheelX * V.s), wy = r(ey - V.wheelY * V.s); // the oncoming vehicle's near front wheel (it is turned round, so its own right is on our left)
  const tV = at(p.veh, 0.3), tD = at(p.drv, 0.8), tS = p.shift != null ? at(p.shift, 1.2) : null, tO = at(p.opp, 1.6), tL = Math.max(tO + 0.9, at(p.sight, 2.2)), tK = Math.max(tL + 0.5, at(p.keeps, 2.8));
  let s = `<defs><linearGradient id="${id}-rg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.1" stop-color="#fff" stop-opacity="1"/><stop offset="0.86" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}-rm" maskUnits="userSpaceOnUse" x="0" y="${RT}" width="1920" height="${RB - RT}"><rect x="0" y="${RT}" width="1920" height="${RB - RT}" fill="url(#${id}-rg)"/></mask></defs>`;
  s += `<g mask="url(#${id}-rm)"><rect x="${RC - RW}" y="${RT}" width="${2 * RW}" height="${RB - RT}" fill="#3b332a"/><line x1="${RC - RW}" y1="${RT}" x2="${RC - RW}" y2="${RB}" stroke="#7a6a52" stroke-width="5"/><line x1="${RC + RW}" y1="${RT}" x2="${RC + RW}" y2="${RB}" stroke="#7a6a52" stroke-width="5"/>` +
    [-1, 1].map((k) => [-1, 1].map((j) => `<line x1="${RC + k * LANE + j * 50}" y1="${RT}" x2="${RC + k * LANE + j * 50}" y2="${RB}" stroke="rgba(0,0,0,0.28)" stroke-width="9"/>`).join("")).join("") + // wheel ruts
    `<g id="${id}-opp"><g transform="translate(${ex} ${ey}) rotate(180) scale(${V.s})">${vehicle(p.who)}</g></g><g id="${id}-own"><g transform="translate(${ox} ${oy}) scale(${V.s})">${vehicle(p.who)}</g></g></g>`;
  // the two sides, named at the foot of the road; the side our vehicle keeps lights up at the end
  const tag = (k, text) => `<text id="${id}-sd${k}" x="${RC + k * LANE}" y="${RB - 30}" text-anchor="middle" font-family="NK Sans Tamil, sans-serif" font-weight="700" font-size="36" fill="${T.ink}" opacity="0.55" stroke="${T.deep}" stroke-width="6" stroke-linejoin="round" paint-order="stroke fill">${text}</text>`;
  s += tag(-1, "இடது") + tag(1, "வலது");
  s += `<line id="${id}-sl" x1="${dx}" y1="${dy}" x2="${wx}" y2="${wy}" stroke="${T.gold}" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round" opacity="0"/><circle id="${id}-wh" cx="${wx}" cy="${wy}" r="26" fill="none" stroke="${T.gold}" stroke-width="5" opacity="0"/>`;
  if (p.who === "en") s += `<path id="${id}-wp" d="M${dx + 12} ${dy - 4}Q${dx + 40} ${dy - 80} ${dx - 8} ${dy - 150}" fill="none" stroke="${T.ink}" stroke-width="4" stroke-linecap="round" opacity="0"/>`; // the whip, in the right hand, out over the horses
  s += `<g id="${id}-dr" opacity="0"><circle cx="${mx}" cy="${my}" r="17" fill="${T.gold}" stroke="${T.deep}" stroke-width="4"/><circle id="${id}-dp" cx="${mx}" cy="${my}" r="17" fill="none" stroke="${T.gold}" stroke-width="4"/></g>`;
  let js = `      tl.fromTo("#${id}-own", { y: 420 }, { y: 0, duration: 1.0, ease: "power2.out" }, ${r(tV)});
      tl.fromTo("#${id}-dr", { opacity: 0 }, { opacity: 1, duration: 0.25 }, ${r(tD)});
      tl.fromTo("#${id}-dp", { scale: 1, opacity: 0.9, svgOrigin: "${mx} ${my}" }, { scale: 3, opacity: 0, duration: 0.8, ease: "power2.out" }, ${r(tD)});
      tl.fromTo("#${id}-opp", { y: -460 }, { y: 0, duration: 1.3, ease: "power2.out" }, ${r(tO)});
      tl.fromTo("#${id}-sl", { opacity: 0 }, { opacity: 1, duration: 0.35 }, ${r(tL)});
      tl.fromTo("#${id}-wh", { opacity: 0, scale: 2.2, svgOrigin: "${wx} ${wy}" }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, ${r(tL + 0.15)});
      tl.to("#${id}-sd${side}", { opacity: 1, fill: "${T.gold}", scale: 1.25, svgOrigin: "${RC + side * LANE} ${RB - 42}", duration: 0.35, ease: "power3.out" }, ${r(tK)});\n`;
  if (p.who === "en") js += `      tl.fromTo("#${id}-wp", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r(tD + 0.35)});\n` +
    (tS != null ? `      tl.to("#${id}-dr", { x: ${r(dx - mx)}, duration: 0.5, ease: "power2.inOut" }, ${r(tS)});\n` : "");
  const snd = [["whoosh-short", tV, 0.07], ["pop", tD, 0.12], ["whoosh-short", tO, 0.07], ["click-soft", tL, 0.16], ["impact-bass-2", tK, 0.14]];
  // the words, to the right of the road
  const mxw = Math.max(...p.rows.map(([t]) => tw(t, true))), fs = Math.min(50, Math.floor(1020 / (0.95 * mxw))); if (fs < 36) throw new Error(`seat plate: a row would be set at ${fs} px`);
  const rows = `      <div class="fx-seat-tx"><div id="${id}-k" class="fx-k">${esc(p.kk)}</div><div id="${id}-r" class="fx-rule"></div>
${p.rows.map(([t, , cls = ""], k) => `        <div id="${id}-w${k}" class="fx-row ${cls}" style="font-size: ${fs}px">${esc(t)}</div>`).join("\n")}\n      </div>`;
  js += `      tl.fromTo("#${id}-k", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${r(a0 + 0.2)});\n      tl.fromTo("#${id}-r", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.3)});\n` +
    p.rows.map(([, i], k) => `      tl.fromTo("#${id}-w${k}", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, ${r(at(i, 0.5 + k * 0.3))});\n`).join("");
  return wrap(id, s, rows, js, snd, a0, a1);
}

export function bridgePlate(id, p, at, a0, a1) {
  const CX = 960, CY = 452, BW = 150, tC = at(p.cart, 0.5), tE = Math.max(tC + 0.8, at(p.east, 1.3)), tT = at(p.turn, 3), tLf = tT + 1.3;
  let s = `<defs><clipPath id="${id}-cp"><rect x="0" y="108" width="1920" height="700"/></clipPath></defs><g clip-path="url(#${id}-cp)"><g id="${id}-g">` +
    `<rect x="-400" y="-400" width="2720" height="1700" fill="#22272c"/><rect x="-400" y="${CY - 150}" width="2720" height="300" fill="#2d4b5f"/>` +
    [-90, -30, 30, 90].map((d) => `<path d="M-400 ${CY + d}H2320" stroke="rgba(255,255,255,0.06)" stroke-width="3" stroke-dasharray="120 70"/>`).join("") +
    `<rect x="${CX - BW}" y="-400" width="${2 * BW}" height="1700" fill="#8e8774" stroke="#4e4a3e" stroke-width="5"/>` +
    [-110, -40, 30, 100].map((d) => `<rect x="${CX - BW - 22}" y="${CY + d - 16}" width="${2 * BW + 44}" height="32" rx="14" fill="#6f6a5b"/>`).join("") + // the piers
    `<rect x="${CX - BW + 10}" y="-400" width="${2 * BW - 20}" height="1700" fill="#a39b85"/><line x1="${CX}" y1="-400" x2="${CX}" y2="1300" stroke="rgba(0,0,0,0.22)" stroke-width="3" stroke-dasharray="26 22"/>` +
    `<rect id="${id}-es" x="${CX}" y="-400" width="${BW - 10}" height="1700" fill="${T.gold}" opacity="0"/>` +
    `<g id="${id}-ct"><g transform="translate(${CX + 72} ${CY - 60}) rotate(180) scale(0.62)">${vehicle("en")}</g></g></g></g>`;
  const lab = (lid, x, y, text, size, fill, anchor = "middle") => `<text id="${id}-${lid}" x="${x}" y="${y}" text-anchor="${anchor}" font-family="NK Sans Tamil, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="${T.deep}" stroke-width="8" stroke-linejoin="round" paint-order="stroke fill" opacity="0">${esc(text)}</text>`;
  s += lab("ln", 560, 232, p.town, 56, T.ink) + lab("ea", CX + BW + 44, CY + 16, p.eastw, 48, T.gold, "start") + `<path id="${id}-ar" d="M${CX + BW + 34} ${CY}H${CX + BW - 2}M${CX + BW + 12} ${CY - 13}L${CX + BW - 4} ${CY}L${CX + BW + 12} ${CY + 13}" fill="none" stroke="${T.gold}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`;
  // after the turn: the town is below, the cart heads up the frame on the left half
  s += lab("ln2", 1360, 720, p.town, 56, T.ink) + lab("lf", CX - BW - 44, CY + 20, p.leftw, 76, T.gold, "end") + `<path id="${id}-up" d="M${CX - 72} ${CY - 150}V${CY - 250}M${CX - 92} ${CY - 226}L${CX - 72} ${CY - 252}L${CX - 52} ${CY - 226}" fill="none" stroke="${T.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`;
  const js = `      tl.fromTo("#${id}-ln", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${r(a0 + 0.3)});
      tl.fromTo("#${id}-ct", { y: -330 }, { y: 0, duration: ${r(Math.max(1.2, tT - tC - 0.3))}, ease: "power1.out" }, ${r(tC)});
      tl.to("#${id}-es", { opacity: 0.45, duration: 0.4 }, ${r(tE)});
      tl.to("#${id}-ea", { opacity: 1, duration: 0.35 }, ${r(tE)});
      tl.to("#${id}-ar", { opacity: 1, duration: 0.35 }, ${r(tE)});
      tl.to(["#${id}-ln", "#${id}-ea", "#${id}-ar"], { opacity: 0, duration: 0.25 }, ${r(tT - 0.1)});
      tl.to("#${id}-g", { rotation: 180, svgOrigin: "${CX} ${CY}", duration: 1.1, ease: "power2.inOut" }, ${r(tT + 0.1)});
      tl.to("#${id}-ln2", { opacity: 1, duration: 0.3 }, ${r(tLf - 0.1)});
      tl.to("#${id}-up", { opacity: 1, duration: 0.3 }, ${r(tLf - 0.1)});
      tl.fromTo("#${id}-lf", { opacity: 0, scale: 1.5, svgOrigin: "${CX - BW - 150} ${CY}" }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, ${r(tLf)});\n`;
  return wrap(id, s, "", js, [["click-soft", tE, 0.16], ["whoosh", tT + 0.1, 0.1], ["impact-bass-2", tLf, 0.16]], a0, a1);
}

export function clockPlate(id, p, at, a0, a1) {
  const tStop = at(p.stop, 0.9), tMove = Math.max(tStop + 0.7, at(p.move, 1.8)), tGo = Math.max(tMove + 1.2, at(p.go, 3.2));
  const RX = 1250, LN = 76, HW = 150, Y = [640, 470, 300], DX = 560; // the road's centre, lane offset, half width, the three cars; the clock's centre
  // the clock: 4:50 while the cars stand, the minutes run while they cross, 5:00 when they set off
  const mins = Array.from({ length: 11 }, (_, k) => (k < 10 ? `4:5${k}` : "5:00"));
  let s = `<defs><linearGradient id="${id}-rg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.12" stop-color="#fff" stop-opacity="1"/><stop offset="0.86" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}-rm" maskUnits="userSpaceOnUse" x="${RX - HW - 10}" y="112" width="${2 * HW + 20}" height="690"><rect x="${RX - HW - 10}" y="112" width="${2 * HW + 20}" height="690" fill="url(#${id}-rg)"/></mask></defs>`;
  s += `<g mask="url(#${id}-rm)"><rect x="${RX - HW}" y="112" width="${2 * HW}" height="690" fill="${T.road}"/><line x1="${RX - HW + 8}" y1="112" x2="${RX - HW + 8}" y2="802" stroke="${T.edge}" stroke-width="4" opacity="0.8"/><line x1="${RX + HW - 8}" y1="112" x2="${RX + HW - 8}" y2="802" stroke="${T.edge}" stroke-width="4" opacity="0.8"/><line x1="${RX}" y1="112" x2="${RX}" y2="802" stroke="${T.edge}" stroke-width="4" stroke-dasharray="40 30" opacity="0.7"/>` +
    Y.map((y, k) => `<g id="${id}-c${k}"><g transform="translate(${RX - LN} ${y}) scale(1.25)">${vehicle("car")}</g></g>`).join("") + `</g>`;
  s += mins.map((m, k) => `<text id="${id}-m${k}" x="${DX}" y="520" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="290" fill="${k === 10 ? T.gold : T.ink}" opacity="${k ? 0 : 1}">${m}</text>`).join("");
  s += `<text id="${id}-am" x="${DX}" y="232" text-anchor="middle" font-family="NK Sans Tamil, sans-serif" font-weight="600" font-size="44" fill="${T.dim}">${esc(p.am)}</text>`;
  s += `<text id="${id}-rt" x="${RX + HW + 34}" y="${Y[1] + 16}" font-family="NK Sans Tamil, sans-serif" font-weight="700" font-size="48" fill="${T.right}" opacity="0">${esc(p.rightw)}</text>`;
  let js = Y.map((_, k) => `      tl.fromTo("#${id}-c${k}", { y: 150 }, { y: 0, duration: ${r(Math.max(0.6, tStop - a0 - 0.2))}, ease: "power2.out" }, ${r(a0 + 0.2)});
      tl.to("#${id}-c${k}", { x: ${2 * LN}, duration: ${r(Math.min(2.2, tGo - tMove - 0.3))}, ease: "power1.inOut" }, ${r(tMove + k * 0.15)});
      tl.to("#${id}-c${k}", { y: -760, duration: 2.6, ease: "power2.in" }, ${r(tGo + 0.1)});\n`).join("");
  const step = (tGo - tMove) / 10;
  for (let k = 1; k <= 10; k++) { const t = r(k === 10 ? tGo : tMove + k * step); js += `      tl.set("#${id}-m${k - 1}", { opacity: 0 }, ${t});\n      tl.set("#${id}-m${k}", { opacity: 1 }, ${t});\n`; }
  js += `      tl.fromTo("#${id}-m10", { scale: 1.12, svgOrigin: "${DX} 420" }, { scale: 1, duration: 0.4, ease: "power3.out" }, ${r(tGo)});\n      tl.to("#${id}-rt", { opacity: 1, duration: 0.4 }, ${r(tMove + 0.4)});\n`;
  return wrap(id, s, "", js, [["click-soft", tStop, 0.16], ["whoosh-short", tMove, 0.08], ["impact-bass-2", tGo, 0.16]], a0, a1);
}

function wrap(id, svg, extra, js, snd, a0, a1) {
  return { html: `      <div id="${id}-t" class="fxb" style="opacity: 0"><svg class="fx-svg" style="opacity: 1" viewBox="0 0 1920 1080">${svg}</svg>\n${extra}</div>`,
    js: `      tl.fromTo("#${id}-t", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, ${r(a0 + 0.1)});\n` + js + `      tl.to("#${id}-t", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`, snd };
}
export const SEAT_CSS = `
    .fx-seat-tx { position: absolute; left: 820px; top: 236px; width: 1040px; }`;
