const C="uplevel-v5";
const F=["./","index.html","app.js?v=5","app.css?v=5","data.js?v=5","manifest.json","icon-192.png","icon-512.png","lexika.html","practice.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==="navigate"}).then(r=>{
    const net=fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n}).catch(()=>r||caches.match("index.html"));
    return r||net;
  }));
});
