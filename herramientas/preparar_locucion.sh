#!/usr/bin/env bash
# De la locución de DULA a los datos de la animación: tiempos por palabra, apertura de boca, boca de cada cuadro (visemas) y datos.js.
# Uso: herramientas/preparar_locucion.sh <carpeta-del-anuncio> [audio]
#   La carpeta debe tener guion.json (texto por escena, tal como se verá en subtítulos).
#   Audio por omisión: <anuncio>/audio/locucion-dulapro-v1.mp3 (voz DULA PRO) o, si no existe, locucion-dula-v1.mp3.
#   También acepta .wav. Escribe <anuncio>/audio/tiempos-<voz-versión>.json (p. ej. tiempos-dulapro-v1.json)
#   y <anuncio>/animacion/datos.js.
# Variables: PYTHON (por omisión python3; debe tener faster-whisper y numpy, y para los visemas torch y transformers).
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"
A="$(cd "$1" && pwd)"; PY="${PYTHON:-python3}"
AUDIO="${2:-}"; if [ -z "$AUDIO" ]; then AUDIO="$A/audio/locucion-dulapro-v1.mp3"; [ -f "$AUDIO" ] || AUDIO="$A/audio/locucion-dula-v1.mp3"; fi
BASE="$(basename "$AUDIO")"; BASE="${BASE%.*}"; TIEMPOS="$A/audio/tiempos-${BASE#locucion-}.json"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
ffmpeg -v error -y -i "$AUDIO" -ac 1 -ar 16000 "$TMP/locucion.wav"
"$PY" "$R/herramientas/transcribir.py" "$TMP" "$TMP/locucion.wav"
"$PY" "$R/herramientas/alinear_locucion.py" "$A/guion.json" "$TMP/locucion.json" "$TMP/locucion.wav" "$TIEMPOS"
# boca sincronizada sonido por sonido (necesita torch y transformers; sin ellos, la boca usa el ritmo aproximado del motor)
if "$PY" -c "import torch, transformers" 2>/dev/null; then "$PY" "$R/herramientas/visemas.py" "$TMP/locucion.wav" "$TIEMPOS" 2>&1 | grep -v -iE "warn|loading weights"
else echo "aviso: falta torch/transformers; no se calcularon los visemas (la boca no irá sonido por sonido)"; fi
mkdir -p "$A/animacion"
python3 - "$A" "$R" "$TIEMPOS" <<'PY'
import json, sys
a, r, tj = sys.argv[1], sys.argv[2], sys.argv[3]
t = json.load(open(tj))
s = open(f'{r}/marca/annia/sprites/sprites.json').read().strip()
open(f'{a}/animacion/datos.js', 'w').write('window.TIEMPOS = ' + json.dumps(t, ensure_ascii=False) + ';\nwindow.SPRITES = ' + s + ';\n')
print('datos.js listo:', len(t['palabras']), 'palabras,', t['duracion'], 's')
PY
