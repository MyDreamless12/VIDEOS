"""«Oído por medición»: compara tomas de voz contra una voz de referencia y mide cómo suenan.

Claude no puede escuchar audio. Esta herramienta convierte lo que se oye en números e imágenes que sí puede revisar:
  1. Misma voz: similitud de hablante (0 a 1) con el modelo de verificación WavLM de Microsoft
     (microsoft/wavlm-base-plus-sv). Arriba de ~0.86 se considera la misma persona.
  2. Entonación y ritmo: tono medio, rango de entonación en semitonos (más rango = menos monótona), pausas.
  3. Imagen: la curva de entonación de cada toma sobre su espectrograma (PNG), para verla.
Se probó también un detector de emociones entrenado con voces mexicanas (MESD) y se descartó: calificó la muestra
tranquila de DULA PRO como 40 % «enojo», así que sus resultados no son confiables con voz sintética.

Uso: python3 herramientas/escuchar_voz.py <referencia.mp3> <toma1.mp3> [toma2.mp3 ...] [--png salida.png]
Necesita: torch, transformers, librosa y Pillow (en el mismo entorno de herramientas/visemas.py). La primera vez descarga
el modelo (~400 MB) a la carpeta de Hugging Face (variable HF_HOME).
No sustituye a una persona: no detecta errores de pronunciación sutiles, el ritmo cómico ni el balance de la mezcla.
"""
import argparse, os, warnings
import numpy as np
warnings.filterwarnings('ignore')
import librosa, torch
from PIL import Image, ImageDraw, ImageFont
from transformers import AutoFeatureExtractor, WavLMForXVector

SR = 16000
MOD_VOZ = 'microsoft/wavlm-base-plus-sv'


def cargar(ruta):
    y, _ = librosa.load(ruta, sr=SR, mono=True); return y


def huella(y, fe, mod):
    """Huella de la voz: promedio de los vectores de hablante de ventanas de 6 s."""
    vs = []
    for i in range(0, max(1, len(y) - SR * 2), SR * 6):
        trozo = y[i:i + SR * 6]
        if len(trozo) < SR * 2: continue
        with torch.no_grad():
            e = mod(**fe(trozo, sampling_rate=SR, return_tensors='pt')).embeddings[0]
        vs.append(torch.nn.functional.normalize(e, dim=-1).numpy())
    v = np.mean(vs, 0); return v / np.linalg.norm(v)


def entonacion(y):
    f0, vf, _ = librosa.pyin(y, fmin=100, fmax=700, sr=SR, frame_length=1024, hop_length=160)
    h = f0[vf & ~np.isnan(f0)]; st = 12 * np.log2(h / 100)
    iv = librosa.effects.split(y, top_db=35); pausas = [(iv[i + 1][0] - iv[i][1]) / SR for i in range(len(iv) - 1)]
    return dict(hz=float(np.median(h)), rango=float(np.percentile(st, 95) - np.percentile(st, 5)), desv=float(st.std()),
                voz=sum(b - a for a, b in iv) / SR, pausas=sum(p for p in pausas if p > .35), f0=f0)


def dibujo(nombres, ys, f0s, salida):
    """Una franja por toma: espectrograma (gris) con la curva de entonación (amarillo) encima."""
    W, Hf = 1800, 220; img = Image.new('RGB', (W, Hf * len(ys) + 10), '#0F1E45'); d = ImageDraw.Draw(img)
    try: fuente = ImageFont.truetype('DejaVuSans-Bold.ttf', 22)
    except OSError: fuente = ImageFont.load_default()
    dur = max(len(y) for y in ys) / SR
    for k, (n, y, f0) in enumerate(zip(nombres, ys, f0s)):
        S = librosa.power_to_db(librosa.feature.melspectrogram(y=y, sr=SR, n_mels=96, hop_length=160), ref=np.max)
        S = np.clip((S + 70) / 70, 0, 1)[::-1]; w = int(W * (len(y) / SR) / dur)
        esp = Image.fromarray((S * 200).astype(np.uint8)).resize((w, Hf - 30)); img.paste(Image.merge('RGB', (esp, esp, esp)), (0, k * Hf + 30))
        pts = [(int(i / len(f0) * w), k * Hf + 30 + int((Hf - 30) * (1 - (np.log2(v / 100) * 12) / 36))) for i, v in enumerate(f0) if not np.isnan(v)]
        for p, q in zip(pts, pts[1:]):
            if q[0] - p[0] < 6: d.line([p, q], fill='#FFD43B', width=3)
        d.text((10, k * Hf + 4), n, fill='#FFFFFF', font=fuente)
    img.save(salida)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('referencia'); ap.add_argument('tomas', nargs='+'); ap.add_argument('--png')
    a = ap.parse_args()
    fv, mv = AutoFeatureExtractor.from_pretrained(MOD_VOZ), WavLMForXVector.from_pretrained(MOD_VOZ).eval()
    ref = cargar(a.referencia); h0 = huella(ref, fv, mv)
    nombres, ys, f0s = [], [], []
    print(f'{"toma":34s} {"misma voz":>9s} {"tono":>7s} {"rango":>7s} {"voz":>6s} {"pausas":>7s}')
    for ruta in [a.referencia] + a.tomas:
        y = cargar(ruta); sim = float(h0 @ huella(y, fv, mv)); E = entonacion(y)
        n = os.path.basename(ruta) + (' (referencia)' if ruta == a.referencia else '')
        print(f'{n[:34]:34s} {sim:9.3f} {E["hz"]:6.0f}Hz {E["rango"]:6.1f}st {E["voz"]:5.1f}s {E["pausas"]:6.1f}s')
        nombres.append(f'{os.path.basename(ruta)}  ·  tono {E["hz"]:.0f} Hz  ·  rango {E["rango"]:.1f} st'); ys.append(y); f0s.append(E['f0'])
    if a.png: dibujo(nombres, ys, f0s, a.png); print('imagen:', a.png)


if __name__ == '__main__':
    main()
