const CACHE='why-lab-v3';
const files=['./','./index.html','./app.js','./style.css','./icon.svg','./manifest.webmanifest','./scripts/course.js','./scripts/narrator.js','./lessons/fan.js','./lessons/bike.js','./lessons/earth.js','./lessons/cooling.js','./lessons/heating.js','./lessons/stars.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('why-lab-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;event.respondWith(fetch(event.request).catch(()=>caches.match(event.request).then(x=>x||new Response('Offline',{status:503}))));});
