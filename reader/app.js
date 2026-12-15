import { importFile, importImages, isImage, segLang } from './import.js?v=3';

const $app = document.getElementById('app');
const audio = document.getElementById('audio');
const LANGS = { ka: 'ქართული', en: 'English', de: 'Deutsch' };
const CHARS_PER_SEC = 13;
const CLARITY = {
  natural: { label: 'ბუნებრივი', length: 1, noise: 0.667, noiseW: 0.8, pause: 0.15 },
  clear: { label: 'მკაფიო', length: 1.1, noise: 0.5, noiseW: 0.6, pause: 0.3 },
  very: { label: 'ძალიან მკაფიო', length: 1.25, noise: 0.4, noiseW: 0.5, pause: 0.45 }
};
const SAMPLE = {
  ka: 'გამარჯობა! ასე წაგიკითხავთ წიგნს, სიტყვა სიტყვით.',
  en: 'Hello! This is how I will read your book, word by word.',
  de: 'Hallo! So lese ich dir dein Buch vor, Wort für Wort.'
};
let clarity = localStorage.getItem('clarity') || 'clear';
let fixes = JSON.parse(localStorage.getItem('fixes') || '[]');
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function prepareText(s) {
  let t = s
    .replace(/\[\d{1,3}\]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\u00B9\u00B2\u00B3\u2070-\u2079]+/g, '')
    .replace(/\s+/g, ' ');
  for (const f of fixes) {
    if (!f.from) continue;
    t = t.replace(new RegExp('(^|[^\\p{L}])(' + escRe(f.from) + ')(?=$|[^\\p{L}])', 'giu'), (m, a) => a + f.to);
  }
  return t.trim() || s;
}
const AHEAD = 6;

/* ---------------- storage ---------------- */
const dbp = new Promise((ok, fail) => {
  const r = indexedDB.open('reader', 1);
  r.onupgradeneeded = () => {
    r.result.createObjectStore('content', { keyPath: 'id' });
    r.result.createObjectStore('meta', { keyPath: 'id' });
  };
  r.onsuccess = () => ok(r.result);
  r.onerror = () => fail(r.error);
});
async function tx(store, mode, fn) {
  const db = await dbp;
  return new Promise((ok, fail) => {
    const t = db.transaction(store, mode);
    const req = fn(t.objectStore(store));
    t.oncomplete = () => ok(req && req.result);
    t.onerror = () => fail(t.error);
  });
}
const dbGet = (s, k) => tx(s, 'readonly', (o) => o.get(k));
const dbAll = (s) => tx(s, 'readonly', (o) => o.getAll());
const dbPut = (s, v) => tx(s, 'readwrite', (o) => o.put(v));
const dbDel = (s, k) => tx(s, 'readwrite', (o) => o.delete(k));
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

/* ---------------- voices ---------------- */
// Built-in voices come from the public Piper catalog (free, no account). New ones appear here by themselves.
const CATALOG_URL = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/voices.json';
const DEFAULT_VOICE = {
  ka: 'ka/ka_GE/natia/medium/ka_GE-natia-medium',
  en: 'en/en_US/lessac/medium/en_US-lessac-medium',
  de: 'de/de_DE/thorsten/medium/de_DE-thorsten-medium'
};
const QUALITY = { x_low: 0, low: 1, medium: 2, high: 3 };
const QLABEL = { x_low: 'დაბალი', low: 'დაბალი', medium: 'საშუალო', high: 'მაღალი' };
const GENDER = {
  natia: 'ქალი', kerstin: 'ქალი', eva_k: 'ქალი', ramona: 'ქალი', thorsten: 'კაცი', thorsten_emotional: 'კაცი', karlsson: 'კაცი', pavoque: 'კაცი',
  lessac: 'ქალი', ljspeech: 'ქალი', amy: 'ქალი', kathleen: 'ქალი', kristin: 'ქალი', hfc_female: 'ქალი', hfc_male: 'კაცი', ryan: 'კაცი', joe: 'კაცი',
  john: 'კაცი', kusal: 'კაცი', bryce: 'კაცი', danny: 'კაცი', norman: 'კაცი', reza_ibrahim: 'კაცი', alan: 'კაცი', alba: 'ქალი', jenny_dioco: 'ქალი',
  northern_english_male: 'კაცი', southern_english_female: 'ქალი', cori: 'ქალი'
};
const BASE_CATALOG = [
  { key: 'ka_GE-natia-medium', path: DEFAULT_VOICE.ka, lang: 'ka', name: 'natia', region: 'GE', quality: 'medium', speakers: 1, size: 63 },
  { key: 'en_US-lessac-medium', path: DEFAULT_VOICE.en, lang: 'en', name: 'lessac', region: 'US', quality: 'medium', speakers: 1, size: 63 },
  { key: 'de_DE-thorsten-medium', path: DEFAULT_VOICE.de, lang: 'de', name: 'thorsten', region: 'DE', quality: 'medium', speakers: 1, size: 63 }
];
let catalog = JSON.parse(localStorage.getItem('catalog') || 'null') || BASE_CATALOG;
let choice = JSON.parse(localStorage.getItem('voiceChoice') || '{}'); // lang -> piper path or 'web:<name>'
const saveChoice = () => localStorage.setItem('voiceChoice', JSON.stringify(choice));
const have = {};      // piper path -> downloaded
const download = {};  // piper path -> {loaded,total}
let webVoices = [];   // online voices the browser offers for free (e.g. Microsoft Edge "Natural")

