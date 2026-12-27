// Newest version when online, last stored copy when offline or on a very slow connection.
const STORE='flexsim-1',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(STORE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('flexsim-')&&k!==STORE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // Update checks ask for no-store and go straight to the network.
  if(e.request.method!=='GET'||u.origin!==location.origin||e.request.cache==='no-store')return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const fresh=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(STORE);await c.put(key,r.clone())}return r});
  const kept=()=>caches.match(key);
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(Promise.race([fresh,new Promise((_,no)=>setTimeout(()=>no(Error('slow')),4000))]).then(r=>r.ok?r:kept().then(k=>k||r)).catch(async()=>(await kept())||fresh));
});
