/* Al Alamiya app shell: pages network-first (always fresh when online), images cache-first */
var V="alamiya-v2", SHELL=["/travel/","/img/alamiya-logo.svg","/img/alamiya-logo-reversed.svg","/img/app-192.png","/img/icon-alamiya-48.png","/img/world-map.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request; if(r.method!=="GET") return;
  var u=new URL(r.url);
  if(r.mode==="navigate"){
    e.respondWith(fetch(r).then(function(res){var cp=res.clone(); caches.open(V).then(function(c){c.put("/travel/",cp)}); return res}).catch(function(){return caches.match("/travel/")}));
    return;
  }
  if(u.origin===location.origin&&u.pathname.indexOf("/img/")===0){
    e.respondWith(caches.match(r).then(function(hit){return hit||fetch(r).then(function(res){var cp=res.clone(); caches.open(V).then(function(c){c.put(r,cp)}); return res})}));
  }
});
