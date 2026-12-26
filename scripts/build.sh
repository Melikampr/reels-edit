#!/bin/bash
# build.sh WORK OUT.mp4   Render, mux, verify. Refuses to overwrite: earlier versions are kept.
set -eo pipefail; H="$(cd "$(dirname "$0")/.." && pwd)"; W="$1"; OUT="$2"
[ -e "$OUT" ] && { echo "$OUT exists; choose the next version name"; exit 1; }
cd "$W"; cp "$H"/engine/* .; ln -sfn "$HOME/.cache/reels-edit/node_modules" node_modules; rm -f part*.mp4
node render.mjs full 6; for i in 0 1 2 3 4 5; do echo "file 'part$i.mp4'"; done > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -i mix.wav -c:v libx264 -preset medium -crf 19 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart out.mp4
N=$(node -p "Math.round(JSON.parse(fs.readFileSync('scenes.json')).at(-1).b*30)"); F=$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 out.mp4)
[ "$N" = "$F" ] || { echo "expected $N frames, got $F"; exit 1; }
ffmpeg -v error -i out.mp4 -f null -; mv -n out.mp4 "$OUT"
D=$(node -p "$N/30"); G="drawbox=65:269:950:979:cyan:6"
ffmpeg -v error -y -i "$OUT" -vf "$G,fps=48/$D,scale=184:-1,tile=12x4" -frames:v 1 final_sheet.jpg
ffprobe -v error -show_entries format=duration,size -of compact "$OUT"; echo "ok -> look at $W/final_sheet.jpg (all text must be inside the cyan frame)"
