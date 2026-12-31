"""Sonido del video de Año Nuevo (cuenta regresiva con la Doctora Ania). Uso: python3 anonuevo/comun/sonido.py redes|sala
Efectos sobre la mezcla común de herramientas/sonido_mitos.py.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'herramientas'))
from sonido_mitos import S, pon, mezclar

NUM = ['10', '9', '8', '7', '6', '5', '4', '3', '2', '1']


def efectos(fx, T, inicio, larga):
    # ¡Ey!, las uvas y el 2027
    pon(fx, S.brillo(1.0), .05, -15); pon(fx, S.pop(800), T('gancho', 'uvas') - .4, -13)
    a = T('gancho', '2027'); pon(fx, S.whoosh(.5), a - .5, -13); pon(fx, S.golpe(70, .3), a - .1, -10); pon(fx, S.ding((84, 88, 91)), a, -12)
    # la cuenta regresiva: un tic que sube de tono en cada número
    pon(fx, S.whoosh(.5), inicio('cuenta') - .3, -14)
    for i, n in enumerate(NUM):
        t = T('cuenta', '1', 2) if n == '1' else T('cuenta', n)
        pon(fx, S.bip(660 + 70 * i, .12), t - .1, -12); pon(fx, S.golpe(90 + 6 * i, .18), t - .1, -14)
    # ¡Feliz Año Nuevo!: estallido, campanas y confeti
    f = T('feliz', 'feliz'); pon(fx, S.golpe(50, .7), f - .15, -8); pon(fx, S.brillo(1.6), f - .1, -10); pon(fx, S.ding((79, 84, 88, 91, 96), .07), f, -9)
    for k in range(14): pon(fx, S.pop(700 + 90 * (k % 7), .08), f + .05 + k * .07, -19)
    pon(fx, S.ding((84, 88)), T('feliz', 'salud') - .2, -13)
    # cierre
    ci = inicio('cierre'); pon(fx, S.brillo(), ci - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


mezclar(__file__, {'redes': 28.4, 'sala': 28.4}, efectos)
