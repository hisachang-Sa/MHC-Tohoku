const PREFIX='tohoku-card:'+self.registration.scope+':';
const CACHE=PREFIX+'20261213-gkp-order-1';
const HOME=new URL('./index.html',self.registration.scope).href;
const ITEMS=['./index.html','./manifest.webmanifest','./icon.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ITEMS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match(HOME))));return}
 if(ITEMS.includes(r.url))e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(match=>match||fetch(r)));
});
