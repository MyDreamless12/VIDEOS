# Prueba de interacción: Ania con doña Lupita, don Rodrigo y Marisol

Prueba corta (16:9, 48 s) para ver cómo actúa el elenco junto a la Doctora Ania. **No es un anuncio:** no lleva texto legal ni promoción.

## Qué se prueba

- **Diálogo de cuatro voces** (DULA PRO, «Señora then», «Rick» y «Mexicana»): cada uno mueve la boca solo en su turno.
- **Miradas:** quien no habla inclina la cabeza hacia quien habla.
- **Contacto entre personajes:**
  - doña Lupita empuja a don Rodrigo, que se resiste con los pies resbalando;
  - Ania camina hasta él y le pone el estetoscopio en el pecho (la mano se ajusta sola a la posición de don Rodrigo), y él infla el pecho al respirar;
  - la bolsa vuela de la mano de Marisol a la de don Rodrigo y se queda en su mano.
- **Reacciones:** Ania y Marisol se ríen del «soy alérgico al doctor»; Ania mueve las orejas en «soy gata» y guiña en «pero no muerdo»; doña Lupita pone ojos de fastidio; don Rodrigo festeja el «¡a ver el partido!» brincando y se desinfla con el «¡primero, reposo!».

## Diálogo

| Turno | Quién | Texto |
|---|---|---|
| 1 | Doña Lupita | ¡Doctora Ania! Aquí le traigo a este terco: ¡3 días tosiendo! |
| 2 | Don Rodrigo | ¡No es nada, vieja! Es que… soy alérgico al doctor. |
| 3 | Ania | Tranquilo, don Rodrigo: no muerdo… bueno, soy gata, pero no muerdo. A ver, respire hondo. |
| 4 | Ania | Muy bien. Es un resfriado: con reposo y su receta, pronto va a estar mejor. Marisol, ¿nos ayudas? |
| 5 | Marisol | ¡Claro que sí, doctora! Aquí tiene su bolsita, don Rodrigo. |
| 6 | Doña Lupita | ¿Ves, viejo? ¡Ni dolió! |
| 7 | Don Rodrigo | Gracias, doctora… ¡ahora sí, a ver el partido! |
| 8 | Ania | ¡Primero, reposo, don Rodrigo! ¡Estamos contigo! |

Cada parlamento se generó por separado en Fish Audio con el modelo `drama-3` y la voz de cada personaje: 745 créditos en total. Las indicaciones de actuación están en el historial de este anuncio y siguen el estilo de `marca/personajes/ELENCO.md`.

## Cómo se hizo (sirve para anuncios con diálogo)

1. **Una toma por parlamento** en `audio/tomas/`, numeradas en orden.
2. **`dialogo.json` + `herramientas/armar_dialogo.py`:**
   - iguala el volumen de cada toma (−18 LUFS);
   - recorta silencios;
   - las une con pausas (se puede dar más pausa antes de un turno para un gag);
   - escribe `audio/locucion-dialogo-v1.wav` y `animacion/turnos.js`, con el segundo en que empieza y termina cada turno.
3. **`herramientas/preparar_locucion.sh interaccion audio/locucion-dialogo-v1.wav`:** tiempos por palabra para subtítulos y gags (`guion.json` tiene un renglón por turno).
4. **En la animación:**
   - cada personaje usa `habla: mouthAt(t)` solo durante sus turnos (`turnos.js`);
   - Ania usa `bocaAt(t)` en sus turnos y `'cerrada'` en los demás.
5. **`audio/mezclar.py`:** música y efectos.
6. **Render:** `FORMATOS=16x9 herramientas/generar_videos.sh interaccion interaccion/pruebas interaccion-ania-elenco 48.2 v1 interaccion/audio/mezcla-v1.wav`.

## Pendientes

- **La línea médica de Ania** («Es un resfriado: con reposo y su receta…») es parte de la actuación. Si se usa en un anuncio real, que la revise el área médica o regulatoria.
- **Versión vertical:** no se hizo, porque es una prueba. Si la escena se vuelve anuncio, se reacomoda para 9:16.
