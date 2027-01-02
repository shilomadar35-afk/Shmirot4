cd /home/user/tease; ../voice/v/bin/python mix.py || exit 1
ffmpeg -y -loglevel error -framerate 30 -i f/%04d.jpg -i m.wav -c:v libx264 -crf 17 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -t 6.4 open.mp4
ffmpeg -y -loglevel error -i open.mp4 -i ../ep/out/trailer.mp4 -filter_complex "[0:v]setsar=1,format=yuv420p[a];[1:v]setsar=1,format=yuv420p[b];[a][0:a][b][1:a]concat=n=2:v=1:a=1[v][o]" -map "[v]" -map "[o]" -c:v libx264 -crf 18 -preset veryfast -c:a aac -b:a 192k -movflags +faststart full.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 full.mp4; ffmpeg -hide_banner -i open.mp4 -af volumedetect -vn -f null - 2>&1 | grep '[nx]_volume'
ffmpeg -y -loglevel error -i full.mp4 -vf "fps=2,scale=180:-1,tile=10x2" -frames:v 1 s.png; ffmpeg -y -loglevel error -i open.mp4 -ar 16000 -ac 1 c.wav
