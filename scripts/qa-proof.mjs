// APEX BEE PROOF OF SERVICE QA: all 8 scenes open correctly, navigation,
// keyboard, FAQ, deep-link, reduced motion, overflow, errors, geometry.
import { mkdirSync, readdirSync, existsSync, readFileSync } from 'node:fs';
import { extname, dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const WORKING = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = join(WORKING, 'qa-proof'); mkdirSync(SHOTS, { recursive: true });
let pw; const npx = join(process.env.HOME, '.npm/_npx');
for (const d of readdirSync(npx)) { try { pw = createRequire(join(npx, d, 'package.json'))('playwright-core'); break; } catch {} }
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.png': 'image/png' };
const browser = await pw.chromium.launch({ executablePath: '/opt/hatch/bin/hatch-chromium-sandbox', args: ['--no-sandbox'] });
async function ctx(opts = {}) {
  const c = await browser.newContext(opts);
  await c.route('http://apex.test/**', r => {
    let p = new URL(r.request().url()).pathname; if (p.endsWith('/')) p += 'index.html';
    const f = join(WORKING, 'dist', p);
    if (existsSync(f)) r.fulfill({ status: 200, contentType: TYPES[extname(f)] || 'application/octet-stream', body: readFileSync(f) });
    else r.fulfill({ status: 404, contentType: 'text/html', body: readFileSync(join(WORKING, 'dist', '404.html')) });
  });
  await c.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  // Service photography lives on the official site; serve the same files locally in QA.
  await c.route('https://www.apex-bee.com.ng/assets/img/**', r => {
    const f = join(WORKING, '..', 'apex-bee-rebuild', 'working', 'dist', 'assets', 'img', new URL(r.request().url()).pathname.split('/').pop());
    if (existsSync(f)) r.fulfill({ status: 200, contentType: 'image/jpeg', body: readFileSync(f) }); else r.abort();
  });
  return c;
}
const R = { measure: {}, errors: [], failures: [] };
const fail = m => R.failures.push(m);
const SLUGS = ['brand-strategy-identity','business-growth-consulting','ui-ux-product-design','web-ecommerce-development','software-product-engineering','ai-automation-integration','messaging-social-commerce','content-media-production'];

for (const w of [320, 390, 768, 1280]) {
  const c = await ctx({ viewport: { width: w, height: w < 768 ? 844 : 900 }, hasTouch: w < 768, isMobile: w < 768 });
  const page = await c.newPage();
  page.on('pageerror', e => R.errors.push(w + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts|Failed to load resource/.test(m.text())) R.errors.push(w + ' console: ' + m.text()); });
  let bytes = 0, reqs = 0;
  page.on('response', async r => { try { const b = await r.body(); bytes += b.length; reqs++; } catch {} });
  await page.goto('http://apex.test/', { waitUntil: 'load' });
  await page.waitForTimeout(1100);
  const m = await page.evaluate(() => {
    const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
    const rect = el => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; };
    return {
      title: document.title, h1: q('h1')?.textContent.trim().replace(/\s+/g, ' '),
      overflow: document.documentElement.scrollWidth - innerWidth,
      header: rect(q('.pf-header')), logo: rect(q('.pf-brand__logo')),
      brandTitle: q('.pf-brand__title').textContent.trim(),
      practices: qa('[data-practice-section]').map(s => s.getAttribute('data-practice-section')),
      selectors: qa('.pf-select').map(a => a.getAttribute('data-open')),
      heroTitle: rect(q('.pf-hero__title')),
      scenesHidden: qa('[data-scene]').every(s => s.hidden),
      brokenImgs: qa('img').filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map(i => i.getAttribute('src'))
    };
  });
  m.initialBytes = bytes; m.initialReqs = reqs;
  R.measure[w] = m;
  if (m.overflow !== 0) fail(w + ': overflow ' + m.overflow);
  if (m.selectors.join() !== SLUGS.join()) fail(w + ': selectors ' + m.selectors.join());
  if (m.practices.join() !== 'strategy,technology,media') fail(w + ': practices ' + m.practices.join());
  if (!m.scenesHidden) fail(w + ': scenes not hidden initially');
  if (m.brokenImgs.length) fail(w + ': broken images ' + m.brokenImgs.join(','));
  if (m.logo.h < 34) fail(w + ': logo too small ' + JSON.stringify(m.logo));
  await page.screenshot({ path: join(SHOTS, `collection-${w}.png`) });

  // Open every service from its selector, verify scene content, go back.
  for (const slug of SLUGS) {
    await page.evaluate(s => document.querySelector(`.pf-select[data-open="${s}"]`).scrollIntoView({ block: 'center' }), slug);
    await page.waitForTimeout(250);
    await page.click(`.pf-select[data-open="${slug}"]`);
    await page.waitForTimeout(1050);
    const s = await page.evaluate(slug => {
      const el = document.querySelector(`[data-scene="${slug}"]`);
      const vis = el && !el.hidden && el.getBoundingClientRect().height > 0;
      return {
        vis, hash: location.hash,
        title: el?.querySelector('.pf-scene__title')?.textContent.trim().replace(/\s+/g, ' '),
        blocks: el ? el.querySelectorAll('.pf-block').length : 0,
        deliverables: el ? el.querySelectorAll('.pf-deliverables li').length : 0,
        process: el ? el.querySelectorAll('.pf-process li').length : 0,
        faqs: el ? el.querySelectorAll('.pf-faq').length : 0,
        imgs: el ? el.querySelectorAll('img').length : 0,
        wa: el ? [...el.querySelectorAll('a')].filter(a => a.href.includes('wa.me/2348106821963')).length : 0,
        overflow: document.documentElement.scrollWidth - innerWidth,
        collectionHidden: document.getElementById('pf-collection').hidden
      };
    }, slug);
    if (!s.vis || !s.collectionHidden) fail(`${w}/${slug}: scene not shown ${JSON.stringify(s)}`);
    if (s.hash !== '#' + slug) fail(`${w}/${slug}: hash ${s.hash}`);
    if (s.blocks < 5 || s.deliverables < 4 || s.process !== 4 || s.faqs < 2 || s.imgs < 3 || s.wa < 2)
      fail(`${w}/${slug}: thin scene ${JSON.stringify(s)}`);
    if (s.overflow !== 0) fail(`${w}/${slug}: overflow ${s.overflow}`);
    if (w === 390 || w === 1280) await page.screenshot({ path: join(SHOTS, `scene-${slug}-${w}.png`) });
    // FAQ toggle on first scene only (per width)
    if (slug === SLUGS[0]) {
      await page.evaluate(() => document.querySelector('[data-scene]:not([hidden]) .pf-faq summary').scrollIntoView({ block: 'center' }));
      await page.click('[data-scene]:not([hidden]) .pf-faq summary');
      await page.waitForTimeout(200);
      const open = await page.evaluate(() => document.querySelector('[data-scene]:not([hidden]) .pf-faq').open);
      if (!open) fail(w + ': FAQ did not open');
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click('[data-scene]:not([hidden]) .pf-back');
    await page.waitForTimeout(1050);
    const backOk = await page.evaluate(() => !document.getElementById('pf-collection').hidden &&
      [...document.querySelectorAll('[data-scene]')].every(s => s.hidden));
    if (!backOk) fail(`${w}/${slug}: back failed`);
  }

  // Practice nav, prev/next, keyboard, deep link (desktop + phone only for speed)
  if (w === 390 || w === 1280) {
    await page.evaluate(() => window.scrollTo(0, 0));
    if (w === 1280) {
      await page.click('[data-practice-link="technology"]');
      await page.waitForTimeout(900);
      const y = await page.evaluate(() => document.getElementById('practice-technology').getBoundingClientRect().top);
      if (Math.abs(y) > 140) fail(w + ': practice nav landed at ' + Math.round(y));
    }
    await page.goto('http://apex.test/#ai-automation-integration', { waitUntil: 'load' });
    await page.waitForTimeout(700);
    let cur = await page.evaluate(() => document.querySelector('[data-scene]:not([hidden])')?.getAttribute('data-scene'));
    if (cur !== 'ai-automation-integration') fail(w + ': deep link opened ' + cur);
    await page.keyboard.press('ArrowRight'); await page.waitForTimeout(1050);
    cur = await page.evaluate(() => document.querySelector('[data-scene]:not([hidden])')?.getAttribute('data-scene'));
    if (cur !== 'messaging-social-commerce') fail(w + ': ArrowRight -> ' + cur);
    await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(1050);
    cur = await page.evaluate(() => document.querySelector('[data-scene]:not([hidden])')?.getAttribute('data-scene'));
    if (cur !== 'ai-automation-integration') fail(w + ': ArrowLeft -> ' + cur);
    await page.keyboard.press('Escape'); await page.waitForTimeout(1050);
    const escOk = await page.evaluate(() => !document.getElementById('pf-collection').hidden);
    if (!escOk) fail(w + ': Escape did not return to collection');
    // Related + next buttons
    await page.evaluate(() => document.querySelector('.pf-select[data-open="web-ecommerce-development"]').scrollIntoView({ block: 'center' }));
    await page.click('.pf-select[data-open="web-ecommerce-development"]'); await page.waitForTimeout(1050);
    await page.evaluate(() => document.querySelector('[data-scene]:not([hidden]) .pf-related__item').scrollIntoView({ block: 'center' }));
    await page.click('[data-scene]:not([hidden]) .pf-related__item'); await page.waitForTimeout(1050);
    cur = await page.evaluate(() => document.querySelector('[data-scene]:not([hidden])')?.getAttribute('data-scene'));
    if (!cur || cur === 'web-ecommerce-development') fail(w + ': related nav -> ' + cur);
    await page.screenshot({ path: join(SHOTS, `related-${w}.png`) });
  }
  await c.close();
}

// Reduced motion: content visible, no wipe trap
{
  const c = await ctx({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await c.newPage();
  page.on('pageerror', e => R.errors.push('reduced: ' + e.message));
  await page.goto('http://apex.test/', { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await page.click('.pf-select[data-open="content-media-production"]');
  await page.waitForTimeout(400);
  const s = await page.evaluate(() => ({
    cur: document.querySelector('[data-scene]:not([hidden])')?.getAttribute('data-scene'),
    hiddenRv: [...document.querySelectorAll('[data-scene]:not([hidden]) .rv')].filter(el => getComputedStyle(el).opacity === '0').length
  }));
  R.measure.reduced = s;
  if (s.cur !== 'content-media-production') fail('reduced motion open -> ' + s.cur);
  if (s.hiddenRv) fail('reduced motion: ' + s.hiddenRv + ' elements left invisible');
  await page.screenshot({ path: join(SHOTS, 'reduced-390.png') });
  await c.close();
}

console.log(JSON.stringify(R, null, 1));
console.log(R.failures.length || R.errors.length ? 'FAIL' : 'PASS');
await browser.close();
process.exit(R.failures.length || R.errors.length ? 1 : 0);
