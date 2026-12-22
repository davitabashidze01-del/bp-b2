// Builds ../data.js from this repository and a business-english clone next to it. Run: node typing/src/build_data.js
const fs=require('fs'),B=__dirname+'/../../src/';
const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const s=fs.readFileSync(__dirname+'/../../../business-english/index.html','utf8');
const pick=n=>{let j=s.indexOf('const '+n+'=')+7+n.length,d=0,q=null;const a=j;for(;;j++){const c=s[j];if(q){if(c==='\\')j++;else if(c===q)q=null;continue}if('"\'`'.includes(c)){q=c;continue}if('[{('.includes(c))d++;if(']})'.includes(c)&&--d===0)break}return eval('('+s.slice(a,j+1)+')')};
const [UNITS,CLASS,DEF,SUM,BOLD,GLOSS,BOOK,GRAM,WR,RD,TR]=['UNITS','CLASS','DEF','SUM','BOLD','GLOSS','BOOK','GRAM','WR','RD','TR'].map(pick);
const L=J(B+'base_lexika.json'),P=J(B+'base_practice.json'),W=J(B+'write.json'),R=[...J(B+'read_1.json'),...J(B+'read_2.json')];
// characters that every keyboard can type
const N=t=>String(t||'').replace(/[’‘`]/g,"'").replace(/[“”„«»]/g,'"').replace(/\s*—\s*/g,' - ').replace(/–/g,'-').replace(/…/g,'...').replace(/é/g,'e').replace(/°C/g,' degrees').replace(/€\s?([\d,.]*\d)( million| billion)?/g,'$1$2 euros').replace(/[ \t\u00a0]+/g,' ').trim();
const EN=t=>N(t).replace(/\(([^)]*)\)/g,(m,x)=>/^[A-Z]+$/.test(x)?'':x).replace(/\s+/g,' ').trim();
const KA=t=>N(N(t).replace(/\s*\([^)]*\)?/g,'')).replace(/\s+([,;.])/g,'$1').replace(/^[;,\s]+|[;,\s]+$/g,'');
const defs={};for(const [e,,d] of [...BOOK,...GLOSS])defs[e.toLowerCase()]=d;for(const k in DEF)defs[k.toLowerCase()]=DEF[k];
const words=[];const seen={};
const add=(u,en,ka,d,ex,src)=>{const e=EN(en),k=u+'|'+e.toLowerCase();if(!e||!ka)return;const o=seen[k];d=N(d||defs[en.toLowerCase()]||'');ex=N(ex);if(o){o.d=o.d||d;o.x=o.x||ex;return}
 const w={u,e,k:KA(ka)||N(ka),d,x:ex,s:src};seen[k]=w;words.push(w)};
for(const [u,e,k,d,x] of L.V)add(u,e,k,d,x,1);
for(const u in CLASS)for(const [e,k,x] of CLASS[u])add(+u,e,k,'',x,1);
for(const U of UNITS)for(const [e,k,x] of U.w)add(U.n,e,k,'',x,1);
for(const u in BOLD)for(const [e,k,x] of BOLD[u])add(+u,e,k,'',x,2);
// terms from the learner's own presentations, then definitions written for this app
for(const [u,e,k,d] of J(__dirname+'/deck.json'))add(u,e,k,d,'',1);
const unused=[];for(const l of fs.readFileSync(__dirname+'/defs.txt','utf8').trim().split('\n')){const [,u,e,d]=l.match(/^(\d)\|(.+?) = (.+)$/),w=seen[u+'|'+e.toLowerCase()];if(w)w.d=d;else unused.push(e)}
if(unused.length)console.log('no such term',unused);
// bilingual sentences: grammar drills + translations
const sent=[],sk=new Set();
const addS=(u,e,k,g)=>{e=N(e);k=N(k);if(!e||!k||sk.has(e)||/_{2,}|→|\(/.test(e)||/[ა-ჰ]/.test(e)||k.split(' ').length<3||e.split(' ').length<4)return;sk.add(e);sent.push({u,e,k,g:g||''})};
const fill=(q,a)=>{const n=(q.match(/___/g)||[]).length,p=n>1?a.split(' / '):[a];let i=0;return q.replace(/___/g,()=>{const v=p[i++]??'';return v==='–'?'':v})};
for(const x of TR)addS(x.u,x.en,x.ka);for(const [u,k,e] of P.T)addS(u,e,k);
for(const [u,q,o,i,ex,k] of L.GQ){if(/means …|modal shows|lowest|used to talk/.test(q))continue;addS(u,/^Choose/.test(q)?o[i]:fill(q.replace(/\s*\([^)]*[ა-ჰ][^)]*\)/g,''),o[i]),k,ex)}
for(const t of GRAM)for(const [q,a,,k,h] of t.q)addS(t.u,fill(q.replace(/\s*\([^)]*\)/g,''),a),k,t.t);
const texts=[...RD.map(r=>({u:r.u,t:r.t,x:N(r.x)})),...R.map(r=>({u:r.u||(r.id==='r9'?7:3),t:r.title,x:r.text.split(/\n+/).map(N).join('\n')}))];
const extra=JSON.parse(fs.readFileSync(__dirname+'/book_writing.json','utf8'));
const para=t=>t.split(/\n+/).map(N).filter(Boolean).join('\n');
const writing=[...extra.map(w=>({...w,book:1})),...WR.map(w=>({u:w.u,t:w.t,ka:w.ka,task:w.task,n:[100,150],use:w.phr,words:w.words,m:w.model})),...W.map(w=>({u:w.u,t:w.type+': '+w.title,ka:w.ka,task:'',n:w.words.split('–').map(Number),use:w.use,words:[],chk:w.check,m:w.model}))].map(w=>({...w,ka:N(w.ka),m:para(w.m),use:w.use.map(N)}));
const units=UNITS.map(U=>({n:U.n,t:U.t,ka:U.ka,sum:SUM[U.n].map(([a,b])=>[a,b])}));
const arr=a=>'[\n'+a.map(x=>JSON.stringify(x)).join(',\n')+'\n]';
fs.writeFileSync(__dirname+'/../data.js',`const DATA={\nunits:${arr(units)},\nwords:${arr(words)},\nsent:${arr(sent)},\ntexts:${arr(texts)},\nwriting:${arr(writing)}\n};\n`);
for(const u of units){const f=(a,g=()=>1)=>a.filter(x=>x.u===u.n&&g(x)).length;console.log(u.n,u.t,'words',f(words),'main',f(words,w=>w.s===1),'def',f(words,w=>w.d),'ex',f(words,w=>w.x),'sent',f(sent),'texts',f(texts),'writing',f(writing))}
const odd={};for(const t of [...words.flatMap(w=>[w.e,w.k,w.d,w.x]),...sent.flatMap(x=>[x.e,x.k]),...texts.map(t=>t.x),...writing.flatMap(w=>[w.m,w.ka])])for(const c of t)if(!/[\x20-\x7e\nა-ჰ]/.test(c))(odd[c]=odd[c]||[]).push(t.slice(0,60));console.log('odd',Object.entries(odd).map(([c,a])=>[c,a.length,a[0]]));
console.log('no def',words.filter(w=>!w.d).length,words.filter(w=>!w.d).map(w=>w.e));
