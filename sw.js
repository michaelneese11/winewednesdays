// Cache only the app's public offline screen. Private wine data always comes from the database.
const CACHE='ww-shell-'+new URL(self.registration.scope).pathname+'-v2';
const OFFLINE=new URL('offline.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(OFFLINE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ww-shell-'+new URL(self.registration.scope).pathname+'-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.mode!=='navigate'||!u.href.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request).catch(async()=>await caches.match(OFFLINE)||new Response('Reconnect to open your wine journal.',{status:503})))});
