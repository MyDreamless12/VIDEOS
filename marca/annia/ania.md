# Doctora Ania articulada

`ania.js` arma a Ania lista para animar:

- **Cabeza:** la original del diseñador, con 4 estados de ojos, sin la boca ni los bigotes (`sprites/cabeza-limpia/`, generada con `limpiar_cabeza.py`).
- **Boca, lengua, dientes, barbilla y bigotes:** vectoriales y articulados (desde el 3 de diciembre de 2026), calcados de las 11 bocas de sus videos originales (`sprites/bocas/`, ver su `LEEME.md`). Hoja de diseño: `hoja-bocas.png`.
- **Cuerpo:** vectorial y articulado: cuello, bata con gafete, filipina, brazos con patitas, piernas con zapatos y una cola que se mueve sola.

La ficha de posturas está en `ania-ficha.png` (se genera abriendo `ania-ficha.html`). La demostración está en `ania-demo/`.

## Uso

```js
const a = Ania(svgPadre, { sprites: '../../marca/annia/sprites/' });
a.pose({ ojos: 'abiertos', boca: 'abierta', izq: 'saludo', der: 'bolsa', t }).place(x, yPies, escala);
```

- `place(x, y, escala, opacidad, giro)`: `(x, y)` es el punto entre los pies. A escala 1 mide 2430 px de alto: ~0.4 en 16:9 y ~0.48 en 9:16.
- `ojos`: `abiertos`, `medio`, `cerrados` (sonrisa con ojos cerrados al reír o celebrar), `guino`.
- `boca`: con el motor común, **`boca: bocaAt(t)`** hace que hable sincronizada con la voz, sonido por sonido (ver «Boca articulada» abajo). Si la locución no se preparó con `herramientas/visemas.py`, imita el ritmo de sus videos originales. `ojos: eyesAt(t)` la hace parpadear. Para fijar una boca:
  - un sonido de `Ania.VISEMAS`: `silencio`, `respiro`, `a`, `e`, `i`, `o`, `u`, `m` (m, b, p), `f`, `s`, `ch`, `y` (y, ll, ñ), `l`, `n` (n, t), `d` (d suave), `r`, `k` (k, g, j);
  - el nombre de una de las 11 bocas originales (`Ania.BOCAS`): `cerrada`, `dientes`, `dientes-2`, `dientes-chica`, `o`, `lengua-1`, `lengua-2`, `lengua-3`, `abierta`, `abierta-2`, `muy-abierta`;
  - un número 0–4;
  - o un objeto con los números de la boca (abajo).
- `sonrisa` (−1 seria … 1 sonriente): cambia la forma de la boca sin cortar el habla; pasa de un gesto a otro con suavidad.
- `tilt`: inclinación de la cabeza en grados.
- `t`: tiempo en segundos para el vaivén de la cola. `cola`: amplitud (0 = quieta).
- `estetoscopio: true`, `gafete: false`, `sombra: false`.

## Brazos (`izq`, `der`)

Nombre de postura o `[hombro°, codo°, mano, ángulo de la mano°]`. `wigI` y `wigD` suman un balanceo (para saludar).

| Postura | Mano |
|---|---|
| `abajo` | relajada |
| `saludo` | abierta, arriba |
| `explica` | abierta frente al pecho |
| `presenta` | palma abierta hacia un lado |
| `senalar` | dedo índice hacia el lado |
| `pulgar` | pulgar arriba frente al pecho |
| `cadera` | puño en la cadera |
| `celebra` | puño arriba |
| `bolsa` | sostiene la bolsa de Farmacias 24 Horas |
| `pensar` | puño hacia la barbilla |

Manos disponibles para posturas propias: `abierta` (o `cinco`), `suave` (mano natural al hablar), `relajada`, `puno`, `senala` (o `uno`), `dos`, `tres`, `cuatro`, `pulgar`, `bolsa`. Hoja de diseño: `hoja-manos.png`.

**Manos articuladas (3 dic):** cada mano es un conjunto de números (palma, 4 dedos y pulgar: posición, ángulo, largo, grosor y qué tan estirado está cada dedo). Si pasas `t` en cada cuadro:

- al cambiar de mano, cada número viaja con un resorte, con un pequeño desfase entre dedos: los dedos se doblan o se estiran poco a poco y el pulgar cruza por delante del puño, en vez de cambiar de dibujo de golpe;
- la mano se queda un poco atrás cuando el brazo gira rápido (arrastre de la muñeca);
- los dedos se mueven apenas mientras está quieta.

Para contar con los dedos, usa la misma postura del brazo con otra mano, por ejemplo `[150, 12, 'dos', 176]`.

## Piernas (`pIzq`, `pDer`) y caminar

Postura o `[cadera°, rodilla°, escala del muslo]`: `de_pie`, `paso`, `sentado`, `cuclillas`, `cruzada`.

`Ania.caminar(fase)` devuelve piernas, brazos, `bob` (rebote, en unidades de diseño) y `tilt` para un paso de frente. Una fase completa son dos pasos. Ejemplo:

```js
const w = Ania.caminar(t * 1.2);
a.pose({ ...w, t, ojos: eyesAt(t), boca: bocaAt(t) }).place(x, yPies + w.bob * escala, escala);
```

