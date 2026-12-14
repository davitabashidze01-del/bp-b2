{
/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ART = /^(der|die|das) /;
const DAYMS = 864e5;
const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dkey(new Date());
const norm = s => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[.,!?;:"„“'’()]/g, '').replace(/\s+/g, ' ').trim();
const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9; let p = Array.from({length: n + 1}, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const fmtMin = s => { const m = Math.round(s / 60); return m < 60 ? m + ' წთ' : Math.floor(m / 60) + ' სთ ' + (m % 60) + ' წთ'; };
const SPK = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const spk = t => `<button class="spk" data-a="say" data-t="${esc(t)}" aria-label="მოსმენა">${SPK}</button>`;
const deHTML = de => { const m = de.match(ART); return m ? `<span class="a-${m[1]}">${m[1]}</span> ${esc(de.slice(4))}` : esc(de); };

/* ---------- content ---------- */
const parse = t => (t || '').trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const i = l.indexOf(' = '); return {de: l.slice(0, i).trim(), ka: l.slice(i + 3).trim()}; });
const CATS = CATS_RAW.map(c => ({...c, words: parse(c.w), phr: parse(c.p)}));
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
const GR = Object.fromEntries(GRAM.map(g => [g.id, {...g, ex: parse(g.ex), drills: g.d.trim().split('\n').map(l => { const [s, a, x, ka] = l.split('|').map(v => v.trim()); return {s, a, x: x.split(',').map(v => v.trim()), ka}; })}]));
const TX = TEXTS.map(t => ({...t, s: parse(t.s), q: t.q.trim().split('\n').map(l => { const [q, a, x] = l.split('|').map(v => v.trim()); return {q, a, x: x.split(';').map(v => v.trim())}; })}));
const TXI = Object.fromEntries(TX.map(t => [t.id, t]));
const ALLMAP = new Map(); CATS.forEach(c => c.words.forEach(w => { if (!ALLMAP.has(w.de)) ALLMAP.set(w.de, w); }));
const ALL = [...ALLMAP.values()];
const ALLP = CATS.flatMap(c => c.phr);
const LOOK = new Map(); ALL.forEach(w => { const k = norm(w.de.replace(ART, '')); if (!LOOK.has(k)) LOOK.set(k, w); });
const SECS = [['read', 'კითხვა', 'var(--c1)'], ['words', 'სიტყვები', 'var(--c2)'], ['gram', 'გრამატიკა', 'var(--c3)'], ['write', 'წერა', 'var(--c4)'], ['speak', 'ლაპარაკი', 'var(--c5)']];
const SECNAME = Object.fromEntries(SECS.map(s => [s[0], s[1]]));
/* share of daily time per week: reading leads at the start, words + grammar always above writing */
const SHARE = [
  {read: .35, words: .25, gram: .20, write: .10, speak: .10},
  {read: .30, words: .25, gram: .22, write: .12, speak: .11},
  {read: .25, words: .25, gram: .23, write: .15, speak: .12},
  {read: .22, words: .25, gram: .23, write: .17, speak: .13}];
const TASKDAYS = {7: 'w1', 10: 'w2', 13: 'w3', 16: 'w4', 19: 'w5', 22: 'w6', 25: 'w7', 28: 'w8'};

/* ---------- state ---------- */
const KEY = 'deutsch-a1a2-v1';
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
const def = {xp: 0, les: {}, w: {}, g: {}, r: {}, ph: {}, wr: {}, day: {}, t: {}, acc: {}, ret: {n: 0, c: 0, gap: 0}, sp: 0, mins: 45};
for (const k in def) if (S[k] == null) S[k] = def[k];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- speech ---------- */
const TTS = 'speechSynthesis' in window;
let VO = null;
const voices = () => { try { const v = speechSynthesis.getVoices(); VO = v.find(x => /^de[-_]DE/i.test(x.lang)) || v.find(x => /^de/i.test(x.lang)) || null; } catch (e) {} };
if (TTS) { voices(); try { speechSynthesis.onvoiceschanged = voices; } catch (e) {} }
const say = (t, rate = .9, onend) => { if (!TTS) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; if (VO) u.voice = VO; u.rate = rate; if (onend) u.onend = onend; speechSynthesis.speak(u); } catch (e) {} };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------- time tracking ---------- */
let SEC = 'other', lastAct = Date.now(), lastTick = Date.now();
['pointerdown', 'keydown', 'input', 'scroll', 'touchstart'].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, {passive: true, capture: true}));
setInterval(() => {
  const now = Date.now(), dt = Math.min(15, Math.round((now - lastTick) / 1000)); lastTick = now;
  if (document.visibilityState !== 'visible' || now - lastAct > 90000) return;
  const d = today(); S.t[d] = S.t[d] || {}; S.t[d][SEC] = (S.t[d][SEC] || 0) + dt; save();
  drawTop();
}, 5000);
const studySec = d => { const o = S.t[d] || {}; return SECS.reduce((a, [k]) => a + (o[k] || 0), 0); };
const totalBy = k => Object.values(S.t).reduce((a, o) => a + (o[k] || 0), 0);
const streak = () => { let n = 0; const d = new Date(); if (studySec(dkey(d)) < 60) d.setDate(d.getDate() - 1); while (studySec(dkey(d)) >= 60) { n++; d.setDate(d.getDate() - 1); } return n; };

/* ---------- spaced repetition (Leitner) ---------- */
const BOX = [0, 1, 2, 4, 7, 15, 30];
const logAcc = ok => { const d = today(); const a = S.acc[d] = S.acc[d] || {n: 0, c: 0}; a.n++; if (ok) a.c++; };
function bump(de, ok) {
  const now = Date.now(); const w = S.w[de] = S.w[de] || {b: 0, n: 0, c: 0, last: 0, due: 0};
  if (w.last && now - w.last > 20 * 36e5) { S.ret.n++; if (ok) S.ret.c++; S.ret.gap += (now - w.last) / DAYMS; }
  w.n++; if (ok) w.c++;
  if (ok && now >= w.due) { w.b = Math.min(6, w.b + 1); w.due = now + BOX[w.b] * DAYMS - 3 * 36e5; }
  if (!ok) { w.b = Math.max(0, w.b - 2); w.due = now; }
  w.last = now; logAcc(ok); save();
}
const box = de => (S.w[de] && S.w[de].b) || 0;
const known = list => list.filter(w => box(w.de) >= 1).length;
const solid = list => list.filter(w => box(w.de) >= 3).length;
const dueList = () => ALL.filter(w => S.w[w.de] && S.w[w.de].b >= 1 && S.w[w.de].due <= Date.now());

/* ---------- day plan ---------- */
const unlocked = i => S.all || i === 0 || (S.les[i - 1] || 0) >= 1;
const stageWords = a => [...new Set(LES.slice(0, a).flatMap(l => l.c || []).flatMap(id => CAT[id].words.map(w => w.de)))].map(de => ALLMAP.get(de));
const A1W = stageWords(15), A2W = ALL;
function todayWords(d) { const l = LES[d]; if (l.test) return null; const prev = new Set(LES.slice(0, d).flatMap(x => x.c || [])); const fresh = l.c.filter(c => !prev.has(c)); const ws = [...new Map(fresh.flatMap(c => CAT[c].words).map(w => [w.de, w])).values()]; return {n: ws.filter(w => box(w.de) < 1).length, all: ws.length, rev: !fresh.length}; }
function goalCard(d) {
  const kn = known(ALL), tw = todayWords(d), a1 = known(A1W);
  const left = LES.slice(d).filter(l => !l.test).length || 1;
  return `<div class="card goal2"><div class="gt"><div><b>სიტყვების მიზანი</b><div class="mut sm">აპში ${ALL.length} სიტყვა · ოფიციალურად A1 ≈ 650, A2 ≈ 1300</div></div><div class="big">${kn} <small>/ ${ALL.length}</small></div></div>
  <div class="meter"><i style="width:${Math.round(kn / ALL.length * 100)}%"></i></div>
  <div class="st"><div><span class="mut">დღეს</span><b>${tw ? (tw.rev ? 'გამეორება' : '+' + tw.n + ' ახალი') : 'გამოცდა'}</b><span class="mut">${tw && !tw.rev ? 'სულ ' + tw.all + ' სიტყვა ამ თემაში' : 'ძველი სიტყვები'}</span></div>
  <div><span class="mut">A1 ეტაპი</span><b>${a1} / ${A1W.length}</b><span class="mut">სიტყვა</span></div>
  <div><span class="mut">A2 ეტაპი</span><b>${kn} / ${A2W.length}</b><span class="mut">სიტყვა</span></div>
  <div><span class="mut">საშუალოდ</span><b>~${Math.ceil(Math.max(0, ALL.length - kn) / left)}</b><span class="mut">ახალი სიტყვა დღეში</span></div></div></div>`;
}
const doneDays = () => Object.values(S.les).filter(c => c >= 1).length;
const curDay = () => { for (let i = 0; i < LES.length; i++) if (!(S.les[i] >= 1)) return i; return LES.length - 1; };
const lessonPool = i => { const l = LES[i]; if (!l.test) return {cats: l.c, gs: l.g}; const a = i < 15 ? 0 : 15; const cats = new Set(), gs = new Set(); for (let k = a; k < i; k++) { (LES[k].c || []).forEach(x => cats.add(x)); (LES[k].g || []).forEach(x => gs.add(x)); } return {cats: [...cats], gs: [...gs]}; };
function dayPlan(d) {
  const wk = Math.min(3, Math.floor(d / 7)), sh = SHARE[wk], M = S.mins, p = lessonPool(d), l = LES[d];
  const read = d < 7 ? {k: 'p', i: d, t: 'გამოთქმა: ' + PHON[d].t} : (() => { const id = d < 21 ? TX[(d - 7) % 14].id : TX[7 + (d - 21) % 7].id; return {k: 't', id, t: 'ტექსტი: ' + TXI[id].t}; })();
  const task = TASKDAYS[d];
  return [
    {s: 'read', t: 'კითხვა', sub: read.t, m: sh.read * M, go: () => read.k === 'p' ? (location.hash = 'r-p' + read.i) : (location.hash = 'r-' + read.id), done: read.k === 'p' ? !!S.ph[read.i] : (S.r[read.id] || 0) > 0},
    {s: 'words', t: 'სიტყვები', sub: (l.test ? 'გამოცდა: ' : 'გაკვეთილი: ') + l.t, m: sh.words * M, go: () => startLesson(d), done: (S.les[d] || 0) >= 1},
    {s: 'gram', t: 'გრამატიკა', sub: p.gs.slice(0, 2).map(g => GR[g].t).join(', '), m: sh.gram * M, go: () => startGram(p.gs, 'gram'), done: p.gs.every(g => (S.g[g] || 0) >= .6)},
    {s: 'write', t: 'წერა', sub: task ? 'დავალება: ' + TASKS.find(x => x.id === task).t : 'წინადადებების წერა: ' + l.t, m: sh.write * M, go: () => task ? (location.hash = 'x-' + task) : startSentences(p.cats, d), done: task ? !!S.wr[task] : !!(S.day[d] && S.day[d].write)},
    {s: 'speak', t: 'ლაპარაკი', sub: 'გაიმეორე ფრაზები ხმამაღლა', m: sh.speak * M, go: () => startSpeak(p.cats, d), done: !!(S.day[d] && S.day[d].speak)}
  ];
}
const markDay = (d, k) => { S.day[d] = S.day[d] || {}; S.day[d][k] = 1; save(); };

