#!/bin/bash
# Render a list of clips, never more than two renders at a time on the machine (it has 2 cores), also counting renders that other
# queues started. Use it to line clips up behind a queue that is still running.
#   bash tools/renderq.sh N40 N41 N42 …        (by start_process; prints one "DONE <clip>" line per clip, then QUEUE-END)
cd "$(dirname "$0")/.."
for c in "$@"; do
  while [ "$(pgrep -fc '[h]yperframes render')" -ge 2 ]; do sleep 20; done
  bash tools/render.sh "$c" | grep -v QUEUE-END &
  sleep 25
done
wait
echo QUEUE-END
