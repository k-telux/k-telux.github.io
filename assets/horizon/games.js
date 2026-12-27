/* Small physics games on the research cards. A card shows a still frame of its game and a Play button; pressing it
   opens the bench, a dialog with the game at full size, a line on how to play and a line on the physics behind it.
   A game runs only while its bench is open. The SVG line drawings stay underneath as the fallback (no JavaScript). */
(() => {
  'use strict';
  const thumbs = [...document.querySelectorAll('.project-thumb[data-game]')];
  if (!thumbs.length || !window.HTMLDialogElement || !document.createElement('canvas').getContext) return;

  const W = 320, H = 160, TAU = Math.PI * 2; // every game draws in a 320 × 160 space
  const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif', MONO = 'ui-monospace, Consolas, monospace';
  const CY = '111,227,255', VI = '180,140,255', CO = '255,111,125', WH = '255,255,255', GD = '255,214,120', INK = '12,18,24';
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rgba = (c, a = 1) => `rgba(${c},${clamp(a).toFixed(3)})`;
  const gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += Math.random(); return (u - 3) / Math.SQRT1_2; }; // unit variance
  const erf = (x) => { const t = 1 / (1 + .3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };

  // soft glows are drawn once per colour and stamped
  const sprites = {};
  const glow = (ctx, x, y, r, c, a = 1) => {
    if (a <= .01) return;
    let sp = sprites[c];
    if (!sp) { sp = sprites[c] = document.createElement('canvas'); sp.width = sp.height = 64; const g = sp.getContext('2d'), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, rgba(c, 1)); rg.addColorStop(.2, rgba(c, .9)); rg.addColorStop(.45, rgba(c, .25)); rg.addColorStop(1, rgba(c, 0)); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); }
    ctx.globalAlpha = clamp(a); ctx.drawImage(sp, x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1;
  };
  // BIG: the picture is small (a phone held upright, a card). No letter is then drawn under 8.6 units, about 10 px on a
  // phone, and big(a, b) picks the shorter wording a where the full one, b, would no longer fit.
  let BIG = false;
  const big = (a, b) => (BIG ? a : b);
  const text = (ctx, str, x, y, o = {}) => { ctx.font = `${o.w || 500} ${BIG ? Math.max(8.6, o.s || 7.5) : o.s || 7.5}px ${o.mono ? MONO : SANS}`; ctx.textAlign = o.al || 'left'; ctx.textBaseline = o.base || 'alphabetic'; ctx.fillStyle = rgba(o.c || WH, o.a ?? .72); ctx.fillText(str, x, y); };
  const seg = (ctx, x0, y0, x1, y1, c = WH, a = .2, w = 1, dash) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = rgba(c, a); ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); };
  const rrect = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const inBox = (s, x, y, w, h) => s.inside && s.x >= x && s.x <= x + w && s.y >= y && s.y <= y + h;
  // a pill button; `on` marks the chosen one of a set
  const button = (s, ctx, x, y, w, h, label, c = WH, on = false) => { const hot = inBox(s, x, y, w, h); rrect(ctx, x, y, w, h, h / 2); ctx.fillStyle = rgba(c, on ? .9 : hot ? .22 : .08); ctx.fill(); ctx.strokeStyle = rgba(c, on || hot ? .9 : .4); ctx.lineWidth = 1; ctx.stroke(); text(ctx, label, x + w / 2, y + h / 2 + .5, { al: 'center', base: 'middle', s: 7.5, w: 600, c: on ? INK : c, a: on || hot ? 1 : .8 }); return hot; };
  const say = (s, msg, c = CY, life = 1.8, after = null) => { s.msg = msg; s.msgC = c; s.msgT = 0; s.msgLife = life; s.after = after; };
  const burst = (s, x, y, n, c) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 30 + 70 * Math.random(); s.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: .5 + .5 * Math.random(), c }); } };
  // sparks, and the one-line verdict along the top edge, clear of what the game has to show
  const overlay = (s, ctx, dt) => {
    for (let i = s.fx.length - 1; i >= 0; i--) { const p = s.fx[i]; p.t += dt; if (p.t > p.life) { s.fx.splice(i, 1); continue; } p.vx *= 1 - 3 * dt; p.vy *= 1 - 3 * dt; p.x += p.vx * dt; p.y += p.vy * dt; glow(ctx, p.x, p.y, 3.5, p.c, 1 - p.t / p.life); }
    if (!s.msg) return;
    s.msgT += dt;
    const a = clamp(Math.min(s.msgT * 6, (s.msgLife - s.msgT) * 4));
    ctx.font = `600 9.5px ${SANS}`; const w = ctx.measureText(s.msg).width + 26;
    rrect(ctx, W / 2 - w / 2, 3, w, 21, 10.5); ctx.fillStyle = `rgba(8,12,17,${.92 * a})`; ctx.fill(); ctx.strokeStyle = rgba(s.msgC, .7 * a); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, s.msg, W / 2, 14, { al: 'center', base: 'middle', s: 9.5, w: 600, c: s.msgC, a });
    if (s.msgT >= s.msgLife) { const f = s.after; s.msg = null; s.after = null; if (f) f(); }
  };

  /* A game: title, how (one line on the controls), physics (what it shows; a game marked quiet shows neither), init(s) and draw(s, ctx, dt), which runs
     one frame. s.x / s.y is the pointer, s.inside whether it is on the drawing, s.down while pressed, s.key while
     that is done with the space bar, s.pressed = { x, y } for the frame of a press and s.released for the frame of a release.
     A game writes its score line to s.stat. demo(s) may set up a more telling still frame for the card (s.poster). */
  const games = {
    /* ---------- hbt: which source is the single-photon emitter (Hanbury Brown–Twiss) ---------- */
    hbt: {
      title: 'One at a time',
      how: 'Rest the pointer on a source to fire pulses (hold, on a touch screen). Press ✓ beside the one you believe is a single emitter.',
      physics: 'The Hanbury Brown–Twiss test. One photon cannot split at a beamsplitter, so a single emitter never makes both detectors click: g⁽²⁾(0) = 0. Only 60% of the photons are collected, so “no coincidence yet” is not proof, and how long to keep measuring is your call.',
      demo(s) { s.x = 64; s.y = s.src[0].y; s.inside = true; },
      init(s) { this.round(s); },
      round(s) {
        const n = [1, 2, 3].sort(() => Math.random() - .5);
        s.eta = .6;
        s.src = n.map((k, i) => ({ n: k, y: 42 + i * 38, pulses: 0, n1: 0, n2: 0, n12: 0, both: 0, flash: 0 }));
        s.ph = []; s.ev = []; s.fire = 0; s.pulses = 0; s.d1 = 0; s.d2 = 0; s.link = 0; s.done = false; s.reveal = false;
      },
      draw(s, ctx, dt) {
        const SX = 64, BX = 176, BY = 80, D1 = [278, 80], D2 = [176, 30], names = 'ABC';
        let hot = -1, claim = -1;
        if (s.inside) s.src.forEach((q, i) => { if (Math.hypot(s.x - SX, s.y - q.y) < 16) hot = i; if (Math.hypot(s.x - 26, s.y - q.y) < 12) claim = i; });
        s.fire -= dt;
        if (!s.done && hot >= 0 && s.fire <= 0) {
          const q = s.src[hot]; let a = 0, b = 0;
          s.fire = .2; q.pulses++; s.pulses++; q.flash = 1;
          for (let e = 0; e < q.n; e++) if (Math.random() < .75) { const to = Math.random() < .5 ? 1 : 2, seen = Math.random() < s.eta; s.ph.push({ y0: q.y, to, u: 0, seen }); if (seen) to === 1 ? a++ : b++; }
          s.ev.push({ t: .42, q, a, b });
        }
        if (s.pressed && claim >= 0 && !s.done) {
          const q = s.src[claim]; s.done = true; s.reveal = true;
          if (q.n === 1) {
            const par = Math.ceil(5 / ((.75 * s.eta) ** 2 / 2)), stars = s.pulses <= par ? '★★★' : s.pulses <= 2 * par ? '★★' : '★';
            burst(s, SX, q.y, 26, CY); say(s, `single emitter ✓  ${s.pulses} pulses ${stars}`, CY, 2.2, () => this.round(s));
          } else say(s, `✗ ${names[claim]} hides ${q.n} emitters`, CO, 2.4, () => this.round(s));
        }
        for (let i = s.ev.length - 1; i >= 0; i--) { const e = s.ev[i]; if ((e.t -= dt) > 0) continue; s.ev.splice(i, 1); e.q.n1 += e.a; e.q.n2 += e.b; e.q.n12 += e.a * e.b; if (e.a) s.d1 = 1; if (e.b) s.d2 = 1; if (e.a && e.b) { e.q.both++; s.link = 1; } }
        s.stat = `collection ${Math.round(s.eta * 100)}%  ·  ${s.pulses} pulses`;
        // optics
        s.src.forEach((q) => seg(ctx, SX + 9, q.y, BX, BY, WH, .1));
        seg(ctx, BX, BY, D1[0] - 8, D1[1], WH, .1); seg(ctx, BX, BY, D2[0], D2[1] + 8, WH, .1);
        ctx.save(); ctx.translate(BX, BY); ctx.rotate(Math.PI / 4); ctx.strokeStyle = rgba(WH, .5); ctx.lineWidth = 1; ctx.strokeRect(-7, -7, 14, 14); ctx.restore();
        seg(ctx, BX - 9, BY + 9, BX + 9, BY - 9, CY, .7, 1.2);
        text(ctx, '50 : 50', BX + 13, BY + 17, { s: 6.5, a: .45 });
        [[D1, s.d1, 'D1', 0], [D2, s.d2, 'D2', -Math.PI / 2]].forEach(([p, f, name, rot]) => {
          ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.beginPath(); ctx.arc(0, 0, 8, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = rgba(WH, .1 + .5 * f); ctx.fill(); ctx.strokeStyle = rgba(WH, .6); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
          glow(ctx, p[0], p[1], 16, CY, f); text(ctx, name, p[0] + (rot ? -22 : 12), p[1] + (rot ? 2 : 3), { s: 7, a: .7, w: 600 });
        });
        s.d1 = Math.max(0, s.d1 - dt * 5); s.d2 = Math.max(0, s.d2 - dt * 5);
        if (s.link > 0) { ctx.beginPath(); ctx.moveTo(D2[0] + 8, D2[1]); ctx.quadraticCurveTo(D1[0], D2[1], D1[0], D1[1] - 9); ctx.strokeStyle = rgba(CO, s.link); ctx.lineWidth = 1.4; ctx.stroke(); text(ctx, 'both clicked', D1[0] - 4, D2[1] + 2, { s: 7, c: CO, a: s.link, al: 'right', w: 600 }); s.link = Math.max(0, s.link - dt * 1.6); }
        // photons
        ctx.globalCompositeOperation = 'lighter';
        for (let i = s.ph.length - 1; i >= 0; i--) {
          const p = s.ph[i]; p.u += dt / .42; if (p.u >= 1) { s.ph.splice(i, 1); continue; }
          const d = p.to === 1 ? D1 : D2, k = p.u < .55 ? p.u / .55 : (p.u - .55) / .45;
          const x = p.u < .55 ? lerp(SX + 9, BX, k) : lerp(BX, d[0], k), y = p.u < .55 ? lerp(p.y0, BY, k) : lerp(BY, d[1], k);
          glow(ctx, x, y, 5, p.seen ? WH : VI, p.seen ? 1 : .55 * (1 - p.u));
        }
        ctx.globalCompositeOperation = 'source-over';
        // sources and the claim buttons
        s.src.forEach((q, i) => {
          q.flash = Math.max(0, q.flash - dt * 6);
          glow(ctx, SX, q.y, 13 + 5 * q.flash, VI, .55 + .45 * q.flash);
          ctx.beginPath(); ctx.arc(SX, q.y, 7, 0, TAU); ctx.fillStyle = rgba('20,30,40', 1); ctx.fill(); ctx.strokeStyle = rgba(hot === i ? CY : WH, hot === i ? 1 : .55); ctx.lineWidth = 1.2; ctx.stroke();
          text(ctx, names[i], SX, q.y + .5, { al: 'center', base: 'middle', s: 7.5, w: 700, a: .95 });
          if (s.reveal) for (let e = 0; e < q.n; e++) glow(ctx, SX + (e - (q.n - 1) / 2) * 7, q.y + 14, 4, q.n === 1 ? CY : CO, 1);
          const hc = claim === i;
          ctx.beginPath(); ctx.arc(26, q.y, 8.5, 0, TAU); ctx.fillStyle = rgba(CY, hc ? .25 : .06); ctx.fill(); ctx.strokeStyle = rgba(CY, hc ? 1 : .45); ctx.lineWidth = 1; ctx.stroke();
          text(ctx, '✓', 26, q.y + .5, { al: 'center', base: 'middle', s: 8.5, w: 700, c: CY, a: hc ? 1 : .7 });
        });
        // tallies
        const tx = 204, ty = 112;
        text(ctx, 'pulses', tx + 36, ty, { s: 6.5, a: .45, al: 'right' }); text(ctx, 'both', tx + 62, ty, { s: 6.5, a: .45, al: 'right' }); text(ctx, 'g⁽²⁾(0)', tx + 104, ty, { s: 6.5, a: .45, al: 'right' });
        s.src.forEach((q, i) => {
          const y = ty + 12 + i * 12, c = q.both ? CO : q.pulses ? CY : WH, g2 = q.n1 && q.n2 ? (q.n12 * q.pulses / (q.n1 * q.n2)).toFixed(2) : '–'; // ⟨n₁n₂⟩ / ⟨n₁⟩⟨n₂⟩, which settles at 1 − 1/N for N emitters
          text(ctx, names[i], tx, y, { s: 7.5, w: 700, c, a: .9 }); text(ctx, String(q.pulses), tx + 36, y, { s: 7.5, al: 'right', mono: true, c, a: .85 });
          text(ctx, String(q.both), tx + 62, y, { s: 7.5, al: 'right', mono: true, c, a: .85 }); text(ctx, g2, tx + 104, y, { s: 7.5, al: 'right', mono: true, c, a: .85 });
        });
      },
    },

    /* ---------- strain: a piezo array with crosstalk — bring five emitters to one wavelength ---------- */
    strain: {
      title: 'Strain array',
      how: 'Press + or − under a piezo. Each one also lifts its neighbours; bring all five lines into the target window in as few steps as you can.',
      physics: 'Tensile strain red-shifts an emitter in a 2D material. The membrane is one continuous sheet, so the actuators cross-talk and the emitters cannot be tuned one at a time: you are solving a small set of linear equations by hand.',
      init(s) { this.round(s); },
      lift(a, i) { return 2 * a[i] + (a[i - 1] || 0) + (a[i + 1] || 0); }, // an actuator strains its own site twice as much as each neighbour
      round(s) {
        let sum; do { s.sol = Array.from({ length: 5 }, () => Math.floor(Math.random() * 4)); sum = s.sol.reduce((a, b) => a + b, 0); } while (sum < 5 || sum > 9);
        s.need = s.sol.map((_, i) => this.lift(s.sol, i)); s.a = [0, 0, 0, 0, 0]; s.h = [0, 0, 0, 0, 0]; s.steps = 0; s.par = sum; s.done = false;
      },
      draw(s, ctx, dt) {
        const PX = (i) => 52 + i * 54, base = 130, XT = 262, U = 14;
        const res = s.need.map((d, i) => d - this.lift(s.a, i));
        let hot = null;
        if (s.inside) for (let i = 0; i < 5; i++) for (const d of [-1, 1]) if (Math.hypot(s.x - (PX(i) + d * 11), s.y - 146) < 8.5) hot = { i, d };
        if (s.pressed && hot && !s.done) { const v = s.a[hot.i] + hot.d; if (v >= 0 && v <= 5) { s.a[hot.i] = v; s.steps++; } }
        if (!s.done && res.every((r) => r === 0)) { s.done = true; for (let i = 0; i < 5; i++) burst(s, PX(i), base - 40, 8, CY); say(s, `all five in tune ✓  ${s.steps} steps (fewest ${s.par})`, CY, 2.6, () => this.round(s)); }
        s.stat = `steps ${s.steps}  ·  fewest ${s.par}`;
        // spectrum: one line per emitter, the target window on the right
        seg(ctx, 20, 46, 300, 46, WH, .25); text(ctx, 'wavelength →', 20, 55, { s: 6, a: .4 });
        ctx.fillStyle = rgba(GD, .16); ctx.fillRect(XT - 6, 29, 12, 17); ctx.strokeStyle = rgba(GD, .8); ctx.lineWidth = 1; ctx.strokeRect(XT - 6, 29, 12, 17); text(ctx, 'target', XT, 55, { s: 6.5, al: 'center', c: GD, a: .9 });
        const LX = (r) => clamp(XT - r * U, 24, 298), tone = (r) => (r === 0 ? CY : r > 0 ? VI : CO);
        // lines that share a place are numbered side by side above it
        res.forEach((r, i) => { const x = LX(r), same = res.flatMap((v, k) => (LX(v) === x ? [k] : [])), j = same.indexOf(i) - (same.length - 1) / 2; seg(ctx, x + j * 1.6, 29, x + j * 1.6, 46, tone(r), .95, 1.6); text(ctx, String(i + 1), x + j * big(6.2, 5.2), 25.5, { s: 6.5, al: 'center', w: 700, c: tone(r), a: 1 }); });
        // membrane over the pillars
        for (let i = 0; i < 5; i++) s.h[i] = lerp(s.h[i], 8 + 5.2 * s.a[i] + 2.6 * ((s.a[i - 1] || 0) + (s.a[i + 1] || 0)), Math.min(1, dt * 10));
        const pts = [[14, base - 8], ...s.h.map((h, i) => [PX(i), base - h]), [306, base - 8]];
        ctx.beginPath(); pts.forEach(([x, y], k) => { if (!k) { ctx.moveTo(x, y); return; } const [px, py] = pts[k - 1]; for (let t = 1; t <= 12; t++) { const u = t / 12, e = (1 - Math.cos(Math.PI * u)) / 2; ctx.lineTo(lerp(px, x, u), lerp(py, y, e)); } }); ctx.strokeStyle = rgba(VI, .9); ctx.lineWidth = 1.6; ctx.stroke();
        seg(ctx, 14, base, 306, base, WH, .3);
        for (let i = 0; i < 5; i++) {
          const x = PX(i), ph = 6 + 5.2 * s.a[i], ym = base - s.h[i], r = res[i];
          ctx.fillStyle = rgba(WH, .16); ctx.fillRect(x - 8, base - ph, 16, ph); ctx.strokeStyle = rgba(WH, .45); ctx.lineWidth = 1; ctx.strokeRect(x - 8, base - ph, 16, ph);
          glow(ctx, x, ym - 4, 11, tone(r), .95); text(ctx, String(i + 1), x, ym - 3.5, { al: 'center', base: 'middle', s: 6.5, w: 700, c: '12,18,24', a: 1 });
          text(ctx, r === 0 ? '✓' : r > 0 ? `${r} →` : `← ${-r}`, x, ym - 16, { al: 'center', s: 7.5, w: 700, c: tone(r), a: 1 });
          for (const d of [-1, 1]) { const on = hot && hot.i === i && hot.d === d, can = d > 0 ? s.a[i] < 5 : s.a[i] > 0; ctx.beginPath(); ctx.arc(x + d * 11, 146, 7, 0, TAU); ctx.fillStyle = rgba(WH, on ? .25 : .07); ctx.fill(); ctx.strokeStyle = rgba(on ? CY : WH, can ? (on ? 1 : .5) : .15); ctx.lineWidth = 1; ctx.stroke(); text(ctx, d > 0 ? '+' : '−', x + d * 11, 146.5, { al: 'center', base: 'middle', s: 9, w: 700, a: can ? .95 : .25 }); }
        }
      },
    },

    /* ---------- moire: two honeycomb flakes and the dials that set their beat pattern (a display, not a game; after Jiaqi Cai's "Graphene Moiré") ---------- */
    moire: {
      title: 'Dial the moiré',
      quiet: true, // nothing is written under the picture, and the bench takes the room the words would have had
      how: 'Drag a slider, or drag the flake itself to twist it finely. Replay lays the top layer down at 30° and turns it into register.', // (read out, not shown)
      CX: 82, CY: 80, R: 78, RT: 70, SWEEP: 2.6,
      LINE: '170,184,200', // both layers are drawn in this one grey: the pattern is all there is to see
      // mismatches that name a real pair: percent, name, lattice constant of the larger (bottom) layer in nm
      PAIRS: [[0, 'two WSe₂ layers', .3282], [1.72, 'graphene on hBN', .2504], [3.93, 'WS₂ on WSe₂', .3282]],
      // the dials: where a value sits on its track (get), the value at a place on the track (set), and how it reads
      SL: [
        { k: 'th', label: 'twist', get: (v) => Math.sqrt(v / 30), set: (u) => 30 * u * u, fmt: (v) => `${v.toFixed(2)}°` }, // (the small angles get most of the track)
        { k: 'mis', label: 'lattice mismatch', get: (v) => v / 8, set: (u) => 8 * u, fmt: (v) => `${v.toFixed(2)}%` },
        { k: 'a', label: 'zoom', get: (v) => Math.log(v / 1.6) / Math.log(4), set: (u) => 1.6 * 4 ** u, fmt: (v) => `${(v / 2.4).toFixed(1)}×` },
        { k: 'lw', label: 'line width', get: (v) => (v - .05) / .3, set: (u) => .05 + .3 * u, fmt: (v) => `${v.toFixed(2)} a` },
      ],
      // s.a: the lattice constant of the bottom layer in drawing units; s.lw: the width of a bond as a share of it
      init(s) { s.th = 30; s.mis = 3.93; s.a = 2.4; s.lw = .2; s.intro = 0; s.grab = null; },
      demo(s) { s.intro = this.SWEEP; s.th = 4.2; s.a = 3.6; s.lw = .22; },
      // The two vectors of the moiré lattice: the points where the lattices fall back into step.
      // A point r of the top layer sits over M⁻¹r of the bottom one, so they agree again where (1 − M⁻¹) r is a lattice vector.
      vectors(deg, a, ratio) {
        const t = deg * Math.PI / 180, c = Math.cos(t) / ratio, n = Math.sin(t) / ratio, p = 1 - c, det = p * p + n * n; if (det < 1e-9) return null;
        const inv = (x, y) => [(p * x + n * y) / det, (-n * x + p * y) / det];
        return [inv(a, 0), inv(a / 2, a * .866)];
      },
      // The honeycomb as a tile that repeats: n × n of its rectangular cells (a wide, √3 a tall), at the size of the screen.
      // A tile is a few bonds, so it is redrawn at once when a dial moves; a flake is filled with it.
      tile(scale, a, lw) {
        const h = a * Math.sqrt(3), n = Math.max(1, Math.ceil(48 / (a * scale))), r = a / Math.sqrt(3), cv = document.createElement('canvas');
        cv.width = Math.round(n * a * scale); cv.height = Math.round(n * h * scale);
        const g = cv.getContext('2d'), vx = [0, 1, 2, 3].map((k) => r * Math.cos(Math.PI / 6 + k * Math.PI / 3)), vy = [0, 1, 2, 3].map((k) => -r * Math.sin(Math.PI / 6 + k * Math.PI / 3));
        g.scale(cv.width / (n * a), cv.height / (n * h)); g.strokeStyle = rgba(this.LINE, 1); g.lineWidth = Math.max(a * lw, .7 / scale); g.lineJoin = 'round'; g.beginPath();
        // three sides of every hexagon are all the bonds, each once; a hexagon is centred on the corner of the tile
        for (let j = -1; j <= 2 * n + 1; j++) for (let i = -1; i <= n + 1; i++) { const x = (i + (j & 1) * .5) * a, y = j * h / 2; g.moveTo(x + vx[0], y + vy[0]); for (let k = 1; k < 4; k++) g.lineTo(x + vx[k], y + vy[k]); }
        g.stroke(); return { cv, w: n * a, h: n * h };
      },
      draw(s, ctx, dt) {
        const { CX, CY: CYc, R, RT, SWEEP, SL, PAIRS } = this, S0 = 180, S1 = 306, TY = (i) => 64 + i * 22;
        const inView = s.inside && Math.hypot(s.x - CX, s.y - CYc) < RT, replay = inBox(s, 246, 140, 60, 16);
        let over = null; if (s.inside && s.x > S0 - 8 && s.x < S1 + 8) SL.forEach((q, i) => { if (Math.abs(s.y - TY(i)) < 9) over = q.k; });
        // the flake is laid down at 30° and turned into register: the pattern grows out of nothing on the way
        if (s.pressed) { if (replay) { s.intro = 0; s.grab = null; } else { s.intro = SWEEP; s.grab = over || (inView ? 'view' : null); s.px = s.x; } }
        if (!s.down) s.grab = null;
        if (s.intro < SWEEP) { s.intro += dt; s.th = 30 * (1 - clamp(s.intro / SWEEP)) ** 3; }
        const held = SL.find((q) => q.k === s.grab);
        if (held) { let v = held.set(clamp((s.x - S0) / (S1 - S0))); if (held.k === 'mis') PAIRS.forEach((p) => { if (Math.abs(v - p[0]) < .15) v = p[0]; }); s[held.k] = v; }
        if (s.grab === 'view') { s.th = clamp(s.th + (s.x - s.px) * .03, 0, 30); s.px = s.x; } // geared down: the flake is the fine control
        const ratio = 1 - s.mis / 100, rad = s.th * Math.PI / 180, v = this.vectors(s.th, s.a, ratio), per = v ? Math.hypot(v[0][0], v[0][1]) : Infinity;
        const cells = per / s.a, pair = PAIRS.find((p) => p[0] === s.mis), nm = cells * (pair ? pair[2] : .33);
        // the two flakes
        const m = ctx.getTransform(), scale = Math.min(6, Math.hypot(m.a, m.b)), built = `${scale.toFixed(2)}/${s.a.toFixed(3)}/${s.lw.toFixed(3)}`;
        if (s.built !== built) { s.built = built; s.lattice = this.tile(scale, s.a, s.lw); }
        const hex = (r) => { ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; k ? ctx.lineTo(r * Math.cos(a), r * Math.sin(a)) : ctx.moveTo(r, 0); } ctx.closePath(); };
        const lay = (r) => { const q = s.lattice, p = ctx.createPattern(q.cv, 'repeat'); if (p.setTransform) p.setTransform(new DOMMatrix().scale(q.w / q.cv.width, q.h / q.cv.height)); hex(r); ctx.fillStyle = p; ctx.fill(); };
        ctx.save(); ctx.translate(CX, CYc);
        hex(R); ctx.fillStyle = rgba(WH, .03); ctx.fill(); lay(R);
        // the smaller lattice is the same honeycomb, shrunk and turned; it is drawn over the other, not added to it, so that the flake is darker where bonds cover bonds
        ctx.save(); ctx.rotate(rad); ctx.scale(ratio, ratio); lay(RT / ratio); ctx.restore();
        hex(R); ctx.strokeStyle = rgba(WH, .3); ctx.lineWidth = .7; ctx.stroke();
        ctx.rotate(rad); hex(RT); ctx.strokeStyle = rgba(WH, inView || s.grab === 'view' ? .95 : .55); ctx.lineWidth = .8; ctx.stroke(); ctx.rotate(-rad);
        // one period, from the cell at the centre to its neighbour: the only colour in the picture
        const mark = (x0, y0, x1, y1) => { seg(ctx, x0, y0, x1, y1, INK, .7, 2.6); seg(ctx, x0, y0, x1, y1, CY, 1, 1.1); [[x0, y0], [x1, y1]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 1.9, 0, TAU); ctx.fillStyle = rgba(CY, 1); ctx.fill(); ctx.strokeStyle = rgba(INK, .8); ctx.lineWidth = .6; ctx.stroke(); }); };
        if (v && per > 7 && per < RT * .866) mark(0, 0, v[0][0], v[0][1]);
        ctx.restore();
        // the reading
        mark(S0 + 2, 11.5, S0 + 12, 11.5); text(ctx, 'moiré period', S0 + 18, 14, { s: 7, a: .6 });
        text(ctx, cells > 999 ? '∞' : `${cells.toFixed(cells < 100 ? 1 : 0)} a`, S0, 33, { s: 15, w: 700, mono: true, a: 1 });
        if (nm < 1000) text(ctx, `${nm.toFixed(nm < 100 ? 1 : 0)} nm`, S1, 33, { s: 9.5, w: 600, al: 'right', mono: true, a: .8 });
        text(ctx, pair ? pair[1] : 'with a = 0.33 nm', S1, 43, { s: 6.5, al: 'right', a: .5 }); text(ctx, big('a: lattice', 'a: lattice constant'), S0, 43, { s: 6.5, a: .4 });
        // the dials
        SL.forEach((q, i) => {
          const y = TY(i), x = S0 + clamp(q.get(s[q.k])) * (S1 - S0), hot = s.grab === q.k || (!s.grab && over === q.k);
          text(ctx, q.label, S0, y - 7, { s: 7, a: .6 }); text(ctx, q.fmt(s[q.k]), S1, y - 7, { s: 8, w: 600, al: 'right', mono: true, a: .95 });
          seg(ctx, S0, y, S1, y, WH, .16, 1.6); seg(ctx, S0, y, x, y, WH, .6, 1.6);
          if (q.k === 'mis') PAIRS.forEach((p) => seg(ctx, S0 + q.get(p[0]) * (S1 - S0), y - 3.5, S0 + q.get(p[0]) * (S1 - S0), y + 3.5, WH, .4));
          ctx.beginPath(); ctx.arc(x, y, hot ? 5.2 : 4.4, 0, TAU); ctx.fillStyle = rgba(hot ? WH : '214,222,230', 1); ctx.fill(); ctx.strokeStyle = rgba(INK, .9); ctx.lineWidth = 1; ctx.stroke();
        });
        button(s, ctx, 246, 140, 60, 16, 'REPLAY', WH);
      },
    },

    /* ---------- polaron: fill the sample with a Bose medium and watch one exciton line become two polarons ---------- */
    polaron: {
      title: 'Dress the exciton',
      how: 'Drag the pump dial to fill the sample with bath excitons. Bring the attractive polaron onto the marker, then press Lock. Within 1 meV counts.',
      physics: 'A probe exciton can bind a particle of the medium around it into a pair that lies lower in energy (18 meV here). In a dense medium the free exciton and the pair mix, as any two coupled levels do: the line splits into an attractive polaron that sinks and brightens, and a repulsive polaron that rises and fades. The coupling grows as the square root of the density.',
      EB: 18, OM: 20, NMAX: 140, LIFE: .55, E0: -36, E1: 18, BOX: [10, 18, 140, 124],
      init(s) { s.streak = 0; s.pump = 0; s.bath = []; s.n = 0; s.cloud = 0; this.round(s); },
      demo(s) { s.pump = .55; s.n = .55 * this.NMAX; s.cloud = 9; s.target = -27.5; const [x, y, w, h] = this.BOX; for (let i = 0; i < s.n; i++) { const near = i < 11, r = 7 + 9 * Math.random(), an = TAU * Math.random(); s.bath.push({ x: near ? x + w / 2 + r * Math.cos(an) : x + w * Math.random(), y: near ? y + h / 2 + r * Math.sin(an) : y + h * Math.random(), age: 1 }); } },
      // two coupled levels: the free exciton at 0 and the bound pair at −EB, mixed by g√n
      levels(n) { const om2 = this.OM ** 2 * clamp(n / this.NMAX, 0, 1.6), h = this.EB / 2, r = Math.sqrt(h * h + om2); return { a: -h - r, r: -h + r, za: .5 * (1 - h / r), zr: .5 * (1 + h / r) }; },
      round(s) { let f; do { f = .15 + .8 * Math.random(); } while (Math.abs(f - s.pump) < .2); s.target = this.levels(f * this.NMAX).a; s.done = false; s.grab = false; },
      draw(s, ctx, dt) {
        const { NMAX, LIFE, E0, E1 } = this, [bx, by, bw, bh] = this.BOX, cx = bx + bw / 2, cy = by + bh / 2, S0 = 176, S1 = 306, SY = 122;
        const onDial = s.inside && Math.abs(s.y - SY) < 9 && s.x > S0 - 8 && s.x < S1 + 8;
        if (s.pressed && !s.done && onDial) s.grab = true;
        if (!s.down) s.grab = false;
        if (s.grab) s.pump = clamp((s.x - S0) / (S1 - S0));
        // the bath: excitons arrive with the pump, live for a moment, and drift toward the probe that attracts them
        if (!s.poster) {
          let born = s.pump * NMAX / LIFE * dt; born = Math.floor(born) + (Math.random() < born % 1 ? 1 : 0);
          for (let i = 0; i < born; i++) s.bath.push({ x: bx + bw * Math.random(), y: by + bh * Math.random(), age: 0 });
          let near = 0;
          for (let i = s.bath.length - 1; i >= 0; i--) {
            const p = s.bath[i]; p.age += dt; if (Math.random() < dt / LIFE) { s.bath.splice(i, 1); continue; }
            const dx = cx - p.x, dy = cy - p.y, r = Math.hypot(dx, dy) || 1, pull = r < 6 ? -40 : 100 * Math.exp(-((r / 30) ** 2));
            p.x = clamp(p.x + (dx / r * pull) * dt + gauss() * Math.sqrt(2 * 18 * dt), bx + 2, bx + bw - 2); p.y = clamp(p.y + (dy / r * pull) * dt + gauss() * Math.sqrt(2 * 18 * dt), by + 2, by + bh - 2);
            if (r < 15) near++;
          }
          s.n += (s.bath.length - s.n) * Math.min(1, dt / .9); s.cloud += (near - s.cloud) * Math.min(1, dt / .3); // (the spectrometer integrates for a moment)
        }
        const L = this.levels(s.n), f = s.n / NMAX, gam = 1.5 + 1.3 * f, mev = (E) => E.toFixed(1).replace('-', '−');
        const lock = !s.done && inBox(s, 246, 135, 60, 18);
        if (s.pressed && lock) {
          const off = Math.abs(L.a - s.target); s.done = true;
          if (off <= 1) { s.streak++; burst(s, cx, cy, 24, CY); say(s, `✓ ${mev(L.a)} meV  ·  it now carries ${Math.round(L.za * 100)}% of the light`, CY, 3, () => this.round(s)); }
          else { s.streak = 0; say(s, `✗ ${mev(L.a)} meV  ·  the marker is at ${mev(s.target)}`, CO, 3, () => this.round(s)); }
        }
        s.stat = `streak ${s.streak}`;
        // the sample
        rrect(ctx, bx, by, bw, bh, 6); ctx.fillStyle = rgba(VI, .03 + .07 * s.pump); ctx.fill(); ctx.strokeStyle = rgba(WH, .16); ctx.lineWidth = 1; ctx.stroke();
        s.bath.forEach((p) => glow(ctx, p.x, p.y, 3.4, CY, .85 * clamp(p.age / .12)));
        glow(ctx, cx, cy, 13 + .9 * Math.min(s.cloud, 18), VI, .5 + .025 * Math.min(s.cloud, 18)); ctx.beginPath(); ctx.arc(cx, cy, 2.8, 0, TAU); ctx.fillStyle = rgba(WH, 1); ctx.fill();
        text(ctx, 'probe exciton', cx, cy - 20, { s: 6.5, al: 'center', a: .7 });
        text(ctx, `bath: ${Math.round(s.n)} excitons in view`, bx, by + bh + 10, { s: 6.5, a: .55 });
        // the spectrum
        const X0 = 170, X1 = 310, base = 94, top = 42, X = (E) => X0 + (E - E0) / (E1 - E0) * (X1 - X0);
        text(ctx, `${big('attractive →', 'put the attractive polaron at')} ${mev(s.target)} meV`, X0, 30, { s: 7, w: 600, c: GD, a: .95 });
        seg(ctx, X0, base, X1, base, WH, .3);
        [-30, -20, -10, 0, 10].forEach((E) => { seg(ctx, X(E), base, X(E), base + 3, WH, .35); text(ctx, E > 0 ? `+${E}` : String(E).replace('-', '−'), X(E), base + 10, { s: 6, al: 'center', a: .45 }); });
        if (!BIG) text(ctx, 'meV', X1, base + 10, { s: 6, al: 'right', a: .45 });
        seg(ctx, X(0), base, X(0), top + 4, WH, .25, 1, [2, 3]); seg(ctx, X(-this.EB), base, X(-this.EB), top + 22, WH, .18, 1, [2, 3]);
        seg(ctx, X(s.target), base + 2, X(s.target), top - 4, GD, .9, 1, [3, 2]); ctx.beginPath(); ctx.moveTo(X(s.target) - 3, top - 7); ctx.lineTo(X(s.target) + 3, top - 7); ctx.lineTo(X(s.target), top - 2.5); ctx.closePath(); ctx.fillStyle = rgba(GD, .95); ctx.fill();
        const Y = (E) => base - (base - top) * (L.za * gam * gam / ((E - L.a) ** 2 + gam * gam) + L.zr * gam * gam / ((E - L.r) ** 2 + gam * gam)) * (1.5 / gam);
        ctx.beginPath(); for (let E = E0; E <= E1; E += .4) { E === E0 ? ctx.moveTo(X(E), Y(E)) : ctx.lineTo(X(E), Y(E)); } ctx.strokeStyle = rgba(CY, .95); ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.lineTo(X(E1), base); ctx.lineTo(X0, base); ctx.closePath(); ctx.fillStyle = rgba(CY, .08); ctx.fill();
        if (L.za > .04) text(ctx, 'attractive', X(L.a), Math.min(Y(L.a) - 4, base - 8), { s: 6, al: 'center', c: CY, a: clamp(L.za * 8) });
        text(ctx, f < .03 ? 'bare exciton' : 'repulsive', X(L.r), Y(L.r) - 4, { s: 6, al: 'center', c: CY, a: .9 });
        // the pump dial
        text(ctx, 'pump', S0, 112, { s: 7, a: .6 }); text(ctx, `${Math.round(s.pump * 100)}%`, S1, 112, { s: 8, w: 700, al: 'right', mono: true, a: 1 });
        seg(ctx, S0, SY, S1, SY, WH, .22, 2); ctx.fillStyle = rgba(VI, .8); ctx.fillRect(S0, SY - 1, (S1 - S0) * s.pump, 2);
        const hot = s.grab || onDial;
        ctx.beginPath(); ctx.arc(S0 + (S1 - S0) * s.pump, SY, hot ? 6 : 5, 0, TAU); ctx.fillStyle = rgba(VI, 1); ctx.fill(); ctx.strokeStyle = rgba(WH, .9); ctx.lineWidth = 1; ctx.stroke();
        button(s, ctx, 246, 135, 60, 18, 'LOCK', CY);
      },
    },

    /* ---------- beam: walk a beam through two irises with two mirrors ---------- */
    beam: {
      title: 'Walk the beam',
      how: 'Drag a mirror up or down to tilt it, as if turning its knob. Get 95% of the power through both irises.',
      physics: 'Real ray tracing. One mirror changes one degree of freedom, so position and angle have to be walked in turns: the near mirror for the near iris, the far mirror for the far one.',
      init(s) { s.wins = 0; this.round(s); },
      demo(s) { s.th = [.03, -.022]; }, // (the card shows a beam that reaches the first iris)
      round(s) { const sg = () => (Math.random() < .5 ? -1 : 1); s.th = [sg() * (.025 + .03 * Math.random()), sg() * (.035 + .04 * Math.random())]; s.ap = 5; s.grab = -1; s.done = false; s.hold = 0; },
      trace(s) {
        const M = [[80, 126], [80, 40]], out = { pts: [[20, 126]] }; let o = [20, 126], d = [1, 0];
        for (let k = 0; k < 2; k++) {
          const an = (k ? Math.PI / 4 : -3 * Math.PI / 4) + s.th[k], n = [Math.cos(an), Math.sin(an)], m = [-n[1], n[0]], c = M[k];
          const den = d[0] * m[1] - d[1] * m[0], cx = c[0] - o[0], cy = c[1] - o[1], t = (cx * m[1] - cy * m[0]) / den, u = (cx * d[1] - cy * d[0]) / den;
          if (!(t > 0) || Math.abs(u) > 13) { out.pts.push([o[0] + d[0] * 400, o[1] + d[1] * 400]); out.lost = true; return out; }
          o = [o[0] + d[0] * t, o[1] + d[1] * t]; out.pts.push(o);
          const dn = d[0] * n[0] + d[1] * n[1]; d = [d[0] - 2 * dn * n[0], d[1] - 2 * dn * n[1]];
        }
        out.o = o; out.d = d; if (d[0] < .3) out.lost = true; return out;
      },
      draw(s, ctx, dt) {
        const M = [[80, 126], [80, 40]], IX = [152, 236], w = 3.2;
        if (s.pressed) M.forEach((c, k) => { if (Math.hypot(s.pressed.x - c[0], s.pressed.y - c[1]) < 26) { s.grab = k; s.t0 = s.th[k]; s.y0 = s.pressed.y; } });
        if (!s.down) s.grab = -1;
        if (s.grab >= 0 && !s.done) s.th[s.grab] = clamp(s.t0 + (s.y - s.y0) * .0032, -.15, .15);
        const r = this.trace(s), T = [0, 0], yi = [40, 40];
        if (!r.lost) IX.forEach((x, k) => { yi[k] = r.o[1] + (x - r.o[0]) * r.d[1] / r.d[0]; const dl = yi[k] - 40; T[k] = .5 * (erf(Math.SQRT2 * (s.ap - dl) / w) + erf(Math.SQRT2 * (s.ap + dl) / w)); });
        const P = r.lost ? 0 : T[0] * T[1];
        if (!s.done) { s.hold = P >= .95 && s.grab < 0 ? s.hold + dt : 0; if (s.hold > .35) { s.done = true; burst(s, 296, 40, 28, CY); s.wins++; say(s, `aligned ✓  ${Math.round(P * 100)}% through`, CY, 2, () => this.round(s)); } }
        s.stat = `aligned ${s.wins}`;
        for (let x = 30; x < 310; x += 22) for (let y = 30; y < 150; y += 22) { ctx.fillStyle = rgba(WH, .07); ctx.fillRect(x, y, 1.2, 1.2); }
        // laser, beam
        rrect(ctx, 4, 119, 18, 14, 3); ctx.fillStyle = rgba(WH, .14); ctx.fill(); ctx.strokeStyle = rgba(WH, .5); ctx.lineWidth = 1; ctx.stroke(); text(ctx, 'laser', 5, 144, { s: 6, a: .45 });
        const ray = (a, b, al) => { if (al < .02) return; seg(ctx, a[0], a[1], b[0], b[1], CY, .28 * al, 5); seg(ctx, a[0], a[1], b[0], b[1], CY, .95 * al, 1.5); };
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 1; i < r.pts.length; i++) ray(r.pts[i - 1], r.pts[i], 1);
        if (!r.lost) { const at = (x) => [x, r.o[1] + (x - r.o[0]) * r.d[1] / r.d[0]]; ray(r.o, at(IX[0]), 1); ray(at(IX[0]), at(IX[1]), T[0]); ray(at(IX[1]), at(290), P); glow(ctx, IX[0], clamp(yi[0], 20, 60), 7, WH, .9); glow(ctx, IX[1], clamp(yi[1], 20, 60), 7, WH, .9 * T[0]); }
        ctx.globalCompositeOperation = 'source-over';
        // irises and detector
        IX.forEach((x, k) => { seg(ctx, x, 18, x, 40 - s.ap, WH, .75, 2.2); seg(ctx, x, 40 + s.ap, x, 62, WH, .75, 2.2); text(ctx, `iris ${k + 1}`, x, 72, { s: 6.5, al: 'center', a: .5 }); });
        rrect(ctx, 290, 30, 14, 20, 3); ctx.fillStyle = rgba(CY, .1 + .5 * P); ctx.fill(); ctx.strokeStyle = rgba(WH, .6); ctx.lineWidth = 1; ctx.stroke();
        text(ctx, `${Math.round(P * 100)}%`, 304, 98, { s: 17, w: 700, al: 'right', mono: true, c: P >= .95 ? CY : WH, a: .95 }); text(ctx, 'power through', 304, 108, { s: 6.5, al: 'right', a: .45 });
        ctx.fillStyle = rgba(WH, .1); ctx.fillRect(204, 114, 100, 4); ctx.fillStyle = rgba(P >= .95 ? CY : VI, .95); ctx.fillRect(204, 114, 100 * P, 4); seg(ctx, 299, 111, 299, 121, GD, .9);
        // mirrors
        M.forEach((c, k) => {
          const an = (k ? Math.PI / 4 : -3 * Math.PI / 4) + s.th[k], mx = -Math.sin(an) * 13, my = Math.cos(an) * 13, hot = s.grab === k || (s.grab < 0 && s.inside && Math.hypot(s.x - c[0], s.y - c[1]) < 26);
          ctx.beginPath(); ctx.arc(c[0] - Math.cos(an) * 7, c[1] - Math.sin(an) * 7, 9, 0, TAU); ctx.fillStyle = rgba(WH, hot ? .12 : .05); ctx.fill(); ctx.strokeStyle = rgba(hot ? CY : WH, hot ? .9 : .25); ctx.lineWidth = 1; ctx.stroke();
          seg(ctx, c[0] - mx, c[1] - my, c[0] + mx, c[1] + my, WH, .95, 2.6);
          text(ctx, hot ? '↕' : `M${k + 1}`, c[0] - 26, c[1] + (k ? -8 : 12), { s: 7, al: 'center', w: 600, a: hot ? 1 : .55, c: hot ? CY : WH });
        });
      },
    },

    /* ---------- lines: one spectral line or two, decided from noisy photon counts ---------- */
    lines: {
      title: 'One line or two?',
      how: 'Rest the pointer on the plot to open the shutter (hold, on a touch screen). Answer as soon as you dare.',
      physics: 'Photons arrive one at a time and at random, so a bin holding N counts is uncertain by √N. A longer exposure shortens the error bars but costs time, so the question is when to stop.',
      init(s) { s.streak = 0; this.round(s); for (let i = 0; i < 70; i++) this.photon(s); },
      round(s) { s.two = Math.random() < .5; s.c = 125 + Math.random() * 70; s.w = 9; s.sep = 18; s.bins = new Float32Array(56); s.n = 0; s.exp = 0; s.done = false; s.acc = 0; s.rain = []; },
      photon(s) {
        let x;
        if (Math.random() < .16) x = 20 + Math.random() * 280;
        else { const w = s.two ? s.w : s.w + s.sep * .5, c = s.two ? s.c + (Math.random() < .5 ? -.5 : .5) * s.sep : s.c; x = c + w * Math.tan(Math.PI * (Math.random() - .5)); }
        if (x < 20 || x >= 300) return null;
        s.bins[Math.floor((x - 20) / 5)]++; s.n++; return x;
      },
      draw(s, ctx, dt) {
        const base = 120, open = !s.done && s.inside && s.y < 124;
        if (open) { s.exp += dt; s.acc += 220 * dt; while (s.acc >= 1) { s.acc--; const x = this.photon(s); if (x !== null && s.rain.length < 40 && Math.random() < .3) s.rain.push({ x, y: 22 }); } }
        const one = inBox(s, 84, 134, 70, 18), two = inBox(s, 166, 134, 70, 18);
        if (s.pressed && !s.done && (one || two)) {
          if (s.n < 40) say(s, 'collect some photons first', WH, 1.1);
          else {
            const right = two === s.two; s.done = true;
            if (right) { s.streak++; burst(s, W / 2, 80, 24, CY); say(s, `✓ ${s.two ? 'two lines' : 'one line'}  ·  ${s.n} photons, ${s.exp.toFixed(1)} s`, CY, 2.2, () => this.round(s)); }
            else { s.streak = 0; say(s, `✗ it was ${s.two ? 'two lines' : 'one line'}`, CO, 2.4, () => this.round(s)); }
          }
        }
        s.stat = `streak ${s.streak}  ·  ${s.n} photons  ·  ${s.exp.toFixed(1)} s`;
        let max = 4; for (const v of s.bins) if (v > max) max = v;
        const hY = (v) => base - v / max * 86;
        seg(ctx, 18, base, 302, base, WH, .3);
        for (let b = 0; b < 56; b++) {
          const v = s.bins[b]; if (!v) continue; const x = 20 + b * 5, e = Math.sqrt(v);
          ctx.fillStyle = rgba(CY, .3 + .5 * v / max); ctx.fillRect(x + .6, hY(v), 3.8, base - hY(v));
          seg(ctx, x + 2.5, hY(v + e), x + 2.5, hY(Math.max(0, v - e)), WH, .6, .8);
        }
        ctx.globalCompositeOperation = 'lighter';
        for (let i = s.rain.length - 1; i >= 0; i--) { const p = s.rain[i]; p.y += dt * 260; if (p.y > hY(s.bins[Math.floor((p.x - 20) / 5)] || 0)) { s.rain.splice(i, 1); continue; } glow(ctx, p.x, p.y, 3.5, WH, .9); }
        ctx.globalCompositeOperation = 'source-over';
        if (open) { seg(ctx, 18, 20, 302, 20, CY, .8, 1.4); text(ctx, 'shutter open', 300, 30, { s: 6.5, al: 'right', c: CY, a: .9 }); }
        if (s.done) { // the truth
          const comp = s.two ? [[s.c - s.sep / 2, s.w, .5], [s.c + s.sep / 2, s.w, .5]] : [[s.c, s.w + s.sep * .5, 1]], f = (x) => comp.reduce((a, [c, w, k]) => a + k * w / (Math.PI * (w * w + (x - c) ** 2)), 0) * .84 * 5 * s.n + .16 * s.n / 56;
          comp.forEach(([c]) => seg(ctx, c, 24, c, base, GD, .5, 1, [3, 3]));
          ctx.beginPath(); for (let x = 20; x <= 300; x += 2) x === 20 ? ctx.moveTo(x, hY(f(x))) : ctx.lineTo(x, hY(f(x))); ctx.strokeStyle = rgba(GD, .95); ctx.lineWidth = 1.5; ctx.stroke();
        }
        button(s, ctx, 84, 134, 70, 18, 'ONE LINE', CY); button(s, ctx, 166, 134, 70, 18, 'TWO LINES', VI);
      },
    },

    /* ---------- atom: carry an atom in a tweezer without spilling it ---------- */
    atom: {
      title: 'Carry the atom',
      how: 'Drag the tweezer to the dashed site, and let the atom come to rest there.',
      physics: 'Moving a trap sets the atom sloshing, and too rough a move spills it. A weak cooling beam removes the motion only slowly, so the trick is to time the acceleration and the braking to the trap’s own period.',
      init(s) { s.best = 0; this.round(s); },
      round(s) { s.c = 58; s.q = 58; s.v = 0; s.sig = 14; s.om = 7; s.grab = false; s.time = 0; s.started = false; s.rest = 0; s.lost = 0; s.done = false; s.target = 258; },
      draw(s, ctx, dt) {
        const sg = s.sig, U0 = s.om * s.om * sg * sg, hw = U0 / 9;
        if (s.pressed && Math.abs(s.pressed.x - s.c) < 34 && !s.lost && !s.done) { s.grab = true; s.off = s.pressed.x - s.c; s.started = true; }
        if (!s.down) s.grab = false;
        if (s.grab) s.c = clamp(s.x - s.off, 30, 290);
        if (s.started && !s.done && !s.lost) s.time += dt;
        for (let k = 0; k < 6; k++) { const h = dt / 6, d = s.q - s.c; if (!s.lost) s.v += (-s.om * s.om * d * Math.exp(-d * d / (2 * sg * sg)) - .55 * s.v) * h; s.q += s.v * h; }
        const d = s.q - s.c, en = .5 * s.v * s.v + U0 * (1 - Math.exp(-d * d / (2 * sg * sg))), nbar = en / hw;
        if (!s.lost && !s.done && Math.abs(d) > 3 * sg) { s.lost = 1.4; say(s, 'atom lost  ·  too rough', CO, 1.3); }
        if (s.lost && (s.lost -= dt) <= 0) this.round(s);
        if (!s.done && !s.lost) { s.rest = Math.abs(s.c - s.target) < 5 && nbar < .5 ? s.rest + dt : 0; if (s.rest > .6) { s.done = true; s.best = s.best ? Math.min(s.best, s.time) : s.time; burst(s, s.q, 108, 26, CY); say(s, `delivered in ${s.time.toFixed(1)} s  ·  ground state ${Math.round(100 * Math.exp(-nbar))}%`, CY, 2.4, () => this.round(s)); } }
        s.stat = `${s.time.toFixed(1)} s${s.best ? `  ·  best ${s.best.toFixed(1)} s` : ''}`;
        const top = 58, depth = 58, well = (x, c) => top + depth * Math.exp(-((x - c) ** 2) / (2 * sg * sg));
        ctx.beginPath(); for (let x = 12; x <= 308; x += 2) x === 12 ? ctx.moveTo(x, well(x, s.target)) : ctx.lineTo(x, well(x, s.target)); ctx.strokeStyle = rgba(GD, .55); ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
        text(ctx, 'target', s.target, top + depth + 12, { s: 6.5, al: 'center', c: GD, a: .7 });
        // tweezer light and the well it makes
        ctx.beginPath(); ctx.moveTo(s.c - 22, 20); ctx.quadraticCurveTo(s.c - 3, 70, s.c - 9, top + depth); ctx.lineTo(s.c + 9, top + depth); ctx.quadraticCurveTo(s.c + 3, 70, s.c + 22, 20); ctx.closePath(); ctx.fillStyle = rgba(CY, s.grab ? .16 : .08); ctx.fill();
        for (let n = 0; n < 8; n++) { const f = (n + .5) / 9, half = sg * Math.sqrt(-2 * Math.log(1 - f)), y = top + depth * (1 - f), on = Math.round(nbar - .5) === n && !s.lost; seg(ctx, s.c - half, y, s.c + half, y, on ? CY : WH, on ? .8 : .13, on ? 1.2 : 1); }
        ctx.beginPath(); for (let x = 12; x <= 308; x += 2) x === 12 ? ctx.moveTo(x, well(x, s.c)) : ctx.lineTo(x, well(x, s.c)); ctx.strokeStyle = rgba(CY, .95); ctx.lineWidth = 1.6; ctx.stroke();
        // the atom's wave packet rides on the wall of the well
        const ya = s.lost ? top - 6 : well(s.q, s.c), fade = s.lost ? clamp(s.lost / 1.4) : 1;
        ctx.beginPath(); for (let x = -14; x <= 14; x += 1) { const y = ya - 3 - 15 * Math.exp(-x * x / 32); x === -14 ? ctx.moveTo(s.q + x, ya - 3) : 0; ctx.lineTo(s.q + x, y); } ctx.lineTo(s.q + 14, ya - 3); ctx.closePath(); ctx.fillStyle = rgba(VI, .75 * fade); ctx.fill(); ctx.strokeStyle = rgba(WH, .8 * fade); ctx.lineWidth = 1; ctx.stroke();
        glow(ctx, s.q, ya - 9, 13, VI, .8 * fade);
        // readout
        text(ctx, 'motional quanta  n̄', 14, 142, { s: 7, a: .6 }); text(ctx, s.lost ? '–' : nbar.toFixed(1), 100, 142, { s: 9, w: 700, mono: true, c: nbar < .5 ? CY : nbar < 3 ? WH : CO, a: 1 });
        ctx.fillStyle = rgba(WH, .1); ctx.fillRect(14, 148, 120, 4); ctx.fillStyle = rgba(nbar < .5 ? CY : nbar < 3 ? VI : CO, .95); ctx.fillRect(14, 148, 120 * clamp(nbar / 9), 4); seg(ctx, 14 + 120 * .5 / 9, 145, 14 + 120 * .5 / 9, 155, GD, .9);
        text(ctx, `trap period ${(TAU / s.om).toFixed(2)} s`, 306, 150, { s: 6.5, al: 'right', a: .45 });
      },
    },

    /* ---------- pid: tune a PID loop on a motor with inertia, lag and a constant load ---------- */
    pid: {
      title: 'Tune the PID',
      how: 'Drag P, I and D. Keep the overshoot under 10% and settle within 1.5 s.',
      physics: 'A closed-loop simulation of a motor with inertia, friction, actuator lag and a constant load. P alone leaves a steady error; I removes it at the price of overshoot; D is the brake.',
      init(s) { s.k = [.3, .1, .1]; s.grab = -1; s.done = false; this.sim(s); },
      sim(s) {
        const P = s.k[0] * 80, I = s.k[1] * 60, D = s.k[2] * 16, dt = .002, lim = 40 / (I || 1); let x = 0, v = 0, u = 0, ie = 0, peak = 0, settle = 0;
        s.resp = new Float32Array(300);
        for (let i = 0; i < 1500; i++) {
          const e = 1 - x; ie = clamp(ie + e * dt, -lim, lim); const uc = clamp(P * e + I * ie - D * v, -40, 40);
          u += (uc - u) * dt / .04; v += (u - 1.4 * v - 4) * dt; x += v * dt;
          if (x > peak) peak = x; if (Math.abs(x - 1) > .03) settle = (i + 1) * dt; if (i % 5 === 0) s.resp[i / 5] = x;
        }
        s.over = Math.max(0, peak - 1); s.settle = settle;
      },
      draw(s, ctx, dt) {
        const SX = [28, 54, 80], top = 40, bot = 116, goal = 1.5;
        if (s.pressed && s.pressed.x < 100) SX.forEach((x, k) => { if (Math.abs(s.pressed.x - x) < 13) s.grab = k; });
        if (!s.down) s.grab = -1;
        if (s.grab >= 0) { const v = clamp((bot - s.y) / (bot - top)); if (v !== s.k[s.grab]) { s.k[s.grab] = v; this.sim(s); s.done = false; } }
        const good = s.over <= .1 && s.settle <= goal;
        if (good && !s.done && s.grab < 0 && !s.msg) { s.done = true; burst(s, 210, 46, 26, CY); say(s, `settles in ${s.settle.toFixed(2)} s ✓`, CY, 2); }
        s.stat = `overshoot ${Math.round(s.over * 100)}%  ·  settles ${s.settle >= 2.99 ? 'never' : s.settle.toFixed(2) + ' s'}`;
        'PID'.split('').forEach((name, k) => {
          const x = SX[k], y = bot - s.k[k] * (bot - top), hot = s.grab === k || (s.grab < 0 && s.inside && Math.abs(s.x - x) < 13 && s.x < 100), c = [CY, VI, CO][k];
          seg(ctx, x, top, x, bot, WH, .2, 2); seg(ctx, x, y, x, bot, c, .9, 2);
          ctx.beginPath(); ctx.arc(x, y, hot ? 6.5 : 5, 0, TAU); ctx.fillStyle = rgba(c, 1); ctx.fill(); ctx.strokeStyle = rgba(WH, .9); ctx.lineWidth = 1; ctx.stroke();
          text(ctx, name, x, bot + 15, { s: 9, w: 700, al: 'center', c, a: 1 }); text(ctx, (s.k[k] * [80, 60, 16][k]).toFixed(k === 2 ? 1 : 0), x, top - 6, { s: 6.5, al: 'center', mono: true, a: .6 });
        });
        // response
        const x0 = 116, x1 = 306, X = (t) => x0 + t / 3 * (x1 - x0), Y = (v) => 100 - clamp(v, -.25, 1.4) * 52;
        seg(ctx, x0, Y(0), x1, Y(0), WH, .22); seg(ctx, x0, 24, x0, 113, WH, .22);
        ctx.fillStyle = rgba(GD, .1); ctx.fillRect(x0, Y(1.03), x1 - x0, Y(.97) - Y(1.03)); seg(ctx, x0, Y(1), x1, Y(1), GD, .7, 1, [4, 3]); text(ctx, 'target', x1, Y(1) - 5, { s: 6.5, al: 'right', c: GD, a: .8 });
        seg(ctx, X(goal), 24, X(goal), Y(0), good ? CY : WH, .5, 1, [2, 3]); text(ctx, `${goal} s`, X(goal), Y(0) + 9, { s: 6.5, al: 'center', a: .6 });
        ctx.beginPath(); for (let i = 0; i < 300; i++) { const px = X(i * .01), py = Y(s.resp[i]); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.strokeStyle = rgba(good ? CY : VI, .95); ctx.lineWidth = 1.7; ctx.stroke();
        if (s.settle < 2.99) { seg(ctx, X(s.settle), Y(1) - 7, X(s.settle), Y(1) + 7, WH, .9, 1.2); }
        const tc = Math.min(2.99, (s.t % 3.8)), i = Math.floor(tc * 100); glow(ctx, X(tc), Y(s.resp[i]), 6, WH, 1);
        // the robot it stands for
        const rx = (v) => x0 + 14 + clamp(v, -.2, 1.4) * 120; seg(ctx, x0, 136, x1, 136, WH, .25); seg(ctx, rx(1), 124, rx(1), 136, GD, .9, 1.2); ctx.fillStyle = rgba(GD, .9); ctx.fillRect(rx(1), 124, 7, 4.5);
        rrect(ctx, rx(s.resp[i]) - 8, 127, 16, 7, 2); ctx.fillStyle = rgba(good ? CY : VI, .9); ctx.fill(); ctx.beginPath(); ctx.arc(rx(s.resp[i]) - 4.5, 135.5, 2.2, 0, TAU); ctx.arc(rx(s.resp[i]) + 4.5, 135.5, 2.2, 0, TAU); ctx.fillStyle = rgba(WH, .9); ctx.fill();
        text(ctx, `goal  overshoot < 10%, settle < ${goal} s`, x0, 151, { s: 7, w: 600, c: GD, a: .95 });
      },
    },

    /* ---------- cooling: the player is the feedback loop, pushing against the velocity ---------- */
    cooling: {
      title: 'Cold damping',
      how: 'Hold the mouse button, a finger or the space bar to push left. Push only while the particle is moving right.',
      physics: 'Feedback cooling is all in the phase. A force against the velocity takes energy out; the same force half a period later puts it back. Meanwhile the surroundings keep heating the particle, so you have to cool it faster than they do.',
      init(s) { s.best = 0; this.round(s); },
      round(s) {
        const ph = Math.random() * TAU; s.om = 6.9; s.a1 = 7; // a1: the amplitude of one quantum
        s.q = 21 * Math.cos(ph); s.v = -21 * s.om * Math.sin(ph); s.time = 0; s.started = false; s.done = false; s.cold = 0; s.tr = [];
      },
      draw(s, ctx, dt) {
        const om = s.om, E1 = .5 * om * om * s.a1 * s.a1, F = 83, LIMIT = 15;
        const push = !s.done && (s.down || s.key);
        if (push) s.started = true;
        const live = s.started && !s.done;
        // the bath: random kicks that add a quarter of a quantum per second
        for (let k = 0; k < 4; k++) { const h = dt / 4; s.v += (-om * om * s.q - (push ? F : 0)) * h; if (live) s.v += gauss() * Math.sqrt(.5 * E1 * h); s.q += s.v * h; }
        const n = (.5 * s.v * s.v + .5 * om * om * s.q * s.q) / E1, mode = push ? (s.v > 0 ? 1 : 2) : 0;
        if (live) {
          s.time += dt; s.cold = n < 1 && !push ? s.cold + dt : 0;
          if (s.cold > .35) { s.done = true; s.best = s.best ? Math.min(s.best, s.time) : s.time; burst(s, 118 + s.q * 2.2, 84, 26, CY); say(s, `n̄ < 1 in ${s.time.toFixed(1)} s ✓`, CY, 2.2, () => this.round(s)); }
          else if (n > 40) { s.done = true; say(s, 'wrong phase  ·  heated out of the trap', CO, 2.2, () => this.round(s)); }
          else if (s.time > LIMIT) { s.done = true; say(s, 'too slow  ·  the bath heated it back', CO, 2.2, () => this.round(s)); }
        }
        if (dt) { s.tr.push({ t: s.t, q: s.q, m: mode }); while (s.tr[0].t < s.t - 4) s.tr.shift(); }
        s.stat = `${s.time.toFixed(1)} s of ${LIMIT}${s.best ? `  ·  best ${s.best.toFixed(1)} s` : ''}`;

        const cx = 118, by = 100, sc = 2.2, wy = (dx) => by - .0075 * dx * dx, dx0 = clamp(s.q * sc, -98, 98), px = cx + dx0, py = wy(dx0) - 5;
        // the trap, and the zone inside which the particle holds less than one quantum
        const z = s.a1 * sc; ctx.beginPath(); ctx.moveTo(cx - z, by + 5); for (let dx = -z; dx <= z; dx += 1.5) ctx.lineTo(cx + dx, wy(dx)); ctx.lineTo(cx + z, by + 5); ctx.closePath(); ctx.fillStyle = rgba(CY, .16); ctx.fill();
        text(ctx, 'n̄ < 1', cx, by + 15, { s: 6.5, al: 'center', c: CY, a: .85 });
        ctx.beginPath(); for (let dx = -98; dx <= 98; dx += 2) dx === -98 ? ctx.moveTo(cx + dx, wy(dx)) : ctx.lineTo(cx + dx, wy(dx)); ctx.strokeStyle = rgba(WH, .55); ctx.lineWidth = 1.4; ctx.stroke();
        // the particle, its velocity, and the push
        const va = clamp(s.v * .13, -24, 24);
        if (Math.abs(va) > 2) { const d = Math.sign(va); seg(ctx, px, py - 13, px + va, py - 13, WH, .75, 1.2); seg(ctx, px + va, py - 13, px + va - 3.5 * d, py - 15.5, WH, .75, 1.2); seg(ctx, px + va, py - 13, px + va - 3.5 * d, py - 10.5, WH, .75, 1.2); }
        if (push) { const c = mode === 1 ? CY : CO; seg(ctx, px + 30, py, px + 12, py, c, 1, 2.6); seg(ctx, px + 12, py, px + 17, py - 4, c, 1, 2.2); seg(ctx, px + 12, py, px + 17, py + 4, c, 1, 2.2); text(ctx, mode === 1 ? 'cooling' : 'heating', px + 33, py + 2.5, { s: 7, w: 700, c, a: 1 }); }
        glow(ctx, px, py, 14, VI, .9); ctx.beginPath(); ctx.arc(px, py, 4, 0, TAU); ctx.fillStyle = rgba(WH, .95); ctx.fill();
        if (!s.started && !s.done && !s.poster) text(ctx, 'hold to push  ←', cx, 24, { s: 7.5, al: 'center', w: 600, a: .55 + .25 * Math.sin(s.t * 4) });
        // position against time, coloured where the push cooled or heated
        const x0 = 16, x1 = 206, yc = 137, X = (t) => x1 - (s.t - t) / 4 * (x1 - x0), Y = (q) => yc - clamp(q * .32, -14, 14);
        seg(ctx, x0, yc, x1, yc, WH, .14); text(ctx, 'position, last 4 s', x0, 155, { s: 6, a: .4 });
        for (let i = 1; i < s.tr.length; i++) { const a = s.tr[i - 1], b = s.tr[i]; seg(ctx, X(a.t), Y(a.q), X(b.t), Y(b.q), b.m === 1 ? CY : b.m === 2 ? CO : WH, b.m ? 1 : .5, b.m ? 2 : 1.1); }
        // thermometer
        const gx = 236, g0 = 116, g1 = 30, gy = (v) => g0 + (g1 - g0) * clamp(Math.log(Math.max(v, .2) / .2) / Math.log(200)), c = n < 1 ? CY : n < 12 ? VI : CO;
        ctx.fillStyle = rgba(WH, .1); ctx.fillRect(gx, g1, 6, g0 - g1); ctx.fillStyle = rgba(c, .95); ctx.fillRect(gx, gy(n), 6, g0 - gy(n));
        [[1, 'goal'], [9, 'start']].forEach(([v, lab]) => { const g = v === 1; seg(ctx, gx - 3, gy(v), gx + 9, gy(v), g ? GD : WH, g ? .95 : .4); text(ctx, lab, gx + 13, gy(v) + 2.5, { s: 6.5, c: g ? GD : WH, a: g ? .95 : .5 }); });
        text(ctx, 'quanta  n̄', 306, 36, { s: 6.5, al: 'right', a: .5 }); text(ctx, n < 99 ? n.toFixed(1) : '99+', 306, 58, { s: big(15, 17), w: 700, al: 'right', mono: true, c, a: 1 });
        const left = clamp(1 - s.time / LIMIT); ctx.fillStyle = rgba(WH, .1); ctx.fillRect(232, 132, 74, 4); ctx.fillStyle = rgba(left > .25 ? WH : CO, .8); ctx.fillRect(232, 132, 74 * left, 4); text(ctx, 'time left', 232, 147, { s: 6.5, a: .45 });
      },
    },

    /* ---------- focus: Richards–Wolf focal spot of a high-NA lens, by polarisation, vortex and ring stop ---------- */
    focus: {
      title: 'Tightest focus',
      how: 'Pick a polarisation, switch the vortex, and drag the ring stop. Bring the spot under 0.17 λ² while keeping a quarter of the light.',
      physics: 'Vector diffraction (Richards–Wolf) at NA 0.95. Radially polarised light focuses into a strong field along the axis; with the ring stop in, its spot is smaller than any linearly polarised one; azimuthal light leaves a dark centre until a vortex phase fills it in.',
      N: 29, GOAL: .17, KEEP: .25,
      init(s) { s.pol = 0; s.m = 0; s.eps = 0; s.grab = false; s.done = false; s.best = 0; s.img = document.createElement('canvas'); s.img.width = s.img.height = this.N; this.calc(s); },
      demo(s) { s.pol = 1; s.eps = .6; this.calc(s); },
      calc(s) {
        const NA = .95, TH = Math.asin(NA), N = this.N, HALF = 1.1, NT = 14, C = (N - 1) / 2, t0 = Math.asin(s.eps * NA), m = s.m, I = new Float64Array(N * N);
        // Around the pupil the sum of plane waves is a Bessel function, so only the cone angle is left to add up, and
        // the intensity at distance r and angle ψ from the axis is u(r) + v(r) cos 2ψ: an eighth of the picture gives the rest.
        const J = [0, 0, 0, 0], jn = (n) => (n < 0 && n % 2 ? -J[-n] : J[Math.abs(n)]);
        const at = (r) => {
          let p = 0, q1 = 0, q2 = 0, z1 = 0, z2 = 0;
          for (let a = 0; a < NT; a++) {
            const th = t0 + (TH - t0) * (a + .5) / NT, st = Math.sin(th), ct = Math.cos(th), w = Math.sqrt(ct) * st, x = TAU * st * r;
            if (x) { // J₀…J₃(x) by downward recurrence, scaled with 1 = J₀ + 2(J₂ + J₄ + …)
              let hi = 0, lo = 1e-30, sum = 0;
              for (let n = 24; n > 0; n--) { const v = 2 * n / x * lo - hi; hi = lo; lo = v; if (n < 5) J[n - 1] = v; if (n % 2) sum += n > 1 ? 2 * v : v; }
              for (let n = 0; n < 4; n++) J[n] /= sum;
            } else { J[0] = 1; J[1] = J[2] = J[3] = 0; }
            // the field across the axis (p, q) and along it (z); the lens tilts the radial part of the light towards the axis
            if (s.pol === 0) { p += w * (ct + 1) / 2 * jn(m); q1 += w * (ct - 1) / 2 * jn(m + 2); q2 += w * (ct - 1) / 2 * jn(m - 2); z1 += w * st / 2 * jn(m + 1); z2 += w * st / 2 * jn(m - 1); }
            else { const g = s.pol === 1 ? w * ct : w; q1 += g * jn(m + 1); q2 += g * jn(m - 1); if (s.pol === 1) z1 += w * st * jn(m); }
          }
          return [p * p + (q1 * q1 + q2 * q2) / 2 + z1 * z1 + z2 * z2, -p * (q1 + q2) - 2 * z1 * z2];
        };
        let max = 0;
        for (let i = 0; i <= C; i++) for (let j = 0; j <= i; j++) {
          const [u, v] = at(Math.hypot(i, j) / C * HALF), t = v * (i * i - j * j) / (i * i + j * j || 1); max = Math.max(max, u + Math.abs(t));
          for (const a of [i, -i]) for (const b of [j, -j]) { I[(C + b) * N + C + a] = u + t; I[(C + a) * N + C + b] = u - t; }
        }
        // the area above half maximum, counted on a 4× finer grid; its outline is kept for the picture
        const U = 4, M = (N - 1) * U, mask = new Uint8Array(M * M); let cnt = 0;
        for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
          const fx = (i + .5) / U, fy = (j + .5) / U, i0 = Math.floor(fx), j0 = Math.floor(fy), u = fx - i0, w = fy - j0;
          const val = I[j0 * N + i0] * (1 - u) * (1 - w) + I[j0 * N + i0 + 1] * u * (1 - w) + I[(j0 + 1) * N + i0] * (1 - u) * w + I[(j0 + 1) * N + i0 + 1] * u * w;
          if (val >= max / 2) { mask[j * M + i] = 1; cnt++; }
        }
        s.edge = [];
        for (let j = 1; j < M - 1; j++) for (let i = 1; i < M - 1; i++) if (mask[j * M + i] && !(mask[j * M + i - 1] && mask[j * M + i + 1] && mask[(j - 1) * M + i] && mask[(j + 1) * M + i])) s.edge.push((i + .5) / M, (j + .5) / M);
        s.area = cnt * (2 * HALF / M) ** 2; s.kept = 1 - s.eps * s.eps;
        const g = s.img.getContext('2d'), d = g.createImageData(N, N), stops = [[11, 16, 22], [74, 62, 150], [111, 227, 255], [255, 255, 255]];
        for (let k = 0; k < N * N; k++) { const u = Math.sqrt(I[k] / max) * 3, a = Math.min(2, u | 0), f = u - a, p = stops[a], q = stops[a + 1]; for (let c = 0; c < 3; c++) d.data[k * 4 + c] = p[c] + (q[c] - p[c]) * f; d.data[k * 4 + 3] = 255; }
        g.putImageData(d, 0, 0);
      },
      draw(s, ctx) {
        const POL = [[12, 46, 'linear'], [62, 46, 'radial'], [112, 58, 'azimuthal']], T0 = 70, T1 = 210;
        let dirty = false;
        if (s.pressed) {
          POL.forEach(([x, w], i) => { if (inBox(s, x, 123, w, 15) && s.pol !== i) { s.pol = i; dirty = true; } });
          if (inBox(s, 176, 123, 62, 15)) { s.m = 1 - s.m; dirty = true; }
          if (s.pressed.y > 141 && s.pressed.x > T0 - 12 && s.pressed.x < T1 + 12) s.grab = true;
        }
        if (!s.down) s.grab = false;
        if (s.grab) { const e = Math.round(clamp((s.x - T0) / (T1 - T0)) * 95) / 100; if (e !== s.eps) { s.eps = e; dirty = true; } }
        if (dirty) this.calc(s);
        const lit = s.kept >= this.KEEP, ok = s.area <= this.GOAL && lit;
        if (!ok) s.done = false;
        if (lit && (!s.best || s.area < s.best)) s.best = s.area;
        if (ok && !s.done && !s.grab && !s.msg) { s.done = true; burst(s, 163, 63, 26, CY); say(s, `${s.area.toFixed(3)} λ²  ·  tighter than any linear focus ✓`, CY, 2.6); }
        s.stat = `spot ${s.area.toFixed(3)} λ²${s.best ? `  ·  best ${s.best.toFixed(3)}` : ''}`;

        // the lens pupil: polarisation arrows, the phase of the vortex as colour, and the ring stop
        const px = 56, py = 64, R = 38;
        ctx.beginPath(); ctx.arc(px, py, R, 0, TAU); ctx.fillStyle = rgba(CY, .07); ctx.fill(); ctx.strokeStyle = rgba(WH, .5); ctx.lineWidth = 1; ctx.stroke();
        [[.34, 6], [.62, 10], [.88, 14]].forEach(([f, cnt], ring) => {
          for (let a = 0; a < cnt; a++) {
            const ph = (a + ring * .5) / cnt * TAU, x = px + Math.cos(ph) * R * f, y = py + Math.sin(ph) * R * f, dark = f < s.eps;
            const d = s.pol === 0 ? [1, 0] : s.pol === 1 ? [Math.cos(ph), Math.sin(ph)] : [-Math.sin(ph), Math.cos(ph)], c = s.m ? [CY, VI, CO, VI][Math.floor(ph / TAU * 4) % 4] : CY, al = dark ? .12 : .95;
            seg(ctx, x - d[0] * 3.6, y - d[1] * 3.6, x + d[0] * 3.6, y + d[1] * 3.6, c, al, 1.2);
            seg(ctx, x + d[0] * 3.6, y + d[1] * 3.6, x + d[0] * 1.2 - d[1] * 2, y + d[1] * 1.2 + d[0] * 2, c, al, 1.2); seg(ctx, x + d[0] * 3.6, y + d[1] * 3.6, x + d[0] * 1.2 + d[1] * 2, y + d[1] * 1.2 - d[0] * 2, c, al, 1.2);
          }
        });
        if (s.eps > .01) { ctx.beginPath(); ctx.arc(px, py, R * s.eps, 0, TAU); ctx.fillStyle = 'rgba(8,12,17,.78)'; ctx.fill(); ctx.strokeStyle = rgba(CO, .8); ctx.lineWidth = 1; ctx.stroke(); }
        text(ctx, s.m ? big('phase winds once', 'lens pupil  ·  phase winds once') : 'lens pupil', px, 114, { s: 6.5, al: 'center', a: .5 });
        // the focal plane
        const fx = 120, fy = 20, FS = 86;
        ctx.imageSmoothingEnabled = true; ctx.drawImage(s.img, fx, fy, FS, FS); ctx.strokeStyle = rgba(WH, .3); ctx.lineWidth = 1; ctx.strokeRect(fx, fy, FS, FS);
        ctx.fillStyle = rgba(GD, .95); for (let k = 0; k < s.edge.length; k += 2) ctx.fillRect(fx + s.edge[k] * FS - .4, fy + s.edge[k + 1] * FS - .4, .8, .8);
        const bar = FS / 2.2 / 2; seg(ctx, fx + 5, fy + FS - 6, fx + 5 + bar, fy + FS - 6, WH, .9, 1.2); text(ctx, 'λ/2', fx + 5 + bar / 2, fy + FS - 9, { s: 6, al: 'center', a: .85 });
        text(ctx, 'focal plane', fx + FS / 2, 114, { s: 6.5, al: 'center', a: .5 }); text(ctx, big('half maximum', 'outline: half maximum'), fx + FS - 4, fy + 8, { s: 5.5, al: 'right', c: GD, a: .95 });
        // readouts
        const rx = 222, G = (a) => rx + 86 * clamp((a - .1) / .25);
        text(ctx, 'spot area', rx, 30, { s: 6.5, a: .5 }); text(ctx, s.area < 1 ? s.area.toFixed(3) : s.area.toFixed(2), rx, 50, { s: 16, w: 700, mono: true, c: s.area <= this.GOAL ? CY : WH, a: 1 }); text(ctx, 'λ²', rx + 58, 50, { s: 8, a: .7 });
        ctx.fillStyle = rgba(WH, .1); ctx.fillRect(rx, 58, 86, 4); ctx.fillStyle = rgba(s.area <= this.GOAL ? CY : VI, .95); ctx.fillRect(rx, 58, G(s.area) - rx, 4);
        seg(ctx, G(this.GOAL), 54, G(this.GOAL), 66, GD, .95); text(ctx, big('goal', 'goal 0.17'), G(this.GOAL), 75, { s: 6.5, al: 'center', c: GD, a: .95 });
        seg(ctx, G(.253), 54, G(.253), 66, WH, .5); text(ctx, 'best linear', G(.253) + 6, 75, { s: 6.5, al: 'center', a: .5 });
        text(ctx, 'light kept', rx, 93, { s: 6.5, a: .5 }); text(ctx, `${Math.round(s.kept * 100)}%`, rx + 86, 94, { s: 10, w: 700, al: 'right', mono: true, c: lit ? WH : CO, a: 1 });
        text(ctx, lit ? 'at least 25% needed' : big('too little light', 'too little  ·  open the ring'), rx, 104, { s: 6.5, c: lit ? WH : CO, a: lit ? .45 : .95 });
        // controls
        POL.forEach(([x, w, label], i) => button(s, ctx, x, 123, w, 15, label, CY, s.pol === i));
        button(s, ctx, 176, 123, 62, 15, s.m ? 'vortex  on' : 'vortex  off', VI, !!s.m);
        const kx = T0 + (T1 - T0) * s.eps / .95, hot = s.grab || (s.inside && s.y > 141 && s.x > T0 - 12 && s.x < T1 + 12);
        text(ctx, 'ring stop', 12, 153.5, { s: 7, a: .7 }); seg(ctx, T0, 151, T1, 151, WH, .22, 2); seg(ctx, T0, 151, kx, 151, CO, .9, 2);
        ctx.beginPath(); ctx.arc(kx, 151, hot ? 6 : 5, 0, TAU); ctx.fillStyle = rgba(CO, 1); ctx.fill(); ctx.strokeStyle = rgba(WH, .9); ctx.lineWidth = 1; ctx.stroke();
        text(ctx, `blocks the inner ${Math.round(s.eps * 100)}%`, T1 + 12, 153.5, { s: 6.5, a: .5 });
      },
    },

    /* ---------- ising: which side of the critical point, against a small trained classifier ---------- */
    ising: {
      title: 'You vs. the classifier',
      how: 'Is this magnet below or above its critical temperature? Answer, then see what the classifier said. Click again to move on.',
      physics: 'A 40 × 40 Ising model sampled by Monte Carlo. Far from the critical point the two phases are obvious; close to it, domains of every size appear and both people and machines begin to guess. The rival here is a logistic classifier trained on magnetisation and energy.',
      TC: 2 / Math.log(1 + Math.SQRT2),
      init(s) { s.img = document.createElement('canvas'); s.img.width = s.img.height = 40; s.you = 0; s.bot = 0; s.n = 0; this.round(s); },
      sample(T) {
        const L = 40, NS = L * L, sp = new Int8Array(NS), cold = T < this.TC;
        for (let i = 0; i < NS; i++) sp[i] = cold || Math.random() < .5 ? 1 : -1;
        const nb = (i) => { const x = i % L, y = (i - x) / L; return [y * L + (x + 1) % L, y * L + (x + L - 1) % L, ((y + 1) % L) * L + x, ((y + L - 1) % L) * L + x]; };
        const w4 = Math.exp(-4 / T), w8 = Math.exp(-8 / T), padd = 1 - Math.exp(-2 / T), stack = new Int32Array(NS);
        for (let sweep = 0; sweep < 40; sweep++) {
          for (let n = 0; n < NS; n++) { const i = (Math.random() * NS) | 0, q = nb(i), h = sp[i] * (sp[q[0]] + sp[q[1]] + sp[q[2]] + sp[q[3]]); if (h <= 0 || Math.random() < (h === 2 ? w4 : w8)) sp[i] = -sp[i]; }
          // one Wolff cluster per sweep keeps the large scales moving near the critical point
          const seed = (Math.random() * NS) | 0, s0 = sp[seed]; let top = 0; stack[top++] = seed; sp[seed] = -s0;
          while (top) { const q = nb(stack[--top]); for (let k = 0; k < 4; k++) if (sp[q[k]] === s0 && Math.random() < padd) { sp[q[k]] = -s0; stack[top++] = q[k]; } }
        }
        if (Math.random() < .5) for (let i = 0; i < NS; i++) sp[i] = -sp[i];
        let m = 0, e = 0; for (let i = 0; i < NS; i++) { const x = i % L, y = (i - x) / L; m += sp[i]; e -= sp[i] * (sp[y * L + (x + 1) % L] + sp[((y + 1) % L) * L + x]); }
        return { sp, m: Math.abs(m) / NS, e: e / NS };
      },
      round(s) {
        const d = (.01 + .11 * Math.random()) * (Math.random() < .5 ? -1 : 1), r = this.sample(this.TC * (1 + d));
        s.d = d; s.cold = d < 0; s.ans = null; s.wait = 0;
        s.p = 1 / (1 + Math.exp(20.373 - 11.318 * r.m + 9.166 * r.e)); // the classifier's probability of "ordered", fitted offline on 6000 samples
        const g = s.img.getContext('2d'), im = g.createImageData(40, 40);
        for (let i = 0; i < 1600; i++) { const up = r.sp[i] > 0; im.data[i * 4] = up ? 111 : 255; im.data[i * 4 + 1] = up ? 227 : 255; im.data[i * 4 + 2] = 255; im.data[i * 4 + 3] = up ? 205 : 14; }
        g.putImageData(im, 0, 0);
      },
      draw(s, ctx, dt) {
        const X0 = 14, Y0 = 14, S = 132, bx = 162, bw = 144;
        const hotA = !s.ans && inBox(s, bx, 34, bw, 19), hotB = !s.ans && inBox(s, bx, 58, bw, 19);
        if (s.pressed && (hotA || hotB)) {
          s.ans = hotA ? 'cold' : 'hot'; s.right = (s.ans === 'cold') === s.cold; s.botRight = (s.p > .5) === s.cold;
          s.n++; s.you += s.right; s.bot += s.botRight; s.wait = 4; if (s.right) burst(s, bx + bw / 2, hotA ? 43 : 67, 18, CY);
        } else if (s.ans && s.pressed) s.wait = 0;
        if (s.ans && (s.wait -= dt) <= 0) this.round(s);
        s.stat = s.n ? `you ${s.you} / ${s.n}  ·  classifier ${s.bot} / ${s.n}` : 'you 0  ·  classifier 0';

        ctx.imageSmoothingEnabled = false; ctx.drawImage(s.img, X0, Y0, S, S); ctx.imageSmoothingEnabled = true;
        ctx.strokeStyle = rgba(WH, .3); ctx.lineWidth = 1; ctx.strokeRect(X0, Y0, S, S);
        text(ctx, s.ans ? 'click anywhere for the next one' : 'which side of the critical point?', bx, 26, { s: 7, a: .6 });
        [['cold', 'ORDERED  ·  T < Tc', CY, 34], ['hot', 'DISORDERED  ·  T > Tc', VI, 58]].forEach(([key, label, c, y]) => {
          const hot = key === 'cold' ? hotA : hotB, mine = s.ans === key, truth = !!s.ans && (key === 'cold') === s.cold;
          rrect(ctx, bx, y, bw, 19, 9.5); ctx.fillStyle = rgba(c, mine ? .32 : hot ? .22 : .08); ctx.fill(); ctx.strokeStyle = rgba(truth ? GD : c, truth || mine || hot ? 1 : .45); ctx.lineWidth = truth ? 1.6 : 1; ctx.stroke();
          text(ctx, label, bx + bw / 2, y + 10, { al: 'center', base: 'middle', s: 7.5, w: 600, c, a: s.ans && !mine && !truth ? .4 : 1 });
        });
        // the temperature axis: hidden until the answer is in
        const ax = bx + 8, aw = bw - 16, ay = 132, tx = ax + aw * (.5 + s.d / .3);
        seg(ctx, ax, ay, ax + aw, ay, WH, .3); seg(ctx, ax + aw / 2, ay - 6, ax + aw / 2, ay + 6, GD, .9); text(ctx, 'Tc', ax + aw / 2, ay + 15, { s: 6.5, al: 'center', c: GD, a: .9 });
        text(ctx, 'colder', ax, ay + 15, { s: 6, a: .4 }); text(ctx, 'hotter', ax + aw, ay + 15, { s: 6, al: 'right', a: .4 });
        if (s.ans) {
          const row = (y, who, said, ok, extra) => { text(ctx, who, bx, y, { s: 7, a: .6 }); text(ctx, said, bx + 46, y, { s: 7.5, w: 600, a: .95 }); text(ctx, ok ? '✓' : '✗', bx + bw, y, { s: 9, w: 700, al: 'right', c: ok ? CY : CO, a: 1 }); if (extra) text(ctx, extra, bx + bw - 12, y, { s: 6.5, al: 'right', a: .5 }); };
          row(93, 'you', s.ans === 'cold' ? 'ordered' : 'disordered', s.right);
          row(106, 'classifier', s.p > .5 ? 'ordered' : 'disordered', s.botRight, `${Math.min(99, Math.round(Math.max(s.p, 1 - s.p) * 100))}% sure`);
          glow(ctx, tx, ay, 9, s.cold ? CY : VI, 1); ctx.beginPath(); ctx.arc(tx, ay, 2.6, 0, TAU); ctx.fillStyle = rgba(WH, 1); ctx.fill();
          text(ctx, `T = ${(1 + s.d).toFixed(2)} Tc`, clamp(tx, ax + 22, ax + aw - 22), ay - 9, { s: 7.5, w: 700, al: 'center', a: 1 });
        } else text(ctx, 'T = ?', ax + aw / 2, ay - 9, { s: 7.5, w: 600, al: 'center', a: .5 });
      },
    },

    /* ---------- fp: a Fabry–Pérot cavity used as a ruler for an unknown laser ---------- */
    fp: {
      title: 'Which laser?',
      how: 'Drag across the plot to move the mirror and find the resonances. “Mark” drops a marker at the mirror; then name the laser.',
      physics: 'A cavity transmits only when a whole number of half-wavelengths fits between its mirrors, so the resonances repeat every λ/2 of mirror travel. Measure across several of them to get the wavelength accurately.',
      POOL: [405, 532, 633, 671, 780, 852, 1064], SPAN: 1200,
      init(s) { s.streak = 0; this.round(s); },
      demo(s) { for (let b = 20; b < 500; b++) this.see(s, b); s.d = this.peak(s, 1); s.marks = [this.peak(s, 0), this.peak(s, 1)]; },
      round(s) {
        s.opts = this.POOL.slice().sort(() => Math.random() - .5).slice(0, 4).sort((a, b) => a - b);
        s.lam = s.opts[(Math.random() * 4) | 0]; s.off = Math.random() * s.lam / 2; s.d = 60 + Math.random() * 160;
        s.seen = new Float32Array(521).fill(-1); s.marks = []; s.grab = false; s.done = false; s.from = -1;
      },
      T(s, d) { return 1 / (1 + 151 * Math.sin(TAU * (d + s.off) / s.lam) ** 2); }, // mirrors of 85% reflectivity
      peak(s, k) { return s.lam / 2 * (k + 1) - s.off; },
      see(s, b) { if (s.seen[b] < 0) s.seen[b] = clamp(this.T(s, b / 520 * this.SPAN) * (1 + .04 * gauss()) + .012 * Math.abs(gauss()), 0, 1.08); },
      draw(s, ctx, dt) {
        const X0 = 30, X1 = 290, SP = this.SPAN, base = 118, top = 74, X = (d) => X0 + d / SP * (X1 - X0);
        if (s.pressed && !s.done && s.pressed.y > 60 && s.pressed.y < 128) s.grab = true;
        if (!s.down) { s.grab = false; s.from = -1; }
        if (s.grab) {
          s.d = clamp((s.x - X0) / (X1 - X0)) * SP;
          const b = Math.round(s.d / SP * 520), a = s.from < 0 ? b : s.from; for (let k = Math.min(a, b); k <= Math.max(a, b); k++) this.see(s, k); s.from = b;
        }
        const here = Math.round(s.d / SP * 520); this.see(s, here);
        const Tn = this.T(s, s.d);
        const mark = !s.done && inBox(s, 254, 136, 52, 16);
        if (s.pressed && mark) { s.marks.push(s.d); if (s.marks.length > 2) s.marks.shift(); }
        s.opts.forEach((lam, i) => {
          if (!(s.pressed && !s.done && inBox(s, 14 + i * 58, 136, 52, 16))) return;
          s.done = true; for (let b = 0; b <= 520; b++) this.see(s, b);
          if (lam === s.lam) { s.streak++; burst(s, 40 + i * 58, 144, 22, CY); say(s, `✓ ${lam} nm  ·  a resonance every ${(lam / 2).toFixed(1)} nm`, CY, 2.6, () => this.round(s)); }
          else { s.streak = 0; say(s, `✗ it was ${s.lam} nm  ·  resonances ${(s.lam / 2).toFixed(1)} nm apart`, CO, 3, () => this.round(s)); }
        });
        s.stat = `streak ${s.streak}`;

        // the cavity: fixed mirror, moving mirror, the field that builds up between them, and the photodiode
        const my = 36, m0 = 86, m1 = 176 + s.d / SP * 44, amp = Math.sqrt(Tn);
        rrect(ctx, 12, my - 7, 26, 14, 3); ctx.fillStyle = rgba(WH, .14); ctx.fill(); ctx.strokeStyle = rgba(WH, .5); ctx.lineWidth = 1; ctx.stroke(); text(ctx, 'laser  λ = ?', 12, my + 19, { s: 6.5, a: .5 });
        seg(ctx, 38, my, m0, my, CY, .8, 1.5);
        ctx.beginPath(); for (let x = m0; x <= m1; x += 1) { const u = (x - m0) / (m1 - m0), y = my + Math.sin(u * Math.PI * 9) * (1.5 + 11 * amp) * Math.cos(s.t * 9); x === m0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = rgba(CY, .25 + .75 * amp); ctx.lineWidth = 1.4; ctx.stroke();
        glow(ctx, (m0 + m1) / 2, my, 26, CY, .5 * Tn);
        [m0, m1].forEach((x, k) => { seg(ctx, x, my - 17, x, my + 17, WH, .95, 2.6); if (k) { seg(ctx, x + 2, my + 20, x + 2, my + 24, WH, .5); text(ctx, '↔ mirror', x + 2, my - 21, { s: 6.5, al: 'center', a: s.grab ? .95 : .5, c: s.grab ? CY : WH }); } });
        seg(ctx, m1 + 2, my, 272, my, CY, .95 * Tn, 1.5 + 2 * Tn);
        ctx.beginPath(); ctx.arc(276, my, 8, -Math.PI / 2, Math.PI / 2, true); ctx.closePath(); ctx.fillStyle = rgba(WH, .1 + .5 * Tn); ctx.fill(); ctx.strokeStyle = rgba(WH, .6); ctx.lineWidth = 1; ctx.stroke(); glow(ctx, 274, my, 15, CY, Tn);
        text(ctx, `${Math.round(Tn * 100)}%`, 306, my + 3.5, { s: 9, w: 700, al: 'right', mono: true, c: Tn > .5 ? CY : WH, a: .95 }); text(ctx, 'through', 306, my + 13, { s: 6, al: 'right', a: .45 });
        // the recorded scan
        seg(ctx, X0, base, X1, base, WH, .3);
        for (let d = 0; d <= SP; d += 100) { seg(ctx, X(d), base, X(d), base + (d % 400 ? 2 : 4), WH, .35); if (d % 400 === 0) text(ctx, d === SP ? `${d} nm` : String(d), X(d), base + 12, { s: 6.5, al: 'center', a: .5 }); }
        ctx.beginPath(); let pen = false;
        for (let b = 0; b <= 520; b++) { const v = s.seen[b]; if (v < 0) { pen = false; continue; } const x = X0 + b / 520 * (X1 - X0), y = base - v * (base - top); pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; }
        ctx.strokeStyle = rgba(s.done ? GD : CY, .95); ctx.lineWidth = 1.3; ctx.stroke();
        if (!s.grab && !s.done && !s.poster && s.seen.reduce((n, v) => n + (v >= 0), 0) < 6) text(ctx, 'drag here to scan the mirror', (X0 + X1) / 2, (base + top) / 2 + 6, { s: 7.5, al: 'center', w: 600, a: .4 + .2 * Math.sin(s.t * 4) });
        s.marks.forEach((d) => { seg(ctx, X(d), top - 6, X(d), base, GD, .9, 1, [3, 2]); text(ctx, String(Math.round(d)), X(d), top - 9, { s: 6.5, al: 'center', c: GD, a: .95 }); });
        if (s.marks.length === 2) { const a = Math.min(...s.marks), b = Math.max(...s.marks), y = top + 4; seg(ctx, X(a), y, X(b), y, GD, .7); text(ctx, `Δ = ${Math.round(b - a)} nm`, (X(a) + X(b)) / 2, y - 3, { s: 7, w: 700, al: 'center', c: GD, a: 1 }); }
        const hx = X(s.d); seg(ctx, hx, top - 2, hx, base + 3, WH, .8); ctx.beginPath(); ctx.arc(hx, base - s.seen[here] * (base - top), 2.6, 0, TAU); ctx.fillStyle = rgba(WH, 1); ctx.fill();
        if (!s.marks.some((d) => Math.abs(X(d) - hx) < 16)) text(ctx, `${Math.round(s.d)} nm`, clamp(hx, X0 + 10, X1 - 10), top - 9, { s: 6.5, al: 'center', a: .8 });
        // answers
        s.opts.forEach((lam, i) => button(s, ctx, 14 + i * 58, 136, 52, 16, `${lam} nm`, s.done && lam === s.lam ? GD : CY));
        button(s, ctx, 254, 136, 52, 16, 'mark', GD);
      },
    },

    /* ---------- star: read a temperature from the shape of a noisy black-body spectrum ---------- */
    star: {
      title: 'Star thermometer',
      how: 'Drag the temperature until the curve follows the measured points, then press Read. Within 6% counts.',
      physics: 'Planck’s law. A hotter body peaks at a shorter wavelength (Wien’s displacement) whatever its brightness, so the temperature is in the shape of the spectrum alone; for the hottest stars the peak leaves the window and only the slope is left to go on.',
      LO: 2500, HI: 14000,
      init(s) { s.streak = 0; this.round(s); },
      planck(nm, T) { const l = nm / 1000; return 1 / (l ** 5 * Math.expm1(14387.8 / (l * T))); },
      rgb(T) { const t = Math.round(T / 250) * 2.5; let r, g, b; if (t <= 66) { r = 255; g = 99.47 * Math.log(t) - 161.12; b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04; } else { r = 329.7 * (t - 60) ** -.1332; g = 288.12 * (t - 60) ** -.0755; b = 255; } return [r, g, b].map((v) => Math.round(clamp(v, 0, 255))).join(','); },
      round(s) {
        s.true = 3000 * 4 ** Math.random(); s.T = s.true > 6000 ? 4000 : 9000; s.grab = false; s.done = false;
        s.pts = Array.from({ length: 16 }, (_, i) => { const nm = 330 + i * 50; return { nm, v: this.planck(nm, s.true) * (1 + .06 * gauss()) }; });
        const max = Math.max(...s.pts.map((p) => p.v)); s.pts.forEach((p) => { p.v /= max; });
      },
      draw(s, ctx) {
        const L0 = 280, L1 = 1130, X0 = 26, X1 = 226, base = 112, top = 24, X = (nm) => X0 + (nm - L0) / (L1 - L0) * (X1 - X0), Y = (v) => base - clamp(v, 0, 1.3) * (base - top) / 1.3;
        const S0 = 40, S1 = 226, lo = Math.log(this.LO), hi = Math.log(this.HI), SX = (T) => S0 + (Math.log(T) - lo) / (hi - lo) * (S1 - S0);
        if (s.pressed && !s.done && s.pressed.y > 134 && s.pressed.x < 236) s.grab = true;
        if (!s.down) s.grab = false;
        if (s.grab) s.T = Math.round(Math.exp(lo + clamp((s.x - S0) / (S1 - S0)) * (hi - lo)) / 10) * 10;
        const read = !s.done && inBox(s, 246, 135, 60, 18);
        if (s.pressed && read) {
          const off = Math.abs(s.T / s.true - 1), pct = `${(off * 100).toFixed(off < .1 ? 1 : 0)}%`, tt = Math.round(s.true / 10) * 10; s.done = true;
          if (off <= .06) { s.streak++; burst(s, 274, 52, 24, GD); say(s, `✓ ${tt} K  ·  you were ${pct} off`, CY, 2.6, () => this.round(s)); }
          else { s.streak = 0; say(s, `✗ it is ${tt} K  ·  ${pct} off`, CO, 2.8, () => this.round(s)); }
        }
        s.stat = `streak ${s.streak}`;
        // the fitted curve takes whatever brightness matches the points best: only its shape is the player's
        const fit = (T) => { let a = 0, b = 0; s.pts.forEach((p) => { const f = this.planck(p.nm, T); a += p.v * f; b += f * f; }); return a / b; };
        const curve = (T, c, dash) => { const k = fit(T); ctx.beginPath(); for (let nm = L0; nm <= L1; nm += 10) { const y = Y(k * this.planck(nm, T)); nm === L0 ? ctx.moveTo(X(nm), y) : ctx.lineTo(X(nm), y); } ctx.strokeStyle = rgba(c, .95); ctx.lineWidth = 1.5; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]); return k; };
        seg(ctx, X0, base, X1, base, WH, .3);
        ['150,90,255', '80,120,255', '80,220,255', '110,255,140', '255,240,110', '255,160,80', '255,90,90'].forEach((c, i) => { ctx.fillStyle = rgba(c, .8); ctx.fillRect(X(380 + i * 53), base + 2, X(433) - X(380), 2.5); });
        [400, 700, 1000].forEach((nm) => { seg(ctx, X(nm), base, X(nm), base + 6, WH, .35); text(ctx, nm === 1000 ? '1000 nm' : String(nm), X(nm), base + 13, { s: 6.5, al: 'center', a: .5 }); });
        text(ctx, 'visible', X(565), base + 13, { s: 6, al: 'center', a: .35 });
        if (s.done) curve(s.true, GD, [4, 3]);
        const k = curve(s.T, CY), pk = 2897.8e3 / s.T;
        if (pk > L0 + 10 && pk < L1 - 10) { const y = Y(k * this.planck(pk, s.T)); seg(ctx, X(pk), y - 4, X(pk), y - 11, CY, .9); text(ctx, 'peak', X(pk), y - 14, { s: 6, al: 'center', c: CY, a: .9 }); }
        else text(ctx, pk <= L0 + 10 ? '← peak in the ultraviolet' : 'peak in the infrared →', pk <= L0 + 10 ? X0 + 4 : X1 - 4, top + 2, { s: 6, al: pk <= L0 + 10 ? 'left' : 'right', c: CY, a: .9 });
        s.pts.forEach((p) => { const x = X(p.nm); seg(ctx, x, Y(p.v * 1.06), x, Y(p.v * .94), WH, .6, .8); ctx.beginPath(); ctx.arc(x, Y(p.v), 1.9, 0, TAU); ctx.fillStyle = rgba(WH, .95); ctx.fill(); });
        // the star and the reading
        const col = this.rgb(s.T), cls = s.T < 3700 ? 'M' : s.T < 5200 ? 'K' : s.T < 6000 ? 'G' : s.T < 7500 ? 'F' : s.T < 10000 ? 'A' : 'B';
        glow(ctx, 274, 52, 30, col, .95); ctx.beginPath(); ctx.arc(274, 52, 9, 0, TAU); ctx.fillStyle = rgba(col, 1); ctx.fill();
        text(ctx, `${s.T} K`, 274, 98, { s: 12, w: 700, al: 'center', mono: true, a: 1 }); text(ctx, `${big('', 'your reading  ·  ')}class ${cls}`, 274, 110, { s: 6.5, al: 'center', a: .5 });
        const kx = SX(s.T), hot = s.grab || (s.inside && s.y > 134 && s.x < 236);
        text(ctx, 'T', 14, 146.5, { s: 8, w: 700, a: .8 }); seg(ctx, S0, 144, S1, 144, WH, .22, 2); [3000, 5000, 8000, 12000].forEach((T) => { seg(ctx, SX(T), 141, SX(T), 147, WH, .3); text(ctx, `${T / 1000}k`, SX(T), 155, { s: 6, al: 'center', a: .4 }); });
        ctx.beginPath(); ctx.arc(kx, 144, hot ? 6 : 5, 0, TAU); ctx.fillStyle = rgba(col, 1); ctx.fill(); ctx.strokeStyle = rgba(WH, .9); ctx.lineWidth = 1; ctx.stroke();
        button(s, ctx, 246, 135, 60, 18, 'READ', CY);
      },
    },

    /* ---------- trace: find an equipotential point by point, as with a probe in a water tray ---------- */
    trace: {
      title: 'Trace the line',
      how: 'Move the probe and watch the voltmeter. Click (or lift your finger) to pin six points that read the target voltage.',
      physics: 'This is how the experiment is done: an equipotential is found one point at a time with a probe. In a wide tray the lines between two electrodes come out as circles around each one, everywhere at right angles to the current.',
      A: [70, 82], B: [166, 82], BOX: [14, 18, 214, 128],
      init(s) { s.best = 0; s.target = 0; this.round(s); },
      demo(s) { s.target = 2; [-2.2, -1.2, 1.4].forEach((a) => { const p = this.ring(2); s.pins.push({ x: p.cx + p.r * Math.cos(a), y: 82 + p.r * Math.sin(a), e: .012 }); }); s.x = 118; s.y = 52; s.inside = true; },
      round(s) { const opts = [1.5, 2, 2.5, 3.5, 4, 4.5]; let v; do { v = opts[(Math.random() * 6) | 0]; } while (v === s.target); s.target = v; s.pins = []; s.done = false; s.armed = false; s.mean = 0; },
      V(x, y) { const r1 = Math.max(.5, Math.hypot(x - this.A[0], y - this.A[1])), r2 = Math.max(.5, Math.hypot(x - this.B[0], y - this.B[1])); return clamp(3 + 3 * Math.log(r2 / r1) / Math.log(18.2), 0, 6); },
      // the equipotential at v is a circle of Apollonius about one electrode
      ring(v) { const k = 18.2 ** ((v - 3) / 3), k2 = k * k; return { cx: (this.B[0] - k2 * this.A[0]) / (1 - k2), r: Math.abs(k * 96 / (1 - k2)) }; },
      draw(s, ctx) {
        const [bx, by, bw, bh] = this.BOX, inTray = s.x > bx + 2 && s.x < bx + bw - 2 && s.y > by + 2 && s.y < by + bh - 2, probe = inTray && (s.inside || s.down) && !s.done;
        if (s.pressed) s.armed = inTray;
        if (s.released && s.armed && inTray && !s.done) {
          s.armed = false;
          if (Math.min(Math.hypot(s.x - this.A[0], s.y - this.A[1]), Math.hypot(s.x - this.B[0], s.y - this.B[1])) < 8) say(s, 'that is the electrode itself', WH, 1.1);
          else if (s.pins.some((p) => Math.hypot(p.x - s.x, p.y - s.y) < 16)) say(s, 'too close to another pin  ·  spread them out', WH, 1.3);
          else {
            s.pins.push({ x: s.x, y: s.y, e: Math.abs(this.V(s.x, s.y) - s.target) });
            if (s.pins.length === 6) {
              s.done = true; s.mean = s.pins.reduce((a, p) => a + p.e, 0) / 6 * 1000; const good = s.mean <= 40;
              if (good) { s.best = s.best ? Math.min(s.best, s.mean) : s.mean; s.pins.forEach((p) => burst(s, p.x, p.y, 6, CY)); }
              say(s, good ? `mean error ${Math.round(s.mean)} mV ✓` : `mean error ${Math.round(s.mean)} mV  ·  40 or less to pass`, good ? CY : CO, 3.2, () => this.round(s));
            }
          }
        }
        const v = this.V(s.x, s.y), dv = v - s.target;
        s.stat = `pins ${s.pins.length} / 6${s.best ? `  ·  best ${Math.round(s.best)} mV` : ''}`;

        // the tray on its graph paper, and the two electrodes
        rrect(ctx, bx, by, bw, bh, 5); ctx.fillStyle = rgba(CY, .05); ctx.fill(); ctx.strokeStyle = rgba(WH, .35); ctx.lineWidth = 1; ctx.stroke();
        for (let x = bx + 12; x < bx + bw; x += 16) for (let y = by + 8; y < by + bh; y += 16) { ctx.fillStyle = rgba(WH, .1); ctx.fillRect(x, y, 1, 1); }
        if (s.done) { // the answer: the whole family of lines, and the one that was asked for
          ctx.save(); ctx.beginPath(); ctx.rect(bx + 1, by + 1, bw - 2, bh - 2); ctx.clip();
          [.75, 1.5, 2.25, 3, 3.75, 4.5, 5.25].forEach((u) => { if (u === 3) { seg(ctx, 118, by, 118, by + bh, WH, .16); return; } const g = this.ring(u); ctx.beginPath(); ctx.arc(g.cx, 82, g.r, 0, TAU); ctx.strokeStyle = rgba(WH, .16); ctx.lineWidth = 1; ctx.stroke(); });
          const g = this.ring(s.target); ctx.beginPath(); ctx.arc(g.cx, 82, g.r, 0, TAU); ctx.strokeStyle = rgba(GD, .95); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
        }
        [[this.A, CO, '+6 V'], [this.B, CY, '0 V']].forEach(([p, c, lab]) => { glow(ctx, p[0], p[1], 13, c, .7); ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, TAU); ctx.fillStyle = rgba(c, 1); ctx.fill(); ctx.strokeStyle = rgba(WH, .9); ctx.lineWidth = 1; ctx.stroke(); text(ctx, lab, p[0], p[1] + 17, { s: 6.5, al: 'center', w: 600, c, a: .9 }); });
        s.pins.forEach((p, i) => { const c = p.e <= .04 ? CY : p.e <= .12 ? WH : CO; ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, TAU); ctx.fillStyle = rgba(c, .95); ctx.fill(); ctx.strokeStyle = rgba(INK, 1); ctx.lineWidth = .8; ctx.stroke(); text(ctx, s.done ? `${Math.round(p.e * 1000)}` : String(i + 1), p.x + 6, p.y - 4, { s: 6.5, w: 700, c, a: 1 }); });
        if (probe) { const c = Math.abs(dv) <= .04 ? CY : WH; seg(ctx, s.x - 9, s.y, s.x - 3, s.y, c, .95); seg(ctx, s.x + 3, s.y, s.x + 9, s.y, c, .95); seg(ctx, s.x, s.y - 9, s.x, s.y - 3, c, .95); seg(ctx, s.x, s.y + 3, s.x, s.y + 9, c, .95); ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, TAU); ctx.strokeStyle = rgba(c, .95); ctx.lineWidth = 1; ctx.stroke(); }
        // the voltmeter: a reading, and a needle that shows which way the target lies
        const mx = 272, my = 96, R = 28, ang = (probe ? clamp(dv / .5, -1, 1) : 0) * 1.05 - Math.PI / 2;
        text(ctx, 'voltmeter', mx, 28, { s: 6.5, al: 'center', a: .5 }); text(ctx, probe ? `${v.toFixed(2)} V` : '– V', mx, 48, { s: 15, w: 700, al: 'center', mono: true, c: probe && Math.abs(dv) <= .04 ? CY : WH, a: 1 });
        ctx.beginPath(); ctx.arc(mx, my, R, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05); ctx.strokeStyle = rgba(WH, .3); ctx.lineWidth = 1; ctx.stroke();
        for (let k = -4; k <= 4; k++) { const a = -Math.PI / 2 + k * 1.05 / 4; seg(ctx, mx + Math.cos(a) * (R - (k ? 3 : 6)), my + Math.sin(a) * (R - (k ? 3 : 6)), mx + Math.cos(a) * R, my + Math.sin(a) * R, k ? WH : GD, k ? .4 : .95, k ? 1 : 1.4); }
        seg(ctx, mx, my, mx + Math.cos(ang) * (R - 5), my + Math.sin(ang) * (R - 5), probe && Math.abs(dv) <= .04 ? CY : WH, .95, 1.4); ctx.beginPath(); ctx.arc(mx, my, 2.4, 0, TAU); ctx.fillStyle = rgba(WH, .9); ctx.fill();
        text(ctx, 'low', mx - R, my + 9, { s: 6, al: 'center', a: .4 }); text(ctx, 'high', mx + R, my + 9, { s: 6, al: 'center', a: .4 });
        text(ctx, `target  ${s.target.toFixed(1)} V`, mx, 124, { s: 8, w: 700, al: 'center', c: GD, a: .95 });
        for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(mx - 25 + i * 10, 138, 3, 0, TAU); ctx.fillStyle = rgba(i < s.pins.length ? CY : WH, i < s.pins.length ? .95 : .15); ctx.fill(); }
        text(ctx, s.done ? big('error, mV', 'error at each pin, in mV') : 'pins placed', mx, 152, { s: 6, al: 'center', a: .4 });
      },
    },
  };

  const fresh = (game, poster) => ({ W, H, t: 0, x: -99, y: -99, inside: false, down: false, key: false, pressed: null, released: false, fx: [], msg: null, stat: '', poster, game });
  // one frame of a game at scale k, its top-left corner at (ox, oy) CSS pixels
  const paint = (s, ctx, k, dpr, ox, oy, dt) => {
    BIG = k < 1.45;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(k * dpr, 0, 0, k * dpr, ox * dpr, oy * dpr);
    s.game.draw(s, ctx, dt); if (!s.poster) overlay(s, ctx, dt);
    s.pressed = null; s.released = false;
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.setLineDash([]);
    if (s.cursor) [[INK, .8, 3.4], [WH, .95, 1.4]].forEach(([c, a, w]) => { ctx.beginPath(); ctx.arc(s.x, s.y, s.down ? 3.4 : 5, 0, TAU); ctx.strokeStyle = rgba(c, a); ctx.lineWidth = w; ctx.stroke(); });
  };

  /* ---- the bench: one dialog, built the first time a game is opened ---- */
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let bench = null;
  const makeBench = () => {
    const d = document.createElement('dialog'); d.className = 'bench'; d.setAttribute('aria-labelledby', 'bench-title');
    d.innerHTML = '<div class="bench-head"><div><p class="bench-kicker"></p><h2 id="bench-title"></h2></div><form method="dialog"><button class="bench-close">Close <span aria-hidden="true">×</span></button></form></div>'
      + '<div class="bench-stage"><canvas tabindex="0"></canvas></div>'
      + '<div class="bench-row"><p class="bench-how"></p><p class="bench-stat"></p></div>'
      + '<p class="bench-physics"></p><p class="bench-turn">Turn your phone sideways for a larger bench.</p>';
    document.body.append(d);
    const canvas = d.querySelector('canvas'), ctx = canvas.getContext('2d'), stat = d.querySelector('.bench-stat');
    let s = null, k = 1, dpr = 1, raf = 0, last = 0, shown = null, held = false, opens = 0, grow = null, speed = 0;
    const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, keys = new Set();
    // the cursor starts slowly, for the fine work, and gathers speed while a key is held
    const steer = (dt) => {
      if (!keys.size) { speed = 0; return; }
      speed = Math.min(150, (speed || 18) + 130 * dt);
      for (const key of keys) { s.x = clamp(s.x + ARROWS[key][0] * speed * dt, 1, W - 1); s.y = clamp(s.y + ARROWS[key][1] * speed * dt, 1, H - 1); }
    };
    // (layout width, not the rectangle on screen: the bench is scaled while it opens)
    const size = () => {
      const w = canvas.clientWidth; if (!w) return false;
      dpr = Math.min(2, devicePixelRatio || 1); k = w / W;
      const cw = Math.round(w * dpr), ch = Math.round(w / 2 * dpr); if (canvas.width === cw && canvas.height === ch) return false;
      canvas.width = cw; canvas.height = ch; return true; // (setting the size wipes the picture)
    };
    // `held`: the bench is still growing, and shows one still frame until it has arrived
    const frame = (now) => {
      raf = 0; if (!d.open || !s) return;
      const dt = clamp((now - last) / 1000 || 0, 0, .05); last = now; s.t += dt;
      steer(dt);
      try { paint(s, ctx, k, dpr, 0, 0, dt); } catch (err) { console.error(err); return; }
      if (s.stat !== shown) stat.textContent = shown = s.stat;
      if (!document.hidden && !held) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf && d.open && !held) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const pos = (e) => { const r = canvas.getBoundingClientRect(); s.x = (e.clientX - r.left) / r.width * W; s.y = (e.clientY - r.top) / r.height * H; };
    canvas.addEventListener('pointermove', (e) => { if (!s) return; pos(e); s.inside = true; s.cursor = false; });
    canvas.addEventListener('pointerdown', (e) => {
      if (!s) return; pos(e); s.inside = true; s.cursor = false; s.down = true; s.pressed = { x: s.x, y: s.y };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
      canvas.focus({ preventScroll: true }); e.preventDefault();
    });
    const up = (e) => { if (!s) return; if (s.down) { s.down = false; s.released = true; } if (e.pointerType !== 'mouse') s.inside = false; };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('pointerleave', () => { if (s && !s.down) s.inside = false; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    d.addEventListener('keydown', (e) => {
      if (!s || e.target.closest('button') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key in ARROWS) {
        e.preventDefault(); if (e.repeat) return;
        if (!s.cursor) { if (!s.inside) { s.x = W / 2; s.y = H / 2; } s.cursor = s.inside = true; }
        s.x = clamp(s.x + ARROWS[e.key][0], 1, W - 1); s.y = clamp(s.y + ARROWS[e.key][1], 1, H - 1); keys.add(e.key); // (a tap is one step)
      } else if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) { s.key = s.down = true; s.pressed = { x: s.x, y: s.y }; } }
    });
    const letGo = () => { keys.clear(); if (s) { if (s.key) s.released = true; s.key = s.down = false; } };
    d.addEventListener('keyup', (e) => { keys.delete(e.key); if (e.code === 'Space' && s && s.key) { s.released = true; s.key = s.down = false; } });
    addEventListener('blur', letGo);
    document.addEventListener('visibilitychange', wake);
    new ResizeObserver(() => { const wiped = size(); if (held) { if (wiped) frame(last); } else wake(); }).observe(canvas);
    d.addEventListener('click', (e) => { // a click on the backdrop closes
      const r = d.getBoundingClientRect();
      if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close();
    });
    d.addEventListener('close', () => { if (d.open) return; cancelAnimationFrame(raf); raf = 0; held = false; keys.clear(); s = d.state = null; document.body.classList.remove('dialog-open'); }); // (the event is late: the bench may already be open again)
    return {
      open(p, byKey) {
        const game = p.game, card = p.thumb.closest('.project-item, .horizon-research-card');
        d.querySelector('.bench-kicker').textContent = card?.querySelector('h3')?.textContent || '';
        d.querySelector('h2').textContent = game.title; d.querySelector('.bench-how').textContent = game.how; d.querySelector('.bench-physics').textContent = game.physics || ''; d.classList.toggle('bench--quiet', !!game.quiet);
        canvas.setAttribute('aria-label', `${game.title}, a game played with the pointer, or with the arrow keys and the space bar. ${game.how}`);
        s = d.state = fresh(game, false); shown = null; // d.state: the running game, for the console and the tests
        try { game.init(s); } catch (err) { console.error(err); s = null; return; }
        // the page keeps the width its scrollbar took, so nothing behind the bench moves when scrolling is locked
        document.documentElement.style.setProperty('--scrollbar', `${Math.max(0, innerWidth - document.documentElement.clientWidth)}px`);
        const run = ++opens; held = false; if (grow) { grow.cancel(); grow = null; }
        d.showModal(); document.body.classList.add('dialog-open'); canvas.focus({ preventScroll: true }); if (byKey) say(s, 'arrow keys move  ·  space presses', WH, 2.6);
        size();
        if (still.matches || !d.animate) { wake(); return; }
        // The bench grows out of the card's own picture. It carries one still frame while it travels, and the game
        // starts when it has arrived: the browser then has only a finished picture to move, which stays smooth on
        // a machine that draws without a graphics card.
        held = true; last = performance.now(); frame(last);
        const from = p.thumb.getBoundingClientRect(), to = canvas.getBoundingClientRect(), box = d.getBoundingClientRect();
        d.style.transformOrigin = `${to.left - box.left}px ${to.top - box.top}px`;
        const g = grow = d.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`, opacity: 0 }, { opacity: 1, offset: .45 }, { transform: 'none', opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.2,.75,.25,1)' });
        const arrive = () => { if (run !== opens || !held) return; held = false; wake(); };
        // (the first picture of the bench is the costly one: the journey starts once it is on screen)
        g.pause(); requestAnimationFrame(() => requestAnimationFrame(() => { if (run === opens) g.play(); }));
        g.finished.then(arrive, arrive); setTimeout(arrive, 1200);
      },
    };
  };

  /* ---- the cards: a still frame of each game, and the button that opens it ---- */
  const scratch = document.createElement('canvas'); scratch.width = scratch.height = 2;
  const blank = scratch.getContext('2d');
  const posters = [];
  thumbs.forEach((thumb) => {
    const game = games[thumb.dataset.game]; if (!game) return;
    const canvas = document.createElement('canvas'); canvas.className = 'project-canvas'; canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const name = document.createElement('span'); name.className = 'game-name'; name.textContent = game.title; name.setAttribute('aria-hidden', 'true');
    const play = document.createElement('button'); play.type = 'button'; play.className = 'game-play'; play.setAttribute('aria-label', `Play “${game.title}”`);
    play.innerHTML = '<span class="game-play-icon" aria-hidden="true"></span>Play';
    const p = { thumb, game, canvas, ctx, name, play, s: null, ready: false, dead: false, visible: false };
    thumb.addEventListener('click', (e) => { if (p.dead) return; (bench ||= makeBench()).open(p, e.detail === 0 && e.isTrusted); });
    thumb.append(name, play); thumb.classList.add('has-game');
    posters.push(p);
  });
  if (!posters.length) return;

  // The still frame: the game is set up, run for a second into a throwaway 2 px canvas so that it has settled, and
  // its last frame is drawn once. Nothing animates on the page itself.
  const fail = (p, err) => { // a broken game steps aside for its SVG drawing
    p.dead = true; p.canvas.remove(); p.name.remove(); p.play.remove(); p.thumb.classList.remove('is-live', 'has-game'); console.error(err);
  };
  const settle = (p) => { // one step of it; true when the game has settled
    if (!p.s) { p.s = fresh(p.game, true); p.game.init(p.s); if (p.game.demo) p.game.demo(p.s); p.steps = 0; }
    else if (p.steps < 30) { p.steps++; p.s.t += 1 / 30; paint(p.s, blank, 1, 1, 0, 0, 1 / 30); }
    return p.steps === 30;
  };
  const draw = (p) => {
    const r = { width: p.thumb.clientWidth, height: p.thumb.clientHeight }; if (p.dead || !r.width || !r.height) return;
    const dpr = Math.min(2, devicePixelRatio || 1), TOP = 30, k = Math.min(r.width / W, (r.height - TOP) / H); // the strip along the top belongs to the name and the button
    p.canvas.width = Math.round(r.width * dpr); p.canvas.height = Math.round(r.height * dpr);
    try {
      while (!settle(p));
      paint(p.s, p.ctx, k, dpr, (r.width - W * k) / 2, TOP + (r.height - TOP - H * k) / 2, 0);
    } catch (err) { fail(p, err); return; }
    p.w = r.width; p.h = r.height;
    if (!p.ready) { p.ready = true; p.thumb.prepend(p.canvas); p.thumb.classList.add('is-live'); }
  };
  // Nearly all of a still is preparation, so it is done well before the card scrolls into view, between frames and a
  // few milliseconds at a time: no frame has to wait for it. The picture itself then gets a turn of its own.
  const queue = [], later = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 100 }) : (f) => requestAnimationFrame(() => setTimeout(f));
  let booked = false;
  const next = () => { if (queue.length && !booked) { booked = true; later(work); } };
  const work = () => {
    const p = queue[0], until = performance.now() + 5; booked = false;
    if (p.settled) { draw(p); queue.shift(); }
    else try { while (!(p.settled = settle(p)) && performance.now() < until); } catch (err) { fail(p, err); queue.shift(); }
    next();
  };
  const find = (el) => posters.find((p) => p.thumb === el);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { const p = find(e.target); if (p && e.isIntersecting && !p.ready && !p.dead && !queue.includes(p)) queue.push(p); });
    if (!queue.length) return;
    // a still below the fold when the page arrives by a transition waits until that has finished
    const r = queue[0].thumb.getBoundingClientRect(), arrival = window.horizonArrival;
    if (arrival && !(r.bottom > 0 && r.top < innerHeight)) arrival.then(next); else next();
  }, { rootMargin: '1200px 0px' });
  const ro = new ResizeObserver((entries) => entries.forEach((e) => {
    const p = find(e.target); if (!p || !p.ready) return;
    if (Math.abs(p.thumb.clientWidth - p.w) >= 1 || Math.abs(p.thumb.clientHeight - p.h) >= 1) draw(p);
  }));
  posters.forEach((p) => { io.observe(p.thumb); ro.observe(p.thumb); });
})();
