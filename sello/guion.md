# «Ese sellito existe por 7 muertes», con la Doctora Ania

Video del 18 de diciembre de 2026, en dos versiones y **sin texto legal en pantalla**:

| Versión | Formato | Duración | Para qué |
|---|---|---|---|
| `redes/` | 9:16 | 52.8 s | redes sociales |
| `sala/` | 16:9 | 111.5 s | pantallas de las salas de espera, más detallada |

Videos vigentes: `pruebas/sello-redes-9x16-v2.mp4` y `pruebas/sello-sala-16x9-v2.mp4` (v2, 18 dic: farmacia nueva; la v1 queda como referencia).

## Pedido del cliente

Es la idea 1 de la segunda tanda de ideas con la skill ViralLab («Los primeros 3, por favor»): una historia real que explica por qué las medicinas traen sello de seguridad.

- **Elenco:** Ania (narra), el señor Rodrigo y doña Lupita. Se llaman por su nombre, nunca «viejo» ni «vieja».
- **Frase aprobada por el cliente:** «En Farmacias 24 Horas, todas tus medicinas llegan selladas y con registro sanitario».
- **En la versión larga** se agrega «tenemos médico para revisarte», sin decir horario.

## El gancho

1. **El señor Rodrigo** forcejea en el sillón con el sellito de un frasco: «¡Ay, este sellito! ¿Quién lo inventó? ¡No se quita!».
2. **Ania**, sobre fondo oscuro, con el frasco y un «7» que cae como golpe: «Ese sellito que tanto le molesta, señor Rodrigo… existe por 7 muertes».
3. **Remate:** doña Lupita: «¡Ay, Rodrigo! ¿Y tú quejándote del sellito?».

## Datos y su respaldo

- **El caso de Chicago (1982):**
  - siete personas murieron tras tomar cápsulas para el dolor envenenadas con cianuro; la más pequeña tenía 12 años;
  - alguien sacaba frascos de las tiendas, los envenenaba y los regresaba al anaquel;
  - nunca se encontró al culpable;
  - la empresa retiró sus frascos de todo el país.
- **Lo que cambió:**
  - en 1982 la FDA pidió empaques con sello de seguridad para medicinas sin receta;
  - en 1983 Estados Unidos aprobó la ley federal contra la alteración de productos (*Federal Anti-Tampering Act*).
- **En México:** COFEPRIS recomienda no comprar medicinas en tianguis ni en la calle, y revisar el empaque, la caducidad y el registro sanitario.
- **Sin marcas:** no se dice ni se dibuja la marca de las cápsulas del caso. En pantalla solo dice «Cápsulas para el dolor».

## Versión corta (redes, 9:16)

| Escena | Quién | Texto |
|---|---|---|
| rodrigo | señor Rodrigo | ¡Ay, este sellito! ¿Quién lo inventó? ¡No se quita! |
| gancho | Ania | Ese sellito que tanto le molesta, señor Rodrigo… existe por 7 muertes. |
| historia | Ania | En 1982, en Chicago, alguien sacaba de las tiendas frascos de unas cápsulas para el dolor, les metía veneno… y los regresaba al anaquel. 7 personas murieron. |
| cambio | Ania | Nunca encontraron al culpable. Pero desde entonces, las medicinas llevan sellos de seguridad: si alguien las abre, se nota. |
| lupita | doña Lupita | ¡Ay, Rodrigo! ¿Y tú quejándote del sellito? |
| consejo | Ania | Así que, si el sello está roto, no te la lleves. Y no compres medicinas en el tianguis. |
| farmacia | Ania | En Farmacias 24 Horas, todas tus medicinas llegan selladas y con registro sanitario. |
| cierre | Ania | ¡Estamos contigo! |

## Versión larga (sala, 16:9)

| Escena | Quién | Texto |
|---|---|---|
| rodrigo | señor Rodrigo | ¡Ay, este sellito! ¿Quién lo inventó? ¡No se quita! |
| gancho | Ania | Ese sellito que tanto le molesta, señor Rodrigo… existe por 7 muertes. Le cuento. |
| historia | Ania | Fue en 1982, en Chicago, en Estados Unidos. En pocos días, 7 personas murieron después de tomarse unas cápsulas para el dolor que habían comprado en la tienda. La más pequeña tenía 12 años. |
| pista | Ania | Los investigadores descubrieron algo terrible: alguien sacaba los frascos de las tiendas, abría las cápsulas, les metía veneno… y los volvía a dejar en el anaquel, como si nada. Nadie podía notarlo. |
| cambio | Ania | Al culpable nunca lo encontraron. Pero el caso cambió la forma en que se venden las medicinas: la empresa retiró sus frascos de todo el país, y en 1983 Estados Unidos hizo una ley contra quien altere un producto. |
| sellos | Ania | Desde entonces, las medicinas llevan sellos de seguridad: una caja cerrada, un sello en el frasco y otro bajo la tapa. Si alguien las abre, se nota. |
| lupita | doña Lupita | ¡Ay, Rodrigo! ¿Y tú quejándote del sellito? |
| revisa | Ania | Por eso, antes de tomarte una medicina, revisa 3 cosas: que el sello esté completo, que no esté caducada y que la caja traiga su registro sanitario. Y no compres medicinas en el tianguis ni en la calle: no sabes si las abrieron, ni cómo las guardaron. |
| farmacia | Ania | En Farmacias 24 Horas, todas tus medicinas llegan selladas y con registro sanitario. Y si tienes dudas, tenemos médico para revisarte. |
| cierre | Ania | Farmacias 24 Horas: ¡estamos contigo! |

## Producción

- **Voces (Fish Audio, `drama-3`):**
  - Ania: DULA PRO;
  - el señor Rodrigo: «Rick»;
  - doña Lupita: «Señora then».
- **Tomas:** `comun/tomas/`:
  - `rodrigo-sellito.mp3` y `lupita-quejandote.mp3`;
  - `ania-redes.mp3`, partida en el silencio de 33.28 s;
  - `ania-sala.mp3`, partida en 78.71 s.
- **Ajuste:** pausa 0.3 y tempo 1.12–1.14 en redes; pausa 0.35 y tempo 1.08 en sala.
- **Escenas:** `comun/anuncio.js`, con el kit común `herramientas/kit_mitos.js`.
- **Dibujos:** `comun/dibujos.js` (frasco con sello, caja, periódico, anaquel, expediente «SIN RESOLVER», caducidad, registro), más los de otros videos.
- **Sonido:** `comun/sonido.py`, con la mezcla común `herramientas/sonido_mitos.py`. El volumen queda en −16 LUFS.

## Pendientes

- Nada pendiente del cliente para este video.
