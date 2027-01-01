const home=self.registration.scope;
const version='review-381-v8';
const cacheName=version+'-'+home;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const fresh=await fetch(new URL('index.html?v='+version,home),{cache:'no-store'});
 if(!fresh.ok || !(await fresh.clone().text()).includes('data-version="'+version+'"'))throw Error('Waiting for current page');
 await (await caches.open(cacheName)).put(home,fresh);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 await caches.delete('review-offline-v1-'+home);
 await caches.delete('review-330-v2-'+home);
 await caches.delete('review-330-v3-'+home);
 await caches.delete('review-330-v4-'+home);
 await caches.delete('review-330-v5-'+home);
 await caches.delete('review-330-v6-'+home);
 await caches.delete('review-381-v7-'+home);
})()));
self.addEventListener('fetch',event=>{
 const url=event.request.url.split(/[?#]/)[0];
 if(event.request.mode!=='navigate'||(url!==home && url!==home+'index.html'))return;
 event.respondWith((async()=>{
  const saved=await (await caches.open(cacheName)).match(home);
  try{
   const res=await fetch(event.request,{cache:'no-cache',signal:AbortSignal.timeout(4500)});
   if(res.ok && (await res.clone().text()).includes('data-version="'))return res;
   return saved||res;
  }catch(err){if(saved)return saved;throw err;}
 })());
});
