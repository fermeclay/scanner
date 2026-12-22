// Garde l'application sur le téléphone : elle s'ouvre et scanne sans réseau.
const C='scanner-clay-2',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];let verif=null;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k!==C&&/^scanner-clay-\d+$/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const page=r.mode==='navigate',k=page?'./':r;
 // Réponse immédiate depuis le téléphone, puis recherche d'une version plus récente en arrière-plan.
 e.respondWith(caches.open(C).then(async c=>{const g=await c.match(k),avant=page&&g?await g.clone().text():null;let change=false;
  const n=fetch(page?u.href:r,{cache:'no-cache'}).then(async x=>{if(x.ok){if(avant!==null)change=await x.clone().text()!==avant;await c.put(k,x.clone())}return x});
  if(page)verif=n.then(()=>change,()=>false);if(g){e.waitUntil(n.catch(()=>{}));return g}return n}))});
// La page demande, une fois ouverte, si une version plus récente vient d'être reçue.
self.addEventListener('message',e=>{if(e.data!=='version')return;const v=verif;verif=null;e.waitUntil(Promise.resolve(v).then(x=>{if(x)e.source.postMessage('nouvelle-version')}))});