const worker = new Worker('tts-worker.js?v=2');
const jobs = new Map();
let jobId = 0;
worker.onmessage = (e) => {
  const m = e.data;
  if (m.type === 'audio') { jobs.get(m.id)?.ok(m.wav); jobs.delete(m.id); }
  else if (m.type === 'error' && m.id != null) { jobs.get(m.id)?.fail(new Error(m.message)); jobs.delete(m.id); }
  else if (m.type === 'error') { delete download[m.voice]; toast('ხმის ჩამოტვირთვა ვერ მოხერხდა. საჭიროა ინტერნეტი (ერთხელ).'); refreshVoiceUI(); }
  else if (m.type === 'progress') { download[m.voice] = m; refreshVoiceUI(); }
  else if (m.type === 'ready' || m.type === 'prepared') { delete download[m.voice]; have[m.voice] = true; refreshVoiceUI(); }
  else if (m.type === 'status') { Object.assign(have, m.voices); refreshVoiceUI(); }
  else if (m.type === 'removed') { have[m.voice] = false; refreshVoiceUI(); }
};
const askStatus = () => worker.postMessage({ type: 'status', voices: catalog.map((v) => v.path) });
askStatus();
function synth(text, voice) {
  return new Promise((ok, fail) => {
    const id = ++jobId;
    jobs.set(id, { ok, fail });
    worker.postMessage({ type: 'speak', id, text: prepareText(text), voice, opts: CLARITY[clarity] });
  });
}
function prepareVoice(path) {
  if (!have[path] && !download[path]) { download[path] = { loaded: 0, total: 0 }; worker.postMessage({ type: 'prepare', voice: path }); }
}

function loadWebVoices() {
  webVoices = speechSynthesis.getVoices().filter((v) => !v.localService && /^(ka|en|de)/i.test(v.lang));
  refreshVoiceUI();
}
if ('speechSynthesis' in window) { loadWebVoices(); speechSynthesis.addEventListener('voiceschanged', loadWebVoices); }
const webFor = (lang) => webVoices.filter((v) => v.lang.toLowerCase().startsWith(lang)).sort((a, b) => /natural/i.test(b.name) - /natural/i.test(a.name));
const autoWeb = (lang) => webFor(lang).find((v) => /natural/i.test(v.name));
function bestDownloaded(lang) {
  return catalog.filter((v) => v.lang === lang && have[v.path]).sort((a, b) => QUALITY[b.quality] - QUALITY[a.quality])[0]?.path;
}
function piperPath(lang) {
  const c = choice[lang];
  return c && !c.startsWith('web:') ? c : bestDownloaded(lang) || DEFAULT_VOICE[lang];
}
// Online browser voice when it is there, built-in voice otherwise (and always when offline).
function engineFor(lang) {
  const c = choice[lang];
  if (navigator.onLine && 'speechSynthesis' in window) {
    if (c && c.startsWith('web:')) { const v = webVoices.find((x) => x.name === c.slice(4)); if (v) return { web: v }; }
    if (!c) { const v = autoWeb(lang); if (v) return { web: v }; }
  }
  return { path: piperPath(lang) };
}
function activeId(lang) {
  const e = engineFor(lang);
  return e.web ? 'web:' + e.web.name : e.path;
}

async function refreshCatalog(force) {
  if (!navigator.onLine) return;
  if (!force && Date.now() - (+localStorage.getItem('catalogAt') || 0) < 12 * 3600e3) return;
  try {
    const all = await (await fetch(CATALOG_URL, { cache: 'no-store' })).json();
    const list = [];
    for (const v of Object.values(all)) {
      const fam = v.language && v.language.family;
      if (!LANGS[fam]) continue;
      const onnx = Object.keys(v.files || {}).find((f) => f.endsWith('.onnx'));
      if (!onnx) continue;
      list.push({ key: v.key, path: onnx.slice(0, -5), lang: fam, name: v.name, region: v.language.region, quality: v.quality, speakers: v.num_speakers, size: Math.round(v.files[onnx].size_bytes / 1e6) });
    }
    if (!list.length) return;
    catalog = list;
    localStorage.setItem('catalog', JSON.stringify(list));
    localStorage.setItem('catalogAt', Date.now());
    askStatus();
    autoUpgrade();
    refreshVoiceUI();
  } catch (e) { /* offline or catalog unavailable: keep the old list */ }
}
// A voice that was not in the catalog before, and is at least as good as the one in use, is downloaded and used.
function autoUpgrade() {
  const known = new Set(JSON.parse(localStorage.getItem('knownVoices') || '[]'));
  const first = known.size === 0;
  const fresh = catalog.filter((v) => !known.has(v.key));
  for (const v of catalog) known.add(v.key);
  localStorage.setItem('knownVoices', JSON.stringify([...known]));
  if (first) return;
  for (const lang of Object.keys(LANGS)) {
    const best = fresh.filter((v) => v.lang === lang).sort((a, b) => QUALITY[b.quality] - QUALITY[a.quality])[0];
    if (!best) continue;
    const cur = catalog.find((v) => v.path === piperPath(lang));
    if (cur && QUALITY[best.quality] < QUALITY[cur.quality]) continue;
    if (!(choice[lang] || '').startsWith('web:')) { choice[lang] = best.path; saveChoice(); }
    prepareVoice(best.path);
    toast(`ახალი ხმა (${LANGS[lang]}): ${best.name}. ჩამოიტვირთება და გამოიყენება.`);
  }
}
window.addEventListener('online', () => refreshCatalog());

/* ---------------- helpers ---------------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = {
  back: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  gear: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
  upload: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
  prev: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/></svg>',
  mark: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>',
  markOn: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>',
  camera: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.5-2h5L16 6h1.5A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>'
};
function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  return h ? `${h} სთ ${m} წთ` : `${Math.max(1, m)} წთ`;
}
let toastTimer;
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 4000);
}

/* ---------------- state ---------------- */
let metas = [];
let book = null;        // open book content
let meta = null;        // its meta (pos, marks, mistakes)
let tab = 'read';
let importing = null;
let quiz = null;
let searchQ = '';

