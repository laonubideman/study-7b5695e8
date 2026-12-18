const cacheName='review-offline-v1-'+self.registration.scope;
const home=self.registration.scope;
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.add(home)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||event.request.url.split(/[?#]/)[0]!==home)return;
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName),saved=await cache.match(home);
  if(saved)return saved;
  return fetch(event.request);
 })());
});
