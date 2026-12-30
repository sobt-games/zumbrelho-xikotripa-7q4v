// Guarda a pagina para abrir sem internet: a rede vem primeiro, a copia so entra quando ela falta.
const N="rally-volante";
self.addEventListener("install",e=>e.waitUntil(caches.open(N).then(c=>c.addAll(["./","icone180.png"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!="GET"||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"))))});