async function loadMetas() {
  metas = (await dbAll('meta')).sort((a, b) => (b.opened || b.addedAt) - (a.opened || a.addedAt));
}
let saveTimer;
let saveTarget = null;
function saveMeta() {
  saveTarget = meta;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushMeta, 400);
}
function flushMeta() {
  clearTimeout(saveTimer);
  if (saveTarget) { const m = saveTarget; saveTarget = null; return dbPut('meta', m); }
}

/* ---------------- player ---------------- */
const P = { idx: 0, playing: false, waiting: false, rate: +(localStorage.getItem('rate') || 1), cache: new Map(), inflight: null, failed: new Set(), forcePiper: new Set() };
let utterToken = 0;
function engineAt(i) { return P.forcePiper.has(i) ? { path: piperPath(langOf(i)) } : engineFor(langOf(i)); }

function langOf(i) { return segLang(book.segs[i], book.lang); }
function prune() {
  for (const [k, u] of P.cache) if (k < P.idx - 2 || k > P.idx + AHEAD + 4) { URL.revokeObjectURL(u); P.cache.delete(k); }
}
function clearCache() { for (const u of P.cache.values()) URL.revokeObjectURL(u); P.cache.clear(); P.failed.clear(); P.forcePiper.clear(); }
function fill() {
  if (!book || P.inflight != null) return;
  const end = Math.min(book.segs.length, P.idx + AHEAD);
  for (let i = P.idx; i < end; i++) {
    if (!P.cache.has(i) && !P.failed.has(i) && engineAt(i).path) { request(i); return; }
  }
}
function request(i) {
  P.inflight = i;
  const id = book.id;
  synth(book.segs[i], engineAt(i).path)
    .then((wav) => {
      if (!book || book.id !== id) return;
      P.cache.set(i, URL.createObjectURL(new Blob([wav], { type: 'audio/wav' })));
      prune();
      if (P.waiting && P.idx === i) startAudio();
    })
    .catch(() => {
      if (!book || book.id !== id) return;
      P.failed.add(i);
      if (P.waiting && P.idx === i) {
        P.waiting = false;
        P.playing = false;
        updatePlayer();
        if (!navigator.onLine && !have[engineAt(i).path]) toast('ხმის ჩამოსატვირთად ერთხელ ინტერნეტი სჭირდება.');
        else toast('ამ ადგილის წაკითხვა ვერ მოხერხდა.');
      }
    })
    .finally(() => { P.inflight = null; fill(); });
}
function startAudio() {
  P.waiting = false;
  audio.src = P.cache.get(P.idx);
  audio.playbackRate = P.rate;
  audio.preservesPitch = true;
  audio.play().catch(() => {});
  updatePlayer();
}
function playAt(i) {
  if (!book) return;
  i = Math.max(0, Math.min(book.segs.length - 1, i));
  P.idx = i;
  P.playing = true;
  P.failed.delete(i);
  meta.pos = i;
  saveMeta();
  highlight(true);
  utterToken++;
  const eng = engineAt(i);
  if (eng.web) { speakWeb(i, eng.web); fill(); updateMedia(); return; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (P.cache.has(i)) startAudio();
  else { P.waiting = true; audio.pause(); updatePlayer(); }
  fill();
  updateMedia();
}
function nextSeg() {
  if (!P.playing || !book) return;
  if (P.idx + 1 < book.segs.length) playAt(P.idx + 1);
  else { P.playing = false; updatePlayer(); updateMedia(); }
}
function speakWeb(i, voice) {
  audio.pause();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(prepareText(book.segs[i]));
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = Math.max(0.5, Math.min(2.5, P.rate / CLARITY[clarity].length));
  const tok = utterToken;
  u.onend = () => { if (tok === utterToken) setTimeout(() => { if (tok === utterToken) nextSeg(); }, CLARITY[clarity].pause * 1000); };
  u.onerror = (e) => {
    if (tok !== utterToken || e.error === 'interrupted' || e.error === 'canceled') return;
    P.forcePiper.add(i); // online voice failed (e.g. connection lost): continue with the built-in one
    if (P.playing) playAt(i);
  };
  P.waiting = false;
  speechSynthesis.speak(u);
  updatePlayer();
}
function moveTo(i) {
  if (P.playing) return playAt(i);
  P.idx = Math.max(0, Math.min(book.segs.length - 1, i));
  meta.pos = P.idx;
  saveMeta();
  highlight(true);
  updatePlayer();
}
function pause() {
  P.playing = false; P.waiting = false; utterToken++;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  audio.pause(); updatePlayer(); updateMedia();
}
function toggle() { if (P.playing) pause(); else playAt(P.idx); }
audio.addEventListener('ended', nextSeg);
audio.addEventListener('pause', () => {
  // headphones removed or system pause
  if (P.playing && !P.waiting && !audio.ended && audio.currentTime < audio.duration - 0.05) { P.playing = false; updatePlayer(); updateMedia(); }
});
function setRate() {
  const rates = [0.75, 1, 1.25, 1.5, 1.75, 2];
  P.rate = rates[(rates.indexOf(P.rate) + 1) % rates.length] || 1;
  localStorage.setItem('rate', P.rate);
  audio.playbackRate = P.rate;
  if (P.playing && book && engineAt(P.idx).web) playAt(P.idx);
  updatePlayer();
}
function chapterAt(i) {
  let cur = null;
  for (const t of book.toc) { if (t.seg <= i) cur = t; else break; }
  return cur;
}
function updateMedia() {
  if (!('mediaSession' in navigator) || !book) return;
  const ch = chapterAt(P.idx);
  navigator.mediaSession.metadata = new MediaMetadata({
    title: book.title,
    artist: ch ? ch.title : '',
    artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }]
  });
  navigator.mediaSession.playbackState = P.playing ? 'playing' : 'paused';
}
if ('mediaSession' in navigator) {
  const set = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) { /* unsupported */ } };
  set('play', () => playAt(P.idx));
  set('pause', pause);
  set('previoustrack', () => playAt(P.idx - 1));
  set('nexttrack', () => playAt(P.idx + 1));
  set('seekbackward', () => playAt(P.idx - 1));
  set('seekforward', () => playAt(P.idx + 1));
}

