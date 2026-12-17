// APEX BEE PROOF OF SERVICE QA (redesign): opening, practice chapters,
// typographic collection + stage, all 8 service films via FLIP transition,
// back/restore, FAQ single-open, keyboard, deep-link, reduced motion,
// overflow + console errors at 320/360/375/390/430/768/1024/1280/1440.
import { mkdirSync, readdirSync, existsSync, readFileSync } from 'node:fs';
import { extname, dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const WORKING = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = join(WORKING, 'qa-proof'); mkdirSync(SHOTS, { recursive: true });
let pw; const npx = join(process.env.HOME, '.npm/_npx');
for (const d of readdirSync(npx)) { try { pw = createRequire(join(npx, d, 'package.json'))('playwright-core'); break; } catch {} }
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const browser = await pw.chromium.launch({ executablePath: '/opt/hatch/bin/hatch-chromium-sandbox', args: ['--no-sandbox'] });
async function ctx(opts = {}) {
  const c = await browser.newContext(opts);
  await c.route('http://apex.test/**', r => {
    let p = new URL(r.request().url()).pathname; if (p.endsWith('/')) p += 'index.html';
    const f = join(WORKING, 'dist', p);
    if (existsSync(f)) r.fulfill({ status: 200, contentType: TYPES[extname(f)] || 'application/octet-stream', body: readFileSync(f) });
    else r.fulfill({ status: 404, body: 'not found' });
  });
  await c.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await c.route('https://www.apex-bee.com.ng/assets/img/**', r => {
    const f = join(WORKING, '..', 'apex-bee-rebuild', 'working', 'dist', 'assets', 'img', new URL(r.request().url()).pathname.split('/').pop());
    if (existsSync(f)) r.fulfill({ status: 200, contentType: 'image/jpeg', body: readFileSync(f) }); else r.abort();
  });
  return c;
}
const R = { failures: [], errors: [], measure: {} };
const fail = m => R.failures.push(m);
const SLUGS = ['brand-strategy-identity','business-growth-consulting','ui-ux-product-design','web-ecommerce-development','software-product-engineering','ai-automation-integration','messaging-social-commerce','content-media-production'];
const overflow = page => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/* overflow + opening at all nine widths */
for (const w of [320, 360, 375, 390, 430, 768, 1024, 1280, 1440]) {
  const c = await ctx({ viewport: { width: w, height: w < 768 ? 844 : 900 }, hasTouch: w < 768, isMobile: w < 768 });
  const page = await c.newPage();
  page.on('pageerror', e => R.errors.push(w + ': ' + e.message));
  await page.goto('http://apex.test/', { waitUntil: 'load' });
  await page.waitForTimeout(w === 1280 || w === 390 ? 2700 : 700);
  const ov = await overflow(page);
  if (ov > 0) fail(`${w}px opening overflow ${ov}px`);
  const rows = await page.locator('[data-row]').count();
  if (rows !== 8) fail(`${w}px rows=${rows}`);
  if (w === 1280 || w === 390) await page.screenshot({ path: join(SHOTS, `opening-${w}.png`) });
  await c.close();
}

/* full flow at 390 + 1280 */
for (const w of [390, 1280]) {
  const c = await ctx({ viewport: { width: w, height: w < 768 ? 844 : 900 }, hasTouch: w < 768, isMobile: w < 768 });
  const page = await c.newPage();
  page.on('pageerror', e => R.errors.push(w + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts|Failed to load/.test(m.text())) R.errors.push(w + ' console: ' + m.text()); });
  await page.goto('http://apex.test/', { waitUntil: 'load' });
  await page.waitForTimeout(600);
  // practice chapter -> collection
  await page.locator('.chapter--technology').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  if (w === 1280) await page.screenshot({ path: join(SHOTS, 'practice-technology-1280.png') });
  await page.locator('.chapter--technology').click();
  await page.waitForTimeout(1300);
  const collTop = await page.evaluate(() => document.getElementById('collection-technology').getBoundingClientRect().top);
  if (Math.abs(collTop) > 240) fail(`${w}px practice click did not reach collection (top=${collTop})`);
  if (w === 1280) await page.screenshot({ path: join(SHOTS, 'collection-technology-1280.png') });
  // stage crossfade on hover (desktop)
  if (w === 1280) {
    await page.locator('[data-row="ai-automation-integration"]').hover();
    await page.waitForTimeout(700);
    const on = await page.locator('[data-stage-img="ai-automation-integration"].is-on').count();
    if (on !== 1) fail('stage did not crossfade to AI image on hover');
    await page.screenshot({ path: join(SHOTS, 'collection-hover-1280.png') });
  }
  // every film via its row, then back with position restored
  for (const slug of SLUGS) {
    const row = page.locator(`[data-row="${slug}"]`);
    await row.scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    const beforeY = await page.evaluate(() => window.scrollY);
    await row.click();
    await page.waitForTimeout(2100);
    const state = await page.evaluate(s => {
      const scene = document.querySelector(`[data-scene="${s}"]`);
      return {
        visible: !!scene && !scene.hidden,
        collectionHidden: document.getElementById('collection-view').hidden,
        hash: location.hash, scrollY: window.scrollY,
        chapters: scene ? scene.querySelectorAll('.chap').length : 0,
        process: scene ? scene.querySelectorAll('.process__steps li').length : 0,
        faqs: scene ? scene.querySelectorAll('.faq').length : 0,
        wa: scene ? scene.querySelectorAll('a[href*="wa.me/2348106821963"]').length : 0,
        titleVisible: scene ? getComputedStyle(scene.querySelector('.film__title .w > span')).transform : ''
      };
    }, slug);
    if (!state.visible || !state.collectionHidden) fail(`${w}px ${slug} film not shown`);
    if (state.hash !== '#' + slug) fail(`${w}px ${slug} hash=${state.hash}`);
    if (state.scrollY !== 0) fail(`${w}px ${slug} scrollY=${state.scrollY}`);
    if (state.chapters < 8) fail(`${w}px ${slug} chapters=${state.chapters}`);
    if (state.process !== 4) fail(`${w}px ${slug} process=${state.process}`);
    if (state.faqs < 2) fail(`${w}px ${slug} faqs=${state.faqs}`);
    if (state.wa < 2) fail(`${w}px ${slug} wa links=${state.wa}`);
    const ov = await overflow(page);
    if (ov > 0) fail(`${w}px ${slug} overflow ${ov}px`);
    if (w === 1280 && ['brand-strategy-identity','ui-ux-product-design','ai-automation-integration','content-media-production'].includes(slug))
      await page.screenshot({ path: join(SHOTS, `film-${slug}-1280.png`) });
    if (w === 390 && slug === 'content-media-production')
      await page.screenshot({ path: join(SHOTS, 'film-content-390.png') });
    // scroll through chapters so reveals fire, check none stuck invisible
    await page.evaluate(async () => {
      const h = document.documentElement.scrollHeight;
      for (let y = 0; y < h; y += innerHeight * 0.7) { scrollTo({top:y,behavior:'instant'}); await new Promise(r => setTimeout(r, 130)); }
      scrollTo({top:h,behavior:'instant'}); await new Promise(r => setTimeout(r, 500));
    });
    const stuck = await page.evaluate(s => {
      const scene = document.querySelector(`[data-scene="${s}"]`);
      return [...scene.querySelectorAll('[data-rv="rise"],[data-rv="slide"]')].filter(el => getComputedStyle(el).opacity === '0').length;
    }, slug);
    if (stuck > 0) fail(`${w}px ${slug} ${stuck} reveals stuck invisible`);
    // back, position restored
    await page.evaluate(() => scrollTo({top:0,behavior:'instant'}));
    await page.locator(`[data-scene="${slug}"] [data-back]`).first().click();
    await page.waitForTimeout(1900);
    const back = await page.evaluate(() => ({ y: window.scrollY, coll: !document.getElementById('collection-view').hidden }));
    if (!back.coll) fail(`${w}px ${slug} back did not restore collection`);
    if (Math.abs(back.y - beforeY) > 320) fail(`${w}px ${slug} back position y=${back.y} before=${beforeY}`);
  }
  // FAQ single-open + keyboard + deep link
  await page.goto('http://apex.test/#ai-automation-integration', { waitUntil: 'load' });
  await page.waitForTimeout(900);
  const deep = await page.evaluate(() => !document.querySelector('[data-scene="ai-automation-integration"]').hidden);
  if (!deep) fail(`${w}px deep link did not open AI film`);
  const faqs = page.locator('[data-scene="ai-automation-integration"] .faq summary');
  await faqs.nth(0).scrollIntoViewIfNeeded(); await faqs.nth(0).click(); await page.waitForTimeout(650);
  await faqs.nth(1).click(); await page.waitForTimeout(650);
  const openCount = await page.locator('[data-scene="ai-automation-integration"] .faq[open]').count();
  if (openCount !== 1) fail(`${w}px FAQ open count=${openCount} (expected 1)`);
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(2100);
  if (await page.evaluate(() => location.hash) !== '#messaging-social-commerce') fail(`${w}px ArrowRight failed`);
  await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(2100);
  if (await page.evaluate(() => location.hash) !== '#ai-automation-integration') fail(`${w}px ArrowLeft failed`);
  await page.keyboard.press('Escape'); await page.waitForTimeout(1900);
  if (await page.evaluate(() => document.getElementById('collection-view').hidden)) fail(`${w}px Escape did not return`);
  await c.close();
}

/* reduced motion */
{
  const c = await ctx({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await c.newPage();
  page.on('pageerror', e => R.errors.push('reduced: ' + e.message));
  await page.goto('http://apex.test/#content-media-production', { waitUntil: 'load' });
  await page.waitForTimeout(700);
  const st = await page.evaluate(() => {
    const scene = document.querySelector('[data-scene="content-media-production"]');
    return { visible: !scene.hidden, stuck: [...scene.querySelectorAll('[data-rv]')].filter(el => getComputedStyle(el).opacity === '0').length };
  });
  if (!st.visible || st.stuck > 0) fail(`reduced motion: visible=${st.visible} stuck=${st.stuck}`);
  await page.screenshot({ path: join(SHOTS, 'reduced-390.png') });
  await c.close();
}

await browser.close();
console.log(JSON.stringify(R, null, 1));
console.log(R.failures.length || R.errors.length ? 'QA FAIL' : 'QA PASS');
process.exit(R.failures.length || R.errors.length ? 1 : 0);
