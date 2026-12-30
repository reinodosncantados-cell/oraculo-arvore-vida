/* Atlas dos Mundos como obra só (dez/2026, pedido dele: "todas"):
   1. uma pergunta que atravessa os mundos (carta, mito, animal e tradição numa leitura só, sem IA, pelo índice da busca);
   2. abrir e fechar o dia (ritual curto pela hora, sem contagem de dias);
   5. o céu das festas (luas, estações do hemisfério sul e datas de tradição, com uma prática e a porta do mundo).
   Tudo opcional e discreto; o que a pessoa escreve fica só no aparelho, no Caderno. */
(function(){
"use strict";
var V=window.ATLAS_VIVO;if(!V)return;
var esc=V.esc,norm=V.norm;
var LS=null;try{LS=localStorage;}catch(e){}
function hojeBR(){var d=new Date(Date.now()-3*3600e3);return {a:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),h:d.getUTCHours(),t:Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())};}
var H=hojeBR();
function nota(titulo,texto,trecho){if(!LS)return false;var id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),ag=Date.now();
 try{LS.setItem("caderno_n_"+id,JSON.stringify({v:1,id:id,criada:ag,atual:ag,tipo:trecho?"trecho":"livre",folha:"pautada",
  trecho:trecho?{txt:trecho,app:"Atlas dos Mundos",url:location.origin+"/atlas-dos-mundos",antes:"",depois:""}:null,texto:(titulo?titulo+"\n":"")+(texto||""),tracos:[],alt:900}));return true;}catch(e){return false;}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}

var css=document.createElement("style");
css.textContent=
".obra-bts{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:10px auto 0}"+
".obra-bt{border:1px solid var(--linha);background:rgb(var(--vidro-rgb) / .62);color:var(--pergaminho);border-radius:999px;padding:7px 14px;font:italic 15px 'EB Garamond',Georgia,serif;cursor:pointer;min-height:36px}"+
".obra-bt.forte{border-color:rgba(255,220,150,.7);color:var(--ouro-vivo)}"+
".obra-painel{margin:12px auto 0;max-width:520px;padding:16px;border-radius:18px;background:rgb(var(--vidro-rgb) / .9);border:1px solid rgba(255,220,150,.5);text-align:left;box-shadow:0 10px 30px rgba(0,0,0,.4)}"+
".obra-painel[hidden]{display:none}.obra-painel h3{font:600 15px 'Cinzel',serif;letter-spacing:1.5px;color:var(--ouro-vivo);margin-bottom:6px}"+
".obra-painel p{font-size:16.5px;line-height:1.45;color:var(--pergaminho);margin:6px 0}.obra-painel .fosco{color:var(--pergaminho-fosco);font-size:15px;font-style:italic}"+
".obra-painel textarea,.obra-painel input{width:100%;margin-top:6px;padding:10px 12px;border-radius:12px;border:1px solid var(--linha);background:rgba(0,0,0,.35);color:var(--pergaminho);font:17px 'EB Garamond',Georgia,serif}"+
".obra-painel textarea{min-height:84px;resize:vertical}"+
".obra-acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.obra-acoes button,.obra-acoes a{border:1px solid var(--linha);background:rgba(255,255,255,.05);color:var(--pergaminho);border-radius:999px;padding:8px 15px;font:600 13px 'Cinzel',serif;letter-spacing:1px;cursor:pointer;text-decoration:none}"+
".obra-acoes .cheio{background:linear-gradient(180deg,#f6d98f,#c9963f);color:#2a1a05;border-color:transparent}"+
".pm-cartas{display:grid;gap:8px;margin-top:10px}.pm-carta{display:grid;grid-template-columns:40px 1fr;gap:10px;align-items:start;padding:10px 12px;border-radius:14px;border:1px solid var(--linha);background:rgba(255,255,255,.04);text-decoration:none;color:var(--pergaminho)}"+
".pm-carta .sig{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(233,199,123,.6);color:var(--ouro-vivo)}"+
".pm-carta small{display:block;font:600 10.5px 'Cinzel',serif;letter-spacing:2px;text-transform:uppercase;color:var(--ouro)}.pm-carta b{display:block;font:600 16px 'Cinzel',serif;margin:2px 0}.pm-carta span.t{display:block;font-size:15.5px;color:var(--pergaminho-fosco);line-height:1.35}"+
".resp-anel{width:120px;height:120px;margin:12px auto;border-radius:50%;border:2px solid rgba(255,220,150,.7);box-shadow:0 0 30px rgba(233,199,123,.35);transform:scale(.6);transition:transform 4s ease-in-out}"+
".resp-anel.cheio{transform:scale(1)}"+
".festa{text-align:center;font-style:italic;font-size:14.5px;color:var(--pergaminho);max-width:460px;margin:8px auto 0;padding:7px 12px;border-radius:12px;background:rgb(var(--vidro-rgb) / .62);text-shadow:0 1px 4px #000}"+
".festa a{color:var(--ouro-vivo)}.festa small{display:block;opacity:.75;font-size:12.5px;margin-top:2px}";
document.head.appendChild(css);

