# EP04 — රප නුයි: ගල් වල තියෙන නැති කතාව (Rapa Nui)

STATUS — overwritten every turn. Build history: `git log -p -- projects/anawarana/ep04-rapa-nui/STATUS.md`.

## IN PRODUCTION — 12 Dec 2026

| | |
|---|---|
| Form | one pair of axes, drawn in code; the ecocide story plotted first as a red line, then corrected point by point, one dated point per chapter, in sea-green |
| Length | 612.4 s of chapters + title 13 + end 14 = **639.4 s (10:39)** |
| Narration | 12 clips, 100 lines, 7,009 characters, 1,183 words — `voice-03` (Sinhala); `narration/align.json` 12 entries, 100 lines, 0 flagged |
| Imagery | 51 AI stills (20 generated + 31 derived) in `shared/img/`, ≈4.8 per minute against the playbook's 10–20 — **the imagery pass is unfinished** |
| Renders | `out/renders/` — 14 pieces; render running at time of writing |
| Master | not joined yet |

### What is finished

- `FACT_SHEET.md` — [S1]–[S40], every spoken number with its row and URL.
- `script/script.mjs` (12 clips, 100 lines) + `script/lines.json` (the single source for speech, captions
  and tags) + `narration/text/N01–N12.txt`.
- `film/base.mjs` (design system: basalt `#14171c`, tuff `#dcc69c`, scoria `#c8442e`, sea `#3f8f88`),
  `film/glyphs.mjs` (moaiFront, moaiSide, pukao, palm, nut, rat, ahu, canoe, ship, toki),
  `film/reg.mjs` (chart engine: `chart`, `curve`, `pin`, `strike`, `chip`, `dateline`, `STORY`, `AXES`).
- 12 scene modules + `title.mjs` + `end.mjs`; all 14 lint clean (0 errors, 0 warnings).
- `film/imgbed.mjs` wired into N02–N12 with a full-frame `dim` layer (0.38 default, 0.42–0.52 on the
  bright stills) under the caption veil — without it the daylight stills swamp the graphics.
- `tools/imgnorm.py` (1376×768 → 1920×1080, Lanczos + unsharp) and `tools/imgderive.py` (crop/zoom
  details; the answer to the 10-images-per-turn cap).

### To finish

1. More stills — 10 generations per turn (hard cap), then `python3 tools/imgnorm.py` and
   `python3 tools/imgderive.py --all`; target ≈100 stills for 10:39 (EP03 shipped 117 for 8:10).
2. `bash tools/render.sh <IDs>` for any chapter whose stills changed (4–6 min each), then
   `bash tools/join.sh`.
3. QC: decode clean, `ebur128=peak=true` → −14 LUFS ±0.5 and TP ≤ −1 dBFS, `blackdetect`,
   `silencedetect=-45dB:d=1.2`.
4. Relay to Drive as **one** file (PLAYBOOK §16.3 transport B) with an md5 read-back.
5. `PUBLISH.md` film-file block, `SERIES_LOG.md` EP04 row (done), commit **and push**.

### Rebuild after a reset

```sh
bash tools/bootstrap.sh                       # /tmp toolchain, ends BOOTSTRAP-DONE
cd projects/anawarana/ep04-rapa-nui && . /tmp/hfenv.sh
python3 script/align.py N01 N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12   # needs the 12 mp3s
FRESH=1 node film/gen.mjs N01 N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12 TITLE END
hyperframes lint film/<ID>/index.html         # 0/0 on every clip
bash tools/render.sh all && bash tools/join.sh
```

`narration/*.mp3` are in the repository; the stills are in `shared/img/` (gitignored per
`film/*/assets/` — the folder itself is tracked). If either is missing, regenerate before rendering:
`generate_speech` with `voice-03` per clip, `generate_image` per still (10 per turn).

### Numbers audited on screen

| line | spoken | on screen |
|---|---|---|
| N08 q7 | 35–45 % marine | `#fish` 35 – 45 % (was 25 – 45 % — fixed) |
| N08 q6 | "කලින් හිතාගෙන හිටියේ දහසය දහසකට" | struck chip `16,000` (Puleston et al., [S36]) beside the 3,900 pin |
| N03 q4 | "අඩක්" (half) | 880 → 480 years (was "a quarter" — wrong) |
