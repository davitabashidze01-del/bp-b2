/* Offline speech: Piper voices (ONNX) + espeak-ng phonemizer (WASM), all inside the browser.
   Voice models are downloaded once from Hugging Face and kept in Cache Storage. */
importScripts('vendor/ort/ort.wasm.min.js', 'vendor/piper/piper_phonemize.js');

ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL('vendor/ort/', self.location.href).href;

const HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/';
const VOICES = {
  ka: 'ka/ka_GE/natia/medium/ka_GE-natia-medium',
  en: 'en/en_US/lessac/medium/en_US-lessac-medium',
  de: 'de/de_DE/thorsten/medium/de_DE-thorsten-medium'
};
const CACHE = 'reader-voices-v1';
const PIPER = new URL('vendor/piper/', self.location.href).href;

const voices = {};      // lang -> {session, config}
const loading = {};     // lang -> Promise
let phon = null;        // {module: WebAssembly.Module, data: ArrayBuffer}

function post(msg) { self.postMessage(msg); }

async function cachedFetch(url, onProgress) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(url);
  if (hit) return hit;
  const res = await fetch(url);
  if (!res.ok) throw new Error('download failed ' + res.status);
  const total = +(res.headers.get('Content-Length') || 0);
  const reader = res.body.getReader();
  const parts = [];
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    loaded += value.length;
    if (onProgress) onProgress(loaded, total);
  }
  const blob = new Blob(parts);
  await cache.put(url, new Response(blob));
  return new Response(blob);
}

async function hasVoice(lang) {
  const cache = await caches.open(CACHE);
  return !!(await cache.match(HF + VOICES[lang] + '.onnx'));
}

function loadVoice(lang) {
  if (voices[lang]) return Promise.resolve(voices[lang]);
  if (loading[lang]) return loading[lang];
  loading[lang] = (async () => {
    const base = HF + VOICES[lang];
    const config = await (await cachedFetch(base + '.onnx.json')).json();
    const model = await (await cachedFetch(base + '.onnx', (loaded, total) => {
      post({ type: 'progress', lang, loaded, total });
    })).arrayBuffer();
    const session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'] });
    voices[lang] = { session, config };
    post({ type: 'ready', lang });
    return voices[lang];
  })();
  loading[lang].catch(() => { delete loading[lang]; });
  return loading[lang];
}

async function loadPhonemizer() {
  if (phon) return phon;
  const [w, d] = await Promise.all([
    fetch(PIPER + 'piper_phonemize.wasm').then((r) => r.arrayBuffer()),
    fetch(PIPER + 'piper_phonemize.data').then((r) => r.arrayBuffer())
  ]);
  phon = { module: await WebAssembly.compile(w), data: d };
  return phon;
}

async function phonemize(text, espeakVoice) {
  const p = await loadPhonemizer();
  let ids = null;
  let errText = '';
  const mod = await createPiperPhonemize({
    noInitialRun: true,
    print: (line) => { try { ids = JSON.parse(line).phoneme_ids; } catch (e) { /* not json */ } },
    printErr: (line) => { errText += line + '\n'; },
    locateFile: (f) => PIPER + f,
    instantiateWasm: (imports, done) => {
      WebAssembly.instantiate(p.module, imports).then((inst) => done(inst, p.module));
      return {};
    },
    getPreloadedPackage: () => p.data.slice(0)
  });
  mod.callMain(['-l', espeakVoice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']);
  if (!ids) throw new Error('phonemize failed ' + errText);
  return ids;
}

function toWav(samples, rate) {
  const n = samples.length;
  const buf = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (o, s) => { for (let i = 0; i < s.length; i++) buf.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); buf.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  buf.setUint32(16, 16, true); buf.setUint16(20, 1, true); buf.setUint16(22, 1, true);
  buf.setUint32(24, rate, true); buf.setUint32(28, rate * 2, true); buf.setUint16(32, 2, true); buf.setUint16(34, 16, true);
  w(36, 'data'); buf.setUint32(40, n * 2, true);
  let o = 44;
  for (let i = 0; i < n; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buf.setInt16(o, s < 0 ? s * 32768 : s * 32767, true);
    o += 2;
  }
  return buf.buffer;
}

// opts: length (slower = clearer), noise (lower = steadier), noiseW, pause (seconds of silence after the sentence)
async function speak(text, lang, opts = {}) {
  const { session, config } = await loadVoice(lang);
  const ids = await phonemize(text, config.espeak.voice);
  const inf = config.inference || {};
  const length = (inf.length_scale ?? 1) * (opts.length ?? 1);
  const noise = opts.noise ?? inf.noise_scale ?? 0.667;
  const noiseW = opts.noiseW ?? inf.noise_w ?? 0.8;
  const feeds = {
    input: new ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
    input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor('float32', Float32Array.from([noise, length, noiseW]), [3])
  };
  if (config.num_speakers > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]), [1]);
  const out = await session.run(feeds);
  const rate = config.audio.sample_rate;
  const voice = out.output.data;
  const pad = Math.round((opts.pause ?? 0.25) * rate);
  const samples = new Float32Array(voice.length + pad);
  samples.set(voice, 0);
  return toWav(samples, rate);
}

// One job at a time keeps memory low on phones.
let queue = Promise.resolve();
self.onmessage = (e) => {
  const m = e.data;
  if (m.type === 'speak') {
    queue = queue.then(async () => {
      try {
        const wav = await speak(m.text, m.lang, m.opts);
        self.postMessage({ type: 'audio', id: m.id, wav }, [wav]);
      } catch (err) {
        post({ type: 'error', id: m.id, message: String(err && err.message || err) });
      }
    });
  } else if (m.type === 'prepare') {
    Promise.all([loadVoice(m.lang), loadPhonemizer()])
      .then(() => post({ type: 'prepared', lang: m.lang }))
      .catch((err) => post({ type: 'error', lang: m.lang, message: String(err && err.message || err) }));
  } else if (m.type === 'status') {
    Promise.all(Object.keys(VOICES).map(async (l) => [l, await hasVoice(l)]))
      .then((pairs) => post({ type: 'status', voices: Object.fromEntries(pairs) }));
  } else if (m.type === 'remove') {
    caches.open(CACHE).then(async (c) => {
      await c.delete(HF + VOICES[m.lang] + '.onnx');
      await c.delete(HF + VOICES[m.lang] + '.onnx.json');
      delete voices[m.lang]; delete loading[m.lang];
      post({ type: 'removed', lang: m.lang });
    });
  }
};