/* ---------- 1. uma pergunta que atravessa os mundos ---------- */
var guia=document.getElementById("guia");
var bts=document.createElement("div");bts.className="obra-bts";
if(guia)guia.insertAdjacentElement("afterend",bts);
var painel=document.createElement("section");painel.className="obra-painel";painel.hidden=true;painel.setAttribute("aria-live","polite");
bts.insertAdjacentElement("afterend",painel);
function abre(html){painel.innerHTML=html;painel.hidden=false;painel.scrollIntoView({block:"nearest",behavior:"smooth"});}
function fecha(){painel.hidden=true;painel.innerHTML="";}
var bP=document.createElement("button");bP.type="button";bP.className="obra-bt forte";bP.textContent="✦ Uma pergunta aos mundos";bts.appendChild(bP);
bP.addEventListener("click",function(){
 abre('<h3>Uma pergunta aos mundos</h3><p class="fosco">Escreva o que você quer entender. Uma carta, um mito, um animal e uma tradição respondem juntos.</p>'+
  '<textarea id="pm-q" maxlength="400" placeholder="por exemplo: como recomeçar depois de uma perda?"></textarea>'+
  '<div class="obra-acoes"><button type="button" class="cheio" id="pm-ir">Perguntar</button><button type="button" id="pm-fecha">Fechar</button></div><div id="pm-r"></div>');
 var q=document.getElementById("pm-q");q.focus();
 document.getElementById("pm-fecha").onclick=fecha;
 document.getElementById("pm-ir").onclick=function(){var t=q.value.trim();if(t.length<3){q.focus();return;}document.getElementById("pm-r").innerHTML='<p class="fosco">Os mundos escutam…</p>';V.carregaIdx(function(){responde(t);});};
});
var GRUPOS=[
 {id:"carta",nome:"A carta",sig:"❖",ok:function(e){return e.m==="arvore"&&/Tarô/.test(e.k);}},
 {id:"mito",nome:"O mito",sig:"⚚",ok:function(e){return e.m==="mitos"&&!/^Mitologia Grega · Bulfinch, capítulo \d+$/.test(e.k);}},
 {id:"animal",nome:"O animal",sig:"✵",ok:function(e){return e.m==="animais";}},
 {id:"trad",nome:"A tradição",sig:"✣",ok:function(e){return e.m==="tradicoes"&&!/Glossário|módulo do curso/.test(e.k);}}];
var VAZIAS=" a o e de da do das dos que como para por com sem um uma em no na nos nas meu minha eu me se mais quando onde qual quais porque por que nao ao aos as os ser estar ter isso isto ".split(" ");
function palavras(t){return norm(t).split(" ").filter(function(w){return w.length>2&&VAZIAS.indexOf(w)<0;});}
function escolhe(g,ws,semente){var I=V.idx()||[],cands=I.filter(g.ok);if(!cands.length)return null;var best=null,bs=0;
 cands.forEach(function(e){var s=0;ws.forEach(function(w){if(e.n.indexOf(" "+w)>=0)s+=6;else if(e.x.indexOf(" "+w)>=0)s+=2;});if(s>bs){bs=s;best=e;}});
 return best||cands[semente%cands.length];}
