# La chilena del señor Rodrigo: servicio a domicilio sin costo extra (prueba)

Anuncio cómico. Personajes: la Doctora Ania (narra «EN VIVO» y reparte en moto) y el señor Rodrigo.

| Versión | Voz | Formatos | Duración | Recuadro legal |
|---|---|---|---|---|
| v1 y v2 | DULA (la anterior), «don Rodrigo» | 16:9 y 9:16 | 43 s | sí |
| **v3** (4 de diciembre de 2026) | **DULA PRO** (drama-3), «señor Rodrigo» | **solo 9:16** (pedido del cliente) | 45.6 s | **no** (pedido del cliente) |

La versión vigente es `pruebas/domicilio-chilena-9x16-v3.mp4`. Las tablas de abajo describen la acción; los tiempos son los de la v1.

## Versión 3 (DULA PRO, «señor Rodrigo», sin recuadro legal)

- **Pedido:** «Dame las versiones de la chilena y de los borregos con las correcciones…, pero dame solo las versiones verticales».
- **Cambios:**
  - dice «el señor Rodrigo» en lugar de «don Rodrigo» (gancho, casa y servicio);
  - voz DULA PRO con el modelo `drama-3`, otra vez en cuatro partes (`audio/partes-v3/`);
  - sin el recuadro legal de abajo (como en los demás videos desde que el cliente lo pidió).
- **Armado de la voz:** `audio/armar_v3.py`:
  - recorta el «¡Goooool!» (duraba casi 4 s) con un fundido;
  - acelera la parte a 8 % y las partes de la casa y del servicio 12 %; la caída queda igual, para no perder la pausa;
  - une las partes con silencios para la caída, el cambio a la casa y el «¡crac!» de la espalda.
- **Tiempos:** la alineación automática ubicaba tarde el «¡Goooool!», el «Y…» y el «¡ay!» de la caída (las palabras alargadas la confunden). Se corrigieron a mano en `audio/tiempos-dulapro-v3.json` y `animacion/datos.js`, midiendo el volumen: 6.20 s, 8.30 s y 9.00 s.
- **Animación y efectos:** los tiempos que eran fijos para la voz anterior ahora se calculan desde las palabras, con las mismas fórmulas en `animacion/index.html` y en `audio/mezclar.py`:
  - la patada, `TC`, va 0.22 s después de «¡chilena!»;
  - el balón entra, `TG`, a más tardar 0.6 s después de la patada;
  - el golpe de la caída, `TI`, va en «¡ay!»;
  - el «¡crac!» de la espalda, `CR`, va en «levantarse».
  Si se vuelve a grabar la voz, todo se acomoda solo.
- **Datos del servicio** (sin costo extra, de 10 a.m. a 10 p.m.): los dio el cliente y siguen pendientes de confirmar por escrito, junto con las condiciones de abajo.

## Gancho

Estadio de noche, la cámara entra de golpe sobre el señor Rodrigo. Ania narra como cronista:

> «¡Atención! El señor Rodrigo recibe el pase… se acomoda… y… ¡chilena! ¡Goooool!»

El balón llega en globo, el señor Rodrigo se acomoda, se agacha, salta, da la vuelta en el aire y remata de chilena; el balón entra, la red se infla, ovación y confeti. Él se queda flotando de cabeza, feliz, con el pulgar arriba… hasta que mira hacia abajo, suda, aletea y cae de espaldas: «¡CRAC!», polvo, rebote, estrellitas, ojos de espiral y el público hace «¡uuuy!». El árbitro pita.

> «Y… ¡ay! Eso sí dolió.»

## Guion y escenas

| Tiempo | Locución | Lo que se ve |
|---|---|---|
| 0.0–11.9 s | «¡Atención! El señor Rodrigo recibe el pase… se acomoda… y… ¡chilena! ¡Goooool!» · «Y… ¡ay! Eso sí dolió.» | La chilena y la caída (ver gancho). Cierra con iris de caricatura sobre su cabeza. |
| 12.0–21.0 s | «Ya en casa… al señor Rodrigo le duele hasta el bigote. Quiere ir por algo para el dolor… pero no puede ni levantarse.» | Sala al atardecer: sentado en el sillón con bolsa de hielo; en «bigote» le aparece una curita en el bigote; piensa en la farmacia; intenta pararse, «¡CRAC!», vuelve a caer al sillón: «¡Ay, mi espalda!». En la mesa, el periódico dice «¡GOLAZO!». |
| 21.2–30.3 s | «¡Tranquilo, señor Rodrigo! En Farmacias 24 Horas tenemos servicio a domicilio… ¡sin costo extra! De 10 de la mañana a 10 de la noche…» | Aparece Ania. La cámara pasa a la calle: Ania en su moto de reparto (claxon), «Servicio a domicilio», sello «¡SIN COSTO EXTRA!» y reloj de 24 horas que marca de 10:00 a.m. a 10:00 p.m. |
| 30.3–36.7 s | «…te llevamos tu pedido hasta la puerta de tu casa. Y si el dolor no se quita, consulta a tu médico.» | La puerta del señor Rodrigo: «¡DING DONG!», abre con su bolsa de hielo y pulgar arriba; recuadro «Si el dolor no se quita, consulta a tu médico». |
| 36.7–43.0 s | «Farmacias 24 Horas: ¡estamos contigo!» | Cierre: logo, «Servicio a domicilio · ¡SIN COSTO EXTRA! · De 10:00 a.m. a 10:00 p.m.», el señor Rodrigo saluda y guiña, Ania llega en moto. |

