/* APEX BEE PROOF OF SERVICE — film engine.
   FLIP image/title transitions into each service film, reverse move back
   to the collection (position restored), hash deep-links, keyboard
   navigation, scroll-chapter reveals, layered drift, sticky stage
   crossfades, process line fill and a progress rail. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var collectionView = document.getElementById('collection-view');
  var scenes = Array.prototype.slice.call(document.querySelectorAll('[data-scene]'));
  var slugs = scenes.map(function (s) { return s.getAttribute('data-scene'); });
  var current = null;
  var savedScroll = 0;
  var savedPractice = null;
  var transitioning = false;
  var announcer = document.querySelector('[data-announcer]');
  var currentLabel = document.querySelector('[data-current]');
  var navBack = document.querySelector('.nav__back');
  var overlay = document.querySelector('[data-transition]');
  var overlayImg = overlay.querySelector('.transition__img');
  var overlayTitle = overlay.querySelector('.transition__title');

  function sceneEl(slug) { return document.querySelector('[data-scene="' + slug + '"]'); }
  function titleOf(slug) {
    var el = document.getElementById('scene-' + slug + '-title');
    return el ? el.textContent.replace(/\s+/g, ' ').trim() : slug;
  }
  function announce(msg) { if (announcer) announcer.textContent = msg; }

  /* ---------- reveals ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
  function armReveals(root) {
    root.querySelectorAll('[data-rv]:not(.in)').forEach(function (el) { io.observe(el); });
  }
  armReveals(document);

  /* ---------- view switching ---------- */
  function showScene(slug, focus) {
    scenes.forEach(function (s) {
      var on = s.getAttribute('data-scene') === slug;
      s.hidden = !on;
      s.classList.toggle('is-live', on);
    });
    collectionView.hidden = true;
    current = slug;
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (navBack) navBack.hidden = false;
    if (currentLabel) currentLabel.textContent = titleOf(slug);
    announce(titleOf(slug) + ' film opened.');
    armReveals(sceneEl(slug));
    if (focus) {
      var h = document.getElementById('scene-' + slug + '-title');
      if (h) h.focus({ preventScroll: true });
    }
    onScroll();
  }
  function showCollection(restore) {
    scenes.forEach(function (s) { s.hidden = true; s.classList.remove('is-live'); });
    collectionView.hidden = false;
    current = null;
    if (navBack) navBack.hidden = true;
    if (currentLabel) currentLabel.textContent = 'All eight services';
    announce('Back to all eight services.');
    armReveals(collectionView);
    if (restore && savedScroll) window.scrollTo({ top: savedScroll, behavior: 'instant' });
    else if (savedPractice) {
      var target = document.getElementById('collection-' + savedPractice);
      if (target) target.scrollIntoView({ behavior: 'instant' });
    }
    onScroll();
  }

  /* ---------- FLIP transition into a film ---------- */
  function sourceImage(slug, trigger) {
    if (trigger) {
      var rowImg = trigger.querySelector('.row__img img');
      if (rowImg && rowImg.getBoundingClientRect().height > 0) return rowImg;
    }
    var stage = document.querySelector('[data-stage-img="' + slug + '"] img');
    if (stage && stage.getBoundingClientRect().height > 0 && window.innerWidth > 820) return stage;
    return null;
  }
  function openFilm(slug, trigger, push) {
    if (transitioning || current === slug) return;
    if (!current) {
      savedScroll = window.scrollY;
      var row = document.querySelector('[data-row="' + slug + '"]');
      var section = row && row.closest('[data-practice-section]');
      savedPractice = section ? section.getAttribute('data-practice-section') : savedPractice;
    }
    if (push !== false) history.pushState({ slug: slug }, '', '#' + slug);
    if (reduced) { showScene(slug, true); return; }
    transitioning = true;
    var src = sourceImage(slug, trigger);
    var hero = sceneEl(slug).querySelector('.film__open-img');
    overlayImg.src = hero ? hero.src : (src ? src.src : '');
    overlayTitle.textContent = titleOf(slug);
    overlay.classList.remove('is-leaving');
    var rect = src ? src.getBoundingClientRect()
      : { top: window.innerHeight * 0.32, left: window.innerWidth * 0.18, width: window.innerWidth * 0.64, height: window.innerHeight * 0.36 };
    overlayImg.style.top = rect.top + 'px';
    overlayImg.style.left = rect.left + 'px';
    overlayImg.style.width = rect.width + 'px';
    overlayImg.style.height = rect.height + 'px';
    overlay.classList.add('is-on');
    var anim = overlayImg.animate([
      { top: rect.top + 'px', left: rect.left + 'px', width: rect.width + 'px', height: rect.height + 'px', borderRadius: '18px' },
      { top: '0px', left: '0px', width: window.innerWidth + 'px', height: window.innerHeight + 'px', borderRadius: '0px' }
    ], { duration: 780, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    setTimeout(function () { showScene(slug, false); }, 560);
    anim.onfinish = function () {
      setTimeout(function () {
        overlay.classList.add('is-leaving');
        setTimeout(function () {
          overlay.classList.remove('is-on', 'is-leaving');
          transitioning = false;
          var h = document.getElementById('scene-' + slug + '-title');
          if (h) h.focus({ preventScroll: true });
        }, 780);
      }, 260);
    };
  }

  /* ---------- reverse transition back ---------- */
  function closeFilm(push) {
    if (transitioning || !current) return;
    if (push !== false) history.pushState({}, '', savedPractice ? '#collection-' + savedPractice : '#practices');
    if (reduced) { showCollection(true); return; }
    transitioning = true;
    var hero = sceneEl(current).querySelector('.film__open-img');
    overlayImg.src = hero ? hero.src : '';
    overlayTitle.textContent = 'All eight services';
    overlayImg.style.top = '0px'; overlayImg.style.left = '0px';
    overlayImg.style.width = window.innerWidth + 'px';
    overlayImg.style.height = window.innerHeight + 'px';
    overlay.classList.remove('is-leaving');
    overlay.classList.add('is-on');
    setTimeout(function () { showCollection(true); }, 420);
    setTimeout(function () {
      overlay.classList.add('is-leaving');
      setTimeout(function () {
        overlay.classList.remove('is-on', 'is-leaving');
        transitioning = false;
      }, 780);
    }, 620);
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (ev) {
    var open = ev.target.closest('[data-open]');
    if (open) { ev.preventDefault(); openFilm(open.getAttribute('data-open'), open); return; }
    var back = ev.target.closest('[data-back]');
    if (back && current) { ev.preventDefault(); closeFilm(); return; }
    var practice = ev.target.closest('[data-practice-link]');
    if (practice && !current) {
      ev.preventDefault();
      if (transitioning) return;
      savedPractice = practice.getAttribute('data-practice-link');
      history.pushState({}, '', '#collection-' + savedPractice);
      var target = document.getElementById('collection-' + savedPractice);
      if (!target) return;
      var chapter = practice.closest('.chapter');
      if (reduced || !chapter) { target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); return; }
      transitioning = true;
      var section = document.getElementById('practices');
      section.querySelectorAll('.chapter').forEach(function (ch) {
        ch.classList.toggle('is-selected', ch === chapter);
      });
      section.classList.add('is-leaving');
      setTimeout(function () {
        target.scrollIntoView({ behavior: 'instant' });
        armReveals(target);
        onScroll();
        setTimeout(function () {
          section.classList.remove('is-leaving');
          section.querySelectorAll('.chapter').forEach(function (ch) { ch.classList.remove('is-selected'); });
          transitioning = false;
        }, 120);
      }, 680);
      return;
    }
    var home = ev.target.closest('[data-home]');
    if (home) {
      ev.preventDefault();
      if (current) { savedScroll = 0; savedPractice = null; closeFilm(false); history.pushState({}, '', location.pathname); }
      else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    if (ev.target.closest('[data-skip]')) {
      var p = document.getElementById('practices');
      if (p) p.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  /* ---------- sticky stage crossfade ---------- */
  document.querySelectorAll('[data-row]').forEach(function (row) {
    function activate() {
      var slug = row.getAttribute('data-row');
      var section = row.closest('[data-practice-section]');
      if (!section) return;
      section.querySelectorAll('[data-row]').forEach(function (r) { r.classList.toggle('is-active', r === row); });
      section.querySelectorAll('[data-stage-img]').forEach(function (f) {
        f.classList.toggle('is-on', f.getAttribute('data-stage-img') === slug);
      });
    }
    row.addEventListener('mouseenter', activate);
    row.addEventListener('focus', activate);
  });

  /* ---------- FAQ: one open, smooth height ---------- */
  document.querySelectorAll('.faq').forEach(function (faq) {
    var summary = faq.querySelector('summary');
    if (summary) summary.addEventListener('click', function (ev) {
      if (!faq.open || reduced) return;
      ev.preventDefault();
      var body = faq.querySelector('.faq__body');
      var anim = body.animate(
        [{ height: body.scrollHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
        { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }
      );
      anim.onfinish = function () { faq.open = false; };
    });
    faq.addEventListener('toggle', function () {
      if (!faq.open) return;
      var scene = faq.closest('[data-scene]');
      if (scene) scene.querySelectorAll('.faq[open]').forEach(function (other) {
        if (other !== faq) other.open = false;
      });
      var body = faq.querySelector('.faq__body');
      if (body && !reduced) {
        body.animate(
          [{ height: '0px', opacity: 0 }, { height: body.scrollHeight + 'px', opacity: 1 }],
          { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }
        );
      }
    });
  });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (ev) {
    if (!current || transitioning) return;
    var idx = slugs.indexOf(current);
    if (ev.key === 'Escape') closeFilm();
    else if (ev.key === 'ArrowRight') openFilm(slugs[(idx + 1) % slugs.length], null);
    else if (ev.key === 'ArrowLeft') openFilm(slugs[(idx + slugs.length - 1) % slugs.length], null);
  });

  /* ---------- history / deep links ---------- */
  window.addEventListener('popstate', function () {
    var hash = location.hash.replace('#', '');
    if (slugs.indexOf(hash) !== -1 && hash !== current) openFilm(hash, null, false);
    else if (current) closeFilm(false);
    else if (hash.indexOf('collection-') === 0) {
      savedPractice = hash.replace('collection-', '');
      var target = document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  });

  /* ---------- scroll: progress, drift, process, spy ---------- */
  var progress = document.querySelector('[data-progress]');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      document.querySelectorAll('[data-rv]:not(.in)').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.height && r.top < window.innerHeight * 0.94 && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); }
      });
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      document.querySelectorAll('[data-process]').forEach(function (proc) {
        if (proc.offsetParent === null) return;
        var r = proc.getBoundingClientRect();
        var p = Math.min(1, Math.max(0, (window.innerHeight * 0.78 - r.top) / Math.max(1, r.height)));
        var fill = proc.querySelector('[data-process-fill]');
        if (fill) fill.style.transform = (window.innerWidth <= 820 ? 'scaleY(' : 'scaleX(') + p.toFixed(3) + ')';
        var steps = proc.querySelectorAll('.process__steps li');
        steps.forEach(function (li, i) {
          li.classList.toggle('is-active', p >= (i + 0.35) / steps.length);
        });
      });
      if (!current && currentLabel) {
        var label = 'Opening';
        document.querySelectorAll('[data-practice-section]').forEach(function (sec) {
          if (sec.getBoundingClientRect().top <= window.innerHeight * 0.45) {
            label = sec.querySelector('.eyebrow').textContent.replace(/^Practice /, '');
          }
        });
        var practices = document.getElementById('practices');
        if (practices && practices.getBoundingClientRect().top <= window.innerHeight * 0.45 &&
            document.querySelector('[data-practice-section]').getBoundingClientRect().top > window.innerHeight * 0.45) {
          label = 'The three practices';
        }
        currentLabel.textContent = label;
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ---------- initial route ---------- */
  var initial = location.hash.replace('#', '');
  if (slugs.indexOf(initial) !== -1) showScene(initial, false);
  else if (initial.indexOf('collection-') === 0) {
    savedPractice = initial.replace('collection-', '');
    var target = document.getElementById(initial);
    if (target) setTimeout(function () { target.scrollIntoView({ behavior: 'instant' }); }, 30);
  }
  onScroll();
})();
