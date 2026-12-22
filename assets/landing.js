document.documentElement.classList.add('js');

// Subtle section entrances, once only.
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
// Safety sweep so fast scrolling never leaves content hidden.
addEventListener('scroll', () => {
  document.querySelectorAll('[data-reveal]:not(.in)').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
  });
}, { passive: true });

// Pause other videos when one starts playing.
const videos = document.querySelectorAll('.film-card video');
videos.forEach(v => v.addEventListener('play', () =>
  videos.forEach(o => { if (o !== v) o.pause(); })));

// Graphic design lightbox.
const files = window.__GRAPHIC__ || [];
const box = document.getElementById('lightbox');
const img = document.getElementById('lightbox-img');
const count = document.getElementById('lightbox-count');
let index = 0, lastFocus = null;
function show(i) {
  index = (i + files.length) % files.length;
  img.src = 'assets/media/graphic-design/' + files[index];
  img.alt = 'Apex Bee graphic design work ' + (index + 1) + ', enlarged';
  count.textContent = (index + 1) + ' / ' + files.length;
}
function open(i) {
  lastFocus = document.activeElement;
  show(i); box.hidden = false;
  document.body.style.overflow = 'hidden';
  box.querySelector('.lightbox__close').focus();
}
function close() {
  box.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
document.querySelectorAll('[data-lightbox]').forEach(btn =>
  btn.addEventListener('click', () => open(Number(btn.dataset.lightbox))));
box.querySelector('.lightbox__close').addEventListener('click', close);
box.querySelector('.lightbox__prev').addEventListener('click', () => show(index - 1));
box.querySelector('.lightbox__next').addEventListener('click', () => show(index + 1));
box.addEventListener('click', (e) => { if (e.target === box) close(); });
addEventListener('keydown', (e) => {
  if (box.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(index - 1);
  if (e.key === 'ArrowRight') show(index + 1);
});

const webBtn = document.querySelector('[data-web-lightbox]');
if (webBtn) webBtn.addEventListener('click', () => {
  lastFocus = webBtn;
  img.src = 'assets/media/web-development/IMG_7010.PNG';
  img.alt = 'Apex Bee web development work — mobile interface, enlarged';
  count.textContent = 'Web Development';
  box.hidden = false; document.body.style.overflow = 'hidden';
  box.querySelector('.lightbox__close').focus();
});
