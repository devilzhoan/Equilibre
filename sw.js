// Version 1.0 official 20261230 — no private data or API responses are cached.
// No private data or API responses are cached.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',()=>{});
