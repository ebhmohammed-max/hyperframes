# AU001 — MASTER FILE REASSEMBLY (split + relay delivery)

The full-quality master (`AU001_The_Last_Letter_from_Ugarit`, 360.000000 s, 1920×1080p30,
h264+aac) is **236.4 MB**, above the 100 MB single-file transport limit of this pipeline.
Per the Anawarana Production Playbook §16 (">100 MB delivery via split + relay"), it is
stored on Google Drive as **3 byte-lossless parts** (no re-encode, quality untouched).

## Parts (folder: `11_Rendered_Videos`)

| Drive file | file id | size | md5 |
|---|---|---|---|
| `AU001_MASTER.mp4.part0` | `1No3QuuT5nhz-FzQ_SVXCJowT9ejfaBG1` | 83,886,080 | `85a84a22e6152f88d1dd8eed617ad2da` |
| `AU001_MASTER.mp4.part1` | `16B04a__7pSJXK2-ktATsyvYR54zEpend` | 83,886,080 | `c3bdc08399563c3ed577d0083553a321` |
| `AU001_MASTER.mp4.part2` | `10UtUtUCDE0E4KWsss4bWGwGheOq8Ur9q` | 80,084,118 | `fd5a23e87c6c49ba571dbd8a9dfd5e57` |

All three md5 values were **read back from Drive after upload** and match the local parts.

## Reassemble (any machine)

```sh
# download the three parts into one folder, then:
cat AU001_MASTER.mp4.part0 AU001_MASTER.mp4.part1 AU001_MASTER.mp4.part2 > AU001_MASTER.mp4
md5sum AU001_MASTER.mp4
# expected: 97d14046462314b6e922fc86f6e56dca
```

## Master QC gates (all PASS, 2026-12-12) [VERIFIED]

- decode errors: 0
- loudness: −14.4 LUFS (target −14 ±0.5), true peak −2.5 dBFS (≤ −1)
- blackdetect `d=0.4:pix_th=0.06`: 0 segments
- silencedetect `n=-45dB:d=1.2`: no holes
- spec: h264 1920×1080 @30, aac 48 kHz stereo, duration 360.000000 s
- master md5: `97d14046462314b6e922fc86f6e56dca`
- `hyperframes check`: lint 0/0, layout 0 err, contrast 57/57 WCAG AA, craft/audio 0
