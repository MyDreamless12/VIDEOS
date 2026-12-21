// Uso: node render.js trabajos.json
// trabajos: [{svg: ruta, png: ruta, w: px, h: px, transparente: bool}]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const j of jobs) {
    const svg = fs.readFileSync(j.svg, 'utf8');
    await page.setViewportSize({ width: j.w, height: j.h });
    const html = `<!DOCTYPE html><html><head><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}svg{display:block;width:${j.w}px;height:${j.h}px}</style></head><body>${svg}</body></html>`;
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.screenshot({ path: j.png, omitBackground: !!j.transparente, clip: { x: 0, y: 0, width: j.w, height: j.h } });
    process.stdout.write('.');
  }
  await browser.close();
  console.log(' listo', jobs.length);
})();
