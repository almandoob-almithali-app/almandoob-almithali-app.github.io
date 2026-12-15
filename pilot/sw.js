// غلاف فقط: لا تُخزَّن أي بيانات شركة/مندوب؛ الشبكة أولًا دائمًا.
const CACHE='almandoob-pilot-shell-v28-r4';
const PILOT_STALE=new Set(['almandoob-shell-v28']);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./manifest.webmanifest','./icon.svg'])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>PILOT_STALE.has(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 const scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 e.respondWith((async()=>{
  let response;
  try{response=await fetch(e.request);}
  catch{
   try{return (await (await caches.open(CACHE)).match(e.request))||Response.error();}
   catch{return Response.error();}
  }
  if(response.ok&&/\.(js|css|png|webmanifest)$/.test(u.pathname)){
   try{await (await caches.open(CACHE)).put(e.request,response.clone());}catch{}
  }
  return response;
 })());
});