/* ---------- views ---------- */
const VIEWS = ['today', 'read', 'words', 'grammar', 'write', 'stats'];
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'today';
  let tab = h, sub = null;
  const pre = {'w-': 'words', 'g-': 'grammar', 'r-': 'read', 'x-': 'write'};
  for (const p in pre) if (h.startsWith(p)) { tab = pre[p]; sub = h.slice(2); }
  if (!VIEWS.includes(tab)) tab = 'today';
  VIEWS.forEach(v => { $('#v-' + v).hidden = v !== tab; });
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === tab));
  SEC = {read: 'read', words: 'words', grammar: 'gram', write: 'write'}[tab] || 'other';
  closeSheet();
  ({today: drawToday, read: drawRead, words: drawWords, grammar: drawGrammar, write: drawWrite, stats: drawStats})[tab](sub);
  drawTop();
  scrollTo(0, 0);
}
function drawTop() {
  const m = Math.round(studySec(today()) / 60);
  $('#topstats').innerHTML = `<span><b>${m}</b>/${S.mins} წთ</span><span>გავლილი: <b>${doneDays()}</b> დღე</span>`;
}

/* today + path */
function drawToday() {
  const d = curDay(), plan = dayPlan(d), dt = S.t[today()] || {};
  const doneN = plan.filter(b => b.done).length;
  const studied = Math.round(studySec(today()) / 60);
  const units = [[0, 'A1', 'საფუძველი'], [15, 'A2', 'ყოველდღიური ცხოვრება']];
  let path = '';
  LES.forEach((l, i) => {
    const u = units.find(x => x[0] === i);
    if (u) path += `${i ? '</div>' : ''}<div class="unit"><b>${u[1]}</b><span class="mut sm">${u[2]}</span></div><div class="path">`;
    const c = S.les[i] || 0, un = unlocked(i);
    const cls = i === d ? 'cur' : c >= 1 ? 'done' : un ? 'open' : 'lock';
    const x = Math.round(Math.sin(i * .85) * 22);
    path += `<div class="nw" style="--x:${x}px"><button class="node ${cls}" data-a="node" data-i="${i}" aria-label="დღე ${i + 1}">${i + 1}</button><div class="nl">${esc(l.t)}<span class="dots">${[0, 1, 2].map(k => `<i class="${k < c ? 'on' : ''}"></i>`).join('')}</span><small>${l.test ? 'გამოცდა' : (l.c || []).map(id => CAT[id].words.length).reduce((a, b) => a + b, 0) + ' სიტყვა · ' + (l.g || []).map(g => GR[g].t).join(', ')}</small></div></div>`;
  });
  path += '</div>';
  $('#v-today').innerHTML = `
  <p class="kick">გავლილი დღეები: ${doneDays()} · ${d < 15 ? 'A1' : 'A2'}</p>
  <h1>${esc(LES[d].t)}</h1>
  ${goalCard(d)}
  <div class="day">
    <div class="dayhead"><div><b>დღევანდელი გეგმა</b><div class="mut sm">${doneN} / 5 ბლოკი · ${studied} / ${S.mins} წუთი</div></div>
    <select id="mins" aria-label="დღიური დრო" style="width:auto">${[30, 45, 60].map(v => `<option value="${v}" ${S.mins === v ? 'selected' : ''}>${v} წთ დღეში</option>`).join('')}</select></div>
    <div class="meter"><i style="width:${Math.min(100, studied / S.mins * 100)}%"></i></div>
    <div class="blocks">${plan.map((b, k) => `<button class="blk s-${b.s} ${b.done ? 'done' : ''}" data-a="blk" data-d="${d}" data-k="${k}"><span class="ck"></span><span><b>${b.t}</b><small>${esc(b.sub)}</small></span><span class="mins"><em>${Math.round((dt[b.s] || 0) / 60)}</em> / ${Math.round(b.m)} წთ</span></button>`).join('')}</div>
  </div>
  ${dueList().length ? `<div class="card row"><span style="flex:3">გასამეორებელი სიტყვები: <b>${dueList().length}</b><br><span class="mut sm">მეხსიერების მრუდის მიხედვით დღეს უნდა გაიმეორო</span></span><button class="pri" data-a="review">გამეორება</button></div>` : ''}
  <h2>გზა</h2>
  <p class="mut sm">ყოველ დღეს 3 დონე აქვს. შემდეგი დღე პირველი დონის გავლის შემდეგ იხსნება.</p>
  ${path}`;
}
function openNode(i) {
  const l = LES[i], un = unlocked(i), c = S.les[i] || 0, plan = dayPlan(i);
  sheet(`<p class="kick">დღე ${i + 1} · ${i < 15 ? 'A1' : 'A2'}</p><h2 style="margin-top:0">${esc(l.t)}</h2>
  ${l.test ? `<p>შემაჯამებელი ტესტი ${i < 15 ? 'A1' : 'A2'} დონის ყველა გაკვეთილიდან: სიტყვები, ფრაზები, გრამატიკა. გასავლელია 70%.</p>` :
  `<p><b>სიტყვები:</b> ${l.c.map(id => `<a href="#w-${id}">${esc(CAT[id].t)}</a>`).join(', ')}</p><p><b>გრამატიკა:</b> ${l.g.map(g => `<a href="#g-${g}">${esc(GR[g].t)}</a>`).join(', ')}</p>`}
  <p class="mut sm">გავლილი დონე: ${c} / 3</p>
  ${un ? `<div class="blocks">${plan.map((b, k) => `<button class="blk s-${b.s} ${b.done ? 'done' : ''}" data-a="blk" data-d="${i}" data-k="${k}"><span class="ck"></span><span><b>${b.t}</b><small>${esc(b.sub)}</small></span><span class="mins">${Math.round(b.m)} წთ</span></button>`).join('')}</div>
  <p></p><button class="pri wide" data-a="start" data-i="${i}">${c === 0 ? 'გაკვეთილის დაწყება' : c >= 3 ? 'გამეორება' : 'დონე ' + (c + 1)}</button>` : '<p>ჯერ წინა დღის გაკვეთილი გაიარე.</p>'}
  <p></p><button class="ghost wide" data-a="close">დახურვა</button>`);
}
function sheet(h) { const s = $('#sheet'); s.innerHTML = `<div role="dialog" aria-modal="true">${h}</div>`; s.hidden = false; }
function closeSheet() { const s = $('#sheet'); if (s) { s.hidden = true; s.innerHTML = ''; } }

