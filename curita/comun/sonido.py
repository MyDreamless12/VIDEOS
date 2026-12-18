"""Sonido del video «La curita se inventó por amor». Uso: python3 curita/comun/sonido.py redes|sala
Efectos sobre la mezcla común de herramientas/sonido_mitos.py.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'herramientas'))
from sonido_mitos import S, pon, mezclar


def efectos(fx, T, inicio, larga):
    # la sala: doña Lupita se corta; al señor Rodrigo se le prende el foco
    pon(fx, S.golpe(90, .2), T('lupita', 'corte') - .5, -12); pon(fx, S.boing(.35, 360), T('lupita', 'corte') - .2, -15)
    pon(fx, S.ding((91, 96), .06), T('rodrigo', 'invento') - .25, -13)
    # el gancho: la curita, el esposo, la esposa y la cocina
    g = inicio('gancho'); pon(fx, S.whoosh(.6), g - .35, -12); pon(fx, S.pop(800), g + .05, -12)
    pon(fx, S.pop(600), T('gancho', 'esposo') - .3, -14); pon(fx, S.pop(700), T('gancho', 'esposa') - .3, -14); pon(fx, S.ding((84, 88)), T('gancho', 'esposa') + .2, -13)
    pon(fx, S.whoosh(.3), T('gancho', 'cocina') - .4, -15)
    # la historia: hace más de cien años, Josephine se cortaba y se quemaba; Earle y la fábrica de gasas
    h = inicio('historia'); pon(fx, S.whoosh(.5), h - .3, -13); pon(fx, S.pop(900), T('historia', 'estados') - .3, -14)
    pon(fx, S.pop(700), T('historia', 'josephine') - .4, -14); pon(fx, S.clic(), T('historia', 'cortaba') - .1, -14); pon(fx, S.whoosh(.4), T('historia', 'quemaba') - .3, -16)
    if larga: pon(fx, S.boing(.4, 240), T('historia', 'dedos') - .3, -15)
    pon(fx, S.pop(600), T('historia', 'earle') - .4, -14); pon(fx, S.servo(.5), T('historia', 'empresa') - .4, -17)
    # el invento: cinta, cuadritos de gasa, tela; se curaba sola; nació la curita
    i = inicio('invento'); pon(fx, S.whoosh(.5), i - .3, -13)
    for k in range(4): pon(fx, S.pop(700 + 80 * k), T('invento', 'cuadritos') - .4 + k * .18, -15)
    pon(fx, S.whoosh(.5, False), T('invento', 'tapo') - .2, -15); pon(fx, S.ding((84, 88)), T('invento', 'sola') - .2, -12)
    pon(fx, S.pop(600), T('invento', 'jefe') - .4, -14); pon(fx, S.brillo(1.0), T('invento', 'nacio') - .3, -11)
    if larga:
        v = inicio('ventas'); pon(fx, S.whoosh(.5), v - .3, -13)
        for k in range(5): pon(fx, S.clic(), T('ventas', 'tijeras') - .2 + k * .45, -15)
        pon(fx, S.whoosh(.8, False), T('ventas', 'vendian') - .3, -15); pon(fx, S.pop(900), T('ventas', 'cortaditas') - .4, -13)
        for k in range(4): pon(fx, S.pop(800 + 60 * k), T('ventas', 'casas') - .4 + k * .15, -15)
        pon(fx, S.ding((84, 88, 91)), T('ventas', 'casas'), -13)
    # doña Lupita: «¿y tú cuándo me inventas algo?» (al foco se le va la luz)
    pon(fx, S.whoosh(.5), inicio('lupita2') - .35, -13); pon(fx, S.bip(220, .3), T('lupita2', 'inventas'), -16)
    # si te cortas
    c = inicio('corte'); pon(fx, S.whoosh(.5), c - .3, -13)
    for k, w in enumerate(('presiona', 'lava', 'tapalo')): pon(fx, S.ding((84 + 3 * k,)), T('corte', w) - .3, -14)
    if larga:
        pon(fx, S.bip(880, .1), T('corte', 'sigue') - .2, -16)
        m = inicio('cortemed'); pon(fx, S.whoosh(.5), m - .3, -13)
        for w in ('grande', 'cara', 'palma', 'duerme', 'roja', 'sucio'): pon(fx, S.pop(800), T('cortemed', w) - .3, -15)
        pon(fx, S.ding((86, 91)), T('cortemed', 'tetanos') - .3, -13)
    # si te quemas
    q = inicio('quemada'); pon(fx, S.whoosh(.5), q - .3, -13); pon(fx, S.burbujas(1.5), T('quemada', 'agua') - .3, -18); pon(fx, S.bip(880, .1), T('quemada', '20') - .3, -15)
    for w in (('hielo', 'mantequilla', 'cremas') if larga else ('hielo', 'mantequilla')): pon(fx, S.golpe(70, .25), T('quemada', w) - .2, -12); pon(fx, S.bip(330, .2), T('quemada', w) - .2, -15)
    if larga:
        pon(fx, S.pop(700), T('quemada', 'anillos') - .3, -14); pon(fx, S.whoosh(.5, False), T('quemada', 'plastico') - .3, -15)
        qm = inicio('quemamed'); pon(fx, S.whoosh(.5), qm - .3, -13)
        for w in ('grande', 'cara', 'manos', 'pies', 'ampollas'): pon(fx, S.pop(800), T('quemamed', w) - .3, -15)
    # la farmacia y el cierre
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13)
    if not larga:
        for w in ('grande', 'profunda', 'sangrar'): pon(fx, S.pop(700), T('farmacia', w) - .2, -14)
        pon(fx, S.whoosh(.5), T('farmacia', 'farmacias') - .5, -14)
    pon(fx, S.ding((86, 91)), T('farmacia', 'curacion') - .2, -11); pon(fx, S.pop(1000), T('farmacia', 'sucursales') - .3, -14)
    ci = inicio('cierre'); pon(fx, S.brillo(), ci - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


mezclar(__file__, {'redes': 67.2, 'sala': 126.5}, efectos, bajita=[('lupita2', 'corte')])
