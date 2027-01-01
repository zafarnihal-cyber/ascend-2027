const CACHE='ascend-2027-shell-v3';
const ROOT=new URL('./',self.location.href);
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ascend-2027-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 if(req.mode==='navigate'){
 event.respondWith(fetch(req).then(async res=>{if(res.ok){const cache=await caches.open(CACHE);await cache.put(new URL('index.html',ROOT).href,res.clone());}return res;}).catch(()=>caches.match(new URL('index.html',ROOT).href)));return;
 }
 if(SHELL.some(p=>new URL(p,ROOT).href===url.href))event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
