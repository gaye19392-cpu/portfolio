/**
 * Génère public/cv-xavier-gaye.pdf à partir de cv/cv.html.
 * Usage : node cv/build-cv.cjs   (nécessite Playwright : npm i -D playwright && npx playwright install chromium)
 */
const { chromium } = require('playwright');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.goto('file://' + path.join(__dirname, 'cv.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Vérifie que le contenu tient sur une seule page A4
  const overflow = await page.evaluate(() => { const m = document.querySelector('main'); return m.scrollHeight - m.clientHeight; });
  if (overflow > 0) console.warn(`⚠️  Le contenu dépasse la page A4 de ${overflow}px : raccourcissez un texte.`);
  const out = path.join(__dirname, '..', 'public', 'cv-xavier-gaye.pdf');
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await page.screenshot({ path: path.join(__dirname, 'cv-preview.png'), fullPage: true });
  await browser.close();
  console.log('CV généré :', out);
})();
