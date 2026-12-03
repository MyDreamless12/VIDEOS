# Kit de la Doctora Ania

Diseños de la mascota de Farmacias 24 Horas, listos para hacer más videos con Claude. Este archivo explica qué hay en el kit, las reglas de diseño y cómo pedirle a Claude un video nuevo.

## Qué contiene

```
kit-doctora-ania/
  LEEME.md                    ← este archivo
  CONTEXTO-PROYECTO.md        ← todo el contexto del proyecto: marca, reglas, anuncios, voz, normatividad
  hoja-de-modelo.png          ← poses originales, versión articulada, expresiones, paleta y reglas
  ficha-posturas.png          ← las posturas de la versión articulada
  hoja-bocas.png              ← la boca articulada: sonidos, gestos y posiciones intermedias
  hoja-manos.png              ← las manos articuladas: formas y posiciones intermedias
  originales/                 ← dibujos del diseñador
    poses-annia-Abril.ai        archivo de Illustrator
    poses-sin-fondo/            6 poses en PNG (sin fondo) y SVG
  articulada/                 ← la Ania que se anima
    ania.js                     personaje articulado (cabeza original + cuerpo animable)
    ania.md                     guía completa de uso
    moto.js                     motoneta de reparto
    sprites/cabeza-limpia/      la cabeza con sus 4 estados de ojos, sin boca ni bigotes (ania.js los dibuja en vector)
    sprites/                    poses fijas 1, 3 y 6 (antiguas)
    sprites/bocas/              11 bocas de los videos originales (colmillos y lengua): referencia de la boca articulada
    ejemplo.html                ejemplo que se abre en el navegador
  logos/logo-1-color-recortado.png
  otros-personajes/           ← don Rodrigo Durán (rodrigo.js y su ficha)
  referencias/lentes/         ← modelo de Ania con lentes rojos
```

**Para probar el ejemplo:** descomprime el kit y abre `articulada/ejemplo.html` en Chrome o Edge. Ania entra caminando, saluda, explica, señala un letrero y brinca. Variantes:

- `ejemplo.html?fmt=9x16` muestra la versión vertical.
- `ejemplo.html?t=5` congela el segundo 5.

## Quién es la Doctora Ania

- Gata gris de ojos verdes, mascota y presentadora de **Farmacias 24 Horas** («Farmacias 24 horas Contigo»).
- **Bata blanca** con gafete «Dra. Ania» (pin rojo con cruz blanca), **filipina y pantalón azules** y **tenis rojos**. Tiene cola larga y orejas con interior durazno.
- **Es la protagonista y narradora** de todos los videos. Su voz es **DULA PRO** (voz clonada en Fish Audio).
- **Nombre:** se usa «Ania», como en su gafete. El cliente también lo escribió «Annia»; falta confirmar la ortografía oficial.

## Reglas de diseño

1. **Siempre en 2D y de frente.** No hay vistas de perfil, de espalda ni 3D: se descartaron.
2. **Proporciones del dibujo original:**
   - unas 3.5 cabezas de alto;
   - hombros angostos y cintura marcada;
   - cadera y muslos anchos que se afinan hasta tobillos finos;
   - bata entallada que se abre abajo.
3. **Movimiento natural, no de títere:**
   - brazos y piernas que se doblan en curva;
   - inercia y rebote suave al llegar a cada postura;
   - respiración y peso que pasa de un pie a otro;
   - orejas y cola siempre vivas;
   - estirar y aplastar al brincar.
4. **Su cara es la del diseñador:** ojos abiertos, parpadeo, ojos cerrados de felicidad y guiño. La boca es articulada y calcada de las 11 bocas de sus videos originales, con colmillos y lengua: tiene 17 sonidos, pasa poco a poco de uno a otro, puede sonreír o ponerse seria, y la barbilla y los bigotes se mueven con ella. Se sincroniza con la voz sonido por sonido (en el repositorio, `herramientas/visemas.py`). Ver `hoja-bocas.png`.
5. **Le habla a adultos.** En anuncios de medicamentos nunca invita a niños a tomarlos.
6. **Paleta:**

