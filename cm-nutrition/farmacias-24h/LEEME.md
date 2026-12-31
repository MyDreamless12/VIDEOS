# CM Nutrition × Farmacias 24 Horas · videos para las pantallas de las sucursales (16:9)

Pedido del cliente (21 dic 2026): tomar cinco videos de CM Nutrition **tal cual están**, con la voz de «Esqueleto voz», agregarles el logo de Farmacias 24 Horas y, al final, decir que la creatina se encuentra en Farmacias 24 Horas, a **$225**, y cuántas porciones trae. **Solo en horizontal**, para las pantallas.

Va con las reglas de CM Nutrition (`../CLAUDE.md`): sin Ania ni ningún personaje, sin la voz DULA PRO, el frasco siempre girando y la leyenda de suplemento alimenticio en la escena del producto. La única excepción es el formato: estos cinco van en 16:9, no en 9:16.

## Los cinco videos

En `video/` (1920 × 1080, 30 fps, H.264 + AAC, sonido a −14 LUFS):

| # | Video | Archivo | Base (sin cambios hasta el corte) | Corte | Dura |
|---|---|---|---|---|---|
| 1 | Presentación (lanzamiento) | `cm-f24h-1-presentacion-16x9.mp4` | `lanzamiento-redes/video/lanzamiento-redes-9x16-v3.mp4` | 59.00 s, después de «Etiqueta a quien entrena contigo» | 69.8 s |
| 2 | Abuelita | `cm-f24h-2-abuelita-16x9.mp4` | `creatina-redes/video/creatina-redes-9x16-v3.mp4` | 62.23 s, después de «el músculo se entrena a cualquier edad» y la tarjeta del frasco | 73.0 s |
| 3 | V15 Mujeres: ¿te hincha? | `cm-f24h-3-v15-mujeres-te-hincha-16x9.mp4` | `serie-creatina/v15-mujeres/…-9x16.mp4` | 40.60 s, después de «Etiqueta a la amiga que todavía le tiene miedo» | 51.4 s |
| 4 | V05 El viaje | `cm-f24h-4-v05-el-viaje-16x9.mp4` | `serie-creatina/v05-el-viaje/…-9x16.mp4` | 48.50 s, después de «Guárdalo y compártelo con tu compa de rutina» | 59.3 s |
| 5 | V02 Cerebro semana a semana | `cm-f24h-5-v02-cerebro-semana-a-semana-16x9.mp4` | `serie-creatina/v02-cerebro-semana-a-semana/…-9x16.mp4` | 45.27 s, después de «Mándaselo a quien siempre anda desvelado» | 56.0 s |

**La invitación de redes se queda** («Etiqueta…», «Guárdalo…», «Mándaselo…»): primero se propuso quitarla, porque en una pantalla de sala de espera no aplica, pero el cliente pidió regresarla (21 dic 2026). Cada video sigue igual, cuadro por cuadro y con su misma música, efectos y voz, hasta después de la invitación; el corte cae medio segundo antes del final, donde el video de redes se funde con su primer cuadro para el loop. La abuelita no tenía invitación: su remate se queda completo.

## Cómo se ve

- **Durante el video:** el video vertical, tal cual, al centro y a todo lo alto (608 × 1080), entre dos líneas lima. A la izquierda, el logotipo de CM Nutrition, el frasco 3D girando sobre el piso con su reflejo y «Creatina monohidratada · 300 g · sin sabor». A la derecha, «Disponible en», el **logo de Farmacias 24 Horas** (el logo a color elegido para los videos, `marca/logos/logo-1-color-recortado.png`, en una placa blanca: sobre negro la cruz del logo se perdía) y tres datos de la etiqueta: 60 porciones de 5 g, 1 ingrediente, 99.5 % de pureza (HPLC, por lote).
- **El corte:** el último cuadro del video se aleja y se apaga con un destello; el frasco, el logotipo y la placa se acomodan para el cierre.
- **El cierre (unos 8 s), a pantalla completa y con la voz:**
  - «Encuéntrala en» y la placa de Farmacias 24 Horas, que late cuando la voz dice «Farmacias»;
  - «60 porciones» con «de 5 g cada una · bote de 300 g», en «sesenta porciones»;
  - «Por solo **$225**», que cae con golpe y chispas en «doscientos veinticinco pesos»;
  - el frasco girando a la izquierda y la leyenda de suplemento alimenticio abajo.