/* words */
function drawWords(sub) {
  const v = $('#v-words');
  if (sub && CAT[sub]) return drawCat(CAT[sub]);
  const groups = [['sit', 'სიტუაციები', 'მაღაზია, რესტორანი, აეროპორტი, სასტუმრო, ექიმი და სხვა დაწესებულებები'], ['com', 'კომუნიკაცია', 'თავის წარდგენა, აზრის გამოთქმა, თხოვნა და პასუხი'], ['base', 'საბაზისო ლექსიკა', 'რიცხვები, დრო, ოჯახი, საჭმელი, ზმნები და სხვა']];
  const due = dueList().length;
  v.innerHTML = `<h1>სიტყვები და ფრაზები</h1>
  <p class="mut">${ALL.length} სიტყვა · ${ALLP.length} ფრაზა · ნასწავლი ${known(ALL)} · მყარად ათვისებული ${solid(ALL)}</p>
  ${due ? `<div class="card row"><span style="flex:3">დღეს გასამეორებელია <b>${due}</b> სიტყვა</span><button class="pri" data-a="review">გამეორება</button></div>` : ''}
  <input id="q" type="search" placeholder="მოძებნე: Brot ან პური" autocomplete="off"><div id="qr"></div>
  ${groups.map(([g, t, s]) => `<h2>${t}</h2><p class="mut sm">${s}</p><div class="grid">${CATS.filter(c => c.g === g).map(c => `<a class="cc" href="#w-${c.id}"><b>${esc(c.t)}</b><span class="de">${esc(c.de)}</span><span class="mut sm">${c.words.length} სიტყვა · ${c.phr.length} ფრაზა</span><span class="bar"><i style="width:${Math.round(known(c.words) / c.words.length * 100)}%"></i></span></a>`).join('')}</div>`).join('')}`;
}
const lvBars = de => `<span class="lv" title="ყუთი ${box(de)}">${[1, 2, 3, 4, 5].map(k => `<i class="${box(de) >= k ? 'on' : ''}"></i>`).join('')}</span>`;
const wordRow = w => `<div class="wr">${spk(w.de)}<span class="de">${deHTML(w.de)}</span><span class="ka">${esc(w.ka)}</span>${lvBars(w.de)}</div>`;
function drawCat(c) {
  $('#v-words').innerHTML = `<a class="back" href="#words">← ყველა თემა</a><h1>${esc(c.t)}</h1><p class="mut">${esc(c.de)} · ნასწავლი ${known(c.words)} / ${c.words.length}</p>
  <div class="row"><button class="pri" data-a="cprac" data-c="${c.id}">ვარჯიში</button><button data-a="cards" data-c="${c.id}">ბარათები</button><button data-a="cspeak" data-c="${c.id}">ლაპარაკი</button></div>
  <h2>ფრაზები და დიალოგები</h2><div>${c.phr.map(p => `<div class="wr ph">${spk(p.de)}<span><span class="de">${esc(p.de)}</span><br><span class="mut">${esc(p.ka)}</span></span></div>`).join('')}</div>
  <h2>სიტყვები</h2><div>${c.words.map(wordRow).join('')}</div>`;
}

