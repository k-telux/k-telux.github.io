/* Software page: OpticalModeler stage (entrance), work-mode tabs, install-command
   copy, and the star counts running up (stars.js fetches them). Every motion is skipped for reduced motion; content works without JS. */
(() => {
  'use strict';
  const om = document.querySelector('[data-om]');
  if (!om) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = om.querySelector('.om-stage');

  // work modes: an ARIA tab strip with a sliding indicator (all panels stay visible without JS)
  const modes = om.querySelector('[data-tabs]');
  if (modes) {
    const tabs = [...modes.querySelectorAll('[role=tab]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const indicator = modes.querySelector('.om-tab-indicator');
    const place = (tab) => {
      indicator.style.left = tab.offsetLeft + 'px';
      indicator.style.top = tab.offsetTop + 'px';
      indicator.style.width = tab.offsetWidth + 'px';
      indicator.style.height = tab.offsetHeight + 'px';
      indicator.style.opacity = '1';
    };
    const select = (index, focus) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      place(tabs[index]);
      if (focus) tabs[index].focus();
    };
    modes.classList.add('is-tabs');
    panels.forEach((panel) => panel.setAttribute('tabindex', '0'));
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (event) => {
        const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        select((keys[event.key] + tabs.length) % tabs.length, true);
      });
    });
    select(1);
    addEventListener('resize', () => place(tabs.find((t) => t.getAttribute('aria-selected') === 'true')));
  }

  // install command: copy with visible confirmation
  om.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = document.querySelector(button.dataset.copy).textContent.trim();
      try { await navigator.clipboard.writeText(text); }
      catch { const area = Object.assign(document.createElement('textarea'), { value: text }); document.body.append(area); area.select(); document.execCommand('copy'); area.remove(); }
      button.textContent = 'Copied ✓';
      button.classList.add('is-done');
      clearTimeout(button._reset);
      button._reset = setTimeout(() => { button.textContent = 'Copy'; button.classList.remove('is-done'); }, 1800);
    });
  });

  // the star counts run up once, to the live number if stars.js has fetched it by then
  const counters = [...document.querySelectorAll('[data-stars]')];
  let counted = false;
  function countUp() {
    if (counted) return;
    counted = true;
    counters.forEach((el) => {
      const to = Number(el.textContent) || 0;
      if (reduce.matches || to < 10) return;
      const start = performance.now(), duration = 1400;
      const tick = (now) => { const p = Math.min(1, (now - start) / duration); const target = Number(el.dataset.final) || to; el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }

  // entrance: the copy resolves in and the beam draws once the stage is on screen.
  // Kept last: arriving through a page transition or with reduced motion runs it immediately,
  // so everything it touches (countUp, counters) must already be initialised.
  const enter = () => { om.classList.add('is-in'); countUp(); };
  if (reduce.matches || typeof IntersectionObserver === 'undefined' || document.documentElement.classList.contains('cross-page-arrival')) enter();
  else new IntersectionObserver((entries, io) => { if (entries.some((e) => e.isIntersecting)) { enter(); io.disconnect(); } }, { threshold: 0.2 }).observe(stage);
})();
