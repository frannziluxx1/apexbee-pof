import { readdirSync, existsSync } from 'node:fs';
import { SERVICES } from './data.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = (dir, exts) => existsSync(dir)
  ? readdirSync(dir).filter(f => exts.some(e => f.toLowerCase().endsWith(e))).sort() : [];
const GRAPHIC_ORDER = ['IMG_7141.JPG','944e5be0-b84b-485e-bd30-5c4d05806a94.jpg','38f54678-cbf1-43c7-9cd9-80e9904cf690.jpg','temp_image_62814375-4883-4CC3-8239-4CC1DD86EA18.webp','IMG_7138.JPG','5c365a97-2e8e-4072-bb0a-e16a47dbcacf.jpg','IMG_7145.JPG','c46ad547-0f94-4b5d-b098-c199ca70811a.jpg','temp_image_75ACCFEF-7430-40BE-9B41-745673C99B61.webp','3cfba5ad-5db8-4ba0-8a7f-5106d7b3caa9.jpg','IMG_7139.JPG','693725bb-bf6b-42d8-8261-96f63b47ca0a.jpg','temp_image_36C5F59F-225B-45A7-87BD-340B2C248D5A.webp','IMG_7135.JPG','574c56b8-6083-4bbf-ae45-881e35b69703.jpg','temp_image_C2418987-3B0F-49D4-9019-7AAFAE6E9690.webp','IMG_7146.jpg'];
const found = list('assets/media/graphic-design', ['.jpg', '.jpeg', '.png', '.webp']);
const GRAPHIC = [...GRAPHIC_ORDER.filter(f => found.includes(f)), ...found.filter(f => !GRAPHIC_ORDER.includes(f))];
// apex-bee-motion-ad.mp4 has no moov atom and cannot play; excluded until a valid copy is supplied.
const MOTION_ORDER = ['apex-bee-motion-1x1.mp4','a02402b5-105c-4039-8269-842ed64fcd3b.mp4','a546b6ae-86c6-425e-8b93-ca6ddabe96ee.mp4','mo9tion.mp4','9c4960e5-e9e6-40a3-8fbe-eea1c4f81d06.mp4','f34b92c4-8db3-4f92-8f24-6bfcd97af825.mp4','5a4758b1aaa14ad1a1b5a1e924b0c8b9.mov'];
const MOTION_FOUND = list('assets/media/motion-graphics', ['.mp4', '.webm', '.mov'])
  .filter(f => f !== 'apex-bee-motion-ad.mp4');
const MOTION = [...MOTION_ORDER.filter(f => MOTION_FOUND.includes(f)), ...MOTION_FOUND.filter(f => !MOTION_ORDER.includes(f))];
const WA = 'https://wa.me/2348106821963?text=' + encodeURIComponent('Hello Apex Bee, I have a project in mind and would like to start a conversation.');
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const poster = (f) => `assets/media/motion-graphics/posters/${f.replace(/\.[^.]+$/, '.jpg')}`;
const WEB_ORDER = ['8589ae33e29d40e283cd3cf49848fc03.mov','aff966b7-465d-425b-9e1c-e1af8056ff50.mp4','1aa9b4a0-7712-4c00-9dad-b0c00b23ac3b.mp4','filtered-F9A936BB-4B3B-4C42-8CE2-77896131E092.mp4','03f5331d-c36b-46cc-b7cf-8c744fad5087.mp4'];
const WEB_FOUND = list('assets/media/web-development', ['.mp4', '.webm', '.mov'])
  .filter(f => !f.includes('(1)')); // exact duplicate of filtered-...E092.mp4, shown once
const WEB = [...WEB_ORDER.filter(f => WEB_FOUND.includes(f)), ...WEB_FOUND.filter(f => !WEB_ORDER.includes(f))];
const webPoster = (f) => `assets/media/web-development/posters/${f.replace(/\.[^.]+$/, '.jpg')}`;

