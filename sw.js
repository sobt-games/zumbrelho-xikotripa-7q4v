// rede primeiro, cópia guardada quando estiver sem internet; só os arquivos do próprio site (nada do login)
const C='pipa-2',F=['./','app.webmanifest','icone180.png','icone192.png','icone512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.delete('pipa-1').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||/entrar\.html$/.test(u.pathname))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
