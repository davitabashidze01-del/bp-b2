"use strict";
/* UpLevel: Business English B2. Plain JS, no build step, works offline. */
const D = window.DATA;
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuf(a).slice(0, n);
const today = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
const DAY = 864e5;

/* ---------- storage ---------- */
const KEY = "uplevel1";
const S = Object.assign({
  place: null, goal: 50, xp: 0, days: {}, streak: { n: 0, last: "" },
  les: {}, known: {}, wm: {}, hist: [], srs: {}, exams: [], reads: {}, unlockAll: false,
  pts: { now: 20, pre: 34, pass: 51, fmax: 40 }
}, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- speech ---------- */
const TTS = window.speechSynthesis; let VOICE = null;
const pickVoice = () => { try { const v = TTS.getVoices(); VOICE = v.find(x => /^en[-_]GB/i.test(x.lang)) || v.find(x => /^en[-_]US/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; } catch (e) {} };
if (TTS) { pickVoice(); try { TTS.onvoiceschanged = pickVoice; } catch (e) {} }
function say(t, rate = 0.92) {
  if (!TTS) return; try { TTS.cancel(); const u = new SpeechSynthesisUtterance(String(t).replace(/…/g, "")); u.lang = VOICE ? VOICE.lang : "en-GB"; if (VOICE) u.voice = VOICE; u.rate = rate; TTS.speak(u); } catch (e) {}
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const spk = t => TTS ? `<button class="spk" data-say="${esc(t)}" aria-label="მოუსმინე">🔊</button>` : "";
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) { e.stopPropagation(); say(b.dataset.say); } }, true);

/* ---------- text matching ---------- */
const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
const sim = (a, b) => { a = norm(a); b = norm(b); if (!a && !b) return 1; return 1 - lev(a, b) / Math.max(a.length, b.length); };

/* ---------- data model ---------- */
const UNITS = D.T;
const TOP = D.TOP.map(([id, title, ka]) => ({ id, title, ka }));
const W = [];
D.V.forEach(([u, t, ka, d, ex]) => W.push({ g: "u" + u, u, t, ka, d, ex }));
D.X.forEach(([g, t, ka, ex]) => W.push({ g, t, ka, d: "", ex }));
const groupName = g => g[0] === "u" && UNITS[g.slice(1)] ? `Unit ${g.slice(1)} · ${UNITS[g.slice(1)]}` : (TOP.find(x => x.id === g) || {}).title || g;
const wordsOf = g => W.filter(w => w.g === g);
const LV = ["A1", "A2", "B1", "B2", "C1"];

