# AU001 — MASTER FILE DELIVERY (Google Drive, single file)

## PRIMARY: full-quality master on Google Drive [VERIFIED 2026-12-12]

**Video link:** https://drive.google.com/file/d/1wbvH60tL17cNZEyc_tORKdyGLgeeSUaE/view

- File: `AU001_The_Last_Letter_from_Ugarit_MASTER.mp4` (folder `11_Rendered_Videos`)
- Drive file id: `1wbvH60tL17cNZEyc_tORKdyGLgeeSUaE`
- size: **247,856,278 bytes** (236.4 MiB) · 360.000000 s · h264 1920×1080p30 · aac 48 kHz stereo
- **md5 read back from Drive: `97d14046462314b6e922fc86f6e56dca` — byte-identical to the gated local master** (sha256 `f20a6301355a7920aef303af83c9ab3f53bf028508ca25b849cd09d144d2b8bf`)
- Quality untouched — no re-encode anywhere in the path; transport only.

### How it got there (transport only, playbook §16 spirit)
1. Playbook gates passed on the local render (bottom of this file).
2. Single-shot upload blocked (100 MB connector cap) → byte-lossless 3-part split parked on Drive (each md5 read back and matched).
3. User directed: Google Drive, not Supabase. A Drive resumable session was initiated by the Drive connector; a Supabase edge function streamed the bytes as 256 KiB chunks (`X-Goog-Upload-Offset/Command/Total-Size` protocol, resume-capable) into that session; finalize returned the file; **md5 read back from Drive matched the master**; the 3 transport parts were then trashed (recoverable).
4. Supabase was transport only — not the delivery (see note below).

### Supabase note (per user directive)
Supabase is NOT the delivery target. The 6 staging objects in bucket `au001` (project `ecwlydlmrplgoedfbnlu`) are marked for deletion via `drive-send-au001 {"cleanup":true}`; the Supabase connector went unavailable immediately after delivery and cleanup is pending its recovery. Nothing on the Drive file depends on them.

## Master QC gates (all PASS, 2026-12-12) [VERIFIED]

- decode errors: 0
- loudness: −14.4 LUFS (target −14 ±0.5), true peak −2.5 dBFS (≤ −1)
- blackdetect `d=0.4:pix_th=0.06`: 0 segments
- silencedetect `n=-45dB:d=1.2`: no holes
- spec: h264 1920×1080 @30, aac 48 kHz stereo, duration 360.000000 s
- master md5: `97d14046462314b6e922fc86f6e56dca`
- `hyperframes check`: lint 0/0, layout 0 err, contrast 57/57 WCAG AA, craft/audio 0
