"""Guiones de la serie de videos de Creatina CM Nutrition (redes, 9:16).

Uso: python3 cm-nutrition/serie-creatina/comun/guiones.py
Escribe en cada carpeta vNN-…/ el guion.json (texto como se ve en subtítulos, por escenas) y locucion.txt
(texto como se dice: números con letra, siglas deletreadas). Cada escena es (clave, texto en pantalla, texto
dicho); si el dicho es None, se dice igual que se ve.

Dic 2026 (paquete ViralLab): los cierres se acortaron y algunas frases cambiaron sin volver a grabar todo el video:
editar_voz.py recorta la grabación original y empalma frases grabadas aparte (audio/frase-*.mp3). Los textos de abajo
son los que se oyen en la versión final.
"""
import json, os

AQUI = os.path.dirname(os.path.abspath(__file__)); SERIE = os.path.dirname(AQUI)
PUREZA = ('99.5 % de pureza', 'noventa y nueve punto cinco por ciento de pureza')

V = {
'v01-mira-esto-primero': [
 ('gancho', '4 cosas que tienes que saber antes de tu primera cucharada de creatina.', 'Cuatro cosas que tienes que saber antes de tu primera cucharada de creatina.'),
 ('uno', 'Uno: no necesitas fase de carga. Con 3 a 5 gramos al día, tus músculos se llenan en unas 4 semanas; la carga solo lo hace más rápido.',
  'Uno: no necesitas fase de carga. Con tres a cinco gramos al día, tus músculos se llenan en unas cuatro semanas; la carga solo lo hace más rápido.'),
 ('dos', 'Dos: la hora casi no importa. Antes o después de entrenar, lo que cuenta es tomarla todos los días.', None),
 ('tres', 'Tres: en personas sanas no se ha visto daño en los riñones, pero tu creatinina en sangre puede subir. Avísale a tu médico antes de un análisis.', None),
 ('cuatro', 'Cuatro: si la báscula sube un poco al inicio, es agua dentro del músculo, no grasa.', None),
 ('producto', 'Y que sea monohidratada, como la de CM Nutrition.', None),
 ('cierre', 'Guárdalo antes de tu primera cucharada.', None),
],
'v02-cerebro-semana-a-semana': [
 ('gancho', 'Esto le pasa a tu cerebro cuando empiezas a tomar creatina.', None),
 ('dia1', 'Día 1: llega a tu sangre en más o menos una hora… pero tus músculos se quedan con casi toda.',
  'Día uno: llega a tu sangre en más o menos una hora… pero tus músculos se quedan con casi toda.'),
 ('semanas', 'Primeras semanas: tus músculos se llenan primero. Al cerebro le llega más lento, porque tiene una barrera que solo deja pasar un poco.', None),
 ('sube', 'Con el tiempo, la creatina en tu cerebro sube alrededor de 5 a 10 %. Parece poco, pero tu cerebro gasta el 20 % de tu energía.',
  'Con el tiempo, la creatina en tu cerebro sube alrededor de cinco a diez por ciento. Parece poco, pero tu cerebro gasta el veinte por ciento de tu energía.'),
 ('dias', '¿Cuándo se nota? En los días pesados: cuando dormiste mal o tu cabeza ya no da más. Ahí es donde los estudios han visto más diferencia.', None),
 ('honesto', 'No te vuelve un genio: le da energía de reserva a tu cerebro cuando más la necesita.', None),
 ('producto', 'Creatina monohidratada CM Nutrition.', None),
 ('cierre', 'Mándaselo a quien siempre anda desvelado.', None),
],
'v03-ya-la-tienes-dentro': [
 ('gancho', 'Aunque nunca la hayas tomado, ya tienes creatina dentro.', None),
 ('fabrica', 'Tu hígado, tus riñones y tu páncreas fabrican como 1 gramo al día. Y otro gramo viene de la carne y el pescado que comes.',
  'Tu hígado, tus riñones y tu páncreas fabrican como un gramo al día. Y otro gramo viene de la carne y el pescado que comes.'),
 ('pila', '¿Para qué? Tu músculo se mueve con ATP, una pila que se acaba en unos 2 segundos de esfuerzo máximo. La fosfocreatina la recarga… pero solo alcanza para unos 10 segundos. Por eso descansas entre series.',
  '¿Para qué? Tu músculo se mueve con a te pe, una pila que se acaba en unos dos segundos de esfuerzo máximo. La fosfocreatina la recarga… pero solo alcanza para unos diez segundos. Por eso descansas entre series.'),
 ('tanque', 'Comiendo normal, tu tanque está lleno entre 60 y 80 %. Tomar creatina lo sube de 20 a 40 % más. Lo que sobra, tu cuerpo lo elimina.',
  'Comiendo normal, tu tanque está lleno entre sesenta y ochenta por ciento. Tomar creatina lo sube de veinte a cuarenta por ciento más. Lo que sobra, tu cuerpo lo elimina.'),
 ('carne', '¿Y por qué no solo con comida? Para juntar 5 gramos tendrías que comer más de un kilo de carne al día.',
  '¿Y por qué no solo con comida? Para juntar cinco gramos tendrías que comer más de un kilo de carne al día.'),
 ('producto', 'O una cucharada de CM Nutrition.', None),
 ('cierre', 'Mándaselo a ese amigo que no sale del gym.', None),
],
'v04-musculo-vs-cerebro': [
 ('energia', 'Tu cerebro pesa el 2 % de tu cuerpo, pero se gasta el 20 % de tu energía.',
  'Tu cerebro pesa el dos por ciento de tu cuerpo, pero se gasta el veinte por ciento de tu energía.'),
 ('gancho', 'La creatina sí llega a tu cerebro… pero muy poquita.', None),
 ('barrera', 'El detalle: tiene una barrera que deja pasar poca creatina. Tus músculos pueden subir sus reservas hasta 40 %; tu cerebro, de 5 a 10 %.',
  'El detalle: tiene una barrera que deja pasar poca creatina. Tus músculos pueden subir sus reservas hasta cuarenta por ciento; tu cerebro, de cinco a diez por ciento.'),
 ('memoria', 'Aun así, al juntar 16 estudios, la memoria mejoró un poco. Y en personas que pasaron la noche sin dormir, una dosis alta les ayudó a pensar mejor.',
  'Aun así, al juntar dieciséis estudios, la memoria mejoró un poco. Y en personas que pasaron la noche sin dormir, una dosis alta les ayudó a pensar mejor.'),
 ('gasolina', 'No te vuelve más listo: le da gasolina cuando se queda corto.', None),
 ('uso', 'Por eso cuenta la constancia: 3 a 5 gramos todos los días, entrenes o no.', 'Por eso cuenta la constancia: tres a cinco gramos todos los días, entrenes o no.'),
 ('producto', 'Creatina monohidratada CM Nutrition.', None),
 ('cierre', '¿Tú rindes igual cuando dormiste mal? Cuéntanos abajo.', None),
],
'v05-el-viaje': [
 ('gancho', 'Esto hacen 5 gramos de creatina desde que te los tomas.', 'Esto hacen cinco gramos de creatina desde que te los tomas.'),
 ('estomago', 'Cruzan tu estómago casi sin cambiar, se absorben en el intestino y llegan a tu sangre.', None),
 ('musculo', 'Viajan por todo tu cuerpo hasta donde vive el 95 % de tu creatina: tus músculos. Ahí se guarda como fosfocreatina.',
  'Viajan por todo tu cuerpo hasta donde vive el noventa y cinco por ciento de tu creatina: tus músculos. Ahí se guarda como fosfocreatina.'),
 ('atp', 'Cuando levantas, tu músculo gasta ATP, su combustible, y se vacía en segundos. La fosfocreatina lo recarga al instante, y te puede ayudar a sacar una o dos repeticiones más.',
  'Cuando levantas, tu músculo gasta a te pe, su combustible, y se vacía en segundos. La fosfocreatina lo recarga al instante, y te puede ayudar a sacar una o dos repeticiones más.'),
 ('agua', 'Además, jala agua hacia dentro del músculo, y se ve más lleno.', None),
 ('datos', 'Tus reservas suben hasta 40 %. Y en 22 estudios con pesas, la fuerza subió 20 % con creatina, contra 12 % sin ella.',
  'Tus reservas suben hasta cuarenta por ciento. Y en veintidós estudios con pesas, la fuerza subió veinte por ciento con creatina, contra doce por ciento sin ella.'),
 ('producto', 'No es magia: son 5 gramos diarios de CM Nutrition… y entrenar duro.', 'No es magia: son cinco gramos diarios de CM Nutrition… y entrenar duro.'),
 ('cierre', 'Guárdalo y compártelo con tu compa de rutina.', None),
],
'v06-30-dias': [
 ('gancho', '¿Qué le pasa a tu cuerpo si tomas creatina 30 días seguidos?', '¿Qué le pasa a tu cuerpo si tomas creatina treinta días seguidos?'),
 ('dia1', 'Día 1: nada mágico. Empieza a guardarse en tus músculos.', 'Día uno: nada mágico. Empieza a guardarse en tus músculos.'),
 ('dia7', 'Día 7: la báscula puede subir un poquito. Tranquilo: es agua dentro del músculo, no grasa.', 'Día siete: la báscula puede subir un poquito. Tranquilo: es agua dentro del músculo, no grasa.'),
 ('dia14', 'Día 14: en series pesadas, te puede ayudar a sacar una repetición más.', 'Día catorce: en series pesadas, te puede ayudar a sacar una repetición más.'),
 ('dia30', 'Día 30: tus reservas ya están casi al máximo. De aquí solo hay que mantenerlas: 3 a 5 gramos diarios.',
  'Día treinta: tus reservas ya están casi al máximo. De aquí solo hay que mantenerlas: tres a cinco gramos diarios.'),
 ('ojo', 'Pero si no entrenas, tampoco hace magia.', None),
 ('dia31', '¿Y si la dejas? En unas 4 a 6 semanas regresas a tu nivel normal. Lo que ganaste entrenando no desaparece de golpe.',
  '¿Y si la dejas? En unas cuatro a seis semanas regresas a tu nivel normal. Lo que ganaste entrenando no desaparece de golpe.'),
 ('producto', 'Empieza tu día 1 con CM Nutrition.', 'Empieza tu día uno con CM Nutrition.'),
 ('cierre', 'Guárdalo para tu día 30.', 'Guárdalo para tu día treinta.'),
],
'v07-sin-gym': [
 ('gancho', '¿La creatina sirve si no vas al gym? Sí… pero no para lo que crees.', None),
 ('bateria', 'Tus músculos la guardan como una batería de energía rápida. Cuando levantas algo pesado, esa batería se vacía en segundos.', None),
 ('serie', 'Con creatina, la batería está más llena y rindes un poco más en cada serie. Serie tras serie, eso se suma.', None),
 ('sin', 'Pero si no entrenas, ese extra no se vuelve músculo. La creatina sola no construye nada.', None),
 ('cerebro', 'Entonces, ¿para qué te sirve? Para el otro órgano que gasta energía sin parar: tu cerebro. Al juntar 16 estudios, la memoria mejoró un poco, sobre todo en adultos mayores.',
  'Entonces, ¿para qué te sirve? Para el otro órgano que gasta energía sin parar: tu cerebro. Al juntar dieciséis estudios, la memoria mejoró un poco, sobre todo en adultos mayores.'),
 ('resumen', 'El músculo la aprovecha si entrenas. El cerebro, entrenes o no.', None),
 ('producto', 'Creatina CM Nutrition.', None),
 ('cierre', 'Mándaselo a quien cree que es solo para el gym.', None),
],
'v08-cuando-se-nota': [
 ('gancho', 'Tomas creatina… y en el espejo sigues igual. ¿Cuándo se nota?', None),
 ('semana1', 'Semanas 1 y 2: tus músculos empiezan a guardar creatina y agua. Te puedes ver un poco más lleno, pero eso todavía no es músculo nuevo.',
  'Semanas uno y dos: tus músculos empiezan a guardar creatina y agua. Te puedes ver un poco más lleno, pero eso todavía no es músculo nuevo.'),
 ('semana3', 'Semanas 3 y 4: con 3 a 5 gramos diarios, tus reservas llegan cerca de su máximo.',
  'Semanas tres y cuatro: con tres a cinco gramos diarios, tus reservas llegan cerca de su máximo.'),
 ('series', 'Desde ahí se nota en el gym: aguantas mejor las series pesadas y repetidas.', None),
 ('meses', 'Y en los meses siguientes, ese extra de cada entrenamiento se va sumando en fuerza y músculo.', None),
 ('cada', 'Ojo: cada persona responde distinto. Quien come mucha carne ya trae sus reservas altas, y nota menos.', None),
 ('producto', 'Constancia, entrenamiento y creatina monohidratada CM Nutrition.', None),
 ('cierre', 'Guárdalo para saber qué esperar.', None),
],
'v09-4-errores': [
 ('gancho', '4 errores que hacen que desperdicies tu creatina.', 'Cuatro errores que hacen que desperdicies tu creatina.'),
 ('e1', 'Error 1: tomarla a ratos. Si te saltas días, tus reservas nunca se llenan. Tómala diario, entrenes o no.',
  'Error uno: tomarla a ratos. Si te saltas días, tus reservas nunca se llenan. Tómala diario, entrenes o no.'),
 ('e2', 'Error 2: esperar magia en una semana. No es cafeína: tarda de 3 a 4 semanas en llenar tus músculos, y muchos la dejan antes.',
  'Error dos: esperar magia en una semana. No es cafeína: tarda de tres a cuatro semanas en llenar tus músculos, y muchos la dejan antes.'),
 ('e3', 'Error 3: tomarla a la carrera y mal disuelta. Mézclala bien y tómala con una comida: los carbohidratos ayudan a que tu músculo guarde más.',
  'Error tres: tomarla a la carrera y mal disuelta. Mézclala bien y tómala con una comida: los carbohidratos ayudan a que tu músculo guarde más.'),
 ('e4', 'Error 4: pagar de más por versiones “premium”. Ni el clorhidrato ni las gomitas han demostrado ser mejores que la monohidratada, la forma más estudiada.',
  'Error cuatro: pagar de más por versiones “premium”. Ni el clorhidrato ni las gomitas han demostrado ser mejores que la monohidratada, la forma más estudiada.'),
 ('resumen', 'Diario, con paciencia, con comida… y monohidratada.', None),
 ('producto', 'Como la de CM Nutrition.', None),
 ('cierre', 'Guárdalo para no desperdiciar ni un gramo.', None),
],
'v10-la-necesitas': [
 ('gancho', 'Casi todos en el gym toman creatina. ¿De verdad la necesitas?', None),
 ('natural', 'Primero: no es un esteroide. Tu cuerpo la fabrica, y también viene en la carne. Su nombre viene del griego «kreas»: carne.', None),
 ('modesta', '¿Es magia? No. Te da una ventaja pequeña pero real en fuerza y masa muscular… si entrenas con pesas.', None),
 ('quien', '¿A quién le ayuda más? A quien come poca carne, porque empieza con reservas más bajas. Y a los adultos mayores: en 22 estudios con pesas, ganaron casi kilo y medio más de masa magra.',
  '¿A quién le ayuda más? A quien come poca carne, porque empieza con reservas más bajas. Y a los adultos mayores: en veintidós estudios con pesas, ganaron casi kilo y medio más de masa magra.'),
 ('basico', 'Pero primero va lo básico: entrenar con constancia y comer suficiente proteína.', None),
 ('uso', 'Si la tomas: monohidratada, de 3 a 5 gramos al día, a la hora que quieras.', 'Si la tomas: monohidratada, de tres a cinco gramos al día, a la hora que quieras.'),
 ('veredicto', '¿La necesitas? No. ¿Te puede ayudar? Si entrenas, sí.', None),
 ('producto', 'Y si la vas a tomar, que sea pura: CM Nutrition.', None),
 ('cierre', '¿Tú la tomas? Comenta sí o no, y por qué.', None),
],
'v11-proteina-o-creatina': [
 ('gancho', 'Si solo te alcanza para uno: ¿proteína o creatina?', None),
 ('piezas', 'No hacen lo mismo. La proteína son las piezas del carro: con ellas tu cuerpo arma y repara el músculo.', None),
 ('nitro', 'La creatina es el nitro: un empujón de unos segundos para tus esfuerzos más fuertes.', None),
 ('calcula', '¿Cuál primero? Multiplica tu peso por 1.6. Si pesas 70 kilos, son 112 gramos de proteína al día.',
  '¿Cuál primero? Multiplica tu peso por uno punto seis. Si pesas setenta kilos, son ciento doce gramos de proteína al día.'),
 ('no_llegas', '¿No llegas con tu comida? Primero la proteína: sin carro, el nitro no tiene nada que empujar.', None),
 ('si_llegas', '¿Ya llegas? Entonces la creatina es de los extras más baratos: 5 gramos al día.', '¿Ya llegas? Entonces la creatina es de los extras más baratos: cinco gramos al día.'),
 ('juntas', 'Y sí: se pueden tomar juntas.', None),
 ('producto', 'Para tu nitro: creatina CM Nutrition.', None),
 ('cierre', 'Comenta: ¿proteína, creatina o las dos?', None),
],
'v12-granos-y-pelo': [
 ('gancho', '¿La creatina te saca granos… o te tira el pelo?', None),
 ('rugby', 'El rumor viene de un estudio de 2009 con jugadores de rugby: con dosis de carga, una hormona llamada DHT subió 56 %.',
  'El rumor viene de un estudio de dos mil nueve con jugadores de rugby: con dosis de carga, una hormona llamada de hache te subió cincuenta y seis por ciento.'),
 ('nadie', 'La DHT se relaciona con la piel grasa y con la caída del pelo… pero en ese estudio nadie les revisó ni la piel ni el pelo.',
  'La de hache te se relaciona con la piel grasa y con la caída del pelo… pero en ese estudio nadie les revisó ni la piel ni el pelo.'),
 ('estudio', 'En 2025, un estudio de 12 semanas con 45 hombres lo midió directo: ni la DHT ni el pelo cambiaron.',
  'En dos mil veinticinco, un estudio de doce semanas con cuarenta y cinco hombres lo midió directo: ni la de hache te ni el pelo cambiaron.'),
 ('granos', '¿Y los granos? No hay estudios que los liguen a la creatina. Los pocos casos publicados se relacionaron con batidos de proteína de suero, y mejoraron al dejarlos.', None),
 ('ojo', 'Cada piel es distinta: si te salen, ve con un dermatólogo antes de culpar a la creatina.', None),
 ('producto', 'Creatina CM Nutrition: un solo ingrediente, nada más.', None),
 ('cierre', 'Mándaselo a quien la dejó por un rumor.', None),
],
'v13-rinones': [
 ('gancho', '¿La creatina daña tus riñones?', None),
 ('susto', 'El susto viene de un análisis de sangre: la creatinina.', None),
 ('convierte', 'Tu cuerpo convierte creatina en creatinina todos los días. Si la tomas, ese número puede subir un poco.', None),
 ('alarma', 'Es como el detector de humo cuando se te quema una tortilla: suena la alarma… pero no hay incendio.', None),
 ('estudios', 'Cuando miden directo qué tan bien filtran los riñones de personas sanas, no empeora. Hay estudios de hasta 5 años.',
  'Cuando miden directo qué tan bien filtran los riñones de personas sanas, no empeora. Hay estudios de hasta cinco años.'),
 ('consulta', 'Si ya tienes algún problema de riñón, primero tu médico. Y avísale que tomas creatina antes de tu análisis.', None),
 ('producto', 'Creatina monohidratada CM Nutrition: la forma más estudiada.', None),
 ('cierre', '¿Qué otra duda tienes? Escríbela abajo.', None),
],
'v14-minuto-a-minuto': [
 ('gancho', 'Esto pasa en tu cuerpo desde el segundo en que te tomas la creatina.', None),
 ('min0', 'Minuto 0: cruza tu estómago casi sin cambiar y pasa a tu sangre.', 'Minuto cero: cruza tu estómago casi sin cambiar y pasa a tu sangre.'),
 ('hora1', 'Una hora después: su nivel en la sangre llega a lo más alto.', None),
 ('musculos', 'Luego viaja a donde vive casi toda la creatina de tu cuerpo: tus músculos. Ahí está el 95 %.',
  'Luego viaja a donde vive casi toda la creatina de tu cuerpo: tus músculos. Ahí está el noventa y cinco por ciento.'),
 ('bateria', 'Dentro, se vuelve fosfocreatina: una batería que recarga tu energía al instante cuando levantas pesado.', None),
 ('semanas', 'Comiendo normal, esa batería está entre 60 y 80 %. Tomándola diario, en 3 a 4 semanas sube de 20 a 40 % más.',
  'Comiendo normal, esa batería está entre sesenta y ochenta por ciento. Tomándola diario, en tres a cuatro semanas sube de veinte a cuarenta por ciento más.'),
 ('meses', 'Y con meses de pesas: en 22 estudios, la fuerza subió 20 % con creatina, contra 12 % sin ella.',
  'Y con meses de pesas: en veintidós estudios, la fuerza subió veinte por ciento con creatina, contra doce por ciento sin ella.'),
 ('producto', 'No es magia: es una batería. Cárgala con CM Nutrition.', None),
 ('cierre', 'Mándaselo a quien cree que hace efecto en 5 minutos.', 'Mándaselo a quien cree que hace efecto en cinco minutos.'),
],
'v15-mujeres': [
 ('gancho', '¿La creatina te hace ver más grande… o te hincha?', None),
 ('agua', 'El miedo es verte inflada. Pero el agua que jala la creatina se guarda dentro del músculo, no debajo de la piel.', None),
 ('grande', '¿Y verte grande? Eso toma años de pesas pesadas y comer de más. 5 gramos al día no lo hacen solos.',
  '¿Y verte grande? Eso toma años de pesas pesadas y comer de más. Cinco gramos al día no lo hacen solos.'),
 ('revision', 'Una revisión de 2021 sobre creatina en la salud de la mujer concluye que esos miedos, en general, no tienen base. Y señala algo que casi nadie cuenta: las mujeres suelen tener menos creatina guardada que los hombres.',
  'Una revisión de dos mil veintiuno sobre creatina en la salud de la mujer concluye que esos miedos, en general, no tienen base. Y señala algo que casi nadie cuenta: las mujeres suelen tener menos creatina guardada que los hombres.'),
 ('fuerza', 'En mujeres que empezaban con pesas, la fuerza subió de 20 a 25 % más con creatina que sin ella.',
  'En mujeres que empezaban con pesas, la fuerza subió de veinte a veinticinco por ciento más con creatina que sin ella.'),
 ('producto', 'Creatina monohidratada CM Nutrition.', None),
 ('cierre', 'Etiqueta a la amiga que todavía le tiene miedo.', None),
],
'v16-vegetarianos': [
 ('gancho', 'Si eres vegetariano, la creatina te sirve más.', None),
 ('comida', 'La creatina de tu comida viene de la carne y el pescado. Si no los comes, solo tienes la que fabrica tu cuerpo.', None),
 ('reservas', 'Por eso tus músculos guardan menos. En un estudio, los vegetarianos empezaron con 10 % menos.',
  'Por eso tus músculos guardan menos. En un estudio, los vegetarianos empezaron con diez por ciento menos.'),
 ('responden', 'Y al tomarla con pesas por 8 semanas, subieron más su creatina, su músculo y su rendimiento que quienes comen carne.',
  'Y al tomarla con pesas por ocho semanas, subieron más su creatina, su músculo y su rendimiento que quienes comen carne.'),
 ('memoria', 'Hasta en la memoria: en otro estudio, la creatina la mejoró en vegetarianas… pero no en las que comen carne.', None),
 ('origen', '¿Y viene de animales? No: la creatina de suplemento se fabrica por síntesis, no se saca de la carne.', None),
 ('producto', 'Creatina monohidratada CM Nutrition.', None),
 ('cierre', 'Mándaselo a tu amigo que no come carne.', None),
],
'v17-no-solo-pesas': [
 ('gancho', '¿Juegas fut, básquet o haces crossfit? La creatina no es solo para las pesas.', None),
 ('comun', 'Esos deportes tienen algo en común: arrancones cortos y explosivos, uno tras otro.', None),
 ('bateria', 'Cada arrancón gasta tu fosfocreatina, la batería rápida del músculo. Y en una pausa de segundos no alcanza a llenarse otra vez.', None),
 ('llena', 'Con creatina, esa batería empieza más llena. Así tu último sprint se parece más al primero.', None),
 ('estudio', 'En futbolistas de alto nivel, 6 días de creatina mejoraron sus sprints repetidos y frenaron la caída de sus saltos.',
  'En futbolistas de alto nivel, seis días de creatina mejoraron sus sprints repetidos y frenaron la caída de sus saltos.'),
 ('honesto', 'Eso sí: no les dio más resistencia para correr todo el partido. Lo suyo son los esfuerzos que se repiten.', None),
 ('producto', 'Creatina monohidratada CM Nutrition.', None),
 ('cierre', 'Guárdalo para tu próximo partido.', None),
],
'v18-despues-de-los-40': [
 ('gancho', 'Después de los 40, tu músculo se va yendo… sin hacer ruido.', 'Después de los cuarenta, tu músculo se va yendo… sin hacer ruido.'),
 ('dato', 'Si no lo entrenas, desde los 30 puedes perder de 3 a 5 % de músculo cada década.',
  'Si no lo entrenas, desde los treinta puedes perder de tres a cinco por ciento de músculo cada década.'),
 ('importa', 'Y es el músculo que te levanta de la silla, carga las bolsas del súper y te sostiene en la escalera.', None),
 ('base', 'Lo primero: pesas y suficiente proteína. Eso va antes que cualquier suplemento.', None),
 ('creatina', 'Y sumando creatina a las pesas, adultos mayores ganaron más músculo y fuerza que solo con pesas. Hasta se levantaban más veces de la silla en 30 segundos.',
  'Y sumando creatina a las pesas, adultos mayores ganaron más músculo y fuerza que solo con pesas. Hasta se levantaban más veces de la silla en treinta segundos.'),
 ('honesto', 'No previene ni cura nada, ni reemplaza el ejercicio. Si tomas medicamentos o tienes algo de riñón, primero tu médico.', None),
 ('producto', 'Creatina monohidratada CM Nutrition.', None),
 ('cierre', 'Mándaselo a tu mamá o a tu papá.', None),
],
}

def dicho(vista, d):
    if d == 'PUREZA': return vista.replace(*PUREZA)
    return d or vista

if __name__ == '__main__':
    total = 0
    for carpeta, escenas in V.items():
        d = os.path.join(SERIE, carpeta); os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, 'guion.json'), 'w') as f:
            f.write('{"escenas": [\n' + ',\n'.join(' ' + json.dumps([k, v], ensure_ascii=False) for k, v, _ in escenas) + '\n]}\n')
        txt = '\n'.join(dicho(v, s) for _, v, s in escenas) + '\n'
        open(os.path.join(d, 'locucion.txt'), 'w').write(txt)
        n = len(txt.replace('\n', ' ').strip().encode()); total += n
        print(f'{carpeta:30s} {n:5d} bytes  ~{len(txt.split()) / 2.6:4.1f} s')
    print('total', total, 'bytes')
