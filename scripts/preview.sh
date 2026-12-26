#!/bin/bash
# preview.sh WORK [t1,t2,...]   Stills (default: the end of every scene) -> sheet.jpg, plus the safe-zone audit.
set -e; H="$(cd "$(dirname "$0")/.." && pwd)"; cd "$1"; cp "$H"/engine/* .; ln -sfn "$HOME/.cache/reels-edit/node_modules" node_modules
T="${2:-$(node -p "JSON.parse(fs.readFileSync('scenes.json')).map(s=>Math.max(s.a,s.b-.2).toFixed(2)).join()")}"
node render.mjs shots "$T"
n=$(ls sh | wc -l); ffmpeg -v error -y -i sh/%03d.jpg -vf "scale=270:-1,tile=9x$(( (n+8)/9 ))" -frames:v 1 sheet.jpg; echo "look at $1/sheet.jpg ($n stills, scene order)"
