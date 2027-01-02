#!/bin/bash
# one.sh N : wait for the narration of episode N, pause recording, build
cd /home/user/series; n=$1
until grep -aqE "^>> ([$((n+1))-9]) |ALLDONE" ../voice/s.log; do pgrep -f 'python series_vo.py' >/dev/null || break; sleep 3; done
grep -a "^>> $n " ../voice/s.log
python3 - $n <<'P' || exit 1
import json,sys
b=[i for i in range(5) if json.load(open(f'vo/{sys.argv[1]}_{i}.json'))['score']<.85];print('weak',b);sys.exit(bool(b))
P
pkill -STOP -f 'python series_vo.py'; JOBS=4 ./build.sh $n; pkill -CONT -f 'python series_vo.py'