/* ---------------- views ---------------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/');
  return { name: h[0] || 'library', id: h[1], tab: h[2] };
}
async function render() {
  const r = route();
  if (r.name === 'book' && r.id) {
    if (!book || book.id !== r.id) await openBook(r.id);
    if (!book) { location.hash = '#/'; return; }
    tab = r.tab || 'read';
    renderBook();
  } else {
    if (book) { closeBook(); await new Promise((r) => setTimeout(r, 0)); await loadMetas(); }
    if (r.name === 'settings') renderSettings();
    else renderLibrary();
  }
}
window.addEventListener('hashchange', render);

/* library */
function renderLibrary() {
  const last = metas.find((m) => m.opened);
  $app.innerHTML = `
  <main class="page" id="drop">
    <header class="bar">
      <h1 class="sr">ბიბლიოთეკა</h1>
      <label class="upload">${icon.upload}<span>ფაილის ატვირთვა<small>ნებისმიერი ფაილი ან ფოტო</small></span>
        <input type="file" id="file" multiple hidden></label>
      <label class="icon-btn cam" aria-label="ფოტოს გადაღება">${icon.camera}<input type="file" id="cam" accept="image/*" capture="environment" hidden></label>
      <a class="icon-btn" href="#/settings" aria-label="პარამეტრები">${icon.gear}</a>
    </header>
    ${importing ? `<div class="card importing" role="status"><div class="spinner"></div><span>${esc(importing.name)}<small>${esc(importing.step || 'იხსნება…')}</small></span></div>` : ''}
    ${last ? `<h2 class="label">გაგრძელება</h2>
    <a class="card cont" href="#/book/${last.id}">
      <span class="tag">${esc(last.type)}</span>
      <span class="grow"><b>${esc(last.title)}</b><small>${pct(last)}% · დარჩა ${fmtTime(remaining(last) / P.rate)}</small>
      <span class="bar-line"><i style="width:${pct(last)}%"></i></span></span>
      <span class="round">${icon.play}</span>
    </a>` : ''}
    <h2 class="label">ისტორია</h2>
    ${metas.length ? `<ul class="list">${metas.map((m) => `
      <li><a href="#/book/${m.id}"><span class="tag">${esc(m.type)}</span>
        <span class="grow"><b>${esc(m.title)}</b><small>${LANGS[m.lang] || ''} · ${pct(m)}%</small></span></a>
        <button class="icon-btn" data-del="${m.id}" aria-label="წაშლა: ${esc(m.title)}">${icon.trash}</button></li>`).join('')}</ul>`
    : `<p class="empty">ატვირთეთ წიგნი ან დოკუმენტი.</p>`}
  </main>`;
  const input = document.getElementById('file');
  input.onchange = () => input.files.length && addFiles([...input.files]);
  const cam = document.getElementById('cam');
  cam.onchange = () => cam.files.length && addFiles([...cam.files]);
  const drop = document.getElementById('drop');
  drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('drag'); };
  drop.ondragleave = () => drop.classList.remove('drag');
  drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('drag'); if (e.dataTransfer.files.length) addFiles([...e.dataTransfer.files]); };
  $app.querySelectorAll('[data-del]').forEach((b) => b.onclick = async () => {
    const m = metas.find((x) => x.id === b.dataset.del);
    if (!m || !confirm(`წაიშალოს „${m.title}“?`)) return;
    await dbDel('content', m.id); await dbDel('meta', m.id);
    await loadMetas(); renderLibrary();
  });
}
const pct = (m) => (m.segCount ? Math.round((100 * (m.pos || 0)) / Math.max(1, m.segCount - 1)) : 0);
const remaining = (m) => (m.chars * (1 - pct(m) / 100)) / CHARS_PER_SEC;

// Several photos at once become one document; other files are opened one by one.
async function addFiles(files) {
  const images = files.filter(isImage);
  const others = files.filter((f) => !isImage(f));
  let last = null;
  if (images.length) last = await addFile(images.length > 1 ? images : images[0], true);
  for (const f of others) last = (await addFile(f, false)) || last;
  if (last) location.hash = `#/book/${last}`;
}
async function addFile(file, images) {
  const list = Array.isArray(file) ? file : [file];
  importing = { name: list.length > 1 ? `${list.length} ფოტო` : list[0].name, step: '' };
  renderLibrary();
  try {
    const report = (step) => { importing.step = step; const s = document.querySelector('.importing small'); if (s) s.textContent = step; };
    const b = images ? await importImages(list, report) : await importFile(list[0], report);
    const m = { id: b.id, title: b.title, type: b.type, lang: b.lang, chars: b.chars, segCount: b.segs.length, addedAt: b.addedAt, pos: 0, marks: [], mistakes: [], opened: Date.now() };
    delete b.pos; delete b.marks; delete b.mistakes;
    await dbPut('content', b);
    await dbPut('meta', m);
    importing = null;
    await loadMetas();
    renderLibrary();
    return b.id;
  } catch (err) {
    importing = null;
    const msg = { type: 'ეს ფაილი ტექსტს არ შეიცავს ან ჯერ არ იხსნება.', empty: 'ფაილში ტექსტი ვერ მოიძებნა.' }[err.message] || 'ფაილის გახსნა ვერ მოხერხდა.';
    toast(`${list[0].name}: ${msg}`);
    renderLibrary();
    return null;
  }
}

