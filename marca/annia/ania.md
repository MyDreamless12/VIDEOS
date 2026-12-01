# Doctora Ania articulada

`ania.js` arma a Ania lista para animar:

- **Cabeza:** la original del diseñador (`sprites/pose3-cabeza-*.png`), con 4 estados de ojos × 5 aperturas de boca.
- **Cuerpo:** vectorial y articulado: cuello, bata con gafete, filipina, brazos con patitas, piernas con zapatos y una cola que se mueve sola.

La ficha de posturas está en `ania-ficha.png` (se genera abriendo `ania-ficha.html`). La demostración está en `ania-demo/`.

## Uso

```js
const a = Ania(svgPadre, { sprites: '../../marca/annia/sprites/' });
a.pose({ ojos: 'abiertos', boca: 2, izq: 'saludo', der: 'bolsa', t }).place(x, yPies, escala);
```

- `place(x, y, escala, opacidad, giro)`: `(x, y)` es el punto entre los pies. A escala 1 mide 2430 px de alto: ~0.4 en 16:9 y ~0.48 en 9:16.
- `ojos`: `abiertos`, `medio`, `cerrados` (sonrisa con ojos cerrados al reír o celebrar), `guino`.
- `boca`: 0 (sonrisa cerrada) a 4 (muy abierta). Con el motor común: `boca: mouthAt(t)`, `ojos: eyesAt(t)` para hablar y parpadear.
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

Manos disponibles para posturas propias: `abierta`, `relajada`, `puno`, `senala`, `pulgar`, `bolsa`.

## Piernas (`pIzq`, `pDer`) y caminar

Postura o `[cadera°, rodilla°, escala del muslo]`: `de_pie`, `paso`, `sentado`, `cuclillas`, `cruzada`.

`Ania.caminar(fase)` devuelve piernas, brazos, `bob` (rebote, en unidades de diseño) y `tilt` para un paso de frente. Una fase completa son dos pasos. Ejemplo:

```js
const w = Ania.caminar(t * 1.2);
a.pose({ ...w, t, ojos: eyesAt(t), boca: mouthAt(t) }).place(x, yPies + w.bob * escala, escala);
```

`Ania.imagenes(rutaSprites)` da las 20 imágenes de la cabeza, para ponerlas en `CONFIG.precargar`.

## Movimientos naturales

- Brazos y piernas son curvas continuas: el codo y la rodilla se doblan sin bisagra visible.
- Si pasas `t` (segundos) en cada cuadro, Ania respira, reparte el peso de un pie a otro y la cola se mece. Además, brazos, piernas, cabeza e inclinación llegan a su postura con inercia (un pequeño rebote al detenerse) en lugar de saltar de golpe.
- Al moverla con `place()`, el cuerpo se inclina según la velocidad y la cola se queda un poco atrás.
- `Ania.caminar(fase)` mece la cadera y los hombros y dobla la rodilla al dar el paso.

## Perfil y espalda (`ania-vistas.js`)

Hay que cargarlo después de `ania.js`.

```js
const p = Ania.perfil(svgPadre);           // mira a la derecha; escala negativa = mira a la izquierda
const w = Ania.caminarPerfil(fase);        // ciclo de paso de lado
p.pose({ ...w, t, ojos, boca }).place(x, yPies + w.bob * escala, escala);
const e = Ania.espalda(svgPadre);          // mismas posturas que la vista de frente
e.pose({ t, izq: 'saludo' }).place(x, yPies, escala);
```

- **Perfil:** cabeza nueva dibujada en su estilo, con ojos (abiertos, medio, cerrados) y 5 aperturas de boca para hablar. Brazos `cerca` y `lejos`, piernas `pCerca` y `pLejos` como `[cadera°, rodilla°, escala, giro del pie°]`; los valores negativos van hacia adelante.
- **Espalda:** costura y martingala de la bata y la cola al frente.
- `ania-giro.png` muestra las cuatro vistas. `ania-giro/` tiene un video corto donde camina de perfil, gira, saluda, se voltea y regresa.

## Ania en 3D (`3d/`)

- `3d/ania3d.py`: script de Blender que construye a Ania en 3D con sombreado tipo caricatura y contorno. Su cara es la del dibujo original, proyectada de frente sobre una cabeza con su misma silueta.
- `3d/ania3d.blend`: archivo editable de Blender.
- `3d/render/`: vistas de frente, tres cuartos, perfil y espalda.
- `3d/ania3d-giro.mp4`: giro de 360°.

Para volver a generarlo (Blender 4.0):

```bash
blender -b --factory-startup --python marca/annia/3d/ania3d.py -- marca/annia/3d/render/ania3d vistas 1200
```

## Límites

- En la vista de frente, las orejas y las cejas no se mueven por separado (son parte de la cabeza original).
- El cambio entre vistas (frente ↔ perfil ↔ espalda) es un giro rápido de caricatura, no una rotación continua; para una rotación continua está el modelo 3D.
- El modelo 3D todavía no tiene esqueleto para animarlo: es una base para vistas, giros y para que un animador 3D lo arme.