function limpa(s){return String(s||"").replace(/…$/,"").replace(/\s+/g," ").trim();}
function responde(t){
 var ws=palavras(t),sem=hash(norm(t)+"|"+H.t),achados=GRUPOS.map(function(g,i){return {g:g,e:escolhe(g,ws,sem+i*7919)};}).filter(function(x){return x.e;});
 if(!achados.length){document.getElementById("pm-r").innerHTML='<p class="fosco">Não consegui ouvir os mundos agora. Tente de novo em instantes.</p>';return;}
 var por={};achados.forEach(function(a){por[a.g.id]=a.e;});
 var frases=[];
 if(por.carta)frases.push("A carta "+por.carta.t+" fala de "+limpa(por.carta.s).split(".")[0].replace(/[,;:]+\s*$/,"").toLowerCase()+".");
 if(por.mito)frases.push("No mito, "+por.mito.t+" lembra que a sua questão já foi vivida antes, por outros, em outra forma.");
 if(por.animal)frases.push("O animal "+por.animal.t+" traz "+limpa(por.animal.s).replace(/^[^:]*:\s*/,"").toLowerCase()+".");
 if(por.trad)frases.push("E no curso de "+por.trad.k.split(" · ")[0]+", o tema \u201c"+por.trad.t.replace(/[.:;,]+$/,"")+"\u201d mostra como uma tradição inteira atravessou a mesma pergunta.");
 frases.push("Leia as quatro juntas. O que se repete entre elas é o que pede a sua atenção agora.");
 var leitura=frases.join(" ");
 var h='<p style="margin-top:12px">'+esc(leitura)+'</p><div class="pm-cartas">'+achados.map(function(a){
  return '<a class="pm-carta" href="'+esc(V.linkIdx(a.e))+'" data-mundo="'+esc(a.e.m==="mitos"?"mitos":a.e.m)+'"><span class="sig">'+a.g.sig+'</span><span><small>'+esc(a.g.nome)+' · '+esc(a.e.k.split(" · ")[0])+'</small><b>'+esc(a.e.t)+'</b><span class="t">'+esc(limpa(a.e.s))+'</span></span></a>';}).join("")+'</div>'+
  '<div class="obra-acoes"><button type="button" id="pm-guarda">Guardar no Caderno</button><button type="button" id="pm-outra">Outra pergunta</button></div>';
 document.getElementById("pm-r").innerHTML=h;
 document.getElementById("pm-guarda").onclick=function(){var ok=nota("Pergunta aos mundos: "+t,"",leitura);this.textContent=ok?"Guardado no Caderno ✓":"Não consegui guardar";this.disabled=true;};
 document.getElementById("pm-outra").onclick=function(){var q=document.getElementById("pm-q");q.value="";document.getElementById("pm-r").innerHTML="";q.focus();};
}

/* ---------- 2. abrir e fechar o dia ---------- */
var manha=H.h>=4&&H.h<12,noite=H.h>=18||H.h<4;
function respira(alvo,vezes,fim){var n=0,a=document.createElement("div");a.className="resp-anel";var tx=document.createElement("p");tx.className="fosco";tx.style.textAlign="center";
 alvo.appendChild(a);alvo.appendChild(tx);
 (function ciclo(){if(n>=vezes){tx.textContent="Pronto.";fim&&fim();return;}n++;tx.textContent="Inspire… ("+n+" de "+vezes+")";a.classList.add("cheio");
  setTimeout(function(){tx.textContent="Solte o ar…";a.classList.remove("cheio");setTimeout(ciclo,4000);},4000);})();}
