# Informe comparativo: 4 videos de referencia

Cada video tiene su informe detallado en esta misma carpeta (`<nombre-del-video>-analisis.md`). Este documento resume y compara los cuatro para orientar un guion y un storyboard **originales**.

## 1. Método común

- Todos los cuadros se extrajeron a su frecuencia original (30 fps constantes) y se revisaron en orden: **3204 cuadros en total**. La revisión se hizo en hojas de contacto de 30 cuadros (1 s por hoja), con cuadros completos y recortes donde hacía falta.
- En los 3204 cuadros se midió la diferencia entre cuadros, el cambio de histograma, el brillo y el movimiento global. La cámara se midió cada 15 cuadros y se comprobó con cuadrículas.
- La voz se transcribió en local con faster-whisper (modelo *medium*) y marcas de tiempo por palabra. El audio se analizó con espectrogramas y niveles.

## 2. Tabla comparativa

| | A. «Tripas» | B. «Bolas de acero» | C. «Día del Niño» | D. «Revisión gratis» |
|---|---|---|---|---|
| Archivo | fb1140c5… | 99381c3a… | edf2894e… | 38c57a62… |
| Formato | 720×1280 (9:16) | 720×1280 (9:16) | 1280×720 (16:9) | 1280×720 (16:9) |
| Duración / cuadros | 31,87 s / 956 | 47,60 s / 1428 | 13,13 s / 394 | 14,20 s / 426 |
| Género | Divulgación corta | Divulgación corta | Spot de marca (felicitación) | Spot de marca (promoción) |
| Palabras / ritmo | 116 · ≈ 220 ppm | 156 · ≈ 200 ppm | 28 · ≈ 138 ppm | 33 · ≈ 150 ppm |
| Música de fondo | No se identifica base continua (conf. media) | No se identifica base continua (conf. media) | Sí, continua (alta) | Sí, continua (alta) |
| Subtítulos | Arriba, acumulativos, palabra actual en negrita | Centro, 1–2 palabras, sin acumulación | No (rótulos de mensaje) | No (rótulos de mensaje) |
| Escenarios / planos | 6 escenarios | 10 escenarios o planos | 1 plano | 4 fondos |
| Cortes secos | 0 | 0 | 0 | 2 |
| Transiciones | 6 (1 caso límite) | 9 | 0 | 1 |
| Movimientos de cámara | 7 (solo de escala) | 17 (+1 posible) | 0 | 0 en la capa animada (+1 en el fondo real) |
| Estilo gráfico | Vectorial plano con textura, sin contorno | Personaje de contorno negro grueso, decorado oscuro y viñeta | Vectorial plano tipo «stock» | Personaje rig 2D sobre video real en B/N |
| Cierre | Llamada a la acción (seguir y compartir) como mini-escena | Vuelta a la escena inicial; remate verbal | Lema hablado y título fijo | Logotipo con presentadora |

## 3. Patrones compartidos

1. **El texto en pantalla sigue a la voz con mucha precisión:**
   - A y B: los subtítulos van palabra a palabra y los gráficos llegan con la palabra que nombran (0–10 cuadros).
   - C y D: los rótulos se adelantan a la voz entre 0,1 y 2 s.
2. **Ningún plano está quieto:** vibraciones, parpadeos, guiños y bucles de balanceo mantienen la imagen viva incluso con la cámara fija (C, D).
3. **Apariciones con «pop» elástico y desapariciones por encogimiento** como gramática de entrada y salida de elementos (A, B, D).
4. **Pocos cortes:** los divulgativos enlazan todo con fundidos, morphs, iris y zooms (0 cortes secos). Los spots usan uno o ningún plano, o cortes que coinciden con un cambio de idea.
5. **Estructura circular** en los divulgativos (A y B vuelven a su plano inicial). Los spots terminan en la marca (C y D).
6. **Sin cartela ni fundido a negro al final** en los cuatro; terminan en la última imagen.

## 4. Diferencias útiles para decidir

- **Vertical divulgativo (A, B):**
  - ritmo de voz rápido (~200–220 ppm), sin música evidente;
  - densidad visual alta;
  - metáforas visuales (escoba, fregadero, ascensor, corcho de ideas) y cambios de «modo» (radiografía, infografía);
  - la cámara se usa para revelar (alejamiento), enfatizar (acercamiento) y traducir conceptos a espacio (subir y bajar).
- **Horizontal de marca (C, D):**
  - voz más lenta (~140–150 ppm) sobre música continua;
  - una idea por tarjeta;
  - el logotipo está siempre presente o cierra la pieza;
  - la jerarquía tipográfica comunica el mensaje (colores con función, palabra beneficio en tamaño máximo).

## 5. Límites generales

- **Audio:** sin pistas separadas no se puede afirmar con certeza la presencia de música baja o de efectos bajo la voz (A, B). Tampoco el género ni el tempo de la música (C, D).
- **Cámara:** el tipo real de movimiento (zoom frente a avance o inclinación) no se puede comprobar en animación 2D; se describe el efecto en pantalla.
- **Texto pequeño:** algunos textos no son legibles con seguridad (gafete en D, texto bajo el invento en B).
- **Producción:** no se puede saber con qué herramienta se produjo ninguno de los videos.

## 6. Síntesis para planear una pieza original

1. **Decidir el formato por objetivo:**
   - vertical de 30–45 s para explicar algo con gancho y metáforas;
   - horizontal de 13–15 s para un mensaje de marca.
2. **Gancho en 2–4 s:** una pregunta o premisa sorprendente, con una imagen que la muestre ya en acción.
3. **Una idea, un objeto visual:** cada dato o paso se convierte en un objeto o una transformación que llega con su palabra.
4. **Enlazar en lugar de cortar** (en piezas explicativas): raccords de forma, zooms hacia dentro y hacia fuera, cambios de «modo visual» para el giro.
5. **Cerrar en círculo o en marca:** volver a la imagen inicial con la nueva comprensión, o firmar con el logotipo y el lema.
6. **Rasgos propios, no prestados:** personajes, paleta, tipografías y metáforas originales. De estas referencias solo se toman principios (ritmo, sincronía, jerarquía), no planos, personajes, textos ni diseños concretos.
