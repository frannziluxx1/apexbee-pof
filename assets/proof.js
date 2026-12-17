/* APEX BEE PROOF OF SERVICE — scene engine.
   Collection <-> service scenes with a wipe transition, hash deep-links,
   keyboard navigation, scroll reveals, parallax and a progress rail. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var collection = document.getElementById('pf-collection');
  var scenes = Array.prototype.slice.call(document.querySelectorAll('[data-scene]'));
  var wipe = document.querySelector('.pf-wipe');
  var announcer = document.querySelector('[data-announcer]');
  var progress = document.querySelector('[data-progress]');
  var slugs = scenes.map(function (s) { return s.getAttribute('data-scene'); });
  var current = null;
  var transitioning = false;
  var lastTrigger = null;

  function sceneEl(slug) { return scenes[slugs.indexOf(slug)] || null; }
  function announce(text) { if (announcer) announcer.textContent = text; }

  /* ---- scroll reveals (re-armed whenever a scene opens) ---- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;
  function armReveals(root) {
    var els = (root || document).querySelectorAll('.rv:not(.is-in)');
    if (!io || reduced) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- view switching ---- */
  function showCollection(practiceKey) {
    scenes.forEach(function (s) { s.hidden = true; s.classList.remove('is-active'); });
    collection.hidden = false;
    current = null;
    document.title = 'APEX BEE PROOF OF SERVICE | Apex Bee';
    var target = practiceKey ? document.getElementById('practice-' + practiceKey)
      : document.getElementById('all-services');
    if (target) target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    else window.scrollTo({top:0,behavior:'instant'});
    armReveals(collection);
    announce('Showing all eight Apex Bee services.');
  }
  function showScene(slug, focus) {
    var el = sceneEl(slug);
    if (!el) return false;
    collection.hidden = true;
    scenes.forEach(function (s) { s.hidden = s !== el; s.classList.toggle('is-active', s === el); });
    current = slug;
    var title = el.querySelector('.pf-scene__title');
    document.title = (title ? title.textContent.trim().replace(/\s+/g, ' ') : slug) + ' — APEX BEE PROOF OF SERVICE';
    window.scrollTo({top:0,behavior:'instant'});
    // Re-run entrance animations for this scene.
    el.querySelectorAll('.rv').forEach(function (n) { n.classList.remove('is-in'); });
    armReveals(el);
    if (focus !== false && title) title.focus({ preventScroll: true });
    announce('Now showing ' + (title ? title.textContent.trim().replace(/\s+/g, ' ') : slug) + '.');
    return true;
  }
  function transition(fn) {
    if (reduced || !wipe || transitioning) { fn(); return; }
    transitioning = true;
    wipe.classList.remove('is-out');
    wipe.classList.add('is-in');
    setTimeout(function () {
      fn();
      wipe.classList.remove('is-in');
      wipe.classList.add('is-out');
      setTimeout(function () { wipe.classList.remove('is-out'); transitioning = false; }, 480);
    }, 430);
  }
  function open(slug, push) {
    if (slugs.indexOf(slug) === -1) return;
    if (push !== false && location.hash !== '#' + slug) history.pushState(null, '', '#' + slug);
    transition(function () { showScene(slug); });
  }
  function back(practiceKey, push) {
    if (push !== false) history.pushState(null, '', practiceKey ? '#practice-' + practiceKey : '#all-services');
    if (current) transition(function () { showCollection(practiceKey); });
    else showCollection(practiceKey);
    if (lastTrigger && !practiceKey) { try { lastTrigger.focus({ preventScroll: true }); } catch (e) {} }
  }

  document.addEventListener('click', function (ev) {
    var openLink = ev.target.closest('[data-open]');
    if (openLink) { ev.preventDefault(); lastTrigger = openLink; open(openLink.getAttribute('data-open')); return; }
    var practiceLink = ev.target.closest('[data-practice-link]');
    if (practiceLink) { ev.preventDefault(); back(practiceLink.getAttribute('data-practice-link')); return; }
    var backLink = ev.target.closest('[data-back]');
    if (backLink) { ev.preventDefault(); back(null); return; }
    var home = ev.target.closest('[data-home]');
    if (home) {
      ev.preventDefault();
      history.pushState(null, '', location.pathname);
      if (current) transition(function () { showCollection(null); window.scrollTo({top:0,behavior:'instant'}); });
      else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    var scrollTo = ev.target.closest('[data-scroll-to]');
    if (scrollTo) {
      ev.preventDefault();
      var t = document.getElementById(scrollTo.getAttribute('data-scroll-to'));
      if (t) t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  function routeFromHash() {
    var hash = location.hash.replace('#', '');
    if (slugs.indexOf(hash) !== -1) { if (current !== hash) transition(function () { showScene(hash); }); }
    else if (hash.indexOf('practice-') === 0) { if (current) transition(function () { showCollection(hash.slice(9)); }); else showCollection(hash.slice(9)); }
    else if (hash === 'all-services') { if (current) transition(function () { showCollection(null); }); }
    else if (current) transition(function () { showCollection(null); window.scrollTo({top:0,behavior:'instant'}); });
  }
  window.addEventListener('popstate', routeFromHash);
  window.addEventListener('hashchange', routeFromHash);

  document.addEventListener('keydown', function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (ev.key === 'Escape' && current) { back(null); return; }
    if (!current) return;
    var idx = slugs.indexOf(current);
    if (ev.key === 'ArrowRight') open(slugs[(idx + 1) % slugs.length]);
    if (ev.key === 'ArrowLeft') open(slugs[(idx + slugs.length - 1) % slugs.length]);
  });

  /* ---- hero rotator ---- */
  var rotator = document.querySelector('[data-rotator]');
  if (rotator && !reduced) {
    var names = Array.prototype.map.call(document.querySelectorAll('.pf-hero__index a'), function (a) {
      return a.textContent.replace(/^\d+\s*/, '').trim();
    });
    var ri = 0;
    setInterval(function () {
      if (current || document.hidden || !names.length) return;
      ri = (ri + 1) % names.length;
      rotator.textContent = names[ri];
      rotator.classList.remove('is-swap');
      void rotator.offsetWidth;
      rotator.classList.add('is-swap');
    }, 2600);
  }

  /* ---- progress rail + parallax + practice spy ---- */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var sceneImgs = Array.prototype.slice.call(document.querySelectorAll('.pf-scene__img'));
  var practiceLinks = Array.prototype.slice.call(document.querySelectorAll('[data-practice-link]'));
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      if (reduced) return;
      parallaxEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        var amt = parseFloat(el.getAttribute('data-parallax')) || 12;
        el.style.transform = 'translateY(' + ((r.top / window.innerHeight - 0.5) * amt * -1).toFixed(1) + 'px)';
      });
      sceneImgs.forEach(function (img) {
        var scene = img.closest('[data-scene]');
        if (!scene || scene.hidden) return;
        var y = Math.min(window.scrollY, window.innerHeight);
        img.style.transform = 'translateY(' + (y * 0.14).toFixed(1) + 'px) scale(1.04)';
      });
      if (!current) {
        var activeKey = null;
        document.querySelectorAll('[data-practice-section]').forEach(function (sec) {
          if (sec.getBoundingClientRect().top <= window.innerHeight * 0.45) activeKey = sec.getAttribute('data-practice-section');
        });
        practiceLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-practice-link') === activeKey); });
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ---- initial route ---- */
  armReveals(collection);
  var initial = location.hash.replace('#', '');
  if (slugs.indexOf(initial) !== -1) showScene(initial, false);
  onScroll();
})();
