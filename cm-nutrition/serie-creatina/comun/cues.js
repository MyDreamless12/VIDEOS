// Abre la animación de un video de la serie, espera a que esté lista y guarda sus efectos de sonido
// (window.CUES: cada M.sfx(t, tipo, dB) de motor.js, bloques.js y video.js) en <video>/audio/cues.json.
// Uso (desde la raíz del repo): node cm-nutrition/serie-creatina/comun/cues.js v01-mira-esto-primero [v02-… …]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const serie = path.resolve(process.env.SERIE || path.join(__dirname, '..'));
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  for (const v of process.argv.slice(2)) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('file://' + path.join(serie, v, 'animacion', 'index.html') + '?fmt=9x16' + (process.env.CALIDAD || ''));
    await p.waitForFunction('window.READY === true', null, { timeout: 120000 });
    const cues = await p.evaluate(() => window.CUES);
    const sal = path.join(serie, v, 'audio', 'cues.json');
    fs.writeFileSync(sal, JSON.stringify(cues, null, 1));
    console.log(v, cues.duracion.toFixed(2) + ' s,', cues.cues.length, 'efectos', errs.length ? '· errores: ' + errs.join(' | ') : '');
    await p.close();
  }
  await b.close();
})();