| Elemento | Color |
|---|---|
| Pelaje | #928F8B |
| Sombra del pelaje | #807C78 |
| Orejas | #F4C690 |
| Ojos | #7E8A54 |
| Contorno | #363636 |
| Rubor | #8A7860 |
| Bata | #F4F6F8 |
| Forro de la bata | #CCDCED |
| Filipina | #4680CE |
| Pantalón | #245AA8 |
| Tenis | #FC4E56 |
| Gafete | #D2D6DA |

## Cómo se anima (resumen)

Ania se dibuja con código dentro de una página HTML (SVG):

```html
<svg id="escena" width="1920" height="1080"></svg>
<script src="ania.js"></script>
<script>
  const capa = document.getElementById('escena');
  const ania = Ania(capa, { sprites: 'sprites/' });
  // en cada cuadro (t = segundos):
  ania.pose({ t, ojos: 'abiertos', boca: 2, izq: 'saludo', der: 'bolsa' }).place(700, 1000, 0.4);
</script>
```

- **`place(x, y, escala)`:** `(x, y)` es el punto entre sus pies. Escala ~0.35–0.41 en 16:9 y ~0.42–0.48 en 9:16.
- **Brazos** (`izq`, `der`): `abajo`, `saludo`, `explica`, `presenta`, `senalar`, `pulgar`, `cadera`, `celebra`, `bolsa`, `pensar`, o `[hombro°, codo°, mano, ángulo°]`. Manos: `abierta`, `suave`, `relajada`, `puno`, `senala`, `dos`, `tres`, `cuatro`, `pulgar`, `bolsa`; los dedos se doblan poco a poco al cambiar de mano (ver `hoja-manos.png`).
- **Piernas** (`pIzq`, `pDer`): `de_pie`, `paso`, `sentado`, `cuclillas`, `cruzada`. `Ania.caminar(fase)` da un paso completo.
- **Cara:**
  - `ojos`: `abiertos`, `medio`, `cerrados`, `guino`.
  - `boca`: un sonido (`Ania.VISEMAS`: `a`, `e`, `i`, `o`, `u`, `m`, `f`, `l`, `r`…), el nombre de una boca original (`Ania.BOCAS`: `abierta`, `lengua-1`, `dientes`, `o`, `muy-abierta`…) o 0 a 4.
  - `sonrisa`: −1 seria … 1 sonriente.
  - `tilt`: ladea la cabeza.
  - `enfasis`: asiente.
  - `orejas`: grados.
  - `estira`: estirar o aplastar.
- **Movimiento natural:** si se pasa `t` en cada cuadro, la respiración, la inercia, las orejas y la cola se animan solas.
- **Motoneta:** `Ania.moto(capaDetras, capaDelante)`; Ania va sentada con `piernas: false`.

Detalles y ejemplos en `articulada/ania.md`. El ejemplo completo está en `articulada/ejemplo.html`.

## Cómo pedirle a Claude un video nuevo

### Opción recomendada: Claude Code con el repositorio

- El repositorio `MyDreamless12/VIDEOS` (rama `claude/laughing-thompson-bkp0ww`) ya tiene este kit, el motor de animación y las herramientas para la voz y para renderizar los MP4 en 16:9 y 9:16.
- Claude lee `CONTEXTO-PROYECTO.md` al empezar. Solo hay que pedirle el anuncio.

### En un chat de Claude

1. Sube este ZIP (o al menos `LEEME.md`, `CONTEXTO-PROYECTO.md`, `hoja-de-modelo.png` y `articulada/ania.js`).
2. Pídele el guion y el gancho, o la escena en HTML usando `ania.js` como en `ejemplo.html`.
3. Para ver la escena, guarda el HTML dentro de la carpeta `articulada/` del kit y ábrelo en el navegador. Necesita los sprites que están ahí.
4. Para convertirla en MP4 con la voz de DULA PRO, se usan las herramientas del repositorio (sección 6 de `CONTEXTO-PROYECTO.md`) o Claude Code.

**Ejemplo de pedido:**

> Con el kit de la Doctora Ania (adjunto), escribe el guion y el gancho de un anuncio de 30 s sobre [tema] para Farmacias 24 Horas. Ania narra con la voz DULA PRO y el anuncio va en 16:9 y 9:16. Respeta las reglas de diseño y la normatividad del `CONTEXTO-PROYECTO.md`, y marca como «pendiente» cualquier dato legal que no tengamos. Después arma la escena en HTML con `ania.js`, como en `ejemplo.html`.
