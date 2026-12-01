# La chilena de don Rodrigo: servicio a domicilio sin costo extra (prueba)

Anuncio cómico. Voz: DULA (Fish Audio), grabada en cuatro partes para dejar tiempo a la chilena y a la caída. Video: 43 s, en 16:9 (pantallas de sucursal) y 9:16 (redes).
Personajes: la Doctora Ania (narra «EN VIVO» y reparte en moto) y don Rodrigo Durán.

## Gancho

Estadio de noche, la cámara entra de golpe sobre don Rodrigo. Ania narra como cronista:

> «¡Atención! Don Rodrigo recibe el pase… se acomoda… y… ¡chilena! ¡Goooool!»

El balón llega en globo, don Rodrigo se acomoda, se agacha, salta, da la vuelta en el aire y remata de chilena; el balón entra, la red se infla, ovación y confeti. Él se queda flotando de cabeza, feliz, con el pulgar arriba… hasta que mira hacia abajo, suda, aletea y cae de espaldas: «¡CRAC!», polvo, rebote, estrellitas, ojos de espiral y el público hace «¡uuuy!». El árbitro pita.

> «Y… ¡ay! Eso sí dolió.»

## Guion y escenas

| Tiempo | Locución | Lo que se ve |
|---|---|---|
| 0.0–11.9 s | «¡Atención! Don Rodrigo recibe el pase… se acomoda… y… ¡chilena! ¡Goooool!» · «Y… ¡ay! Eso sí dolió.» | La chilena y la caída (ver gancho). Cierra con iris de caricatura sobre su cabeza. |
| 12.0–21.0 s | «Ya en casa… a don Rodrigo le duele hasta el bigote. Quiere ir por algo para el dolor… pero no puede ni levantarse.» | Sala al atardecer: sentado en el sillón con bolsa de hielo; en «bigote» le aparece una curita en el bigote; piensa en la farmacia; intenta pararse, «¡CRAC!», vuelve a caer al sillón: «¡Ay, mi espalda!». En la mesa, el periódico dice «¡GOLAZO!». |
| 21.2–30.3 s | «¡Tranquilo, don Rodrigo! En Farmacias 24 Horas tenemos servicio a domicilio… ¡sin costo extra! De 10 de la mañana a 10 de la noche…» | Aparece Ania. La cámara pasa a la calle: Ania en su moto de reparto (claxon), «Servicio a domicilio», sello «¡SIN COSTO EXTRA!» y reloj de 24 horas que marca de 10:00 a.m. a 10:00 p.m. |
| 30.3–36.7 s | «…te llevamos tu pedido hasta la puerta de tu casa. Y si el dolor no se quita, consulta a tu médico.» | La puerta de don Rodrigo: «¡DING DONG!», abre con su bolsa de hielo y pulgar arriba; recuadro «Si el dolor no se quita, consulta a tu médico». |
| 36.7–43.0 s | «Farmacias 24 Horas: ¡estamos contigo!» | Cierre: logo, «Servicio a domicilio · ¡SIN COSTO EXTRA! · De 10:00 a.m. a 10:00 p.m.», don Rodrigo saluda y guiña, Ania llega en moto. |

## Versión 2 (Ania articulada)

`pruebas/domicilio-chilena-*-v2.mp4` usa la nueva Ania 2D (`marca/annia/ania.js`) en todas sus apariciones, con la misma voz y mezcla de sonido:

- **Ventana «EN VIVO»:** narra con gestos: señala el pase, celebra el gol con los ojos cerrados y, al ver la caída, se encoge con las orejas hacia atrás.
- **Sala:** entra caminando, saluda a don Rodrigo y le presenta el servicio.
- **Calle:** va sentada en una motoneta de reparto dibujada en el estilo de la marca (`marca/annia/moto.js`), con una pata en el manubrio, saludando y con el pulgar arriba en «¡sin costo extra!».
- **Puerta:** le extiende la bolsa de Farmacias 24 Horas y explica «consulta a tu médico».
- **Cierre:** saluda junto a su motoneta estacionada, con la bolsa en la mano.

## Sonido

- Voz de DULA más efectos, mezclados con `audio/mezclar.py` → `audio/mezcla-v1.wav`.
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
- La playera de don Rodrigo no lleva escudo ni patrocinadores de ningún club, y el estadio y la portería son genéricos.

## Archivos

- `guion.json`: texto por escena (entrada para la alineación).
- `audio/partes/`: las cuatro partes de la locución; `audio/locucion-dula-v1.wav`: la locución armada con sus pausas.
- `audio/tiempos-dula-v1.json`, `animacion/datos.js`: tiempos por palabra.
- `animacion/index.html`: escenas, sobre el motor común `herramientas/motor.js` y el personaje `marca/personajes/rodrigo.js`.
- `pruebas/`: videos de prueba.

Para volver a generar los videos:

```bash
python3 domicilio/audio/mezclar.py
```

```bash
herramientas/generar_videos.sh domicilio domicilio/pruebas domicilio-chilena 43 v2 domicilio/audio/mezcla-v1.wav
```
