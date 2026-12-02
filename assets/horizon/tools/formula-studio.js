/* Formula Studio: a screenshot of a formula becomes LaTeX, and LaTeX becomes an SVG or a JPG. Recognition runs in a
   Web Worker in this browser (formula-ocr.worker.js) and the formula is typeset by a bundled MathJax
   (formula-renderer.js), loaded when the first formula is entered; nothing is uploaded. Ported from the Svelte
   component of the blog's Tools page. */
(() => {
  'use strict';
  const root = document.querySelector('[data-formula]'); if (!root) return;
  const HERE = document.currentScript ? document.currentScript.src : location.href;
  const $ = (name) => root.querySelector(`[data-fs="${name}"]`);
  const ui = Object.fromEntries(['remove', 'drop', 'image', 'empty', 'paste', 'choose', 'file', 'hint', 'image-error', 'recognize', 'cancel', 'progress', 'model-note', 'status', 'clear', 'copy', 'editor', 'state', 'preview', 'render-error', 'tex', 'svg', 'jpg', 'feedback'].map((k) => [k, $(k)]));
  if (Object.values(ui).some((node) => !node)) return;

  // The recognition model (pix2text-mfr-1.5, MIT license), pinned to one Hugging Face revision. Sizes in bytes, for the progress bar.
  const REVISION = '1cef9f0bdcd6a4c63df7de1311fb0894593340cc';
  const MODEL = {
    base: `https://huggingface.co/breezedeus/pix2text-mfr-1.5/resolve/${REVISION}/`,
    cache: `formula-ocr-pix2text-mfr-1.5-${REVISION.slice(0, 8)}`,
    files: [{ name: 'encoder_model.onnx', size: 87510770 }, { name: 'decoder_model.onnx', size: 32026253 }, { name: 'tokenizer.json', size: 113168 }],
  };
  const MB = Math.round(MODEL.files.reduce((sum, f) => sum + f.size, 0) / 1e6);
  const TYPES = ['image/png', 'image/jpeg', 'image/webp'];
  const EXAMPLES = [
    String.raw`\int_{-\infty}^{\infty} e^{-x^2}\,\mathrm{d}x = \sqrt{\pi}`,
    String.raw`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix},\qquad \det A = ad-bc`,
    String.raw`\lvert\psi\rangle = \alpha\lvert 0\rangle + \beta\lvert 1\rangle,\quad |\alpha|^2+|\beta|^2=1`,
  ];

  const s = {
    rendered: null, rendering: false, renderError: '',
    imageUrl: '', imageFile: null, imageName: '', imageBusy: false, imageError: '',
    model: 'unknown', // 'absent' | 'saved' (the files are in Cache Storage) | 'downloading' | 'ready'
    progress: 0, recognizing: false, ocrMessage: '', ocrError: false, feedback: '', exporting: false,
  };
  let worker = null, pending = null, renderTimer = 0, renderVersion = 0, imageVersion = 0, recognitionVersion = 0, renderer = null, shownLabel = '', shownPicture = null;
  const put = (node, str) => { if (node.textContent !== str) node.textContent = str; };

  // the page follows the state: every change ends in one call of this
  const show = () => {
    const latex = ui.editor.value, has = s.model === 'saved' || s.model === 'ready';
    ui.remove.hidden = !s.imageUrl; ui.image.hidden = !s.imageUrl; ui.empty.hidden = !!s.imageUrl;
    if (s.imageUrl && ui.image.src !== s.imageUrl) ui.image.src = s.imageUrl; else if (!s.imageUrl) ui.image.removeAttribute('src');
    ui.paste.disabled = ui.choose.disabled = s.imageBusy;
    put(ui.hint, s.imageBusy ? 'Preparing the image…' : s.imageName || 'PNG · JPG · WebP · up to 10 MB');
    ui['image-error'].hidden = !s.imageError; put(ui['image-error'], s.imageError);
    ui.recognize.disabled = !s.imageFile || s.imageBusy || !!s.imageError || s.recognizing;
    const label = s.recognizing ? (s.model === 'downloading' ? 'Downloading the model…' : 'Recognizing…') : has ? 'Recognize as LaTeX' : `Download the model and recognize (about ${MB} MB)`;
    if (shownLabel !== label + s.recognizing) { shownLabel = label + s.recognizing; ui.recognize.textContent = label; if (s.recognizing) { const spin = document.createElement('span'); spin.className = 'fs-spinner'; spin.setAttribute('aria-hidden', 'true'); ui.recognize.prepend(spin); } }
    ui.cancel.hidden = !s.recognizing;
    const loading = s.recognizing && s.model === 'downloading';
    ui.progress.hidden = !loading; ui.progress.setAttribute('aria-valuenow', Math.round(s.progress * 100)); ui.progress.firstElementChild.style.width = `${(s.progress * 100).toFixed(1)}%`;
    put(ui['model-note'], has ? 'The recognition model is saved in this browser.' : `Recognition runs in your browser. The first run downloads a model of about ${MB} MB and keeps it in the browser.`);
    put(ui.status, s.ocrMessage); ui.status.classList.toggle('is-error', s.ocrError);
    ui.clear.disabled = !latex || s.recognizing; ui.copy.disabled = !latex; ui.editor.disabled = s.recognizing;
    root.querySelectorAll('[data-example]').forEach((b) => { b.disabled = s.recognizing; });
    put(ui.state, s.rendering ? 'Typesetting…' : s.rendered ? 'Up to date' : '');
    ui.preview.setAttribute('aria-busy', s.rendering);
    const picture = s.rendered ? s.rendered.svg : s.renderError ? 'Correct the code to export' : s.rendering ? 'Typesetting the formula…' : 'The preview appears here once you enter a formula';
    if (picture !== shownPicture) {
      shownPicture = picture;
      if (s.rendered) ui.preview.innerHTML = picture; // (the typesetter's own SVG: it refuses scripts, links and embedded content)
      else { const p = document.createElement('p'); p.textContent = picture; ui.preview.replaceChildren(p); }
    }
    ui['render-error'].hidden = !s.renderError; put(ui['render-error'], s.renderError ? `LaTeX: ${s.renderError}` : '');
    ui.tex.disabled = !latex.trim(); ui.svg.disabled = ui.jpg.disabled = !s.rendered || s.exporting;
    put(ui.feedback, s.feedback);
  };

  /* ---- recognition ---- */
  const cached = async () => {
    if (!('caches' in window)) return false;
    try { const cache = await caches.open(MODEL.cache); return (await Promise.all(MODEL.files.map((f) => cache.match(MODEL.base + f.name)))).every(Boolean); } catch (err) { return false; }
  };
  const refreshModel = async () => { const saved = await cached(); if (s.model !== 'ready' && s.model !== 'downloading') { s.model = saved ? 'saved' : 'absent'; show(); } };
  const startWorker = () => {
    if (worker) return worker;
    worker = new Worker(new URL('formula-ocr.worker.js?v=tools-1', HERE), { type: 'module' });
    worker.onmessage = ({ data }) => {
      if (data.type === 'progress') {
        // once every byte has arrived the model is only starting up, which reads as recognizing
        const all = data.total && data.loaded >= data.total; s.progress = data.total ? data.loaded / data.total : 0;
        if (s.model !== 'ready') s.model = all ? 'saved' : 'downloading';
        if (all && s.recognizing) s.ocrMessage = 'Recognizing the formula…';
      }
      else if (data.type === 'ready') s.model = 'ready';
      else if (data.type === 'result') { s.model = 'ready'; if (pending) pending.resolve(data.latex); pending = null; }
      else if (data.type === 'error') { if (pending) pending.reject(new Error(data.message)); pending = null; if (s.model !== 'ready') { s.model = 'unknown'; refreshModel(); } }
      show();
    };
    worker.onerror = () => { if (pending) pending.reject(new Error('The recognition program stopped unexpectedly. Try again.')); pending = null; stopWorker(); };
    return worker;
  };
  const stopWorker = () => { if (worker) worker.terminate(); worker = null; pending = null; };
  const cancelRecognition = () => {
    if (!s.recognizing) return;
    // a running inference cannot be interrupted, so the worker is stopped; downloaded model files stay cached
    recognitionVersion++; stopWorker(); s.model = 'unknown'; refreshModel();
    s.ocrMessage = 'Cancelled. The code is unchanged.'; s.ocrError = false; s.recognizing = false; show();
  };

  /* Turn a screenshot into the model's input: crop away the empty margin around the formula, flip light-on-dark
     screenshots to dark-on-light, resize to 384 × 384 and normalise each RGB channel to [−1, 1] in channel-first
     order (the DeiT image processor's settings). */
  const imageToPixels = async (file) => {
    const SIZE = 384, MAX_SIDE = 2400, bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height)), width = Math.max(1, Math.round(bitmap.width * scale)), height = Math.max(1, Math.round(bitmap.height * scale));
    const source = document.createElement('canvas'); source.width = width; source.height = height;
    const sc = source.getContext('2d', { willReadFrequently: true }); if (!sc) throw new Error('The image could not be read.');
    sc.fillStyle = '#fff'; sc.fillRect(0, 0, width, height); sc.drawImage(bitmap, 0, 0, width, height); bitmap.close(); // (transparent PNGs become black on white)
    const { data } = sc.getImageData(0, 0, width, height), lum = (i) => .299 * data[i] + .587 * data[i + 1] + .114 * data[i + 2];
    // the background is the median luminance of the border
    const border = [];
    for (let x = 0; x < width; x++) border.push(lum(x * 4), lum(((height - 1) * width + x) * 4));
    for (let y = 0; y < height; y++) border.push(lum(y * width * 4), lum((y * width + width - 1) * 4));
    border.sort((a, b) => a - b);
    const background = border[Math.floor(border.length / 2)], invert = background < 110;
    // the box around everything that differs clearly from it
    let left = width, top = height, right = -1, bottom = -1;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (Math.abs(lum((y * width + x) * 4) - background) > 60) { if (x < left) left = x; if (x > right) right = x; if (y < top) top = y; if (y > bottom) bottom = y; }
    if (right < 0) { left = 0; top = 0; right = width - 1; bottom = height - 1; }
    const pad = Math.round(Math.max(right - left, bottom - top) * .04) + 6;
    left = Math.max(0, left - pad); top = Math.max(0, top - pad); right = Math.min(width - 1, right + pad); bottom = Math.min(height - 1, bottom + pad);
    const target = document.createElement('canvas'); target.width = target.height = SIZE;
    const tc = target.getContext('2d', { willReadFrequently: true }); if (!tc) throw new Error('The image could not be read.');
    tc.imageSmoothingEnabled = true; tc.imageSmoothingQuality = 'high'; tc.drawImage(source, left, top, right - left + 1, bottom - top + 1, 0, 0, SIZE, SIZE);
    const px = tc.getImageData(0, 0, SIZE, SIZE).data, plane = SIZE * SIZE, tensor = new Float32Array(3 * plane);
    for (let i = 0; i < plane; i++) for (let c = 0; c < 3; c++) { const v = invert ? 255 - px[i * 4 + c] : px[i * 4 + c]; tensor[c * plane + i] = (v / 255 - .5) / .5; }
    return tensor;
  };

  const setImage = async (file) => {
    if (!file) return;
    cancelRecognition();
    const version = ++imageVersion; s.imageError = '';
    if (!TYPES.includes(file.type)) { s.imageError = 'Choose a PNG, JPG or WebP image.'; show(); return; }
    if (file.size > 10 * 1024 * 1024) { s.imageError = 'The image is over 10 MB. Crop it to the formula first.'; show(); return; }
    s.imageBusy = true; show();
    let bitmap;
    try {
      bitmap = await createImageBitmap(file); // decoding here rejects broken files before recognition
      if (version !== imageVersion) return;
      if (s.imageUrl) URL.revokeObjectURL(s.imageUrl);
      s.imageUrl = URL.createObjectURL(file); s.imageFile = file; s.imageName = file.name || 'Pasted screenshot'; s.ocrMessage = ''; s.ocrError = false;
    } catch (err) { if (version === imageVersion) s.imageError = 'The image could not be read. Take the screenshot again.'; }
    finally { if (bitmap) bitmap.close(); if (version === imageVersion) s.imageBusy = false; show(); }
  };
  const removeImage = () => {
    cancelRecognition(); imageVersion++;
    if (s.imageUrl) URL.revokeObjectURL(s.imageUrl);
    s.imageFile = null; s.imageUrl = s.imageName = s.imageError = s.ocrMessage = ''; s.ocrError = false; s.imageBusy = false; ui.file.value = ''; show();
  };
  const pasteImage = async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.read) throw new Error();
      for (const item of await navigator.clipboard.read()) {
        const type = item.types.find((t) => TYPES.includes(t));
        if (type) { await setImage(new File([await item.getType(type)], 'Pasted screenshot', { type })); return; }
      }
      s.imageError = 'There is no image on the clipboard. Take a screenshot first.';
    } catch (err) { s.imageError = 'The clipboard could not be read. Press Ctrl+V / ⌘V, or use “Choose image”.'; }
    show();
  };
  const recognize = async () => {
    if (!s.imageFile || s.recognizing) return;
    const version = ++recognitionVersion;
    s.recognizing = true; s.ocrError = false;
    s.ocrMessage = s.model === 'saved' || s.model === 'ready' ? 'Recognizing the formula…' : `Downloading the recognition model (about ${MB} MB, first time only)…`;
    show();
    try {
      const pixels = await imageToPixels(s.imageFile), started = performance.now();
      const result = await new Promise((resolve, reject) => { pending = { resolve, reject }; startWorker().postMessage({ type: 'recognize', pixels, model: MODEL }, [pixels.buffer]); });
      if (version !== recognitionVersion) return;
      if (!result.trim()) throw new Error('No formula was recognized. Try a sharper screenshot that contains only the formula.');
      s.ocrMessage = `Done in ${((performance.now() - started) / 1000).toFixed(1)} s. Check subscripts, superscripts and symbols against the screenshot.`;
      s.feedback = ''; setLatex(result);
    } catch (err) {
      if (version === recognitionVersion) { s.ocrError = true; s.ocrMessage = err instanceof Error && err.message ? err.message : 'Recognition failed. Try again.'; }
    } finally { if (version === recognitionVersion) s.recognizing = false; show(); }
  };

  /* ---- typesetting and export ---- */
  const queueRender = () => {
    const value = ui.editor.value, version = ++renderVersion;
    clearTimeout(renderTimer);
    s.rendered = null; s.renderError = ''; s.feedback = ''; s.rendering = !!value.trim(); show();
    if (!value.trim()) return;
    renderTimer = setTimeout(async () => {
      let typeset = null, error = '';
      try { typeset = (await (renderer = renderer || import(new URL('formula-renderer.js?v=tools-1', HERE).href))).renderFormula; }
      catch (err) { renderer = null; error = 'The typesetter could not be loaded. Check the connection, then edit the formula to try again.'; } // (it is asked for again on the next change)
      if (version !== renderVersion) return;
      if (typeset) try { s.rendered = typeset(value); } catch (err) { error = err instanceof Error && err.message ? err.message : 'The formula cannot be typeset.'; }
      s.renderError = error; s.rendering = false; show();
    }, 220);
  };
  const setLatex = (value) => { ui.editor.value = value; queueRender(); };
  const download = (blob, name) => {
    const url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url; link.download = name; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const copyLatex = async () => {
    try { await navigator.clipboard.writeText(ui.editor.value); s.feedback = 'LaTeX copied.'; }
    catch (err) { ui.editor.focus(); ui.editor.select(); s.feedback = 'The code is selected. Press Ctrl+C / ⌘C to copy.'; }
    show();
  };
  const exportImage = async (format) => {
    const result = s.rendered; if (!result || s.exporting) return;
    s.exporting = true; show();
    let url = '';
    try {
      const svg = new Blob([result.svg], { type: 'image/svg+xml;charset=utf-8' });
      if (format === 'svg') download(svg, 'formula.svg');
      else {
        url = URL.createObjectURL(svg);
        const image = new Image(); image.src = url; await image.decode();
        const scale = Math.min(3, 8192 / Math.max(result.width, result.height), Math.sqrt(16e6 / (result.width * result.height)));
        const cv = document.createElement('canvas'); cv.width = Math.ceil(result.width * scale); cv.height = Math.ceil(result.height * scale);
        const c = cv.getContext('2d'); if (!c) throw new Error();
        c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(image, 0, 0, cv.width, cv.height);
        const blob = await new Promise((resolve) => cv.toBlob(resolve, 'image/jpeg', .96)); if (!blob) throw new Error();
        download(blob, 'formula.jpg');
      }
      s.feedback = `${format.toUpperCase()} created; the download has started.`;
    } catch (err) { s.feedback = 'The image could not be exported. Try again, or copy the LaTeX first.'; }
    finally { if (url) URL.revokeObjectURL(url); s.exporting = false; show(); }
  };

  ui.remove.addEventListener('click', removeImage);
  ui.paste.addEventListener('click', pasteImage);
  ui.choose.addEventListener('click', () => ui.file.click());
  ui.file.addEventListener('change', () => { setImage(ui.file.files && ui.file.files[0]); ui.file.value = ''; });
  ui.drop.addEventListener('dragover', (e) => { e.preventDefault(); ui.drop.classList.add('is-dragging'); });
  ui.drop.addEventListener('dragleave', () => ui.drop.classList.remove('is-dragging'));
  ui.drop.addEventListener('drop', (e) => { e.preventDefault(); ui.drop.classList.remove('is-dragging'); setImage(e.dataTransfer && e.dataTransfer.files[0]); });
  // a screenshot pasted anywhere on the page lands here
  addEventListener('paste', (e) => {
    const item = Array.from((e.clipboardData && e.clipboardData.items) || []).find((i) => i.type.startsWith('image/')), file = item && item.getAsFile();
    if (file) { e.preventDefault(); setImage(file); }
  });
  ui.recognize.addEventListener('click', recognize);
  ui.cancel.addEventListener('click', cancelRecognition);
  ui.clear.addEventListener('click', () => setLatex(''));
  ui.copy.addEventListener('click', copyLatex);
  ui.editor.addEventListener('input', queueRender);
  root.querySelectorAll('[data-example]').forEach((b) => b.addEventListener('click', () => setLatex(EXAMPLES[+b.dataset.example] || '')));
  ui.tex.addEventListener('click', () => { download(new Blob([ui.editor.value], { type: 'text/plain;charset=utf-8' }), 'formula.tex'); s.feedback = 'The LaTeX file is downloading.'; show(); });
  ui.svg.addEventListener('click', () => exportImage('svg'));
  ui.jpg.addEventListener('click', () => exportImage('jpg'));
  addEventListener('pagehide', (e) => { if (!e.persisted) stopWorker(); });

  show(); refreshModel();
  if (ui.editor.value.trim()) queueRender(); // (a formula the browser restored after a reload)
})();
