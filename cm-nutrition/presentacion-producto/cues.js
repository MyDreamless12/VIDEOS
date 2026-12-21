// Abre la animación de la presentación (16:9), espera a que esté lista y guarda sus efectos de sonido
// (window.CUES: cada M.sfx(t, tipo, dB) de motor16.js y video.js, y las escenas con su tema) en audio/cues.json.
// Uso (desde la raíz del repo): node cm-nutrition/presentacion-producto/cues.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(__dirname, 'animacion', 'index.html') + '?fmt=16x9');
  await p.waitForFunction('window.READY === true', null, { timeout: 120000 });
  const cues = await p.evaluate(() => window.CUES);
  fs.writeFileSync(path.join(__dirname, 'audio', 'cues.json'), JSON.stringify(cues, null, 1));
  console.log(cues.duracion.toFixed(2) + ' s,', cues.cues.length, 'efectos', errs.length ? '· errores: ' + errs.join(' | ') : '');
  await b.close();
})();
