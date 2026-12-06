/**
 * Exporte motion/promo.html en vidéo MP4 1080×1920 (30 i/s), image par image.
 *
 *   node motion/render-video.cjs                 → motion/out/xavier-gaye-reel.mp4 (+ cover.jpg)
 *   node motion/render-video.cjs --stills 1,4,12 → captures PNG aux secondes données (contrôle)
 *
 * Nécessite Playwright (Chromium) et ffmpeg.
 */
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const FPS = 30;
const OUT_DIR = path.join(__dirname, 'out');
const args = process.argv.slice(2);
const stillsArg = args.includes('--stills') ? args[args.indexOf('--stills') + 1] : null;

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('file://' + path.join(__dirname, 'promo.html') + '?capture', { waitUntil: 'networkidle' });
  await page.evaluate(() => window.ready);
  const duration = await page.evaluate(() => window.DURATION);

  const frameAt = async (t, opts) => {
    await page.evaluate((x) => window.render(x), t);
    return page.screenshot(opts);
  };

  if (stillsArg) {
    for (const s of stillsArg.split(',').map(Number)) {
      await frameAt(s, { path: path.join(OUT_DIR, `still-${String(s).replace('.', '_')}.png`) });
    }
  } else {
    const out = path.join(OUT_DIR, 'xavier-gaye-reel.mp4');
    const ff = spawn('ffmpeg', [
      '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart', out,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });
    const total = Math.round(duration * FPS);
    for (let f = 0; f < total; f++) {
      const buf = await frameAt(f / FPS, { type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (f % 150 === 0) console.log(`image ${f}/${total}`);
    }
    ff.stdin.end();
    const code = await new Promise((r) => ff.on('close', r));
    if (code !== 0) throw new Error('ffmpeg a échoué (' + code + ')');
    // Couverture (miniature) pour Instagram / TikTok
    await frameAt(4.6, { path: path.join(OUT_DIR, 'cover.jpg'), type: 'jpeg', quality: 92 });
    console.log('OK →', out);
  }
  if (errors.length) console.error('Erreurs JS :', errors);
  await browser.close();
})();
