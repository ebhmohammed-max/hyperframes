// EP51: picture language per line (kept apart from the frozen spoken text). Format: see film/fx.mjs.
// So far only `reuse` (which earlier picture a line shows again). The plates (chips, term, doc …) are still to be written.
export default {
  N01: { 1: { reuse: ["cave_mouth", "red_layer"] }, 3: { reuse: ["dig_trench"] }, 4: { reuse: ["stone_hand"] }, 6: { reuse: ["core_rind", "engrave_hands"] } },
  N02: { 5: { reuse: ["hearth_group"] } },
  N03: { 0: { reuse: ["stone_hand"] }, 6: { reuse: ["stone_hand"] } },
  N04: { 3: { reuse: ["core_rind"] } },
  N05: { 1: { reuse: ["st_tangle"] }, 3: { reuse: ["engrave_hands"] }, 6: { reuse: ["stone_lamp"] }, 7: { reuse: ["st_bare"] } },
  N06: { 4: { reuse: ["st_p1d"], cuts: [3] }, 5: { reuse: ["ice_valley", "st_p1d"] } }, // line 4: the stag stays while the voice reads its open mouth; side B comes with the sentence that names it
  N08: { 3: { reuse: ["st_p3b"] }, 5: { reuse: ["st_bside"] } },
};
