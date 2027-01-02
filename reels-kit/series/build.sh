#!/bin/bash
# build.sh N : render + encode one episode
cd /home/user/series; n=$1; V=/home/user/voice/v/bin/python
$V mk.py $n || exit 1; cat head.js mid.js tail2.js > main.js
cat > idx.html <<'H'
<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Heebo:wght@500;900&display=block" rel="stylesheet"><style>body{margin:0;background:#000}canvas{display:block}</style><script type="importmap">{"imports":{"three":"./node_modules/three/build/three.module.js"}}</script><script type="module" src="main.js"></script>
H
rm -rf fr$n; mkdir fr$n; J=${JOBS:-3}; for((k=0;k<J;k++)); do node rend.js $n $k $J > ep/$n.$k.log 2>&1 & done; wait
cat ep/$n.*.log; ffmpeg -y -loglevel error -framerate 30 -i fr$n/%04d.jpg -i ep/$n.wav -c:v libx264 -preset fast -crf 21 -maxrate 10M -bufsize 16M -pix_fmt yuv420p -color_range tv -vf scale=out_range=tv -af loudnorm=I=-14:TP=-1.2 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart out-$n.mp4
ffmpeg -y -loglevel error -i out-$n.mp4 -vf "fps=1.6,scale=190:-1,tile=11x2" -frames:v 1 sheet-$n.png; rm -rf fr$n; ls -la out-$n.mp4