## Voz del cierre

«Esqueleto voz» (`a335d470fff248e8890dce6550a2874b`, s3-pro), con los números escritos con letra:

- **La que va en los cinco:** «Encuentra la creatina CM Nutrition en Farmacias veinticuatro Horas: sesenta porciones, por solo doscientos veinticinco pesos.» (`audio/cierre-encuentra-la-creatina.mp3`, 7.8 s). Nombra el producto porque la frase anterior es la invitación de redes («Etiqueta a la amiga…», «Mándaselo a quien…») o el remate de la abuelita, y ahí «encuéntrala» parecería hablar de la amiga o de otra persona.
- La toma corta, «Encuéntrala en Farmacias veinticuatro Horas: …» (`audio/cierre-encuentrala.mp3`, 5.8 s), se usó mientras los cortes iban antes de la invitación; ya no la usa ningún video, pero se queda por si se vuelve a cortar.

Costo: 228 créditos de voz (21 dic 2026). Los tiempos de cada palabra son los que dio Fish Audio al generarlas (`videos.json`).

**Porciones:** el cliente dijo «servicios»; la etiqueta dice «60 porciones» (de 5 g), así que la voz y la pantalla dicen «porciones».

## Datos y pendientes

- **Precio:** $225 en Farmacias 24 Horas, dato del cliente (21 dic 2026). El precio de venta planeado de la marca era $250; este video solo dice el de Farmacias 24 Horas. No se agregó vigencia ni condiciones: si el cliente las quiere en pantalla («precio sujeto a cambio», fechas), las tiene que dar.
- **Por confirmar (29 dic 2026):** para el teaser de redes «Próximamente en Farmacias 24 Horas» (`../serie-creatina/t01-proximamente-f24h/`, 9:16) el cliente dijo que el precio será **$250**. Si ese es el precio en Farmacias 24 Horas, hay que rehacer el cierre de estos cinco (voz nueva con «doscientos cincuenta» y «$250» en pantalla). **No se cambian todavía:** el cliente avisa (31 dic 2026).
- Permiso de publicidad de COFEPRIS: **pendiente** (igual que en toda la marca; los videos de redes tampoco llevan el aviso, por indicación del cliente).
- Lo que trae el video original se queda tal cual: el «MITO 2/3» junto al logo en V15 y el «¡NUEVO!» de la presentación.

## Cómo se produce

```bash
node cm-nutrition/serie-creatina/comun/cues.js v02-cerebro-semana-a-semana v05-el-viaje v15-mujeres   # efectos de la serie
bash cm-nutrition/farmacias-24h/producir.sh                    # los cinco; o solo algunos: … producir.sh v05 v02
```

- `videos.json`: cortes, toma de voz de cada video, tiempos de las palabras y nombres de salida.
- `preparar.py`: redondea el corte al cuadro, saca el cuadro congelado (`animacion/cuadros/`, no va en git) y escribe `animacion/datos.js` y `animacion/<id>.html`.
- `animacion/pantalla.js` y `estilo.css`: los paneles, el frasco 3D (`../marca/frasco3d.js`), la transición y el cierre.
- `sonido.py`: rehace la mezcla con el mezclador de cada video (la misma música y efectos), corta la invitación de redes, mete la voz del cierre al mismo volumen que la original y alarga la música hasta el final.
- `producir.sh`: render de la pantalla, mezcla, y el video vertical encima hasta el corte; normaliza a −14 LUFS. Con tres videos a la vez en 4 núcleos, el lote tarda unos 35 minutos.
- Para ver un cuadro: `node herramientas/render_video.js cm-nutrition/farmacias-24h/animacion/v02.html 16x9 fijas <carpeta> 1 43.3 47.9` (en las fotos fijas el centro sale vacío antes del corte: ahí va el video vertical).
