/* Service worker do Atlas dos Mundos e da Árvore da Vida: guarda os apps para abrirem rápido e sem internet.
   Núcleo enxuto na instalação (Atlas, Árvore, scripts comuns e ícones); cada app e imagem fica guardado
   quando a pessoa o abre, com limite de itens para não ocupar o celular (jan/2027, "mais leve").
   Páginas: rede primeiro (6 s), guardado se não houver rede. Imagens, scripts e fontes: guardado primeiro,
   atualizado em segundo plano. As chamadas ao tutor (/api/) nunca passam pelo guardado.
   Gerado por gera_sw.py (notas da tarefa); para mudar o núcleo, edite o gerador. */
const VERSAO="7c5f585db9";
const CORE="arvore-core-"+VERSAO;
const RUN="arvore-run-v1";
const MAX_RUN=260;
const LISTA=[
"/",
"/atlas-dos-mundos",
"/atlas.html",
"/hub.html",
"/hub2d.html",
"/manifest.json",
"/atlas/manifest.json",
"/atlas/ceu/noite.webp",
"/atlas/fundo.webp",
"/hub-art/fundo-pintura.jpg",
"/privacidade.html",
"/conta/conta.js?v=2",
"/atlas/icone-192.png",
"/atlas/apple-touch-icon.png",
"/arvore/instalar.js?v=2",
"/atlas/rastro.js?v=8",
"/atlas/poeira.js?v=8",
"/atlas/atlas-vivo.js?v=24",
"/atlas/obra.js?v=2",
"/atlas/ambiente.js?v=5",
"/atlas/tempo.js?v=4",
"/arvore/areia.js",
"/atlas/mapa.js?v=8",
"/arvore/notas.js?v=6",
"/arvore/leitura.js?v=2",
"/hub-art/relevo.webp?v=v2026.12.17-b",
"/arvore/fio.js?v=3",
"/arvore/raizes.js",
"/arvore/boasvindas.js?v=2",
"/arvore/som-mundo.js?v=2"
];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CORE).then(c=>Promise.all(LISTA.map(u=>fetch(u,{cache:"reload"}).then(r=>{if(r.ok)return c.put(u,limpa(r));}).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("arvore-core-")&&k!==CORE).map(k=>caches.delete(k)))).then(apara).then(()=>self.clients.claim()));
});
function limpa(r){return r.redirected?new Response(r.body,{status:r.status,statusText:r.statusText,headers:r.headers}):r;}
let aparando=null;
function apara(){if(aparando)return aparando;aparando=caches.open(RUN).then(async c=>{const ks=await c.keys();const sobra=ks.length-MAX_RUN;
  for(let i=0;i<sobra;i++)await c.delete(ks[i]);}).catch(()=>{}).then(()=>{aparando=null;});return aparando;}
let nPut=0;
async function guarda(chave,r){const c=await caches.open(RUN);await c.put(chave,r);if(++nPut%25===0)apara();}
function offline(){return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sem internet</title><body style="background:#07061a;color:#ece0c8;font:18px Georgia,serif;text-align:center;padding:60px 24px"><p style="font-size:30px;color:#f0d58a">⟡</p><p>Esta página ainda não foi guardada no aparelho e precisa de internet.</p><p>As páginas que você já abriu continuam aqui.</p><p><a style="color:#f0d58a" href="/atlas-dos-mundos">Voltar ao Atlas</a> &middot; <a style="color:#f0d58a" href="/hub.html">Voltar à Árvore</a></p>',{headers:{"content-type":"text/html; charset=utf-8"}});}
async function deCache(req,ign){const r=await caches.match(req,{ignoreSearch:!!ign});return r;}
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET"||req.headers.has("range")||/\.(mp4|mp3|m4a|ogg|webm)(\?|$)/.test(req.url))return;
  const url=new URL(req.url);
  if(url.origin===location.origin&&(url.pathname.startsWith("/api/")||url.pathname.startsWith("/_vercel/")))return;
  if(req.mode==="navigate"){
    e.respondWith((async()=>{
      try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
        const r=await fetch(req,{signal:ctl.signal});clearTimeout(t);
        if(r.ok)e.waitUntil(guarda(url.pathname==="/"?"/":url.pathname,limpa(r.clone())));return r;}
      catch(err){return (await caches.match(url.pathname==="/"?"/":url.pathname,{ignoreSearch:true}))||(await deCache(req,true))||(url.pathname==="/"?(await caches.match("/atlas-dos-mundos"))||(await caches.match("/hub.html")):null)||offline();}
    })());return;
  }
  const mesma=url.origin===location.origin,fonte=/(^|\.)jsdelivr\.net$|fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(!mesma&&!fonte)return;
  e.respondWith((async()=>{
    const guardado=await deCache(req,false)||(mesma&&!/\.js$/.test(url.pathname)?await deCache(req,true):null);
    const rede=fetch(req).then(r=>{if(r&&(r.ok||r.type==="opaque")){const g=guarda(req,r.clone()).catch(()=>{});try{e.waitUntil(g);}catch(x){}}return r;}).catch(()=>null);
    if(guardado){e.waitUntil(rede);return guardado;}
    const r=await rede;return r||new Response("",{status:504});
  })());
});
