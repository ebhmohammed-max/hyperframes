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
