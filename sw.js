const CACHE='tagposs-v1.8';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-180.png','icons/icon-512.png','fonts/Poppins-SemiBold.ttf','fonts/Poppins-ExtraBold.ttf','vendor/jspdf.umd.min.js','vendor/xlsx.mini.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // la page : d'abord le réseau (version à jour), sinon la copie hors ligne
  if(r.mode==='navigate'||(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))){
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cl=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cl));}return res;})
      .catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(res=>{
    if(res.ok&&u.origin===location.origin){const cl=res.clone();caches.open(CACHE).then(x=>x.put(r,cl));}
    return res;})));
});
