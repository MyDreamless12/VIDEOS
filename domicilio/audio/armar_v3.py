"""Arma la locución v3 de la chilena (voz DULA PRO, drama-3) a partir de las cuatro partes de audio/partes-v3/.

Uso: python3 domicilio/audio/armar_v3.py   (desde la raíz del repositorio)
1. Recorta el «¡Goooool!» de la parte a (dura casi 4 s) con un fundido.
2. Ajusta cada parte con herramientas/ajustar_voz.py (las partes de la chilena y la caída casi no se tocan,
   para no perder el suspenso y la pausa de la caída).
3. Las une con silencios que dejan tiempo a la caída, al cambio a la casa y al «¡crac!» de la espalda.
Escribe audio/locucion-dulapro-v3.wav.
"""
import os, subprocess, tempfile, wave
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
P = os.path.join(AQUI, 'partes-v3'); SR = 48000
CORTE_GOL, FUNDIDO = 8.6, .3                     # en la parte a original: el gol empieza en 6.6 s
AJUSTE = {'a': (1.08, .5), 'b': (1.0, 2.0), 'c1': (1.12, .4), 'c2': (1.12, .35)}   # (tempo, pausa máxima)
SILENCIO = [('a', .05), ('b', 1.0), ('c1', 1.1), ('c2', 2.4)]                       # silencio después de cada parte


def leer(ruta):
    with tempfile.TemporaryDirectory() as d:
        w = os.path.join(d, 'x.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ruta, '-ac', '1', '-ar', str(SR), w], check=True)
        f = wave.open(w); return np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(np.float32) / 32768


def escribir(ruta, x):
    with wave.open(ruta, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


with tempfile.TemporaryDirectory() as d:
    a = leer(os.path.join(P, 'a.mp3'))[:int(CORTE_GOL * SR)]
    k = int(FUNDIDO * SR); a[-k:] *= np.linspace(1, 0, k) ** 2
    escribir(os.path.join(d, 'a.wav'), a)
    piezas = []
    for nombre, sil in SILENCIO:
        ent = os.path.join(d, 'a.wav') if nombre == 'a' else os.path.join(P, nombre + '.mp3')
        sal = os.path.join(d, nombre + '-aj.wav'); tempo, pausa = AJUSTE[nombre]
        subprocess.run(['python3', os.path.join(RAIZ, 'herramientas', 'ajustar_voz.py'), ent, sal, '--pausa', str(pausa), '--tempo', str(tempo)], check=True, capture_output=True)
        x = leer(sal); piezas += [x, np.zeros(int(sil * SR), np.float32)]
        print(f'{nombre}: {len(x) / SR:.2f} s + {sil} s de silencio')
    voz = np.concatenate(piezas)
    escribir(os.path.join(AQUI, 'locucion-dulapro-v3.wav'), voz)
    print('locucion-dulapro-v3.wav:', round(len(voz) / SR, 2), 's')
