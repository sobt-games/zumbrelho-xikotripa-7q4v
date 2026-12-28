// rede primeiro, cópia guardada quando estiver sem internet; só os arquivos do próprio jogo (nada do login nem de outras pastas)
const C='pipa-3',F=['./','app.webmanifest','icone180.png','icone192.png','icone512.png'],B=new URL('./',location.href).pathname;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all(['pipa-1','pipa-2'].map(k=>caches.delete(k))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),f=u.pathname.slice(B.length);if(e.request.method!='GET'||u.origin!=location.origin||!u.pathname.startsWith(B)||f.includes('/')||f=='entrar.html'||f=='versao.txt')return;
  const casa=f==''||f=='index.html',k=casa?'./':e.request;
  const rede=fetch(casa?new Request(u.href,{cache:'no-cache'}):e.request).then(r=>{if(r.ok){const q=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,q)))}return r});
  const guardada=()=>caches.open(C).then(c=>c.match(k,{ignoreSearch:true}));
  // internet ruim: depois de 5 s abre a cópia guardada
  e.respondWith(casa?new Promise((ok,no)=>{const t=setTimeout(()=>guardada().then(r=>r&&ok(r)),5000);rede.then(r=>{clearTimeout(t);ok(r)},x=>{clearTimeout(t);guardada().then(r=>r?ok(r):no(x))})}):rede.catch(x=>guardada().then(r=>{if(r)return r;throw x})))});