export function landingHtml() {
  const heroImg = GRAPHIC.find(f => f.startsWith('IMG_7141')) || GRAPHIC[0];
  const graphicItems = GRAPHIC.map((f, i) => `
    <figure class="work" data-reveal>
      <button class="work__open" type="button" data-lightbox="${i}" aria-label="View graphic design ${i + 1} larger">
        <img src="assets/media/graphic-design/${f}" alt="Apex Bee graphic design work ${i + 1}" loading="lazy" decoding="async">
        <span class="work__view">View design</span>
      </button>
      <figcaption>Graphic Design</figcaption>
    </figure>`).join('');
  const motionItems = MOTION.map((f, i) => `
    <figure class="film-card" data-reveal>
      <video src="assets/media/motion-graphics/${f}" poster="${poster(f)}" controls preload="metadata" playsinline aria-label="Apex Bee motion graphics work ${i + 1}"></video>
      <figcaption>Motion Graphics</figcaption>
    </figure>`).join('');
  const webItems = WEB.map((f, i) => `
    <figure class="film-card" data-reveal>
      <video src="assets/media/web-development/${f}" poster="${webPoster(f)}" controls preload="metadata" playsinline aria-label="Apex Bee web development work ${i + 1}"></video>
      <figcaption>Web Development</figcaption>
    </figure>`).join('') + `
    <figure class="work web-shot" data-reveal>
      <button class="work__open" type="button" data-web-lightbox aria-label="View web development screenshot larger">
        <img src="assets/media/web-development/IMG_7010.PNG" alt="Apex Bee web development work — mobile interface" loading="lazy" decoding="async">
        <span class="work__view">View design</span>
      </button>
      <figcaption>Web Development</figcaption>
    </figure>`;
  const capabilities = SERVICES.map((s, i) => `
    <li data-reveal><a href="https://www.apex-bee.com.ng/services/${s.slug}/" target="_blank" rel="noopener">
      <span class="cap__num">${String(i + 1).padStart(2, '0')}</span>
      <span class="cap__title">${esc(s.title)}</span><span class="cap__arrow">${arrow}</span></a></li>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>APEX BEE PROOF OF SERVICE — Creative Work. Real Capabilities.</title>
<meta name="description" content="Explore the creative services Apex Bee offers: graphic design, motion graphics and the work, ideas and visual experiences we bring to life.">
<link rel="icon" href="assets/brand/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/landing.css">
</head>
<body>
<header class="header">
  <a class="header__brand" href="#top" aria-label="Apex Bee Proof of Service — home">
    <img src="assets/brand/logo-symbol.svg" alt="Apex Bee logo">
    <span>APEX BEE<br>PROOF OF SERVICE</span>
  </a>
  <nav class="header__nav" aria-label="Page sections">
    <a href="#services">Services</a>
    <a href="#graphic-design">Graphic Design</a>
    <a href="#motion-graphics">Motion Graphics</a>
    <a href="#web-development">Web Development</a>
    <a href="#capabilities">Capabilities</a>
  </nav>
  <a class="btn btn--dark btn--sm" href="#contact">Contact</a>
</header>

<main id="top">
  <section class="hero">
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow" data-reveal>Apex Bee / Creative &amp; Technology</p>
        <h1 data-reveal>CREATIVE WORK.<br>REAL CAPABILITIES.</h1>
        <p class="hero__lead" data-reveal>Explore the creative services Apex Bee offers and discover the work, ideas and visual experiences we bring to life.</p>
        <div class="hero__actions" data-reveal>
          <a class="btn btn--dark" href="#services">Explore our work ${arrow}</a>
          <a class="btn btn--ghost" href="https://www.apex-bee.com.ng/" target="_blank" rel="noopener">Official website</a>
        </div>
      </div>
      <figure class="hero__media" data-reveal>
        <img src="assets/media/graphic-design/${heroImg}" alt="Apex Bee graphic design work" fetchpriority="high">
      </figure>
    </div>
  </section>

  <section class="services" id="services">
    <div class="wrap">
      <p class="eyebrow" data-reveal>What we do</p>
      <h2 class="section-title" data-reveal>Services, shown<br>through the work.</h2>
      <article class="service" data-reveal>
        <div class="service__copy">
          <p class="service__num">01</p>
          <h3>Graphic Design</h3>
          <p>Brand identities, campaign artwork and visual design crafted to make businesses impossible to ignore.</p>
          <a class="btn btn--dark" href="#graphic-design">VIEW OUR WORK ${arrow}</a>
        </div>
        <figure class="service__media"><img src="assets/media/graphic-design/${GRAPHIC[1] || heroImg}" alt="Apex Bee graphic design sample" loading="lazy"></figure>
      </article>
      <article class="service service--flip" data-reveal>
        <div class="service__copy">
          <p class="service__num">02</p>
          <h3>Motion Graphics</h3>
          <p>Animated brand films, social motion and moving visuals that give ideas energy, rhythm and presence.</p>
          <a class="btn btn--dark" href="#motion-graphics">VIEW OUR WORK ${arrow}</a>
        </div>
        <figure class="service__media"><img src="${poster(MOTION[0])}" alt="Apex Bee motion graphics sample" loading="lazy"></figure>
      </article>
      <article class="service" data-reveal>
        <div class="service__copy">
          <p class="service__num">03</p>
          <h3>Web Development</h3>
          <p>Websites and digital experiences designed and built to look premium, load fast and turn visitors into customers.</p>
          <a class="btn btn--dark" href="#web-development">VIEW OUR WORK ${arrow}</a>
        </div>
        <figure class="service__media"><img src="${webPoster(WEB[0])}" alt="Apex Bee web development sample" loading="lazy"></figure>
      </article>
    </div>
  </section>

  <section class="gallery-section" id="graphic-design">
    <div class="wrap">
      <p class="eyebrow" data-reveal>01 — Graphic Design</p>
      <h2 class="section-title" data-reveal>Selected<br>graphic design.</h2>
      <p class="section-lead" data-reveal>Actual Apex Bee design work. Select any piece to view it larger.</p>
      <div class="gallery">${graphicItems}</div>
    </div>
  </section>

  <section class="gallery-section gallery-section--dark" id="motion-graphics">
    <div class="wrap">
      <p class="eyebrow eyebrow--light" data-reveal>02 — Motion Graphics</p>
      <h2 class="section-title" data-reveal>Motion,<br>in motion.</h2>
      <p class="section-lead" data-reveal>Actual Apex Bee motion work. Press play to watch each piece.</p>
      <div class="films">${motionItems}</div>
    </div>
  </section>

  <section class="gallery-section" id="web-development">
    <div class="wrap">
      <p class="eyebrow" data-reveal>03 — Web Development</p>
      <h2 class="section-title" data-reveal>Websites,<br>built to perform.</h2>
      <p class="section-lead" data-reveal>Actual Apex Bee web work. Press play to walk through each build, or select the screenshot to inspect it larger.</p>
      <div class="films films--web">${webItems}</div>
    </div>
  </section>

  <section class="capabilities" id="capabilities">
    <div class="wrap">
      <p class="eyebrow" data-reveal>More from Apex Bee</p>
      <h2 class="section-title" data-reveal>Full capabilities.</h2>
      <p class="section-lead" data-reveal>Graphic design and motion graphics sit inside Apex Bee's wider creative and technology practice. Explore every service on the official website.</p>
      <ol class="cap-list">${capabilities}</ol>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="wrap">
      <p class="eyebrow eyebrow--light" data-reveal>Start here</p>
      <h2 data-reveal>HAVE A PROJECT<br>IN MIND?</h2>
      <p class="contact__lead" data-reveal>Let's turn your next idea into something meaningful.</p>
      <a class="btn btn--cream" href="${WA}" target="_blank" rel="noopener" data-reveal>START A CONVERSATION ${arrow}</a>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="wrap footer__grid">
    <a class="footer__brand" href="#top">
      <img src="assets/brand/logo-symbol-light.svg" alt="Apex Bee logo">
      <span>APEX BEE<br>PROOF OF SERVICE</span>
    </a>
    <nav class="footer__links" aria-label="Footer">
      <a href="#graphic-design">Graphic Design</a>
      <a href="#motion-graphics">Motion Graphics</a>
      <a href="#web-development">Web Development</a>
      <a href="${WA}" target="_blank" rel="noopener">WhatsApp +234 810 682 1963</a>
      <a class="footer__official" href="https://www.apex-bee.com.ng/" target="_blank" rel="noopener">Official website — www.apex-bee.com.ng ${arrow}</a>
    </nav>
  </div>
  <div class="wrap footer__base">
    <p>© ${new Date().getFullYear()} Apex Bee. All rights reserved.</p>
    <p>STRATEGY. TECHNOLOGY. CREATIVE.</p>
  </div>
</footer>

<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Graphic design viewer" hidden>
  <button class="lightbox__close" type="button" aria-label="Close viewer">×</button>
  <button class="lightbox__prev" type="button" aria-label="Previous design">←</button>
  <figure><img id="lightbox-img" alt="Apex Bee graphic design work, enlarged"></figure>
  <button class="lightbox__next" type="button" aria-label="Next design">→</button>
  <p class="lightbox__count" id="lightbox-count"></p>
</div>
<script>window.__GRAPHIC__=${JSON.stringify(GRAPHIC)};</script>
<script src="assets/landing.js" defer></script>
</body>
</html>`;
}
