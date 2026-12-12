# AU001 — MASTER FILE DELIVERY (Supabase link + split relay)

## PRIMARY: single video link (Supabase, full quality) [VERIFIED 2026-12-12]

**Watch/stream:** `https://ecwlydlmrplgoedfbnlu.supabase.co/functions/v1/video-au001`

- One endpoint, HTTP Range support (206 + Content-Range, seeking works), `Content-Type: video/mp4`.
- Backed by 6 storage objects in bucket `au001` (`parts/AU001_MASTER.mp4.p0..p5`) because the
  Supabase free-plan tenant file-size cap blocks any single object ≥ this file (TUS create → 413).
- **Integrity (all verified):** every object sha256-checked at upload against local splits;
  endpoint `?verify=1` returned spot hexes at offsets 0 / 123928128 / 247856262 — byte-identical
  to the local master; `Range: bytes=0-15` → 206, `Content-Range: bytes 0-15/247856278`.
- Master md5 `97d14046462314b6e922fc86f6e56dca`, sha256 `f20a6301355a7920aef303af83c9ab3f53bf028508ca25b849cd09d144d2b8bf` — quality untouched, no re-encode anywhere in the path.

Object map (bucket `au001`, Supabase project `ecwlydlmrplgoedfbnlu`):

| object | size | sha256 (verified at upload) |
|---|---|---|
| p0 | 41943040 | `0431996d14cad88dc66be23b4617df76f4398c230bf2703db6a334f4500ce06a` |
| p1 | 41943040 | `babf86555ace1115ba2d603084d77ff4a94a5314ebc353319c288bfac9d3e252` |
| p2 | 41943040 | `4a7f26a27dba1b9c25a30ba110033d37b80a483785ac4981baffc7dd94099a45` |
| p3 | 41943040 | `2ce643d5f9235c0128e92c433d81acde091c4cbb9fb9caf6e2ad2261a2a91d8d` |
| p4 | 41943040 | `b643d9a71dabb68376b88299184c5d4872b2a15350bbcf623e527447ade94846` |
| p5 | 38141078 | `d1681678bc7cae953f46b8e209dce7f528da6e6b9d983e7e7d75d97068674ebd` |

Edge functions (project `ecwlydlmrplgoedfbnlu`): `video-au001` (public stream endpoint,
verify_jwt=false), `relay-au001` (Drive→storage assembler, verify_jwt=true, invoked via pg_net).

## BACKUP: byte-lossless split on Google Drive (reassembly)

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