/* grammar */
function drawGrammar(sub) {
  const v = $('#v-grammar');
  if (sub && GR[sub]) {
    const g = GR[sub];
    v.innerHTML = `<a class="back" href="#grammar">← ყველა თემა</a><p class="kick"><span class="lvl">${g.l}</span></p><h1>${esc(g.t)}</h1>
    <div class="x">${g.x}</div>
    ${g.tb ? `<div class="scroll card" style="padding:4px 8px"><table><thead><tr>${g.tb[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${g.tb.slice(1).map(r => `<tr>${r.map((c, k) => `<td>${k ? `<span class="de">${esc(c)}</span>` : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    <h2>მაგალითები</h2><div class="ex">${g.ex.map(e => `<p>${spk(e.de)}<span><span class="de">${esc(e.de)}</span><br><span class="mut sm">${esc(e.ka)}</span></span></p>`).join('')}</div>
    <p></p><button class="pri wide" data-a="gprac" data-g="${g.id}">ვარჯიში · ${g.drills.length + 2} დავალება</button>
    <p class="mut sm" style="margin-top:8px">საუკეთესო შედეგი: ${S.g[g.id] != null ? Math.round(S.g[g.id] * 100) + '%' : 'ჯერ არ გაგივლია'}</p>`;
    return;
  }
  const list = lv => GRAM.filter(g => g.l === lv).map(g => { const s = S.g[g.id]; return `<a class="cc" href="#g-${g.id}"><b>${esc(g.t)}</b><span class="mut sm">${s != null ? 'საუკეთესო: ' + Math.round(s * 100) + '%' : 'ჯერ არ გაგივლია'}</span><span class="bar"><i style="width:${Math.round((s || 0) * 100)}%"></i></span></a>`; }).join('');
  v.innerHTML = `<h1>გრამატიკა</h1><p class="mut">ყოველ თემას ქართული ახსნა, ცხრილი, მაგალითები და ვარჯიში აქვს. ${GRAM.length} თემა.</p>
  <button class="wide" data-a="gmix">შერეული ვარჯიში ყველა გავლილი თემიდან</button>
  <h2>A1</h2><div class="grid">${list('A1')}</div><h2>A2</h2><div class="grid">${list('A2')}</div>`;
}

/* reading */
function drawRead(sub) {
  const v = $('#v-read');
  if (sub && /^p\d+$/.test(sub) && PHON[+sub.slice(1)]) {
    const i = +sub.slice(1), u = PHON[i];
    v.innerHTML = `<a class="back" href="#read">← კითხვა</a><p class="kick">გამოთქმა · ნაწილი ${i + 1} / ${PHON.length}</p><h1>${esc(u.t)}</h1>
    <p class="mut">დააჭირე სიტყვას, მოუსმინე და ხმამაღლა გაიმეორე. ჯერ წაიკითხე თავად, მერე შეამოწმე მოსმენით.</p>
    ${u.r.map(r => `<div class="rule"><div><div class="l">${esc(r[0])}</div><div class="snd">${esc(r[1])}</div></div><div><div class="exs">${r[2].split(',').map(w => `<button class="chip" data-a="say" data-t="${esc(w.trim())}">${esc(w.trim())}</button>`).join('')}</div><div class="mut sm">${esc(r[3])}</div></div></div>`).join('')}
    <p></p><div class="row">${TTS ? `<button class="pri" data-a="phq" data-i="${i}">შემოწმება: მოისმინე და ამოიცანი</button>` : ''}<button data-a="phdone" data-i="${i}">${S.ph[i] ? 'გავლილია ✓' : 'გავიარე'}</button></div>`;
    return;
  }
  if (sub && TXI[sub]) return drawText(TXI[sub]);
  v.innerHTML = `<h1>კითხვა</h1>
  <p class="mut">ჯერ ისწავლე, როგორ იკითხება გერმანული ასოები, მერე გადადი ტექსტებზე. ტექსტში დააჭირე წინადადებას თარგმანისთვის, სიტყვას — მნიშვნელობისთვის.</p>
  <h2>1. როგორ იკითხება გერმანული</h2><div class="grid">${PHON.map((u, i) => `<a class="cc" href="#r-p${i}"><b>${i + 1}. ${esc(u.t)}</b><span class="mut sm">${S.ph[i] ? 'გავლილია ✓' : u.r.length + ' წესი'}</span></a>`).join('')}</div>
  <h2>2. ტექსტები</h2>${['A1', 'A2'].map(l => `<h3>${l}</h3><div class="grid">${TX.filter(t => t.l === l).map(t => `<a class="cc" href="#r-${t.id}"><b>${esc(t.t)}</b><span class="mut sm">${t.s.length} წინადადება · ${S.r[t.id] != null ? 'შედეგი ' + Math.round(S.r[t.id] * 100) + '%' : 'არ წაგიკითხავს'}</span></a>`).join('')}</div>`).join('')}`;
}
let RQ = null;
function drawText(t) {
  RQ = {t, ans: {}, show: false};
  const words = s => s.split(/(\s+)/).map(w => /\s/.test(w) ? w : `<span class="w" data-a="look" data-t="${esc(w)}">${esc(w)}</span>`).join('');
  $('#v-read').innerHTML = `<a class="back" href="#read">← კითხვა</a><p class="kick"><span class="lvl">${t.l}</span>${t.s.reduce((a, s) => a + s.de.split(' ').length, 0)} სიტყვა</p><h1>${esc(t.t)}</h1>
  <div class="row"><button data-a="readall">მოსმენა</button><button data-a="trall">თარგმანი ყველაზე</button></div>
  <div class="txt" id="txt">${t.s.map((s, k) => `<p data-a="tr" data-k="${k}" id="s${k}">${words(s.de)}<span class="tr" hidden>${esc(s.ka)}</span></p>`).join('')}</div>
  <h2>შეკითხვები</h2><div id="rq">${t.q.map((q, k) => { const o = shuf([q.a, ...q.x]); return `<div class="card"><p><b>${k + 1}.</b> ${esc(q.q)}</p><div class="opts one">${o.map(x => `<button class="opt" data-a="rqa" data-k="${k}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`; }).join('')}</div>
  <p id="rres" class="mut"></p>`;
}
let tipT = 0;
function tip(h) { let t = $('.tip'); if (!t) { t = document.createElement('div'); t.className = 'tip'; document.body.append(t); } t.innerHTML = h; t.hidden = false; clearTimeout(tipT); tipT = setTimeout(() => { t.hidden = true; }, 2600); }

/* writing */
function drawWrite(sub) {
  const v = $('#v-write');
  const tk = sub && TASKS.find(x => x.id === sub);
  if (tk) {
    const saved = S.wr[tk.id] || {};
    const draft = (S.drafts || {})[tk.id] || saved.text || '';
    v.innerHTML = `<a class="back" href="#write">← წერა</a><p class="kick"><span class="lvl">${tk.l}</span>მინიმუმ ${tk.min} სიტყვა</p><h1>${esc(tk.t)}</h1>
    <div class="card">${esc(tk.p)}</div>
    <textarea id="wt" data-id="${tk.id}" placeholder="დაწერე გერმანულად…" spellcheck="false" autocapitalize="sentences">${esc(draft)}</textarea>
    <div class="uml">${['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => `<button data-a="wuml" data-c="${c}">${c}</button>`).join('')}<span class="mut sm" id="wc" style="margin-left:auto;align-self:center"></span></div>
    <p></p><button class="pri wide" data-a="wcheck" data-id="${tk.id}">შემოწმება</button>
    <div id="wres"></div>`;
    wcount(); return;
  }
  v.innerHTML = `<h1>წერა</h1><p class="mut">მეილები, შეტყობინებები და წინადადებების წერა. ჯერ ნახე სტრუქტურა და ნიმუშები, მერე დაწერე თავად.</p>
  <button class="pri wide" data-a="sentall">წინადადებების წერა (თარგმნე და დაწერე)</button>
  <h2>მეილის სტრუქტურა</h2>
  <div class="card"><ol style="margin:0;padding-left:20px"><li><b>მიმართვა</b>: Liebe Anna, / Sehr geehrte Frau Weber,</li><li><b>დასაწყისი</b>: რატომ წერ</li><li><b>მთავარი ნაწილი</b>: 2–3 პუნქტი (კითხვა, თხოვნა, ინფორმაცია)</li><li><b>დასასრული</b>: Ich freue mich auf deine Antwort.</li><li><b>გამოთხოვება და სახელი</b>: Viele Grüße / Mit freundlichen Grüßen</li></ol><p class="mut sm" style="margin:8px 0 0">მიმართვის შემდეგ მძიმეა და შემდეგი სიტყვა პატარა ასოთი იწყება (თუ არსებითი სახელი არ არის). Sie, Ihnen, Ihr — ყოველთვის დიდი ასოთი.</p></div>
  <div class="scroll card" style="padding:4px 8px"><table><tbody>${MAILPH.map(r => `<tr><td class="mut">${esc(r[0])}</td><td><span class="de">${esc(r[1])}</span></td></tr>`).join('')}</tbody></table></div>
  <h2>ნიმუშები</h2>${MODELS.map((m, k) => `<details class="card"><summary><b>${esc(m.t)}</b></summary><p class="de" style="margin-top:10px">${esc(m.de)}</p><p class="mut">${esc(m.ka)}</p>${spk(m.de)}</details>`).join('')}
  <h2>დავალებები</h2><div class="grid">${TASKS.map(t => `<a class="cc" href="#x-${t.id}"><b>${esc(t.t)}</b><span class="mut sm"><span class="lvl">${t.l}</span>${S.wr[t.id] ? 'დაწერილია ✓ ' + Math.round(S.wr[t.id].score * 100) + '%' : 'მინ. ' + t.min + ' სიტყვა'}</span></a>`).join('')}</div>`;
}
const wcount = () => { const t = $('#wt'), c = $('#wc'); if (t && c) c.textContent = (t.value.trim() ? t.value.trim().split(/\s+/).length : 0) + ' სიტყვა'; };
function checkWriting(id) {
  const tk = TASKS.find(x => x.id === id), txt = $('#wt').value, n = norm(txt), words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
  const checks = [[words >= tk.min, `სიტყვების რაოდენობა: ${words} / ${tk.min}`]];
  tk.k.forEach(g => { const ok = g.split('|').some(k => n.includes(norm(k))); checks.push([ok, 'შეიცავს: ' + g.split('|').join(' / ')]); });
  const sentences = txt.split(/[.!?]\s+/).filter(s => s.trim());
  const capOk = sentences.length && sentences.every(s => /^[A-ZÄÖÜ0-9"„]/.test(s.trim()));
  checks.push([capOk, 'წინადადებები დიდი ასოთი იწყება']);
  checks.push([/[.!?]\s*\S*\s*$/.test(txt.trim()) || /grüße|gruß/i.test(txt), 'ტექსტი დასრულებულია (წერტილი ან გამოთხოვება)']);
  const score = checks.filter(c => c[0]).length / checks.length;
  S.wr[id] = {text: txt, score, date: today(), words}; if (S.drafts) delete S.drafts[id]; save();
  $('#wres').innerHTML = `<h2>შედეგი: ${Math.round(score * 100)}%</h2><ul class="chk">${checks.map(c => `<li class="${c[0] ? 'y' : 'n'}">${esc(c[1])}</li>`).join('')}</ul>
  <p class="mut sm">ავტომატური შემოწმება ამოწმებს სტრუქტურას და საკვანძო სიტყვებს, არა ყველა გრამატიკულ შეცდომას. შეადარე ნიმუშს და გაასწორე.</p>
  <h3>ნიმუში</h3><div class="model"><p class="de" style="margin:0">${esc(tk.m)}</p></div>${spk(tk.m)}`;
  const d = Object.keys(TASKDAYS).find(k => TASKDAYS[k] === id); if (d != null) markDay(+d, 'write');
}

/* stats */
function drawStats() {
  const days = []; for (let k = 13; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); days.push(d); }
  const per = days.map(d => S.t[dkey(d)] || {});
  const maxM = Math.max(S.mins, ...per.map(o => SECS.reduce((a, [k]) => a + (o[k] || 0), 0) / 60)) || 1;
  const tot = {}; SECS.forEach(([k]) => { tot[k] = totalBy(k); });
  const studyAll = SECS.reduce((a, [k]) => a + tot[k], 0), appAll = studyAll + totalBy('other');
  const hrs = studyAll / 3600;
  const kn = known(ALL), so = solid(ALL);
  const accDays = Object.entries(S.acc).filter(([d]) => (Date.now() - new Date(d + 'T12:00').getTime()) < 7 * DAYMS);
  const a7 = accDays.reduce((a, [, v]) => ({n: a.n + v.n, c: a.c + v.c}), {n: 0, c: 0});
  const vel = hrs > .25 ? kn / hrs : null;
  const ret = S.ret.n >= 10 ? S.ret.c / S.ret.n : null;
  const gap = S.ret.n ? S.ret.gap / S.ret.n : 0;
  const stab = ret && ret < 1 && gap ? -gap / Math.log(ret) : null;
  const perDay = Object.keys(S.t).length ? studyAll / 60 / Math.max(1, Object.keys(S.t).filter(d => studySec(d) >= 60).length) : 0;
  const proj = target => vel && perDay ? Math.max(0, Math.ceil((target - kn) / (vel * perDay / 60))) : null;
  const avgShare = SHARE[Math.min(3, Math.floor(curDay() / 7))];
  const gDone = GRAM.filter(g => (S.g[g.id] || 0) >= .8).length;
  const pc = (x, n) => n ? Math.round(x / n * 100) : 0;
  $('#v-stats').innerHTML = `<h1>პროგრესი</h1>
  <p class="mut">სწავლაში დახარჯული დრო ${fmtMin(studyAll)} · აპში სულ ${fmtMin(appAll)} · ${streak()} დღე ზედიზედ</p>
  <div class="kpis">
    <div class="kpi"><b>${kn}</b><span>ნასწავლი სიტყვა (${ALL.length}-დან)</span></div>
    <div class="kpi"><b>${so}</b><span>მყარად ათვისებული (3+ გამეორება სხვადასხვა დღეს)</span></div>
    <div class="kpi"><b>${doneDays()}</b><span>გავლილი დღე</span></div>
    <div class="kpi"><b>${a7.n ? Math.round(a7.c / a7.n * 100) + '%' : '—'}</b><span>სიზუსტე ბოლო 7 დღეში</span></div>
  </div>
  <h2>სწავლის დრო, ბოლო 14 დღე</h2>
  <div class="chart goal">${per.map(o => `<div class="col" title="${Math.round(SECS.reduce((a, [k]) => a + (o[k] || 0), 0) / 60)} წთ">${SECS.map(([k, , c]) => `<i style="height:${(o[k] || 0) / 60 / maxM * 100}%;background:${c}"></i>`).join('')}</div>`).join('')}<div class="goalline" style="bottom:${S.mins / maxM * 100}%"></div></div>
  <div class="xl">${days.map(d => `<span>${d.getDate()}</span>`).join('')}</div>
  <div class="legend">${SECS.map(([, n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}<span>- - - დღიური მიზანი ${S.mins} წთ</span></div>
  <h2>დროის განაწილება და გეგმა</h2><p class="mut sm">ზოლი — შენი ფაქტობრივი წილი, ხაზი — ამ კვირის გეგმა.</p>
  ${SECS.map(([k, n, c]) => `<div class="hb"><span>${n}</span><span class="t"><i style="width:${pc(tot[k], studyAll)}%;background:${c}"></i><s style="left:${avgShare[k] * 100}%"></s></span><span class="mut">${fmtMin(tot[k])}</span></div>`).join('')}
  <h2>რა ისწავლე</h2>
  ${[['A1 ეტაპის სიტყვები', known(A1W), A1W.length], ['A2 ეტაპის სიტყვები (სულ)', kn, ALL.length], ['სიტყვები (მყარად)', so, ALL.length], ['გრამატიკის თემები (80%+)', gDone, GRAM.length], ['გამოთქმის ნაწილები', Object.keys(S.ph).length, PHON.length], ['წაკითხული ტექსტები', Object.keys(S.r).length, TX.length], ['წერითი დავალებები', Object.keys(S.wr).length, TASKS.length], ['ხმამაღლა ნათქვამი ფრაზები', Math.min(S.sp, ALLP.length), ALLP.length]].map(([n, a, b]) => `<div class="hb"><span>${n}</span><span class="t"><i style="width:${pc(a, b)}%;background:var(--acc)"></i></span><span class="mut">${a} / ${b}</span></div>`).join('')}
  <h2>როგორ სწავლობს შენი ტვინი</h2>
  <div class="card">
  <h3 style="margin-top:0">1. სწავლის სიჩქარე</h3>
  <div class="formula">v = ნასწავლი სიტყვები ÷ სწავლის საათები</div>
  <p>${vel ? `შენი სიჩქარე: <b>${vel.toFixed(1)} სიტყვა საათში</b> (${kn} სიტყვა, ${hrs.toFixed(1)} სთ).` : 'მონაცემები ჯერ ცოტაა: ისწავლე სულ მცირე 15 წუთი.'}</p>
  <h3>2. დავიწყების მრუდი</h3>
  <div class="formula">R = e<sup>−t / S</sup></div>
  <p>R — ალბათობა, რომ სიტყვა გახსოვს; t — დღეები ბოლო გამეორებიდან; S — მეხსიერების სიმყარე. ყოველი წარმატებული გამეორება S-ს ზრდის, ამიტომ აპი სიტყვებს 1, 2, 4, 7, 15 და 30 დღის შემდეგ გიბრუნებს (Leitner-ის სისტემა).</p>
  <h3>3. შენი დამახსოვრება</h3>
  <div class="formula">r = სწორი პასუხები ≥1 დღის შემდეგ ÷ ყველა ასეთი გამეორება</div>
  <p>${ret != null ? `შენი r = <b>${Math.round(ret * 100)}%</b> (${S.ret.n} გამეორება, საშუალოდ ${gap.toFixed(1)} დღის შემდეგ).${stab ? ` აქედან შენი მეხსიერების სიმყარე S ≈ <b>${stab.toFixed(1)} დღე</b> (S = −t ÷ ln r).` : ''} ${ret >= .85 ? 'მაღალი დამახსოვრებაა: შეგიძლია დღეში მეტი ახალი სიტყვა აიღო.' : ret >= .7 ? 'კარგი ბალანსია ახალსა და გამეორებას შორის.' : 'ბევრი სიტყვა გავიწყდება: ნაკლები ახალი სიტყვა და მეტი გამეორება გჭირდება.'}` : 'გამოჩნდება მას შემდეგ, რაც სიტყვებს სხვადასხვა დღეს 10-ჯერ მაინც გაიმეორებ.'}</p>
  <h3>4. პროგნოზი</h3>
  <div class="formula">დღეები = (მიზანი − ნასწავლი) ÷ (v × დღიური საათები)</div>
  <p>${vel && perDay ? `დღეში საშუალოდ ${Math.round(perDay)} წთ სწავლით: A1-ის ლექსიკამდე (~650 სიტყვა) დაახლოებით <b>${proj(650)} დღე</b>, A2-მდე (~1300) — <b>${proj(1300)} დღე</b>. აპში ${ALL.length} სიტყვაა; დანარჩენი კითხვიდან მოდის.` : 'გამოჩნდება პირველი სასწავლო დღეების შემდეგ.'}</p>
  <p class="mut sm" style="margin:0">ეს შეფასებებია შენი მონაცემებიდან, არა ზუსტი გაზომვა. დრო ითვლება მხოლოდ მაშინ, როცა აპი ღიაა და აქტიურად იყენებ.</p>
  </div>
  <h2>რა შედის A1 და A2 დონეში</h2>
  <div class="card"><p><b>A1</b> — დაახლოებით 650 სიტყვა. შეგიძლია: თავის წარდგენა, მარტივი კითხვები და პასუხები შენზე, ყოველდღიური ფრაზები (მაღაზია, კაფე, დრო, ფასი), მოკლე ფორმის შევსება და მოკლე შეტყობინების დაწერა.</p>
  <p><b>A2</b> — დაახლოებით 1300 სიტყვა ჯამში. შეგიძლია: საუბარი ნაცნობ თემებზე (ოჯახი, სამსახური, საყიდლები, მოგზაურობა, ექიმი), წარსულზე მოყოლა, თხოვნა და უარი, აზრის მარტივად გამოთქმა, მოკლე პირადი და ოფიციალური მეილის დაწერა.</p>
  <p><b>გრამატიკა A1:</b> sein/haben, აწმყო, არტიკლები, მრავლობითი, nicht/kein, კითხვები, Akkusativ, კუთვნილებითი, მოდალური ზმნები, მოცილებადი ზმნები, ბრძანებითი, დროისა და ადგილის წინდებულები.</p>
  <p style="margin:0"><b>გრამატიკა A2:</b> Perfekt (haben/sein), Präteritum (war/hatte), Dativ, სად?/საით? წინდებულები, შედარება, weil/dass/wenn, Konjunktiv II (könnten, würden), უკუქცევითი ზმნები, ზედსართავის დაბოლოებები.</p></div>
  <h2>პარამეტრები</h2>
  <div class="card">
    <div class="row"><label for="mins2" style="flex:2">დღიური დრო</label><select id="mins2" style="flex:1">${[30, 45, 60].map(v => `<option value="${v}" ${S.mins === v ? 'selected' : ''}>${v} წთ</option>`).join('')}</select></div>
    <p></p><div class="row"><button data-a="unlock">${S.all ? 'გზის ჩაკეტვა თანმიმდევრობით' : 'ყველა დღის გახსნა'}</button><button data-a="backup">ასლის კოპირება</button></div>
    <p></p><div class="row"><button data-a="restore">ასლის აღდგენა</button><button data-a="reset" id="resetb">პროგრესის წაშლა</button></div>
    <div id="bk"></div>
    <p class="mut sm" style="margin:12px 0 0">${INSTALL ? '' : 'ინსტალაცია: iPhone-ზე Safari-ში „Share“ → „Add to Home Screen“. Android-სა და კომპიუტერზე Chrome-ის მენიუ → „Install app“. დაინსტალირებული აპი ინტერნეტის გარეშეც მუშაობს.'}</p>
    ${INSTALL ? '<button class="pri wide" data-a="install">აპის დაინსტალირება</button>' : ''}
  </div>`;
}

/* ---------- sessions ---------- */
let Q = null, MODE = null, FC = null, SP = null;
function openSes() { $('#ses').dataset.s = SEC; $('#ses').hidden = false; document.body.classList.add('lock'); }
function closeSes() { $('#ses').hidden = true; $('#ses').innerHTML = ''; document.body.classList.remove('lock'); Q = FC = SP = null; MODE = null; try { if (TTS) speechSynthesis.cancel(); } catch (e) {} route(); }
function opts4(ans, pool, key, fb = ALL) { const seen = new Set([ans]), ds = []; for (const src of [shuf(pool), shuf(fb)]) { for (const x of src) { const v = x[key]; if (!seen.has(v)) { seen.add(v); ds.push(v); } if (ds.length === 3) break; } if (ds.length === 3) break; } const o = shuf([ans, ...ds]); return {opts: o, ans: o.indexOf(ans)}; }
const toks = s => s.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
function mkW(t, w, pool) { if (t === 'type') return {t, w}; if (t === 'mc') return {t, w, ...opts4(w.ka, pool, 'ka')}; return {t, w, ...opts4(w.de, pool, 'de')}; }
function mkP(t, p, pool) {
  if (t === 'pmc') return {t, p, ...opts4(p.ka, pool, 'ka', ALLP)};
  if (t === 'ptype') return {t, p};
  const tk = toks(p.de), extra = [...new Set(shuf(ALLP.flatMap(q => toks(q.de))).filter(x => !tk.includes(x)))].slice(0, tk.length > 6 ? 2 : 3);
  return {t: 'build', p, bank: shuf([...tk, ...extra])};
}
const mkG = g => { const o = shuf([g.a, ...g.x]); return {t: 'gram', g, opts: o, ans: o.indexOf(g.a)}; };
function build({words = [], phr = [], gram = [], crown = 0, n = 12}) {
  const out = [], big = n > 12;
  const nouns = words.filter(w => ART.test(w.de));
  const nG = Math.min(gram.length, big ? 6 : 3), nP = Math.min(phr.length, big ? 5 : crown ? 3 : 2), nA = Math.min(2, nouns.length), nM = words.length >= 5 ? 1 : 0;
  const nW = Math.max(0, Math.min(words.length, n - nG - nP - nA - nM));
  const types = crown === 0 ? ['mc', 'mc', 'mcr', 'listen'] : crown === 1 ? ['mc', 'mcr', 'listen', 'type'] : ['mcr', 'type', 'type', 'listen'];
  shuf(words).slice(0, nW).forEach(w => { let t = rnd(types); if (t === 'listen' && !TTS) t = 'mcr'; out.push(mkW(t, w, words)); });
  shuf(nouns).slice(0, nA).forEach(w => out.push({t: 'art', w, opts: ['der', 'die', 'das'], ans: ['der', 'die', 'das'].indexOf(w.de.split(' ')[0])}));
  shuf(gram).slice(0, nG).forEach(g => out.push(mkG(g)));
  shuf(phr.filter(p => toks(p.de).length <= 10)).slice(0, nP).forEach(p => out.push(mkP(crown === 0 && Math.random() < .5 ? 'pmc' : 'build', p, phr)));
  const r = shuf(out);
  if (nM) r.splice(Math.min(3, r.length), 0, {t: 'match', pairs: shuf(words).slice(0, 5)});
  return r;
}
function startSession(o) { if (!o.items.length) return; MODE = 'q'; SEC = o.sec || 'words'; Q = {o, items: o.items, i: 0, ok: 0, bad: 0, xp: 0, t0: Date.now()}; prep(); openSes(); drawQ(); }
function startLesson(i) {
  if (!unlocked(i)) return;
  const l = LES[i], p = lessonPool(i), crown = Math.min(2, S.les[i] || 0);
  const words = [...new Map(p.cats.flatMap(id => CAT[id].words).map(w => [w.de, w])).values()];
  startSession({sec: 'words', items: build({words, phr: p.cats.flatMap(id => CAT[id].phr), gram: p.gs.flatMap(g => GR[g].drills), crown, n: l.test ? 20 : 12}), pass: l.test ? .7 : .6,
    done: (acc, pass) => { if (pass) S.les[i] = Math.min(3, (S.les[i] || 0) + 1); }});
}
function startGram(ids, sec) {
  const drills = ids.flatMap(g => GR[g].drills), ex = ids.flatMap(g => GR[g].ex);
  const items = shuf(drills).slice(0, ids.length > 1 ? 10 : drills.length).map(mkG).concat(shuf(ex).slice(0, 2).map(e => mkP('build', e, ex)));
  startSession({sec: sec || 'gram', items: shuf(items), pass: .6, done: acc => ids.forEach(g => { S.g[g] = Math.max(S.g[g] || 0, acc); })});
}
function startSentences(cats, d) {
  const ph = shuf(cats.flatMap(id => CAT[id].phr).filter(p => toks(p.de).length <= 9)).slice(0, 8);
  startSession({sec: 'write', items: ph.map((p, k) => mkP(k % 3 === 2 ? 'build' : 'ptype', p, ph)), pass: .5, done: () => { if (d != null) markDay(d, 'write'); }});
}
function prep() {
  const it = Q.items[Q.i]; Q.sel = null; Q.checked = false; Q.res = null; Q.typed = '';
  if (it.t === 'build') { Q.build = []; Q.bank = it.bank.map(w => ({w, used: false})); }
  if (it.t === 'match') Q.m = {sel: null, done: new Set(), L: shuf(it.pairs.map((_, k) => k)), R: shuf(it.pairs.map((_, k) => k)), err: 0, flash: null};
  if (it.t === 'listen') setTimeout(() => say(it.w.de), 250);
}
const PRAISE = ['სწორია!', 'ყოჩაღ!', 'შესანიშნავია!', 'ზუსტად!', 'Sehr gut!'];
function drawQ() {
  const it = Q.items[Q.i], ch = Q.checked;
  const ob = (opts, cls = '') => `<div class="opts ${cls}">${opts.map((o, k) => { let c = 'opt'; if (Q.sel === k) c += ' on'; if (ch) { if (k === it.ans) c += ' good'; else if (Q.sel === k) c += ' wrong'; } return `<button class="${c}" data-a="opt" data-k="${k}" ${ch ? 'disabled' : ''}><span class="kn">${k + 1}</span><span>${esc(o)}</span></button>`; }).join('')}</div>`;
  let b = '';
  switch (it.t) {
    case 'mc': b = `<p class="kind">რას ნიშნავს?</p><div class="q"><span>${deHTML(it.w.de)}</span>${spk(it.w.de)}</div>${ob(it.opts)}`; break;
    case 'mcr': b = `<p class="kind">აირჩიე გერმანული სიტყვა</p><div class="q">${esc(it.w.ka)}</div>${ob(it.opts)}`; break;
    case 'listen': b = `<p class="kind">მოისმინე და აირჩიე</p><div class="q"><button class="bigspk" data-a="say" data-t="${esc(it.w.de)}" aria-label="მოსმენა">${SPK}</button><button data-a="slow" data-t="${esc(it.w.de)}">ნელა</button></div>${ob(it.opts)}`; break;
    case 'pmc': b = `<p class="kind">რას ნიშნავს ეს ფრაზა?</p><div class="q"><span>${esc(it.p.de)}</span>${spk(it.p.de)}</div>${ob(it.opts, 'one')}`; break;
    case 'art': b = `<p class="kind">რომელი არტიკლია?</p><div class="q"><span>${esc(it.w.de.replace(ART, ''))}</span><small>${esc(it.w.ka)}</small></div>${ob(it.opts, 'arts')}`; break;
    case 'gram': { const s = it.g.s.split('_'); b = `<p class="kind">შეავსე გამოტოვებული</p><div class="q"><span>${esc(s[0])}<span class="gap">${Q.sel == null ? '&nbsp;' : esc(it.opts[Q.sel])}</span>${esc(s[1] || '')}</span><small>${esc(it.g.ka)}</small></div>${ob(it.opts)}`; break; }
    case 'type': case 'ptype': { const ka = it.w ? it.w.ka : it.p.ka; b = `<p class="kind">დაწერე გერმანულად${it.w && ART.test(it.w.de) ? ' (არტიკლით)' : ''}</p><div class="q">${esc(ka)}</div>${it.t === 'ptype' ? `<textarea id="ti" rows="2" style="min-height:90px" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Deutsch…" ${ch ? 'disabled' : ''}>${esc(Q.typed)}</textarea>` : `<input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Deutsch…" value="${esc(Q.typed)}" ${ch ? 'disabled' : ''}>`}<div class="uml">${['ä', 'ö', 'ü', 'ß'].map(c => `<button data-a="uml" data-c="${c}" ${ch ? 'disabled' : ''}>${c}</button>`).join('')}</div>`; break; }
    case 'build': b = `<p class="kind">ააწყე წინადადება გერმანულად</p><div class="q">${esc(it.p.ka)}</div><div class="ans">${Q.build.map((x, k) => `<button class="tok" data-a="untok" data-k="${k}" ${ch ? 'disabled' : ''}>${esc(Q.bank[x].w)}</button>`).join('')}</div><div class="bank">${Q.bank.map((t, k) => `<button class="tok ${t.used ? 'used' : ''}" data-a="tok" data-k="${k}" ${t.used || ch ? 'disabled' : ''}>${esc(t.w)}</button>`).join('')}</div>`; break;
    case 'match': { const m = Q.m; const col = (arr, sd) => arr.map(k => { const p = it.pairs[k], d = m.done.has(k); return `<button class="tok ${d ? 'used' : ''} ${sd === 'l' && m.sel === k ? 'on' : ''} ${m.flash === sd + k ? 'wrong' : ''}" data-a="m${sd}" data-k="${k}" ${d ? 'disabled' : ''}>${esc(sd === 'l' ? p.de : p.ka)}</button>`; }).join(''); b = `<p class="kind">დააწყვილე</p><div class="match"><div>${col(m.L, 'l')}</div><div>${col(m.R, 'r')}</div></div>`; break; }
  }
  let f;
  if (!ch) { const can = ['type', 'ptype'].includes(it.t) || (it.t === 'build' ? Q.build.length > 0 : Q.sel != null); f = it.t === 'match' ? '<div class="sfoot"><p class="mut sm" style="margin:0">ჯერ გერმანული სიტყვა აირჩიე, მერე თარგმანი.</p></div>' : `<div class="sfoot"><button class="pri wide" data-a="check" ${can ? '' : 'disabled'}>შემოწმება</button></div>`; }
  else { const r = Q.res; f = `<div class="sfoot ${r.ok ? 'ok' : 'bad'}"><div class="fb"><b>${r.ok ? rnd(PRAISE) : 'არასწორია'}</b>${r.de ? `<p>${spk(r.de)}<span><span class="de">${esc(r.de)}</span>${r.ka ? ' — ' + esc(r.ka) : ''}</span></p>` : ''}${r.note ? `<p class="sm">${esc(r.note)}</p>` : ''}</div><button class="wide ${r.ok ? 'okb' : 'badb'}" data-a="next">გაგრძელება</button></div>`; }
  $('#ses').innerHTML = `<div class="sbar"><button class="xq" data-a="quit" aria-label="დახურვა">×</button><div class="prog"><i style="width:${Math.round(Q.i / Q.items.length * 100)}%"></i></div><span>${Q.i + 1}/${Q.items.length}</span></div><div class="sbody">${b}</div>${f}`;
  const ti = $('#ti'); if (ti && !ch) ti.focus();
}
function check() {
  const it = Q.items[Q.i]; let ok = false, de = '', ka = '', note = '';
  switch (it.t) {
    case 'mc': case 'mcr': case 'listen': case 'art': ok = Q.sel === it.ans; de = it.w.de; ka = it.w.ka; break;
    case 'pmc': ok = Q.sel === it.ans; de = it.p.de; ka = it.p.ka; break;
    case 'gram': ok = Q.sel === it.ans; de = it.g.s.replace('_', it.g.a); ka = it.g.ka; if (!ok) note = 'თემა: ' + (GRAM.find(g => GR[g.id].drills.includes(it.g)) || {t: ''}).t; break;
    case 'type': case 'ptype': {
      const v = ($('#ti') || {}).value || ''; Q.typed = v; const tgt = it.w ? it.w.de : it.p.de; de = tgt; ka = it.w ? it.w.ka : it.p.ka;
      const a = norm(v), b = norm(tgt), bare = norm(tgt.replace(ART, ''));
      if (a === b) ok = true;
      else if (it.w && ART.test(tgt) && a === bare) { ok = true; note = 'არტიკლი არ დაგავიწყდეს: ' + tgt; }
      else if (a && lev(a, b) <= (b.length > 14 ? 2 : 1)) { ok = true; note = 'პატარა შეცდომა. შენ დაწერე: ' + v; }
      else if (a && it.w && ART.test(tgt) && /^(der|die|das) /.test(a) && norm(a.slice(4)) === bare) { note = 'სიტყვა სწორია, არტიკლი — არა.'; }
      break; }
    case 'build': ok = norm(Q.build.map(x => Q.bank[x].w).join(' ')) === norm(it.p.de); de = it.p.de; ka = it.p.ka; break;
  }
  Q.checked = true; Q.res = {ok, de, ka, note};
  if (ok) { Q.ok++; Q.xp += 2; } else { Q.bad++; if (!it.retry) Q.items.push({...it, retry: true}); }
  if (it.w) bump(it.w.de, ok); else logAcc(ok);
  if (ok && de && it.t !== 'listen') say(de);
  drawQ();
}
function next() { Q.i++; if (Q.i >= Q.items.length) return finish(); prep(); drawQ(); }
function finish() {
  const n = Q.ok + Q.bad, acc = n ? Q.ok / n : 1, pass = acc >= (Q.o.pass || .6), xp = Q.xp + (pass ? 10 : 0), mins = Math.max(1, Math.round((Date.now() - Q.t0) / 60000));
  S.xp += xp; if (Q.o.done) Q.o.done(acc, pass); save();
  $('#ses').innerHTML = `<div class="end"><h1>${pass ? 'დასრულდა!' : 'კიდევ ერთხელ სცადე'}</h1><p class="mut">${pass ? 'კარგი სამუშაოა. შეცდომები ბოლოს კიდევ ერთხელ გაიმეორე.' : 'გასავლელად საჭიროა ' + Math.round((Q.o.pass || .6) * 100) + '%.'}</p>
  <div class="kpis"><div class="kpi"><b>${Math.round(acc * 100)}%</b><span>სიზუსტე</span></div><div class="kpi"><b>${mins}</b><span>წუთი</span></div><div class="kpi"><b>+${xp}</b><span>ქულა</span></div></div>
  <button class="pri wide" data-a="end">კარგი</button></div>`;
  MODE = 'end'; Q = null;
}

/* flashcards */
function startCards(list) { MODE = 'fc'; SEC = 'words'; FC = {list: shuf(list), i: 0, flip: false, y: 0}; openSes(); drawFC(); }
function drawFC() {
  if (FC.i >= FC.list.length) { $('#ses').innerHTML = `<div class="end"><h1>ბარათები დასრულდა</h1><p class="mut">იცოდი ${FC.y} / ${FC.list.length}.</p><button class="pri wide" data-a="end">კარგი</button></div>`; MODE = 'end'; save(); return; }
  const w = FC.list[FC.i];
  $('#ses').innerHTML = `<div class="sbar"><button class="xq" data-a="quit" aria-label="დახურვა">×</button><div class="prog"><i style="width:${FC.i / FC.list.length * 100}%"></i></div><span>${FC.i + 1}/${FC.list.length}</span></div>
  <div class="sbody"><p class="kind">გაიხსენე მნიშვნელობა, მერე გადააბრუნე</p><button class="flash" data-a="flip"><span>${deHTML(w.de)}</span>${FC.flip ? `<span class="ka">${esc(w.ka)}</span>` : '<span class="ka">შეეხე ბარათს</span>'}</button><div class="row" style="justify-content:center">${spk(w.de)}</div></div>
  <div class="sfoot"><div class="row"><button class="badb" data-a="fcn">ჯერ არ ვიცი</button><button class="okb" data-a="fcy">ვიცი</button></div></div>`;
  if (!FC.flip) say(w.de);
}

/* speaking */
function startSpeak(cats, d) { const ph = shuf(cats.flatMap(id => CAT[id].phr)).slice(0, 8); MODE = 'sp'; SEC = 'speak'; SP = {ph, i: 0, d, heard: '', score: null, rec: false, ok: 0}; openSes(); drawSP(); }
function drawSP() {
  if (SP.i >= SP.ph.length) { if (SP.d != null) markDay(SP.d, 'speak'); S.sp += SP.ph.length; save(); $('#ses').innerHTML = `<div class="end"><h1>ლაპარაკის ვარჯიში დასრულდა</h1><p class="mut">${SP.ph.length} ფრაზა ხმამაღლა. ${SR ? 'ამოცნობილი: ' + SP.ok : ''}</p><button class="pri wide" data-a="end">კარგი</button></div>`; MODE = 'end'; return; }
  const p = SP.ph[SP.i];
  $('#ses').innerHTML = `<div class="sbar"><button class="xq" data-a="quit" aria-label="დახურვა">×</button><div class="prog"><i style="width:${SP.i / SP.ph.length * 100}%"></i></div><span>${SP.i + 1}/${SP.ph.length}</span></div>
  <div class="sbody"><p class="kind">1. მოუსმინე · 2. გაიმეორე ხმამაღლა · 3. ${SR ? 'ჩაიწერე და შეამოწმე' : 'შეაფასე შენი თავი'}</p>
  <div class="q"><span>${esc(p.de)}</span><small>${esc(p.ka)}</small></div>
  <div class="row" style="justify-content:flex-start"><button data-a="say" data-t="${esc(p.de)}">${SPK} მოსმენა</button><button data-a="slow" data-t="${esc(p.de)}">ნელა</button></div>
  ${SR ? `<p></p><div class="row" style="justify-content:center"><button class="rec ${SP.rec ? 'on' : ''}" data-a="rec">${SP.rec ? 'გისმენ…' : 'ჩაწერა'}</button></div>${SP.heard ? `<div class="card" style="margin-top:14px"><p class="mut sm" style="margin:0">ამოვიცანი:</p><p class="de" style="margin:4px 0">${esc(SP.heard)}</p><p style="margin:0">დამთხვევა: <b>${SP.score}%</b> ${SP.score >= 70 ? '· კარგია!' : '· სცადე კიდევ, ნელა და მკაფიოდ'}</p></div>` : ''}` : ''}
  </div><div class="sfoot"><div class="row"><button data-a="spnext">${SR ? 'შემდეგი' : 'გავიმეორე, შემდეგი'}</button></div></div>`;
  if (!SP.heard && !SP.rec) say(p.de);
}
function recognize() {
  if (!SR || SP.rec) return;
  const r = new SR(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3;
  SP.rec = true; drawSP();
  r.onresult = e => { const alts = [...e.results[0]].map(a => a.transcript); const tgt = toks(norm(SP.ph[SP.i].de)); let best = 0, bt = alts[0];
    alts.forEach(t => { const h = toks(norm(t)); const hit = tgt.filter(w => h.includes(w)).length; const sc = Math.round(hit / tgt.length * 100); if (sc > best) { best = sc; bt = t; } });
    SP.heard = bt; SP.score = best; if (best >= 70) SP.ok++; };
  r.onerror = () => { SP.heard = ''; tip('მიკროფონი მიუწვდომელია. ნება დართე ბრაუზერის პარამეტრებში.'); };
  r.onend = () => { SP.rec = false; drawSP(); };
  try { r.start(); } catch (e) { SP.rec = false; drawSP(); }
}

/* pronunciation quiz */
function startPhon(i) {
  const words = PHON[i].r.flatMap(r => r[2].split(',').map(w => ({de: w.trim(), ka: r[1]})));
  const items = shuf(words).slice(0, 8).map(w => ({t: 'listen', w, ...opts4(w.de, words, 'de')}));
  startSession({sec: 'read', items, pass: .6, done: (acc, pass) => { if (pass) S.ph[i] = 1; }});
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) { if (e.target.id === 'sheet') closeSheet(); return; }
  const a = el.dataset.a, k = el.dataset.k != null ? +el.dataset.k : null;
  switch (a) {
    case 'say': e.stopPropagation(); say(el.dataset.t); break;
    case 'slow': say(el.dataset.t, .6); break;
    case 'close': closeSheet(); break;
    case 'node': openNode(+el.dataset.i); break;
    case 'start': closeSheet(); startLesson(+el.dataset.i); break;
    case 'blk': { closeSheet(); dayPlan(+el.dataset.d)[k].go(); break; }
    case 'review': { const l = dueList(); startSession({sec: 'words', items: shuf(l).slice(0, 15).map(w => mkW(rnd(['mc', 'mcr', 'type']), w, ALL)), pass: .5}); break; }
    case 'cprac': { const c = CAT[el.dataset.c]; startSession({sec: 'words', items: build({words: c.words, phr: c.phr, crown: 1, n: 12}), pass: .6}); break; }
    case 'cards': startCards(CAT[el.dataset.c].words); break;
    case 'cspeak': startSpeak([el.dataset.c]); break;
    case 'gprac': startGram([el.dataset.g]); break;
    case 'gmix': { const ids = GRAM.filter(g => S.g[g.id] != null).map(g => g.id); startGram(ids.length ? ids : ['sein', 'haben', 'praes']); break; }
    case 'sentall': { const ids = Object.keys(CAT).filter(id => known(CAT[id].words) > 0); startSentences(ids.length ? ids : ['greet', 'intro']); break; }
    case 'phq': startPhon(+el.dataset.i); break;
    case 'phdone': S.ph[+el.dataset.i] = 1; save(); el.textContent = 'გავლილია ✓'; break;
    case 'look': { e.stopPropagation(); const w = el.dataset.t, n = norm(w); let hit = LOOK.get(n) || LOOK.get(n.replace(/(e|en|er|es|n|s)$/, '')); say(w.replace(/[.,!?„“"]/g, '')); tip(hit ? `<b>${esc(hit.de)}</b> — ${esc(hit.ka)}` : `<b>${esc(w.replace(/[.,!?„“"]/g, ''))}</b> — დააჭირე წინადადებას თარგმანისთვის`); break; }
    case 'tr': { const t = el.querySelector('.tr'); if (t) t.hidden = !t.hidden; break; }
    case 'trall': document.querySelectorAll('#txt .tr').forEach(t => { t.hidden = RQ.show; }); RQ.show = !RQ.show; break;
    case 'readall': { let i = 0; const go = () => { document.querySelectorAll('#txt p').forEach(p => p.classList.remove('hl')); if (!RQ || i >= RQ.t.s.length) return; const p = $('#s' + i); if (p) p.classList.add('hl'); say(RQ.t.s[i].de, .85, () => { i++; go(); }); }; go(); break; }
    case 'rqa': { if (!RQ || RQ.ans[k] != null) return; const q = RQ.t.q[k], ok = el.dataset.v === q.a; RQ.ans[k] = ok; logAcc(ok);
      el.closest('.opts').querySelectorAll('button').forEach(b => { b.disabled = true; if (b.dataset.v === q.a) b.classList.add('good'); else if (b === el) b.classList.add('wrong'); });
      if (Object.keys(RQ.ans).length === RQ.t.q.length) { const sc = Object.values(RQ.ans).filter(Boolean).length / RQ.t.q.length; S.r[RQ.t.id] = Math.max(S.r[RQ.t.id] || 0, sc || .01); save(); $('#rres').innerHTML = `<b>შედეგი: ${Math.round(sc * 100)}%.</b> ${sc === 1 ? 'შესანიშნავია!' : 'წაიკითხე ტექსტი ხელახლა თარგმანის გარეშე.'}`; }
      break; }
    case 'wuml': { const t = $('#wt'); const p = t.selectionStart; t.setRangeText(el.dataset.c, p, t.selectionEnd, 'end'); t.focus(); wcount(); break; }
    case 'wcheck': checkWriting(el.dataset.id); break;
    case 'unlock': S.all = !S.all; save(); drawStats(); break;
    case 'backup': { const txt = JSON.stringify(S); $('#bk').innerHTML = `<p></p><textarea readonly style="min-height:90px">${esc(txt)}</textarea>`; try { navigator.clipboard.writeText(txt).then(() => tip('ასლი დაკოპირდა')).catch(() => {}); } catch (x) {} break; }
    case 'restore': $('#bk').innerHTML = `<p></p><textarea id="rs" placeholder="ჩასვი ასლი" style="min-height:90px"></textarea><button class="wide" data-a="restore2">აღდგენა</button>`; break;
    case 'restore2': try { const o = JSON.parse($('#rs').value); if (typeof o !== 'object' || !o) throw 0; localStorage.setItem(KEY, JSON.stringify(o)); location.reload(); } catch (x) { tip('ასლი ვერ წავიკითხე'); } break;
    case 'reset': if (el.dataset.sure) { localStorage.removeItem(KEY); location.hash = ''; location.reload(); } else { el.dataset.sure = 1; el.textContent = 'დარწმუნებული ხარ? დააჭირე ისევ'; } break;
    case 'install': if (INSTALL) { INSTALL.prompt(); INSTALL = null; } break;
    /* session */
    case 'quit': closeSes(); break;
    case 'end': closeSes(); break;
    case 'opt': if (Q && !Q.checked) { Q.sel = k; drawQ(); } break;
    case 'check': if (Q && !Q.checked) check(); break;
    case 'next': if (Q) next(); break;
    case 'uml': { const t = $('#ti'); const p = t.selectionStart ?? t.value.length; t.setRangeText(el.dataset.c, p, t.selectionEnd ?? p, 'end'); Q.typed = t.value; t.focus(); break; }
    case 'tok': if (Q && !Q.bank[k].used) { Q.bank[k].used = true; Q.build.push(k); drawQ(); } break;
    case 'untok': if (Q) { const x = Q.build.splice(k, 1)[0]; Q.bank[x].used = false; drawQ(); } break;
    case 'ml': if (Q) { Q.m.sel = k; Q.m.flash = null; say(Q.items[Q.i].pairs[k].de); drawQ(); } break;
    case 'mr': if (Q && Q.m.sel != null) { const it = Q.items[Q.i]; if (k === Q.m.sel) { Q.m.done.add(k); Q.m.sel = null; Q.m.flash = null; bump(it.pairs[k].de, true); if (Q.m.done.size === it.pairs.length) { Q.checked = true; Q.res = {ok: true, de: '', note: Q.m.err ? 'შეცდომები: ' + Q.m.err : 'უშეცდომოდ!'}; Q.ok++; Q.xp += 2; } } else { Q.m.err++; Q.m.flash = 'r' + k; } drawQ(); } break;
    case 'flip': FC.flip = !FC.flip; drawFC(); break;
    case 'fcy': case 'fcn': bump(FC.list[FC.i].de, a === 'fcy'); if (a === 'fcy') FC.y++; FC.i++; FC.flip = false; drawFC(); break;
    case 'rec': recognize(); break;
    case 'spnext': SP.i++; SP.heard = ''; SP.score = null; drawSP(); break;
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'ti' && Q) Q.typed = e.target.value;
  if (e.target.id === 'wt') { wcount(); S.drafts = S.drafts || {}; S.drafts[e.target.dataset.id] = e.target.value; save(); }
  if (e.target.id === 'q') {
    const v = norm(e.target.value), out = $('#qr');
    if (v.length < 2) { out.innerHTML = ''; return; }
    const r = ALL.filter(w => norm(w.de).includes(v) || w.ka.includes(e.target.value.trim())).slice(0, 40);
    out.innerHTML = r.length ? `<div class="card">${r.map(wordRow).join('')}</div>` : '<p class="mut">ვერ ვიპოვე.</p>';
  }
});
document.addEventListener('change', e => { if (e.target.id === 'mins' || e.target.id === 'mins2') { S.mins = +e.target.value; save(); route(); } });
document.addEventListener('keydown', e => {
  if (MODE !== 'q' || !Q) return;
  const it = Q.items[Q.i];
  if (e.key === 'Enter') { e.preventDefault(); if (Q.checked) next(); else if (it.t !== 'match' && (['type', 'ptype'].includes(it.t) || Q.sel != null || (it.t === 'build' && Q.build.length))) check(); return; }
  if (!Q.checked && it.opts && /^[1-4]$/.test(e.key) && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) { const k = +e.key - 1; if (k < it.opts.length) { Q.sel = k; drawQ(); } }
});
let INSTALL = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL = e; });
addEventListener('hashchange', () => { if (!$('#ses').hidden) closeSes(); else route(); });
route();
}
