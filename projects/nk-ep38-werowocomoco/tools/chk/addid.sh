#!/bin/bash
# bash /tmp/st37/addid.sh <file name on Drive> <id> ...   appends rows to the Drive table at the end of STATUS.md
cd "$(dirname "$0")/../.."
while [ $# -ge 2 ]; do grep -q "$2" STATUS.md || echo "| \`$1\` | \`$2\` |" >> STATUS.md; shift 2; done
tail -3 STATUS.md
