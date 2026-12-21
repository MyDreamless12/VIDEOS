// P01 «POV: le dices a tu mamá que tomas creatina» (solo texto, sin voz).
// Chat con mamá («¿¿ESTEROIDES??») → el dato (no es un esteroide: tu cuerpo la fabrica y viene en la carne y el pescado,
// como en V03 y V10) → remate en el chat → frasco y «Mándaselo a tu mamá».
import { Motor } from '../../comun/motor.js';
import { tiempos, encabezado, chat, dato, fondoGancho } from '../../comun/pov.js';
import { final } from '../../comun/bloques.js';

const T = { sube: 1.8, chat: 2.0, dato: 7.8, remate: 12.0, producto: 15.0, cierre: 16.4, fin: 17.3 };
tiempos([
  ['gancho', 0.12, 'le dices a tu mamá que tomas creatina', 0.12],
  ['chat', T.chat + 0.2, 'Ma, ya empecé a tomar creatina'],
  ['dato', T.dato + 0.2, 'no es un esteroide'],
  ['dato', 9.2, 'tu cuerpo ya la fabrica'],
  ['dato', 10.4, 'y viene en la carne y el pescado'],
  ['remate', T.remate + 0.2, 'ah bueno le digo a tu tía que siempre no'],
  ['producto', T.producto + 0.2, 'creatina monohidratada CM Nutrition'],
  ['cierre', T.cierre + 0.2, 'mándaselo a tu mamá'],
], { fin: T.fin });
const M = new Motor({ cola: 1.5 });

const MENSAJES = [
  { t: 2.75, de: 'yo', texto: 'Ma, ya empecé a tomar creatina', hora: '10:41 p. m.' },
  { t: 4.25, de: 'otro', texto: '¿¿ESTEROIDES??', grande: true, escribe: 0.8 },
  { t: 5.35, de: 'otro', texto: '¡Eso es puro químico!' },
  { t: 6.55, de: 'otro', texto: 'Ya le dije a tu tía', escribe: 0.55 },
];
const CHAT = { y: 520, ancho: 840, alto: 860, nombre: 'Mamá', inicial: 'M' };

// 1. Gancho: el «POV» grande al centro, con globos de chat borrosos detrás.
M.escena('gancho', 0, { subs: false, luz: 1.2, empuje: 0 }, (el) => {
  const f = fondoGancho(el, `
    <div class="pov-msg otro" style="left:70px;top:380px;filter:blur(5px)">¿¿ESTEROIDES??</div>
    <div class="pov-msg yo" style="right:60px;top:1290px;filter:blur(5px)">Ma, ya empecé…</div>
    <div class="pov-msg otro" style="left:110px;top:1480px;filter:blur(6px)">Ya le dije a tu tía</div>`);
  encabezado(M, [{ txt: 'LE DICES A TU', tam: 112 }, { txt: '*MAMÁ* QUE TOMAS', tam: 120 }, { txt: '*CREATINA*', tam: 170 }], { tSube: T.sube, tSale: T.producto });
  return (t) => f(t);
});

// 2. El chat: mamá reacciona.
M.escena('chat', T.chat, { tr: 'corte', subs: false, empuje: 0.01 }, (el) => {
  const c = chat(el, M, { ...CHAT, mensajes: MENSAJES, entrada: T.chat + 0.15 });
  return (t) => c(t);
});

// 3. El dato: no es un esteroide.
M.escena('dato', T.dato, { tr: 'glitch', subs: false, empuje: 0.015 }, (el) => {
  const tit = M.titular(el, 'dato', [{ txt: 'NO ES UN', tam: 120 }, { txt: '!ESTEROIDE!', tam: 170 }], { top: 520 });
  const d1 = dato(el, M, { y: 1010, icon: 'persona', txt: 'TU CUERPO <span class="l">YA LA FABRICA</span>', sub: 'como 1 g al día: hígado, riñones y páncreas', t0: 9.2 });
  const d2 = dato(el, M, { y: 1230, icon: 'carne', txt: 'Y VIENE EN LA <span class="l">CARNE</span>', sub: 'y en el pescado: otro gramo al día', t0: 10.4 });
  return (t) => { tit(t); d1(t); d2(t); };
});

// 4. Remate en el chat.
M.escena('remate', T.remate, { tr: 'latigo', subs: false, empuje: 0.01 }, (el) => {
  const c = chat(el, M, {
    ...CHAT, entrada: T.remate - 1,
    mensajes: [...MENSAJES, { t: 12.65, de: 'otro', texto: 'Ah, bueno…', escribe: 0.45, hora: '10:44 p. m.' },
      { t: 13.75, de: 'otro', texto: 'Le digo a tu tía que siempre no', escribe: 0.6, hora: '10:44 p. m.' }],
  });
  return (t) => c(t);
});

// 5. Frasco y cierre.
final(M, { cta: { icono: 'compartir', texto: 'MÁNDASELO', sub: 'A TU MAMÁ' } });

M.arrancar();
