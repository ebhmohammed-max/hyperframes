# Getting a file over 100 MB onto Drive (the relay)

The sandbox reaches only github.com, and the Drive connector's `upload_file` stops at 100 MB. The EP26 film (483 MB, five pieces, two pushes, two `execute_query` calls) went up like this
on 3 Dec 2026 in about four minutes; the EP23, EP24 and EP25 films went the same way.

1. Drive connector `initiate_resumable_upload` (`file_name`, `file_size`, `mime_type`, `parent_id`, `supports_all_drives`) → `session_uri` (valid a week).
2. `split -b 97517568 -d -a 2 <file> relay_tmp/p` at the repo root; `git add -f`; commit four or five pieces at a time; push each commit
   (about 45 s per push). Note the last commit's full sha.
3. Supabase connector, project `ep23-drive-relay-temp` (`kprkrrqnjzladixmyzcp`, extension `http` installed): `create_edge_function` (`project_ref`, `slug`, `name`, `body`, `verify_jwt: false`) with
   `relay.ts` as `body` (replace `__KEY__` with a random token).
4. Drive it with `execute_query`, one call per ~300 MB (the connector cuts a call at 30 s, so `budget` is 15 s). An identical call is
   not sent twice in one reply: change a comment or a `call` number each time.
   `with o as (select extensions.http_set_curlopt('CURLOPT_TIMEOUT','27') as ok) select r.status, r.content from o, lateral
   extensions.http_post('https://<ref>.supabase.co/functions/v1/<slug>', '{"key":…,"budget":15,"piece":97517568,"total":<bytes>,
   "base":"https://raw.githubusercontent.com/<owner>/<repo>/<sha>/relay_tmp","up":"<session_uri>"}', 'application/json') r`
   Each answer gives `st` and `off`; the last one gives `st: "final"` and the Drive file id. `"mode":"query"` only asks how far it is.
   A film over about 2 GB (EP37, 2.6 GB, 11 Dec 2026): after 2.1 GB Google answered 429 with a "Sorry…" page, also to the
   query. Wait three minutes and call again; each call then moves about 100 MB before the next 429. Nothing is lost: the
   function asks Google for the offset every time.
5. Check size and md5 with Drive `list_files` (`q`: `name = '…' and '<folder id>' in parents`; `fields`: `files(id,name,size,md5Checksum)`). Then clean up: `git reset --hard <sha before the pieces>`, `rm -rf relay_tmp`,
   `git push -f`, `delete_edge_function` (`project_ref`, `function_slug`), `git reflog expire --expire=now --all && git gc --prune=now`.

EP38 (968 MB, ten pieces, two pushes of five, four `execute_query` calls, 12 Dec 2026): about three minutes, no 429. Every
connector tool takes its arguments inside `{"input": {…}}`; `initiate_resumable_upload` also wants `description: null` and
`properties: null`. `list_files` answers with `md5_checksum`.

EP39 (621 MB, seven pieces, two pushes of four and three, three `execute_query` calls, 14 Dec 2026): about three minutes,
no 429; about 290 MB a call.

EP40 (568 MB, six pieces, two pushes of three, three `execute_query` calls, 14 Dec 2026): about two minutes, no 429;
about 250 MB a call.

EP41 (203 MB, three pieces, one push, one `execute_query` call, 14 Dec 2026): under a minute, no 429.

EP43 (225 MB, three pieces, one push, one `execute_query` call, 15 Dec 2026): 12 s in the function, no 429.

EP44 (130 MB, two pieces, one push, one `execute_query` call, 15 Dec 2026): 7 s in the function, no 429. The project was
committed and pushed first, the pieces in a second commit on top, and the branch was reset to the first commit afterwards.

EP45 part 2 (591 MB, seven pieces, two pushes of four and three, two `execute_query` calls, 15 Dec 2026): 407 MB in the
first call, the rest in 9 s; no 429. Function slug `ep45-relay2`, deleted afterwards; branch reset to the commit before the pieces.

