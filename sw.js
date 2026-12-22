// Garde l'application sur le téléphone : elle s'ouvre et scanne sans réseau.
const C='scanner-clay-1',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k!==C&&/^scanner-clay-\d+$/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const k=r.mode==='navigate'?'./':r;
 // Réponse immédiate depuis le téléphone, mise à jour en arrière-plan pour la prochaine ouverture.
 e.respondWith(caches.open(C).then(async c=>{const g=await c.match(k),n=fetch(r).then(x=>{if(x.ok)c.put(k,x.clone());return x});if(g){e.waitUntil(n.catch(()=>{}));return g}return n}))});
