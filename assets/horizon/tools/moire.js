/* Moiré and supermoiré on the software page: two or three honeycomb flakes drawn one over another, and the dials that
   set how they beat (after Jiaqi Cai's "Graphene Moiré"). As it opens, every layer is drawn in the same dark line on a
   grey flake, so the pattern is all there is to see, and the one colour marks one period; the colours are the
   visitor's to change. The picture is redrawn only when something changes. */
(() => {
  'use strict';
  const root = document.querySelector('[data-moire]'); if (!root) return;
  const canvas = root.querySelector('canvas'), ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx || !window.DOMMatrix || !window.ResizeObserver) return;
  const stage = canvas.parentElement, dialBox = root.querySelector('.mt-dials'), radios = [...root.querySelectorAll('input[name="mt-mode"]')];
  const el = (name) => root.querySelector(`[data-mt="${name}"]`);
  const INK = '12,18,24', TAU = Math.PI * 2, RAD = Math.PI / 180, KNOB = 18; // (KNOB: the width of a dial's knob, as in tools.css)
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* The colours. lines: the bonds of each layer, bottom first; flake: the lit sheet under them; bg: the ground behind
     the flakes ('' leaves the panel's own shading); mark: the period mark; split: a line colour for each layer. */
  const HEX = /^#[0-9a-f]{6}$/i, STORE = 'horizon-moire-colours', PANEL = '#0e151c';
  const PRESETS = {
    Slate: { lines: ['#0c1218', '#0c1218', '#0c1218'], flake: '#aab8c8', bg: '', mark: '#6fe3ff', split: false },
    Paper: { lines: ['#15181c', '#15181c', '#15181c'], flake: '#ffffff', bg: '#ffffff', mark: '#0066cc', split: false },
    Night: { lines: ['#aab8c8', '#aab8c8', '#aab8c8'], flake: '#121a22', bg: '', mark: '#6fe3ff', split: false },
    Layers: { lines: ['#2b5c8a', '#b5483a', '#3d7a57'], flake: '#ffffff', bg: '#ffffff', mark: '#15181c', split: true },
  };
  const copy = (c) => ({ lines: c.lines.map((v) => v.toLowerCase()), flake: c.flake.toLowerCase(), bg: c.bg.toLowerCase(), mark: c.mark.toLowerCase(), split: !!c.split });
  const valid = (c) => !!c && Array.isArray(c.lines) && c.lines.length === 3 && c.lines.every((v) => HEX.test(v)) && HEX.test(c.flake) && HEX.test(c.mark) && (c.bg === '' || HEX.test(c.bg));
  let C = copy(PRESETS.Slate);
  // (a visitor's own colours are kept in this browser)
  try { const kept = JSON.parse(localStorage.getItem(STORE)); if (valid(kept)) C = copy(kept); } catch (err) { /* no storage, or nothing kept */ }
  const keep = () => { try { localStorage.setItem(STORE, JSON.stringify(C)); } catch (err) { /* a private window */ } };
  const lum = (hex) => { const n = parseInt(hex.slice(1), 16); return (.2126 * (n >> 16) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255; };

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
  // where each view starts. fit: the lattice constant as a share of the flake's radius, so that a phone shows the same
  // picture as a wide screen; it holds until the zoom is set by hand
  const start = (m) => m === 2 ? { th: 3, mis: 3.93, fit: 1 / 34, lw: .2 } : { t1: 8, t2: 8, mis: 0, fit: 1 / 92, lw: .18 };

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
    const im = g.getImageData(0, 0, W, H), d = im.data, mid = new Float32Array(W * H), line = new Float32Array(Math.max(W, H) + 8);
    const [k0, k1, k2, k3, k4] = SOFT.slice(4), blur = (i) => k0 * line[i + 4] + k1 * (line[i + 3] + line[i + 5]) + k2 * (line[i + 2] + line[i + 6]) + k3 * (line[i + 1] + line[i + 7]) + k4 * (line[i] + line[i + 8]);
    for (let y = 0; y < H; y++) { const o = y * W; for (let x = -4; x < W + 4; x++) line[x + 4] = d[(o + (x + W) % W) * 4 + 3]; for (let x = 0; x < W; x++) mid[o + x] = blur(x); }
    for (let x = 0; x < W; x++) { for (let y = -4; y < H + 4; y++) line[y + 4] = mid[(y + H) % H * W + x]; for (let y = 0; y < H; y++) { const i = (y * W + x) * 4; d[i] = d[i + 1] = d[i + 2] = 0; d[i + 3] = blur(y) + .5; } }
    const mask = document.createElement('canvas'); mask.width = W; mask.height = H; mask.getContext('2d').putImageData(im, 0, 0);
    return { mask, sx: n * a / W, sy: n * h / H, inks: new Map() };
  };
  // the tile in one colour, as a fill: the bonds are its shape, and the colour is poured into them
  const ink = (t, colour) => {
    let fill = t.inks.get(colour); if (fill) return fill;
    const cv = document.createElement('canvas'); cv.width = t.mask.width; cv.height = t.mask.height;
    const g = cv.getContext('2d'); g.drawImage(t.mask, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = colour; g.fillRect(0, 0, cv.width, cv.height);
    fill = ctx.createPattern(cv, 'repeat'); fill.setTransform(new DOMMatrix().scale(t.sx, t.sy));
    t.inks.set(colour, fill); if (t.inks.size > 6) t.inks.delete(t.inks.keys().next().value);
    return fill;
  };
  const hex = (r) => { ctx.beginPath(); for (let k = 0; k < 6; k++) { const t = k * Math.PI / 3; k ? ctx.lineTo(r * Math.cos(t), r * Math.sin(t)) : ctx.moveTo(r, 0); } ctx.closePath(); };
  const mark = (x, y) => {
    const line = (c, w) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(x, y); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); };
    const halo = lum(C.mark) > .45 ? `rgba(${INK},.8)` : 'rgba(255,255,255,.9)'; // (a rim that sets the mark off from whatever is under it)
    line(halo, 5.4); line(C.mark, 2.2);
    [[0, 0], [x, y]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 4.2, 0, TAU); ctx.fillStyle = C.mark; ctx.fill(); ctx.strokeStyle = halo; ctx.lineWidth = 1.4; ctx.stroke(); });
  };

  let mode = 2, P = {}, R = 0, top = 0, hot = false, drag = null, queued = false, widgets = [], light = false, slow = 0, moved = -1e9, settle = 0;
  const tiles = new Map(); // the last few lattices drawn, by size and line width
  /* A setting has an address, which Copy link gives: ?moire= the number of layers, then the dials in their order. The zoom
     is written against the size of the flake, so that the picture is the same on another screen; the colours are added
     when they are not the ones the page opens with. */
  const SIZE = { th: [0, 30], t1: [0, 15], t2: [-15, 15], mis: [0, 8], a: [0, 1], lw: [.05, .35] };
  const shared = (() => {
    const [m, ...v] = (new URLSearchParams(location.search).get('moire') || '').split('_').map(Number);
    if (!ORDER[m] || v.length !== ORDER[m].length || !v.every(isFinite)) return null;
    return { m, p: Object.fromEntries(ORDER[m].map((k, i) => [k, clamp(v[i], ...SIZE[k])])) };
  })();
  if (shared) { const c = (new URLSearchParams(location.search).get('ink') || '').split('_'), h = (x) => (x ? `#${x}` : ''), d = { lines: c.slice(0, 3).map(h), flake: h(c[3]), bg: h(c[4]), mark: h(c[5]), split: c[6] === '1' }; if (c.length === 7 && valid(d)) C = copy(d); else C = copy(PRESETS.Slate); }
  const address = () => {
    const p = params(), at = new URL(location.pathname, location.origin), num = (x, n) => String(+x.toFixed(n));
    at.search = `moire=${[mode, ...ORDER[mode].map((k) => (k === 'a' ? num(p.fit || p.a / R, 5) : num(p[k], 3)))].join('_')}`;
    if (JSON.stringify(C) !== JSON.stringify(copy(PRESETS.Slate))) at.search += `&ink=${[...C.lines, C.flake, C.bg, C.mark].map((x) => x.slice(1)).join('_')}_${C.split ? 1 : 0}`;
    at.hash = 'moire'; return at.href;
  };
  const params = () => P[mode] || (P[mode] = shared && shared.m === mode ? { ...shared.p, fit: shared.p.a } : start(mode));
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
      // the lit part of the track runs from where the dial starts to the middle of the knob; at either end of the track it runs to the very end
      const at0 = (x) => x <= 0 ? '0%' : x >= 1 ? '100%' : `calc(${KNOB / 2}px + ${x.toFixed(4)} * (100% - ${KNOB}px))`;
      input.style.setProperty('--a', at0(Math.min(u, f))); input.style.setProperty('--b', at0(Math.max(u, f)));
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
    const p = params(); if (p.fit) p.a = clamp(p.fit * R, A0, A1);
    const L = layers(mode, p), radii = RADII[mode], b = beats(mode, p);
    top = R * radii[radii.length - 1];
    const key = `${dpr}/${p.a.toFixed(3)}/${p.lw.toFixed(3)}`; let lattice = tiles.get(key);
    if (!lattice) { lattice = tile(dpr, p.a, p.lw); tiles.set(key, lattice); if (tiles.size > 3) tiles.delete(tiles.keys().next().value); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    if (C.bg) { ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h); }
    ctx.translate(w / 2, h / 2);
    // The stack is seen in transmission, like printed films on a light table: the bottom flake is a lit sheet and every
    // layer's bonds are drawn over it, so (with dark bonds) the picture is brightest where the hexagons of all the layers line up.
    hex(R); ctx.fillStyle = C.flake; ctx.fill();
    // (a smaller lattice is the same honeycomb, shrunk and turned)
    L.forEach(([deg, s], i) => { ctx.save(); ctx.rotate(deg * RAD); ctx.scale(s, s); hex(R * radii[i] / s); ctx.fillStyle = ink(lattice, C.lines[C.split ? i : 0]); ctx.fill(); ctx.restore(); });
    if (hot || drag) { ctx.save(); ctx.rotate(L[L.length - 1][0] * RAD); hex(top); ctx.strokeStyle = C.mark; ctx.globalAlpha = .9; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); }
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
      input.addEventListener('input', () => { const p = params(); let v = d.set(input.value / 1000); if (d.marks) v = near(v, d.marks(p, mode), d.by); p[k] = v; if (k === 'a') p.fit = 0; touch(); });
      dialBox.append(row); widgets.push({ k, d, input, out, ticks: [] });
    });
    root.dataset.layers = mode;
  };

  /* The colours: a swatch for the lines (or one for each layer), the flake, the ground and the mark, and a few sets to start from. */
  const swatchBox = el('swatches'), presetBox = el('presets'), splitBox = el('split');
  const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  const tell = () => { // what follows the colours outside the picture: the key beside the reading, and which set is in use
    root.style.setProperty('--mark', C.mark); root.dataset.mark = lum(C.mark) > .45 ? 'light' : 'dark';
    if (presetBox) [...presetBox.children].forEach((b) => b.setAttribute('aria-pressed', same(C, copy(PRESETS[b.textContent]))));
  };
  const swatch = (label, get, set) => {
    const row = document.createElement('label'), input = document.createElement('input'), name = document.createElement('span');
    row.className = 'mt-swatch'; input.type = 'color'; input.value = get(); name.textContent = label; row.append(input, name);
    input.addEventListener('input', () => { set(input.value.toLowerCase()); tell(); touch(); });
    input.addEventListener('change', keep);
    return row;
  };
  const palette = () => {
    if (!swatchBox) return;
    const rows = C.split ? Array.from({ length: mode }, (_, i) => swatch(`Layer ${i + 1}`, () => C.lines[i], (v) => { C.lines[i] = v; })) : [swatch('Lines', () => C.lines[0], (v) => { C.lines = [v, v, v]; })];
    rows.push(swatch('Flake', () => C.flake, (v) => { C.flake = v; }), swatch('Background', () => C.bg || PANEL, (v) => { C.bg = v; }), swatch('Marker', () => C.mark, (v) => { C.mark = v; }));
    swatchBox.replaceChildren(...rows); if (splitBox) splitBox.checked = C.split;
    tell();
  };
  if (presetBox) Object.keys(PRESETS).forEach((name) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mt-preset'; b.textContent = name;
    b.addEventListener('click', () => { C = copy(PRESETS[name]); palette(); keep(); redraw(); });
    presetBox.append(b);
  });
  if (splitBox) splitBox.addEventListener('change', () => { C.split = splitBox.checked; if (!C.split) C.lines = [C.lines[0], C.lines[0], C.lines[0]]; palette(); keep(); redraw(); });

  radios.forEach((r) => r.addEventListener('change', () => { if (!r.checked) return; mode = +r.value; build(); palette(); redraw(); }));
  const reset = el('reset'); if (reset) reset.addEventListener('click', () => { P[mode] = start(mode); redraw(); });

  const link = el('link'); if (link) link.addEventListener('click', async () => {
    const text = address(); let done = true;
    try { await navigator.clipboard.writeText(text); }
    catch (err) { const t = document.createElement('textarea'); t.value = text; root.append(t); t.select(); done = document.execCommand('copy'); t.remove(); }
    link.textContent = done ? 'Link copied' : 'Copy failed'; clearTimeout(link.back); link.back = setTimeout(() => { link.textContent = 'Copy link'; }, 1800);
  });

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

  root.dial = (k, v) => { if (k) { params()[k] = v; if (k === 'a') params().fit = 0; touch(); } return { mode, light, ...params(), colours: C }; }; // (for the console and the tests)
  root.address = address;
  if (shared) radios.forEach((r) => { r.checked = +r.value === shared.m; });
  mode = +(radios.find((r) => r.checked) || { value: 2 }).value === 3 ? 3 : 2;
  build(); palette(); root.classList.add('is-live');
  // (beside the picture the colours start folded away where the window is too short to show them with everything else)
  const fold = root.querySelector('.mt-colours'); if (fold && matchMedia('(min-width: 901px)').matches && innerHeight < 860) fold.open = false;
  new ResizeObserver(redraw).observe(stage);
  redraw();
})();