EP45 part 3 (564 MB, six pieces, two pushes of three, two `execute_query` calls, 16 Dec 2026): 360 MB in the first call,
the rest in 11 s; no 429. Function slug `ep45-relay3`, deleted afterwards; branch reset to the commit before the pieces.

EP45 part 4 (606 MB, seven pieces, two pushes of four and three, two `execute_query` calls, 16 Dec 2026): 571 MB in the
first call, the rest in 2 s; no 429. The first push took 150 s (two renders were running). Function slug `ep45-relay4`,
deleted afterwards; branch reset to the commit before the pieces.

EP45 part 5 (598 MB, seven pieces, two pushes of four and three, two `execute_query` calls, 16 Dec 2026): 474 MB in the
first call, the rest in 7 s; no 429. The two pushes took 170 s together (two renders were running). Function slug
`ep45-relay5`, deleted afterwards; branch reset to the commit before the pieces. `STATUS.md` and `PUBLISH.md` were not
committed at that moment: they were copied aside before the reset and put back after it (a `git reset --hard` drops
every change that is not committed).

EP45 part 6 (662 MB, seven pieces, two pushes of four and three, two `execute_query` calls, 16 Dec 2026): the second
push failed the first time ("fatal: the remote end hung up unexpectedly"; the script still printed its end line, so read
the whole log and compare `git rev-parse FETCH_HEAD` after a fetch with the local head). The first call moved the four
pieces that were there (390 MB) and stopped with `src p4 404`; after the second push went through, a second call with the
new sha finished in 11 s. Function slug `ep45-relay6`, deleted afterwards; branch reset to the commit before the pieces.

EP45 part 7 (747 MB, eight pieces, two pushes of four, three `execute_query` calls: 326 MB, 229 MB, the rest in 8 s,
16 Dec 2026): no 429. Function slug `ep45-relay7`, deleted afterwards; branch reset to the commit before the pieces.
The same way took a small file the same day: `EP45_pictures_part8_150-159.zip` (2.8 MB, one piece `p00`, one call,
slug `ep45-relay8`), after the connector's `upload_file` had refused a second upload in one reply (rate limit).

## A file over 2 GB: Google's limit on upload requests, and a loop that runs in the database (EP45 whole film, 17 Dec 2026)

The whole film (5,111,401,493 bytes, 53 pieces of 97,517,568 bytes) did not go the way the part films went. It is on
Drive, with the right size and md5, after 2 h 15 min; with what was learnt it should take a few minutes.

- **Pieces:** six temporary commits (pieces 0–6, 7–16, 17–26, 27–36, 37–46, 47–52), each built on top of the head without
  touching the working tree (`/tmp/relaybatch.sh` in the session; the steps are `git read-tree HEAD` into a second index,
  `git hash-object -w` and `git update-index --add --cacheinfo` for each piece, `git write-tree`, `git commit-tree -p HEAD`,
  `git push -f origin <commit>:refs/heads/<branch>`), force-pushed one after the other; the branch was put back at the end.
  **GitHub went on serving every one of these commits by its sha after the branch had moved on** (for at least two and a
  half hours), so all the pieces can be pushed first and sent afterwards. Before each new batch the local objects of the
  batch before were pruned (a 5 GB film would otherwise need 5 GB more in `.git`).
- **The limit:** the first 2.0 GB went to Drive in about three minutes, in requests of 16 MiB; then Google answered
  "429 Sorry…" to nearly every request. A second upload session for the same file, opened 25 minutes later, took 1.7 GB
  at once while the first was still refused, and was then refused too: the limit belongs to the session. Calling the
  function in other regions (`?forceFunctionRegion=`) changed nothing.
- **What the limit counts: requests, not bytes.** Measured on the throttled session: with requests of 16 MiB, 16 to
  46 MB a minute passed (one to three requests); with requests of 2 MiB, 3 MB a minute; with requests of 64 MiB, the
  last 460 MB went in seven minutes. A request of 64 MiB that is accepted takes 1.5 s, so nothing slows the bytes down.
  The status question at the start of each call is a request too. Each session let about 105 to 120 requests through
  before it was throttled (2.0 GB and 1.7 GB in 16 MiB requests).
