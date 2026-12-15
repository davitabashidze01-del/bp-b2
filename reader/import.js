// Turns an uploaded file into a book: paragraphs, sentences, contents and language.
// Everything here runs offline in the browser.

const GEO = /[Ⴀ-ჿᲐ-Ჿⴀ-⴯]/g;

export function detectLang(text) {
  const sample = text.slice(0, 20000);
  const geo = (sample.match(GEO) || []).length;
  const letters = (sample.match(/\p{L}/gu) || []).length || 1;
  if (geo / letters > 0.3) return 'ka';
  const words = sample.toLowerCase().match(/\p{L}+/gu) || [];
  const de = new Set(['der', 'die', 'das', 'und', 'ist', 'nicht', 'ein', 'eine', 'mit', 'auf', 'für', 'sich', 'dem', 'den', 'des', 'auch', 'wird', 'sind', 'wie', 'aber', 'oder', 'ich', 'sie', 'wir']);
  const en = new Set(['the', 'and', 'is', 'of', 'to', 'in', 'that', 'it', 'with', 'for', 'as', 'was', 'on', 'are', 'be', 'this', 'by', 'not', 'or', 'which', 'have', 'from', 'they', 'you']);
  let d = 0, e = 0;
  for (const w of words) { if (de.has(w)) d++; if (en.has(w)) e++; }
  if (/[äöüß]/i.test(sample)) d += words.length * 0.01;
  return d > e ? 'de' : 'en';
}

export function segLang(text, bookLang) {
  const geo = (text.match(GEO) || []).length;
  const letters = (text.match(/\p{L}/gu) || []).length;
  if (!letters) return bookLang;
  if (geo / letters > 0.5) return 'ka';
  return bookLang === 'ka' ? detectLang(text) : bookLang;
}

