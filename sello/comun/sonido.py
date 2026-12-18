"""Sonido del video «Ese sellito existe por 7 muertes». Uso: python3 sello/comun/sonido.py redes|sala
Efectos sobre la mezcla común de herramientas/sonido_mitos.py.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'herramientas'))
from sonido_mitos import S, pon, mezclar


def efectos(fx, T, inicio, larga):
    # la sala: el señor Rodrigo forcejea con el sellito
    for i in range(5): pon(fx, S.clic(), .4 + i * .55, -16)
    pon(fx, S.boing(.4, 300), T('rodrigo', 'quita') - .3, -13)
    # el gancho: tono grave y el «7»
    g = inicio('gancho'); pon(fx, S.whoosh(.6), g - .35, -12); pon(fx, S.golpe(50, .9), g, -10)
    pon(fx, S.golpe(70, .4), T('gancho', '7') - .1, -8)
    # 1982: periódico, Chicago, el anaquel y las 7 personas
    h = inicio('historia'); pon(fx, S.whoosh(.5), h - .3, -13); pon(fx, S.pop(700), h + .1, -14); pon(fx, S.pop(900), T('historia', 'chicago') - .3, -14)
    m = T('historia', 'murieron')
    for i in range(7): pon(fx, S.bip(220, .08), m - .5 + i * .08, -20)
    if larga:
        p = inicio('pista'); pon(fx, S.whoosh(.5), p - .3, -13); pon(fx, S.golpe(55, .6), T('pista', 'terrible') - .2, -12)
        pon(fx, S.whoosh(.5, False), T('pista', 'sacaba'), -16); pon(fx, S.pop(500), T('pista', 'veneno') - .4, -14); pon(fx, S.whoosh(.5), T('pista', 'dejar') - .2, -16)
    else:
        pon(fx, S.whoosh(.5, False), T('historia', 'sacaba'), -16); pon(fx, S.pop(500), T('historia', 'veneno') - .4, -14); pon(fx, S.whoosh(.5), T('historia', 'regresaba') - .2, -16)
    # el caso sin resolver y el cambio
    c = inicio('cambio'); pon(fx, S.whoosh(.5), c - .3, -13); pon(fx, S.sello(), T('cambio', 'culpable') - .1, -9)
    if larga:
        pon(fx, S.whoosh(.8, False), T('cambio', 'empresa'), -15); pon(fx, S.golpe(110, .2), T('cambio', '1983') - .3, -10); pon(fx, S.golpe(110, .2), T('cambio', '1983') - .05, -12)
        se = inicio('sellos'); pon(fx, S.whoosh(.5), se - .3, -13)
        for i, w in enumerate(('caja', 'sello', 'tapa')): pon(fx, S.pop(800 + 150 * i), T('sellos', w) - .3, -13)
        pon(fx, S.ding((84, 88)), T('sellos', 'nota') - .4, -12)
    else:
        pon(fx, S.pop(900), T('cambio', 'desde') - .3, -13); pon(fx, S.ding((84, 88)), T('cambio', 'nota') - .5, -12)
    # doña Lupita se burla
    pon(fx, S.whoosh(.5), inicio('lupita') - .35, -13); pon(fx, S.boing(.4, 340), T('lupita', 'quejandote'), -15)
    # el consejo
    co = inicio('revisa' if larga else 'consejo'); pon(fx, S.whoosh(.5), co - .3, -13)
    if larga:
        for i, w in enumerate(('sello', 'caducada', 'registro')): pon(fx, S.ding((84 + 3 * i,)), T('revisa', w) - .3, -14)
        ti = T('revisa', 'tianguis')
    else:
        pon(fx, S.bip(330, .2), T('consejo', 'roto') - .05, -13); ti = T('consejo', 'tianguis')
    pon(fx, S.golpe(70, .25), ti - .1, -10); pon(fx, S.bip(330, .2), ti - .1, -14)
    # la farmacia y el cierre
    f = inicio('farmacia'); pon(fx, S.whoosh(.5), f - .3, -13); pon(fx, S.ding((86, 91)), T('farmacia', 'selladas') - .2, -11); pon(fx, S.pop(1000), T('farmacia', 'registro') - .3, -14)
    ci = inicio('cierre'); pon(fx, S.brillo(), ci - .2, -11); pon(fx, S.ding((79, 84, 88, 91), .1), T('cierre', 'estamos') - .1, -10)


mezclar(__file__, {'redes': 52.8, 'sala': 111.5}, efectos, bajita=[('lupita', 'revisa'), ('lupita', 'consejo')])
