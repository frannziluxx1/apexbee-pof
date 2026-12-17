// APEX BEE PROOF OF SERVICE (Apex-Bee-POF) — standalone static build.
// Generates dist/index.html from src/proof.mjs. All service content comes
// from src/data.mjs and src/solutions.mjs, mirroring the official Apex Bee
// service pages at https://www.apex-bee.com.ng/services/ — the single
// source of truth. Nothing here invents services, clients or claims.
import { writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, SERVICES } from './src/data.mjs';
import { proofPageHtml } from './src/proof.mjs';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wa = text => `https://wa.me/${SITE.whatsapp[0].number}?text=${encodeURIComponent(text)}`;

const title = 'APEX BEE PROOF OF SERVICE | Apex Bee';
const desc = 'An interactive motion-graphics experience of Apex Bee services: eight services across Strategy & Brand, Technology & AI, and Content & Media, explored scene by scene.';
const jsonld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebPage', name: 'APEX BEE PROOF OF SERVICE', isPartOf: { '@type': 'WebSite', name: 'Apex Bee', url: SITE.url } },
  { '@type': 'ItemList', name: 'Apex Bee services', numberOfItems: SERVICES.length,
    itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${SITE.url}/services/${s.slug}/` })) } ] };

const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="${SITE.url}/assets/img/branding.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/assets/brand/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/proof.css">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<script>document.documentElement.classList.add('js')</script>
</head><body class="proof-body">
${proofPageHtml({ esc, wa, SITE })}
<script src="/assets/proof.js" defer></script>
</body></html>`;

rmSync('dist', { recursive: true, force: true });
mkdirSync(join('dist', 'assets', 'brand'), { recursive: true });
writeFileSync(join('dist', 'index.html'), html);
cpSync('assets/proof.css', join('dist', 'assets', 'proof.css'));
cpSync('assets/proof.js', join('dist', 'assets', 'proof.js'));
cpSync('assets/brand/logo-symbol-light.svg', join('dist', 'assets', 'brand', 'logo-symbol-light.svg'));
cpSync('assets/brand/logo-symbol.svg', join('dist', 'assets', 'brand', 'logo-symbol.svg'));
cpSync('assets/brand/favicon.svg', join('dist', 'assets', 'brand', 'favicon.svg'));
console.log(`Built APEX BEE PROOF OF SERVICE (${SERVICES.length} service scenes) into dist/`);
