/* História em Cenas: guarda o app para abrir sem internet (só no domínio próprio). */
const V="cenas-25";
const LISTA=["/historia-em-cenas","/historia/sapiens.js?v=3","/historia/sapiens-anim.js?v=2","/historia.html","/historia/cenas.js?v=3","/historia/anim.js?v=2","/historia/lugares.js?v=2","/historia/profundo.js?v=1","/historia/aprofundar.js?v=1","/historia/aprofundar2.js?v=1","/historia/sapiens-aprofundar2.js?v=1","/historia/sapiens-aprofundar.js?v=2","/historia/viagem.js?v=9","/historia/escala.js?v=3","/historia/mundo.js?v=3","/historia/sapiens-profundo.js?v=1","/historia/cronicas.js?v=1","/historia/cronicas-anim.js?v=2","/cronicas-art/fundo.webp?v=2","/historia/manifest.json","/historia/icone-192.png","/historia/icone-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(LISTA.map(u=>fetch(u,{cache:"reload"}).then(r=>{if(r.ok)return c.put(u,r);}).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="cenas-run").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET"||new URL(req.url).origin!==location.origin||req.url.includes("/api/")||req.url.includes("/_vercel/")||req.headers.has("range")||/\.mp4(\?|$)/.test(req.url))return;
  if(req.mode==="navigate"){e.respondWith(fetch(req).catch(async()=>(await caches.match("/historia-em-cenas"))||(await caches.match("/historia.html"))||Response.error()));return;}
  e.respondWith((async()=>{const hit=await caches.match(req);const rede=fetch(req).then(async r=>{if(r&&r.ok){const c=await caches.open("cenas-run");c.put(req,r.clone());}return r;}).catch(()=>null);return hit||(await rede)||Response.error();})());
});
