# Google Drive upload ledger — Atlas Understory

Root folder: **Atlas Understory** — `1bO9gJ0b1R4fhd5K4g24l13osiammT1A-` (created 16 Dec 2026, authorized by owner).

Verification rule: an upload is only recorded here after its **size AND md5** are read back
via `list_files` and match the local file. Larger-than-100 MB files use the relay
(resumable session + pieces + edge function) and are verified the same way.

## Folder map

| Folder | Drive id |
| --- | --- |
| 01_System_Architecture | `1SO3kgfl2EEC-5VjmAikU-vBD0YJYzKMJ` |
| 02_Reference_Research | `1rH4_pfbdACYh0_nwbAlPjXFWG3dXwjli` |
| 03_Agent_Instructions | `1rtnQ2NUAO5R4oDGUOq4xXXoYy_H-wFon` |
| 04_Channel_Configuration | `1UdT2z3d9EGFaq3rHHhVzmH8CiGjhxS6Y` |
| 05_Content_Research | `1BKWtLxHKnJkpu-JSTsWXlaUQFcf_ALhH` |
| 06_Scripts | `1LjB4jcIg8us4cDlrQbBQsQfxMKFBx1AB` |
| 07_Storyboards | `1eSnbk8TafmGXt215xKfulVlUxM-aKcBB` |
| 08_Visual_Assets | `17TRMJMolLft6uHDlGng-OegLR5xP2MSM` |
| 09_Audio_Assets | `13QlaD6E6mEKDV1dfePk60ZDCNJwH--lI` |
| 10_Animation_Projects | `1N8TxmgK7MeWYcdpg5dSoL4JlXdx27HiQ` |
| 11_Rendered_Videos | `1OLyJKWwpK6b46xdHLUEqy6kzakPtBhjJ` |
| 12_Quality_Control | `1xrNvW19IZkAR0qVCwqX7HxK7Gk_DNrrK` |
| 13_Final_Exports | `1T2mO-4_uq5SjfQaq94TKd0Fi_wfNMILw` |
| 14_Google_Drive_Uploads | `1Mnps4PSUjRQ8d493XAzodQ9ngqKLpg94` |
| 15_Production_Logs | `1caQ-iLfNY1dhVpLqkt_Kb5cQ-LOXIKQ8` |
| 16_Backups | `1MSKZ9l1iYm3XBR1WK1QRNmKnZoYS6DMe` |

## Uploads

| Date | File | Size | md5 | Drive id | Verified |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | `DRIVE_MARKER.md` (workspace marker) | 540 | `8f7f929703ac7f43000f90f1f154835a` | `1INA7FXqhPutRpORkGR_SxWT1vZHkM8Lk` | ✅ size+md5 read-back |
| 2026-12-16 | `pipeline-test_1080p.mp4` (PIPELINE TEST — synthetic narration, placeholder visuals, NOT channel content) | 5,622,644 | `d625087aca748562332d78b82fc808f9` | `18E4ucPshMMAZS77qq0U6vMBpA0GoARR1` | ✅ size+md5 read-back |
| 2026-12-16 | `EP001_Antikythera_1080p.mp4` (EP001 final film, 16:35) | 67,385,776 | `6d7e78599cb4aeae521991f10fa367f5` | `1JKDWW4rEtyaWki8nkawX50XaTivAkwfp` | ✅ size+md5 read-back |
| 2026-12-16 | `EP001_narration.zip` (9 voice clips + align data, 09_Audio_Assets) | 13,857,793 | `39ed7001147185a41640b4ab844d5c4c` | `181ED0VYRFPNJG9CKCRjBXTlSMTivxW5q` | ✅ size+md5 read-back |
| 2026-12-16 | `EP001_script.zip` (build.py, SCRIPT.md, episode.json, PUBLISH.md, 06_Scripts) | 67,588 | `6c136badb1d1e90a1113cbd28c8b99d6` | `1SWxoNLd6Gkizp6O6GGggwMw5Ms9LqQga` | ✅ size+md5 read-back |
| 2026-12-16 | `EP001_research.zip` (RESEARCH_NOTES + FACT_SHEET, 05_Content_Research) | 11,436 | `88aa663becce48f69002349d6304a64b` | `1VR595Zk6KkqKXGnBfx0Gm6Dgy8CdjyFh` | ✅ size+md5 read-back |
| 2026-12-16 | `EP001_logs.zip` (STATUS, DECISION_LOG, SERIES_LOG, METADATA, 15_Production_Logs) | 10,558 | `5ffa850d41dd058e64ded727612d9458` | `1k8Ttf8-eBnJ5Y9S2Wlsuk17G1SeoivQ-` | ✅ size+md5 read-back |
| 2026-12-16 | `EP001_thumbnail_designed.png` (code-drawn 1280×720, 13_Final_Exports) | 117,627 | `e86fb78126f03511da6ac0fb1c77b174` | `1t9nduRIGSgKH2r22Xf9VfxZbhsCKRCls` | ✅ size+md5 read-back |
