const C="qaza-fb-1",F=["./","index.html","manifest.json","icon-192.png","icon-512.png","https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
if(e.request.method!=="GET"||(u.origin!==location.origin&&u.host!=="www.gstatic.com"))return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
