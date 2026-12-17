// APEX BEE PROOF OF SERVICE — standalone interactive motion-graphics experience.
// Service photography is served from the official Apex Bee website
// (self-hosted, licensed — see README); official service/solution pages link there too.
// Every word of service content comes from data.mjs / solutions.mjs, the same
// source that generates the live service pages. Nothing is invented here:
// this file only arranges that content as scenes.
import { PRACTICES, SERVICES, SERVICE_OUTCOMES, PRACTICE_DETAIL } from './data.mjs';
import { SOLUTIONS } from './solutions.mjs';
import { icon, PRACTICE_ICONS, SERVICE_ICONS } from './icons.mjs';

// Three self-hosted, licensed images per service (see IMAGES.md): hero,
// deliverables and process/CTA compositions.
const PROOF_IMG = {
  'brand-strategy-identity': ['branding.jpg', 'strategy.jpg', 'about-2.jpg'],
  'business-growth-consulting': ['consulting.jpg', 'strategy.jpg', 'process.jpg'],
  'ui-ux-product-design': ['uiux.jpg', 'about-3.jpg', 'hero-4.jpg'],
  'web-ecommerce-development': ['webdev.jpg', 'hero-2.jpg', 'whatsapp-commerce.jpg'],
  'software-product-engineering': ['software.jpg', 'hero-3.jpg', 'process.jpg'],
  'ai-automation-integration': ['ai.jpg', 'software.jpg', 'contact.jpg'],
  'messaging-social-commerce': ['whatsapp-commerce.jpg', 'contact.jpg', 'webdev.jpg'],
  'content-media-production': ['media-production.jpg', 'about-1.jpg', 'article-3.jpg']
};
const PRACTICE_IMG = { strategy: 'branding.jpg', technology: 'software.jpg', media: 'media-production.jpg' };

