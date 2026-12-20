/* AXIUM SW v3 — smart cache */
var CACHE='axium-v3';
self.addEventListener('install',function(e){
self.skipWaiting();
});
self.addEventListener('activate',function(e){
e.waitUntil(
caches.keys().then(function(ks){
return Promise.all(ks.map(function(k){
if(k!==CACHE)return caches.delete(k);
}));
}).then(function(){return self.clients.claim();})
);
});
self.addEventListener('fetch',function(e){
var url=e.request.url;
var mustFresh=(url.indexOf('.html')>-1)||
(url.indexOf('coach.js')>-1)||
(url.indexOf('sw.js')>-1)||
(url.indexOf('script.js')>-1);
if(mustFresh){
e.respondWith(
fetch(e.request).then(function(r){
var c=r.clone();
caches.open(CACHE).then(function(c2){c2.put(e.request,c);});
return r;
}).catch(function(){return caches.match(e.request);})
);
return;
}
e.respondWith(
caches.match(e.request).then(function(hit){
if(hit)return hit;
return fetch(e.request).then(function(r){
var c=r.clone();
caches.open(CACHE).then(function(c2){c2.put(e.request,c);});
return r;
});
})
);
});