/* book */
async function openBook(id) {
  const [c, m] = await Promise.all([dbGet('content', id), dbGet('meta', id)]);
  if (!c || !m) { book = null; return; }
  clearCache();
  book = c; meta = m;
  meta.opened = Date.now();
  saveMeta();
  P.idx = Math.min(meta.pos || 0, book.segs.length - 1);
  P.playing = false; P.waiting = false;
  quiz = null; searchQ = '';
  const need = new Set([book.lang]);
  if (book.lang !== 'ka' && book.segs.some((s, i) => i < 400 && segLang(s, book.lang) === 'ka')) need.add('ka');
  for (const l of need) { const e = engineFor(l); prepareVoice(e.web ? piperPath(l) : e.path); }
  await loadMetas();
}
function closeBook() {
  pause();
  flushMeta();
  clearCache();
  audio.removeAttribute('src');
  book = null; meta = null;
}

const TABS = [['read', 'კითხვა'], ['toc', 'შინაარსი'], ['quiz', 'ტესტი'], ['marks', 'სანიშნეები'], ['find', 'ძებნა']];
function renderBook() {
  $app.innerHTML = `
  <main class="book">
    <header class="bar">
      <a class="icon-btn" href="#/" aria-label="უკან ბიბლიოთეკაში">${icon.back}</a>
      <div class="grow"><h1>${esc(book.title)}</h1><small id="sub"></small></div>
      <button class="icon-btn" id="markBtn" aria-label="სანიშნე">${icon.mark}</button>
    </header>
    <nav class="tabs" role="tablist">${TABS.map(([k, l]) => `<a role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" href="#/book/${book.id}/${k}">${l}</a>`).join('')}</nav>
    <div id="voiceNote"></div>
    <section class="pane" id="pane"></section>
    <footer class="player">
      <div class="seek" id="seek" role="slider" aria-label="პროგრესი" aria-valuemin="0" aria-valuemax="100" tabindex="0"><i id="seekFill"></i></div>
      <div class="times"><span id="tNow"></span><span id="tLeft"></span></div>
      <div class="ctrls">
        <button class="pill" id="rate" aria-label="სიჩქარე"></button>
        <button class="icon-btn big" id="prev" aria-label="წინა წინადადება">${icon.prev}</button>
        <button class="play" id="play" aria-label="დაკვრა ან პაუზა"></button>
        <button class="icon-btn big" id="next" aria-label="შემდეგი წინადადება">${icon.next}</button>
        <button class="pill" id="again" aria-label="გაიმეორე წინადადება">გაიმეორე</button>
      </div>
    </footer>
  </main>`;
  document.getElementById('play').onclick = toggle;
  document.getElementById('prev').onclick = () => (P.playing ? playAt(P.idx - 1) : moveTo(P.idx - 1));
  document.getElementById('next').onclick = () => (P.playing ? playAt(P.idx + 1) : moveTo(P.idx + 1));
  document.getElementById('again').onclick = () => playAt(P.idx);
  document.getElementById('rate').onclick = setRate;
  document.getElementById('markBtn').onclick = toggleMark;
  const seek = document.getElementById('seek');
  const seekTo = (x) => { const r = seek.getBoundingClientRect(); moveTo(Math.round(((x - r.left) / r.width) * (book.segs.length - 1))); };
  seek.onclick = (e) => seekTo(e.clientX);
  seek.onkeydown = (e) => { if (e.key === 'ArrowRight') moveTo(P.idx + 10); if (e.key === 'ArrowLeft') moveTo(P.idx - 10); };
  renderPane();
  updatePlayer();
  refreshVoiceUI();
}

function renderPane() {
  const pane = document.getElementById('pane');
  if (!pane) return;
  pane.className = 'pane ' + tab;
  if (tab === 'read') {
    const marks = new Set(meta.marks);
    pane.innerHTML = `<article class="text" lang="${book.lang}">${book.paras.map((p) => {
      const inner = p.s.map((i) => `<span class="s${marks.has(i) ? ' mk' : ''}" data-i="${i}">${esc(book.segs[i])}</span>`).join(' ');
      return p.h ? `<h${p.h + 1}>${inner}</h${p.h + 1}>` : `<p>${inner}</p>`;
    }).join('')}</article>`;
    pane.onclick = (e) => { const s = e.target.closest('.s'); if (s) playAt(+s.dataset.i); };
    pane.onscroll = () => { pane.userScroll = Date.now(); };
    pane.userScroll = 0;
    highlight(true, true);
  } else if (tab === 'toc') {
    const cur = chapterAt(P.idx);
    pane.innerHTML = book.toc.length
      ? `<ol class="toc">${book.toc.map((t, k) => `<li class="lv${t.level || 1}${cur === t ? ' on' : ''}"><button data-go="${t.seg}"><span>${esc(t.title)}</span><small>${Math.round((100 * t.seg) / Math.max(1, book.segs.length - 1))}%</small></button></li>`).join('')}</ol>`
      : `<p class="empty">ამ ფაილს სარჩევი არ აქვს.</p>`;
    pane.onclick = (e) => { const b = e.target.closest('[data-go]'); if (b) { moveTo(+b.dataset.go); location.hash = `#/book/${book.id}/read`; } };
  } else if (tab === 'marks') {
    const list = [...meta.marks].sort((a, b) => a - b);
    pane.innerHTML = list.length
      ? `<ul class="list marks">${list.map((i) => `<li><button class="grow" data-go="${i}"><small>${Math.round((100 * i) / Math.max(1, book.segs.length - 1))}%</small>${esc(book.segs[i].slice(0, 160))}</button><button class="icon-btn" data-unmark="${i}" aria-label="სანიშნის წაშლა">${icon.trash}</button></li>`).join('')}</ul>`
      : `<p class="empty">სანიშნეები ჯერ არ არის. დააჭირეთ ${icon.mark} ღილაკს ზემოთ.</p>`;
    pane.onclick = (e) => {
      const g = e.target.closest('[data-go]');
      const u = e.target.closest('[data-unmark]');
      if (u) { meta.marks = meta.marks.filter((x) => x !== +u.dataset.unmark); saveMeta(); renderPane(); updateMarkBtn(); }
      else if (g) { moveTo(+g.dataset.go); location.hash = `#/book/${book.id}/read`; }
    };
  } else if (tab === 'find') {
    pane.innerHTML = `<label class="search"><input type="search" id="q" placeholder="ძებნა წიგნში" value="${esc(searchQ)}" aria-label="ძებნა წიგნში"></label><ul class="list results" id="res"></ul>`;
    const q = document.getElementById('q');
    const run = () => {
      searchQ = q.value.trim();
      const res = document.getElementById('res');
      if (searchQ.length < 2) { res.innerHTML = ''; return; }
      const needle = searchQ.toLowerCase();
      const hits = [];
      for (let i = 0; i < book.segs.length && hits.length < 100; i++) if (book.segs[i].toLowerCase().includes(needle)) hits.push(i);
      const mark = (s) => esc(s).replace(new RegExp(searchQ.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[&<>"']/g, (c) => esc(c)), 'gi'), (x) => `<mark>${x}</mark>`);
      res.innerHTML = hits.length ? hits.map((i) => `<li><button class="grow" data-go="${i}"><small>${Math.round((100 * i) / Math.max(1, book.segs.length - 1))}%</small>${mark(book.segs[i].slice(0, 220))}</button></li>`).join('') : '<li class="empty">ვერაფერი მოიძებნა.</li>';
    };
    q.oninput = run;
    run();
    pane.onclick = (e) => { const g = e.target.closest('[data-go]'); if (g) { moveTo(+g.dataset.go); location.hash = `#/book/${book.id}/read`; } };
    q.focus();
  } else if (tab === 'quiz') {
    renderQuiz(pane);
  }
}

function highlight(scroll, instant) {
  const pane = document.getElementById('pane');
  if (pane && tab === 'read') {
    pane.querySelector('.s.cur')?.classList.remove('cur');
    const el = pane.querySelector(`.s[data-i="${P.idx}"]`);
    if (el) {
      el.classList.add('cur');
      if (scroll && Date.now() - (pane.userScroll || 0) > 3500) {
        const top = el.offsetTop - pane.clientHeight / 3;
        pane.scrollTo({ top, behavior: instant ? 'auto' : 'smooth' });
        setTimeout(() => { pane.userScroll = 0; }, 50);
      }
    }
  }
  updatePlayer();
}
function updatePlayer() {
  if (!book) return;
  const play = document.getElementById('play');
  if (!play) return;
  play.innerHTML = P.waiting ? '<span class="spinner light"></span>' : P.playing ? icon.pause : icon.play;
  document.getElementById('rate').textContent = P.rate + '×';
  const frac = P.idx / Math.max(1, book.segs.length - 1);
  document.getElementById('seekFill').style.width = (frac * 100).toFixed(2) + '%';
  document.getElementById('seek').setAttribute('aria-valuenow', Math.round(frac * 100));
  const left = (book.chars * (1 - frac)) / CHARS_PER_SEC / P.rate;
  document.getElementById('tNow').textContent = Math.round(frac * 100) + '%';
  document.getElementById('tLeft').textContent = 'დარჩა ' + fmtTime(left);
  const ch = chapterAt(P.idx);
  document.getElementById('sub').textContent = ch ? ch.title : `${book.type} · ${LANGS[book.lang] || ''}`;
  updateMarkBtn();
}
function updateMarkBtn() {
  const b = document.getElementById('markBtn');
  if (!b) return;
  const on = meta.marks.includes(P.idx);
  b.innerHTML = on ? icon.markOn : icon.mark;
  b.setAttribute('aria-pressed', on);
}
function toggleMark() {
  const i = P.idx;
  meta.marks = meta.marks.includes(i) ? meta.marks.filter((x) => x !== i) : [...meta.marks, i];
  saveMeta();
  document.querySelector(`.s[data-i="${i}"]`)?.classList.toggle('mk', meta.marks.includes(i));
  updateMarkBtn();
  toast(meta.marks.includes(i) ? 'სანიშნე დაემატა.' : 'სანიშნე წაიშალა.');
}

/* quiz: questions are built from the book itself, offline and without limits */
function words(s) { return s.match(/[\p{L}][\p{L}\-’']*/gu) || []; }
let vocab = null;
function buildVocab() {
  const counts = new Map();
  for (const s of book.segs) for (const w of words(s)) if (w.length >= 5) counts.set(w.toLowerCase(), w);
  vocab = [...counts.values()];
}
function makeQuestion(range) {
  if (!vocab) buildVocab();
  const pickFromMistakes = meta.mistakes.length && Math.random() < 0.4;
  for (let tries = 0; tries < 60; tries++) {
    let i;
    if (pickFromMistakes && tries === 0) i = meta.mistakes[Math.floor(Math.random() * meta.mistakes.length)];
    else i = range[0] + Math.floor(Math.random() * (range[1] - range[0]));
    const s = book.segs[i];
    if (!s || s.length < 40 || s.length > 260) continue;
    const ws = words(s).filter((w, k) => k > 0 && w.length >= 5);
    if (!ws.length) continue;
    const target = ws.sort((a, b) => b.length - a.length)[Math.floor(Math.random() * Math.min(2, ws.length))];
    const geo = /[\u10A0-\u10FF]/.test(target);
    const pool = vocab.filter((w) => w.toLowerCase() !== target.toLowerCase() && /[\u10A0-\u10FF]/.test(w) === geo && Math.abs(w.length - target.length) <= 3);
    if (pool.length < 3) continue;
    const opts = new Set([target]);
    while (opts.size < 4) opts.add(pool[Math.floor(Math.random() * pool.length)]);
    const options = [...opts].sort(() => Math.random() - 0.5);
    const at = s.indexOf(target);
    return { i, target, options, before: s.slice(0, at), after: s.slice(at + target.length), picked: null };
  }
  return null;
}
function quizRange() {
  if (!quiz || quiz.scope === 'all' || !book.toc.length) return [0, book.segs.length];
  const k = +quiz.scope;
  const start = book.toc[k].seg;
  const end = k + 1 < book.toc.length ? book.toc[k + 1].seg : book.segs.length;
  return end - start > 3 ? [start, end] : [0, book.segs.length];
}
function renderQuiz(pane) {
  if (!quiz) { quiz = { scope: 'all', n: 0, right: 0 }; quiz.q = makeQuestion(quizRange()); }
  const q = quiz.q;
  pane.innerHTML = `
    <div class="quiz">
      <div class="qhead">
        <span>კითხვა ${quiz.n + 1} · სწორი ${quiz.right} / ${quiz.n}</span>
        ${book.toc.length ? `<select id="scope" aria-label="რომელი ნაწილიდან"><option value="all">მთელი წიგნი</option>${book.toc.map((t, k) => `<option value="${k}" ${String(k) === quiz.scope ? 'selected' : ''}>${esc(t.title.slice(0, 40))}</option>`).join('')}</select>` : ''}
      </div>
      ${q ? `<p class="qtext">${esc(q.before)}<span class="blank">${q.picked ? esc(q.target) : '______'}</span>${esc(q.after)}</p>
      <div class="opts">${q.options.map((o) => {
        let c = '';
        if (q.picked) { if (o === q.target) c = 'ok'; else if (o === q.picked) c = 'bad'; }
        return `<button class="opt ${c}" data-opt="${esc(o)}" ${q.picked ? 'disabled' : ''}>${esc(o)}</button>`;
      }).join('')}</div>
      ${q.picked ? `<div class="fb ${q.picked === q.target ? 'ok' : 'bad'}">${q.picked === q.target ? 'სწორია!' : `სწორი პასუხია: <b>${esc(q.target)}</b>`}</div>
      <div class="row"><button class="ghost" id="listen">მოისმინე</button><button class="primary" id="nextQ">შემდეგი კითხვა</button></div>` : ''}`
      : '<p class="empty">ამ ნაწილიდან კითხვის შედგენა ვერ მოხერხდა.</p>'}
    </div>`;
  const sc = document.getElementById('scope');
  if (sc) sc.onchange = () => { quiz.scope = sc.value; quiz.q = makeQuestion(quizRange()); renderQuiz(pane); };
  pane.onclick = (e) => {
    const o = e.target.closest('[data-opt]');
    if (o && q && !q.picked) {
      q.picked = o.dataset.opt;
      quiz.n++;
      if (q.picked === q.target) { quiz.right++; meta.mistakes = meta.mistakes.filter((x) => x !== q.i); }
      else if (!meta.mistakes.includes(q.i)) meta.mistakes = [...meta.mistakes, q.i].slice(-200);
      saveMeta();
      renderQuiz(pane);
    } else if (e.target.closest('#nextQ')) { quiz.q = makeQuestion(quizRange()); renderQuiz(pane); }
    else if (e.target.closest('#listen')) { playAt(q.i); }
  };
}

/* settings */
const sampleAudio = new Audio();
// Plays a short line with a given voice id ('web:<name>' or a piper path), or the voice in use for a language.
async function hear(text, lang, id) {
  id = id || activeId(lang);
  if (id.startsWith('web:')) {
    const v = webVoices.find((x) => x.name === id.slice(4));
    if (v) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(prepareText(text));
      u.voice = v; u.lang = v.lang; u.rate = 1 / CLARITY[clarity].length;
      speechSynthesis.speak(u);
      return;
    }
    id = piperPath(lang);
  }
  try {
    const wav = await synth(text, id);
    sampleAudio.src = URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }));
    sampleAudio.play().catch(() => {});
  } catch (e) { toast('მოსმენა ვერ მოხერხდა. ხმა ჯერ ჩამოსატვირთია.'); }
}
const expanded = {};
let catalogChecked = false;
function renderSettings() {
  $app.innerHTML = `
  <main class="page">
    <header class="bar"><a class="icon-btn" href="#/" aria-label="უკან">${icon.back}</a><h1 class="grow">პარამეტრები</h1></header>
    <div id="voices"></div>
    <h2 class="label">სიცხადე</h2>
    <div class="seg" role="radiogroup" aria-label="სიცხადე">${Object.entries(CLARITY).map(([k, c]) => `<button role="radio" aria-checked="${k === clarity}" class="${k === clarity ? 'on' : ''}" data-cl="${k}">${c.label}</button>`).join('')}</div>
    <h2 class="label">წარმოთქმის გასწორება</h2>
    <form class="fix" id="fixForm">
      <input id="fixFrom" placeholder="სიტყვა" aria-label="სიტყვა" required>
      <input id="fixTo" placeholder="როგორ წაიკითხოს" aria-label="როგორ წაიკითხოს" required>
      <button class="pill" type="submit">დამატება</button>
    </form>
    <ul class="list fixes" id="fixes"></ul>
  </main>`;
  document.querySelector('.seg').onclick = (e) => {
    const b = e.target.closest('[data-cl]');
    if (!b) return;
    clarity = b.dataset.cl;
    localStorage.setItem('clarity', clarity);
    renderSettings();
    hear(SAMPLE.ka, 'ka');
  };
  document.getElementById('fixForm').onsubmit = (e) => {
    e.preventDefault();
    const from = document.getElementById('fixFrom').value.trim();
    const to = document.getElementById('fixTo').value.trim();
    if (!from || !to) return;
    fixes = [...fixes.filter((f) => f.from.toLowerCase() !== from.toLowerCase()), { from, to }];
    localStorage.setItem('fixes', JSON.stringify(fixes));
    renderSettings();
  };
  renderFixes();
  refreshVoiceUI();
  if (!catalogChecked) { catalogChecked = true; refreshCatalog(true); }
}
function renderFixes() {
  const ul = document.getElementById('fixes');
  if (!ul) return;
  ul.innerHTML = fixes.map((f, k) => `<li><span class="grow"><b>${esc(f.from)}</b><small>→ ${esc(f.to)}</small></span>
    <button class="pill" data-hear="${k}">მოსმენა</button><button class="icon-btn" data-rmfix="${k}" aria-label="წაშლა">${icon.trash}</button></li>`).join('');
  ul.onclick = (e) => {
    const h = e.target.closest('[data-hear]');
    const r = e.target.closest('[data-rmfix]');
    if (h) { const f = fixes[+h.dataset.hear]; hear(f.from, segLang(f.from, 'en')); }
    if (r) { fixes.splice(+r.dataset.rmfix, 1); localStorage.setItem('fixes', JSON.stringify(fixes)); renderFixes(); }
  };
}
function voiceRows(lang) {
  const act = activeId(lang);
  const rows = webFor(lang).map((v) => ({
    id: 'web:' + v.name,
    title: v.name.replace(/^Microsoft\s+/, '').replace(/\s*-\s*[^-]*$/, ''),
    sub: 'ონლაინ ხმა · ინტერნეტით',
    ready: true, web: true
  }));
  const list = catalog.filter((v) => v.lang === lang)
    .sort((a, b) => (!!have[b.path] - !!have[a.path]) || QUALITY[b.quality] - QUALITY[a.quality] || a.name.localeCompare(b.name));
  for (const v of list) {
    const g = GENDER[v.name] || (v.speakers > 1 ? `${v.speakers} ხმა` : '');
    rows.push({
      id: v.path,
      title: v.name.replace(/_/g, ' ') + (v.region ? ` (${v.region})` : ''),
      sub: [QLABEL[v.quality] + ' ხარისხი', g, have[v.path] ? 'ჩამოტვირთულია' : v.size + ' MB'].filter(Boolean).join(' · '),
      ready: !!have[v.path], quality: QUALITY[v.quality]
    });
  }
  const show = expanded[lang] ? rows : rows.filter((r, k) => r.web || r.ready || r.id === act || k < 4);
  return { rows: show, more: rows.length - show.length, act };
}
function refreshVoiceUI() {
  const box = document.getElementById('voices');
  if (box) {
    box.innerHTML = Object.entries(LANGS).map(([lang, name]) => {
      const { rows, more, act } = voiceRows(lang);
      return `<h2 class="label">${name}</h2><ul class="list voices">${rows.map((r) => {
        const d = download[r.id];
        const on = r.id === act;
        let btns;
        if (d) btns = `<span class="pct">${d.total ? Math.round((100 * d.loaded) / d.total) : 0}%</span>`;
        else if (r.ready) btns = `<button class="pill" data-try="${esc(r.id)}" data-lang="${lang}">მოსმენა</button>` +
          (on ? '<span class="badge">არჩეულია</span>' : `<button class="pill" data-pick="${esc(r.id)}" data-lang="${lang}">არჩევა</button>`) +
          (!r.web && !on ? `<button class="icon-btn" data-rm="${esc(r.id)}" aria-label="წაშლა">${icon.trash}</button>` : '');
        else btns = `<button class="pill" data-get="${esc(r.id)}" data-lang="${lang}">ჩამოტვირთვა</button>`;
        return `<li class="${on ? 'sel' : ''}"><span class="grow"><b>${esc(r.title)}</b><small>${esc(r.sub)}</small></span>${btns}</li>`;
      }).join('')}${more > 0 ? `<li><button class="link" data-more="${lang}">ყველა ხმა (+${more})</button></li>` : ''}</ul>`;
    }).join('');
    box.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const lang = b.dataset.lang;
      if (b.dataset.more) { expanded[b.dataset.more] = true; refreshVoiceUI(); }
      else if (b.dataset.try) hear(SAMPLE[lang], lang, b.dataset.try);
      else if (b.dataset.pick) { choice[lang] = b.dataset.pick; saveChoice(); refreshVoiceUI(); hear(SAMPLE[lang], lang); }
      else if (b.dataset.get) { choice[lang] = b.dataset.get; saveChoice(); prepareVoice(b.dataset.get); refreshVoiceUI(); }
      else if (b.dataset.rm && confirm('წაიშალოს ეს ხმა?')) worker.postMessage({ type: 'remove', voice: b.dataset.rm });
    };
  }
  const note = document.getElementById('voiceNote');
  if (note && book) {
    const d = download[piperPath(book.lang)];
    note.innerHTML = d ? `<div class="note" role="status">ხმა იტვირთება (ერთხელ): ${d.total ? Math.round((100 * d.loaded) / d.total) : 0}%<span class="bar-line"><i style="width:${d.total ? (100 * d.loaded) / d.total : 3}%"></i></span></div>` : '';
  }
}

/* keyboard on computers */
document.addEventListener('keydown', (e) => {
  if (!book || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName || '')) return;
  if (e.code === 'Space') { e.preventDefault(); toggle(); }
  else if (e.key === 'ArrowRight') playAt(P.idx + 1);
  else if (e.key === 'ArrowLeft') playAt(P.idx - 1);
});

window.addEventListener('pagehide', flushMeta);
document.addEventListener('visibilitychange', () => { if (document.hidden) flushMeta(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

await loadMetas();
render();
refreshCatalog();