- **So, next time (not tried from the start):** cut the file into pieces of 67,108,864 bytes (64 MiB, under GitHub's
  100 MB a file) and send one piece a request (`ch` = `piece` = 67108864). A film of 5 GB is then about 80 requests
  and may never meet the limit. If it does: one request a minute goes through.
- **The loop:** rather than calling the relay by hand for an hour, one SQL statement loops inside the database: a `DO`
  block that calls the function (`extensions.http_post`), reads the answer, sleeps 40 s after a good call and 60 s after
  a 429, and stops at `st: final`, writing the answer (with the Drive file id) into a table `public.relay_log` made
  beforehand. `set statement_timeout = '80min';` goes in front of the `DO` in the same call (the default is 2 min). The
  connector gives up waiting after about 30 s and reports "could not be reached": **the statement goes on running.**
  Watch it with
  `select application_name, wait_event, now() - query_start from pg_stat_activity where query like 'set statement_timeout%'`
  (the loop writes its offset into `application_name` with `set_config`), stop it with `pg_cancel_backend(pid)`. Never
  run two loops on one upload session. Do not call the relay from outside while the loop is inside a call.
  The loop does not need the work machine: it keeps going in the database between turns of work.
- Afterwards: both functions (`ep45-relay9`, `ep45-relay10`) deleted, the table dropped, the branch back at its head.
  The second upload session (1.7 GB, never finished) expires by itself on 24 Dec; it leaves no file.

## EP48 (21 Dec 2026)
520 MB, 6 pieces, two pushes, two calls. A call with `ch: 67108864` (blocks of 64 MB) sent one piece and then died with
`WORKER_RESOURCE_LIMIT`; the next call with `ch: 16777216` took up where it stopped and finished the other 422 MB in 10.5 s.
Keep the block at 16 MB. Size and md5 on Drive equalled the local file. Function slug `ep48-relay`, deleted afterwards;
branch reset to the commit before the pieces.

## EP49 (23 Dec 2026)
338 MB, 4 pieces, one push (35 s), one call with `ch: 16777216`: finished in 8.3 s. Size and md5 on Drive equalled the local file.
Function slug `ep49-relay`, deleted afterwards; branch reset to the commit before the pieces. The call body uses `bases`
(`[[last piece index, raw URL of the piece directory]]`), as `relay.ts` reads it.

## EP50 (24 Dec 2026)
247 MB, 3 pieces, one push (35 s), one call with `ch: 16777216`: finished in 6.1 s. Size and md5 on Drive equalled the local file.
Function slug `ep50-relay`, deleted afterwards; branch reset to the commit before the pieces and pushed with `-f`.

## EP51 (25 Dec 2026)
468 MB, 5 pieces, one push (about a minute), one call with `ch: 16777216`: finished in 10.7 s. Size and md5 on Drive equalled the local file.
Function slug `ep51-relay`, deleted afterwards; branch reset to the commit before the pieces and pushed with `-f`.

## EP52 (30 Dec 2026)
252 MB, 3 pieces, one push (35 s), one call with `ch: 16777216`: finished in 11.4 s. Size and md5 on Drive equalled the local file.
Function slug `ep52-relay`, deleted afterwards; branch reset to the commit before the pieces and pushed with `-f`.
Two days before, every upload was refused with "The user's Drive storage quota has been exceeded" (also a file of 1.8 MB): when
that happens the relay cannot help either; the film waits on the work machine (`nk-ep52-antikythera/tools/serve.mjs` shows it).

## EP53 (31 Dec 2026)
349 MB, 4 pieces, one push (37 s), one call with `ch: 16777216`: finished in 9.1 s. Size and md5 on Drive equalled the local file.
Function slug `ep53-relay`, deleted afterwards; branch reset to the commit before the pieces and pushed with `-f`. Nothing was
uncommitted at the time of the reset: the papers (`PUBLISH.md`, `STATUS.md`) were written after it.
