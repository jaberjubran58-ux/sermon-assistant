/* © 2026 مساعد بناء العظات — Gado · S.R.S · فكرة Samuel Samaan. المحتوى الأصلي محمي ولا يجوز نسخه أو إعادة نشره دون إذن؛ المصادر الحرة بتراخيصها (LICENSE.txt). */
const CACHE="sermon-assistant-v46";
const OFFLINE_DATA="sermon-offline-data", OFFLINE_IMG="sermon-offline-images";
const CORE=["./","index.html","guard.js","LICENSE.txt","app.js","v8.js","bigdata.js","orig.js","chapter.js","compare.js","integrate.js","ui.js","ai.js","features.js","screens.js","data.js","study.js","lexicon.js","extra.js","commentaries.js","topics2.js","bank.js","bank768.js","literal-commentaries.js","manifest.webmanifest","icon-192.png","icon-512.png","logo.png","favicon.png","apple-touch-icon.png","bible/books.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
 await Promise.all(CORE.map(async u=>{try{const r=await fetch(u,{cache:"reload"});if(r&&r.ok)await c.put(u,r);}catch(_){}}));
}).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==OFFLINE_DATA&&k!==OFFLINE_IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const url=new URL(e.request.url);
 const isImage=url.hostname.endsWith("wikimedia.org");
 const isData=url.pathname.includes("/bible/")||url.pathname.includes("/xrefs/")||
  url.pathname.includes("/orig/")||url.pathname.includes("/kjv/")||
  url.pathname.endsWith("/topics-nave.json")||url.pathname.endsWith("/topics-nave-meta.json")||
  url.pathname.endsWith("/lexicon-strong.json")||url.pathname.endsWith("/lexicon-strong-meta.json")||
  url.pathname.endsWith("/chapter-places.json")||url.pathname.endsWith("/chapter-places-meta.json")||
  url.pathname.endsWith("/chapter-images.json")||url.pathname.endsWith("/chrono.json")||
  url.pathname.endsWith("/variants.json");
 e.respondWith((async()=>{
  const hit=await caches.match(e.request);
  if(hit&&(isImage||isData))return hit;
  try{
   const core=!isImage&&!isData&&url.origin===self.location.origin;
   const r=await fetch(e.request,core?{cache:"no-cache"}:undefined);
   if(r&&(r.ok||r.type==="opaque")){
    const copy=r.clone();
    const target=isImage?OFFLINE_IMG:(isData?OFFLINE_DATA:CACHE);
    caches.open(target).then(c=>c.put(e.request,copy)).catch(()=>{});
   }
   return r;
  }catch(err){
   if(hit)return hit;
   if(e.request.mode==="navigate"){const idx=await caches.match("index.html");if(idx)return idx;}
   throw err;
  }
 })());
});
