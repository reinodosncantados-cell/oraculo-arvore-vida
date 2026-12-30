/* Atlas dos Mundos: o rastro.
   Em cada mundo e curso, guarda o último ponto aberto (a sequência de telas tocadas),
   para o Atlas mostrar "continuar de onde parou" e acender os mundos já visitados.
   Abre também um ponto pedido pelo guia do Atlas (?ir=Tela|Subtela) ou retoma o último (?retomar=1).
   Fica no navegador, na chave atlas_rastro_v1; com a conta única, a cópia segue para a conta como as demais.
   Entre o endereço principal e o do Atlas, o rastro viaja no próprio link de volta (#rastro=...). */
(function(){
"use strict";
if(window.__RASTRO)return;window.__RASTRO=1;
var K="atlas_rastro_v1";
var LS=null;try{LS=window.localStorage;}catch(e){}
if(!LS)return;
var ATLAS=/^atlas-?dos-?mundos\.vercel\.app$/;
var noAtlas=ATLAS.test(location.hostname);
var BASE="https://atlasdosmundos.vercel.app";

/* página -> id do rastro (o Atlas sabe a que mundo cada id pertence) */
var PAG={"historia-em-cenas":"historia","filosofia-em-cenas":"historia","persuasao":"persuasao","diario-do-casal":"diario","casal":"diario",
 "mitologia":"mitos","constelacao":"constelacao","mesa":"mesa","ayahuasca":"circulo","instrumentos":"instrumentos","licao":"licao","caderno":"caderno","livros":"biblioteca",
 "hub":"arvore","hub2d":"arvore","jardim":"jardim","sonhos":"sonhos","mensagem":"mensagem","ervas":"ervas","caminho":"caminho",
 "animais":"animais","tapecaria":"tapecaria","cartas":"cartas",
 "umbanda":"umbanda","espiritismo":"espiritismo","xamanismo":"xamanismo","contato":"contato","geometria":"geometria",
 "ocultismo":"ocultismo","anjos":"anjos","fraternidade":"fraternidade","gita":"gita","budismo":"budismo"};
function qual(){
 var f=location.pathname.replace(/^\/+/,"").replace(/\/+$/,"").replace(/\.html$/,"");
 /* com um endereço só (dez/2026), o Oráculo mora em /index.html no Atlas; a raiz do Atlas é o próprio Atlas */
 if(f==="index")return "oraculo";
 if(f==="")return noAtlas?null:(/^oraculo-arvore-vida\./.test(location.hostname)?"oraculo":null);
 return PAG[f]||null;
}
function ler(){try{var o=JSON.parse(LS.getItem(K)||"{}");return o&&typeof o==="object"?o:{};}catch(e){return {};}}
function grava(o){try{LS.setItem(K,JSON.stringify(o));}catch(e){}}
function junta(o,m){var mudou=false;Object.keys(m||{}).forEach(function(k){var a=o[k],b=m[k];if(!b||typeof b!=="object"||!b.t)return;
 if(!a||!a.t||b.t>a.t){o[k]=b;mudou=true;}});return mudou;}

/* ---------- o vivido: cada coisa aberta vira uma linha [quando, mundo, rótulo, caminho, endereço, telas] ---------- */
/* O Atlas desenha com isto o "Meu mapa": a constelação do que a pessoa leu e fez, ligada por fios de tema.
   Fica no navegador, na chave atlas_vivido_v1 (lista; a conta única junta as listas sem perder nada). */
var KV="atlas_vivido_v1",MAXV=900;
function nrm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();}
var GEN=/^(proxim[oa]|anterior|voltar|come[cç]ar|comecar|continuar|iniciar|ok|sim|nao|fechar|menu|ver|ver mais|ver menos|ver todos|ouvir|parar|pausar|tocar|play|partilhar|compartilhar|partilhar como imagem|baixar|baixar pdf|imprimir|aprofundar|salvar|guardar|guardar no caderno|enviar|limpar|apagar|editar|mais|menos|entrar|sair|abrir|ir|seguir|confirmar|cancelar|pular|repetir|reiniciar|recomecar|sortear|embaralhar|inicio|sobre|ajuda|curso|fontes|trilha|quiz|tutor|indice a z|indice|glossario|resumo|lista|grade|mapa|todos|todas|opcoes|configuracoes|som|musica|aa|tema|temas|praticar|pratica|concluir|concluido|feito|pronto|responder|perguntar|pesquisar|buscar|filtrar|hoje|ontem|agora nao|depois|x|ok entendi|entendi)$/;
/* botões de ação (presentear, marcar, ver no, fazer a tiragem…) não são coisas vividas */
var ACAO=/^(presentear|marcar|ver no|ver na|ver o|ver a|fazer a|fazer o|fazer um|tirar|abrir o|abrir a|baixar|partilhar|compartilhar|guardar|enviar|ouvir|voltar|proxim|comecar|continuar|repetir|trocar|mudar|sortear|limpar|apagar|imprimir|copiar|instalar|ligar|desligar|testar|curso em modulos|ir para|ir ao|ir a )/;
function generico(l){var n=nrm(l);return !n||n.length<2||GEN.test(n)||ACAO.test(n)||/^\d+( de \d+)?$/.test(n)||/^m{0,3}(cm|cd|d?c{0,3})(xc|xl|l?x{0,3})(ix|iv|v?i{0,3})$/.test(n);}
function lerV(){try{var a=JSON.parse(LS.getItem(KV)||"[]");return Array.isArray(a)?a.filter(function(x){return Array.isArray(x)&&typeof x[0]==="number";}):[];}catch(e){return [];}}
function gravaV(a){a.sort(function(x,y){return x[0]-y[0];});if(a.length>MAXV)a=a.slice(-MAXV);try{LS.setItem(KV,JSON.stringify(a));}catch(e){}}
function juntaV(lista){if(!Array.isArray(lista)||!lista.length)return;var a=lerV(),vistos={};
 a.forEach(function(x){vistos[x[0]+"|"+x[1]+"|"+x[2]]=1;});var mudou=false;
 lista.forEach(function(x){if(!Array.isArray(x)||typeof x[0]!=="number"||typeof x[1]!=="string")return;var k=x[0]+"|"+x[1]+"|"+x[2];if(!vistos[k]){vistos[k]=1;a.push(x);mudou=true;}});
 if(mudou)gravaV(a);}
function anota(w,l,u,h,c){
 if(!w)return;l=String(l||"").trim();if(l&&generico(l))return;
 var a=lerV(),agora=Date.now(),n=nrm(l);
 for(var i=a.length-1;i>=0&&i>=a.length-20;i--){var x=a[i];if(agora-x[0]>15*60000)break;if(x[1]===w&&nrm(x[2])===n)return;}
 a.push([agora,w,l.slice(0,60),u||"",h||location.host,(c||[]).slice(-3)]);gravaV(a);
}

/* ---------- 1. o rastro que chega no link (#rastro=...) ---------- */
if(/^#rastro=/.test(location.hash)){
 try{var vem=JSON.parse(decodeURIComponent(location.hash.slice(8)));var o0=ler();if(junta(o0,vem))grava(o0);if(vem&&vem._v)juntaV(vem._v);}catch(e){}
 try{history.replaceState(history.state,"",location.pathname+location.search);}catch(e){}
}
window.ATLAS_RASTRO={ler:ler,grava:grava,junta:junta,K:K,KV:KV,lerV:lerV,juntaV:juntaV,generico:generico};

/* ---------- 2. o rastro que sai num link para o outro endereço ---------- */
function anexa(e){
 var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;
 var u;try{u=new URL(a.href,location.href);}catch(x){return;}
 var outro=noAtlas?(u.hostname===location.hostname?false:/^oraculo-arvore-vida\.vercel\.app$/.test(u.hostname)):ATLAS.test(u.hostname);
 if(!outro||(u.hash&&!/^#rastro=/.test(u.hash)))return;
 var o=ler(),m={},ks=Object.keys(o).sort(function(x,y){return (o[y].t||0)-(o[x].t||0);}).slice(0,24);
 ks.forEach(function(k){var e2=o[k];m[k]={t:e2.t,u:e2.u,h:e2.h,s:(e2.s||[]).slice(-4)};});
 if(!ks.length)return;
 var v=lerV().slice(-40);if(v.length)m._v=v.map(function(x){return [x[0],x[1],x[2],x[3],x[4],(x[5]||[]).slice(-2)];});
 u.hash="rastro="+encodeURIComponent(JSON.stringify(m));a.href=u.toString();
}
document.addEventListener("pointerdown",anexa,true);
document.addEventListener("click",anexa,true);

var id=qual();
if(!id)return;

/* ---------- 3. o que se toca e abre uma tela ---------- */
var pilha=[],pend=null,pendT=0,refazendo=false,doPop=false;
/* o caminho de telas desta visita (o caderno usa para voltar ao trecho) */
window.ATLAS_RASTRO.pilha=function(){return pilha.slice();};
function caminho(){var h=location.hash;return location.pathname+(h&&h.length<60&&!/^#rastro=/.test(h)?h:"");}
function salva(cresce){
 if(refazendo)return;
 var o=ler(),e=o[id]||{};e.t=Date.now();e.u=caminho();e.h=location.host;
 if(cresce)e.s=pilha.slice(-6);
 o[id]=e;grava(o);
}
function rotulo(el){
 var ls=String(el.innerText||el.textContent||"").split("\n").map(function(x){return x.trim();}).filter(Boolean);
 /* um numeral sozinho (XV, 3.) não diz o que foi aberto: vale a linha seguinte, o título */
 var t=ls.filter(function(x){return !/^([ivxlcdm]+|\d+)[.)º°]?$/i.test(x)&&x.replace(/[^0-9A-Za-zÀ-ÿ]/g,"").length>1;})[0]||ls[0]||el.getAttribute("aria-label")||"";
 t=t.replace(/^[^0-9A-Za-zÀ-ÿ]+/,"").replace(/\s+/g," ").trim();
 return t.length>60?t.slice(0,60).trim():t;
}
function clicavel(alvo){
 for(var el=alvo,i=0;el&&el!==document.body&&el.nodeType===1&&i<8;el=el.parentElement,i++){
  if(el.matches("input,textarea,select,label,option"))return null;
  var tg=el.tagName;
  if(tg==="A"||tg==="BUTTON"||el.getAttribute("role")==="button"||el.hasAttribute("onclick"))return el;
  if(getComputedStyle(el).cursor==="pointer"){var pa=el.parentElement;
   if(pa&&pa!==document.body&&getComputedStyle(pa).cursor==="pointer"&&i<7)continue;return el;}
 }
 return null;
}
document.addEventListener("click",function(e){
 if(refazendo)return;
 var el=clicavel(e.target);if(!el)return;
 if(el.closest(".arv-barra,#conta-jan,#areia-tela,.volta-atlas"))return;
 var bruto=String(el.textContent||"").trim();
 if(/^(←|‹|«|⟵|×)/.test(bruto))return;
 var r=rotulo(el);if(!r||r.length<2||/^voltar\b/i.test(r)||/^(sair|fechar)\b/i.test(r))return;
 if(el.tagName==="A"){var h=el.getAttribute("href")||"";if(h&&h.charAt(0)!=="#"&&!/^javascript:/i.test(h))return;}
 pend=r;pendT=Date.now();
},true);
function empurra(){
 if(refazendo||!pend||Date.now()-pendT>1500)return;
 if(pilha[pilha.length-1]!==pend)pilha.push(pend);
 if(pilha.length>6)pilha=pilha.slice(-6);
 var l=pend;pend=null;salva(true);anota(id,l,caminho(),location.host,pilha.slice(-3));
}
var oPush=history.pushState;
history.pushState=function(){var r=oPush.apply(this,arguments);try{empurra();}catch(e){}return r;};
addEventListener("popstate",function(){doPop=true;setTimeout(function(){doPop=false;},80);if(pilha.length)pilha.pop();salva(false);});
addEventListener("hashchange",function(){if(!doPop)empurra();salva(false);});

/* ---------- 4. abrir um ponto pedido (?ir=A|B) ou retomar o último (?retomar=1) ---------- */
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();}
function visivel(el){if(!el||!el.getClientRects().length)return false;var cs=getComputedStyle(el);return cs.visibility!=="hidden"&&cs.display!=="none";}
function acha(lbl){
 var alvo=norm(lbl);if(!alvo)return null;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,quase=null;
 while((n=w.nextNode())){
  var p=n.parentElement;if(!p||p.closest("script,style,.arv-barra,#conta-jan,.volta-atlas,footer"))continue;
  var t=norm(n.nodeValue);if(!t)continue;
  if(t===alvo&&visivel(p))return p;
  if(!quase&&t.indexOf(alvo)===0&&t.length<=alvo.length+40&&visivel(p))quase=p;
 }
 return quase;
}
function refaz(lista){
 refazendo=true;var i=0,tent=0;
 (function passo(){
  if(i>=lista.length){refazendo=false;pilha=lista.slice();salva(true);anota(id,lista[lista.length-1],caminho(),location.host,lista.slice(-3));destaca();return;}
  var el=acha(lista[i]);
  if(el){(clicavel(el)||el).click();i++;tent=0;setTimeout(passo,750);}
  else if(++tent<24)setTimeout(passo,250);
  else{refazendo=false;pilha=lista.slice(0,i);if(i)salva(true);destaca();}
 })();
}
var q;try{q=new URLSearchParams(location.search);}catch(e){q=null;}
var ir=q&&q.get("ir"),ret=q&&q.get("retomar"),achar=q&&q.get("achar");
/* a busca do Atlas pede para mostrar um verbete: rola até ele e acende por um instante */
function destaca(){
 if(!achar)return;var alvo=achar;achar=null;var t=0;anota(id,alvo,caminho(),location.host,pilha.slice(-3));
 (function busca(){var el=acha(alvo);
  if(el){var c=el.closest("button,a,.item,li,article,.painel,section")||el;
   try{c.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){c.scrollIntoView();}
   var a=c.style.boxShadow,b=c.style.transition;c.style.transition="box-shadow .5s";c.style.boxShadow="0 0 0 2px rgba(240,200,120,.95),0 0 26px rgba(240,200,120,.55)";
   setTimeout(function(){c.style.boxShadow=a;setTimeout(function(){c.style.transition=b;},600);},2600);}
  else if(++t<12)setTimeout(busca,300);})();
}
if(ir||ret||achar){
 q.delete("ir");q.delete("retomar");q.delete("achar");var qs=q.toString();
 try{history.replaceState(history.state,"",location.pathname+(qs?"?"+qs:"")+location.hash);}catch(e){}
 var lista=ir?ir.split("|").map(function(x){return x.trim();}).filter(Boolean):((!ret||location.hash)?[]:((ler()[id]||{}).s||[]));
 if(lista.length){var vai=function(){setTimeout(function(){refaz(lista);},450);};
  if(document.readyState==="complete")vai();else addEventListener("load",vai);}
 else if(achar){var vai2=function(){setTimeout(destaca,450);};if(document.readyState==="complete")vai2();else addEventListener("load",vai2);}
}
salva(false);anota(id,"",caminho(),location.host,[]);
})();
