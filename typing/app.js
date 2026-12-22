{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="typing-b2",touch=matchMedia("(pointer:coarse)").matches,isKa=c=>c>="ა"&&c<="ჰ",letter=c=>/[a-z0-9ა-ჰ]/i.test(c);
/* cfg: choices; known: learned items; pos: place reached in a long text; miss: items typed badly, they come back first */
const S={cfg:{units:[1],lang:"en",hide:false,kb:touch,voice:true},known:{},pos:{},miss:{}};
try{const o=JSON.parse(localStorage.getItem(KEY)||"{}");Object.assign(S.cfg,o.cfg);S.known=o.known||{};S.pos=o.pos||{};S.miss=o.miss||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---- exercises ---- */
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const inU=x=>S.cfg.units.includes(x.u),en=()=>S.cfg.lang==="en";
/* k: id, x: text to type, t: heading, p: line under it */
const words=()=>DATA.words.filter(w=>inU(w)&&(!en()||w.d)).map(w=>({k:hash(S.cfg.lang+w.e.toLowerCase()),x:en()?w.d:w.k,t:w.e,p:en()?w.k:w.d}));
const uniq=a=>{const s=new Set();return a.filter(x=>!s.has(x.k)&&s.add(x.k))};
const sents=()=>DATA.sent.filter(inU).map(s=>({k:hash("ka"+s.e),x:s.k,t:s.e,p:"",sm:1}));
const texts=()=>[...DATA.texts.map(t=>({u:t.u,t:t.t,x:t.x,s:"ტექსტი"})),...DATA.writing.map(t=>({u:t.u,t:t.t,x:t.m,s:"writing"}))].filter(inU).sort((a,b)=>a.u-b.u).map(t=>({...t,k:hash("t"+t.t+t.x.slice(0,40)),long:1,sm:1,p:""}));
const isKnown=x=>!!S.known[x.k];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---- home ---- */
const press=(el,items,on,fn)=>{el.innerHTML=items.map(([v,t],i)=>`<button data-v="${i}" aria-pressed="${on(v)}">${t}</button>`).join("");el.onclick=e=>{const b=e.target.closest("[data-v]");if(b){fn(items[b.dataset.v][0]);save();home()}}};
function home(){ses=null;hush();$("run").hidden=true;$("home").hidden=false;const c=S.cfg,same=v=>c.units.join()===v.join();
 press($("units"),DATA.units.map(u=>[[u.n],`<span aria-label="Unit ${u.n}">${u.n}</span>`]),same,v=>c.units=v);
 press($("exam"),[[[1,2,3,4],"შუალედური 1–4"],[[5,6,7,8],"ფინალური 5–8"]],same,v=>c.units=v);
 press($("lang"),[["en","English"],["ka","ქართული"]],v=>c.lang===v,v=>c.lang=v);
 press($("vis"),[[false,"ტექსტი ჩანს"],[true,"ზეპირად"]],v=>c.hide===v,v=>c.hide=v);
 const count=a=>`<span class="ok">ვიცი ${a.filter(isKnown).length}</span> / ${a.length}`;
 const W=uniq(words()),T=texts(),G=uniq(sents());
 const ex=(tag,t,s,go)=>`<div class="ex"><div><${tag}>${t}</${tag}><p class="soft">${s}</p></div><button class="pri" data-go="${go}">დაწყება</button></div>`;
 $("words").innerHTML=ex("h2",en()?"სიტყვა და განმარტება":"სიტყვა და თარგმანი",count(W),"w");
 $("words").onclick=e=>{if(e.target.closest("[data-go]"))start(W)};
 $("texts").innerHTML=en()?"<h2>ტექსტები</h2>"+T.map((t,i)=>ex("h3",esc(t.t),`Unit ${t.u}, ${t.s}${isKnown(t)?`, <span class="ok">ვიცი</span>`:S.pos[t.k]?`, ${Math.round(S.pos[t.k]/t.x.length*100)}%`:""}`,i)).join(""):ex("h2","წინადადებების თარგმანი",count(G),"g");
 $("texts").onclick=e=>{const b=e.target.closest("[data-go]");if(b)b.dataset.go==="g"?start(G):start([T[+b.dataset.go]])};
 const kn=[...W,...(en()?T:G)].filter(isKnown);
 $("more").innerHTML=(kn.length?`<details><summary>რაც ვიცი (${kn.length})</summary><p class="soft">დააჭირე, თუ ვარჯიშში დაბრუნება გინდა.</p><div class="known">${kn.map(x=>`<button data-k="${x.k}">${esc(x.t)}</button>`).join("")}</div></details>`:"")
 +`<details><summary>მასალის შეჯამება</summary>${DATA.units.filter(u=>c.units.includes(u.n)).map(u=>`<h3>Unit ${u.n}: ${esc(u.t)}</h3><dl>${u.sum.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`).join("")}</details>`;
 $("more").onclick=e=>{const b=e.target.closest("[data-k]");if(b){delete S.known[b.dataset.k];save();home();const d=$("more").querySelector("details");if(kn.length>1)d.open=true}}}

/* ---- keyboard: the physical key counts, whichever layout is switched on ---- */
const GEO={a:"ა",b:"ბ",g:"გ",d:"დ",e:"ე",v:"ვ",z:"ზ",T:"თ",i:"ი",k:"კ",l:"ლ",m:"მ",n:"ნ",o:"ო",p:"პ",J:"ჟ",r:"რ",s:"ს",t:"ტ",u:"უ",f:"ფ",q:"ქ",R:"ღ",y:"ყ",S:"შ",C:"ჩ",c:"ც",Z:"ძ",w:"წ",W:"ჭ",x:"ხ",j:"ჯ",h:"ჰ"},LAT=Object.fromEntries(Object.entries(GEO).map(([a,b])=>[b,a]));
const PUNCT={Quote:["'",'"'],Comma:[",","<"],Period:[".",">"],Slash:["/","?"],Semicolon:[";",":"],Minus:["-","_"],Equal:["=","+"]};
function hit(e,x){const k=e.key,code=e.code||"",sh=e.shiftKey;if(/\s/.test(x))return k===" "||k==="Enter";if(k===x)return true;
 let lat=/^[a-z]$/i.test(k)?k:isKa(k)?LAT[k]:/^Key[A-Z]$/.test(code)?(sh?code[3]:code[3].toLowerCase()):"";
 if(isKa(x))return !!lat&&(GEO[lat]===x||!GEO[lat]&&GEO[lat.toLowerCase()]===x);
 if(/[a-z]/i.test(x)){if(isKa(k)&&/^Key/.test(code))lat=sh?code[3]:code[3].toLowerCase();return lat===x}
 const p=PUNCT[code];return !!p&&!/^[\x20-\x7e]$/.test(k)&&p[sh?1:0]===x}

/* ---- typing ---- */
let ses=null,cells=[];
const cur=()=>ses.q[0];
/* the device's own voice: free, works offline where the voice is installed */
const canSay="speechSynthesis" in window;
const say=t=>{if(!canSay||!S.cfg.voice||!/[a-z]/i.test(t))return;try{const u=new SpeechSynthesisUtterance(t.replace(/\s*\/\s*/g,", ").replace(/\.\.\./g,""));u.lang="en-GB";const v=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));u.voice=v.find(v=>v.lang.replace("_","-")==="en-GB")||v[0]||null;u.rate=.95;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const hush=()=>{if(canSay)speechSynthesis.cancel()};
function start(all){const q=shuf(all.filter(x=>!isKnown(x))).sort((a,b)=>(S.miss[b.k]||0)-(S.miss[a.k]||0));if(!q.length&&all.length===1)q.push(all[0]);ses={all,q};$("home").hidden=true;$("run").hidden=false;scrollTo(0,0);next()}
function next(){const m=ses;m.err={};m.bad=0;m.hint=false;m.show=-1;m.ka=false;m.lock=false;
 if(!m.q.length){$("run").innerHTML=`<div class="in mid"><p class="term">ყველაფერი იცი.</p><div class="row" style="margin-top:20px"><button class="pri" id="q">დასრულება</button></div></div>`;$("q").onclick=home;$("q").focus();return}
 const q=cur(),x=q.x;m.pos=q.long&&S.pos[q.k]<x.length?S.pos[q.k]:0;m.from=m.pos;let i=0;
 const html=x.split(/(\s)/).map(w=>{if(!w)return"";if(w==="\n"){i++;return"<i></i><br>"}const h=[...w].map(()=>(i++,"<i></i>")).join("");return/\s/.test(w)?h:`<span class="w">${h}</span>`}).join("");
 const n=m.all.length;
 $("run").innerHTML=`<div class="in row bars"><button id="q">გასვლა</button><span class="stat" id="st">${n>1?`ვიცი ${m.all.filter(isKnown).length} / ${n}`:""}</span><span class="sp"></span>${canSay?`<button id="vo" aria-pressed="${S.cfg.voice}" aria-label="ხმა">🔊</button>`:""}<button id="hd" aria-pressed="${S.cfg.hide}">ზეპირად</button></div>
 <div class="in mid"><p class="term ${q.sm?"sm":""}" id="tm">${esc(q.t)}</p><p class="ka" id="ka"></p><p class="txt ${q.long?"l":""}" id="tx" lang="${isKa(x[0])?"ka":"en"}">${html}</p></div>
 <div class="in row bars"><button id="kn">ვიცი</button>${n>1?`<button id="sk">შემდეგი</button>`:`<button id="re">თავიდან</button>`}<button id="hi">მინიშნება</button><span class="sp"></span><button id="kbt" aria-pressed="${S.cfg.kb}" aria-label="კლავიატურა ეკრანზე">⌨</button></div><div class="kb" id="kb"></div>`;
 $("q").onclick=home;$("tm").onclick=()=>say(q.t);
 if($("vo"))$("vo").onclick=()=>{S.cfg.voice=!S.cfg.voice;save();$("vo").setAttribute("aria-pressed",S.cfg.voice);$("vo").blur();S.cfg.voice?say(q.t):hush()};
 $("kn").onclick=()=>{know(q);m.q.shift();m.all.length>1?next():home()};
 if($("sk"))$("sk").onclick=()=>{m.q.push(m.q.shift());next()};
 if($("re"))$("re").onclick=()=>{delete S.pos[q.k];save();next()};
 $("hi").onclick=hint;
 $("hd").onclick=()=>{S.cfg.hide=!S.cfg.hide;save();m.show=-1;$("hd").setAttribute("aria-pressed",S.cfg.hide);$("hd").blur();if(!S.cfg.hide)m.hint=true;bar();paintAll()};
 $("kbt").onclick=()=>{S.cfg.kb=!S.cfg.kb;save();$("kbt").setAttribute("aria-pressed",S.cfg.kb);$("kbt").blur();kb();follow()};
 cells=[...$("tx").querySelectorAll("i")];bar();paintAll();follow();if(!q.long)say(q.t)}
const know=q=>{S.known[q.k]=1;delete S.miss[q.k];delete S.pos[q.k];save()};
/* the Georgian line: always there with visible text, a hint when typing from memory */
const line=()=>{const q=cur();return q.long?ses.ka?around(q.x,ses.pos):"":en()&&S.cfg.hide&&!ses.ka?"":q.p};
const bar=()=>{$("hi").hidden=!S.cfg.hide&&!cur().long;const t=line();$("ka").textContent=t;$("ka").hidden=!t&&!cur().long;follow()};
/* the longest known term that stands at the cursor in a text, with its translation */
function around(x,p){let best=null;const low=x.toLowerCase();for(const w of DATA.words){const e=w.e.toLowerCase();if(e.length<3||best&&e.length<=best.e.length)continue;for(let i=low.indexOf(e,Math.max(0,p-e.length));i>=0&&i<=p;i=low.indexOf(e,i+1))if(!/[a-z]/.test(low[i-1]||"")&&!/[a-z]/.test(low[i+e.length]||"")){best=w;break}}return best?best.e+" = "+best.k:""}
function cell(i){const c=cells[i],x=cur().x[i],p=ses.pos;if(!c)return;const sp=/\s/.test(x);
 c.className=i<p?(ses.err[i]?"er":"on"):i===p?"cur":"";
 c.textContent=x==="\n"?(i===p?"↵":""):sp?(i===p?"\u00a0":" "):i<p||!S.cfg.hide||!letter(x)||ses.show===i?x:"·"}
function paintAll(){cells.forEach((c,i)=>cell(i));kb()}
function follow(){const b=$("tx"),c=cells[ses.pos];if(c&&b.scrollHeight>b.clientHeight+2){const y=c.offsetTop-b.clientHeight/2;if(Math.abs(b.scrollTop-y)>30)b.scrollTop=y}}
const KBEN=["qwertyuiop","asdfghjkl'","zxcvbnm,.-"],KBKA=["ქწერტყუიოპ","ასდფგჰჯკლ","ზხცვბნმ,.-","ჭღთშჟძჩ"];
function kb(){const el=$("kb");el.hidden=!S.cfg.kb;if(el.hidden)return;const t=cur().x,x=t[ses.pos]||"",low=x.toLowerCase(),ka=isKa((t.match(/[a-zა-ჰ]/i)||[""])[0]),rows=ka?KBKA:KBEN,sp=/\s/.test(x),tip=!S.cfg.hide||ses.show===ses.pos||!letter(x),odd=x&&!sp&&!rows.some(r=>r.includes(low));
 const id=ka+"|"+(odd?x:"");
 if(el.dataset.id!==id){el.dataset.id=id;el.innerHTML=rows.map(r=>`<div>${[...r].map(c=>{const l=ka&&LAT[c];return`<button tabindex="-1" data-k="${esc(c)}">${esc(c)}${l&&/[A-Z]/.test(l)?`<small>Shift+${l}</small>`:""}</button>`}).join("")}</div>`).join("")+`<div>${odd?`<button tabindex="-1" data-k="${esc(low)}">${esc(x)}</button>`:""}<button tabindex="-1" class="wide" data-k=" ">ჰარი</button></div>`}
 for(const b of el.querySelectorAll("button"))b.classList.toggle("nx",tip&&!!x&&b.dataset.k===(sp?" ":low))}
function type(ok){const m=ses,p=m.pos,q=cur();
 if(!ok){m.bad++;m.err[p]=(m.err[p]||0)+1;if(m.err[p]>=3)m.show=p;if(m.err[p]===2){m.ka=true;bar()}cell(p);cells[p].classList.add("miss");return kb()}
 m.pos++;m.show=-1;cell(p);if(q.long&&m.ka){m.ka=/\S/.test(q.x[p]);if(!m.ka)bar()}
 /* say each English word as soon as it is typed */
 if(m.pos===q.x.length||/\s/.test(q.x[m.pos])){const w=q.x.slice(0,m.pos).match(/\S+$/);if(w)say(w[0])}
 if(m.pos<q.x.length){cell(m.pos);follow();if(q.long&&m.pos%10===0){S.pos[q.k]=m.pos;save()}return kb()}
 /* typed from memory, whole and almost without mistakes: it is learned */
 const good=Object.keys(m.err).length<=Math.max(1,q.x.length/25|0);
 if(!good)S.miss[q.k]=Math.min(3,(S.miss[q.k]||0)+1);else if(S.miss[q.k]&&!--S.miss[q.k])delete S.miss[q.k];
 if(good&&S.cfg.hide&&!m.hint&&!m.from)know(q);save();
 if(q.long){delete S.pos[q.k];save()}
 m.lock=true;setTimeout(()=>{if(ses!==m)return;if(q.long)return home();m.q.shift();if(!isKnown(q))m.q.splice(good?m.q.length:Math.min(4,m.q.length),0,q);next()},450)}
/* first press: Georgian; second press: the letter itself */
function hint(){if(!ses||ses.lock)return;$("hi").blur();if(!ses.ka){ses.ka=true;bar();if(line()||!S.cfg.hide)return}if(!S.cfg.hide)return;ses.show=ses.pos;ses.hint=true;$("hi").blur();cell(ses.pos);kb()}
const keep=()=>{if(ses&&ses.q.length&&cur().long&&ses.pos&&ses.pos<cur().x.length){S.pos[cur().k]=ses.pos;save()}};
addEventListener("pagehide",keep);$("run").addEventListener("click",e=>{if(e.target.id==="q")keep()},true);
$("run").addEventListener("pointerdown",e=>{const b=e.target.closest("[data-k]");if(!b||!ses||ses.lock)return;e.preventDefault();const x=cur().x[ses.pos];type(b.dataset.k===(/\s/.test(x)?" ":x.toLowerCase()))});
addEventListener("keydown",e=>{if(!ses||!ses.q.length||e.ctrlKey&&!e.altKey||e.metaKey)return;
 if(e.key==="Escape"){e.preventDefault();keep();return home()}
 if(e.key.length>1&&!["Enter","Dead","Unidentified","Process"].includes(e.key))return;
 const a=document.activeElement;if(a&&a.tagName==="BUTTON"&&(e.key==="Enter"||e.key===" ")&&a.matches(":focus-visible"))return;
 e.preventDefault();if(ses.lock||e.repeat)return;type(hit(e,cur().x[ses.pos]))});
if("serviceWorker" in navigator&&(location.hostname.endsWith("github.io")||location.hostname==="localhost"))navigator.serviceWorker.register("sw.js").catch(()=>{});
home();
}