function splitSentences(text) {
  const out = [];
  const re = /[^.!?…]+(?:[.!?…]+["'»“”)\]]*\s*|$)/g;
  let m;
  while ((m = re.exec(text))) {
    const s = m[0].trim();
    if (!s) { if (re.lastIndex >= text.length) break; continue; }
    out.push(s);
    if (re.lastIndex >= text.length) break;
  }
  // join tiny pieces (abbreviations, numbering) with the next sentence
  const merged = [];
  for (const s of out) {
    if (merged.length && merged[merged.length - 1].length < 25) merged[merged.length - 1] += ' ' + s;
    else merged.push(s);
  }
  // split very long sentences at commas or spaces so speech starts quickly
  const final = [];
  for (const s of merged) {
    if (s.length <= 320) { final.push(s); continue; }
    let rest = s;
    while (rest.length > 320) {
      let cut = Math.max(rest.lastIndexOf(', ', 300), rest.lastIndexOf('; ', 300), rest.lastIndexOf(': ', 300));
      if (cut < 120) cut = rest.lastIndexOf(' ', 300);
      if (cut < 60) cut = 300;
      final.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) final.push(rest);
  }
  return final;
}

// blocks: [{text, h (0 = body, 1..3 = heading), page?}]
function buildBook(title, type, blocks, tocHints) {
  const segs = [];
  const paras = [];
  const pageStart = {};
  const toc = [];
  for (const b of blocks) {
    const text = b.text.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const ids = [];
    const parts = b.h ? [text] : splitSentences(text);
    for (const p of parts) { ids.push(segs.length); segs.push(p); }
    if (b.page != null && pageStart[b.page] == null) pageStart[b.page] = ids[0];
    if (b.h && text.length < 140) toc.push({ title: text, seg: ids[0], level: b.h });
    paras.push({ h: b.h || 0, s: ids });
  }
  let contents = toc;
  if (tocHints && tocHints.length) {
    contents = tocHints
      .map((t) => {
        let seg = null;
        for (let p = t.page; p < t.page + 3 && seg == null; p++) if (pageStart[p] != null) seg = pageStart[p];
        return seg == null ? null : { title: t.title, seg, level: t.level };
      })
      .filter(Boolean);
  }
  const all = segs.join(' ');
  return {
    id: 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    title,
    type,
    lang: detectLang(all),
    addedAt: Date.now(),
    segs,
    paras,
    toc: contents,
    pos: 0,
    marks: [],
    mistakes: [],
    chars: all.length
  };
}

/* ---------- PDF ---------- */
async function readPdf(file, onStep) {
  const pdfjs = await import('./vendor/pdfjs/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdfjs/pdf.worker.min.mjs', import.meta.url).href;
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages = [];
  let meta = null;
  try { meta = await doc.getMetadata(); } catch (e) { /* none */ }
  for (let p = 1; p <= doc.numPages; p++) {
    onStep && onStep(`გვერდი ${p} / ${doc.numPages}`);
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const lines = [];
    let cur = null;
    for (const it of tc.items) {
      if (!('str' in it)) continue;
      const y = it.transform[5];
      const size = Math.abs(it.transform[3]) || it.height || 10;
      if (!cur || Math.abs(cur.y - y) > size * 0.5) {
        if (cur && cur.text.trim()) lines.push(cur);
        cur = { y, size, text: '' };
      }
      cur.text += it.str;
      cur.size = Math.max(cur.size, size);
      if (it.hasEOL) { if (cur.text.trim()) lines.push(cur); cur = null; }
    }
    if (cur && cur.text.trim()) lines.push(cur);
    pages.push(lines);
    page.cleanup();
  }
  // remove running headers/footers and page numbers
  const key = (t) => t.trim().toLowerCase().replace(/\d+/g, '#');
  const count = {};
  for (const lines of pages) {
    const seen = new Set();
    for (const l of [...lines.slice(0, 3), ...lines.slice(-3)]) {
      const k = key(l.text);
      if (!seen.has(k)) { seen.add(k); count[k] = (count[k] || 0) + 1; }
    }
  }
  const limit = Math.max(3, pages.length * 0.3);
  const sizes = [];
  for (const lines of pages) for (const l of lines) sizes.push(l.size);
  sizes.sort((a, b) => a - b);
  const body = sizes[Math.floor(sizes.length / 2)] || 10;

  const blocks = [];
  pages.forEach((lines, pi) => {
    const kept = lines.filter((l, i) => {
      const t = l.text.trim();
      if (/^[\divxlcIVXLC\s.\-–—]+$/.test(t) && t.length < 12) return false;
      const edge = i < 3 || i >= lines.length - 3;
      return !(edge && count[key(t)] >= limit);
    });
    let para = null;
    let prev = null;
    for (const l of kept) {
      const t = l.text.replace(/\s+/g, ' ').trim();
      const isHead = l.size > body * 1.25 && t.length < 120;
      const gap = prev ? Math.abs(prev.y - l.y) : 0;
      const newPara = !para || isHead || para.h || gap > l.size * 1.9;
      if (newPara) {
        if (para) blocks.push(para);
        para = { text: t, h: isHead ? (l.size > body * 1.6 ? 1 : 2) : 0, page: pi };
      } else if (/[-‐]$/.test(para.text) && /^\p{Ll}/u.test(t)) {
        para.text = para.text.replace(/[-‐]$/, '') + t;
      } else {
        para.text += ' ' + t;
      }
      prev = l;
    }
    if (para) blocks.push(para);
  });
  const textLen = blocks.reduce((n, b) => n + b.text.length, 0);
  if (textLen < 50) throw new Error('scan');

  let hints = [];
  try {
    const outline = await doc.getOutline();
    const walk = async (items, level) => {
      for (const o of items || []) {
        try {
          let dest = o.dest;
          if (typeof dest === 'string') dest = await doc.getDestination(dest);
          if (Array.isArray(dest) && dest[0]) {
            const page = typeof dest[0] === 'number' ? dest[0] : await doc.getPageIndex(dest[0]);
            hints.push({ title: o.title.trim(), page, level });
          }
        } catch (e) { /* skip broken entry */ }
        if (level < 2) await walk(o.items, level + 1);
      }
    };
    await walk(outline, 1);
  } catch (e) { hints = []; }
  const title = (meta && meta.info && meta.info.Title && meta.info.Title.trim()) || file.name.replace(/\.[^.]+$/, '');
  return buildBook(title, 'PDF', blocks, hints);
}

/* ---------- HTML-ish (EPUB, DOCX) ---------- */
function blocksFromHtml(root) {
  const blocks = [];
  const BLOCK = /^(P|H1|H2|H3|H4|H5|H6|LI|BLOCKQUOTE|PRE|DD|DT|FIGCAPTION|TD|TH)$/;
  const walk = (el) => {
    for (const c of el.children) {
      const tag = c.tagName.toUpperCase();
      if (/^(SCRIPT|STYLE|NAV|HEAD)$/.test(tag)) continue;
      if (BLOCK.test(tag)) {
        const h = /^H[1-6]$/.test(tag) ? Math.min(3, +tag[1]) : 0;
        blocks.push({ text: c.textContent, h });
      } else if (c.children.length) {
        walk(c);
      } else if (c.textContent.trim()) {
        blocks.push({ text: c.textContent, h: 0 });
      }
    }
  };
  walk(root);
  return blocks;
}

async function readEpub(file, onStep) {
  await loadScript('vendor/jszip.min.js');
  const zip = await window.JSZip.loadAsync(file);
  const parse = (s, t) => new DOMParser().parseFromString(s, t);
  const container = parse(await zip.file('META-INF/container.xml').async('string'), 'application/xml');
  const opfPath = container.querySelector('rootfile').getAttribute('full-path');
  const dir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
  const opf = parse(await zip.file(opfPath).async('string'), 'application/xml');
  const items = {};
  for (const it of opf.getElementsByTagName('item')) items[it.getAttribute('id')] = it.getAttribute('href');
  const titleEl = opf.getElementsByTagName('dc:title')[0] || opf.getElementsByTagName('title')[0];
  const blocks = [];
  const spine = [...opf.getElementsByTagName('itemref')];
  for (let i = 0; i < spine.length; i++) {
    onStep && onStep(`ნაწილი ${i + 1} / ${spine.length}`);
    const href = items[spine[i].getAttribute('idref')];
    if (!href) continue;
    const f = zip.file(decodeURIComponent(dir + href)) || zip.file(dir + href);
    if (!f) continue;
    const doc = parse(await f.async('string'), 'text/html');
    blocks.push(...blocksFromHtml(doc.body));
  }
  return buildBook((titleEl && titleEl.textContent.trim()) || file.name.replace(/\.[^.]+$/, ''), 'EPUB', blocks);
}

async function readDocx(file) {
  await loadScript('vendor/mammoth.browser.min.js');
  const res = await window.mammoth.convertToHtml({ arrayBuffer: await file.arrayBuffer() });
  const doc = new DOMParser().parseFromString('<body>' + res.value + '</body>', 'text/html');
  return buildBook(file.name.replace(/\.[^.]+$/, ''), 'DOCX', blocksFromHtml(doc.body));
}

async function readPptx(file) {
  await loadScript('vendor/jszip.min.js');
  const zip = await window.JSZip.loadAsync(file);
  const slides = Object.keys(zip.files)
    .filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n))
    .sort((a, b) => +a.match(/(\d+)\.xml/)[1] - +b.match(/(\d+)\.xml/)[1]);
  const blocks = [];
  for (let i = 0; i < slides.length; i++) {
    const xml = new DOMParser().parseFromString(await zip.file(slides[i]).async('string'), 'application/xml');
    const paras = [...xml.getElementsByTagName('a:p')]
      .map((p) => [...p.getElementsByTagName('a:t')].map((t) => t.textContent).join(''))
      .filter((t) => t.trim());
    if (!paras.length) continue;
    blocks.push({ text: `სლაიდი ${i + 1}. ${paras[0]}`, h: 2 });
    for (const t of paras.slice(1)) blocks.push({ text: /[.!?…:]$/.test(t.trim()) ? t : t + '.', h: 0 });
  }
  return buildBook(file.name.replace(/\.[^.]+$/, ''), 'PPTX', blocks);
}

async function readTxt(file) {
  const text = await file.text();
  const blocks = text.split(/\n\s*\n/).map((t) => ({ text: t, h: 0 }));
  return buildBook(file.name.replace(/\.[^.]+$/, ''), 'TXT', blocks);
}

const loaded = {};
function loadScript(src) {
  if (!loaded[src]) {
    loaded[src] = new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = ok;
      s.onerror = () => fail(new Error('load ' + src));
      document.head.appendChild(s);
    });
  }
  return loaded[src];
}

export async function importFile(file, onStep) {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  let book;
  if (ext === 'pdf') book = await readPdf(file, onStep);
  else if (ext === 'epub') book = await readEpub(file, onStep);
  else if (ext === 'docx') book = await readDocx(file);
  else if (ext === 'pptx') book = await readPptx(file);
  else if (ext === 'txt' || ext === 'md') book = await readTxt(file);
  else throw new Error('type');
  if (!book.segs.length) throw new Error('empty');
  return book;
}
