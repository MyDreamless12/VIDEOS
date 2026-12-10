// Captura el anuncio cuadro a cuadro con Chromium.
// Video:  node render_video.js <index.html> <16x9|9x16> video <salida.mp4> [inicio_s] [fin_s]
// Fijas:  node render_video.js <index.html> <16x9|9x16> fijas <carpeta> t1 t2 ...
// Chromium abre con --allow-file-access-from-files para que las páginas puedan cargar módulos ES por file://
// (las escenas 3D con Three.js, p. ej. cm-nutrition/marca/frasco3d.js).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
(async () => {
  const [html, fmt, mode, out, ...rest] = process.argv.slice(2);
  const [W, H] = fmt === '16x9' ? [1920, 1080] : [1080, 1920];
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const errs = [];
  p.on('console', m => { if (['warning', 'error'].includes(m.type()) && !/GPU stall due to ReadPixels/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  await p.goto('file://' + path.resolve(html) + '?fmt=' + fmt + (mode === 'fijas' ? '&reloj=1' : ''));
  await p.waitForFunction('window.READY === true', null, { timeout: 120000 });
  if (mode === 'fijas') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of rest.map(Number)) { await p.evaluate(t => window.renderFrame(t), t); await p.screenshot({ path: `${out}/${fmt}-${t.toFixed(2).padStart(6, '0')}.png` }); }
  } else {
    const t0 = Number(rest[0] || 0), t1 = Number(rest[1] || 80), FPS = 30;
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart', out]);
    const n0 = Math.round(t0 * FPS), n1 = Math.round(t1 * FPS);
    for (let n = n0; n < n1; n++) {
      await p.evaluate(t => window.renderFrame(t), n / FPS);
      const buf = await p.screenshot({ type: 'png' });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (n % 300 === 0) console.log(fmt, (n / FPS).toFixed(1) + ' s');
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  if (errs.length) console.log('avisos de la página:', [...new Set(errs)].slice(0, 20).join('\n'));
  await b.close();
})();
