const C="deutsch-v1";
const F=["./","index.html","app.js?v=1","app.css?v=1","data.js?v=1","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("deutsch-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==="navigate"}).then(r=>{
    const net=fetch(e.request).then(n=>{if(n.ok||n.type==="opaque"){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n}).catch(()=>r||caches.match("index.html"));
    return r||net;
  }));
});
