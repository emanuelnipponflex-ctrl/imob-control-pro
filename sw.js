self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Online only: never cache financial records, authentication or API responses.
self.addEventListener('fetch',event=>{if(event.request.mode==='navigate' && new URL(event.request.url).origin===self.location.origin){event.respondWith(fetch(event.request).catch(()=>new Response('IMOB Control Pro: conexão com a internet necessária. Reconecte e tente novamente.',{headers:{'Content-Type':'text/plain; charset=utf-8'}})));}});