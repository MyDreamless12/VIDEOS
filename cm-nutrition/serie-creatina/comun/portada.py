"""Portada de un video para Instagram/TikTok (1080 × 1920) a partir de un cuadro del gancho.

Uso: python3 cm-nutrition/serie-creatina/comun/portada.py <cuadro.png> <salida.jpg> [desplazamiento]

En la cuadrícula del perfil, Instagram muestra solo el centro 3:4 de la portada (de y = 240 a y = 1680). El cuadro se
recorre hacia abajo `desplazamiento` píxeles (130 por omisión: los titulares de la serie empiezan arriba, cerca de
y = 150) para que el texto del gancho quede completo dentro de ese recorte; el hueco de arriba se rellena con el mismo
cuadro desenfocado y oscurecido. Con un desplazamiento negativo el cuadro sube (para textos que van abajo).
"""
import sys
from PIL import Image, ImageFilter, ImageEnhance

def portada(entrada, salida, dy=130):
    f = Image.open(entrada).convert('RGB').resize((1080, 1920))
    fondo = ImageEnhance.Brightness(f.filter(ImageFilter.GaussianBlur(40))).enhance(0.4)
    out = fondo.copy()
    # el cuadro, recorrido; una orilla de 60 px se funde con el fondo para que no se note el corte
    capa = Image.new('RGB', (1080, 1920)); capa.paste(f, (0, dy))
    mascara = Image.new('L', (1080, 1920), 0); m = Image.new('L', (1080, 1920), 255)
    mascara.paste(m, (0, dy))
    if dy > 0:
        for i in range(60): mascara.paste(int(255 * i / 60), (0, dy + i, 1080, dy + i + 1))
    elif dy < 0:
        b = 1920 + dy
        for i in range(60): mascara.paste(int(255 * i / 60), (0, b - i - 1, 1080, b - i))
    out.paste(capa, (0, 0), mascara)
    out.save(salida, quality=90)

if __name__ == '__main__':
    portada(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 130)
