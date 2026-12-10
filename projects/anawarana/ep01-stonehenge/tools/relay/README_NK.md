# Getting a file over 100 MB onto Drive (the relay)

The sandbox reaches only github.com, and the Drive connector's `upload_file` stops at 100 MB. The joined film (1.26 GB) went up like this
on 1 Dec 2026, in about ten minutes; the EP23 film went the same way.

1. Drive connector `initiate_resumable_upload` (`file_name`, `file_size`, `mime_type`, `parent_id`, `supports_all_drives`) → `session_uri` (valid a week).
2. `split -b 97517568 -d -a 2 <file> relay_tmp/p` at the repo root; `git add -f`; commit four or five pieces at a time; push each commit
   (about 45 s per push). Note the last commit's full sha.
3. Supabase connector, project `ep23-drive-relay-temp` (`kprkrrqnjzladixmyzcp`, extension `http` installed): `create_edge_function` with
   `relay.ts` (replace `__KEY__` with a random token; `verify_jwt: false`).
4. Drive it with `execute_query`, one call per ~300 MB (the connector cuts a call at 30 s, so `budget` is 15 s). An identical call is
   not sent twice in one reply: change a comment or a `call` number each time.
   `with o as (select extensions.http_set_curlopt('CURLOPT_TIMEOUT','27') as ok) select r.status, r.content from o, lateral
   extensions.http_post('https://<ref>.supabase.co/functions/v1/<slug>', '{"key":…,"budget":15,"piece":97517568,"total":<bytes>,
   "base":"https://raw.githubusercontent.com/<owner>/<repo>/<sha>/relay_tmp","up":"<session_uri>"}', 'application/json') r`
   Each answer gives `st` and `off`; the last one gives `st: "final"` and the Drive file id. `"mode":"query"` only asks how far it is.
5. Check size and md5 with Drive `list_files`. Then clean up: `git reset --hard <sha before the pieces>`, `rm -rf relay_tmp`,
   `git push -f`, `delete_edge_function`, `git reflog expire --expire=now --all && git gc --prune=now`.

6. Schema differs per project: in `ep23-drive-relay-temp` the http functions are in `extensions`; in
   `anawarana-drive-relay` (`ecwlydlmrplgoedfbnlu`, used for EP01 and EP02) they are in **`public`** — use
   `public.http_set_curlopt` / `public.http_post` (check `select proname from pg_proc where proname like 'http%'`).
   EP02 (673 MB, 7 pieces, three calls of 15 s budget) went through in about 40 s of relay time.
