/**
 * Exporte les planches de design en images WebP pour le portfolio.
 *
 * Chaque élément `.frame[data-out="dossier/nom"]` des fichiers design/projects/*.html
 * devient src/assets/projects/dossier/nom.webp
 *
 * Usage :   node design/render.cjs              (toutes les planches)
 *           node design/render.cjs kora-coffee  (un seul fichier)
 * Prérequis : Playwright (npx playwright install chromium) et sharp (npm i -D sharp).
 */
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
let sharp; try { sharp = require('sharp'); } catch { console.warn('sharp absent : export en PNG.'); }

const dir = path.join(__dirname, 'projects');
const outDir = path.join(__dirname, '..', 'src', 'assets', 'projects');
const only = process.argv[2];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1800, height: 1200 } });
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.html'))) {
    if (only && !file.startsWith(only)) continue;
    await page.goto('file://' + path.join(dir, file), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(file.includes('mockups') ? 4000 : 1500); // laisse les iframes et animations se poser
    for (const el of await page.$$('.frame[data-out]')) {
      const name = await el.getAttribute('data-out');
      // Les iframes hors écran sont mises en pause par Chromium : on affiche la planche puis on attend.
      await el.scrollIntoViewIfNeeded();
      if (file.includes('mockups')) await page.waitForTimeout(2500);
      const png = await el.screenshot();
      const target = path.join(outDir, name + (sharp ? '.webp' : '.png'));
      fs.mkdirSync(path.dirname(target), { recursive: true });
      if (sharp) await sharp(png).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(target);
      else fs.writeFileSync(target, png);
      console.log('✓', path.relative(process.cwd(), target));
    }
  }
  await browser.close();
})();
