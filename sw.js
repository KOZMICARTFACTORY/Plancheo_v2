const V="mulot-v105";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(["./","icon-192.png","icon-512.png","manifest.webmanifest"]).catch(()=>{})))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match("./"))))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(_){d={title:"Mulot",body:e.data?e.data.text():""}}e.waitUntil(self.registration.showNotification(d.title||"Mulot",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",data:{url:d.url||"./"},tag:d.tag}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||"./";e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c){if(c.navigate)c.navigate(u).catch(()=>{});return c.focus()}}return clients.openWindow(u)}))});
