#!/bin/bash
# Idempotent. Heavy dependencies live in ~/.cache/reels-edit so they survive between sessions.
set -e
C="$HOME/.cache/reels-edit"; mkdir -p "$C/work" "$C/models"; cd "$C"
for t in ffmpeg ffprobe node npm uv git; do command -v $t >/dev/null || { echo "MISSING: $t (brew install ffmpeg node uv git)"; exit 1; }; done
[ -d "/Applications/Google Chrome.app" ] || { echo "MISSING: Google Chrome"; exit 1; }
[ -x venv/bin/python ] || uv venv -q --python 3.12 venv
venv/bin/python -c "import torch,torchvision,cv2,ultralytics,faster_whisper" 2>/dev/null || uv pip install -q --python venv/bin/python torch torchvision numpy opencv-python-headless ultralytics faster-whisper
[ -d rvm ] || git clone -q --depth 1 https://github.com/PeterL1n/RobustVideoMatting rvm
get(){ [ -s "models/$1" ] || { curl -fsSL -o "models/$1.part" "$2" && mv "models/$1.part" "models/$1"; }; }
get rvm_resnet50.pth https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50.pth
get yolo11x-seg.pt https://github.com/ultralytics/assets/releases/download/v8.3.0/yolo11x-seg.pt
get sam2.1_s.pt https://github.com/ultralytics/assets/releases/download/v8.3.0/sam2.1_s.pt
[ -d node_modules/three ] || npm i --silent --prefix "$C" three@0.188 puppeteer-core@26 vazirmatn@33
echo "ready: $C"
