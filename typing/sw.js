const C="typing-v4",V="?v=4";
const F=["./","index.html","app.css"+V,"data.js"+V,"app.js"+V,"manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("typing-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* saved copy first, so the app opens without internet; a new version arrives with a new C */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const page=e.request.mode==="navigate";
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:page})).then(r=>r||fetch(e.request).catch(()=>page?caches.match("index.html"):Response.error())));
});
