/* Horizon motion layer: progressive enhancement over site.js. Every animation is skipped when the
   visitor prefers reduced motion; state feedback (progress, file names, playing state) always works. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const moving = () => !reduce.matches;
  const ease = 'cubic-bezier(.16,1,.3,1)';
  const animate = (el, frames, options) => (moving() && el.animate ? el.animate(frames, { easing: ease, ...options }) : null);

  // Reading progress and a lifted header once the page scrolls.
  const header = document.querySelector('.site-header');
  if (header) {
    const bar = document.createElement('span');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    header.append(bar);
    let queued = false;
    const sync = () => {
      queued = false;
      const max = root.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0})`;
      header.classList.toggle('is-scrolled', scrollY > 8);
    };
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(sync); } };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    sync();
  }

  // Light that follows the pointer. On the two dark or photographic stages it is a disc of its own that is only ever moved,
  // so the stage behind it is never painted again; it eases toward the pointer at the same pace on any display.
  const stage = document.querySelector('.horizon-intro, .om-stage');
  if (stage && finePointer.matches && moving()) {
    const box = document.createElement('span'), disc = document.createElement('span');
    box.className = 'pointer-light'; box.setAttribute('aria-hidden', 'true'); box.append(disc);
    stage.prepend(box); stage.classList.add('has-light');
    const rest = stage.matches('.om-stage') ? [.7, .4] : [.5, .42];
    let size = [0, 0], at = null, to = null, frame = 0, last = 0;
    const place = () => { disc.style.transform = `translate3d(${at[0].toFixed(1)}px, ${at[1].toFixed(1)}px, 0)`; };
    const step = (now) => {
      const k = 1 - Math.exp(-Math.min(50, now - last) / 190); last = now;
      at = [at[0] + (to[0] - at[0]) * k, at[1] + (to[1] - at[1]) * k]; place();
      frame = Math.abs(to[0] - at[0]) + Math.abs(to[1] - at[1]) > .5 ? requestAnimationFrame(step) : 0;
    };
    const go = (x, y) => { to = [x, y]; if (!frame && moving()) { last = performance.now(); frame = requestAnimationFrame(step); } };
    const home = () => go(size[0] * rest[0], size[1] * rest[1]);
    new ResizeObserver(([entry]) => { size = [entry.contentRect.width, box.offsetHeight]; if (!at) { at = [size[0] * rest[0], size[1] * rest[1]]; place(); } else home(); }).observe(stage);
    stage.addEventListener('pointermove', (event) => { const r = box.getBoundingClientRect(); go(event.clientX - r.left, event.clientY - r.top); }, { passive: true });
    stage.addEventListener('pointerleave', home);
  }
  if (finePointer.matches) {
    const cards = '.horizon-research-card, .cv-research-card, .teaching-section';
    document.addEventListener('pointermove', (event) => {
      const card = event.target.closest && event.target.closest(cards);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--px', (event.clientX - r.left) + 'px');
      card.style.setProperty('--py', (event.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // Project search: results glide into their new places instead of jumping (FLIP).
  const search = document.querySelector('#project-search');
  if (search) {
    const items = [...document.querySelectorAll('.project-item')];
    const clear = document.querySelector('#clear-search');
    let before = null;
    const snapshot = () => { before = moving() ? new Map(items.filter((i) => !i.hidden).map((i) => [i, i.getBoundingClientRect().top])) : null; };
    const play = () => {
      if (!before) return;
      let arrivals = 0;
      items.forEach((item) => {
        if (item.hidden) return;
        const now = item.getBoundingClientRect().top;
        const was = before.get(item);
        if (was === undefined) animate(item, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(arrivals++, 8) * 30, fill: 'backwards' });
        else if (Math.abs(was - now) > 1) animate(item, [{ transform: `translateY(${was - now}px)` }, { transform: 'none' }], { duration: 520 });
      });
      before = null;
    };
    // capture runs before site.js filters; the bubbling listener runs after it
    search.addEventListener('input', snapshot, true);
    search.addEventListener('input', play);
    if (clear) { clear.addEventListener('click', snapshot, true); clear.addEventListener('click', play); }
  }

  // Mobile menu: staggered links, and no closing animation inside a page-transition snapshot.
  document.querySelectorAll('.nav-links a').forEach((link, i) => link.style.setProperty('--i', i));
  addEventListener('pageswap', () => root.classList.add('is-leaving'));
  addEventListener('pageshow', () => root.classList.remove('is-leaving'));

  // Status messages (contact form, music player) arrive instead of popping in.
  // Only a real change of state animates; progress updates that rewrite the same state stay still.
  document.querySelectorAll('.form-status').forEach((status) => {
    new MutationObserver((records) => {
      if (!records.some((r) => r.oldValue !== status.dataset.state) || !status.textContent) return;
      animate(status, [{ opacity: 0, transform: 'translateY(-6px) scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 380 });
    }).observe(status, { attributes: true, attributeFilter: ['data-state'], attributeOldValue: true });
  });

  // Attachments: show what was chosen, in English, and keep it in sync with resets.
  const files = document.querySelector('#files');
  const names = document.querySelector('#files-names');
  if (files && names) {
    const size = (bytes) => bytes < 1e6 ? Math.max(1, Math.round(bytes / 1e3)) + ' KB' : (bytes / 1e6).toFixed(1) + ' MB';
    const sync = () => {
      const list = [...files.files];
      const total = list.reduce((sum, f) => sum + f.size, 0);
      names.textContent = !list.length ? 'No file chosen' : (list.length === 1 ? list[0].name : list.length + ' files') + ' · ' + size(total);
    };
    files.addEventListener('change', sync);
    files.form?.addEventListener('reset', () => setTimeout(sync));
    sync();
  }

  // Music: a playing state for the cover, and covers that resolve in once the new image is ready.
  const player = document.querySelector('.music-player');
  const audio = document.querySelector('#music-audio');
  if (player && audio) {
    const sync = () => player.classList.toggle('is-playing', !audio.paused && !audio.ended);
    ['play', 'playing', 'pause', 'ended', 'emptied'].forEach((type) => audio.addEventListener(type, sync));
  }
  const cover = document.querySelector('#track-cover');
  if (cover) {
    new MutationObserver(() => {
      if (!moving()) return;
      cover.style.opacity = '0';
      const show = () => { cover.style.opacity = ''; animate(cover, [{ opacity: 0, transform: 'scale(.96)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 560 }); };
      if (cover.complete && cover.naturalWidth) requestAnimationFrame(show);
      else { cover.addEventListener('load', show, { once: true }); cover.addEventListener('error', show, { once: true }); }
    }).observe(cover, { attributes: true, attributeFilter: ['src'] });
  }
})();
