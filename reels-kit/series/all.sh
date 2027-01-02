#!/bin/bash
# waits for the narration, then builds the listed episodes
cd /home/user/series; until grep -aq ALLDONE ../voice/s.log; do pgrep -f series_vo.py >/dev/null || { echo VOICE_DIED; exit 1; }; sleep 5; done
for n in "$@"; do ./build.sh $n; done
