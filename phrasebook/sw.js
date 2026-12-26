const CACHE="japan-phrasebook-v1";
const PAGE=new URL("./index.html",self.location.href).href;
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.add(PAGE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||request.mode!=="navigate")return;
  const url=new URL(request.url),base=new URL("./",self.location.href);
  if(url.origin!==base.origin||(url.pathname!==base.pathname&&url.pathname!==new URL(PAGE).pathname))return;
  event.respondWith(fetch(request).then(async response=>{
    if(!response.ok)return await caches.match(PAGE)||response;
    if(response.ok){try{const cache=await caches.open(CACHE);await cache.put(PAGE,response.clone());}catch{}}
    return response;
  }).catch(async()=>await caches.match(PAGE)||new Response("Offline copy not available. Reopen the phrasebook while connected.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})));
});