/* ---------- item builders ---------- */
function mc(q, opts, c, why, extra = {}) {
  const o = opts.map((x, i) => ({ x, ok: i === c })); const s = shuf(o);
  return Object.assign({ t: "mc", q, o: s.map(x => x.x), c: s.findIndex(x => x.ok), why }, extra);
}
const gq = g => mc(g[1], g[2], g[3], g[4], { lab: "აირჩიე სწორი ვარიანტი", ka: g[5], key: "g:" + g[1], sk: "g" });
const vq = g => mc(g[1], g[2], g[3], g[4], { lab: "აირჩიე სწორი სიტყვა", ka: g[5], key: "v:" + g[1], sk: "v" });
const wq = (g, lab, sk = "g") => ({ t: "write", q: g[1], a: g[2], why: g[3], ka: g[4], lab, key: "w:" + g[1], sk });
function blankEx(w) {
  if (!w.ex || /…/.test(w.t)) return null;
  const base = w.t.replace(/^to /, "").replace(/ \(.*\)$/, "").split(" / ")[0];
  if (base.length < 3) return null;
  const re = new RegExp("\\b" + base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w{0,3}\\b", "i");
  const m = w.ex.match(re); if (!m) return null;
  const rest = w.ex.replace(m[0], "").trim(); if (rest.split(" ").length < 3) return null;
  return { s: w.ex.replace(m[0], "_____"), a: m[0] };
}
function wordQ(w, pool, type) {
  pool = pool.length >= 4 ? pool : W;
  const others = n => pickN(pool.filter(x => x.t !== w.t && x.ka !== w.ka), n);
  const types = ["enka", "kaen"]; if (w.d && w.d.length > 12) types.push("def"); if (blankEx(w)) types.push("gap"); if (TTS) types.push("listen");
  type = type || types[Math.random() * types.length | 0];
  const sk = "v", key = "x:" + w.t, why = `<b>${esc(w.t)}</b> = ${esc(w.ka)}${w.ex ? `<br><i>${esc(w.ex)}</i>` : ""}`;
  const o = others(3);
  if (type === "enka") return mc(w.t, [w.ka, ...o.map(x => x.ka)], 0, why, { lab: "რას ნიშნავს?", say: w.t, key, sk, word: w.t, html: 1 });
  if (type === "kaen") return mc(w.ka, [w.t, ...o.map(x => x.t)], 0, why, { lab: "როგორ იქნება ინგლისურად?", key, sk, word: w.t, html: 1 });
  if (type === "def") return mc(w.d, [w.t, ...o.map(x => x.t)], 0, why, { lab: "რომელი სიტყვაა?", key, sk, word: w.t, html: 1 });
  if (type === "listen") return mc("🎧 მოუსმინე და აირჩიე მნიშვნელობა", [w.ka, ...o.map(x => x.ka)], 0, why, { lab: "მოსმენა", say: w.t, auto: 1, hideq: 1, key, sk, word: w.t, html: 1 });
  const b = blankEx(w);
  return mc(b.s, [b.a, ...o.map(x => { const bx = blankEx(x); return bx ? bx.a : x.t.replace(/^to /, ""); })].filter((x, i, a) => a.indexOf(x) === i).concat(["—"]).slice(0, 4).filter(x => x !== "—"), 0, why, { lab: "შეავსე გამოტოვებული", key, sk, word: w.t, html: 1 });
}
const intro = w => ({ t: "intro", w });
const rule = r => ({ t: "rule", title: r.t, h: r.h });
const trItem = t => ({ t: "tr", ka: t[1], en: t[2], key: "t:" + t[2], sk: "t" });
const speakItem = (en, ka) => ({ t: "speak", en, ka });
/* sentence builder: business sentences from the course */
const SENT = (() => {
  const out = [], seen = new Set();
  const add = (g, en, ka) => { en = String(en).trim(); const n = en.split(/\s+/).length; if (n < 5 || n > 14 || /___|→|…|\(/.test(en) || seen.has(en)) return; seen.add(en); out.push({ g, en, ka }); };
  D.TR.forEach(t => add("u" + t[0], t[2], t[1]));
  W.forEach(w => w.ex && add(w.g, w.ex, w.ka + " (" + w.t + ")"));
  return out;
})();
const sentOf = g => SENT.filter(x => x.g === g);
const orderItem = s => ({ t: "order", en: s.en, ka: s.ka, key: "o:" + s.en, sk: "s", tiles: shuf(s.en.split(/\s+/)) });

/* ---------- lesson catalogue ---------- */
const unitArr = (arr, u) => arr.filter(x => x[0] == u);
function newWords(pool, n) { const fresh = pool.filter(w => !S.wm[w.t]); return (fresh.length ? fresh : shuf(pool)).slice(0, n); }
function learnWords(pool, n = 6) {
  const ws = newWords(pool, n); const it = [];
  ws.forEach((w, i) => { it.push(intro(w)); if (i % 2 === 1) { it.push(wordQ(ws[i - 1], pool)); it.push(wordQ(w, pool)); } });
  shuf(ws).forEach(w => it.push(wordQ(w, pool)));
  return it;
}
function practiceWords(pool, n = 10) {
  const kn = pool.filter(w => S.wm[w.t] && wState(w.t) < 2), ok2 = pool.filter(w => wState(w.t) === 2); const src = kn.length >= 4 ? kn.concat(pickN(ok2, 3)) : pool;
  return pickN(src, n).map(w => wordQ(w, pool));
}
function unitSpeak(u) {
  const ex = W.filter(w => w.g === "u" + u && w.ex && w.ex.split(" ").length >= 5);
  return pickN(ex, 3).map(w => speakItem(w.ex, w.ka + " (" + w.t + ")"));
}
const LESSONS = {};
function L(id, o) { LESSONS[id] = Object.assign({ id }, o); return id; }
const PATH = [];
// foundation
D.FD.forEach((f, i) => {
  PATH.push({ sec: "F" + (i + 1), title: "საფუძველი " + (i + 1) + ": " + f.title, sub: "A2–B1 · თუ დონე B1-ზე დაბალია, აქედან დაიწყე", opt: 1, nodes: [
    L(f.id + "r", { ic: "📘", name: "წესები", build: () => [...f.rules.map(rule), ...pickN(f.q, 6).map(q => mc(q[0], q[1], q[2], q[3], { lab: "აირჩიე სწორი", key: "f:" + q[0], sk: "g" }))] }),
    L(f.id + "p", { ic: "✏️", name: "ვარჯიში", build: () => pickN(f.q, 10).map(q => mc(q[0], q[1], q[2], q[3], { lab: "აირჩიე სწორი", key: "f:" + q[0], sk: "g" })) }),
    L(f.id + "t", { ic: "🏁", name: "ტესტი", test: 1, build: () => shuf(f.q).map(q => mc(q[0], q[1], q[2], q[3], { lab: "აირჩიე სწორი", key: "f:" + q[0], sk: "g" })) })
  ] });
});
for (let u = 1; u <= 8; u++) {
  const g = "u" + u, pool = () => wordsOf(g), rd = D.RD.find(r => r.u === u);
  const nodes = [
    L(g + "w", { ic: "🔤", name: "სიტყვები", rep: 1, build: () => learnWords(pool()) }),
    L(g + "g", { ic: "📘", name: "გრამატიკა", build: () => [...(D.R[u] || []).map(rule), ...pickN(unitArr(D.GQ, u), 8).map(gq)] }),
    L(g + "v", { ic: "🧩", name: "ლექსიკა კონტექსტში", build: () => [...pickN(unitArr(D.VQ, u), 6).map(vq), ...practiceWords(pool(), 4)] }),
    L(g + "wr", { ic: "✍️", name: "წერა", build: () => [...pickN(unitArr(D.GW, u), 4).map(x => wq(x, "ჩაწერე სწორი ფორმა")), ...pickN(unitArr(D.VW, u), 3).map(x => wq(x, "ჩაწერე სიტყვა", "v"))] }),
    L(g + "o", { ic: "🧱", name: "ააწყე წინადადება", build: () => pickN(sentOf(g), 8).map(orderItem) }),
    L(g + "s", { ic: "🗣️", name: "თარგმანი და ლაპარაკი", build: () => [...pickN(unitArr(D.TR, u), 3).map(trItem), ...unitSpeak(u)] })
  ];
  if (rd) nodes.push(L(g + "r", { ic: "📖", name: "ტექსტის გააზრება", build: () => readItems(rd) }));
  nodes.push(L(g + "t", { ic: "🏆", name: "იუნიტის ტესტი", test: 1, build: () => shuf([...pickN(unitArr(D.GQ, u), 6).map(gq), ...pickN(unitArr(D.VQ, u), 5).map(vq), ...pickN(pool(), 4).map(w => wordQ(w, pool()))]) }));
  PATH.push({ sec: g, title: `Unit ${u}: ${UNITS[u]}`, sub: `${pool().length} სიტყვა · ${unitArr(D.GQ, u).length + unitArr(D.VQ, u).length} სავარჯიშო`, nodes });
}
PATH.push({ sec: "EX", title: "ფინალური გამოცდა", sub: "გრამატიკა 14 + ლექსიკა 16 = 15 ქულა", nodes: [L("mock", { ic: "🎯", name: "გამოცდის სიმულაცია", exam: 1, build: mockExam })] });
function mockExam() { return shuf([...pickN(D.GQ, 14).map(gq), ...pickN(D.VQ, 10).map(vq), ...pickN(D.VW, 6).map(x => wq(x, "ჩაწერე სიტყვა", "v"))]); }
function readItems(r) { return [{ t: "text", r }, ...r.q.map(q => mc(q[0], q[1], q[2], q[3], { lab: "ტექსტის მიხედვით", key: "r:" + q[0], ref: r.id, sk: "r" }))]; }

const done = id => (S.les[id] || 0) >= (LESSONS[id] && LESSONS[id].test ? 70 : 60);
const passed = id => (S.les[id] || 0) >= 70;
function secUnlocked(i) {
  const s = PATH[i];
  if (S.unlockAll || s.opt || s.sec === "u1") return true;
  const prev = PATH[i - 1]; if (!prev || prev.opt) return true;
  return passed(prev.nodes[prev.nodes.length - 1]);
}
function nodeState(i, j) {
  const id = PATH[i].nodes[j];
  if (done(id)) return "done";
  if (!secUnlocked(i)) return LESSONS[id].test ? "open" : "lock"; // tests let you skip ahead
  if (S.unlockAll || j === 0 || done(PATH[i].nodes[j - 1])) return "open";
  return LESSONS[id].test ? "open" : "lock";
}

/* ---------- SRS (mistakes review) ---------- */
const IV = [0, 1, 3, 7, 16, 35];
function srsWrong(it) { if (!it.key) return; S.srs[it.key] = { b: 0, due: Date.now(), it: strip(it) }; }
function srsRight(it) { const r = it.key && S.srs[it.key]; if (!r) return; r.b++; if (r.b >= IV.length) delete S.srs[it.key]; else r.due = Date.now() + IV[r.b] * DAY; }
const strip = it => { const c = Object.assign({}, it); delete c.ans; delete c.done; return c; };
const dueList = () => Object.values(S.srs).filter(r => r.due <= Date.now());

/* ---------- real progress ----------
   A word counts as "learned" only after correct answers on 2 different days (wm.n >= 2).
   A wrong answer lowers it again. Skill accuracy = share of first-try answers correct (last 40 per skill). */
function master(t, ok) {
  const m = S.wm[t] = S.wm[t] || { n: 0, d: "", w: 0 }, d = today();
  if (ok) { if (m.d !== d) { m.n++; m.d = d; } } else { m.w++; m.n = Math.max(0, m.n - 1); m.d = d; }
}
const wState = t => { const m = S.wm[t]; return !m ? 0 : m.n >= 2 ? 2 : 1; }; // 0 new, 1 learning, 2 learned
const SK = { g: "გრამატიკა", v: "ლექსიკა", r: "კითხვა", s: "წინადადების აწყობა", t: "თარგმანი" };
function acc(sk, n = 40) { const h = S.hist.filter(x => x[0] === sk).slice(-n); return { n: h.length, p: h.length ? Math.round(100 * h.reduce((a, x) => a + x[1], 0) / h.length) : null }; }
function predict() {
  const g = acc("g"), v = acc("v"); if (g.n < 10 || v.n < 10) return null;
  let est = g.p / 100 * 7 + v.p / 100 * 8; const ex = S.exams.slice(-3);
  if (ex.length) est = (est + ex.reduce((a, e) => a + e.s / e.m * 15, 0) / ex.length) / 2;
  return Math.round(est * 2) / 2;
}
/* ---------- progress ---------- */
function addXP(n) {
  S.xp += n; const d = today(); S.days[d] = (S.days[d] || 0) + n;
  if (S.streak.last !== d) { const y = new Date(Date.now() - DAY); const yd = y.getFullYear() + "-" + (y.getMonth() + 1) + "-" + y.getDate(); S.streak.n = S.streak.last === yd ? S.streak.n + 1 : 1; S.streak.last = d; }
  const keys = Object.keys(S.days); if (keys.length > 60) delete S.days[keys[0]];
}
const streakNow = () => { const d = today(), y = new Date(Date.now() - DAY); const yd = y.getFullYear() + "-" + (y.getMonth() + 1) + "-" + y.getDate(); return (S.streak.last === d || S.streak.last === yd) ? S.streak.n : 0; };
const knownCount = () => W.filter(w => wState(w.t) === 2).length;
const learningCount = () => W.filter(w => wState(w.t) === 1).length;

/* ---------- lesson player ---------- */
let LES = null;
function play(items, opt = {}) {
  items = items.filter(Boolean);
  LES = { items, i: 0, ok: 0, tot: items.filter(x => x.t === "mc" || x.t === "write" || x.t === "tr" || x.t === "order").length, xp: 0, wrong: [], retry: !opt.exam && !opt.place, opt, log: [] };
  document.body.style.overflow = "hidden";
  let el = $(".les"); if (!el) { el = document.createElement("div"); el.className = "les"; document.body.appendChild(el); }
  el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  step();
}
function closeLes() { const el = $(".les"); if (el) el.remove(); document.body.style.overflow = ""; LES = null; try { TTS && TTS.cancel(); } catch (e) {} }
function frame(body, foot, cls = "") {
  const el = $(".les"), p = Math.round(100 * LES.i / LES.items.length);
  el.innerHTML = `<div class="hd"><button class="x" data-a="quit" aria-label="დახურვა">✕</button><div class="bar"><i style="width:${p}%"></i></div><span class="mut sm">${LES.opt.exam || LES.opt.place ? (LES.i + 1) + "/" + LES.items.length : ""}</span></div>
  <div class="bd">${body}</div><div class="ft ${cls}"><div class="in">${foot}</div></div>`;
  $("[data-a=quit]", el).onclick = () => { if (LES.i === 0 || confirm("გაკვეთილი შეწყდეს? პროგრესი ამ გაკვეთილში დაიკარგება.")) { closeLes(); route(); } };
  $(".bd", el).scrollTop = 0;
  return el;
}
function step() {
  if (!LES) return;
  if (LES.i >= LES.items.length) return finish();
  const it = LES.items[LES.i];
  ({ order: showOrder, mc: showMC, write: showWrite, intro: showIntro, rule: showRule, tr: showTr, speak: showSpeak, text: showText }[it.t])(it);
}
function next() { LES.i++; step(); }
function grade(it, ok, detail) {
  const first = !it.done; it.done = 1;
  if (first && !LES.opt.place) { if (it.sk) { S.hist.push([it.sk, ok ? 1 : 0, Date.now()]); if (S.hist.length > 800) S.hist.splice(0, S.hist.length - 800); } if (it.word) master(it.word, ok); }
  if (first) { if (ok) { LES.ok++; LES.xp += 10; srsRight(it); } else { srsWrong(it); LES.wrong.push(it); if (LES.retry) LES.items.push(Object.assign(strip(it), { done: 1 })); } }
  LES.log.push({ it, ok, detail, first });
  save();
}
function footFb(it, ok, extra = "") {
  const why = [it.why, it.ka && it.t !== "tr" ? `<span class="mut">🇬🇪 ${esc(it.ka)}</span>` : ""].filter(Boolean).join("<br>");
  return `<div class="fb">${ok ? "✓ სწორია!" : "✗ არასწორია"}</div>${extra}${why ? `<div class="why">${why}</div>` : ""}<button class="pri wide" data-a="next">გაგრძელება</button>`;
}
function showMC(it) {
  const qhtml = it.hideq ? `<div class="q">${esc(it.q)}</div><div style="text-align:center;margin:-6px 0 18px"><button class="spk" style="font-size:40px;padding:14px 26px" data-say="${esc(it.say)}">🔊</button></div>` :
    `<div class="q">${esc(it.q)} ${it.say ? spk(it.say) : ""}${it.ka && !it.html && LES.opt.hint ? `<span class="ka">${esc(it.ka)}</span>` : ""}</div>`;
  const body = `<div class="lab">${esc(it.lab || "აირჩიე")}</div>${qhtml}<div class="opts">${it.o.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
  const el = frame(body, `<button class="pri wide" data-a="chk" disabled>შემოწმება</button>`);
  if (it.auto) setTimeout(() => say(it.say), 250);
  let sel = -1; const bs = el.querySelectorAll("[data-k]"), chk = $("[data-a=chk]", el);
  bs.forEach(b => b.onclick = () => { if (it.ans != null) return; sel = +b.dataset.k; bs.forEach(x => x.classList.toggle("sel", x === b)); chk.disabled = false; if (LES.opt.exam || LES.opt.place) chk.click(); });
  chk.onclick = () => {
    if (sel < 0) return; it.ans = sel; const ok = sel === it.c; grade(it, ok, it.o[sel]);
    if (LES.opt.exam || LES.opt.place) return next();
    bs.forEach((b, k) => { b.disabled = true; if (k === it.c) b.classList.add("ok"); else if (k === sel) b.classList.add("bad"); });
    if (it.word && TTS) say(it.word);
    const ft = $(".ft", el); ft.className = "ft " + (ok ? "ok" : "bad"); $(".in", ft).innerHTML = footFb(it, ok); $("[data-a=next]", ft).onclick = next; $("[data-a=next]", ft).focus();
  };
}
function showWrite(it) {
  const body = `<div class="lab">${esc(it.lab || "ჩაწერე")}</div><div class="q">${esc(it.q)}${it.ka && LES.opt.hint ? `<span class="ka">${esc(it.ka)}</span>` : ""}</div>
  <input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="შენი პასუხი" enterkeyhint="done">`;
  const el = frame(body, `<button class="pri wide" data-a="chk">შემოწმება</button>`);
  const inp = $("#ans", el), chk = $("[data-a=chk]", el); setTimeout(() => inp.focus(), 50);
  inp.onkeydown = e => { if (e.key === "Enter") chk.click(); };
  chk.onclick = () => {
    const v = inp.value.trim(); if (!v) return; it.ans = v;
    const best = Math.max(...it.a.map(a => sim(a, v))); const ok = best >= 0.97 || it.a.some(a => norm(a) === norm(v));
    grade(it, ok, v); if (LES.opt.exam) return next();
    inp.disabled = true; const ft = $(".ft", el); ft.className = "ft " + (ok ? "ok" : "bad");
    $(".in", ft).innerHTML = footFb(it, ok, ok ? "" : `<div class="why">სწორი: <b>${esc(it.a[0])}</b>${best > .8 ? " (ახლოს იყავი, შეამოწმე მართლწერა)" : ""}</div>`);
    $("[data-a=next]", ft).onclick = next; $("[data-a=next]", ft).focus();
  };
}
function showOrder(it) {
  const pick = [], el = frame(`<div class="lab">ააწყე წინადადება</div><div class="q" style="font-weight:500">${esc(it.ka)}</div>
   <div class="slot" id="slot"></div><div class="tiles" id="bank"></div>`, `<button class="pri wide" data-a="chk" disabled>შემოწმება</button>`);
  const slot = $("#slot", el), bank = $("#bank", el), chk = $("[data-a=chk]", el); let locked = false;
  const draw = () => {
    slot.innerHTML = pick.map((k, n) => `<button class="tile" data-p="${n}">${esc(it.tiles[k])}</button>`).join("") || `<span class="mut sm">შეეხე სიტყვებს სწორი თანმიმდევრობით</span>`;
    bank.innerHTML = it.tiles.map((w, k) => `<button class="tile ${pick.includes(k) ? "used" : ""}" data-k="${k}" ${pick.includes(k) ? "disabled" : ""}>${esc(w)}</button>`).join("");
    chk.disabled = pick.length !== it.tiles.length;
    slot.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { if (locked) return; pick.splice(+b.dataset.p, 1); draw(); });
    bank.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { if (locked) return; pick.push(+b.dataset.k); draw(); });
  };
  draw();
  chk.onclick = () => {
    if (locked) return;
    const v = pick.map(k => it.tiles[k]).join(" "), ok = norm(v) === norm(it.en); locked = true; grade(it, ok, v);
    if (TTS) say(it.en, .9);
    const ft = $(".ft", el); ft.className = "ft " + (ok ? "ok" : "bad");
    $(".in", ft).innerHTML = footFb(Object.assign({}, it, { ka: "" }), ok, ok ? "" : `<div class="why">სწორი: <b>${esc(it.en)}</b></div>`);
    $("[data-a=next]", ft).onclick = next; $("[data-a=next]", ft).focus();
  };
}
function showIntro(it) {
  const w = it.w;
  const el = frame(`<div class="lab">ახალი სიტყვა · ${esc(groupName(w.g))}</div><div class="card word"><div class="big">${esc(w.t)} ${spk(w.t)}</div><div class="ka">${esc(w.ka)}</div>${w.d ? `<div class="mut" style="margin-top:8px">${esc(w.d)}</div>` : ""}${w.ex ? `<div class="ex">${esc(w.ex)} ${spk(w.ex)}</div>` : ""}</div><p class="mut sm">ხმამაღლა გაიმეორე სამჯერ. მერე შეგამოწმებ.</p>`,
    `<button class="pri wide" data-a="next">ვისწავლე →</button>`);
  setTimeout(() => say(w.t), 200);
  $("[data-a=next]", el).onclick = next;
}
function showRule(it) {
  const el = frame(`<div class="lab">წესი</div><h2 style="margin-top:0">${esc(it.title)}</h2><div class="card rule">${it.h}</div>`, `<button class="pri wide" data-a="next">გასაგებია →</button>`);
  $("[data-a=next]", el).onclick = next;
}
function showText(it) {
  const r = it.r;
  const el = frame(`<div class="lab">წაიკითხე ტექსტი</div><h2 style="margin-top:0">${esc(r.title)} ${spk(r.text)}</h2><div class="card text">${esc(r.text)}</div>
  <div class="lab">სიტყვები</div><div class="gl">${r.gloss.map(g => `<span><b>${esc(g[0])}</b> = ${esc(g[1])}</span>`).join("")}</div><p class="mut sm">კითხვებზე პასუხის დროს ტექსტი ზემოთ ⬆ ღილაკით ისევ გამოჩნდება.</p>`,
    `<button class="pri wide" data-a="next">კითხვებზე გადასვლა →</button>`);
  LES.text = r;
  $("[data-a=next]", el).onclick = next;
}
function showTr(it) {
  const el = frame(`<div class="lab">თარგმნე ინგლისურად</div><div class="q">${esc(it.ka)}</div><textarea id="ans" placeholder="დაწერე ინგლისურად…" autocapitalize="sentences" spellcheck="false"></textarea>`,
    `<button class="pri wide" data-a="chk">შემოწმება</button>`);
  const inp = $("#ans", el);
  $("[data-a=chk]", el).onclick = () => {
    const v = inp.value.trim(); if (!v) return; const s = sim(it.en, v), ok = s >= 0.85; grade(it, ok, v); inp.disabled = true;
    const ft = $(".ft", el); ft.className = "ft " + (ok ? "ok" : "bad");
    $(".in", ft).innerHTML = `<div class="fb">${ok ? "✓ ძალიან კარგი!" : "შეადარე ნიმუშს"}</div><div class="why">ნიმუში: <b>${esc(it.en)}</b> ${spk(it.en)}<br><span class="mut">დამთხვევა: ${Math.round(s * 100)}%</span></div>
    <div class="row">${ok ? "" : `<button data-a="mine">ჩემიც სწორია</button>`}<button class="pri" data-a="next">გაგრძელება</button></div>`;
    $("[data-a=next]", ft).onclick = next;
    const m = $("[data-a=mine]", ft); if (m) m.onclick = () => { LES.ok++; LES.xp += 10; LES.wrong = LES.wrong.filter(x => x !== it); if (LES.retry) LES.items.pop(); delete S.srs[it.key]; save(); next(); };
  };
}
function showSpeak(it) {
  const el = frame(`<div class="lab">ლაპარაკი: მოუსმინე და გაიმეორე</div><div class="card word"><div class="q" style="margin:0">${esc(it.en)}</div><div class="ka">${esc(it.ka)}</div>
   <div class="row" style="margin-top:14px"><button data-say="${esc(it.en)}">🔊 მოუსმინე</button>${SR ? `<button data-a="mic">🎤 თქვი</button>` : ""}</div><p id="heard" class="mut" style="margin-top:10px"></p></div>
   <p class="mut sm">${SR ? "დააჭირე 🎤 და თქვი წინადადება. აპი შეადარებს შენს წარმოთქმას." : "თქვი ხმამაღლა 2–3-ჯერ, სანამ ბუნებრივად არ გამოგივა."}</p>`,
    `<button class="pri wide" data-a="next">გავიმეორე ✓</button>`);
  setTimeout(() => say(it.en, .85), 250);
  $("[data-a=next]", el).onclick = () => { LES.xp += 5; next(); };
  const mic = $("[data-a=mic]", el);
  if (mic) mic.onclick = () => {
    try {
      const r = new SR(); r.lang = "en-US"; r.interimResults = false; r.maxAlternatives = 3;
      mic.textContent = "🎙️ გისმენ…"; mic.disabled = true;
      r.onresult = e => { const alts = [...e.results[0]].map(a => a.transcript); const s = Math.max(...alts.map(a => sim(a, it.en))); $("#heard", el).innerHTML = `გავიგე: <b>${esc(alts[0])}</b><br>${s >= .8 ? "✓ შესანიშნავია!" : s >= .6 ? "კარგია, კიდევ ერთხელ სცადე უფრო მკაფიოდ." : "სცადე ნელა და მკაფიოდ."} (${Math.round(s * 100)}%)`; };
      r.onerror = () => { $("#heard", el).textContent = "მიკროფონი ვერ ჩაირთო. შეამოწმე ნებართვა."; };
      r.onend = () => { mic.textContent = "🎤 თქვი"; mic.disabled = false; };
      r.start();
    } catch (e) { mic.remove(); }
  };
}
function finish() {
  const o = LES.opt, pct = LES.tot ? Math.round(100 * LES.ok / LES.tot) : 100;
  if (o.place) return o.place(LES);
  const bonus = 5; addXP(LES.xp + bonus);
  if (o.id) S.les[o.id] = Math.max(S.les[o.id] || 0, pct || 1);
  if (o.read) S.reads[o.read] = Math.max(S.reads[o.read] || 0, pct);
  if (o.exam) S.exams.push({ d: Date.now(), s: LES.log.filter(l => l.ok).length / 2, m: LES.items.length / 2 });
  if (o.after) o.after(pct);
  save();
  const pass = pct >= (o.test ? 70 : 60);
  const review = (o.exam ? LES.log : LES.log.filter(l => !l.ok && l.first)).map(l => {
    const it = l.it, right = it.t === "mc" ? it.o[it.c] : it.t === "write" ? it.a[0] : it.en;
    return `<div class="it"><div>${esc(it.q || it.ka)}</div>${l.ok ? `<div class="c">✓ ${esc(right)}</div>` : `<div class="y">შენი: ${esc(l.detail)}</div><div class="c">სწორი: ${esc(right)}</div>`}${!l.ok && it.why ? `<div class="mut">${it.why}</div>` : ""}</div>`;
  }).join("");
  const el = $(".les");
  el.innerHTML = `<div class="bd" style="padding-top:calc(env(safe-area-inset-top) + 24px)"><div style="text-align:center">
   <div style="font-size:56px">${o.exam ? "🎯" : pass ? (pct >= 90 ? "🌟" : "🎉") : "💪"}</div>
   <h1>${o.exam ? "გამოცდის შედეგი" : pass ? "გაკვეთილი დასრულდა!" : "ჯერ არ ჩაგეთვალა"}</h1>
   ${o.exam ? `<div class="score">${LES.log.filter(l => l.ok).length / 2} / ${LES.items.length / 2}</div><p class="mut">ქულა (თითო კითხვა 0.5)</p>` : `<div class="score">${pct}%</div>`}
   <p>+${LES.xp + bonus} XP · 🔥 ${streakNow()} დღე</p>
   ${!o.exam && pct < (o.test ? 70 : 60) ? `<p class="note">ჩასათვლელად საჭიროა ${o.test ? 70 : 60}%. სცადე თავიდან: შეცდომები უკვე დაემატა გამეორებას.</p>` : ""}
   </div>${review ? `<div class="card res"><h3>${o.exam ? "ყველა კითხვა" : "შეცდომები ახსნით"}</h3>${review}</div><p class="mut sm">შეცდომები შეინახა „გამეორებაში“, რომ მერე ისევ გკითხო.</p>` : ""}</div>
   <div class="ft"><div class="in row"><button data-a="again">თავიდან</button><button class="pri" data-a="cont">გაგრძელება</button></div></div>`;
  $("[data-a=cont]", el).onclick = () => { closeLes(); route(); };
  $("[data-a=again]", el).onclick = () => { const b = o.rebuild; closeLes(); b ? b() : route(); };
}
function runLesson(id) {
  const l = LESSONS[id]; if (!l) return;
  const go = () => play(l.build(), { id, test: l.test, exam: l.exam, rebuild: go, read: id.endsWith("r") && id[0] === "u" ? (D.RD.find(r => "u" + r.u + "r" === id) || {}).id : null });
  go();
}
function runReview() {
  const due = shuf(dueList()).slice(0, 12).map(r => Object.assign({}, r.it, { o: r.it.o ? r.it.o.slice() : undefined }));
  const go = () => play(due, { rebuild: runReview }); if (due.length) go();
}

/* ---------- placement ---------- */
function startPlacement() {
  const res = { lv: {}, g: [0, 0], v: [0, 0] }; let cur = 1, best = -1, triedA1 = false;
  const ask = () => play(pickN(D.PL.filter(p => p[0] === LV[cur]), 5).map(p => mc(p[2], p[3], p[4], p[5], { lab: "დონის ტესტი · " + LV[cur], sk: p[1] })), { place: after });
  function after(les) {
    const ok = les.log.filter(l => l.ok).length; res.lv[LV[cur]] = ok;
    les.log.forEach(l => { const k = l.it.sk === "g" ? "g" : "v"; res[k][1]++; if (l.ok) res[k][0]++; });
    if (ok >= 4) { best = cur; if (cur < 4) { cur++; return ask(); } }
    else if (cur === 1 && !triedA1 && best < 0) { triedA1 = true; cur = 0; return ask(); }
    // course readiness check
    const cq = shuf([...pickN(D.GQ, 3).map(gq), ...pickN(D.VQ, 3).map(vq)]).map(x => Object.assign(x, { lab: "კურსის შემოწმება (B2)" }));
    play(cq, { place: l2 => {
      const c = l2.log.filter(l => l.ok).length;
      const partial = !!(res.lv[LV[best + 1]] >= 3);
      S.place = { lvl: best < 0 ? "A1" : LV[best], plus: best >= 0 && partial, below: best < 0, g: res.g, v: res.v, course: Math.round(100 * c / 6), d: Date.now() };
      save(); closeLes(); location.hash = "#result"; route();
    } });
  }
  ask();
}
const lvlIdx = () => S.place ? LV.indexOf(S.place.lvl) : -1;
function viewResult() {
  const p = S.place; if (!p) return viewWelcome();
  const li = lvlIdx(), pc = a => a[1] ? Math.round(100 * a[0] / a[1]) : 0;
  const rec = p.below || li < 2 ? "დაიწყე „საფუძვლით“ (დროები, მოდალები, პირობითი). მერე Unit 1-ზე გადადი. დღეში 20–30 წუთი საკმარისია."
    : li === 2 ? "კარგი საფუძველი გაქვს. დაიწყე Unit 1-დან და ყოველდღე გაიარე 2–3 გაკვეთილი. ყურადღება მიაქციე გრამატიკას."
      : "ძლიერი დონე გაქვს! იუნიტის ტესტებით შეგიძლია წინ გადახტე და მეტი დრო გამოცდის სიმულაციას დაუთმო.";
  app.innerHTML = `<div style="text-align:center;padding-top:10px"><div style="font-size:54px">📊</div><h1>შენი დონე</h1>
  <div class="score">${p.lvl}${p.plus ? "+" : ""}</div><p class="mut">CEFR დონე (A1 → C1)</p></div>
  <div class="card"><h3>უნარები</h3><p class="sm">გრამატიკა: ${pc(p.g)}%</p><div class="bar"><i style="width:${pc(p.g)}%"></i></div>
  <p class="sm" style="margin-top:10px">ლექსიკა: ${pc(p.v)}%</p><div class="bar"><i style="width:${pc(p.v)}%"></i></div>
  <p class="sm" style="margin-top:10px">B2 კურსისთვის მზადყოფნა: ${p.course}%</p><div class="bar"><i style="width:${p.course}%"></i></div></div>
  <div class="note"><b>რეკომენდაცია:</b> ${rec}</div>
  <h2>დღიური მიზანი</h2><div class="opts" id="goal">${[[30, "10 წუთი · მსუბუქი"], [60, "20 წუთი · რეგულარული"], [100, "30+ წუთი · ინტენსიური"]].map(([x, t]) => `<button data-g="${x}" class="${S.goal === x ? "sel" : ""}">${t} (${x} XP)</button>`).join("")}</div>
  <p></p><button class="pri wide" data-a="go">დავიწყოთ სწავლა →</button>`;
  app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { S.goal = +b.dataset.g; save(); viewResult(); });
  $("[data-a=go]").onclick = () => { location.hash = "#path"; };
}
function viewWelcome() {
  app.innerHTML = `<section class="hero" style="padding-top:20px"><div style="font-size:60px">🚀</div><h1>UpLevel</h1><p class="big" style="font-size:22px">ბიზნეს ინგლისური B2, ქართულად</p>
  <p>ჯერ 5 წუთიანი ტესტით განვსაზღვრავ შენს დონეს, შემდეგ ეტაპობრივად მიგიყვან B2 დონემდე და გამოცდამდე.</p>
  <ul><li>🧭 ეტაპობრივი გზა: 8 იუნიტი + საფუძველი</li><li>📚 ${W.length} სიტყვა და ფრაზა ქართული თარგმანით</li><li>📘 გრამატიკა ქართული ახსნით</li><li>📖 ტექსტის გააზრება · 🗣️ ლაპარაკი · ✍️ წერა</li><li>🎯 გამოცდის სიმულაცია და ქულების კალკულატორი</li><li>📴 მუშაობს ინტერნეტის გარეშე</li></ul>
  <button class="pri wide" data-a="pl">დონის ტესტის დაწყება</button><p></p><button class="wide" data-a="skip">გამოტოვება, პირდაპირ სწავლა</button></section>`;
  $("[data-a=pl]").onclick = startPlacement;
  $("[data-a=skip]").onclick = () => { S.place = { lvl: "B1", skipped: 1, g: [0, 0], v: [0, 0], course: 0, d: Date.now() }; save(); location.hash = "#path"; };
}

/* ---------- main views ---------- */
function header() {
  const d = S.days[today()] || 0, g = Math.min(100, Math.round(100 * d / S.goal));
  return `<div class="top"><a class="pill lvl" href="#me" style="text-decoration:none">${S.place ? S.place.lvl + (S.place.plus ? "+" : "") : "?"}</a><span class="pill">🔥 ${streakNow()}</span><span class="pill">⭐ ${S.xp}</span><span class="pill">📚 ${knownCount()}</span></div>
  <div class="sm mut" style="margin:8px 0 4px">დღის მიზანი: ${d} / ${S.goal} XP</div><div class="bar ${g >= 100 ? "ok" : ""}"><i style="width:${g}%"></i></div>`;
}
function viewPath() {
  const due = dueList().length; let nextSet = false;
  const li = lvlIdx(); const showF = li < 2;
  let h = header();
  if (due) h += `<div class="card" style="margin-top:14px"><div class="row"><div><b>🔁 გამეორება</b><div class="sm mut">${due} სიტყვა/კითხვა, რომელშიც შეცდი</div></div><button class="pri" style="flex:none" data-a="rev">გაიმეორე</button></div></div>`;
  PATH.forEach((s, i) => {
    if (s.opt && !showF && !PATH.some(x => x.opt && x.nodes.some(done))) { if (i === 0) h += `<div class="note" style="margin-top:14px">შენი დონისთვის „საფუძველი“ არ არის აუცილებელი. <a href="#" data-a="showf">მაინც ნახე</a></div>`; if (!window._showF) return; }
    const un = secUnlocked(i), pr = s.nodes.filter(done).length;
    h += `<div class="sec ${un ? "" : "off"}"><b>${esc(s.title)}</b><span>${esc(s.sub)} · ${pr}/${s.nodes.length}${un ? "" : " · 🔒 ჩაკეტილია (შეგიძლია ტესტით გადახტე)"}</span></div><div class="path">`;
    s.nodes.forEach((id, j) => {
      const l = LESSONS[id], st = nodeState(i, j); let cls = st;
      if (st === "open" && !nextSet && un) { cls += " next"; nextSet = true; }
      const sc = S.les[id];
      h += `<button class="node ${cls}" data-l="${id}" ${st === "lock" ? 'aria-disabled="true"' : ""}><span class="c">${st === "lock" ? "🔒" : l.ic}</span>${esc(l.name)}${sc ? `<span class="sm mut">${sc}%</span>` : ""}</button>`;
    });
    h += `</div>`;
  });
  app.innerHTML = h;
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { if (b.classList.contains("lock")) { alert("ჯერ წინა გაკვეთილი დაასრულე."); return; } runLesson(b.dataset.l); });
  const r = $("[data-a=rev]"); if (r) r.onclick = runReview;
  const sf = $("[data-a=showf]"); if (sf) sf.onclick = e => { e.preventDefault(); window._showF = 1; viewPath(); };
  const nx = $(".node.next"); if (nx && !window._scrolled) { window._scrolled = 1; setTimeout(() => nx.scrollIntoView({ block: "center" }), 50); }
}
let WG = "u1", WQ = "";
function viewWords() {
  const groups = [...Array(8)].map((_, i) => ({ id: "u" + (i + 1), n: "Unit " + (i + 1) })).concat(TOP.map(t => ({ id: t.id, n: t.ka })));
  const list = WQ ? W.filter(w => (w.t + " " + w.ka).toLowerCase().includes(WQ.toLowerCase())).slice(0, 80) : wordsOf(WG);
  const pool = wordsOf(WG), kn = pool.filter(w => wState(w.t) === 2).length, lrn = pool.filter(w => wState(w.t) === 1).length;
  app.innerHTML = `<h1>სიტყვები და ფრაზები</h1><p class="mut">✅ ნასწავლი ${knownCount()} · 🟡 სწავლობ ${learningCount()} · სულ ${W.length}</p><div class="bar ok"><i style="width:${100 * knownCount() / W.length}%"></i></div>
  <p></p><input id="q" type="search" placeholder="🔍 მოძებნე ინგლისურად ან ქართულად" value="${esc(WQ)}">
  ${WQ ? "" : `<p></p><div class="chips">${groups.map(g => `<button data-g="${g.id}" class="${g.id === WG ? "on" : ""}">${esc(g.n)}</button>`).join("")}</div>
  <div class="card"><b>${esc(groupName(WG))}</b>${TOP.find(t => t.id === WG) ? `<span class="mut"> · ${esc(TOP.find(t => t.id === WG).ka)}</span>` : ""}<p class="sm mut" style="margin:4px 0 8px">✅ ${kn} ნასწავლი · 🟡 ${lrn} სწავლობ · ${pool.length} სულ</p><div class="bar ok"><i style="width:${100 * kn / pool.length}%"></i></div><p></p>
  <div class="row"><button class="pri" data-a="learn">➕ ისწავლე ახალი</button><button data-a="prac">✏️ ივარჯიშე</button></div><p></p><div class="row"><button data-a="cards">🃏 ბარათები</button><button data-a="listen">🎧 მოსმენა</button></div><p></p><button class="wide" data-a="order">🧱 ააწყე წინადადება</button></div>`}
  <ul class="wl">${list.map(w => `<li><div><b>${esc(w.t)}</b> ${["", "🟡", "✅"][wState(w.t)]}<small>${esc(w.ka)}</small>${w.ex ? `<small><i>${esc(w.ex)}</i></small>` : ""}</div>${spk(w.ex || w.t)}</li>`).join("")}</ul>${WQ && !list.length ? `<p class="mut">ვერაფერი მოიძებნა.</p>` : ""}`;
  const q = $("#q"); q.oninput = () => { WQ = q.value; const pos = q.selectionStart; viewWords(); const n = $("#q"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
  app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { WG = b.dataset.g; viewWords(); });
  const act = (a, f) => { const b = $(`[data-a=${a}]`); if (b) b.onclick = f; };
  act("learn", function g() { play(learnWords(wordsOf(WG)), { rebuild: g }); });
  act("prac", function g() { play(practiceWords(wordsOf(WG), 10), { rebuild: g }); });
  act("listen", function g() { play(pickN(wordsOf(WG), 8).map(w => wordQ(w, wordsOf(WG), TTS ? "listen" : "enka")), { rebuild: g }); });
  act("cards", () => cards(shuf(wordsOf(WG))));
  act("order", function g() { const ss = sentOf(WG); play(pickN(ss.length >= 4 ? ss : SENT, 8).map(orderItem), { rebuild: g }); });
}
function cards(list) {
  let i = 0, flip = false;
  const el = document.createElement("div"); el.className = "les"; document.body.appendChild(el); document.body.style.overflow = "hidden";
  const draw = () => {
    const w = list[i];
    el.innerHTML = `<div class="hd"><button class="x" data-a="x" aria-label="დახურვა">✕</button><div class="bar"><i style="width:${100 * (i + 1) / list.length}%"></i></div><span class="sm mut">${i + 1}/${list.length}</span></div>
    <div class="bd"><button class="card word wide" data-a="flip" style="min-height:260px;display:block;border-radius:18px"><div class="big">${esc(w.t)}</div>${flip ? `<div class="ka">${esc(w.ka)}</div>${w.d ? `<div class="mut" style="margin-top:8px">${esc(w.d)}</div>` : ""}${w.ex ? `<div class="ex">${esc(w.ex)}</div>` : ""}` : `<p class="mut" style="margin-top:16px">შეეხე, რომ ნახო თარგმანი</p>`}</button>
    <div style="text-align:center">${spk(w.t)} ${w.ex ? spk(w.ex) : ""}</div></div>
    <div class="ft"><div class="in row"><button data-a="no">❌ არ ვიცი</button><button class="pri" data-a="yes">✓ ვიცი</button></div></div>`;
    $("[data-a=x]", el).onclick = () => { el.remove(); document.body.style.overflow = ""; route(); };
    $("[data-a=flip]", el).onclick = () => { flip = !flip; draw(); if (flip) say(w.t); };
    $("[data-a=yes]", el).onclick = () => nxt();
    $("[data-a=no]", el).onclick = () => { const ws = wordsOf(w.g); srsWrong(wordQ(w, ws, "enka")); save(); nxt(); };
  };
  const nxt = () => { i++; flip = false; if (i >= list.length) { el.remove(); document.body.style.overflow = ""; route(); } else draw(); };
  draw();
}
function viewRead() {
  app.innerHTML = `<h1>ტექსტის გააზრება</h1><p class="mut">წაიკითხე ბიზნეს ტექსტი, მოუსმინე და უპასუხე კითხვებს. თითოეულს აქვს ქართული ლექსიკონი.</p>
  ${D.RD.map(r => `<button class="card wide" style="display:block;text-align:left" data-r="${r.id}"><b>${esc(r.title)}</b><div class="sm mut">${r.u ? "Unit " + r.u + " · " + esc(UNITS[r.u]) : "ბიზნეს კომუნიკაცია"} · ${r.q.length} კითხვა ${S.reads[r.id] != null ? "· ✓ " + S.reads[r.id] + "%" : ""}</div></button>`).join("")}`;
  app.querySelectorAll("[data-r]").forEach(b => b.onclick = function g() { const r = D.RD.find(x => x.id === b.dataset.r); const go = () => play(readItems(r), { read: r.id, rebuild: go }); go(); });
}
function calc() {
  const p = S.pts, have = (+p.pre || 0), need = Math.max(0, (+p.pass || 0) - have);
  return { need, ok: need <= (+p.fmax || 0) };
}
function viewExam() {
  const ex = S.exams.slice(-8), best = ex.reduce((m, e) => Math.max(m, e.s), 0), c = calc();
  const unitScores = [...Array(8)].map((_, i) => ({ u: i + 1, s: S.les["u" + (i + 1) + "t"] }));
  const weak = unitScores.filter(x => x.s == null || x.s < 70);
  app.innerHTML = `<h1>გამოცდისთვის მზადება</h1>
  <div class="card"><h3 style="margin-top:0">🎯 ფინალური გამოცდის სიმულაცია</h3><p class="sm mut">14 გრამატიკა + 10 ლექსიკა (ტესტი) + 6 ლექსიკა (ჩაწერა). თითო 0.5 ქულა, სულ 15. პასუხები ბოლოს ჩანს, როგორც ნამდვილ გამოცდაზე.</p>
  <button class="pri wide" data-a="mock">დაწყება</button>${ex.length ? `<p class="sm" style="margin-top:10px">საუკეთესო: <b>${best} / 15</b> · ბოლო შედეგები: ${ex.map(e => e.s).join(", ")}</p>` : ""}</div>
  <div class="card"><h3 style="margin-top:0">🧮 გზა ჩასაბარებლად</h3><p class="sm mut">შეცვალე შენი ქულებით (აქტივობა, დავალებები, შუალედური, პრეზენტაცია).</p>
  <div class="grid2"><label class="sm">ფინალამდე სულ მექნება<input type="number" inputmode="decimal" data-p="pre" value="${esc(p0("pre"))}"></label>
  <label class="sm">ჩასაბარებლად საჭიროა<input type="number" inputmode="decimal" data-p="pass" value="${esc(p0("pass"))}"></label><label class="sm">ფინალის მაქსიმუმი<input type="number" inputmode="decimal" data-p="fmax" value="${esc(p0("fmax"))}"></label></div>
  <p style="margin-top:12px" id="calc">${calcText(c)}</p></div>
  <div class="card"><h3 style="margin-top:0">📋 იუნიტის ტესტები</h3>${unitScores.map(x => `<div class="row" style="margin:6px 0"><span>Unit ${x.u}: ${esc(UNITS[x.u])}</span><span style="flex:none" class="${x.s >= 70 ? "" : "mut"}">${x.s != null ? x.s + "%" : "—"}</span><button style="flex:none;min-height:40px" data-t="u${x.u}t">ტესტი</button></div>`).join("")}
  ${weak.length ? `<p class="note" style="margin-top:10px">გასამეორებელი: ${weak.map(x => "Unit " + x.u).join(", ")}</p>` : `<p class="note">ყველა იუნიტი ჩათვლილია! 🎉</p>`}</div>
  <div class="card"><ul class="list">
  <li><div><b>✍️ წერითი დავალებები</b><div class="sm mut">იმეილი, ანგარიში, ესე · ${D.WR.length} დავალება ნიმუშით</div></div><a class="btn" href="#write" style="min-height:40px">›</a></li>
  <li><div><b>🗣️ ლაპარაკი და პრეზენტაცია</b><div class="sm mut">სემინარის თემები ტაიმერით</div></div><a class="btn" href="#talk" style="min-height:40px">›</a></li>
  <li><div><b>📖 ტექსტის გააზრება</b><div class="sm mut">${D.RD.length} ბიზნეს ტექსტი</div></div><a class="btn" href="#read" style="min-height:40px">›</a></li></ul></div>
  <div class="card"><h3 style="margin-top:0">🔁 შეცდომების გამეორება</h3><p class="sm mut">${Object.keys(S.srs).length} ელემენტი გამეორების სიაში, ${dueList().length} ახლა.</p><button class="wide" data-a="rev" ${dueList().length ? "" : "disabled"}>გაიმეორე</button></div>`;
  $("[data-a=mock]").onclick = () => runLesson("mock");
  $("[data-a=rev]").onclick = runReview;
  app.querySelectorAll("[data-t]").forEach(b => b.onclick = () => runLesson(b.dataset.t));
  app.querySelectorAll("[data-p]").forEach(i => i.oninput = () => { S.pts[i.dataset.p] = i.value; save(); $("#calc").innerHTML = calcText(calc()); });
}
const p0 = k => S.pts[k];
function calcText(c) { return c.ok ? `ფინალზე გჭირდება მინიმუმ <b>${c.need}</b> ქულა ${S.pts.fmax}-დან. ${c.need === 0 ? "უკვე საკმარისი გაქვს! 🎉" : `ეს არის ${Math.round(100 * c.need / S.pts.fmax)}%. გრამატიკა + ლექსიკა ფინალზე = 15 ქულა, ყველაზე ადვილად მოსაგროვებელი.`}` : `საჭიროა ${c.need} ქულა, ეს ფინალის მაქსიმუმზე მეტია. დაელაპარაკე ლექტორს დამატებით აქტივობაზე.`; }
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; });
function viewMe() {
  const p = S.place || {}, pc = a => a && a[1] ? Math.round(100 * a[0] / a[1]) + "%" : "—";
  const units = [...Array(8)].filter((_, i) => passed("u" + (i + 1) + "t")).length;
  const last7 = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * DAY); return S.days[d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate()] || 0; });
  const mx = Math.max(S.goal, ...last7);
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  app.innerHTML = `<h1>ჩემი პროგრესი</h1>
  <div class="grid2 g3"><div class="stat"><b>${p.lvl || "?"}${p.plus ? "+" : ""}</b>დონე ${p.d > 1e12 ? `<span class="sm mut">(${new Date(p.d).toLocaleDateString("ka-GE")})</span>` : ""}</div><div class="stat"><b>🔥 ${streakNow()}</b>დღე ზედიზედ</div><div class="stat"><b>${S.xp}</b>XP სულ</div><div class="stat"><b>${knownCount()}</b>ნასწავლი სიტყვა / ${W.length}</div><div class="stat"><b>${units}/8</b>იუნიტი ჩათვლილი</div><div class="stat"><b>${Object.values(S.reads).filter(v => v >= 60).length}/${D.RD.length}</b>ტექსტი გაგებული (60%+)</div></div>
  <div class="card" style="margin-top:14px"><h3 style="margin-top:0">რეალური სიზუსტე</h3><p class="sm mut">შენი ბოლო პასუხებიდან (პირველი ცდა, თითო უნარზე ბოლო 40).</p>
  ${Object.keys(SK).map(k => { const a = acc(k); return `<div class="sm" style="margin-top:8px">${SK[k]}: ${a.n >= 10 ? `<b>${a.p}%</b>` : `<span class="mut">ცოტა მონაცემი</span>`} <span class="mut">(${a.n} პასუხი)</span></div>${a.n >= 10 ? `<div class="bar ${a.p >= 70 ? "ok" : ""}"><i style="width:${a.p}%"></i></div>` : ""}`; }).join("")}
  <p class="sm" style="margin-top:14px">🎯 გამოცდის პროგნოზი (გრამატიკა + ლექსიკა): ${predict() != null ? `<b>${predict()} / 15</b>` : `<span class="mut">საჭიროა მინიმუმ 10 პასუხი გრამატიკაში და ლექსიკაში</span>`}</p></div>
  <details class="card"><summary>როგორ ითვლება პროგრესი?</summary><ul class="sm" style="padding-left:20px;margin:0">
  <li><b>✅ ნასწავლი სიტყვა</b>: სწორად უპასუხე 2 სხვადასხვა დღეს. შეცდომა ისევ „🟡 სწავლობ“-ში აბრუნებს.</li>
  <li><b>გაკვეთილი ჩაითვლება</b> მხოლოდ 60%-ით, იუნიტის ტესტი 70%-ით.</li>
  <li><b>სიზუსტე</b> ითვლება მხოლოდ პირველი ცდით. გამეორებული კითხვა არ ითვლება.</li>
  <li><b>პროგნოზი</b> = გრამატიკის სიზუსტე × 7 + ლექსიკის სიზუსტე × 8, საშუალო ბოლო 3 სიმულაციასთან.</li>
  <li><b>დონე</b> მხოლოდ დონის ტესტით იცვლება. გაიარე ყოველ თვე.</li></ul></details>
  <div class="card"><h3 style="margin-top:0">ბოლო 7 დღე</h3><div style="display:flex;gap:6px;align-items:flex-end;height:90px">${last7.map(v => `<div style="flex:1;background:${v >= S.goal ? "var(--ok)" : "var(--pri)"};height:${Math.max(4, 86 * v / mx)}px;border-radius:6px 6px 2px 2px" title="${v} XP"></div>`).join("")}</div><p class="sm mut" style="margin:6px 0 0">დღის მიზანი: ${S.goal} XP</p></div>
  <details class="card"><summary>🧭 ჩემი განვითარების გეგმა</summary>${planHTML()}</details>
  <div class="card"><h3 style="margin-top:0">დონის ტესტი</h3><p class="sm">გრამატიკა ${pc(p.g)} · ლექსიკა ${pc(p.v)} · კურსის მზადყოფნა ${p.course != null ? p.course + "%" : "—"}</p><button class="wide" data-a="pl">ტესტის ხელახლა გავლა</button></div>
  ${standalone ? "" : `<div class="card"><h3 style="margin-top:0">📲 დააინსტალირე ტელეფონზე</h3>${ios ? `<p class="sm">iPhone: Safari-ში დააჭირე <b>Share ⬆</b> → <b>Add to Home Screen</b>. აპი გაიხსნება როგორც ჩვეულებრივი აპლიკაცია და იმუშავებს ინტერნეტის გარეშე.</p>` : deferredInstall ? `<button class="pri wide" data-a="inst">დაინსტალირება</button>` : `<p class="sm">Chrome/Edge: მენიუ ⋮ → <b>Install app</b> ან <b>Add to Home screen</b>.</p>`}</div>`}
  <div class="card"><h3 style="margin-top:0">პარამეტრები</h3><label class="row" style="gap:10px"><input type="checkbox" id="ua" style="width:24px;height:24px;flex:none" ${S.unlockAll ? "checked" : ""}><span>ყველა იუნიტის გახსნა (თავისუფალი რეჟიმი)</span></label>
  <p></p><div class="row"><button data-a="exp">💾 პროგრესის შენახვა</button><button data-a="imp">📂 აღდგენა</button></div><p></p><button class="wide" data-a="reset" style="color:var(--bad)">პროგრესის წაშლა</button></div>
  <p class="sm mut">UpLevel: უფასო აპი ბიზნეს ინგლისურისთვის. პროგრესი ინახება ამ მოწყობილობაზე.</p>`;
  $("[data-a=pl]").onclick = startPlacement;
  const ins = $("[data-a=inst]"); if (ins) ins.onclick = () => { deferredInstall.prompt(); deferredInstall = null; };
  $("#ua").onchange = e => { S.unlockAll = e.target.checked; save(); };
  $("[data-a=reset]").onclick = () => { if (confirm("მთელი პროგრესი წაიშლება. დარწმუნებული ხარ?")) { localStorage.removeItem(KEY); location.hash = ""; location.reload(); } };
  $("[data-a=exp]").onclick = () => { const b = new Blob([JSON.stringify(S)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "uplevel-progress.json"; a.click(); };
  $("[data-a=imp]").onclick = () => { const i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json"; i.onchange = () => { const f = i.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (typeof o !== "object" || !o) throw 0; localStorage.setItem(KEY, JSON.stringify(o)); location.reload(); } catch (e) { alert("ფაილი ვერ წავიკითხე."); } }); }; i.click(); };
}


/* ---------- writing, speaking, presentation ---------- */
const TALK = {
  1: ["Describe the culture of a company you know.", "აღწერე ნაცნობი კომპანიის კულტურა.", ["What is the dress code?", "Are working hours flexible?", "How do managers and staff communicate?"]],
  2: ["Talk about a training course that helped you.", "ისაუბრე ტრენინგზე, რომელიც დაგეხმარა.", ["What did you learn?", "Was it online or face-to-face?", "How did it help your work or studies?"]],
  3: ["Explain how a small business can avoid running out of cash.", "ახსენი, როგორ აარიდოს თავი მცირე ბიზნესმა ფულის ამოწურვას.", ["What is cash flow?", "Why are deposits useful?", "What would you do first?"]],
  4: ["How has digital technology changed business in Georgia?", "როგორ შეცვალა ციფრულმა ტექნოლოგიებმა ბიზნესი საქართველოში?", ["Give one example of a company.", "What are the advantages?", "What are the risks?"]],
  5: ["What is the best way to give feedback to employees?", "როგორ ჯობს თანამშრომლებისთვის უკუკავშირის მიცემა?", ["Annual reviews or regular check-ins?", "How should a manager criticise?", "What motivates you?"]],
  6: ["Should companies put ethics before profit?", "უნდა აყენებდნენ კომპანიები ეთიკას მოგებაზე მაღლა?", ["Give an example of a scandal.", "Why is transparency important?", "What would you do as a CEO?"]],
  7: ["How do you manage your time?", "როგორ მართავ შენს დროს?", ["What distracts you most?", "Do you plan your day?", "How do you deal with deadlines?"]],
  8: ["Describe a change at work or university. How did people react?", "აღწერე ცვლილება სამსახურში ან უნივერსიტეტში. როგორ მიიღეს?", ["Why did it happen?", "Who resisted and why?", "What would you do differently?"]]
};
function viewWrite(n) {
  const T = D.WR; S.wr = S.wr || {};
  if (!n) {
    app.innerHTML = `<a href="#exam" class="mut" style="text-decoration:none">‹ გამოცდა</a><h1>წერითი დავალებები</h1><p class="mut">იმეილი, ანგარიში, წინადადება, ესე. თითოეულს აქვს სასარგებლო ფრაზები, შესამოწმებელი სია და ნიმუში.</p>
    <div class="card"><ul class="list">${T.map(t => { const w = S.wr[t.u] || {}; const c = (w.c || []).filter(Boolean).length; return `<li><div><b>Unit ${t.u} · ${esc(t.type)}</b><div class="sm mut">${esc(t.title)}</div></div><span class="sm mut">${c ? c + "/" + t.check.length : ""}</span><a class="btn" href="#write/${t.u}" style="min-height:40px">გახსნა</a></li>`; }).join("")}</ul></div>`;
    return;
  }
  const t = T.find(x => x.u == n); if (!t) return viewWrite();
  const w = S.wr[t.u] = S.wr[t.u] || { txt: "", c: [] };
  const wc = s => (s.trim().match(/\S+/g) || []).length;
  app.innerHTML = `<a href="#write" class="mut" style="text-decoration:none">‹ დავალებები</a><h1>${esc(t.title)}</h1><p class="mut sm">Unit ${t.u} · ${esc(t.type)} · ${esc(t.words)} სიტყვა</p>
  <div class="note">${esc(t.ka)}</div>
  <div class="lab">სასარგებლო ფრაზები (შეეხე, რომ ჩასვა)</div><div class="ph">${t.use.map(u => `<button data-u="${esc(u)}">${esc(u)}</button>`).join("")}</div>
  <textarea id="txt" style="min-height:260px" placeholder="დაწერე აქ…" spellcheck="true" lang="en">${esc(w.txt)}</textarea>
  <p class="sm mut" id="wc">${wc(w.txt)} სიტყვა</p>
  <div class="card chk"><b>შეამოწმე საკუთარი თავი</b>${t.check.map((c, i) => `<label><input type="checkbox" data-c="${i}" ${w.c[i] ? "checked" : ""}><span>${esc(c)}</span></label>`).join("")}</div>
  <details class="card"><summary>ნიმუშის ნახვა</summary><div class="text">${esc(t.model)}</div><p></p>${spk(t.model)}</details>
  <div class="row"><button data-a="copy">📋 კოპირება</button><button data-a="clear">წაშლა</button></div>`;
  const ta = $("#txt");
  ta.oninput = () => { w.txt = ta.value; $("#wc").textContent = wc(ta.value) + " სიტყვა"; save(); };
  app.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { const p = ta.selectionStart ?? ta.value.length, v = b.dataset.u.replace(/…$/, " "); ta.value = ta.value.slice(0, p) + v + ta.value.slice(p); ta.focus(); ta.setSelectionRange(p + v.length, p + v.length); ta.oninput(); });
  app.querySelectorAll("[data-c]").forEach(c => c.onchange = () => { w.c[+c.dataset.c] = c.checked; if (w.c.filter(Boolean).length === t.check.length && !w.xp) { w.xp = 1; addXP(30); } save(); });
  $("[data-a=copy]").onclick = () => { try { navigator.clipboard.writeText(ta.value); } catch (e) { ta.select(); document.execCommand("copy"); } };
  $("[data-a=clear]").onclick = () => { if (confirm("ტექსტი წაიშალოს?")) { ta.value = ""; ta.oninput(); } };
}
let TIMER = null;
function viewTalk(n) {
  clearInterval(TIMER);
  if (!n) {
    app.innerHTML = `<a href="#exam" class="mut" style="text-decoration:none">‹ გამოცდა</a><h1>ლაპარაკი: 1 წუთი</h1><p class="mut">სემინარის თემები. მოიფიქრე 30 წამი, მერე ილაპარაკე 1 წუთი. ჩაიწერე ხმა ტელეფონზე და მოუსმინე.</p>
    <div class="card"><ul class="list">${Object.entries(TALK).map(([u, t]) => `<li><div><b>Unit ${u}</b><div class="sm mut">${esc(t[0])}</div></div><a class="btn" href="#talk/${u}" style="min-height:40px">დაწყება</a></li>`).join("")}</ul></div>
    <details class="card"><summary>🎤 პრეზენტაციის მომზადება</summary>${PRES}</details>`;
    return;
  }
  const t = TALK[n]; if (!t) return viewTalk();
  const words = wordsOf("u" + n).filter(w => !/…/.test(w.t)).slice(0, 40);
  const hint = pickN(words, 5);
  app.innerHTML = `<a href="#talk" class="mut" style="text-decoration:none">‹ თემები</a><h1>${esc(t[0])}</h1><p class="mut">${esc(t[1])}</p>
  <div class="card"><b>გეგმა</b><ul>${t[2].map(q => `<li>${esc(q)}</li>`).join("")}</ul><b>გამოიყენე ეს სიტყვები:</b><div class="gl">${hint.map(w => `<span><b>${esc(w.t)}</b> = ${esc(w.ka)}</span>`).join("")}</div>
  <b>სტრუქტურა:</b><p class="sm">I'd like to talk about… → First of all,… → For example,… → On the other hand,… → To sum up,…</p></div>
  <div class="card"><div class="timer" id="tm">1:00</div><div class="row"><button class="pri" data-a="go">▶ დაწყება</button><button data-a="rs">↺</button></div><p class="sm mut" id="ph" style="margin:10px 0 0;text-align:center">დააჭირე დაწყებას: ჯერ 30 წამი ფიქრისთვის, მერე 60 წამი ლაპარაკი.</p></div>`;
  let left = 0, phase = 0;
  const draw = () => { $("#tm").textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); };
  $("[data-a=go]").onclick = () => { clearInterval(TIMER); phase = 1; left = 30; $("#ph").textContent = "🧠 მოიფიქრე…"; draw();
    TIMER = setInterval(() => { if (!document.body.contains($("#tm"))) return clearInterval(TIMER); left--; if (left < 0) { if (phase === 1) { phase = 2; left = 60; $("#ph").textContent = "🗣️ ილაპარაკე ახლა!"; } else { clearInterval(TIMER); $("#ph").textContent = "✓ დასრულდა! +15 XP"; addXP(15); save(); return; } } draw(); }, 1000); };
  $("[data-a=rs]").onclick = () => { clearInterval(TIMER); left = 60; draw(); $("#ph").textContent = ""; };
}
const PRES = `<ol class="sm" style="padding-left:20px;margin:0">
<li><b>შესავალი (30 წმ):</b> Good morning, everyone. Today I'd like to talk about… I've divided my talk into three parts.</li>
<li><b>ძირითადი ნაწილი:</b> 3 მთავარი აზრი, თითოეულზე მაგალითი ან ციფრი. First of all,… Moving on to… This brings me to…</li>
<li><b>გრაფიკი:</b> As you can see, sales rose sharply / fell slightly / peaked in…</li>
<li><b>დასკვნა:</b> To sum up,… In conclusion, I recommend… Thank you for your attention. Are there any questions?</li>
<li><b>კითხვები:</b> That's a good question. / I'm not sure, but I'll find out and get back to you.</li></ol>
<p class="sm" style="margin-top:10px">💡 სლაიდზე მაქსიმუმ 5 სტრიქონი. ივარჯიშე ხმამაღლა 3-ჯერ, ტაიმერით. შეხედე აუდიტორიას, არა სლაიდს. სრული ფრაზების სია: „სიტყვები“ → „პრეზენტაციები“.</p>`;
function planHTML() {
  const li = lvlIdx();
  const start = li < 2 ? "1–2 კვირა: „საფუძველი 1 და 2“ (დროები, მოდალები, პირობითი, პასივი), სანამ ტესტს 70%-ზე მეტით არ ჩააბარებ." : "1 კვირა: გაიარე Unit 1–2 სრულად, ტესტების ჩათვლით.";
  return `<p class="sm"><b>მიზანი:</b> B2 გამოცდის ჩაბარება და ბიზნესში თავისუფლად საუბარი.</p>
  <ol class="sm" style="padding-left:20px">
  <li>${start}</li>
  <li><b>ყოველ კვირა 1 იუნიტი:</b> სიტყვები → გრამატიკა → ლექსიკა → წერა → ააწყე წინადადება → თარგმანი/ლაპარაკი → ტექსტი → ტესტი.</li>
  <li><b>ყოველ დღე (20–30 წთ):</b> 1 ახალი სიტყვების გაკვეთილი (6 სიტყვა), „გამეორება“, თუ რამე დაგროვდა, და 1 გაკვეთილი გზიდან.</li>
  <li><b>კვირაში 2-ჯერ:</b> 1 წუთიანი ლაპარაკი სემინარის თემაზე (ჩაიწერე ხმა). <b>კვირაში 1-ჯერ:</b> 1 წერითი დავალება და 1 ტექსტი.</li>
  <li><b>ბიზნეს ლექსიკა:</b> იუნიტების გარდა ყოველ კვირა 1 თემა (შეხვედრები, მოლაპარაკება, იმეილი…). დღეში 10–15 სიტყვა = 2–3 თვეში 1000.</li>
  <li><b>გამოცდამდე 2 კვირით ადრე:</b> ყოველ 2 დღეში გამოცდის სიმულაცია. მიზანი: 12/15 ან მეტი. სუსტი იუნიტების ტესტები თავიდან.</li>
  <li><b>მოსმენა:</b> წიგნის აუდიო + 🔊 ღილაკები აპში. ჯერ ტექსტის გარეშე, მერე ტექსტით.</li>
  <li><b>რეალური პრაქტიკა:</b> ტელეფონის ენა ინგლისურზე, 1 ბიზნეს-ვიდეო/პოდკასტი კვირაში, და მეგობართან 10 წუთიანი საუბარი მხოლოდ ინგლისურად.</li></ol>
  <p class="sm mut">დონე ${S.place ? S.place.lvl : "?"} → B2. ტესტი თავიდან გაიარე ყოველ თვე, რომ ნახო პროგრესი.</p>`;
}

/* ---------- router ---------- */
function route() {
  const full = (location.hash || "").slice(1) || (S.place ? "path" : "welcome"); const [h, arg] = full.split("/");
  const tb = $("#tb");
  if (!S.place && h !== "result") { tb.classList.add("hide"); viewWelcome(); return; }
  tb.classList.toggle("hide", h === "result");
  tb.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.dataset.t === (h === "write" || h === "talk" ? "exam" : h)));
  if (h === "write") { viewWrite(arg); window.scrollTo(0, 0); return; }
  if (h === "talk") { viewTalk(arg); window.scrollTo(0, 0); return; }
  ({ path: viewPath, words: viewWords, read: viewRead, exam: viewExam, me: viewMe, result: viewResult }[h] || viewPath)();
  if (h !== "path") window.scrollTo(0, 0);
}
document.addEventListener("keydown", e => {
  const el = $(".les"); if (!el || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (/^[1-9]$/.test(e.key)) { const b = el.querySelectorAll(".opts [data-k]")[+e.key - 1]; if (b && !b.disabled) b.click(); }
  else if (e.key === "Enter") { const b = $("[data-a=next]", el) || $("[data-a=chk]:not([disabled])", el) || $("[data-a=cont]", el); if (b && document.activeElement !== b) { e.preventDefault(); b.click(); } }
});
window.addEventListener("hashchange", () => { if (LES) closeLes(); route(); });
route();
