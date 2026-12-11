/* AXIUM SW v2 — network first, bust old caches */
var CACHE='axium-v2';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
 e.respondWith(fetch(e.request).then(function(r){
  var c=r.clone();caches.open(CACHE).then(function(c2){c2.put(e.request,c);});return r;
 }).catch(function(){return caches.match(e.request);}));
});
