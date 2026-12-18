"""Sonido del video «El doctor que se tomó un vaso de bacterias». Uso: python3 ulcera/comun/sonido.py redes|sala
Efectos sobre la mezcla común de herramientas/sonido_mitos.py.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'herramientas'))
from sonido_mitos import S, pon, mezclar


def efectos(fx, T, inicio, larga):
    # la sala: el señor Rodrigo muerde su chile y doña Lupita lo regaña
    pon(fx, S.clic(), .5, -15); pon(fx, S.clic(), .75, -17)
    pon(fx, S.boing(.4, 320), T('lupita', 'ulcera') - .1, -14)
    if larga: pon(fx, S.boing(.4, 260), inicio('rodrigo1') + .1, -15)
    # el gancho: el chile, la úlcera y el vaso de bacterias
    g = inicio('gancho'); pon(fx, S.whoosh(.6), g - .35, -12); pon(fx, S.golpe(60, .5), g, -11)
    pon(fx, S.pop(800), T('gancho', 'chile') - .2, -14); pon(fx, S.bip(330, .15), T('gancho', 'ulcera') - .1, -15)
    pon(fx, S.whoosh(.4), T('gancho', 'vaso') - .3, -14); pon(fx, S.burbujas(1.0), T('gancho', 'vaso'), -18); pon(fx, S.golpe(70, .3), T('gancho', 'demostrar') - .1, -11)
    # lo que se creía en los ochenta
    h = inicio('antes' if larga else 'historia'); e = 'antes' if larga else 'historia'
    pon(fx, S.whoosh(.5), h - .3, -13)
    for w in ('chile', 'estres', 'acido'): pon(fx, S.pop(700), T(e, w) - .3, -14)
    if larga:
        pon(fx, S.pop(600), T('antes', 'dieta') - .3, -14); pon(fx, S.boing(.4, 240), T('antes', 'aguantarse'), -16)
        # Warren, la bacteria en espiral y la incubadora en Semana Santa
        w = inicio('warren'); pon(fx, S.whoosh(.5), w - .3, -13); pon(fx, S.pop(900), T('warren', 'perth') - .1, -14)
        pon(fx, S.pop(1100), T('warren', 'espiral') - .4, -13); pon(fx, S.bip(300, .2), T('warren', 'nada') - .1, -14)
        pon(fx, S.pop(700), T('warren', 'semana') - .4, -14); pon(fx, S.servo(.5), T('warren', 'incubadora') - .4, -16)
        pon(fx, S.ding((84, 88, 91)), T('warren', 'crecio') - .2, -11)
        # nadie les creía
        n = inicio('nadie'); pon(fx, S.whoosh(.5), n - .3, -13); pon(fx, S.burbujas(1.5), T('nadie', 'acido') - .3, -19); pon(fx, S.golpe(55, .5), T('nadie', 'imposible') - .2, -11)
    else:
        pon(fx, S.pop(900), T('historia', 'australia') - .3, -14); pon(fx, S.pop(1100), T('historia', 'bacteria') - .4, -13)
        pon(fx, S.bip(300, .2), T('historia', 'nadie') - .1, -14)
    # el vaso: se lo toma, se enferma y tenía razón
    v = inicio('vaso'); pon(fx, S.whoosh(.5), v - .3, -13); pon(fx, S.burbujas(1.6), T('vaso', 'vaso') - .1, -15)
    if larga:
        for i, w in enumerate(('nauseas', 'vomito', 'aliento')): pon(fx, S.boing(.35, 220 + 30 * i), T('vaso', w) - .2, -16)
        pon(fx, S.golpe(80, .25), T('vaso', 'nauseas') - .3, -12)
    else:
        pon(fx, S.golpe(80, .25), T('vaso', 'enfermo') - .3, -11); pon(fx, S.boing(.4, 220), T('vaso', 'enfermo'), -15)
    pon(fx, S.ding((84, 88, 91)), T('vaso', 'razon') - .3, -10)
    # el Nobel
    nb = inicio('nobel'); pon(fx, S.whoosh(.5), nb - .3, -13); pon(fx, S.brillo(1.0), T('nobel', 'nobel') - .3, -11)
    # hoy: la bacteria y los antiinflamatorios
    ho = inicio('hoy'); pon(fx, S.whoosh(.5), ho - .3, -13); pon(fx, S.pop(1000), T('hoy', 'helicobacter') - .3, -13); pon(fx, S.pop(800), T('hoy', 'antiinflamatorios') - .3, -13)
    if larga:
        pon(fx, S.pop(900), T('hoy', 'mitad') - .3, -14)
        # señales de alarma
        se = inicio('senales'); pon(fx, S.whoosh(.5), se - .3, -13)
        for w in ('ardor', 'llenas'): pon(fx, S.pop(800), T('senales', w) - .3, -14)
        for w in ('vomitas', 'heces'): pon(fx, S.bip(520, .12), T('senales', w) - .3, -15)
        pon(fx, S.golpe(70, .3), T('senales', 'urgencias') - .2, -10)
    # el señor Rodrigo pregunta por su chile
    pon(fx, S.whoosh(.5), inicio('rodrigo2' if larga else 'rodrigo') - .35, -13)
    # el consejo
    co = inicio('consejo'); pon(fx, S.whoosh(.5), co - .3, -13); pon(fx, S.ding((84, 88)), T('consejo', 'cae') - .3, -13)
    pon(fx, S.bip(330, .2), T('consejo', 'automediques') - .3, -13); pon(fx, S.ding((86, 91)), T('consejo', 'medico') - .3, -12)
    if larga: pon(fx, S.pop(900), T('consejo', 'ulceras') - .3, -14)
    # la farmacia y el cierre
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13); pon(fx, S.ding((86, 91)), T('farmacia', 'medico') - .2, -11)
    ci = inicio('cierre'); pon(fx, S.brillo(), ci - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


mezclar(__file__, {'redes': 62.2, 'sala': 138.7}, efectos, bajita=[('rodrigo', 'consejo'), ('rodrigo2', 'consejo')])
