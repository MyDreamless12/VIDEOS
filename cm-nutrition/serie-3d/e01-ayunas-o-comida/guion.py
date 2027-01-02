# Guion del episodio 1 de la serie en 3D: «¿En ayunas o con comida?». Fuente única del texto de la voz.
ESCENAS = [
    ('gancho',  '¿La creatina se toma en ayunas o con comida? Una sube en elevador directo. La otra se para en cada piso. ¿Cuál gana?'),
    ('ayunas',  'En ayunas no hay nadie más adentro: sube directo a tu sangre.'),
    ('comida',  'Con comida, se suben el pollo, el arroz y el aguacate… y llega más despacio.'),
    ('balanza', 'Pero mira: al final, llega casi la misma cantidad.'),
    ('tinaco',  'Y tu músculo no la gasta al instante: la guarda, como un tinaco. Ese tinaco tarda unas cuatro semanas en llenarse, así que llegar primero no cambia casi nada.'),
    ('estudio', 'Lo que sí cambia es pasarte. En un estudio con futbolistas, con diez gramos de una sola vez, más de la mitad tuvo diarrea. Con tomas de cinco, fue la mitad.'),
    ('toma',    'Así que un scoop de tu creatina CM Nutrition: cinco gramos, con agua. Y si en ayunas te cae pesada, tómala con comida.'),
    ('podio',   'No gana la de ayunas ni la de comida: gana la de todos los días.'),
    ('cierre',  'Mándaselo a ese amigo que se toma la creatina con cronómetro en mano.'),
]
TEXTO = '\n\n'.join(t for _, t in ESCENAS)
if __name__ == '__main__':
    print(TEXTO); print('\ncaracteres', len(TEXTO), '· créditos (bytes)', len(TEXTO.encode()))
