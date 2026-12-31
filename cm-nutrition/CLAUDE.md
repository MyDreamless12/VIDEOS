# CM Nutrition: contexto del proyecto para Claude Code

Este archivo le da a Claude Code el contexto de la marca y del flujo de trabajo de CM Nutrition. Léelo antes de generar o publicar cualquier video de esta marca. El detalle de lo ya producido (frasco 3D, los 20 videos, créditos y pendientes) está en la sección 13 de `../CONTEXTO-PROYECTO.md` y en `serie-creatina/README.md`.

## CM Nutrition va separada de Ania

Este repositorio tiene dos marcas del mismo cliente y **no se mezclan**:

| | Farmacias 24 Horas | CM Nutrition |
|---|---|---|
| Personaje | La Doctora Ania (y su elenco) | **Ninguno.** Ania no aparece nunca en CM Nutrition. |
| Voz de Fish Audio | DULA PRO, exclusiva de Ania | **«Esqueleto voz»** (`a335d470fff248e8890dce6550a2874b`, modelo s3-pro, español latino neutro) |
| Carpeta | el resto del repositorio | `cm-nutrition/` |

Nunca uses a Ania, su elenco ni la voz DULA PRO en un video de CM Nutrition (indicación del cliente, 17 dic 2026: «la voz de DULA solo es para los videos de Ania»).

**Única excepción hasta ahora:** el 31 dic 2026 el cliente pidió una versión del teaser «Próximamente en Farmacias 24 Horas» con DULA PRO (`serie-creatina/t01-proximamente-f24h-dula/`). La versión con «Esqueleto voz» se queda, y la regla sigue igual para todo lo demás.

## Qué hacemos aquí

1. Generar videos verticales (9:16) de publicidad para la marca CM Nutrition.
2. Publicarlos o programarlos en las redes de la marca usando el conector de Metricool (MCP).

Las redes de la marca son Instagram (Reels), TikTok, YouTube (Shorts) y Facebook (Reels). Todo el contenido es en español de México.

## La marca

- **Nombre:** CM Nutrition. **Pronunciación** (cliente, 31 dic 2026): «CM» como en español (ce eme); «Nutrition», en inglés. «Esqueleto voz» ya lo dice bien escrito normal (cliente, 31 dic 2026). Si otra voz lo dice en español, escribir «Nutríshon» en el texto que se manda a Fish Audio (se usó en el teaser con DULA PRO; falta oír si funciona).
- **Producto actual:** creatina monohidratada en bote de 300 g: 60 porciones de 5 g, un solo ingrediente, pureza 99.5 % por HPLC según el certificado de análisis de cada lote, sin sabor. Lema de la etiqueta: «Para quienes entrenan». Bote negro mate, tapa negra brillante y dos etiquetas **plata espejo** de BOPP metalizado brillante. Precio de venta **planeado**: $250 MXN; **en Farmacias 24 Horas: $225** (cliente, 21 dic 2026). Para el teaser «Próximamente en Farmacias 24 Horas» (29 dic 2026) el cliente dijo que el precio será **$250**: falta confirmar si cambia también el de los videos para pantallas (no se cambian hasta que el cliente avise, 31 dic 2026). Se vende en México.
- **Próximos productos:** proteínas, preentrenos y más. Los textos no deben dar a entender que la marca solo vende creatina.
- **Venta en línea:** tienda de Shopify (en preparación).
- **Identidad visual:** logo verde, plata y blanco sobre fondo negro. Los videos hechos hasta ahora usan el lima `#D4FF3F` (el logo vectorizado usa `#d1fb38`), negro `#0B0B0B` y plata. **Por confirmar:** el borrador de este archivo decía acento `#78E813`; mientras el cliente no diga cuál es el bueno, se sigue con el lima de los videos.
- **Voz de la marca:** divertida, cálida y espontánea.
- **Público:** gente que entrena en el gym, principiantes y deportistas con experiencia.

### Reglas de contenido

- Nunca prometer resultados milagrosos ni garantizados.
- Nunca hablar mal de otras marcas.
- Evitar afirmaciones de salud o médicas (curar, quemar grasa, aumentar un porcentaje de fuerza, etc.). Las plataformas restringen esos claims en suplementos. Ante la duda, usar un texto más neutral y avisar al cliente.
- No inventar datos del producto (ingredientes, dosis, precios, certificaciones). Si falta un dato, preguntar.
- Cuando sale el frasco, debe verse girando para que se aprecie la etiqueta.

