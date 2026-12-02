/* Moiré and supermoiré on the Tools page: two or three honeycomb flakes drawn one over another, and the dials that
   set how they beat (after Jiaqi Cai's "Graphene Moiré"). Every layer is drawn in the same grey, so the pattern is all
   there is to see; the one colour marks one period. The picture is redrawn only when something changes. */
(() => {
  'use strict';
  const root = document.querySelector('[data-moire]'); if (!root) return;
  const canvas = root.querySelector('canvas'), ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx || !window.DOMMatrix || !window.ResizeObserver) return;
  const stage = canvas.parentElement, dialBox = root.querySelector('.mt-dials'), radios = [...root.querySelectorAll('input[name="mt-mode"]')];
  const el = (name) => root.querySelector(`[data-mt="${name}"]`);
  const LINE = '170,184,200', ACCENT = '111,227,255', INK = '12,18,24', TAU = Math.PI * 2, RAD = Math.PI / 180;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // mismatches that name a real stack: percent, name, lattice constant of the larger lattice in nm
  const PAIRS = {
    2: [[0, 'two WSe₂ layers', .3282], [1.72, 'graphene on hBN', .2504], [3.93, 'WS₂ on WSe₂', .3282]],
    3: [[0, 'three graphene layers', .2461], [1.72, 'hBN / graphene / hBN', .2504], [3.93, 'WSe₂ / WS₂ / WSe₂', .3282]],
  };
  const RADII = { 2: [1, .9], 3: [1, .93, .86] }; // each flake is a little smaller than the one under it, so every edge shows
  const A0 = 2.6, A1 = 24; // the lattice constant on screen, in CSS pixels
  const near = (v, marks, by) => { for (const m of marks) if (Math.abs(v - m) < by) return m; return v; };
  const signed = (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(2)}°`;
  /* The dials: where a value sits on its track (get), the value at a place on the track (set), how it reads (fmt),
     the values it catches on (marks) and the place the filled part of the track starts from (from). */
  const DIALS = {
    th: { label: 'Twist', get: (v) => Math.sqrt(v / 30), set: (u) => 30 * u * u, fmt: (v) => `${v.toFixed(2)}°` }, // (the small angles get most of the track)
    t1: { label: 'Twist, layers 1–2', get: (v) => Math.sqrt(v / 15), set: (u) => 15 * u * u, fmt: (v) => `${v.toFixed(2)}°` },
    // the top layer may turn either way: the same way again (a helical stack) or back towards the bottom one
    t2: { label: 'Twist, layers 2–3', from: .5, get: (v) => .5 + .5 * Math.sign(v) * Math.sqrt(Math.abs(v) / 15), set: (u) => { const x = 2 * u - 1; return 15 * x * Math.abs(x); }, fmt: signed, marks: (p) => [0, p.t1, -p.t1], by: .12 },
    mis: { label: 'Lattice mismatch', get: (v) => v / 8, set: (u) => 8 * u, fmt: (v) => `${v.toFixed(2)}%`, marks: (p, m) => PAIRS[m].map((q) => q[0]), by: .15 },
    a: { label: 'Zoom', get: (v) => Math.log(v / A0) / Math.log(A1 / A0), set: (u) => A0 * (A1 / A0) ** u, fmt: (v) => `${(v / 8).toFixed(v < 8 ? 2 : 1)}×` },
    lw: { label: 'Line width', get: (v) => (v - .05) / .3, set: (u) => .05 + .3 * u, fmt: (v) => `${v.toFixed(2)} a` },
  };
  const ORDER = { 2: ['th', 'mis', 'a', 'lw'], 3: ['t1', 't2', 'mis', 'a', 'lw'] };
  const TURN = { 2: ['th', 0, 30], 3: ['t2', -15, 15] }; // what a drag on the picture turns
  // where each view starts: the lattice is sized against the flake (radius R), so a phone shows the same picture
  const start = (m, R) => m === 2 ? { th: 3, mis: 3.93, a: clamp(R / 34, A0, A1), lw: .2 } : { t1: 8, t2: 8, mis: 0, a: clamp(R / 92, A0, A1), lw: .18 };

  /* Each layer is a turn and a size against the bottom one. Its reciprocal lattice is the bottom layer's multiplied by
     the complex number z = e^{iθ} / size, so the beat of two layers is the lattice multiplied by w = z₁ − z₂: its period
     is a / |w| and its lattice vector a·w / |w|². Two moirés beat in the same way, and the supermoiré is the longest
     first-order beat between them: w₁₂ − ωʲ w₂₃, with ω a sixth of a turn. */
  const layers = (m, p) => m === 2 ? [[0, 1], [p.th, 1 - p.mis / 100]] : [[0, 1], [p.t1, 1 - p.mis / 100], [p.t1 + p.t2, 1]];
  const recip = ([deg, s]) => [Math.cos(deg * RAD) / s, Math.sin(deg * RAD) / s];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], abs = (a) => Math.hypot(a[0], a[1]);
  const beats = (m, p) => {
    const z = layers(m, p).map(recip), w12 = sub(z[0], z[1]);
    if (m === 2) return { w: w12, shown: abs(w12) > 1e-4 };
    const w23 = sub(z[1], z[2]); let w = null;
    for (let j = 0; j < 6; j++) { const c = Math.cos(j * Math.PI / 3), s = Math.sin(j * Math.PI / 3), d = sub(w12, [c * w23[0] - s * w23[1], c * w23[1] + s * w23[0]]); if (!w || abs(d) < abs(w)) w = d; }
    // a supermoiré is a beat clearly longer than both of the moirés it is made of
    const longest = Math.min(abs(w12), abs(w23));
    return { w, w12, w23, shown: longest > 1e-4 && abs(w) > 1e-5 && abs(w) < longest / 1.3, flat: longest > 1e-4 && abs(w) <= 1e-5 };
  };

  /* The honeycomb as a tile that repeats: n × n of its rectangular cells (a wide, √3 a tall). A tile is a few bonds, so
     it is redrawn at once when a dial moves; a flake is filled with it. The tile is drawn FINE times finer than the
     screen and then softened to the screen's own sharpness: a turned layer is read from it between its points, and
     from a tile that was only as fine as the screen the pixel grid would beat against the bonds as one more lattice. */
  const FINE = 3, SOFT = (() => { const k = []; let sum = 0; for (let i = -4; i <= 4; i++) { k.push(Math.exp(-i * i / (2 * (.5 * FINE) ** 2))); sum += k[k.length - 1]; } return k.map((v) => v / sum); })();
  const tile = (scale, a, lw) => {
    const h = a * Math.sqrt(3), n = Math.max(1, Math.ceil(48 / (a * scale))), r = a / Math.sqrt(3), cv = document.createElement('canvas');
    const W = cv.width = Math.round(n * a * scale * FINE), H = cv.height = Math.round(n * h * scale * FINE);
    const g = cv.getContext('2d', { willReadFrequently: true }), vx = [0, 1, 2, 3].map((k) => r * Math.cos(Math.PI / 6 + k * Math.PI / 3)), vy = [0, 1, 2, 3].map((k) => -r * Math.sin(Math.PI / 6 + k * Math.PI / 3));
    g.scale(W / (n * a), H / (n * h)); g.strokeStyle = '#000'; g.lineWidth = Math.max(a * lw, .7 / scale); g.lineJoin = 'round'; g.beginPath();
    // three sides of every hexagon are all the bonds, each once; a hexagon is centred on the corner of the tile
    for (let j = -1; j <= 2 * n + 1; j++) for (let i = -1; i <= n + 1; i++) { const x = (i + (j & 1) * .5) * a, y = j * h / 2; g.moveTo(x + vx[0], y + vy[0]); for (let k = 1; k < 4; k++) g.lineTo(x + vx[k], y + vy[k]); }
    g.stroke();
    // soften: the bonds are the alpha of the picture, blurred along the rows and then the columns, around the edges of the tile
    const im = g.getImageData(0, 0, W, H), d = im.data, mid = new Float32Array(W * H), line = new Float32Array(Math.max(W, H) + 8), [ir, ig, ib] = INK.split(',').map(Number);
    const [k0, k1, k2, k3, k4] = SOFT.slice(4), blur = (i) => k0 * line[i + 4] + k1 * (line[i + 3] + line[i + 5]) + k2 * (line[i + 2] + line[i + 6]) + k3 * (line[i + 1] + line[i + 7]) + k4 * (line[i] + line[i + 8]);
    for (let y = 0; y < H; y++) { const o = y * W; for (let x = -4; x < W + 4; x++) line[x + 4] = d[(o + (x + W) % W) * 4 + 3]; for (let x = 0; x < W; x++) mid[o + x] = blur(x); }
    for (let x = 0; x < W; x++) { for (let y = -4; y < H + 4; y++) line[y + 4] = mid[(y + H) % H * W + x]; for (let y = 0; y < H; y++) { const i = (y * W + x) * 4; d[i] = ir; d[i + 1] = ig; d[i + 2] = ib; d[i + 3] = blur(y) + .5; } }
    const out = document.createElement('canvas'); out.width = W; out.height = H; out.getContext('2d').putImageData(im, 0, 0);
    const fill = ctx.createPattern(out, 'repeat'); fill.setTransform(new DOMMatrix().scale(n * a / W, n * h / H));
    return fill;
  };
  const hex = (r) => { ctx.beginPath(); for (let k = 0; k < 6; k++) { const t = k * Math.PI / 3; k ? ctx.lineTo(r * Math.cos(t), r * Math.sin(t)) : ctx.moveTo(r, 0); } ctx.closePath(); };
  const mark = (x, y) => {
    const line = (c, w) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(x, y); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); };
    line(`rgba(${INK},.8)`, 5.4); line(`rgb(${ACCENT})`, 2.2);
    [[0, 0], [x, y]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 4.2, 0, TAU); ctx.fillStyle = `rgb(${ACCENT})`; ctx.fill(); ctx.strokeStyle = `rgba(${INK},.85)`; ctx.lineWidth = 1.4; ctx.stroke(); });
  };

  let mode = 2, P = {}, R = 0, top = 0, hot = false, drag = null, queued = false, widgets = [], light = false, slow = 0, moved = -1e9, settle = 0;
  const tiles = new Map(); // the last few lattices drawn, by size and line width
  const params = () => P[mode] || (P[mode] = start(mode, R));
  const cells = (w) => abs(w) > 1e-5 ? 1 / abs(w) : Infinity;
  const inA = (c) => c > 9999 ? '∞' : `${c.toFixed(c < 100 ? 1 : 0)} a`;
  const inNm = (nm) => !isFinite(nm) || nm > 99999 ? '' : nm < 1000 ? `${nm.toFixed(nm < 100 ? 1 : 0)} nm` : `${(nm / 1000).toFixed(nm < 1e4 ? 2 : 1)} µm`;
  const put = (node, str) => { if (node && node.textContent !== str) node.textContent = str; };

  // the words beside the picture, and the dials, follow the numbers
  const report = (p, b) => {
    const pair = PAIRS[mode].find((q) => q[0] === p.mis), nm = pair ? pair[2] : .33, c = b.shown ? cells(b.w) : b.flat || mode === 2 ? Infinity : NaN;
    put(el('name'), mode === 2 ? 'Moiré period' : 'Supermoiré period');
    put(el('cells'), isNaN(c) ? '–' : inA(c)); put(el('nm'), isNaN(c) ? '' : inNm(c * nm));
    put(el('note'), `${pair ? `${pair[1]}, ` : ''}a = ${nm.toFixed(pair ? 4 : 2).replace(/0$/, '')} nm`);
    el('sub').hidden = mode === 2;
    if (mode === 3) { put(el('m12'), inA(cells(b.w12))); put(el('m23'), inA(cells(b.w23))); }
    canvas.setAttribute('aria-label', mode === 2
      ? `Two honeycomb lattices, the upper one twisted by ${p.th.toFixed(2)} degrees and ${p.mis.toFixed(2)} percent smaller. Moiré period: ${inA(c).replace(' a', ' lattice constants')}.`
      : `Three honeycomb lattices, twisted by ${p.t1.toFixed(2)} and ${p.t2.toFixed(2)} degrees. Supermoiré period: ${isNaN(c) ? 'none' : inA(c).replace(' a', ' lattice constants')}.`);
    widgets.forEach(({ k, d, input, out, ticks }) => {
      const v = p[k], u = clamp(d.get(v)), f = d.from || 0, marks = d.marks ? d.marks(p, mode) : [];
      put(out, d.fmt(v)); input.setAttribute('aria-valuetext', d.fmt(v));
      input.style.setProperty('--lo', Math.min(u, f).toFixed(4)); input.style.setProperty('--hi', Math.max(u, f).toFixed(4));
      // the thumb is moved only when the number was changed from somewhere else (a drag on the picture, Reset)
      let at = d.set(input.value / 1000); if (marks.length) at = near(at, marks, d.by);
      if (Math.abs(at - v) > 1e-9) input.value = Math.round(u * 1000);
      marks.forEach((m, i) => { const t = ticks[i] || (ticks[i] = input.parentElement.appendChild(document.createElement('i'))); t.style.setProperty('--u', clamp(d.get(m)).toFixed(4)); });
    });
  };

  /* The picture has two points to the pixel, on any screen: a fine lattice is then averaged into its true grey and not
     broken up by the pixel grid. Where that is too much to redraw on every frame (a browser drawing without a graphics
     card), the picture is drawn at half that while a number is changing and sharpened when it comes to rest. */
  const draw = (now) => {
    queued = false;
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    const moving = performance.now() - moved < 150, dpr = light && moving ? 1 : 2, cw = Math.round(w * dpr), ch = Math.round(h * dpr);
    // (a frame that follows a drawn one late means the drawing took too long; three of those and the lighter picture is used)
    if (moving && !light) requestAnimationFrame((next) => { if (next - now > 28) { if (++slow >= 3) light = true; } else slow = Math.max(0, slow - 1); });
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    R = Math.min(w, h) / 2 - 10; if (R < 30) return;
    const p = params(), L = layers(mode, p), radii = RADII[mode], b = beats(mode, p);
    top = R * radii[radii.length - 1];
    const key = `${dpr}/${p.a.toFixed(3)}/${p.lw.toFixed(3)}`; let lattice = tiles.get(key);
    if (!lattice) { lattice = tile(dpr, p.a, p.lw); tiles.set(key, lattice); if (tiles.size > 3) tiles.delete(tiles.keys().next().value); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); ctx.translate(w / 2, h / 2);
    // The stack is seen in transmission, like printed films on a light table: the bottom flake is a lit sheet and every
    // layer's bonds are drawn dark over it, so the picture is brightest where the hexagons of all the layers line up.
    hex(R); ctx.fillStyle = `rgb(${LINE})`; ctx.fill();
    // (a smaller lattice is the same honeycomb, shrunk and turned)
    L.forEach(([deg, s], i) => { ctx.save(); ctx.rotate(deg * RAD); ctx.scale(s, s); hex(R * radii[i] / s); ctx.fillStyle = lattice; ctx.fill(); ctx.restore(); });
    if (hot || drag) { ctx.save(); ctx.rotate(L[L.length - 1][0] * RAD); hex(top); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
    // one period, from the cell at the centre to its neighbour: the only colour in the picture
    const len = p.a * cells(b.w);
    if (b.shown && len > 14 && len < top * .866) { const k = p.a / abs(b.w) ** 2; mark(b.w[0] * k, b.w[1] * k); }
    report(p, b);
  };
  const redraw = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  const touch = () => { moved = performance.now(); clearTimeout(settle); settle = setTimeout(redraw, 180); redraw(); }; // a number changed

  const build = () => {
    dialBox.textContent = ''; widgets = [];
    ORDER[mode].forEach((k) => {
      const d = DIALS[k], row = document.createElement('label'); row.className = 'mt-dial';
      row.innerHTML = '<span class="mt-dial-name"></span><output></output><span class="mt-track"><input type="range" min="0" max="1000" step="1"></span>';
      row.firstChild.textContent = d.label;
      const input = row.querySelector('input'), out = row.querySelector('output');
      input.addEventListener('input', () => { const p = params(); let v = d.set(input.value / 1000); if (d.marks) v = near(v, d.marks(p, mode), d.by); p[k] = v; touch(); });
      dialBox.append(row); widgets.push({ k, d, input, out, ticks: [] });
    });
    root.dataset.layers = mode;
  };

  radios.forEach((r) => r.addEventListener('change', () => { if (!r.checked) return; mode = +r.value; build(); redraw(); }));
  const reset = el('reset'); if (reset) reset.addEventListener('click', () => { P[mode] = start(mode, R); redraw(); });

  // a drag on the picture turns the top flake, geared down: the fine control
  const off = (e) => { const r = canvas.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button || off(e) > top) return;
    drag = { x: e.clientX }; try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
    canvas.classList.add('is-turning'); e.preventDefault(); redraw();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (drag) { const [k, lo, hi] = TURN[mode], p = params(); p[k] = clamp(p[k] + (e.clientX - drag.x) * .01, lo, hi); drag.x = e.clientX; touch(); return; }
    const inside = e.pointerType === 'mouse' && off(e) <= top; if (inside !== hot) { hot = inside; canvas.classList.toggle('is-hot', hot); redraw(); }
  });
  const drop = () => { if (!drag) return; drag = null; canvas.classList.remove('is-turning'); redraw(); };
  canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);
  canvas.addEventListener('pointerleave', () => { if (hot && !drag) { hot = false; canvas.classList.remove('is-hot'); redraw(); } });

  root.dial = (k, v) => { if (k) { params()[k] = v; touch(); } return { mode, light, ...params() }; }; // (for the console and the tests)
  mode = +(radios.find((r) => r.checked) || { value: 2 }).value === 3 ? 3 : 2;
  build(); root.classList.add('is-live');
  new ResizeObserver(redraw).observe(stage);
  redraw();
})();
