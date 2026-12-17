// Static checks for the built APEX BEE PROOF OF SERVICE page.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const errors = [];
const htmlPath = join('dist', 'index.html');
if (!existsSync(htmlPath)) { console.error('FAIL — dist/index.html missing; run npm run build first.'); process.exit(1); }
const html = readFileSync(htmlPath, 'utf8');
const scenes = (html.match(/data-scene="/g) || []).length;
if (scenes !== 8) errors.push(`${scenes} service scenes (expected 8)`);
if ((html.match(/<h1[\s>]/g) || []).length !== 1) errors.push('expected exactly one H1');
if (!html.includes('APEX BEE') || !html.includes('PROOF OF SERVICE')) errors.push('exact experience title missing');
for (const slug of ['brand-strategy-identity','business-growth-consulting','ui-ux-product-design','web-ecommerce-development','software-product-engineering','ai-automation-integration','messaging-social-commerce','content-media-production']) {
  if (!html.includes(`data-scene="${slug}"`)) errors.push(`missing scene ${slug}`);
  if (!html.includes(`https://www.apex-bee.com.ng/services/${slug}/`)) errors.push(`missing official service link ${slug}`);
}
for (const asset of ['assets/proof.css', 'assets/proof.js', 'assets/brand/logo-symbol-light.svg', 'assets/brand/favicon.svg']) {
  if (!existsSync(join('dist', asset))) errors.push(`dist missing ${asset}`);
}
for (const m of html.matchAll(/<img[^>]+>/g)) if (!/alt=/.test(m[0])) errors.push(`img without alt: ${m[0].slice(0, 80)}`);
if (/testimonial|aggregateRating/i.test(html)) errors.push('contains unsupported testimonial/rating content');
console.log(`Checked dist/index.html: ${scenes} scenes, ${(html.length / 1024).toFixed(0)}KB.`);
if (errors.length) { console.error(`FAIL — ${errors.length} problem(s):`); errors.forEach(e => console.error(' -', e)); process.exit(1); }
console.log('PASS — all eight services, official links, assets and alt text present.');
