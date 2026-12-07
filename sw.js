const V='tc-v1';
const SHELL=['./','index.html','manifest.json','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('tc-')===0&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==location.origin)return;
  const isPage=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('.html');
  if(isPage){e.respondWith(caches.match(req,{ignoreSearch:true}).then(c=>{const net=fetch(req).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(V).then(x=>x.put(req,cp))}return r}).catch(()=>c||caches.match('index.html'));return c||net}));return}
  e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(req,cp))}return res})));});
