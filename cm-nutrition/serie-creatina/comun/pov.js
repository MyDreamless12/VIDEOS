// Piezas de los videos POV de la serie (pNN-…): 15–20 s, solo texto en pantalla, sin locución y sin créditos.
//
// No hay voz que dicte los tiempos, así que cada video declara sus textos con su tiempo (tiempos()) y eso se vuelve un
// window.TIEMPOS igual al de la serie: el motor, los titulares, el cierre con el frasco, el sonido y el loop funcionan
// igual que en los vNN. Los subtítulos se apagan (subs:false en todas las escenas): el texto ya está en pantalla.
// Ojo: el motor llama a la función de cada escena con (t, tiempo local, escena); las upd(t, sale) de aquí se envuelven
// en (t) => … para que el tiempo local no se tome como «sale».
//
// encabezado(): el «POV: …» grande al centro en el gancho, que luego se encoge arriba y se queda fijo hasta el cierre.
// chat(): conversación de mensajes genérica (sin el diseño ni el nombre de ninguna app).
// globo(): globo de diálogo de historieta con el nombre de quien habla.
import { nodo, ver, entra, r, cl, lerp, eo, eio, back } from './motor.js';
import { icono } from './iconos.js';

// beats: [[escena, t, 'texto', paso?], …]. Cada palabra del texto «se dice» desde t, una cada `paso` s (0.08 por
// omisión). La escena empieza 0.2 s antes de su primera palabra (M.ini). fin: duración sin la cola del Motor.
export function tiempos(beats, { fin, paso = 0.08 } = {}) {
  const palabras = [];
  for (const [escena, t, texto, p = paso] of beats) {
    texto.split(/\s+/).filter(Boolean).forEach((w, i) => palabras.push({ w, escena, t0: +(t + i * p).toFixed(3), t1: +(t + (i + 1) * p).toFixed(3) }));
  }
  palabras.sort((a, b) => a.t0 - b.t0);
  window.TIEMPOS = { duracion: fin ?? palabras.at(-1).t1, palabras };
}

// Encabezado «POV: …». lineas como en M.titular (palabras de la escena 'gancho'); en tSube pasa del centro a arriba
// (y = arriba) a escala `escala`; en tSale se va. Devuelve el nodo.
export function encabezado(M, lineas, { tSube, tSale, tam = 120, escala = 0.6, arriba = 196, centro = 880 }) {
  const alto = 132 + lineas.reduce((s, l) => s + (typeof l === 'string' ? tam : l.tam || tam) * 0.92, 0);
  const topA = Math.round(centro - alto / 2);
  let tit = null, pill = null, bloque = null;
  const capa = M.fijo('<div class="pov-enc"></div>', (t) => {
    const k = eio(r(t, tSube, tSube + 0.55)), y = r(t, tSale - 0.25, tSale + 0.15);   // tSale siempre es un número
    bloque.style.transform = `translateY(${lerp(0, arriba - topA, k).toFixed(1)}px) scale(${lerp(1, escala, k).toFixed(4)})`;
    ver(capa, 1 - y, null);
    const a = entra(t, 0.02, { desde: 2.4, d: 0.26 });
    ver(pill, a.o, `translateX(-50%) rotate(-3deg) scale(${a.s.toFixed(3)})`);
    tit(t);
  });
  bloque = nodo(capa, `<div class="pov-bloque" style="top:${topA}px"></div>`);
  pill = nodo(bloque, '<div class="pov-pill">POV</div>');
  tit = M.titular(bloque, 'gancho', lineas, { top: 132, tam });
  M.sfx(0.02, 'golpe', -6); M.sfx(tSube, 'whoosh', -12, { d: 0.5 });
  return capa;
}

// La escena está oculta (display:none) mientras se arma; para medir algo se muestra un momento. Devuelve cómo regresarla.
function mostrar(padre) {
  const esc = padre.closest('.esc') || padre, disp = esc.style.display; esc.style.display = 'block';
  return () => { esc.style.display = disp; };
}