export function proofPageHtml({ esc, wa, SITE }) {
  const num = s => String(SERVICES.indexOf(s) + 1).padStart(2, '0');
  const practice = key => PRACTICES.find(p => p.key === key);
  const img = (file, alt, cls = '', eager = false) =>
    `<img src="https://www.apex-bee.com.ng/assets/img/${file}" alt="${esc(alt)}" width="1200" height="800"${cls ? ` class="${cls}"` : ''} loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  const arrow = '<svg class="pf-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const arrowUR = '<svg class="pf-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg>';

  const selector = s => {
    const p = practice(s.practice);
    return `<a class="pf-select rv" href="#${s.slug}" data-open="${s.slug}" aria-label="Open the ${esc(s.title)} presentation">
<span class="pf-select__media">${img(PROOF_IMG[s.slug][0], s.title)}<span class="pf-select__shade" aria-hidden="true"></span>
<span class="pf-select__num" aria-hidden="true">${num(s)}</span>
<span class="pf-select__open" aria-hidden="true">Enter scene ${arrowUR}</span></span>
<span class="pf-select__body"><span class="pf-select__meta">${icon(SERVICE_ICONS[s.slug])}${p.num} · ${p.title} — Service ${num(s)} of 08</span>
<span class="pf-select__title">${esc(s.title)}</span>
<span class="pf-select__outcome">${esc(SERVICE_OUTCOMES[s.slug].outcome)}</span>
<span class="pf-select__short">${esc(s.short)}</span></span></a>`;
  };

  const practiceBlock = p => {
    const d = PRACTICE_DETAIL[p.key];
    const svcs = SERVICES.filter(s => s.practice === p.key);
    return `<section class="pf-practice pf-practice--${p.key}" id="practice-${p.key}" data-practice-section="${p.key}" aria-labelledby="practice-${p.key}-title">
<div class="pf-wrap">
<div class="pf-practice__head rv"><p class="pf-practice__bignum" aria-hidden="true">${p.num}</p>
<div><p class="pf-eyebrow">${icon(PRACTICE_ICONS[p.key])} Practice ${p.num} — ${p.title}</p>
<h2 id="practice-${p.key}-title">${esc(d.outcome)}</h2><p class="pf-lead">${esc(d.statement)}</p></div></div>
<div class="pf-select-grid pf-select-grid--${p.key}">${svcs.map(selector).join('')}</div>
</div></section>`;
  };

  const scene = s => {
    const p = practice(s.practice);
    const o = SERVICE_OUTCOMES[s.slug];
    const [heroImg, midImg, endImg] = PROOF_IMG[s.slug];
    const idx = SERVICES.indexOf(s);
    const prev = SERVICES[(idx + SERVICES.length - 1) % SERVICES.length];
    const next = SERVICES[(idx + 1) % SERVICES.length];
    const related = SERVICES.filter(x => x.practice === s.practice && x.slug !== s.slug);
    const sols = SOLUTIONS.filter(x => x.service === s.slug);
    const words = s.title.split(' ');
    return `<article class="pf-scene pf-scene--v${idx + 1} pf-scene--${p.key}" id="scene-${s.slug}" data-scene="${s.slug}" aria-labelledby="scene-${s.slug}-title" hidden>
<div class="pf-scene__hero">
<div class="pf-scene__media" data-parallax-wrap>${img(heroImg, s.title, 'pf-scene__img', false)}<span class="pf-scene__scrim" aria-hidden="true"></span>
<span class="pf-scene__ghost" aria-hidden="true">${num(s)}</span></div>
<div class="pf-wrap pf-scene__hero-inner">
<a class="pf-back" href="#all-services" data-back>${arrow.replace('M4 12h15M13 6l6 6-6 6', 'M20 12H5M11 6l-6 6 6 6')} All services</a>
<p class="pf-eyebrow pf-eyebrow--gold rv">${icon(SERVICE_ICONS[s.slug])} ${p.num} · ${p.title} — Service ${num(s)} of 08</p>
<h2 class="pf-scene__title" id="scene-${s.slug}-title" tabindex="-1">${words.map((w, i) => `<span class="pf-word" style="--i:${i}"><span>${esc(w)}</span></span>`).join(' ')}</h2>
<p class="pf-scene__outcome rv">${esc(o.outcome)}</p>
<p class="pf-scene__intro rv">${esc(s.intro)}</p>
<div class="pf-actions rv"><a class="pf-btn pf-btn--gold" href="${wa('Hello Apex Bee, I would like to start a project: ' + s.title + '.')}" target="_blank" rel="noopener">Start a Project ${arrow}</a>
<a class="pf-btn pf-btn--ghost-light" href="https://www.apex-bee.com.ng/services/${s.slug}/">Official service page</a></div>
<dl class="pf-meta rv">
<div><dt>Practice</dt><dd>${p.title}</dd></div>
<div><dt>Timeline</dt><dd>${esc(s.timeline)}</dd></div>
<div><dt>Quote</dt><dd>Confirmed in writing after scoping</dd></div>
<div><dt>Engagement</dt><dd>Scope agreed in writing</dd></div></dl>
</div></div>

<section class="pf-block pf-block--cream"><div class="pf-wrap">
<p class="pf-eyebrow rv">01 · What we do</p><h3 class="pf-h rv">The work, <em>defined.</em></h3>
<div class="pf-chips">${s.capabilities.map((c, i) => `<span class="pf-chip rv" style="--i:${i}">${esc(c)}</span>`).join('')}</div>
<div class="pf-split">
<div class="rv"><p class="pf-eyebrow">02 · Who needs it</p><h3 class="pf-h pf-h--sm">Built for <em>these situations.</em></h3>
<ul class="pf-list">${s.who.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>
<div class="rv"><p class="pf-eyebrow">03 · The problem</p><h3 class="pf-h pf-h--sm">What this <em>solves.</em></h3>
<ul class="pf-list pf-list--problem">${s.problems.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>
</div></div></section>

<section class="pf-block pf-block--dark"><div class="pf-wrap pf-split pf-split--media">
<div class="pf-media-stack rv" data-parallax-wrap>${img(midImg, s.title + ' at Apex Bee', 'pf-media-stack__main')}
<span class="pf-media-stack__tag" aria-hidden="true">${num(s)} / 08</span></div>
<div><p class="pf-eyebrow pf-eyebrow--gold rv">04 · Why it matters</p>
<h3 class="pf-h rv">The business <em>case.</em></h3>
<p class="pf-big rv">${esc(o.why)}</p>
<p class="pf-expect rv"><strong>What to expect.</strong> ${esc(o.expect)}</p></div>
</div></section>

<section class="pf-block pf-block--cream"><div class="pf-wrap">
<p class="pf-eyebrow rv">05 · What you receive</p><h3 class="pf-h rv">Deliverables, <em>in writing.</em></h3>
<ol class="pf-deliverables">${s.deliverables.map((d, i) => `<li class="rv" style="--i:${i}"><span class="pf-deliverables__num">${String(i + 1).padStart(2, '0')}</span><span>${esc(d)}</span></li>`).join('')}</ol>
</div></section>

<section class="pf-block pf-block--dark"><div class="pf-wrap">
<p class="pf-eyebrow pf-eyebrow--gold rv">06 · How we approach it</p><h3 class="pf-h rv">A process you <em>can follow.</em></h3>
<ol class="pf-process">${s.process.map(([t, d], i) => `<li class="rv" style="--i:${i}"><span class="pf-process__num">0${i + 1}</span><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join('')}</ol>
<div class="pf-split pf-split--media pf-split--flip">
<div><p class="pf-eyebrow pf-eyebrow--gold rv">07 · How to get started</p>
<p class="pf-big rv">Tell us the goal, timeline and budget range. We reply with honest next steps — including if a smaller scope serves you better.</p>
<p class="rv"><strong>Timeline:</strong> ${esc(s.timeline)}<br><strong>Quote:</strong> confirmed in writing after scoping. Message us on WhatsApp to start.</p>
<div class="pf-actions rv"><a class="pf-btn pf-btn--gold" href="${wa('Hello Apex Bee, I would like to discuss ' + s.title + '.')}" target="_blank" rel="noopener">Enquire on WhatsApp ${arrow}</a>
<a class="pf-btn pf-btn--ghost-light" href="${wa('Hello Apex Bee, I would like to book a consultation about ' + s.title + '.')}" target="_blank" rel="noopener">Book a consultation</a></div></div>
<div class="pf-media-stack rv" data-parallax-wrap>${img(endImg, s.title + ' — Apex Bee', 'pf-media-stack__main')}</div>
</div></div></section>

${sols.length ? `<section class="pf-block pf-block--cream"><div class="pf-wrap">
<p class="pf-eyebrow rv">Solutions</p><h3 class="pf-h rv">Focused ways to <em>apply this.</em></h3>
<div class="pf-sol-grid">${sols.map(x => `<a class="pf-sol rv" href="https://www.apex-bee.com.ng/solutions/${x.slug}/"><strong>${esc(x.title)}</strong><span>${esc(x.short)}</span><span class="pf-sol__go">Explore ${arrow}</span></a>`).join('')}</div>
</div></section>` : ''}

<section class="pf-block pf-block--cream pf-block--tight-top"><div class="pf-wrap">
<p class="pf-eyebrow rv">FAQ</p><h3 class="pf-h rv">Common <em>questions.</em></h3>
<div class="pf-faqs">${s.faqs.map(([q, a]) => `<details class="pf-faq rv"><summary><span>${esc(q)}</span><span class="pf-faq__chev" aria-hidden="true"><svg class="pf-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></summary><div><p>${esc(a)}</p></div></details>`).join('')}</div>
</div></section>

<nav class="pf-scene-nav" aria-label="More services"><div class="pf-wrap">
${related.length ? `<p class="pf-eyebrow pf-eyebrow--gold">Often combined with</p>
<div class="pf-related">${related.map(r => `<a class="pf-related__item" href="#${r.slug}" data-open="${r.slug}"><span class="pf-related__num">${num(r)}</span><span><strong>${esc(r.title)}</strong><small>${esc(SERVICE_OUTCOMES[r.slug].outcome)}</small></span>${arrowUR}</a>`).join('')}</div>` : ''}
<div class="pf-prevnext">
<a class="pf-prevnext__btn" href="#${prev.slug}" data-open="${prev.slug}"><small>Previous service</small><strong>${num(prev)} · ${esc(prev.title)}</strong></a>
<a class="pf-prevnext__btn pf-prevnext__btn--back" href="#all-services" data-back><small>Return to</small><strong>All eight services</strong></a>
<a class="pf-prevnext__btn pf-prevnext__btn--next" href="#${next.slug}" data-open="${next.slug}"><small>Next service</small><strong>${num(next)} · ${esc(next.title)}</strong></a>
</div></div></nav>
</article>`;
  };

  return `<noscript><style>.pf-scene[hidden]{display:block!important}.pf-wipe,.pf-progress{display:none}</style></noscript>
<a class="pf-skip" href="#all-services">Skip to all services</a>
<div class="pf-progress" aria-hidden="true"><span data-progress></span></div>
<header class="pf-header">
<a class="pf-brand" href="/" data-home aria-label="APEX BEE PROOF OF SERVICE — back to the opening">
<img class="pf-brand__logo" src="/assets/brand/logo-symbol-light.svg" alt="Apex Bee" width="52" height="46">
<span class="pf-brand__title">APEX BEE <span>PROOF OF SERVICE</span></span></a>
<nav class="pf-header__nav" aria-label="Practices">
${PRACTICES.map(p => `<a href="#practice-${p.key}" data-practice-link="${p.key}"><span>${p.num}</span> ${p.title}</a>`).join('')}
</nav>
<div class="pf-header__actions">
<a class="pf-header__all" href="#all-services" data-back>All services</a>
<a class="pf-btn pf-btn--gold pf-btn--sm" href="${wa('Hello Apex Bee, I would like to book a consultation.')}" target="_blank" rel="noopener">Enquire</a>
</div></header>

<div class="pf-wipe" aria-hidden="true"><span class="pf-wipe__gold"></span><span class="pf-wipe__black"><img src="/assets/brand/logo-symbol-light.svg" alt="" width="72" height="64"></span></div>

<main id="main">
<div id="pf-collection">
<section class="pf-hero">
<div class="pf-hero__strips" aria-hidden="true">
${PRACTICES.map((p, i) => `<figure class="pf-hero__strip pf-hero__strip--${i + 1}" data-parallax="${(i + 1) * 14}">${img(PRACTICE_IMG[p.key], '', '', i === 0)}<figcaption>${p.num} · ${p.title}</figcaption></figure>`).join('')}
</div>
<div class="pf-wrap pf-hero__inner">
<p class="pf-eyebrow pf-eyebrow--gold rv">Apex Bee · Interactive motion experience</p>
<h1 class="pf-hero__title"><span class="pf-line"><span>PROOF</span></span><span class="pf-line pf-line--outline"><span>OF SERVICE</span></span></h1>
<p class="pf-hero__lead rv">Eight services. Three practices. One accountable team. Explore what Apex Bee actually does — scene by scene, service by service.</p>
<p class="pf-hero__rotator rv" aria-hidden="true"><span class="pf-hero__rotator-label">Now showing</span> <strong data-rotator>${esc(SERVICES[0].title)}</strong></p>
<div class="pf-actions rv"><a class="pf-btn pf-btn--gold" href="#all-services" data-scroll-to="all-services">Explore all eight services ${arrow}</a>
<a class="pf-btn pf-btn--ghost-light" href="${wa('Hello Apex Bee, I would like to book a consultation.')}" target="_blank" rel="noopener">Book a consultation</a></div>
<ol class="pf-hero__index rv">${SERVICES.map(s => `<li><a href="#${s.slug}" data-open="${s.slug}"><span>${num(s)}</span>${esc(s.title)}</a></li>`).join('')}</ol>
</div>
<div class="pf-marquee" aria-hidden="true"><div class="pf-marquee__track">${[0, 1].map(dup => `<div class="pf-marquee__group"${dup ? ' aria-hidden="true"' : ''}>${SERVICES.map(s => `<span>${esc(s.title)}</span>`).join('')}</div>`).join('')}</div></div>
</section>

<div id="all-services">
${PRACTICES.map(practiceBlock).join('')}
</div>

<section class="pf-finale"><div class="pf-wrap">
<p class="pf-eyebrow pf-eyebrow--gold rv">Start here</p>
<h2 class="pf-finale__title rv">Tell us the goal.<br><em>We reply with honest next steps.</em></h2>
<p class="pf-lead pf-lead--light rv">Scope and timeline are agreed in writing, with a written quote before work begins — including if a smaller scope serves you better.</p>
<div class="pf-actions rv"><a class="pf-btn pf-btn--gold" href="${wa('Hello Apex Bee, I would like to book a consultation.')}" target="_blank" rel="noopener">Book a Consultation ${arrow}</a>
<a class="pf-btn pf-btn--ghost-light" href="https://www.apex-bee.com.ng/services/">All services, the classic way</a></div>
</div></section>
</div>

<div id="pf-scenes">${SERVICES.map(scene).join('')}</div>
</main>

<footer class="pf-footer"><div class="pf-wrap pf-footer__inner">
<a class="pf-brand pf-brand--footer" href="https://www.apex-bee.com.ng/" aria-label="Apex Bee home"><img class="pf-brand__logo" src="/assets/brand/logo-symbol-light.svg" alt="Apex Bee" width="44" height="39">
<span class="pf-brand__title">APEX BEE <span>PROOF OF SERVICE</span></span></a>
<nav aria-label="Footer"><a href="https://www.apex-bee.com.ng/">Home</a><a href="https://www.apex-bee.com.ng/services/">Services</a><a href="https://www.apex-bee.com.ng/about/">About</a><a href="https://www.apex-bee.com.ng/contact/">Contact</a>
<a href="${wa('Hello Apex Bee, I would like to book a consultation.')}" target="_blank" rel="noopener">WhatsApp ${esc(SITE.whatsapp[0].label)}</a></nav>
<p>© 2026 Apex Bee. All rights reserved.</p>
</div></footer>
<p class="pf-sr" role="status" aria-live="polite" data-announcer></p>`;
}
