# EP29 cast

No cast sheets are used in this film. Every named person is an invented figure seen strictly from behind, so no face has to stay the same from one picture to the next, and no real person's likeness is drawn.

| Person | How the pictures show him | Kept the same by |
|---|---|---|
| Lord Mountbatten | A tall naval officer of about forty-seven, seen from behind; white tropical uniform | `MB` in `shots/expand.py` (pictures 022, 030, 044) |
| Jawaharlal Nehru | A slim man of about fifty-seven, seen from behind; white cotton cap, long pale buttoned coat | `JN` in `shots/expand.py` (pictures 040, 044) |
| Muhammad Ali Jinnah | A tall, very thin man of about seventy, seen from behind; pale double-breasted suit | `MJ` in `shots/expand.py` (picture 038) |
| Lord Mayo, Sher Ali, Subhas Chandra Bose, Sardar Patel, V. D. Savarkar | Not shown as persons. Their lines run on places (the jetty at nightfall, the flagpole and the crowd from behind, the jail corridor, the atoll) | — |
| Convicts, guards, soldiers, clerks, sailors, crowds | Period dress; from behind, far away, or hands only | — |
| The islands' first peoples | Never close: canoes, huts, a shore, far silhouettes. No faces, no bodies in close view | Rule in `FACT_SHEET.md` |

**Where the pictures fall short of "strictly from behind".** The prompts ask for it; three results show part of a face from the rear side:

| Picture | What shows | Standing for |
|---|---|---|
| 038 | A seated man at a desk lamp, turned a quarter: ear, cheek and jaw line | Jinnah |
| 040 | A man in a white cap writing at a window, close to a side view: cap, ear, cheek, part of the nose | Nehru |
| 044 | Two men walking away; the officer's head is turned to his companion: brow, cheek and nose from the rear side. The man in the cap: ear and cheek line | Mountbatten and Nehru |

These are faces the picture model made up from an age and a costume. No name, photograph or description of the real men's features was given to it. They are still more than the rule allows, and a white cap or a naval uniform beside a caption with the name invites the viewer to read the figure as the man. Remake them from behind before upload if you want the rule kept to the letter.

The names, dates, numbers, quotations and maps are drawn in code (`film/reg.mjs`), never asked of the picture model. No flag design appears: the three parties are marked by colour only.
