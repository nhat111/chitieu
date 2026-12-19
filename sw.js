const V='tdd-v15',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Network-first; với file của app thì bỏ qua cache HTTP để luôn lấy bản mới nhất khi có mạng
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const same=new URL(e.request.url).origin===location.origin;
 e.respondWith(fetch(same?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):e.request).then(r=>{if((r.ok&&same)||(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(e.request.url)&&(r.ok||r.type==='opaque'))){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
