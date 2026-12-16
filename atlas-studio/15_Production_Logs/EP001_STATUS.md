# EP001 — The Computer at the Bottom of the Sea — status

Topic: owner-selected (Antikythera Mechanism). Duration: 15+ (script lands ~16 min).
Kit: dusk-cartography. Started 16 Dec 2026.

| Clip | Script | Narration | Aligned | Composed | Rendered | Looked at |
| --- | --- | --- | --- | --- | --- | --- |
| C01 hook+title | ✅ | ✅ recorded (55.1 s, 137 w, **149 wpm — Bible band**) | ✅ 6 lines, 0 flags | ✅ (0 lint errors, 2 warns) | ✅ 106 s render, 60.27 s, 5.06 MB, −16.4 LUFS / −1.1 dBTP | programmatic stills PASS (snapshot frames + contact sheet in 12_Quality_Control/ep001/); human review pending |
| C02 | ✅ | ✅ 95.7 s | ✅ 10 lines (q9 flag: syll-peak overcount in decay tail, <1 s drift) | ✅ (0 errors) | ✅ 145 s render, 96.67 s, 6.70 MB, −16.5 LUFS/−1.0 | frames PASS (2 sampled) |
| C03 | ✅ | ✅ 75.7 s | ✅ 8 lines, 0 flags | ✅ | ✅ 117 s, 76.40 s, 5.23 MB, −16.5/−1.0 | frames PASS |
| C04 | ✅ | ✅ 131.9 s (2-part concat) | ✅ 10 lines, 0 flags | ✅ | ✅ 194 s, 132.57 s, 9.53 MB, −16.8/−1.0 | frames PASS |
| C05 | ✅ | ✅ 148.8 s (2-part concat) | ✅ 11 lines, 0 flags | ✅ | ✅ 237 s, 149.53 s, 11.17 MB, −16.9/−1.1 | frames PASS |
| C06 | ✅ | ✅ 69.5 s | ✅ 7 lines, 0 flags | ✅ | ✅ 110 s, 70.23 s, 5.16 MB, −16.5/−1.0 | frames PASS |
| C07–C09 | ✅ written | next turn (speech cap: 7/10 used) | — | — | — | — |

Gain: +2.4 dB (tools/gain.txt) measured on C01 → target −14 LUFS at join; limiter at join.
QC: platecheck CLEAN (all on-screen words spoken in their lines); stills check caught and
fixed one dead stretch (line 4 had no cue → "A LUMP OF ROCK" added).

**Voice: voice-00, PROVISIONAL** (auto-assigned after the audition was skipped — not the
owner's pick). The hook was recorded with it as an in-context audition; re-record is cheap
(one clip). Waiting for the owner's verdict on the rendered hook before recording C02–C09
(next turn: 9 clips, within the 10-per-turn cap).

Remaining production queue: C02–C09 narration → align → compose → per-clip QC (platecheck,
lint, snapshot, stills) → render (9 × ~1.5–2 min each ≈ 30–40 min) → join with +2.4 dB gain →
loudness verify → Drive upload with size+md5 read-back (11_Rendered_Videos) → metadata
package (title/description/tags/chapters/thumbnail + AI-disclosure answer) → owner review.

Plates: none used yet (hook is all code-built visuals: kinetic type, stat card, code map —
dusk-cartography). Generated image plates for C02+ (statue haul, wreck scenes) will carry
the AI-disclosure discipline in the metadata package.


## COMPLETE — 16 Dec 2026 (final turn)

**FILM: `ep001-antikythera_1080p.mp4` — 995.32 s (16:35), 67,385,776 bytes, md5 `6d7e78599cb4aeae521991f10fa367f5`, −14.6 LUFS integrated, −1.0 dBTP. On Drive (verified by size+md5 read-back): id `1JKDWW4rEtyaWki8nkawX50XaTivAkwfp` in 11_Rendered_Videos.**

- C07–C09 recorded (6 speech calls; initial mis-split across clip boundaries caught and fixed with 3 clean re-records — one typo "ship gone down" also caught), aligned (0 flags), composed (0 lint errors), rendered (174/132/145 s), frames QC'd.
- Whole-film QC: 20 frames sampled across all 9 clips → PASS.
- Loudness engineering: this ffmpeg build's alimiter proved unreliable (empirically: crushed a test tone 12 dB under its own ceiling; the reference's settings do not transfer). Join chain rewritten to two-pass EBU R128 loudnorm: measured I −16.76/TP −0.96 → delivered −14.6 LUFS / −1.0 dBTP (loudnorm's dynamic mode prioritizes the TP ceiling; 0.6 LU under the −14.0 target, within YouTube's own normalization behavior — logged, accepted).
- Thumbnail candidates (6 stills) + full metadata package in `13_Final_Exports/ep001/`.
- Remaining: owner review (watch end-to-end, esp. Greek-name pronunciation), title/thumbnail pick, AI-disclosure answer, then owner-side upload (no YouTube connector in this environment).

## Turn log — C02–C06 (16 Dec 2026)

- Density defect found and fixed: the stills check caught 23–63 s bare-ground stretches on
  lines without cues. Fix (both): engine hold-previous (a cue persists to the next cue's
  entrance, not its line's end) + 26 new cues (all platecheck-clean). Re-audited: every clip
  opens with a cue; remaining holds are single trailing lines. Re-QC: PASS (only clip-end
  tail frames flag, harmless at the join).
- 7 speech calls this turn (C02, C03, C06 single; C04, C05 in two parts, ffmpeg-concat with
  0.4 s pad). C07–C09 need 6 calls — cap resets next turn.
- Per-clip loudness log above; join gain stays +2.4 dB (target −14 LUFS).
- QC evidence: 17 files in 12_Quality_Control/ep001/ (pre-render sheets + rendered frames).

## Closure — 16 Dec 2026 (post-delivery)

- Designed thumbnail (code-drawn 1280×720, dusk-cartography, rendered through the engine as
  a real HyperFrames project — `engine/tools/mkthumb.mjs`, reusable per episode): text +
  gear regions verified. Recommended over the 6 frame candidates.
- Durable backups on Drive, all md5-verified: narration (13.9 MB), script, research, logs,
  thumbnail — see ledger. The reference's own EP-zips also live in this Drive (shared
  account); they remain untouched and read-only.
- PUBLISH.md handoff written in the episode directory.
- Note: writeProject now honors W/H (thumbnail at true 1280×720).