// doble palomita de «leído»
const PALOMITAS = '<svg viewBox="0 0 34 20" width="30" height="18" style="vertical-align:-2px;margin-left:8px"><path d="M2,11 L7,16 L17,4 M13,14 L15,16 L27,3" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Chat genérico. mensajes: [{ t, de: 'yo' | 'otro', texto, grande?, escribe? (s de «escribiendo…» antes), hora? }].
// x: centro; y: arriba del panel; entrada: cuándo sube el panel. Devuelve upd(t, sale).
export function chat(padre, M, { x = 540, y = 500, ancho = 880, alto = 940, nombre, inicial, estado = 'en línea', mensajes, entrada = 0 }) {
  const P = nodo(padre, `<div class="pov-chat" style="left:${x - ancho / 2}px;top:${y}px;width:${ancho}px;height:${alto}px">
    <div class="pov-chat-barra"><div class="pov-av">${inicial}</div><div><div class="pov-nom">${nombre}</div><div class="pov-est">${estado}</div></div></div>
    <div class="pov-chat-area"><div class="pov-chat-lista"></div></div></div>`);
  const lista = P.querySelector('.pov-chat-lista'), est = P.querySelector('.pov-est'), areaH = alto - 120;
  const escribe = nodo(lista, '<div class="pov-msg otro pov-escribe"><i></i><i></i><i></i></div>');
  const dots = [...escribe.querySelectorAll('i')];
  // la escena está oculta mientras se arma: se muestra un momento para medir el alto de cada globo
  const fin = mostrar(padre);
  let yy = 34;
  const ms = mensajes.map((m) => {
    const e = nodo(lista, `<div class="pov-msg ${m.de}${m.grande ? ' grande' : ''}">${m.texto}<span class="hora">${m.hora || '10:42 p. m.'}${m.de === 'yo' ? PALOMITAS : ''}</span></div>`);
    const h = e.offsetHeight, o = { ...m, e, y: yy, h, fin: Math.max(0, yy + h + 34 - areaH) };
    e.style.top = `${yy}px`; e.style.transformOrigin = m.de === 'yo' ? '100% 100%' : '0% 100%';
    yy += h + 22;
    if (m.t < entrada) return o;          // mensajes de antes (el chat ya los mostraba): sin sonido
    if (m.de === 'yo') M.sfx(m.t, 'pop', -8, { f: 1250 });
    else M.sfx(m.t, 'ding', -12, { notas: [88, 95] });
    if (m.grande) { M.sfx(m.t + 0.02, 'golpe', -8); M.golpe(m.t + 0.02, 12); }
    if (m.escribe) for (let k = 0; k < m.escribe / 0.3; k++) M.sfx(m.t - m.escribe + k * 0.3, 'tic', -22, { f: 3200 });
    return o;
  });
  fin();
  return (t, sale = Infinity) => {
    // desplazamiento: cuando un globo nuevo ya no cabe, la lista sube
    let sc = 0;
    for (const m of ms) { const t0 = m.t - (m.escribe || 0) - 0.05; if (t >= t0) sc = lerp(sc, m.fin, eo(r(t, t0, t0 + 0.3))); }
    lista.style.transform = `translateY(${(-sc).toFixed(1)}px)`;
    let escribiendo = null;
    for (const m of ms) {
      const a = entra(t, m.t, { desde: 0.45, d: 0.3 });
      ver(m.e, a.o, `scale(${a.s.toFixed(3)})`);
      if (m.escribe && t >= m.t - m.escribe && t < m.t) escribiendo = m;
    }
    est.textContent = escribiendo ? 'escribiendo…' : estado;
    if (escribiendo) {
      escribe.style.top = `${escribiendo.y}px`;
      ver(escribe, cl((t - escribiendo.t + escribiendo.escribe) / 0.15), null);
      dots.forEach((d, i) => { d.style.transform = `translateY(${(-10 * Math.max(0, Math.sin(t * 9 - i * 0.9))).toFixed(1)}px)`; });
    } else ver(escribe, 0, null);
    const k = eo(r(t, entrada, entrada + 0.4));
    ver(P, cl(k * 3) * (sale === Infinity ? 1 : 1 - r(t, sale, sale + 0.25)), `translateY(${lerp(140, 0, k).toFixed(1)}px)`);
  };
}

