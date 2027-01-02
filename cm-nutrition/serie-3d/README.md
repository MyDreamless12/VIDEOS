# Serie en 3D CM Nutrition · explicativos de creatina (9:16)

Videos explicativos en 3D para redes: una idea por escena, cada una con su metáfora, movimiento de cámara continuo y remate con broma. Nacen de un video de referencia que mandó el cliente («Dame un video como este pero de CM Nutrition»); de la referencia se tomó solo el formato. Guion, escenas y personajes son propios.

- **Colores, titulares, subtítulos, transiciones y efectos:** los de la serie de creatina (`../serie-creatina/comun/`), por indicación del cliente («Recuerda utilizar los colores y animaciones de los videos que ya has hecho»). Lima `#D4FF3F`, negro `#0B0B0B` y plata; rojo `#FF3B30` solo para la sangre y los errores.
- **3D:** se modela y se ilumina por código con Three.js. **No usa fotos ni clips de IA y no gasta créditos**; lo único que los gasta es la voz.
- **Frasco y scoop:** los modelos reales de `../marca/` (etiqueta plata espejo, scoop de 5 g). El frasco siempre gira.
- **Voz:** «Esqueleto voz» de Fish Audio (`a335d470fff248e8890dce6550a2874b`, s3-pro). No es DULA PRO.

| # | Carpeta | Gancho | Cierre |
|---|---|---|---|
| 1 | `e01-ayunas-o-comida` | ¿La creatina se toma en ayunas o con comida? | Mándaselo a ese amigo que se toma la creatina con cronómetro en mano |

En cada `eNN-…/video/` quedan `creatina-3d-eNN-…-9x16.mp4`, la misma versión `-sin-musica` (para ponerle un sonido en tendencia) y `portada-eNN.jpg`.

## Archivos comunes (`comun/`)

- `motor3d.js`: cada cuadro es la suma de 12 tomas de la misma escena en las que se mueven un poco la cámara, el lente, el tiempo y las luces. De ahí salen los bordes lisos, el fondo desenfocado, el desenfoque de movimiento y las sombras suaves. Después aplica brillo y curva de color.
- `serie3d.js`: `Motor3D`, que es el `Motor` de la serie de creatina más el 3D; `foro()`, el escenario negro con retícula, resplandor lima o rojo y pedestal con aros.
- `modelos.js`: piezas y personajes (elevador, frasco, scoop, pollo, arroz, aguacate, tinaco, brazos, balanza, futbolito, rollos, polvo).
- `sdf.js`: formas orgánicas (personajes y músculos).
- `tiempos.py`: saca los tiempos de cada palabra de la voz y escribe `animacion/datos.js`.
- `producir.sh`: del código al MP4.

## Hacer un episodio nuevo

1. Guion en `eNN-…/guion.py` (los datos, verificados y con fuente) y aprobación del cliente, también del costo de la voz.
2. Grabar la voz en `eNN-…/audio/locucion-esqueleto.mp3` y correr `python3 cm-nutrition/serie-3d/comun/tiempos.py eNN-…`.
3. Copiar `index.html` y escribir `video.js` (textos, tiempos y sonidos) y `escenas.js` (3D).
4. Agregar el estilo de música del video en `ESTILOS` de `../serie-creatina/comun/sonido.py`.
5. Revisar cuadros en baja calidad abriendo la página con `?fmt=9x16&n=4&w=540`.
6. Producir:

```bash
bash cm-nutrition/serie-3d/comun/producir.sh e01-ayunas-o-comida
```
