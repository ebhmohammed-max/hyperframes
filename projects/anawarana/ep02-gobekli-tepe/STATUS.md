# EP02 — ගොබක්ලි තේපේ: කන්ද යටේ තිබුණු ලෝකය

STATUS — overwritten every turn. Earlier turns (build log, toolchain rebuild, scrim fix, plate batches):
`git log -p -- projects/anawarana/ep02-gobekli-tepe/STATUS.md`.

## DELIVERED — 10 Dec 2026

| | |
|---|---|
| Master | `out/final/EP02_GobekliTepe_FULL_1080p.mp4` — 673,436,614 B (642 MB), 967.588 s (16:08), h264 1920×1080 30 fps + AAC 192k stereo, **−14.1 LUFS, true peak −1.9 dBFS**, LRA 3.9 LU, md5 `3e366af27192bec5faf58b7864333ac4` |
| Drive | `Anawarana_Sinhala/EP02 — ගොබක්ලි තේපේ (Göbekli Tepe)` — folder `1PmpNcvG9VdEwGg-g3IFF3CXBVmhHVKms`; master `1oJS81Bmh82lsDvhHs9SEfqfP1fSSfAbx` (md5 read back from Drive: exact); 18 clips + 2 image zips + narration zip, 22 files, every size/md5 verified |
| Publish sheet | `PUBLISH.md` (file/md5/Drive id, checked vs not-checked, YouTube settings, description with chapters, tags) |
| Series log | `anawarana/SERIES_LOG.md` — EP02 row added (form, made-for-film graphics, what is ours) |
| Script | 16 clips, 139 lines, 10,923 spoken chars / 1,924 words; narration N01–N16 voice-01, 867.6 s |
| Film | 18 clips: N01 (hook 85.7 s) · TITLE (9 s) · N02–N16 (chapters 1–15, 27.8–76.5 s) · END (11 s) |

**Not done by design:** thumbnails and the YouTube title — the user makes them himself. Parts (`tools/finish.sh`)
were not cut this time: the full master is on Drive, so parts would be a duplicate.

## Final QC (this turn)

1. Master decodes end to end with 0 errors (`ffmpeg -v error -f null`). Audio: −14.1 LUFS integrated, −1.9 dBFS true
   peak, no silence gap ≥ 1.2 s at −45 dB. Seams from the master: 0.3 / 85.9 / 94.8 / 97.4 / 956.6 / 967.2 s — clean.
2. N14 and N15 (the two clips not yet frame-checked) — contact sheets + full-res stills at 16.0, 22.4 s (N14) and 20.0,
   24.5 s (N15): tags inside the top bar, captions 2 lines, stat card with its source line, chapter cards 13/15 and 14/15.
3. `hyperframes lint` on all 18 compositions: **0 errors** (warnings only). Two fixes were needed to get there and
   neither changes a rendered pixel: TITLE regenerated with the font-alias declarations (`node film/title.mjs`; the
   rendered clip already used "AW Sans"/"AW Serif", the alias only satisfies the linter), and `assets/vo` restored in
   film/N05 and film/N06 (a later regeneration had dropped the narration copy; the renders have full audio streams).
4. Drive: 22 files listed, each md5 compared with the local file.

## How it was delivered (relay)

The master is > 100 MB, so it went through the relay (`ep01-stonehenge/tools/relay/README_NK.md`, relay.ts):
`split -b 97517568` → 7 pieces in three temp commits → push → Supabase project `ecwlydlmrplgoedfbnlu`
(`anawarana-drive-relay`, http extension 1.6 installed) → `aw02-relay` edge function → three `execute_query` calls
(245 MB + 276 MB + 152 MB in ~38 s) → `st: final`. In that project the http functions are in schema **`public`**
(`public.http_set_curlopt`, `public.http_post`), not `extensions`. Cleanup: reset to `74e781b`, `rm relay_tmp`,
force-push, edge function deleted, reflog expire + gc. `upload_file` worked this time for every file ≤ 77 MB
(18 clips + 3 zips), one upload per call.

## Rebuild (if the sandbox resets)

`out/` and `/tmp` are not persisted. Source, plates (36) and narration are in Git. Rebuild:
`. /tmp/hfenv.sh` (toolchain recipe in the 2nd turn of the git history of this file) → `node film/gen.mjs <clips>` →
`node film/title.mjs`, `node film/end.mjs` → `bash tools/render.sh <clips>` → `bash tools/join.sh`. The relay is
needed again for the master; the clips can go through `upload_file`.

## Known

- Two caption lines (N01 q9, N02 q3) are set as 3 lines at 50 px; everything else is ≤ 2 lines. Acceptable, not changed.
- Plates are 1536×688 and get upscaled to 1920 — soft, but the grain and the 2.2:1 crop carry it.
- Nobody has watched the film start to finish or listened to the narration; all checks are frame stills, decode and
  loudness measurements (stated in PUBLISH.md).
- Chapter numbering on screen is sequential (1–15, `CH.indexOf(clip)+1`); the script's `sec` field repeats 6 and skips
  8–9 and is not shown anywhere.
