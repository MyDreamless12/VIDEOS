# Cabeza limpia de Ania

La cabeza que usa la Ania articulada (`marca/annia/ania.js`) desde el 3 de diciembre de 2026: el dibujo original del diseñador (`../pose3-cabeza-{ojos}-0.png`) **sin la boca y sin los bigotes**, porque `ania.js` los vuelve a dibujar en vector para poder moverlos.

- `pose3-cabeza-{abiertos,medio,cerrados,guino}-0.png`: los 4 estados de ojos. La zona de la boca se rellenó con el color del pelaje (#928F8B) y los bigotes se borraron rellenando con lo que hay alrededor. La raíz de cada bigote se queda en el dibujo y sirve de pivote.
- `bigotes.json`: el trazo medido de cada bigote original, `[x, y, grosor]` de la raíz a la punta, en píxeles de la cabeza (1720 × 682). `ania.js` lleva una copia simplificada de estos trazos.

Se generan con `python3 marca/annia/limpiar_cabeza.py` (no modifica los originales). Las chapitas de las mejillas son parte del dibujo de los ojos, así que no se mueven.