`Ania.imagenes(rutaSprites)` da las imágenes de la cabeza, para ponerlas en `CONFIG.precargar`.

## Boca articulada

La boca se dibuja con 11 números (`Ania.PARAMS_BOCA`), cada uno de 0 a 1 salvo que se indique:

| Número | Qué hace |
|---|---|
| `ab` | abre la mandíbula (también baja la barbilla y asiente un poco) |
| `an` | ancho: −1 redonda (o, u) … 1 estirada (i) |
| `ds`, `di` | dientes de arriba y de abajo |
| `ly`, `lx` | lengua arriba; lengua a un lado (−1 … 1) |
| `lf` | punta de la lengua entre los dientes (d suave) |
| `la` | lengua al fondo (k, g, j) |
| `lb` | labio de abajo bajo los dientes (f) |
| `ap` | labios apretados (m, b, p) |
| `so` | sonrisa (−1 … 1); se suma al parámetro `sonrisa` de la pose |

`Ania.hablar(datos, t)` hace lo que usa `bocaAt(t)`: toma los `fonemas` de la locución y mezcla los sonidos vecinos (coarticulación). Cada sonido pesa según qué tan cerca está y qué tan importante es cada número para ese sonido: los labios se cierran de verdad en m, b, p; la lengua sube en l, n, t, d, r; en las vocales manda la apertura. La boca va 40 ms adelantada a la voz; la sílaba tónica y la voz fuerte abren más; dos sonidos iguales seguidos no quedan idénticos; la rr hace aletear la punta de la lengua, y en las pausas cortas toma aire.

Los bigotes giran desde su raíz con la boca (se estiran al sonreír o decir «i» y se juntan en «o» y «u») y se mecen un poco. **Límite:** las chapitas de las mejillas son parte del dibujo de los ojos y no se mueven.

## Diseño del cuerpo

Proporciones tomadas del dibujo original (pose 6, de pie), con acabado de serie animada:

- **Silueta:** hombros angostos (alrededor del 60–70% del ancho de la cabeza), cintura marcada y cadera y muslos llenos que se afinan hasta tobillos finos.
- **Bata:** entallada en la cintura; se abre abajo como falda y deja ver los muslos.
- **Postura:** de pie, en «A» con los pies un poco separados. En reposo, los brazos quedan ligeramente separados del cuerpo para que se lea la cintura.
- **Acabado:** contorno fino en el pantalón y los tenis, sombreado plano en filipina, pantalón y cola, y la cola se afina hacia la punta. La cabeza original va 6% más grande para acercarse a la proporción del dibujo.
- **Patitas (3 dic):** redibujadas en el estilo de los dibujos originales: dedos redondeados, uñitas oscuras, almohadilla en la palma, nudillos marcados y contorno fino. El puño lleva el pulgar envolviendo los dedos, el índice que señala tiene su uñita, y en «pulgar arriba» y «explica» la muñeca sigue al antebrazo como una muñeca real.
- **Cuello corto (3 dic):** la cabeza va 50 unidades más abajo (constante `CUELLO` en `ania.js`), como en los dibujos originales.
- **La bata cubre la cadera (3 dic):** la bata es más amplia abajo y la cadera se mece junto con ella al caminar (los pies no se deslizan); el vuelo de la bata es más suave, así que el pantalón solo asoma por debajo del dobladillo.

## Movimientos naturales

- Brazos y piernas son curvas continuas: el codo y la rodilla se doblan sin bisagra visible.
- Si pasas `t` (segundos) en cada cuadro, Ania respira, reparte el peso de un pie a otro y la cola se mece. Además, brazos, piernas, cabeza e inclinación llegan a su postura con inercia (un pequeño rebote al detenerse) en lugar de saltar de golpe.
- Al moverla con `place()`, el cuerpo se inclina según la velocidad y la cola se queda un poco atrás.
- `Ania.caminar(fase)` mece la cadera y los hombros y dobla la rodilla al dar el paso.
- **Orejas:** se recortaron del dibujo original y se mueven solas con pequeños tics de gato. También reaccionan al brincar, y `orejas` las abre (positivo) o las cierra (negativo); acepta un número para ambas o `[izq, der]` para moverlas por separado.
- **Estirar y aplastar:** al subir o bajar rápido se estira un poco y al aterrizar se aplasta. `estira` lo fuerza (por ejemplo 0.92 al agacharse antes de brincar).
- **Cabeza con retraso:** al moverse en vertical, la cabeza sigue al cuerpo con un leve rezago y rebota al detenerse.
- **Bata con vuelo:** se queda un poco atrás al desplazarse y se mece con la cadera.
- **Gestos al hablar:** la cabeza asiente levemente según la apertura de la boca y la barbilla baja con la mandíbula. `enfasis` (0 a 1) la hace asentir más para remarcar una palabra.

## Con lentes

Cuando se pida un video de Ania con lentes, el modelo de referencia está en `referencias/lentes/` (lentes rectangulares grandes, rojo de la marca `#FD4C56`, micas transparentes).

## Límites

- En la vista de frente, las cejas y las chapitas de las mejillas no se mueven (son parte de la cabeza original).
- Ania se usa solo de frente, en 2D: no tiene vistas de perfil ni de espaldas.