## Versión 2 (Ania articulada)

`pruebas/domicilio-chilena-*-v2.mp4` usa la nueva Ania 2D (`marca/annia/ania.js`) en todas sus apariciones, con la misma voz y mezcla de sonido:

- **Ventana «EN VIVO»:** narra con gestos: señala el pase, celebra el gol con los ojos cerrados y, al ver la caída, se encoge con las orejas hacia atrás.
- **Sala:** entra caminando, saluda al señor Rodrigo y le presenta el servicio.
- **Calle:** va sentada en una motoneta de reparto dibujada en el estilo de la marca (`marca/annia/moto.js`), con una pata en el manubrio, saludando y con el pulgar arriba en «¡sin costo extra!».
- **Puerta:** le extiende la bolsa de Farmacias 24 Horas y explica «consulta a tu médico».
- **Cierre:** saluda junto a su motoneta estacionada, con la bolsa en la mano.

## Sonido

- Voz más efectos, mezclados con `audio/mezclar.py` → `audio/mezcla-v3.wav` (la v1 usaba la voz DULA anterior y tiempos fijos; está en el historial de git).
- Multitud del estadio y ovación del gol: biblioteca gratuita de Fish Audio (`audio/efectos/estadio-*.mp3`).
- «¡Uuuy!» del público: generado en Fish Audio (`audio/efectos/estadio-uuuy.wav`, 5,000 créditos).
- Golpe de la caída: biblioteca gratuita (`audio/efectos/golpe-suave.mp3`).
- Patada, «boing», silbatazo, «crac», claxon y timbre: sintetizados en `mezclar.py` (sin costo).

## Pendientes antes de publicar

- **Condiciones del servicio** (Ley Federal de Protección al Consumidor, arts. 46 a 48): días, zona de cobertura, monto mínimo de compra y sucursales participantes (en el video aparecen como «pendientes»).
- **Cómo se pide**: teléfono, WhatsApp o app para pedidos (aparece como «pendiente»). Si se agrega, conviene decirlo también en la locución.
- **Medicamentos con receta**: el texto legal aclara que requieren receta médica; confirmar cómo la piden en el reparto.
- **COFEPRIS**: confirmar si este anuncio requiere aviso o permiso de publicidad (pendiente).
- El anuncio no menciona ningún medicamento por nombre; si se agrega uno, aplican sus propias leyendas y permiso.
- La playera del señor Rodrigo no lleva escudo ni patrocinadores de ningún club, y el estadio y la portería son genéricos.

## Archivos

- `guion.json`: texto por escena (entrada para la alineación).
- `audio/partes-v3/`: las cuatro partes de la voz DULA PRO; `audio/armar_v3.py` las une en `audio/locucion-dulapro-v3.wav`.
- `audio/tiempos-dulapro-v3.json`, `animacion/datos.js`: tiempos por palabra.
- `audio/partes/`, `audio/locucion-dula-v1.wav` y `audio/tiempos-dula-v1.json`: la voz DULA anterior (v1 y v2).
- `animacion/index.html`: escenas, sobre el motor común `herramientas/motor.js` y el personaje `marca/personajes/rodrigo.js`.
- `pruebas/`: videos de prueba.

Para volver a generar el video (v3):

```bash
python3 domicilio/audio/armar_v3.py
PYTHON=<python con faster-whisper, torch y transformers> herramientas/preparar_locucion.sh domicilio domicilio/audio/locucion-dulapro-v3.wav
```

Después de alinear, vuelve a corregir a mano los tiempos de «¡Goooool!», «Y…» y «¡ay!» (ver «Versión 3»). Luego:

```bash
python3 domicilio/audio/mezclar.py
FORMATOS=9x16 herramientas/generar_videos.sh domicilio domicilio/pruebas domicilio-chilena 45.6 v3 domicilio/audio/mezcla-v3.wav
```

Con `FORMATOS=16x9` sale la versión horizontal con la misma voz (no se ha renderizado la v3 en 16:9).
