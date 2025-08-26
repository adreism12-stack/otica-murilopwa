const CACHE='otica-murilo-cache-v1';
const ASSETS=['./','./index.html','./styles.css','./assets/logo.png','./assets/banner.jpg','./assets/oculos1.jpg','./assets/oculos2.jpg','./assets/oculos3.jpg','./assets/icon-192.png','./assets/icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))) });
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))) });
