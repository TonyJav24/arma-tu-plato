// Permite abrir la app sin internet. Al cambiar archivos, sube el número de versión.
const V="plato-1",BASE=["./","index.html","config.js","datos.js","manifest.webmanifest","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET")return;
  const guardar=r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r};
  if(u.origin===location.origin)e.respondWith(fetch(e.request).then(guardar).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
  else if(["fonts.googleapis.com","fonts.gstatic.com"].includes(u.host)||(u.host==="www.gstatic.com"&&u.pathname.startsWith("/firebasejs/")))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(guardar)));
});