// Globo de diálogo. x: centro del globo; y: arriba. cola: 'izq' | 'der' (de qué lado sale el piquito, abajo).
// ancho: null = lo que mida el texto en un renglón (sin pasarse de x 40–1000). Devuelve upd(t, sale).
export function globo(padre, M, { x = 540, y = 600, ancho = null, quien = '', texto, t0, cola = 'izq', tam = 64, rojo = false, sonido = true }) {
  if (ancho === null) {
    const fin = mostrar(padre), m = nodo(padre, `<div class="pov-globo" style="width:max-content;white-space:nowrap;font-size:${tam}px;visibility:hidden"><div class="pov-txt">${texto}</div></div>`);
    ancho = Math.max(quien ? 300 : 200, Math.ceil(m.offsetWidth) + 4); m.remove(); fin();
  }
  x = Math.min(Math.max(x, 40 + ancho / 2), 1000 - ancho / 2);
  const g = nodo(padre, `<div class="pov-globo${rojo ? ' rojo' : ''}" style="left:${x - ancho / 2}px;top:${y}px;width:${ancho}px;font-size:${tam}px">
    ${quien ? `<div class="pov-quien">${quien}</div>` : ''}<div class="pov-txt">${texto}</div>
    <svg class="pov-cola" viewBox="0 0 80 60" width="80" height="60" style="${cola === 'izq' ? 'left:70px' : 'right:70px;transform:scaleX(-1)'}"><path d="M0,0 H60 L8,58 Z"/></svg></div>`);
  g.style.transformOrigin = cola === 'izq' ? '90px 100%' : `${ancho - 90}px 100%`;
  if (sonido) M.sfx(t0, 'pop', -9, { f: 950 });
  return (t, sale = Infinity) => {
    const a = entra(t, t0, { desde: 0.4, d: 0.3, sale, ds: 0.2 });
    ver(g, a.o, `scale(${a.s.toFixed(3)}) rotate(${lerp(cola === 'izq' ? -4 : 4, 0, back(a.x)).toFixed(2)}deg)`);
  };
}

// Tarjeta de dato: ícono grande + texto en mayúsculas + línea chica. x: centro; y: centro. Devuelve upd(t, sale).
export function dato(padre, M, { x = 540, y = 1000, ancho = 840, icon = null, rojo = false, txt, sub = '', t0, tam = 66, sonido = true }) {
  const d = nodo(padre, `<div class="pov-dato${rojo ? ' rojo' : ''}" style="left:${x - ancho / 2}px;top:${y}px;width:${ancho}px">
    ${icon ? `<div class="pov-dato-ic">${icono(icon, { tam: 118, color: rojo ? '#FF3B30' : '#D4FF3F' })}</div>` : ''}
    <div><div class="pov-dato-t" style="font-size:${tam}px">${txt}</div>${sub ? `<div class="pov-dato-s">${sub}</div>` : ''}</div></div>`);
  if (sonido) M.sfx(t0, 'pop', -9);
  return (t, sale = Infinity) => {
    const a = entra(t, t0 - 0.04, { desde: 0.7, sale });
    ver(d, a.o, `translateY(-50%) translateX(${lerp(-50, 0, eo(cl(a.x * 1.4))).toFixed(1)}px) scale(${a.s.toFixed(3)})`);
  };
}

// Escena de fondo del gancho: algo tenue detrás del encabezado para que el primer cuadro no se vea vacío.
// Devuelve upd(t); upd.el es el contenedor, por si se quiere dibujar algo más adentro.
export function fondoGancho(el, html = '', { opacidad = 0.22, desenfoque = 0 } = {}) {
  const f = nodo(el, `<div class="abs" style="left:0;top:0;width:1080px;height:1920px;${desenfoque ? `filter:blur(${desenfoque}px)` : ''}">${html}</div>`);
  const upd = (t) => ver(f, opacidad + 0.04 * Math.sin(t * 3), `scale(${(1 + 0.03 * t).toFixed(4)})`);
  upd.el = f;
  return upd;
}
