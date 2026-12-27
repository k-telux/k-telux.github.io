/* Home hero: the landscape photographs sit behind the introduction as a faint backdrop and change slowly while the hero is
   in view. The next one fades in over the one on show, so a single picture is animated and between two changes nothing
   moves at all. Only the first loads with the page: the others are fetched just before their turn. With reduced motion the
   first one stays. */
(() => {
  'use strict';
  const back = document.querySelector('.hero-backdrop');
  if (!back || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const imgs = [...back.querySelectorAll('img')];
  if (imgs.length < 2) return;
  let current = 0, timer = 0, inView = true, busy = false;
  const load = (img) => {
    const source = img.previousElementSibling;
    if (source?.dataset.srcset) { source.srcset = source.dataset.srcset; delete source.dataset.srcset; }
    if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; }
    return img.decode ? img.decode() : Promise.resolve();
  };
  const next = () => {
    if (busy) return;
    // the next photograph that has not failed to load
    let n = current; do n = (n + 1) % imgs.length; while (n !== current && imgs[n].dataset.failed);
    if (n === current) return;
    const img = imgs[n], old = imgs[current];
    busy = true;
    load(img).then(() => new Promise((covered) => {
      img.parentElement.classList.add('is-top');
      void img.offsetWidth; // it starts from nothing, even the first time
      img.classList.add('is-on');
      img.addEventListener('transitionend', covered, { once: true });
      setTimeout(covered, 2600);
    })).then(() => {
      old.classList.remove('is-on'); img.parentElement.classList.remove('is-top'); current = n;
    }).catch(() => { img.dataset.failed = '1'; }).finally(() => { busy = false; });
  };
  const run = () => { clearInterval(timer); timer = inView && !document.hidden ? setInterval(next, 7000) : 0; };
  if (typeof IntersectionObserver !== 'undefined') new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }).observe(back);
  document.addEventListener('visibilitychange', run);
  run();
})();
