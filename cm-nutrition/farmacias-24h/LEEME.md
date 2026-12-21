# CM Nutrition × Farmacias 24 Horas · videos para las pantallas de las sucursales (16:9)

Pedido del cliente (21 dic 2026): tomar cinco videos de CM Nutrition **tal cual están**, con la voz de «Esqueleto voz», agregarles el logo de Farmacias 24 Horas y, al final, decir que la creatina se encuentra en Farmacias 24 Horas, a **$225**, y cuántas porciones trae. **Solo en horizontal**, para las pantallas.

Va con las reglas de CM Nutrition (`../CLAUDE.md`): sin Ania ni ningún personaje, sin la voz DULA PRO, el frasco siempre girando y la leyenda de suplemento alimenticio en la escena del producto. La única excepción es el formato: estos cinco van en 16:9, no en 9:16.

## Los cinco videos

En `video/` (1920 × 1080, 30 fps, H.264 + AAC, sonido a −14 LUFS):

| # | Video | Archivo | Base (sin cambios hasta el corte) | Corte | Dura |
|---|---|---|---|---|---|
| 1 | Presentación (lanzamiento) | `cm-f24h-1-presentacion-16x9.mp4` | `lanzamiento-redes/video/lanzamiento-redes-9x16-v3.mp4` | 55.33 s, antes de «Etiqueta a quien entrena contigo» | 64.1 s |
| 2 | Abuelita | `cm-f24h-2-abuelita-16x9.mp4` | `creatina-redes/video/creatina-redes-9x16-v3.mp4` | 62.23 s, después de «el músculo se entrena a cualquier edad» y la tarjeta del frasco | 73.0 s |
| 3 | V15 Mujeres: ¿te hincha? | `cm-f24h-3-v15-mujeres-te-hincha-16x9.mp4` | `serie-creatina/v15-mujeres/…-9x16.mp4` | 37.20 s, antes de «Etiqueta a la amiga…» | 46.0 s |
| 4 | V05 El viaje | `cm-f24h-4-v05-el-viaje-16x9.mp4` | `serie-creatina/v05-el-viaje/…-9x16.mp4` | 44.90 s, antes de «Guárdalo y compártelo…» | 53.7 s |
| 5 | V02 Cerebro semana a semana | `cm-f24h-5-v02-cerebro-semana-a-semana-16x9.mp4` | `serie-creatina/v02-cerebro-semana-a-semana/…-9x16.mp4` | 41.97 s, antes de «Mándaselo a quien siempre anda desvelado» | 50.7 s |

**Por qué se corta la invitación de redes:** «etiqueta», «guárdalo» y «mándaselo» no tienen sentido en una pantalla de sala de espera. Todo lo anterior queda igual, cuadro por cuadro y con su misma música, efectos y voz; en su lugar entra el cierre de Farmacias 24 Horas. La abuelita no tenía invitación: su remate se queda completo. **El cliente aprobó dejarlo así** (21 dic 2026).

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

- «Encuéntrala en Farmacias veinticuatro Horas: sesenta porciones, por solo doscientos veinticinco pesos.» (`audio/cierre-encuentrala.mp3`, 5.8 s). Va en la presentación, V15, V05 y V02, donde la frase anterior nombra el producto o la marca.
- «Encuentra la creatina CM Nutrition en Farmacias veinticuatro Horas: sesenta porciones, por solo doscientos veinticinco pesos.» (`audio/cierre-encuentra-la-creatina.mp3`, 7.8 s). Va en la abuelita, que termina con «el músculo se entrena a cualquier edad» y ahí «encuéntrala» no se entendería.

Costo: 228 créditos de voz (21 dic 2026). Los tiempos de cada palabra son los que dio Fish Audio al generarlas (`videos.json`).

**Porciones:** el cliente dijo «servicios»; la etiqueta dice «60 porciones» (de 5 g), así que la voz y la pantalla dicen «porciones».

## Datos y pendientes

- **Precio:** $225 en Farmacias 24 Horas, dato del cliente (21 dic 2026). El precio de venta planeado de la marca era $250; este video solo dice el de Farmacias 24 Horas. No se agregó vigencia ni condiciones: si el cliente las quiere en pantalla («precio sujeto a cambio», fechas), las tiene que dar.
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