function diaNum(){return Math.floor(H.t/864e5);}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function arcanoDo(n){var p=[];for(var i=0;i<22;i++)p.push(i);var r=rng(Math.floor(n/22)*7919+20261212);for(var k=21;k>0;k--){var j=Math.floor(r()*(k+1));var x=p[k];p[k]=p[j];p[j]=x;}return p[n%22];}
function abrirDia(){
 abre('<h3>☀ Abrir o dia</h3><p class="fosco">Três respirações, a carta do dia e uma intenção. Leva poucos minutos.</p><div id="ad"></div><div class="obra-acoes"><button type="button" id="ad-pula">Pular a respiração</button><button type="button" id="ad-fecha">Fechar</button></div>');
 document.getElementById("ad-fecha").onclick=fecha;var box=document.getElementById("ad"),feito=false;
 function carta(){if(feito)return;feito=true;var pb=document.getElementById("ad-pula");if(pb)pb.remove();
  fetch("/atlas/arcanos-dia.json?v=1").then(function(r){return r.json();}).then(function(A){var a=A[arcanoDo(diaNum())];
   box.innerHTML='<p><b style="font-family:Cinzel,serif;color:var(--ouro-vivo)">'+esc(a.n)+'</b>. '+esc(a.c)+'</p><p class="fosco">'+esc(a.pr)+'</p>'+
    '<label class="fosco" for="ad-int">Sua intenção para hoje</label><input id="ad-int" maxlength="200" placeholder="em poucas palavras">'+
    '<div class="obra-acoes"><button type="button" class="cheio" id="ad-ok">Guardar a intenção</button><a href="/mensagem.html">Ler a carta inteira ↗</a></div>';
   document.getElementById("ad-ok").onclick=function(){var v=document.getElementById("ad-int").value.trim();if(!v){document.getElementById("ad-int").focus();return;}
    var ok=nota("Intenção do dia "+H.d+"/"+H.m,"Carta: "+a.n+"\n"+v);this.textContent=ok?"Guardada no Caderno ✓":"Não consegui guardar";this.disabled=true;};
  }).catch(function(){box.innerHTML='<p class="fosco">A carta não carregou agora. <a href="/mensagem.html">Abrir a Mensagem do Dia ↗</a></p>';});}
 respira(box,3,function(){setTimeout(function(){box.innerHTML="";carta();},600);});
 document.getElementById("ad-pula").onclick=function(){box.innerHTML="";carta();};
}
function carregaContos(cb){if(window.CONTOS)return cb(window.CONTOS);var s=document.createElement("script");s.src="/contos/textos.js?v=3";s.onload=function(){cb(window.CONTOS||null);};s.onerror=function(){cb(null);};document.head.appendChild(s);}
function fecharDia(){
 abre('<h3>☾ Fechar o dia</h3><p class="fosco">O conto de hoje, uma linha sobre o dia e o que você agradece.</p><div id="fd"><p class="fosco">…</p></div><div class="obra-acoes"><button type="button" id="fd-fecha">Fechar</button></div>');
 document.getElementById("fd-fecha").onclick=fecha;var box=document.getElementById("fd");
 carregaContos(function(C){var T=C&&C.textos||[],conto="";
  if(T.length){var p=(C.inicio||"2026-12-27").split("-"),ini=Date.UTC(+p[0],+p[1]-1,+p[2]),n=Math.floor((H.t-ini)/864e5),t=T[((n%T.length)+T.length)%T.length];
   conto='<p><b style="font-family:Cinzel,serif;color:var(--ouro-vivo)">'+esc(t.titulo)+'</b></p><p class="fosco">'+esc(String((t.paragrafos||[])[0]||"").slice(0,260))+'…</p><div class="obra-acoes"><a href="/contos.html">Ler o conto ↗</a></div>';}
  box.innerHTML=conto+'<label class="fosco" for="fd-l">Uma linha sobre o seu dia</label><input id="fd-l" maxlength="240">'+
   '<label class="fosco" for="fd-g">O que você agradece</label><input id="fd-g" maxlength="240">'+
   '<div class="obra-acoes"><button type="button" class="cheio" id="fd-ok">Guardar e respirar</button></div><div id="fd-r"></div>';
  document.getElementById("fd-ok").onclick=function(){var l=document.getElementById("fd-l").value.trim(),g=document.getElementById("fd-g").value.trim();
   if(l||g)nota("O dia "+H.d+"/"+H.m,(l?l+"\n":"")+(g?"Agradeço: "+g:""));this.disabled=true;this.textContent=(l||g)?"Guardado no Caderno ✓":"Sem nada para guardar";
   respira(document.getElementById("fd-r"),3,function(){var r=document.getElementById("fd-r");if(r)r.insertAdjacentHTML("beforeend",'<p class="fosco" style="text-align:center">Boa noite.</p>');});};
 });
}
if(manha||noite){var bD=document.createElement("button");bD.type="button";bD.className="obra-bt";bD.textContent=manha?"☀ Abrir o dia":"☾ Fechar o dia";bD.addEventListener("click",manha?abrirDia:fecharDia);bts.appendChild(bD);}

/* ---------- 5. o céu das festas ---------- */
/* Estações: datas no horário de Brasília, pelo Serviço Nacional de Meteorologia dos EUA (weather.gov, tabela de estações 2027).
   Datas de terreiro: tradição viva, que varia de casa para casa. */