## Producción de los videos

- Formato vertical 9:16 (1080 × 1920, 30 fps, sonido a −14 LUFS), pensado para Reels, Shorts y TikTok.
- **Excepción: la colaboración con Farmacias 24 Horas** (`farmacias-24h/`, 21 dic 2026) va solo en horizontal 16:9 (1920 × 1080), para las pantallas de las sucursales: el video de redes tal cual al centro, el logo de Farmacias 24 Horas y un cierre con el precio en Farmacias 24 Horas ($225). Sigue sin Ania y con «Esqueleto voz». Ver `farmacias-24h/LEEME.md`.
- **Sin personaje.** Motion graphics con los colores de la marca y el frasco 3D (`marca/frasco3d.js`); el motor de la serie está en `serie-creatina/comun/`.
- **Voz:** «Esqueleto voz» de Fish Audio, generada con el conector de Fish Audio.
- Las imágenes y los clips con IA solo se generan después de que el cliente apruebe el gasto de créditos. La serie de creatina no los usa.
- Edito mis videos con el Manual de Edición Digitaldemy. Si hace falta una referencia de estilo o de ritmo, pregúntame (no está en el repositorio).
- Guardar cada video terminado en la carpeta de salida: `COMPLETAR: ruta de la carpeta sincronizada con Google Drive o Dropbox`.

## Publicación con Metricool

Metricool no recibe el archivo directamente. El video tiene que estar disponible con un **enlace directo y público** (Google Drive o Dropbox).

Flujo:

1. Dejar el video terminado en la carpeta sincronizada y obtener su enlace compartido.
2. Preparar un texto por red (descripción, hashtags y llamada a la acción), adaptado a cada una.
3. **Mostrarme un resumen y esperar mi aprobación explícita:** redes, texto de cada una, fecha y hora, y el enlace del video.
4. Con mi visto bueno, crear la publicación programada (o enviarla a revisión en Metricool si lo pido).
5. Confirmar qué quedó programado y dónde.

Notas técnicas:

- Cada red es su propia publicación en Metricool. Editar una no cambia las demás.
- **Instagram:** el Reel requiere video.
- **TikTok:** el título es obligatorio. La cuenta de TikTok de la marca no es de empresa (TikTok for Business pide la constancia de situación fiscal, 17 dic 2026). Según la ayuda de Metricool, eso no impide programar ni publicar solo: lo que importa es el tipo de conexión que se elige en Metricool (personal o Business), sin cambiar nada en TikTok. Con la conexión Business hay más métricas. El texto de TikTok no admite saltos de línea.
- **Plan gratis de Metricool:** 1 marca (CM Nutrition), 1 perfil por red y hasta 20 publicaciones programadas al mes. El conector (MCP) de Metricool funciona con el plan gratis, pero los límites del plan siguen. Llevar la cuenta y avisarme si me acerco al límite. **Por confirmar:** si un video en 4 redes cuenta como 1 publicación o como 4 (si cuenta como 4, el plan gratis alcanza para 5 videos al mes).

## Reglas de seguridad

- **Nunca publicar ni programar nada sin mi aprobación explícita en esta conversación.**
- Nunca pedir, escribir ni guardar contraseñas, tokens o códigos. Si una red pide iniciar sesión, me avisas y lo hago yo.
- Si un paso falla (por ejemplo, el enlace del video no abre o TikTok rechaza el título), dime qué pasó. No reintentes varias veces ni publiques una versión alterada sin avisarme.

## Datos por completar

- Carpeta de salida sincronizada: `COMPLETAR`
- Usuarios de las cuentas en cada red: `COMPLETAR`
- Horarios preferidos para publicar: `COMPLETAR`
- Hashtags fijos de la marca: `COMPLETAR`
- Llamada a la acción y enlace (tienda Shopify, WhatsApp, etc.): `COMPLETAR`
- Color de acento: `#D4FF3F` (el de los videos) o `#78E813` (el del borrador): `COMPLETAR`
- Permiso de publicidad de COFEPRIS: pendiente.
