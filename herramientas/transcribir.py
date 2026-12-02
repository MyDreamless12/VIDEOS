"""Transcribe una locución con tiempos por palabra (faster-whisper, modelo medium, CPU).

Uso: python3 transcribir.py <carpeta de salida> <audio.wav 16 kHz mono> [más .wav]
Escribe <carpeta>/<nombre>.json con segmentos y palabras (start, end, word, p).
Requiere: pip install faster-whisper numpy. La primera vez descarga el modelo (~1.5 GB) a
~/.cache/videos-whisper (o a la carpeta de la variable WHISPER_MODELOS).
El audio se lee con wave y se pasa como arreglo: así se evita un error de decodificación de PyAV.
"""
import json, os, sys, time, wave
import numpy as np
from faster_whisper import WhisperModel

out_dir, files = sys.argv[1], sys.argv[2:]
os.makedirs(out_dir, exist_ok=True)
t0 = time.time()
model = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=os.cpu_count() or 4,
                     download_root=os.environ.get('WHISPER_MODELOS', os.path.expanduser('~/.cache/videos-whisper')))
print('modelo cargado', round(time.time() - t0, 1), 's', flush=True)
for f in files:
    w = wave.open(f); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    segs, info = model.transcribe(a, language='es', beam_size=5, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
    res = {'file': f, 'language': info.language, 'duration': info.duration, 'segments': []}
    for s in segs:
        res['segments'].append({'start': s.start, 'end': s.end, 'text': s.text, 'avg_logprob': s.avg_logprob, 'no_speech_prob': s.no_speech_prob,
                                'words': [{'start': x.start, 'end': x.end, 'word': x.word, 'p': x.probability} for x in (s.words or [])]})
    name = os.path.splitext(os.path.basename(f))[0]
    json.dump(res, open(os.path.join(out_dir, name + '.json'), 'w'), ensure_ascii=False, indent=1)
    for s in res['segments']: print('[%6.2f-%6.2f] %s' % (s['start'], s['end'], s['text']))
    print('listo', name, round(time.time() - t0, 1), 's', flush=True)