var FESTAS=[
 {m:2,d:2,t:"Dia de Iemanjá",p:"Em muitas casas de Umbanda e Candomblé, dia de levar flores e pedidos ao mar.",ir:"/umbanda.html",l:"Gira de Luz",nota:"tradição de terreiro, varia de casa para casa"},
 {m:4,d:18,t:"O Livro dos Espíritos faz aniversário",p:"Kardec o publicou em 18 de abril de 1857.",ir:"/espiritismo.html",l:"Luz da Razão"},
 {m:4,d:23,t:"Dia de Ogum",p:"Em muitas casas, Ogum é festejado neste dia, no sincretismo com São Jorge.",ir:"/umbanda.html",l:"Gira de Luz",nota:"tradição de terreiro, varia de casa para casa"},
 {m:5,d:13,t:"Dia dos Pretos Velhos",p:"Em muitas casas de Umbanda, a data lembra a Abolição e os Pretos Velhos.",ir:"/umbanda.html",l:"Gira de Luz",nota:"tradição de terreiro, varia de casa para casa"},
 {m:9,d:27,t:"Dia de Cosme e Damião",p:"Em muitas casas, dia dos Erês, a linha das crianças.",ir:"/umbanda.html",l:"Gira de Luz",nota:"tradição de terreiro, varia de casa para casa"},
 {m:11,d:15,t:"Dia da Umbanda",p:"A data lembra o marco de 15 de novembro de 1908.",ir:"/umbanda.html",l:"Gira de Luz"},
 {a:2027,m:3,d:20,t:"Equinócio de outono",p:"Dia e noite quase iguais. Bom dia para soltar o que já cumpriu o seu ciclo.",ir:"/jardim.html",l:"Plante sua Dor"},
 {a:2027,m:6,d:21,t:"Solstício de inverno",p:"A noite mais longa do ano no Sul. Bom dia para o silêncio e o recolhimento.",ir:"/animais.html",l:"Animais do Poder"},
 {a:2027,m:9,d:23,t:"Equinócio de primavera",p:"A luz volta a crescer. Bom dia para plantar uma intenção.",ir:"/mensagem.html",l:"Mensagem do Dia"},
 {a:2027,m:12,d:21,t:"Solstício de verão",p:"O dia mais longo do ano no Sul. Bom dia para agradecer o que floresceu.",ir:"/jardim.html",l:"Plante sua Dor"}];
function luaHoje(){var ref=Date.UTC(2000,0,6,18,14),P=29.530588853,meio=H.t+15*3600e3,f=(((meio-ref)/864e5)%P+P)%P;
 if(f<0.75||f>P-0.75)return {t:"Lua nova",p:"Bom dia para uma intenção nova, em poucas palavras.",ir:"/mensagem.html",l:"Mensagem do Dia"};
 if(Math.abs(f-P/2)<0.75)return {t:"Lua cheia",p:"Bom dia para soltar o que pesa.",ir:"/jardim.html",l:"Plante sua Dor"};return null;}
function festaDe(t0){var d=new Date(t0),a=d.getUTCFullYear(),m=d.getUTCMonth()+1,dd=d.getUTCDate();
 for(var i=0;i<FESTAS.length;i++){var f=FESTAS[i];if(f.m===m&&f.d===dd&&(!f.a||f.a===a))return f;}return null;}
function ceuFestas(){var leg=document.querySelector(".ceu-legenda");if(!leg)return;
 var f=festaDe(H.t)||luaHoje(),prox=null;
 if(!f){for(var k=1;k<=7;k++){var g=festaDe(H.t+k*864e5);if(g){prox={f:g,k:k};break;}}}
 if(!f&&!prox)return;
 var p=document.createElement("p");p.className="festa";
 if(f)p.innerHTML="✦ Hoje, "+esc(f.t)+". "+esc(f.p)+' <a href="'+esc(f.ir)+'">'+esc(f.l)+" ↗</a>"+(f.nota?"<small>"+esc(f.nota)+"</small>":"");
 else p.innerHTML="✦ Em "+(prox.k===1?"um dia":prox.k+" dias")+": "+esc(prox.f.t)+'. <a href="'+esc(prox.f.ir)+'">'+esc(prox.f.l)+" ↗</a>";
 leg.parentNode.insertBefore(p,leg);}
try{ceuFestas();}catch(e){}
window.ATLAS_OBRA={festaDe:festaDe,luaHoje:luaHoje,responde:responde};
})();
