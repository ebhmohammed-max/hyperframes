// AW EP01 graphics layer — everything drawn in code (maps, verdicts, numbers). v1: a stub that
// returns empty layers; the route map (land50.json), timeline and verdict stamps land here.
export function FULL(fx) {
  return !!(fx && fx.full);
}
export function buildFx() {
  return { css: "", html: "", js: "", audio: [] };
}
export function cardBg() {
  return "";
}
