/* ponytail: native details and dialog provide keyboard behavior without a UI library. */
(() => {
  const menu = document.querySelector('.nav-menu');
  const desktopMenu = matchMedia('(min-width: 1001px)');
  const syncMenu = () => { if (menu) menu.open = desktopMenu.matches; };
  syncMenu();
  desktopMenu.addEventListener('change', syncMenu);
  const current = location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if ((new URL(link.href).pathname.replace(/\/$/, '') || '/') === current) link.setAttribute('aria-current', 'page');
  });
  const closeMenu = returnFocus => {
    if (desktopMenu.matches || !menu?.open) return;
    menu.open = false;
    if (returnFocus) menu.querySelector('summary').focus();
  };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (menu && !menu.contains(event.target)) closeMenu(false);
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu(false)));

  function openLinkedProject() {
    if (!/^#project-\d+$/.test(location.hash)) return;
    const target = document.querySelector(location.hash);
    if (!target) return;
    const input = document.querySelector('#project-search');
    if (input?.value) {
      input.value = '';
      input.dispatchEvent(new Event('input'));
    }
    target.querySelector('details')?.setAttribute('open', '');
    target.scrollIntoView({ block: 'start' });
  }
  openLinkedProject();
  window.addEventListener('hashchange', openLinkedProject);

  const search = document.querySelector('#project-search');
  if (search) {
    const projects = [...document.querySelectorAll('.project-item')];
    const groups = [...document.querySelectorAll('.project-group')];
    const count = document.querySelector('#project-count');
    const empty = document.querySelector('#project-empty');
    const clear = document.querySelector('#clear-search');
    // WSe₂ is found by "WSe2", g⁽²⁾ by "g2", Fabry–Pérot by "fabry-perot", and a plural by its singular
    const plain = text => text.normalize('NFKD').replace(/[\u0300-\u036f()]/g, '').replace(/[‐-―−]/g, '-').toLowerCase();
    const texts = new Map(projects.map(project => [project, plain(`${project.textContent} ${project.dataset?.words || ''}`)]));
    const has = (text, term) => text.includes(term) || (term.length > 3 && text.includes(term.replace(/e?s$/, '')));
    const areas = [...document.querySelectorAll('.project-areas button')];
    let area = '';
    const filter = () => {
      const terms = plain(search.value).trim().split(/\s+/).filter(Boolean);
      let visible = 0;
      projects.forEach(project => {
        project.hidden = !terms.every(term => has(texts.get(project), term)) || (!!area && !(project.dataset.areas || '').split(' ').includes(area));
        if (!project.hidden) visible++;
      });
      groups.forEach(group => { group.hidden = !group.querySelector('.project-item:not([hidden])'); });
      count.textContent = `${visible} of ${projects.length} projects`;
      empty.hidden = visible > 0;
      clear.hidden = !search.value;
    };
    search.addEventListener('input', filter);
    clear.addEventListener('click', () => { search.value = ''; filter(); search.focus(); });
    const pick = name => { area = name; areas.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.area === area))); };
    areas.forEach(button => button.addEventListener('click', () => { pick(button.dataset.area === area ? '' : button.dataset.area); filter(); }));
    // a link to one project shows it whatever was chosen before
    window.addEventListener('hashchange', () => { if (area && /^#project-\d+$/.test(location.hash)) { pick(''); filter(); document.querySelector(location.hash)?.scrollIntoView({ block: 'start' }); } });
    filter();
  }

  const galleryLinks = document.querySelectorAll('.gallery-image');
  if (galleryLinks.length && typeof HTMLDialogElement !== 'undefined') {
    const dialog = document.createElement('dialog');
    dialog.className = 'image-dialog';
    dialog.setAttribute('aria-label', 'Image viewer');
    dialog.innerHTML = '<form method="dialog"><span class="dialog-steps"><button type="button" class="dialog-step" data-step="-1" aria-label="Previous image">←</button><button type="button" class="dialog-step" data-step="1" aria-label="Next image">→</button><span class="dialog-count" aria-live="polite"></span></span><button class="dialog-close" aria-label="Close image viewer">Close <span aria-hidden="true">×</span></button></form><p id="image-status" role="status"></p><img alt=""><p class="image-caption"></p><a class="text-link" target="_blank" rel="noopener">Open original image ↗</a>';
    document.body.append(dialog);
    const preview = dialog.querySelector('img');
    const status = dialog.querySelector('#image-status');
    let opener, full;
    // The picture flies between its thumbnail and the viewer (FLIP), unless motion is reduced.
    const canFly = () => typeof preview.animate === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fitted = (el, w, h) => { const r = el.getBoundingClientRect(); const s = Math.min(r.width / w, r.height / h); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: w * s }; };
    const fly = (thumb, back) => {
      const w = thumb.naturalWidth, h = thumb.naturalHeight;
      if (!canFly() || !w || !h) return;
      const from = fitted(thumb, w, h), to = fitted(preview, w, h);
      if (!to.w || !from.w) return;
      const away = `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.w / to.w})`;
      dialog.style.overflow = 'visible';
      const run = preview.animate([{ transform: back ? 'none' : away }, { transform: back ? away : 'none' }],
        { duration: back ? 420 : 580, easing: 'cubic-bezier(.16,1,.3,1)', fill: back ? 'forwards' : 'none' });
      run.onfinish = run.oncancel = () => { dialog.style.overflow = ''; if (back) run.cancel(); };
    };
    const links = [...galleryLinks];
    const count = dialog.querySelector('.dialog-count');
    dialog.querySelector('.dialog-steps').hidden = links.length < 2;
    // direction 0 opens the viewer from a thumbnail; -1 and 1 step to the neighbouring picture inside it
    const show = (link, direction) => {
      opener = link;
      count.textContent = `${links.indexOf(link) + 1} / ${links.length}`;
      const thumb = link.querySelector('img');
      preview.alt = thumb.alt;
      dialog.querySelector('.image-caption').textContent = preview.alt;
      dialog.querySelector('a').href = link.href;
      // Show the picture the visitor just clicked right away; swap in the full-size file once it arrives.
      const shown = thumb.complete && thumb.naturalWidth > 0;
      preview.hidden = !shown;
      status.textContent = shown ? '' : 'Loading image…';
      if (shown) preview.src = thumb.currentSrc || thumb.src;
      const original = full = new Image();
      original.onload = () => { if (full === original) preview.src = link.href; };
      original.onerror = () => { if (full === original && shown) status.textContent = 'Showing a smaller preview; the original image could not load.'; };
      original.src = link.href;
      if (!shown) preview.src = link.href;
      if (direction) {
        if (canFly()) preview.animate([{ opacity: 0, transform: `translateX(${direction * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
        return;
      }
      document.documentElement.style.setProperty('--scrollbar', `${Math.max(0, innerWidth - document.documentElement.clientWidth)}px`); // the page keeps its width while scrolling is locked
      dialog.showModal();
      document.body.classList.add('dialog-open');
      if (shown && canFly()) {
        preview.style.opacity = '0';
        preview.decode().catch(() => {}).then(() => { preview.style.opacity = ''; fly(thumb, false); });
      }
    };
    const step = direction => show(links[(links.indexOf(opener) + direction + links.length) % links.length], direction);
    links.forEach(link => link.addEventListener('click', event => { event.preventDefault(); show(link, 0); }));
    dialog.querySelectorAll('.dialog-step').forEach(button => button.addEventListener('click', () => step(Number(button.dataset.step))));
    dialog.addEventListener('keydown', event => {
      if (links.length < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
    });
    preview.addEventListener('load', () => { preview.hidden = false; status.textContent = ''; });
    preview.addEventListener('error', () => { status.textContent = 'This image could not load. Try opening the original image below.'; });
    dialog.addEventListener('click', event => {
      const rect = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      full = null;
      // after stepping, the picture flies home to its own thumbnail, which is brought on screen first
      opener?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      if (opener && !preview.hidden) fly(opener.querySelector('img'), true);
      document.body.classList.remove('dialog-open');
      opener?.focus({ preventScroll: true });
    });
  }
  const mobileProfile = matchMedia('(max-width: 760px)');
  document.querySelectorAll('[data-mobile-disclosure]').forEach(disclosure => {
    const syncProfile = () => { disclosure.open = !mobileProfile.matches; };
    syncProfile();
    mobileProfile.addEventListener('change', syncProfile);
  });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduce.matches && typeof IntersectionObserver !== 'undefined') {
    const items = [...document.querySelectorAll('[data-reveal]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // wait for a picture that is nearly there, but never hold the words back for one that is slow
          const pictures = [...entry.target.querySelectorAll('img')];
          Promise.race([Promise.all(pictures.map(image => image.decode().catch(() => {}))), new Promise(done => setTimeout(done, 250))]).then(() => {
            // Paint the starting state even when images and styles are cached.
            requestAnimationFrame(() => requestAnimationFrame(() => entry.target.classList.add('is-visible')));
          });
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px 8% 0px' });
    items.forEach(item => {
      item.style.setProperty('--reveal-delay', Math.min(300, Math.max(0, Number(item.dataset.delay) || 0)) + 'ms');
      item.classList.add('reveal-ready');
      observer.observe(item);
    });
    reduce.addEventListener('change', event => {
      if (event.matches) {
        observer.disconnect();
        items.forEach(item => item.classList.remove('reveal-ready'));
      }
    });
  }
})();

/* Even line breaks. A heading never breaks inside a hyphenated word, and a block whose last line would hold
   only a word or two gives up a little width so the words above flow down to it. */
(() => {
  if (!CSS.supports('text-wrap', 'balance')) return;
  // hyphenated words in headings stay whole ("few-layer" never splits across two lines)
  document.querySelectorAll('main :is(h1, h2, h3, h4)').forEach(heading => {
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let node; (node = walker.nextNode());) if (/[^\s-]-[^\s-]/.test(node.data)) nodes.push(node);
    nodes.forEach(node => {
      const parts = node.data.split(/((?:[^\s-]+-)+[^\s-]+)/);
      const out = document.createDocumentFragment();
      parts.forEach((part, k) => {
        if (k % 2 && part.length <= 18) { const span = document.createElement('span'); span.style.whiteSpace = 'nowrap'; span.textContent = part; out.append(span); }
        else if (part) out.append(part);
      });
      node.replaceWith(out);
    });
  });

  const SEL = 'main :is(p, li, dd, figcaption, blockquote)';
  // the laid-out lines of a block: an inline element and its own text both report a box per line
  const tail = (el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const lines = [];
    for (const rc of range.getClientRects()) {
      if (!rc.width || !rc.height) continue;
      const mid = rc.top + rc.height / 2, line = lines.find(l => Math.abs(l.mid - mid) < rc.height / 2);
      if (line) { line.left = Math.min(line.left, rc.left); line.right = Math.max(line.right, rc.right); }
      else lines.push({ mid, left: rc.left, right: rc.right });
    }
    const last = lines.sort((a, b) => a.mid - b.mid)[lines.length - 1];
    return { lines: lines.length, width: last ? last.right - last.left : 0 };
  };
  let pass = 0;
  const settle = () => {
    const mine = ++pass;
    const els = [...document.querySelectorAll(SEL)];
    els.forEach(el => { if ('even' in el.dataset) { el.style.textWrap = el.style.maxWidth = ''; delete el.dataset.even; } });
    const short = [];
    for (const el of els) {
      // text inside a closed <details> is laid out (and settled) when it opens
      if (!el.offsetParent || el.closest('details:not([open]) > :not(summary)') || el.querySelector(':scope > :is(p, ul, ol, div, figure)')) continue;
      const cs = getComputedStyle(el);
      if (!/^(block|list-item)$/.test(cs.display) || cs.whiteSpace === 'nowrap') continue;
      const now = tail(el);
      if (now.lines < 2) continue;
      const width = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (now.width >= width * .4) continue;
      const boxed = parseFloat(cs.borderTopWidth) > 0 || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor);
      short.push({ el, lines: now.lines, width, extra: cs.boxSizing === 'border-box' ? el.offsetWidth - width : 0, balance: now.lines === 2 || boxed || cs.textAlign === 'center' });
    }
    const even = ({ el, lines, width, extra, balance }) => {
      el.dataset.even = '';
      if (balance) { el.style.textWrap = 'balance'; return; }
      // the least narrowing that brings the last line up to two fifths of the measure without adding a line
      let low = 0, high = width * .3, best = 0;
      for (let i = 0; i < 6; i++) {
        const cut = (low + high) / 2;
        el.style.maxWidth = (width - cut + extra) + 'px';
        const now = tail(el);
        if (now.lines > lines) high = cut;
        else if (now.width >= width * .38) { best = cut; high = cut; }
        else low = cut;
      }
      el.style.maxWidth = best ? (width - best + extra) + 'px' : '';
      if (!best && lines <= 6) el.style.textWrap = 'balance';
    };
    // top of the page first, a few milliseconds per frame, so a long page never stalls on this
    const work = () => {
      if (mine !== pass) return;
      const stop = performance.now() + 6;
      while (short.length && performance.now() < stop) even(short.shift());
      if (short.length) requestAnimationFrame(work);
    };
    work();
  };
  let width = innerWidth, timer;
  const run = () => document.fonts.ready.then(() => requestAnimationFrame(settle));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  document.addEventListener('toggle', event => { if (event.target.open) settle(); }, true);
  addEventListener('resize', () => {
    if (innerWidth === width) return;
    width = innerWidth; clearTimeout(timer); timer = setTimeout(settle, 150);
  });
})();
