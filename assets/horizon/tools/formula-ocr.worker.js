/* Formula recognition that runs entirely in the browser: pix2text-mfr-1.5 (MIT license, a TrOCR model with a DeiT
   encoder) on onnxruntime-web's WebAssembly backend. The model files are downloaded once from Hugging Face and kept in
   Cache Storage; the runtime comes from jsDelivr, pinned to one version. Images never leave the page.

   Messages in:  { type: 'recognize', pixels: Float32Array (1 × 3 × 384 × 384), model: { base, cache, files } }
   Messages out: { type: 'progress', loaded, total } | { type: 'result', latex, ms } | { type: 'error', message } */
const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/';
const BOS = 1, EOS = 2, FIRST_REAL_TOKEN = 4; // 0–3 are <pad> <s> </s> <unk>
const MAX_TOKENS = 300;

let ort = null, encoder = null, decoder = null, idToToken = [], loading = null;
const post = (message) => self.postMessage(message);

const fetchCached = async (model, name, onBytes) => {
  const url = model.base + name, cache = 'caches' in self ? await caches.open(model.cache).catch(() => null) : null;
  const hit = cache && await cache.match(url);
  if (hit) { const buffer = await hit.arrayBuffer(); onBytes(buffer.byteLength); return buffer; }
  const response = await fetch(url);
  if (!response.ok || !response.body) throw new Error(`The model could not be downloaded (${response.status}).`);
  const reader = response.body.getReader(), chunks = [];
  let received = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); received += value.length; onBytes(value.length); }
  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  if (cache) await cache.put(url, new Response(bytes)).catch(() => {});
  return bytes.buffer;
};

// GPT-2 style byte-level BPE: map the printable stand-in characters back to raw bytes
const byteDecoder = (() => {
  const bytes = [];
  for (let b = 33; b <= 126; b++) bytes.push(b);
  for (let b = 161; b <= 172; b++) bytes.push(b);
  for (let b = 174; b <= 255; b++) bytes.push(b);
  const chars = [...bytes];
  let extra = 0;
  for (let b = 0; b < 256; b++) if (!bytes.includes(b)) { bytes.push(b); chars.push(256 + extra++); }
  return new Map(chars.map((c, i) => [String.fromCodePoint(c), bytes[i]]));
})();
const decodeTokens = (ids) => {
  const text = ids.filter((id) => id >= FIRST_REAL_TOKEN).map((id) => idToToken[id] ?? '').join('');
  return new TextDecoder().decode(Uint8Array.from([...text].map((ch) => byteDecoder.get(ch) ?? 63)));
};

/* The model writes LaTeX as space-separated tokens ("\int _ { - \infty }"). Join them back into ordinary LaTeX,
   keeping a space only where removing it would change the meaning: after a control word that is followed by a
   letter ("\quad b", "\cdot x"). */
const tidyLatex = (spaced) => {
  let out = '';
  for (const token of spaced.trim().split(/\s+/)) {
    if (!token) continue;
    const afterWord = /\\[A-Za-z]+\*?$/.test(out) && /^[A-Za-z]/.test(token);
    const afterBreak = out.endsWith('\\\\') && token.startsWith('['); // "\\[" would read the bracket as the line break's spacing argument
    if (afterWord || afterBreak) out += ' ';
    out += token;
  }
  return out; // ("&{{}=x}" stays as the model writes it: the empty group gives "=" its relation spacing)
};

const load = async (model) => {
  const total = model.files.reduce((sum, file) => sum + file.size, 0);
  let loaded = 0, lastReport = 0;
  const onBytes = (n) => {
    loaded += n;
    const now = performance.now();
    if (now - lastReport > 120 || loaded >= total) { lastReport = now; post({ type: 'progress', loaded: Math.min(loaded, total), total }); }
  };
  const runtime = import(`${ORT}ort.wasm.min.mjs`).catch(() => { throw new Error('The recognition runtime could not be loaded. Check the connection and try again.'); });
  const [encoderBytes, decoderBytes, tokenizerBytes, loadedRuntime] = await Promise.all([...model.files.map((file) => fetchCached(model, file.name, onBytes)), runtime]);
  ort = loadedRuntime;
  ort.env.wasm.wasmPaths = ORT;
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  const tokenizer = JSON.parse(new TextDecoder().decode(tokenizerBytes));
  idToToken = [];
  for (const [token, id] of Object.entries(tokenizer.model.vocab)) idToToken[id] = token;
  for (const added of tokenizer.added_tokens ?? []) idToToken[added.id] = added.content;
  const options = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
  encoder = await ort.InferenceSession.create(new Uint8Array(encoderBytes), options);
  decoder = await ort.InferenceSession.create(new Uint8Array(decoderBytes), options);
};

const recognize = async (pixels) => {
  if (!encoder || !decoder) throw new Error('The model is not loaded yet.');
  const encoded = await encoder.run({ pixel_values: new ort.Tensor('float32', pixels, [1, 3, 384, 384]) });
  const hidden = encoded.last_hidden_state, ids = [BOS];
  // greedy decoding; this decoder has no key/value cache, so each step reruns the sequence
  for (let step = 0; step < MAX_TOKENS; step++) {
    const out = await decoder.run({ input_ids: new ort.Tensor('int64', BigInt64Array.from(ids, (id) => BigInt(id)), [1, ids.length]), encoder_hidden_states: hidden });
    const logits = out.logits.data, vocab = out.logits.dims[2], offset = (ids.length - 1) * vocab;
    let best = 0, bestValue = -Infinity;
    for (let v = 0; v < vocab; v++) if (logits[offset + v] > bestValue) { bestValue = logits[offset + v]; best = v; }
    if (best === EOS) break;
    ids.push(best);
  }
  return tidyLatex(decodeTokens(ids.slice(1)));
};

self.onmessage = async ({ data }) => {
  if (data.type !== 'recognize') return;
  try {
    loading ??= load(data.model);
    await loading;
    const start = performance.now(), latex = await recognize(data.pixels);
    post({ type: 'result', latex, ms: Math.round(performance.now() - start) });
  } catch (error) {
    if (!encoder || !decoder) loading = null;
    post({ type: 'error', message: error instanceof Error ? error.message : String(error) });
  }
};
