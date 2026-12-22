import { readdirSync, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { createRequire } from 'node:module';
let pw;
for (const d of readdirSync(join(process.env.HOME, '.npm/_npx'))) {
  try { pw = createRequire(join(process.env.HOME, '.npm/_npx', d, 'package.json'))('playwright-core'); break; } catch {}
}
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.JPG': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.mov': 'video/quicktime' };
const browser = await pw.chromium.launch({ executablePath: '/opt/hatch/bin/hatch-chromium-sandbox', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
async function ctx(w, h) {
  const c = await browser.newContext({ viewport: { width: w, height: h } });
  await c.route('http://apex.test/**', r => {
    let p = decodeURIComponent(new URL(r.request().url()).pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = join(process.cwd(), 'dist', p);
    if (!existsSync(f) || statSync(f).isDirectory()) return r.fulfill({ status: 404, body: 'nf' });
    const range = r.request().headers()['range']; const buf = readFileSync(f);
    if (range) {
      const m = /bytes=(\d+)-(\d*)/.exec(range); const start = +m[1], end = m[2] ? +m[2] : buf.length - 1;
      return r.fulfill({ status: 206, headers: { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'content-range': `bytes ${start}-${end}/${buf.length}`, 'accept-ranges': 'bytes' }, body: buf.subarray(start, end + 1) });
    }
    r.fulfill({ status: 200, contentType: TYPES[extname(f)] || 'application/octet-stream', body: buf });
  });
  await c.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  return c;
}
const out = {};
for (const w of [320, 360, 375, 390, 430, 768, 1024, 1280, 1440]) {
  const c = await ctx(w, 900), p = await c.newPage();
  await p.goto('http://apex.test/', { waitUntil: 'load' }); await p.waitForTimeout(500);
  out['overflow' + w] = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await c.close();
}
const c = await ctx(1280, 900), p = await c.newPage();
const errors = []; p.on('pageerror', e => errors.push(String(e)));
await p.goto('http://apex.test/', { waitUntil: 'load' }); await p.waitForTimeout(1200);
await p.screenshot({ path: 'qa-hero.png' });
await p.evaluate(() => document.querySelector('#graphic-design').scrollIntoView()); await p.waitForTimeout(3500);
out.images = await p.evaluate(() => { const i = [...document.querySelectorAll('.work img')]; return i.filter(x => x.complete && x.naturalWidth > 0).length + '/' + i.length; });
await p.screenshot({ path: 'qa-graphic.png' });
await p.click('[data-lightbox="2"]'); await p.waitForTimeout(700);
out.lightbox = await p.evaluate(() => !document.getElementById('lightbox').hidden && document.getElementById('lightbox-count').textContent);
await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
out.lightboxNext = await p.evaluate(() => document.getElementById('lightbox-count').textContent);
await p.keyboard.press('Escape');
out.lightboxClosed = await p.evaluate(() => document.getElementById('lightbox').hidden);
await p.evaluate(() => document.querySelector('#motion-graphics').scrollIntoView()); await p.waitForTimeout(2500);
out.videos = await p.evaluate(() => { const v = [...document.querySelectorAll('.film-card video')]; return v.length + ' ready:' + v.filter(x => x.readyState >= 1).length; });
out.play = await p.evaluate(async () => { const v = document.querySelector('.film-card video'); v.muted = true; await v.play(); await new Promise(r => setTimeout(r, 1200)); const t = v.currentTime; v.pause(); return t > 0 ? 'playing t=' + t.toFixed(2) : 'not playing'; });
await p.screenshot({ path: 'qa-motion.png' });
out.anchors = await p.evaluate(() => ['services', 'graphic-design', 'motion-graphics', 'web-development', 'capabilities', 'contact'].every(id => document.getElementById(id)));
out.errors = errors;
console.log(JSON.stringify(out, null, 1));
await browser.close();
