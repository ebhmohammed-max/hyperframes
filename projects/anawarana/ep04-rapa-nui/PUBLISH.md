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

_status: 11 / 14 කොටස් render වෙමින්; N08, N11, N12 සඳහා හඬ මෙතෙක් නොමැත (speech quota)._


| piece | dur (s) | status |
| --- | --- | --- |
| N01 hook | 55.84 | rendered |
| N02 the story | 50.72 | rendered |
| N03 the dates | 55.12 | rendered |
| N04 the trees (rats) | 48.00 | rendered |
| N05 walking | 53.36 | rendered |
| N06 the roads | 54.32 | rendered |
| N07 the quarry | 40.44 | rendered |
| N08 the gardens | — | **pending narration** |
| N09 the war | 46.16 | rendered |
| N10 the genes | 41.64 | rendered |
| N11 1862 | — | **pending narration** |
| N12 now | — | **pending narration** |
| TITLE | 13.00 | rendered |
| END | 14.00 | rendered |

Rendered total so far: 422.6 s (7:03). With the three missing chapters (~145 s) the film lands
near 9:50–10:20 — inside the 10–12 minute brief once the card holds are added.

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

- **N08, N11, N12 හඬ නොමැත.** The speech tool's per-turn quota was exhausted; the three clips are
  written (`narration/text/N08.txt` … `N12.txt`) and their scene modules (`film/s08.mjs`, `s11.mjs`,
  `s12.mjs`) are built and linted. They need one `generate_speech` call each with `voice_id: "voice-03"`,
  then `python3 script/align.py N08 N11 N12`, `node film/gen.mjs N08 N11 N12`, and a render.
- **AI-still bed is thin**: 10 stills (≈1 per minute) against the playbook's 10–20 per minute. The bed
  is wired into every chapter through `film/imgbed.mjs` and appears automatically as stills land in
  `shared/img/<clip>-NN.jpg`; add more there and rebuild with `FRESH=1`.
- One script line was corrected during the build: N03 q4 said "one quarter of the story's time is
  removed", but 800→1680 (880 years) against 1200→1680 (480 years) is half. The line now says
  "අඩක්" and the graphic shows 880 → 480.
