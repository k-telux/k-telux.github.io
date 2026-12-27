/* GitHub star counts. The number in the page is the one it was published with; it is replaced by today's when the reader
   gets near it, and stays as it is if GitHub cannot be reached. Asked for once an hour at most. */
(() => {
  'use strict';
  const counters = [...document.querySelectorAll('[data-stars]')];
  if (!counters.length) return;
  const KEY = 'gh-stars-v1';
  let cache = {};
  try { cache = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { }
  const update = (el) => {
    const repo = el.dataset.stars, known = cache[repo];
    const show = (n) => { el.dataset.final = String(n); el.textContent = String(n); };
    if (known && Date.now() - known.t < 3600e3) { show(known.n); return; }
    fetch('https://api.github.com/repos/' + repo, { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Number.isFinite(data.stargazers_count)) return;
        show(data.stargazers_count);
        cache[repo] = { n: data.stargazers_count, t: Date.now() };
        try { sessionStorage.setItem(KEY, JSON.stringify(cache)); } catch { }
      })
      .catch(() => { });
  };
  if (typeof IntersectionObserver === 'undefined') { counters.forEach(update); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); update(e.target); } }), { rootMargin: '600px' });
  counters.forEach((el) => io.observe(el));
})();
