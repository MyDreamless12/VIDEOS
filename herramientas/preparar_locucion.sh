#!/usr/bin/env bash
# De la locución de DULA a los datos de la animación: tiempos por palabra, apertura de boca y datos.js.
# Uso: herramientas/preparar_locucion.sh <carpeta-del-anuncio> [audio]
#   La carpeta debe tener guion.json (texto por escena, tal como se verá en subtítulos).
#   Audio por omisión: <anuncio>/audio/locucion-dula-v1.mp3 (también acepta .wav).
#   Escribe <anuncio>/audio/tiempos-dula-v1.json y <anuncio>/animacion/datos.js.
# Variables: PYTHON (por omisión python3; debe tener faster-whisper y numpy).
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"
A="$(cd "$1" && pwd)"; AUDIO="${2:-$A/audio/locucion-dula-v1.mp3}"; PY="${PYTHON:-python3}"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
ffmpeg -v error -y -i "$AUDIO" -ac 1 -ar 16000 "$TMP/locucion.wav"
"$PY" "$R/herramientas/transcribir.py" "$TMP" "$TMP/locucion.wav"
"$PY" "$R/herramientas/alinear_locucion.py" "$A/guion.json" "$TMP/locucion.json" "$TMP/locucion.wav" "$A/audio/tiempos-dula-v1.json"
mkdir -p "$A/animacion"
python3 - "$A" "$R" <<'PY'
import json, sys
a, r = sys.argv[1], sys.argv[2]
t = json.load(open(f'{a}/audio/tiempos-dula-v1.json'))
s = open(f'{r}/marca/annia/sprites/sprites.json').read().strip()
open(f'{a}/animacion/datos.js', 'w').write('window.TIEMPOS = ' + json.dumps(t, ensure_ascii=False) + ';\nwindow.SPRITES = ' + s + ';\n')
print('datos.js listo:', len(t['palabras']), 'palabras,', t['duracion'], 's')
PY
