const V='wdqa-field-v1.9.0';
const FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(!r.ok)throw Error(f+' '+r.status);return c.put(f,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function timeout(ms){return new Promise((_,rej)=>setTimeout(()=>rej(Error('timeout')),ms))}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 const isPage=req.mode==='navigate'||/\/(index\.html)?$/.test(new URL(req.url).pathname);
 if(isPage){e.respondWith(Promise.race([fetch(req,{cache:'no-store'}),timeout(3000)]).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put('index.html',cp))}return r}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)))});
