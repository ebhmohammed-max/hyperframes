# EP04 publish sheet — අනාවරණය

**රප නුයි: ගල් වල තියෙන නැති කතාව** (Rapa Nui: the story that is not in the stones) ·
අනාවරණය | සිංහල කතා මාලාව · 1920×1080, 30 fps

මාතෘකාව ලෙස දුන් දෙය: Easter Island moai — "the 'ecocide' story against the evidence that the
statues were walked upright: two readings, a ledger of rats, soils and radiocarbon dates" ·
දිග ~10–12 මිනිත්තු · hook + පරිච්ඡේද 11 + අවසානය.

## පිළිබඳ

චිත්‍රපටයේ පිහිටීම (FORM) එක අක්ෂ යුගලයකි. කතාව මුලින්ම එහි රතු ඉරක් ලෙස ඇඳේ — ක්‍රි.ව. 800
පැමිණීම, 1600 වන විට මිනිසුන් 15,000, බිඳවැටීම, 1722 දී 2,000. ඉන් පසු පරිච්ඡේදයකට ලක්ෂ්‍යයක්
බැගින් ඒ ඉර නැවත මනිනු ලැබේ: 800 → 1200 (ආනකෙනා අංගාර), 15,000 → 3,900 (ගල් වගාව වර්ග
කිලෝමීටර් 0.76), 1600 බිඳවැටීම ඉවත් (ජාන 15ක්), ඇත්ත බිඳවැටීම 1862 දී පිටින්.
අන්තිමට ඉතුරු වන්නේ කතාව නෙවෙයි, ගණන් දෙකයි: කියන ලද කතාව සහ මනින ලද ඉලක්කම්.

## 1. චිත්‍රපට ගොනුව

| | |
|---|---|
| Master | `out/final/EP04_RapaNui_FULL_1080p.mp4` — 421,035,794 B (402 MB), 639.588 s (10:39), h264 1920×1080 30 fps 5.27 Mbps + AAC 192k stereo, **−14.1 LUFS, true peak −2.1 dBFS**, md5 `d9a58f94a4622df386844d5304a24ab0` |
| Drive | folder `1uyzHoZbApGyAnDCdkP5bg9FksqMxsYj3` holds **one file**: `EP04_RapaNui_FULL_1080p.mp4`, id `12obTTPbjVPTExqN27JVRp-Mfkz9vn9Hg`, 421,035,794 B, md5 read back from Drive = `d9a58f94a4622df386844d5304a24ab0`. Link: https://drive.google.com/file/d/12obTTPbjVPTExqN27JVRp-Mfkz9vn9Hg/view |
| QC | decode clean; blackdetect: only END's own fade (639.15–639.55 s); silencedetect −45 dB/1.2 s: none; LRA 3.3 LU |

**How it got into Drive:** five raw pieces (4 × 90,000,000 + 61,035,794 B) uploaded with the connector
into a temporary folder, made public, then a Supabase edge function (`ep-drive-upload`, deleted
afterwards) fed Drive's resumable session from them — ≈4.2 MB/s, the SQL call timing out at 5 s
while the function kept running, so the committed offset was re-read between calls. Chunk folder
deleted permanently. md5 read back from Drive equals the local master's.


| piece | dur (s) | status |
| --- | --- | --- |
| N01 hook | 55.84 | rendered |
| N02 the story | 50.72 | rendered |
| N03 the dates | 55.12 | rendered |
| N04 the trees (rats) | 48.00 | rendered |
| N05 walking | 53.36 | rendered |
| N06 the roads | 54.32 | rendered |
| N07 the quarry | 40.44 | rendered |
| N08 the gardens | 61.52 | rendered |
| N09 the war | 46.16 | rendered |
| N10 the genes | 41.64 | rendered |
| N11 1862 | 44.60 | rendered |
| N12 now | 60.68 | rendered |
| TITLE | 13.00 | rendered |
| END | 14.00 | rendered |

Chapters 612.4 s + title 13 + end 14 = **639.4 s (10:39)**, inside the 10–12 minute brief.

## 2. හඬ සහ ගණන්

- හඬ: `voice-03` (සිංහල, පිරිමි කථක, auto-assigned by the tool — **පරිශීලකයා තෝරාගත්තේ නොවේ**).
- 12 clips, 100 lines, 7,009 characters, 1,183 words. ~9.0 min of voice before pauses.
- Every spoken figure has a row in `FACT_SHEET.md` ([S1]–[S40]).

## 3. පරීක්ෂණ සටහන (QC)

Run after join:

```
ffmpeg -v error -i EP04_*.mp4 -f null -                 # decode clean
ffmpeg -i EP04_*.mp4 -af ebur128=peak=true -f null -     # −14 LUFS ±0.5, TP ≤ −1 dBFS
ffmpeg -i EP04_*.mp4 -vf blackdetect=d=0.4:pix_th=0.06 -f null -
ffmpeg -i EP04_*.mp4 -af silencedetect=n=-45dB:d=1.2 -f null -
```

## 4. මූලාශ්‍ර

`FACT_SHEET.md` — [S1]–[S40], every spoken number with its row. Key anchors: Van Tilburg's 887-moai
survey [S4]; Lipo & Hunt's walking experiments and the 2025 road-moai survey [S9][S11][S33][S34];
the drone quarry survey (426 moai, 341 digging areas, 133 extraction points, 30 workshops)
[S11][S35]; Davis et al. 2024 rock gardens 0.76 km² → ≤3,900 people [S36]; Moreno-Mayar et al. 2024
*Nature* genomes (no 1600s bottleneck; ~10% Native American ancestry 1250–1430 CE) [S26]; the 1862
Peruvian slave raids and the 1877 census of 111 [S39]; UNESCO 1995, the 2022 fire and the 2023
assessment [S2][S3]; Diamond's *Collapse* (2005) as "the story" [S19].

## 5. දැනගත යුතු දේ

- **AI-still bed is thin**: 19 stills for 10:39 (≈1.8 per minute) against the playbook's 10–20.
  EP03 shipped with 117 stills. The bed is wired into every chapter through `film/imgbed.mjs` and
  picks up new files automatically from `shared/img/<clip>-NN.jpg`; each chapter must be re-rendered
  after its stills land (4–6 min each).
- On-screen numbers were audited against `script/lines.json`: `#fish` now reads 35–45 % (was 25–45 %),
  and the earlier model's 16,000 appears as a struck chip beside the 3,900 pin.
- **AI-still bed is thin**: 10 stills (≈1 per minute) against the playbook's 10–20 per minute. The bed
  is wired into every chapter through `film/imgbed.mjs` and appears automatically as stills land in
  `shared/img/<clip>-NN.jpg`; add more there and rebuild with `FRESH=1`.
- One script line was corrected during the build: N03 q4 said "one quarter of the story's time is
  removed", but 800→1680 (880 years) against 1200→1680 (480 years) is half. The line now says
  "අඩක්" and the graphic shows 880 → 480.
