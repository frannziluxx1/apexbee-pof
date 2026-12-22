// APEX BEE PROOF OF SERVICE — standalone interactive motion-graphics film.
// Markup for: opening sequence, three practice chapters, a typographic
// service collection with a sticky image stage, and eight individually
// art-directed service films (chapters A–K). Every word of service content
// comes from data.mjs / solutions.mjs, mirroring the official Apex Bee
// service pages — the single source of truth. Nothing is invented.
// Photography is served from the official Apex Bee website (self-hosted,
// licensed); official service/solution pages link there too.
import { PRACTICES, SERVICES, SERVICE_OUTCOMES, PRACTICE_DETAIL } from './data.mjs';
import { SOLUTIONS } from './solutions.mjs';

import { readdirSync, existsSync } from 'node:fs';
const mediaList = (dir, exts) => existsSync(dir) ? readdirSync(dir).filter(f => exts.some(e => f.toLowerCase().endsWith(e))).sort() : [];
const GRAPHIC_GALLERY = mediaList('assets/media/graphic-design', ['.jpg', '.jpeg', '.png', '.webp']);
const MOTION_GALLERY = mediaList('assets/media/motion-graphics', ['.mp4', '.webm', '.mov']);
const galleryChapter = (s) => {
  if (s.slug !== 'content-media-production' || (!GRAPHIC_GALLERY.length && !MOTION_GALLERY.length)) return '';
  const imgs = GRAPHIC_GALLERY.map((f, i) => `<figure class="gallery__item" data-rv="rise" style="--i:${i % 6}"><a href="assets/media/graphic-design/${f}" target="_blank" rel="noopener"><img src="assets/media/graphic-design/${f}" alt="Apex Bee graphic design work ${i + 1}" loading="lazy" decoding="async"></a></figure>`).join('');
  const vids = MOTION_GALLERY.map((f, i) => `<figure class="gallery__item gallery__item--video" data-rv="rise" style="--i:${i % 6}"><video src="assets/media/motion-graphics/${f}" controls preload="metadata" playsinline></video></figure>`).join('');
  return `<section class="chap chap--gallery"><div class="wrap">
<p class="eyebrow"><span>Chapter K — Selected work</span></p>
<h3 class="chap__h" data-rv="lines">Graphic design gallery.</h3>
<div class="gallery">${imgs}${vids}</div>
</div></section>`;
};
const IMG = {
  'brand-strategy-identity': ['branding.jpg', 'about-2.jpg', 'article-1.jpg'],
  'business-growth-consulting': ['consulting.jpg', 'strategy.jpg', 'pricing.jpg'],
  'ui-ux-product-design': ['uiux.jpg', 'about-3.jpg', 'hero-4.jpg'],
  'web-ecommerce-development': ['webdev.jpg', 'hero-2.jpg', 'insights.jpg'],
  'software-product-engineering': ['software.jpg', 'process.jpg', 'why-us.jpg'],
  'ai-automation-integration': ['ai.jpg', 'hero-3.jpg', 'article-2.jpg'],
  'messaging-social-commerce': ['whatsapp-commerce.jpg', 'contact.jpg', 'article-3.jpg'],
  'content-media-production': ['media-production.jpg', 'about-1.jpg', 'about-wide.jpg']
};
const PRACTICE_IMG = { strategy: 'branding.jpg', technology: 'software.jpg', media: 'media-production.jpg' };
const PRACTICE_COPY = {
  strategy: { line: 'Build a brand with direction.', support: 'From strategic thinking to distinctive identity, we help businesses establish a clear position and a stronger foundation for growth.' },
  technology: { line: 'Make technology work harder.', support: 'We design and build digital products, software and intelligent systems that connect business needs with practical technology.' },
  media: { line: 'Create work worth noticing.', support: 'We bring ideas to life through visual storytelling, content and media production.' }
};
const IMG_BASE = 'https://www.apex-bee.com.ng/assets/img/';

