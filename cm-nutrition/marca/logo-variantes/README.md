# CM Nutrition: variantes del logotipo

29 variantes del logotipo, cada una en archivos separados. Todas salen de un **vector maestro** que redibujé con líneas exactas a partir del logo original verde y plata. Las rectas se midieron sobre la imagen original y, encimadas, coinciden casi al píxel. No es un trazo automático.

`muestrario.png` muestra todas juntas con su fondo y `muestrario-transparente.png`, las versiones sin fondo sobre una cuadrícula (la cuadrícula solo indica la transparencia, no viene en los archivos).

## Qué archivo usar

| Carpeta | Qué es | Tamaño |
|---|---|---|
| `svg/` | Vector. Se escala a cualquier tamaño sin perder calidad (imprenta, lonas, bordado, corte). | infinito |
| `png-transparente/` | PNG **sin fondo**, recortado al logo: para poner encima de video, foto o diseño. | 6000 px de ancho (isotipos: 4000 px) |
| `png-transparente-encuadre/` | PNG **sin fondo** con el mismo encuadre que las de fondo: el logo centrado en un lienzo 4K 16:9 (isotipos en cuadrado). Se arrastra directo a la línea de tiempo del video y queda centrado. | 3840 × 2160; isotipos 3000 × 3000 |
| `png-con-fondo/` | PNG con su fondo (negro, blanco o verde lima), listo para publicar o para una pantalla. | 3840 × 2160 (4K, 16:9); isotipos 3000 × 3000 |

Las variantes planas (20 a 25) son SVG limpios, sin efectos: son las que hay que mandar a imprenta, serigrafía, bordado o grabado. Las metálicas, el neón y el holográfico usan degradados y filtros SVG: en navegador y en el PNG se ven igual, pero algunos programas de diseño (Illustrator, Canva) pueden simplificar los filtros. Para esas, usa el PNG.

## Las variantes

| # | Nombre | Descripción | Fondo pensado |
|---|---|---|---|
| 01 | original-plata-verde | El original en alta: C plata cepillada, M verde metálico, texto blanco | negro |
| 02 | original-sobre-blanco | El original para fondo claro: C acero oscuro con contorno, M verde, texto negro | blanco |
| 03 | plata-espejo | Todo en plata espejo (cromo), como la etiqueta de BOPP metalizado del frasco | negro |
| 04 | plata-espejo-verde | C en plata espejo, M verde metálico | negro |
| 05 | negro-y-oro | C negro brillante con filo dorado; M y texto en oro | negro |
| 06 | oro-rosa | Todo en oro rosa | negro |
| 07 | cobre | Todo en cobre pulido | negro |
| 08 | titanio-verde | C titanio oscuro cepillado, M verde metálico | negro |
| 09 | fibra-de-carbono-verde | C en fibra de carbono, M verde metálico | negro |
| 10 | negro-brillante | Negro sobre negro con relieve (estilo tapa del frasco) | grafito |
| 11 | holografico | Holográfico iridiscente | negro |
| 12 | neon-verde | Neón verde lima: tubos de luz y texto encendido | negro |
| 13 | neon-blanco-verde | Neón: C blanco, M verde lima | negro |
| 14 | contorno-blanco | Solo contorno, para encimar en foto o video | negro u oscuro |
| 15 | contorno-blanco-verde | Contorno: C blanco, M verde lima | negro u oscuro |
| 16 | plata-turquesa | C plata cepillada, M turquesa metálico | negro |
| 17 | plata-magenta | C plata cepillada, M magenta metálico | negro |
| 18 | plata-amarillo | C plata cepillada, M amarillo metálico | negro |
| 19 | degradado-electrico | Degradado de verde lima a cian | negro |
| 20 | plano-blanco-verde | Plano a dos tintas: blanco y verde lima | oscuro |
| 21 | plano-negro-verde | Plano a dos tintas: negro y verde | claro |
| 22 | una-tinta-negro | Una sola tinta negra | claro |
| 23 | una-tinta-blanco | Una sola tinta blanca | oscuro |
| 24 | una-tinta-verde | Una sola tinta verde lima | oscuro |
| 25 | negativo-sobre-verde | Logo negro sobre fondo verde lima (el fondo es parte del diseño) | verde lima |
| 26 | isotipo-original | Solo el monograma CM, plata y verde (foto de perfil, ícono) | negro |
| 27 | isotipo-verde-plano | Monograma CM plano: blanco y verde lima | negro |
| 28 | isotipo-plata-espejo | Monograma CM en plata espejo | negro |
| 29 | isotipo-neon-verde | Monograma CM en neón verde | negro |

Las 28 variantes restantes tienen versión sin fondo. La 25 no, porque su fondo verde es parte del diseño: si hace falta el logo negro sin fondo, usa la 22. Las variantes claras (blanco, plata espejo, contorno) son para fondos oscuros; sobre fondo blanco casi no se ven, y para eso están la 02, la 21 y la 22.

## Notas y pendientes

- **Verde lima:** las variantes planas usan `#D4FF3F`, el lima de los videos. El color de acento oficial sigue **pendiente** de confirmar con el cliente (`#D4FF3F` o `#78E813`, ver `cm-nutrition/CLAUDE.md`). Sobre fondo blanco (variante 21) se usa un verde más oscuro, `#3DB80C`, porque el lima casi no se ve sobre blanco.
- **Palabra NUTRITION:** la redibujé con la misma cursiva extendida del original y la alineé al ancho exacto del CM. En la imagen original sobresalía un poco a la derecha.
- Son propuestas de variación. Antes de usarlas en empaque o en material impreso, el cliente debe aprobarlas.

## Cómo regenerarlas

Los scripts están en `fuente/` (`geom.py` define la forma, `variantes.py` los acabados y `render.js` exporta con el Chromium de Playwright):

```bash
cd cm-nutrition/marca/logo-variantes/fuente
python3 variantes.py /tmp/logos            # escribe los SVG y la lista de renders
node render.js /tmp/logos/_trabajos.json    # exporta los PNG
```

Para una variante nueva, agrega una línea en la lista `VARIANTES` de `variantes.py`.
