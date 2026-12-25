/* Service worker da Árvore da Vida: guarda os apps deste endereço para abrirem sem internet.
   Páginas: rede primeiro, guardado se não houver rede. Imagens, scripts e fontes: guardado primeiro,
   atualizado em segundo plano. As chamadas ao tutor (/api/) nunca passam pelo guardado. */
const VERSAO="f741c03de1";
const CORE="arvore-core-"+VERSAO;
const RUN="arvore-run-v1";
const LISTA=[
"/",
"/manifest.json",
"/arvore/fio.js",
"/arvore/areia.js",
"/arvore/icone-192.png",
"/arvore/icone-512.png",
"/arvore/icone-180.png",
"/hub.html",
"/hub-art/arvore14.jpg?v=v2026.12.17-b",
"/hub-art/relevo.jpg?v=v2026.12.17-b",
"/hub2d.html",
"/arvore/raizes.js",
"/arvore/boasvindas.js",
"/hub-art/fundo-pintura.jpg",
"/perfil.html",
"/conta/conta.js?v=1",
"/caderno.html",
"/caderno/caderno.js?v=5",
"/caderno/capa.webp",
"/arvore/notas.js?v=5",
"/privacidade.html",
"/hub.html?apresentacao=1",
"/index.html",
"/jardim.html",
"/arvore/jardim-vivo.js",
"/cartas.html",
"/arvore/partilha-img.js?v=2",
"/sonhos.html",
"/mensagem.html",
"/caminho.html",
"/instrumentos.html",
"/filosofia.html",
"/historia.html",
"/mitologia.html",
"/estudo/mitos-dados.js?v=3",
"/estudo/mitos-livro.js?v=2",
"/estudo/mitos-livro-2.js?v=1",
"/estudo/mitos-livro-3.js?v=1",
"/estudo/mitos-livro-4.js?v=1",
"/estudo/mitos-livro-5.js?v=1",
"/estudo/mitos-mais.js?v=1",
"/estudo/estudo.js?v=7",
"/arvore/poeira.js?v=3",
"/xamanismo.html",
"/estudo/xamanismo-dados.js?v=1",
"/estudo/xamanismo-mais.js?v=1",
"/estudo/xamanismo-temas.js?v=1",
"/estudo/estudo.js?v=9",
"/contato.html",
"/estudo/contato-dados.js?v=3",
"/estudo/contato-mais.js?v=1",
"/estudo/contato-temas.js?v=1",
"/geometria.html",
"/estudo/geometria-dados.js?v=3",
"/estudo/geometria-mais.js?v=1",
"/estudo/geometria-temas.js?v=1",
"/estudo/geometria-telas.js?v=1",
"/ocultismo.html",
"/estudo/ocultismo-dados.js?v=2",
"/estudo/ocultismo-mais.js?v=1",
"/estudo/ocultismo-temas.js?v=1",
"/estudo/ocultismo-telas.js?v=4",
"/estudo/ocultismo-autores.js?v=2",
"/anjos.html",
"/estudo/anjos-dados.js?v=3",
"/estudo/anjos-mais.js?v=1",
"/estudo/anjos-temas.js?v=1",
"/estudo/anjos-telas.js?v=3",
"/fraternidade.html",
"/estudo/fraternidade-dados.js?v=3",
"/estudo/fraternidade-mais.js?v=1",
"/estudo/fraternidade-temas.js?v=1",
"/estudo/fraternidade-telas.js?v=2",
"/gita.html",
"/estudo/gita-dados.js?v=3",
"/estudo/gita-mais.js?v=1",
"/estudo/gita-temas.js?v=1",
"/estudo/gita-telas.js?v=2",
"/budismo.html",
"/estudo/budismo-dados.js?v=3",
"/estudo/budismo-mais.js?v=1",
"/estudo/budismo-temas.js?v=1",
"/estudo/budismo-telas.js?v=2",
"/constelacao.html",
"/cartas-sistemicas.js",
"/mesa.html",
"/mesa-raizes.html",
"/ervas.html",
"/tapecaria.html",
"/umbanda.html",
"/estudo/umbanda-dados.js?v=3",
"/estudo/umbanda-mais.js?v=1",
"/estudo/umbanda-temas.js?v=2",
"/estudo/pemba.js?v=2",
"/espiritismo.html",
"/estudo/espiritismo-dados.js?v=1",
"/estudo/espiritismo-mais.js?v=1",
"/estudo/espiritismo-temas.js?v=1",
"/animais.html",
"/ayahuasca.html"
];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CORE).then(c=>Promise.all(LISTA.map(u=>fetch(u,{cache:"reload"}).then(r=>{if(r.ok)return c.put(u,r);}).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("arvore-core-")&&k!==CORE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
function offline(){return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sem internet</title><body style="background:#07061a;color:#ece0c8;font:18px Georgia,serif;text-align:center;padding:60px 24px"><p style="font-size:30px;color:#f0d58a">⟡</p><p>Esta página ainda não foi guardada no aparelho e precisa de internet.</p><p><a style="color:#f0d58a" href="/hub.html">Voltar à Árvore</a></p>',{headers:{"content-type":"text/html; charset=utf-8"}});}
async function deCache(req,ign){const r=await caches.match(req,{ignoreSearch:!!ign});return r;}
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET"||req.headers.has("range")||/\.mp4(\?|$)/.test(req.url))return;
  const url=new URL(req.url);
  if(url.origin===location.origin&&(url.pathname.startsWith("/api/")||url.pathname.startsWith("/_vercel/")))return;
  if(req.mode==="navigate"){
    e.respondWith((async()=>{
      try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
        const r=await fetch(req,{signal:ctl.signal});clearTimeout(t);
        if(r.ok){const c=await caches.open(RUN);c.put(url.pathname==="/"?"/":url.pathname,r.clone());}return r;}
      catch(err){return (await caches.match(url.pathname==="/"?"/":url.pathname,{ignoreSearch:true}))||(await deCache(req,true))||offline();}
    })());return;
  }
  const mesma=url.origin===location.origin,fonte=/(^|\.)jsdelivr\.net$|fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(!mesma&&!fonte)return;
  e.respondWith((async()=>{
    const guardado=await deCache(req,false)||(mesma&&!/\.js$/.test(url.pathname)?await deCache(req,true):null);
    const rede=fetch(req).then(async r=>{if(r&&(r.ok||r.type==="opaque")){const c=await caches.open(RUN);c.put(req,r.clone());}return r;}).catch(()=>null);
    if(guardado){e.waitUntil(rede);return guardado;}
    const r=await rede;return r||new Response("",{status:504});
  })());
});
