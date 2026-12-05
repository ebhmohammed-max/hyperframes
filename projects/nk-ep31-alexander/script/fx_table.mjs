// EP31 picture language per line (clip → line number → fx). Kept apart from the spoken text (script/chNN.mjs), which is frozen once recorded.
// Keys: film/reg.mjs (reg, regFrom, regUntil, regLines, regHold), film/fx.mjs (stat [big, label, source, at], or a list of them),
// film/gen.mjs (reuse, after, cuts).
// After a change here: node script/build.mjs (it copies this table into script/lines.json), then node film/gen.mjs <clips>.
export default {
};
