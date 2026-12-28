const V="park-5",CORE=["./","leaflet.js","leaflet-rotate.js","leaflet.css","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("park-")&&x!==V&&x!=="park-tiles").map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
if(u.hostname==="server.arcgisonline.com"){e.respondWith(caches.open("park-tiles").then(async c=>{const h=await c.match(u.href);if(h)return h;const r=await fetch(u.href,{mode:"cors"});if(r.ok){c.put(u.href,r.clone());c.keys().then(k=>{if(k.length>700)c.delete(k[0])})}return r}));return}
if(u.origin===location.origin)e.respondWith(fetch(e.request.mode==="navigate"?new Request(e.request.url,{cache:"no-cache"}):e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(V).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./"))))});
