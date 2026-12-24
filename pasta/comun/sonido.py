"""Sonido del video «¿Pasta de dientes en una quemadura?». Uso: python3 pasta/comun/sonido.py redes|sala
Efectos sobre la mezcla común de herramientas/sonido_mitos.py.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'herramientas'))
from sonido_mitos import S, pon, mezclar


def efectos(fx, T, inicio, larga):
    # la sala: el señor Rodrigo se quema con el ponche; doña Lupita trae la pasta
    pon(fx, S.golpe(90, .25), T('rodrigo', 'queme') - .35, -11); pon(fx, S.boing(.4, 380), T('rodrigo', 'queme') - .1, -14)
    pon(fx, S.whoosh(.4), inicio('lupita') - .2, -15); pon(fx, S.pop(700), T('lupita', 'pasta') - .1, -14)
    # el gancho: ¡ALTO!
    g = inicio('gancho'); pon(fx, S.whoosh(.6), g - .35, -12); pon(fx, S.golpe(60, .5), g - .05, -9); pon(fx, S.silbato(.7), g, -16)
    pon(fx, S.ding((84, 88)), T('gancho', 'dientes', 2) - .3, -13); pon(fx, S.bip(330, .2), T('gancho', 'quemaduras') - .3, -13)
    # el mito
    m = inicio('mito'); pon(fx, S.whoosh(.5), m - .3, -13); pon(fx, S.brillo(.8), T('mito', 'fresquecita') - .3, -17)
    pon(fx, S.golpe(80, .25), T('mito', 'enfria') - .3, -12); pon(fx, S.pop(600), T('mito', 'irrita') - .2, -14)
    for k in range(3): pon(fx, S.pop(900 + 100 * k), T('mito', 'infectarla') - .3 + k * .12, -16)
    # el IMSS y los remedios que no van
    if larga:
        i = inicio('imss'); pon(fx, S.whoosh(.5), i - .3, -13); pon(fx, S.pop(800), T('imss', 'imss') - .3, -13)
        for w in ('pasta', 'clara', 'mostaza'): pon(fx, S.bip(330, .15), T('imss', w) - .2, -15)
        pon(fx, S.golpe(70, .3), T('imss', 'agravan') - .2, -12)
        for w in ('mantequilla', 'aceite', 'hielo'): pon(fx, S.bip(330, .15), T('imss', w) - .2, -15)
        # en estas fiestas: la cocina, 9 de cada 10, los líquidos calientes y los cohetes
        c = inicio('casa'); pon(fx, S.whoosh(.5), c - .3, -13)
        for k in range(10): pon(fx, S.pop(700 + 40 * k, .08), T('casa', '9') - .5 + k * .06, -19)
        pon(fx, S.ding((84, 88)), T('casa', '9') - .1, -13); pon(fx, S.burbujas(1.5), T('casa', 'liquidos') - .4, -17)
        pon(fx, S.golpe(70, .3), T('casa', 'cohetes') - .1, -10); pon(fx, S.bip(330, .2), T('casa', 'cohetes') - .1, -14)
        pon(fx, S.whoosh(.5), inicio('lupita2') - .35, -14)
    else:
        pon(fx, S.whoosh(.5), T('mito', 'imss') - .5, -14); pon(fx, S.golpe(70, .3), T('mito', 'agravan') - .2, -12)
        o = inicio('otros'); pon(fx, S.whoosh(.5), o - .3, -13)
        for w in ('mantequilla', 'aceite', 'clara', 'hielo'): pon(fx, S.bip(330, .15), T('otros', w) - .2, -15)
    # lo que sí: agua corriendo 20 minutos, anillos, plástico (larga: ampollas, médico)
    a = inicio('agua'); pon(fx, S.whoosh(.5), a - .3, -13); pon(fx, S.ding((84, 91)), a, -13); pon(fx, S.burbujas(2.0), T('agua', 'agua') - .2, -17)
    pon(fx, S.bip(880, .1), T('agua', '20') - .3, -15); pon(fx, S.pop(800), T('agua', 'anillos') - .3, -14); pon(fx, S.whoosh(.5, False), T('agua', 'plastico') - .3, -15)
    if larga:
        pon(fx, S.bip(330, .2), T('agua', 'ampollas') - .2, -14)
        md = inicio('medico'); pon(fx, S.whoosh(.5), md - .3, -13)
        for w in ('grande', 'cara', 'manos', 'pies', 'genitales', 'quimicos', 'electricidad'): pon(fx, S.pop(800), T('medico', w) - .3, -15)
    # remate: ¡pues para tus dientes, Rodrigo!
    pon(fx, S.whoosh(.5), inicio('rodrigo2') - .35, -13); fin = 'lupita3' if larga else 'lupita2'
    pon(fx, S.boing(.45, 330), T(fin, 'dientes') - .1, -14); pon(fx, S.brillo(.8), T(fin, 'dientes'), -15)
    # la farmacia y el cierre
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13)
    if not larga:
        for w in ('grande', 'profunda'): pon(fx, S.pop(700), T('farmacia', w) - .2, -14)
        pon(fx, S.whoosh(.5), T('farmacia', 'farmacias') - .5, -14)
    pon(fx, S.ding((86, 91)), T('farmacia', 'curacion') - .2, -11); pon(fx, S.pop(1000), T('farmacia', 'sucursales') - .3, -14)
    ci = inicio('cierre'); pon(fx, S.brillo(), ci - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


mezclar(__file__, {'redes': 58.1, 'sala': 123.3}, efectos, bajita=[('rodrigo2', 'farmacia'), ('lupita2', 'agua')])