// Per-service graphic motif: designed shapes, never fake UI or claims.
const MOTIF = {
  'brand-strategy-identity': '<span class="motif motif--identity" aria-hidden="true"><i>Aa</i><i></i><i></i><i></i><i></i><i></i></span>',
  'business-growth-consulting': '<span class="motif motif--grid" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>',
  'ui-ux-product-design': '<span class="motif motif--frames" aria-hidden="true"><i></i><i></i><i></i></span>',
  'web-ecommerce-development': '<span class="motif motif--browser" aria-hidden="true"><i></i><i></i><i></i></span>',
  'software-product-engineering': '<span class="motif motif--layers" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',
  'ai-automation-integration': '<span class="motif motif--path" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>',
  'messaging-social-commerce': '<span class="motif motif--chat" aria-hidden="true"><i></i><i></i><i></i></span>',
  'content-media-production': '<span class="motif motif--film" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>'
};

export function proofPageHtml({ esc, wa, SITE }) {
  const num = s => String(SERVICES.indexOf(s) + 1).padStart(2, '0');
  const practice = key => PRACTICES.find(p => p.key === key);
  const img = (file, alt, cls = '', eager = false) =>
    `<img src="${IMG_BASE}${file}" alt="${esc(alt)}" width="1200" height="800"${cls ? ` class="${cls}"` : ''} loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  const arrow = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const arrowBack = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>';
  const arrowUR = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg>';
  // Masked kinetic words: each word rises through its own clip.
  const words = text => text.split(' ').map((w, i) =>
    `<span class="w" style="--i:${i}"><span>${esc(w)}</span></span>`).join(' ');
  const eyebrow = (text, gold = false) => `<p class="eyebrow${gold ? ' eyebrow--gold' : ''}" data-rv="slide">${esc(text)}</p>`;

  /* ---------- Phase 03: typographic collection rows ---------- */
  const row = s => {
    const p = practice(s.practice);
    return `<a class="row" data-rv="row" href="#${s.slug}" data-open="${s.slug}" data-row="${s.slug}"
aria-label="Enter the ${esc(s.title)} film">
<span class="row__img" data-rv="mask">${img(IMG[s.slug][0], s.title)}</span>
<span class="row__num" aria-hidden="true">${num(s)}</span>
<span class="row__main"><span class="row__meta">${p.num} · ${p.title}</span>
<span class="row__title" data-rv="lines">${words(s.title)}</span>
<span class="row__outcome">${esc(SERVICE_OUTCOMES[s.slug].outcome)}</span></span>
<span class="row__go" aria-hidden="true"><span>Enter film</span>${arrowUR}</span></a>`;
  };
  const collectionGroup = p => {
    const svcs = SERVICES.filter(s => s.practice === p.key);
    const d = PRACTICE_DETAIL[p.key];
    return `<section class="collection collection--${p.key}" id="collection-${p.key}" data-practice-section="${p.key}" aria-labelledby="collection-${p.key}-title">
<div class="wrap">
<div class="collection__head"><p class="collection__ghost" aria-hidden="true" data-drift="18">${p.num}</p>
${eyebrow(`Practice ${p.num} — ${p.title}`, p.key === 'technology')}
<h2 class="collection__title" id="collection-${p.key}-title" data-rv="lines">${words(d.outcome)}</h2>
<p class="collection__lead" data-rv="rise">${esc(d.statement)}</p></div>
<div class="collection__body">
<div class="rows">${svcs.map(row).join('')}</div>
<aside class="stage" aria-hidden="true"><div class="stage__frame">
${svcs.map((s, i) => `<figure class="stage__img${i === 0 ? ' is-on' : ''}" data-stage-img="${s.slug}">${img(IMG[s.slug][0], '')}<figcaption><span>${num(s)}</span>${esc(s.title)}</figcaption></figure>`).join('')}
</div><p class="stage__hint">Hover a title — select to enter its film</p></aside>
</div></div></section>`;
  };

  /* ---------- Phase 02: practice chapters ---------- */
  const practiceChapter = p => {
    const d = PRACTICE_DETAIL[p.key];
    const svcs = SERVICES.filter(s => s.practice === p.key);
    return `<a class="chapter chapter--${p.key}" href="#collection-${p.key}" data-practice-link="${p.key}"
aria-label="Explore ${esc(p.title)} services">
<span class="chapter__media" data-rv="mask">${img(PRACTICE_IMG[p.key], p.title)}</span>
<span class="chapter__num" aria-hidden="true">${p.num}</span>
<span class="chapter__body"><span class="chapter__kicker">Practice ${p.num}</span>
<span class="chapter__title" data-rv="lines">${words(p.title)}</span>
<span class="chapter__outcome">${esc(PRACTICE_COPY[p.key].line)}</span>
<span class="chapter__support">${esc(PRACTICE_COPY[p.key].support)}</span>
<span class="chapter__services">${svcs.map(s => `<span>${num(s)} ${esc(s.title)}</span>`).join('')}</span>
<span class="chapter__go">Explore the practice ${arrow}</span></span></a>`;
  };

  /* ---------- Phase 04: individual service films ---------- */
  const scene = s => {
    const p = practice(s.practice);
    const o = SERVICE_OUTCOMES[s.slug];
    const [heroImg, midImg, endImg] = IMG[s.slug];
    const idx = SERVICES.indexOf(s);
    const prev = SERVICES[(idx + SERVICES.length - 1) % SERVICES.length];
    const next = SERVICES[(idx + 1) % SERVICES.length];
    const related = SERVICES.filter(x => x.practice === s.practice && x.slug !== s.slug);
    const sols = SOLUTIONS.filter(x => x.service === s.slug);
    return `<article class="film film--v${idx + 1} film--${p.key}" id="scene-${s.slug}" data-scene="${s.slug}" aria-labelledby="scene-${s.slug}-title" hidden>

<!-- Chapter A: introduction -->
<header class="film__open">
<div class="film__open-media" data-rv="mask-hero">${img(heroImg, s.title, 'film__open-img')}<span class="film__scrim" aria-hidden="true"></span></div>
<p class="film__ghost" aria-hidden="true" data-drift="24">${num(s)}</p>
<div class="wrap film__open-inner">
<a class="back" href="#collection-${p.key}" data-back>${arrowBack} All services</a>
${eyebrow(`${p.num} · ${p.title} — Service ${num(s)} of 08`, true)}
<h2 class="film__title" id="scene-${s.slug}-title" tabindex="-1">${words(s.title)}</h2>
<p class="film__outcome" data-rv="rise">${esc(o.outcome)}</p>
<div class="film__open-foot" data-rv="rise">
<a class="btn btn--gold" href="${wa('Hello Apex Bee, I would like to start a project: ' + s.title + '.')}" target="_blank" rel="noopener">Start a Project ${arrow}</a>
<a class="btn btn--ghost-light" href="https://www.apex-bee.com.ng/services/${s.slug}/">Official service page</a>
<span class="film__scrollcue" aria-hidden="true">Scroll — the film continues ↓</span></div>
</div></header>

<!-- Chapter B: what the service is -->
<section class="chap chap--cream chap--what"><div class="wrap chap__split">
<div>${eyebrow('Chapter B — What this service is')}
<p class="chap__big" data-rv="lines">${words(s.intro)}</p>
<dl class="film__meta" data-rv="rise">
<div><dt>Practice</dt><dd>${p.title}</dd></div>
<div><dt>Timeline</dt><dd>${esc(s.timeline)}</dd></div>
<div><dt>Quote</dt><dd>Confirmed in writing after scoping</dd></div>
<div><dt>Engagement</dt><dd>Scope agreed in writing</dd></div></dl></div>
<figure class="chap__figure" data-rv="mask">${img(midImg, s.title + ' at Apex Bee')}<figcaption>${num(s)} / 08 — ${esc(s.title)}</figcaption>${img(endImg, s.title + ' — Apex Bee', 'chap__figure-second')}</figure>
</div></section>

<!-- Chapter C: what it covers -->
<section class="chap chap--dark chap--covers"><div class="wrap">
${eyebrow('Chapter C — What it covers', true)}
<h3 class="chap__h" data-rv="lines">${words('The work, defined.')}</h3>
<ol class="covers">${s.capabilities.map((c, i) => `<li data-rv="slide" style="--i:${i}"><span class="covers__num">${String(i + 1).padStart(2, '0')}</span><span class="covers__label">${esc(c)}</span><span class="covers__line" aria-hidden="true"></span></li>`).join('')}</ol>
</div></section>

<!-- Chapter D: problems to solution -->
<section class="chap chap--cream chap--problems"><div class="wrap">
${eyebrow('Chapter D — The problems we solve')}
<h3 class="chap__h" data-rv="lines">${words('What this solves.')}</h3>
<ul class="problems">${s.problems.map((w, i) => `<li data-rv="slide" style="--i:${i}"><span class="problems__x" aria-hidden="true">×</span>${esc(w)}</li>`).join('')}</ul>
<p class="problems__turn" data-rv="rise"><span aria-hidden="true">→</span> ${esc(o.outcome)}</p>
</div></section>

<!-- Chapter E: who needs it -->
<section class="chap chap--dark chap--who"><div class="wrap">
${eyebrow('Chapter E — Who needs this service', true)}
<h3 class="chap__h" data-rv="lines">${words('Built for these situations.')}</h3>
<ol class="who">${s.who.map((w, i) => `<li data-rv="rise" style="--i:${i}"><span class="who__num" aria-hidden="true">0${i + 1}</span><p>${esc(w)}</p></li>`).join('')}</ol>
</div></section>

<!-- Chapter F: business value -->
<section class="chap chap--cream chap--value"><div class="wrap">
${eyebrow('Chapter F — Business value')}
<p class="value__statement" data-rv="lines">${words(o.why)}</p>
<p class="value__expect" data-rv="rise"><strong>What to expect.</strong> ${esc(o.expect)}</p>
</div></section>

<!-- Chapter G: deliverables -->
<section class="chap chap--dark chap--deliver"><div class="wrap">
${eyebrow('Chapter G — What you get', true)}
<h3 class="chap__h" data-rv="lines">${words('Deliverables, in writing.')}</h3>
<ol class="deliver">${s.deliverables.map((d, i) => `<li data-rv="slide" style="--i:${i}"><span class="deliver__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${esc(d)}</span></li>`).join('')}</ol>
</div></section>

<!-- Chapter H: process -->
<section class="chap chap--cream chap--process"><div class="wrap">
${eyebrow('Chapter H — How we work')}
<h3 class="chap__h" data-rv="lines">${words('A process you can follow.')}</h3>
<div class="process" data-process><span class="process__track" aria-hidden="true"><span class="process__fill" data-process-fill></span></span>
<ol class="process__steps">${s.process.map(([t, d], i) => `<li data-rv="rise" style="--i:${i}"><span class="process__num" aria-hidden="true">0${i + 1}</span><strong>${esc(t)}</strong><p>${esc(d)}</p></li>`).join('')}</ol></div>
</div></section>

${sols.length ? `<!-- Chapter I: solutions -->
<section class="chap chap--cream chap--solutions"><div class="wrap">
${eyebrow('Chapter I — Solutions & specialisations')}
<h3 class="chap__h" data-rv="lines">${words('Focused ways to apply this.')}</h3>
<div class="solutions">${sols.map((x, i) => `<a class="solution" href="https://www.apex-bee.com.ng/solutions/${x.slug}/" data-rv="slide" style="--i:${i}"><span class="solution__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="solution__body"><strong>${esc(x.title)}</strong><span>${esc(x.short)}</span></span>${arrowUR}</a>`).join('')}</div>
</div></section>` : ''}

<!-- Chapter J: FAQ -->
<section class="chap chap--cream chap--faq"><div class="wrap">
${eyebrow('Chapter J — Frequently asked questions')}
<h3 class="chap__h" data-rv="lines">${words('Common questions.')}</h3>
<div class="faqs">${s.faqs.map(([q, a]) => `<details class="faq" data-rv="rise"><summary><span>${esc(q)}</span><span class="faq__chev" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></summary><div class="faq__body"><p>${esc(a)}</p></div></details>`).join('')}</div>
</div></section>

<!-- Chapter K: CTA -->
${galleryChapter(s)}
<section class="chap chap--cta"><div class="cta__media" data-rv="mask">${img(endImg, s.title + ' — Apex Bee')}<span class="film__scrim" aria-hidden="true"></span></div>
<div class="wrap cta__inner">
${eyebrow('Chapter K — Start here', true)}
<h3 class="cta__title" data-rv="lines">${words('Tell us the goal.')}</h3>
<p class="cta__lead" data-rv="rise">Tell us the goal, timeline and budget range. We reply with honest next steps — including if a smaller scope serves you better. <strong>Timeline:</strong> ${esc(s.timeline)} <strong>Quote:</strong> confirmed in writing after scoping.</p>
<div class="cta__actions" data-rv="rise">
<a class="btn btn--gold" href="${wa('Hello Apex Bee, I would like to discuss ' + s.title + '.')}" target="_blank" rel="noopener">Enquire on WhatsApp ${arrow}</a>
<a class="btn btn--ghost-light" href="${wa('Hello Apex Bee, I would like to book a consultation about ' + s.title + '.')}" target="_blank" rel="noopener">Book a consultation</a></div>
<span class="cta__rule" aria-hidden="true" data-rv="draw"></span>
</div></section>

<nav class="film__nav" aria-label="More services"><div class="wrap">
${related.length ? `<p class="eyebrow eyebrow--gold">Often combined with</p>
<div class="related">${related.map(r => `<a class="related__item" href="#${r.slug}" data-open="${r.slug}"><span class="related__num">${num(r)}</span><span><strong>${esc(r.title)}</strong><small>${esc(SERVICE_OUTCOMES[r.slug].outcome)}</small></span>${arrowUR}</a>`).join('')}</div>` : ''}
<div class="prevnext">
<a class="prevnext__btn" href="#${prev.slug}" data-open="${prev.slug}"><small>← Previous film</small><strong>${num(prev)} · ${esc(prev.title)}</strong></a>
<a class="prevnext__btn prevnext__btn--back" href="#collection-${p.key}" data-back><small>Return to</small><strong>All eight services</strong></a>
<a class="prevnext__btn prevnext__btn--next" href="#${next.slug}" data-open="${next.slug}"><small>Next film →</small><strong>${num(next)} · ${esc(next.title)}</strong></a>
</div></div></nav>
</article>`;
  };

  return `<noscript><style>.film[hidden]{display:block!important}.transition,.progress{display:none}[data-rv]{opacity:1!important;transform:none!important;clip-path:none!important}.w>span{transform:none!important}</style></noscript>
<a class="skip" href="#practices">Skip to the three practices</a>
<div class="progress" aria-hidden="true"><span data-progress></span></div>

<nav class="nav" aria-label="Proof of Service">
<a class="nav__brand" href="/" data-home aria-label="APEX BEE PROOF OF SERVICE — back to the opening">
<img class="nav__logo" src="/assets/brand/logo-symbol-light.svg" alt="Apex Bee" width="46" height="41">
<span class="nav__title">APEX BEE <span>PROOF OF SERVICE</span></span></a>
<span class="nav__current" data-current aria-live="polite">Opening</span>
<span class="nav__actions">
<a class="nav__back" href="#practices" data-back hidden>← All services</a>
<a class="btn btn--gold btn--sm" href="${wa('Hello Apex Bee, I would like to book a consultation.')}" target="_blank" rel="noopener">Enquire</a></span>
</nav>

<div class="transition" data-transition aria-hidden="true">
<img class="transition__img" alt="">
<span class="transition__scrim"></span>
<span class="transition__title"></span>
<span class="transition__rule"></span>
</div>

<main id="main">
<div id="collection-view">

<!-- Phase 01: opening -->
<section class="opening" id="opening">
<span class="opening__line" aria-hidden="true"></span>
<figure class="opening__photo" data-rv="mask">${img('hero-main.jpg', 'Apex Bee creative and technology team at work', '', true)}</figure>
<div class="wrap opening__inner">
<span class="opening__rule" aria-hidden="true"></span>
<p class="opening__eyebrow">APEX BEE / CREATIVE &amp; TECHNOLOGY</p>
<h1 class="opening__title"><span class="opening__line-mask"><span>Ideas into</span></span><span class="opening__line-mask"><span>identity.</span></span><span class="opening__line-mask"><span>Strategy into</span></span><span class="opening__line-mask"><span>impact.</span></span></h1>
<p class="opening__lead">We bring strategy, technology and creative production together to help businesses build stronger brands, better digital experiences and meaningful connections.</p>
<p class="opening__instruction">EXPLORE OUR CAPABILITIES</p>
</div>
<div class="opening__bottom">
<ol class="opening__practices">${PRACTICES.map(p => `<li><a href="#collection-${p.key}" data-practice-link="${p.key}"><span>${p.num} —</span>${esc(p.title.toUpperCase())}</a></li>`).join('')}</ol>
<div class="opening__actions">
<a class="btn btn--gold" href="#practices" data-scroll-to="practices">Enter the film ${arrow}</a>
<button class="btn btn--ghost-light" type="button" data-skip>Skip intro</button>
</div>
</div>
<div class="marquee" aria-hidden="true"><div class="marquee__track">${[0, 1].map(dup => `<div class="marquee__group"${dup ? ' aria-hidden="true"' : ''}>${SERVICES.map(s => `<span>${esc(s.title)}</span>`).join('')}</div>`).join('')}</div></div>
</section>

<!-- Phase 02: practices -->
<section class="practices" id="practices" aria-labelledby="practices-title">
<div class="wrap practices__head">
${eyebrow('Phase 02 — The three practices', true)}
<h2 class="practices__title" id="practices-title" data-rv="lines">${words('Three chapters. One brand film.')}</h2>
<span class="practices__thread" aria-hidden="true" data-rv="draw"></span>
</div>
${PRACTICES.map(practiceChapter).join('')}
</section>

<!-- Phase 03: collection -->
<div id="all-services">${PRACTICES.map(collectionGroup).join('')}</div>

<section class="finale"><div class="wrap">
${eyebrow('STRATEGY. TECHNOLOGY. CREATIVE.', true)}
<h2 class="finale__title" data-rv="lines">${words("LET'S BUILD WHAT'S NEXT.")}</h2>
<p class="finale__lead" data-rv="rise">Have something in mind? Let's talk about what your business needs and how Apex Bee can help move it forward.</p>
<div class="finale__actions" data-rv="rise">
<a class="btn btn--gold" href="${wa('Hello Apex Bee, I would like to start a conversation about my business.')}" target="_blank" rel="noopener">START A CONVERSATION ${arrow}</a></div>
<p class="finale__small">STRATEGY. TECHNOLOGY. CREATIVE.</p>
</div></section>
</div>

<div id="scenes">${SERVICES.map(scene).join('')}</div>
</main>

<footer class="footer"><div class="wrap footer__inner">
<a class="nav__brand" href="https://www.apex-bee.com.ng/" aria-label="Apex Bee home">
<img class="nav__logo" src="/assets/brand/logo-symbol-light.svg" alt="Apex Bee" width="40" height="36">
<span class="nav__title">APEX BEE <span>PROOF OF SERVICE</span></span></a>
<nav aria-label="Footer"><a href="https://www.apex-bee.com.ng/">Home</a><a href="https://www.apex-bee.com.ng/services/">Services</a><a href="https://www.apex-bee.com.ng/about/">About</a><a href="https://www.apex-bee.com.ng/contact/">Contact</a>
<a href="${wa('Hello Apex Bee, I would like to book a consultation.')}" target="_blank" rel="noopener">WhatsApp ${esc(SITE.whatsapp[0].label)}</a></nav>
<p>© 2026 Apex Bee. All rights reserved.</p>
</div></footer>
<p class="sr" role="status" aria-live="polite" data-announcer></p>`;
}
