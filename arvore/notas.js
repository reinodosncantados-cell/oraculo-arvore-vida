/* Caderno em todos os apps: selecionar um trecho e guardar no caderno, e um botão fixo que abre o caderno.
   O trecho vira uma página do caderno (chave caderno_n_<id>) com o endereço e o caminho de telas
   (o rastro do Atlas), para o caderno levar de volta ao mesmo ponto do texto.
   Ao voltar (?nota=<id>&tq=<começo do trecho>), procura o trecho na tela, rola até ele e acende por um instante.
   Com a conta única, as notas seguem para a nuvem como o resto. */
(function(){
"use strict";
if(window.__NOTAS)return;window.__NOTAS=1;
if(/\/caderno(\.html)?\/?$/.test(location.pathname))return;
/* o Lição do dia é das crianças: sem botão do caderno nem pílula de guardar trecho (dez/2026) */
if(/\/licao(\.html)?\/?$/.test(location.pathname)||document.documentElement.hasAttribute("data-sem-caderno"))return;
var LS=null;try{LS=window.localStorage;}catch(e){}
if(!LS)return;
var PREF="caderno_n_";
var calmo=false;try{calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var me=document.currentScript,RAIZ=(me&&me.src)?me.src.replace(/arvore\/notas\.js(\?.*)?$/,""):"/";
/* o caderno abre neste mesmo endereço, onde a nota acabou de ser guardada */
var CADERNO="/caderno.html";

/* a conta única, para as notas seguirem para a nuvem também nas páginas que ainda não a carregam */
try{if(!window.Conta&&!document.querySelector('script[src*="conta/conta.js"]')){var sc=document.createElement("script");sc.src=RAIZ+"conta/conta.js?v=1";document.head.appendChild(sc);}}catch(e){}

var css=
"#notas-btn{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9000;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;"+
"background:rgba(10,8,26,.78);border:1px solid rgba(217,180,90,.55);box-shadow:0 0 14px rgba(217,180,90,.25);text-decoration:none;transition:opacity .3s,transform .3s,bottom .2s;opacity:.85}"+
"#notas-btn:hover{opacity:1}#notas-btn.some{opacity:0;transform:translateY(130px);pointer-events:none}#notas-btn.alto{bottom:calc(74px + env(safe-area-inset-bottom,0px))}"+
"#notas-pilula{position:fixed;z-index:2147482000;display:flex;gap:2px;align-items:center;background:#1a130d;border:1px solid rgba(214,178,94,.6);border-radius:999px;box-shadow:0 8px 22px rgba(0,0,0,.45);padding:3px;font:15px/1 Georgia,'Times New Roman',serif;"+
"opacity:0;transform:translateY(4px);transition:opacity .18s,transform .18s;pointer-events:none}"+
"#notas-pilula.ver{opacity:1;transform:none;pointer-events:auto}"+
"#notas-pilula button{border:0;background:transparent;color:#f1e2b8;font:inherit;padding:8px 12px;border-radius:999px;cursor:pointer;display:flex;gap:6px;align-items:center;white-space:nowrap}"+
"#notas-pilula button:hover{background:rgba(214,178,94,.18)}"+
"#notas-toast{position:fixed;left:50%;bottom:calc(72px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147482001;background:#1a130d;color:#efe4c8;border:1px solid rgba(214,178,94,.55);border-radius:12px;padding:8px 8px 8px 14px;"+
"font:15px Georgia,serif;display:flex;gap:8px;align-items:center;box-shadow:0 8px 24px rgba(0,0,0,.45);max-width:94vw}"+
"#notas-toast span{white-space:nowrap}#notas-toast a{color:#1a1408;background:#d6b25e;border-radius:8px;padding:6px 10px;text-decoration:none;white-space:nowrap}"+
"#notas-toast a.leve{background:transparent;color:#efcf86;border:1px solid rgba(214,178,94,.5)}"+
".notas-luz{position:absolute;z-index:2147480000;pointer-events:none;border-radius:3px;background:rgba(240,200,110,.42);box-shadow:0 0 0 2px rgba(240,200,110,.35),0 0 18px rgba(240,200,110,.5);transition:opacity 1.2s}"+
"#notas-pop{position:fixed;inset:0;z-index:2147481000;background:rgba(4,6,20,.62);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .25s}"+
"#notas-pop.ver{opacity:1}"+
"#notas-pop .moldura{position:relative;width:100%;height:100%;background:#070a1c;overflow:hidden;transform:translateY(24px) scale(.98);transition:transform .3s cubic-bezier(.2,.7,.2,1)}"+
"#notas-pop.ver .moldura{transform:none}"+
"#notas-pop iframe{display:block;width:100%;height:100%;border:0;background:#070a1c}"+
"@media (min-width:900px){#notas-pop .moldura{width:min(1180px,94vw);height:min(92vh,980px);border-radius:16px;border:1px solid rgba(233,199,123,.55);box-shadow:0 24px 70px rgba(0,0,0,.6),0 0 40px rgba(233,199,123,.15)}}"+
"@media print{#notas-btn,#notas-pilula,#notas-toast,#notas-pop{display:none}}";
function estilo(){if(document.getElementById("notas-css"))return;var s=document.createElement("style");s.id="notas-css";s.textContent=css;document.head.appendChild(s);}
/* um caderninho preto com a fita vermelha */
var ICONE='<svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><rect x="2.5" y="1.5" width="14" height="19" rx="2" fill="#151417" stroke="#d9b45a" stroke-width="1.1"/><rect x="13" y="1" width="1.8" height="20" fill="#3a3a3e"/><path d="M7 20.5v-.5l0 0v1.6l1.3-1.1 1.3 1.1v-1.6" fill="#b3263a"/><path d="M5 8h6M5 11h5" stroke="#d9b45a" stroke-width=".9" stroke-linecap="round" opacity=".7"/></svg>';

/* ---------- o botão fixo ---------- */
var btn=null;
function botao(){
 if(btn||!document.body)return;
 estilo();
 btn=document.createElement("a");btn.id="notas-btn";btn.href=CADERNO;btn.innerHTML=ICONE;
 btn.setAttribute("aria-label","Abrir o caderno");btn.title="Caderno";
 btn.addEventListener("click",function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();abrePop("");});
 document.body.appendChild(btn);
 var y0=window.scrollY||0,foco=false;
 function upd(){var y=window.scrollY||0,desce=y>y0+4,sobe=y<y0-4;
  if(foco||desce)btn.classList.add("some");else if(sobe||y<60)btn.classList.remove("some");y0=y;}
 window.addEventListener("scroll",upd,{passive:true});
 document.addEventListener("focusin",function(e){var t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"){foco=true;btn.classList.add("some");}});
 document.addEventListener("focusout",function(){foco=false;setTimeout(upd,200);});
 /* fica acima do botão do caminho da Árvore, quando ele existe */
 function lugar(){btn.classList.toggle("alto",!!document.querySelector("#fio-btn,.som-ambiente"));}
 lugar();setTimeout(lugar,800);setTimeout(lugar,2500);
}

/* ---------- selecionar e guardar ---------- */
var pil=null,selTxt="",selRange=null,tSel=null;
function pilula(){
 if(pil)return pil;estilo();
 pil=document.createElement("div");pil.id="notas-pilula";pil.setAttribute("role","toolbar");pil.setAttribute("aria-label","Trecho selecionado");
 pil.innerHTML='<button type="button" data-a="guarda">'+ICONE+'<span>Guardar no caderno</span></button>';
 /* tocar na pílula não pode desfazer a seleção */
 pil.addEventListener("pointerdown",function(e){e.preventDefault();});
 pil.addEventListener("mousedown",function(e){e.preventDefault();});
 pil.addEventListener("click",function(e){var b=e.target.closest("button");if(b)guarda();});
 document.body.appendChild(pil);return pil;
}
function escondePil(){if(pil)pil.classList.remove("ver");}
function editavel(n){
 var el=n&&(n.nodeType===1?n:n.parentElement);
 return !!(el&&el.closest&&el.closest("input,textarea,select,[contenteditable=''],[contenteditable=true],#notas-pilula,#notas-toast,#conta-jan"));
}
function olhaSelecao(){
 var s=window.getSelection&&getSelection();
 if(!s||s.isCollapsed||!s.rangeCount){selTxt="";escondePil();return;}
 var t=String(s.toString()).replace(/\u00a0/g," ").trim();
 if(t.length<2||editavel(s.anchorNode)||editavel(s.focusNode)){selTxt="";escondePil();return;}
 var r=s.getRangeAt(0),rc=r.getBoundingClientRect();
 if(!rc||(!rc.width&&!rc.height)){escondePil();return;}
 selTxt=t;selRange=r.cloneRange();
 var p=pilula();p.classList.add("ver");
 var w=p.offsetWidth||200,h=p.offsetHeight||40,toque=matchMedia("(pointer:coarse)").matches;
 /* no celular, o menu do próprio aparelho aparece em cima da seleção: a pílula vai para baixo */
 var y=toque?rc.bottom+14:rc.top-h-10;
 if(y<8)y=rc.bottom+14;
 if(y+h>innerHeight-8)y=Math.max(8,rc.top-h-10);
 var x=Math.max(8,Math.min(innerWidth-w-8,rc.left+rc.width/2-w/2));
 p.style.left=x+"px";p.style.top=y+"px";
}
document.addEventListener("selectionchange",function(){clearTimeout(tSel);tSel=setTimeout(olhaSelecao,260);});
window.addEventListener("scroll",function(){if(pil&&pil.classList.contains("ver")){clearTimeout(tSel);tSel=setTimeout(olhaSelecao,120);}},{passive:true});

function nomeApp(){
 var b=document.querySelector(".arv-barra span:last-child, .arv-barra a:last-child");
 var t=String(document.title||"").split(/\s[·|—–-]\s|:\s/)[0].trim();
 if(/^árvore da vida$/i.test(t)&&b&&b.textContent)t=b.textContent.replace(/^[^A-Za-zÀ-ÿ]+/,"").trim();
 return t||location.hostname;
}
function vizinho(r,antes){
 try{var c=r.cloneRange();
  if(antes){c.collapse(true);c.setStart(r.startContainer.nodeType===3?r.startContainer:r.startContainer,0);}
  else{c.collapse(false);var n=r.endContainer;c.setEnd(n,n.nodeType===3?n.nodeValue.length:n.childNodes.length);}
  var s=c.toString().replace(/\s+/g," ");return antes?s.slice(-40):s.slice(0,40);}catch(e){return "";}
}
function caminhoTelas(){
 /* só o caminho desta visita: um rastro guardado de outra visita levaria a outra tela */
 try{var R=window.ATLAS_RASTRO;return R&&R.pilha?R.pilha().slice(-6):[];}catch(e){return [];}
}
function guarda(){
 var t=selTxt;if(!t)return;
 var id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 var u;try{u=new URL(location.href);}catch(e){u=null;}
 if(u){["ir","retomar","achar","nota","tq"].forEach(function(k){u.searchParams.delete(k);});
  if(/^#rastro=/.test(u.hash))u.hash="";
  var s=caminhoTelas();if(s.length)u.searchParams.set("ir",s.join("|"));}
 var agora=Date.now();
 var n={v:1,id:id,criada:agora,atual:agora,tipo:"trecho",folha:"pautada",
  trecho:{txt:t.slice(0,4000),app:nomeApp(),url:u?u.toString():location.href,antes:vizinho(selRange,true),depois:vizinho(selRange,false)},
  texto:"",tracos:[],alt:900};
 try{LS.setItem(PREF+id,JSON.stringify(n));}catch(e){aviso("Não coube no aparelho. Libere espaço e tente de novo.");return;}
 try{getSelection().removeAllRanges();}catch(e){}
 escondePil();selTxt="";
 try{if(localStorage.getItem("arvore_vibra")!=="0"&&navigator.vibrate)navigator.vibrate(14);}catch(e){}
 aviso("Guardado no caderno.",[["Escrever uma nota",CADERNO+"#n="+id,""],["Abrir",CADERNO,"leve"]]);
}
var tAv=null;
function aviso(txt,links){
 estilo();var t=document.getElementById("notas-toast");if(t)t.remove();
 t=document.createElement("div");t.id="notas-toast";t.setAttribute("role","status");
 var sp=document.createElement("span");sp.textContent=txt;t.appendChild(sp);
 (links||[]).forEach(function(l){var a=document.createElement("a");a.href=l[1];a.textContent=l[0];if(l[2])a.className=l[2];
  a.addEventListener("click",function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();t.remove();var i=l[1].indexOf("#");abrePop(i<0?"":l[1].slice(i));});t.appendChild(a);});
 document.body.appendChild(t);clearTimeout(tAv);tAv=setTimeout(function(){if(t.parentNode)t.remove();},6000);
}

/* ---------- voltar ao texto: ?nota=<id>&tq=<começo do trecho> ---------- */
var q;try{q=new URLSearchParams(location.search);}catch(e){q=null;}
var idVolta=q&&q.get("nota"),tq=q&&q.get("tq"),irQ=q&&q.get("ir"),ctx=null;
if(idVolta||tq){
 var alvo=tq||"";
 try{var nv=JSON.parse(LS.getItem(PREF+idVolta)||"null");if(nv&&nv.trecho&&nv.trecho.txt){alvo=nv.trecho.txt;ctx=[nv.trecho.antes||"",nv.trecho.depois||""];}}catch(e){}
 /* espera o rastro refazer as telas antes de procurar, para não acender o mesmo texto noutra tela */
 var espera=irQ?irQ.split("|").filter(Boolean).length*750+1400:500;
 var limpa=function(){try{var u2=new URL(location.href);u2.searchParams.delete("nota");u2.searchParams.delete("tq");history.replaceState(history.state,"",u2.pathname+u2.search+u2.hash);}catch(e){}};
 limpa();setTimeout(limpa,3000);
 if(alvo){var tent=0,comeca=function(){(function busca(){if(acende(alvo,ctx))return;if(++tent<40)setTimeout(busca,350);})();};
  if(document.readyState==="complete")setTimeout(comeca,espera);else window.addEventListener("load",function(){setTimeout(comeca,espera);});}
}
function visivel(el,cache){
 if(cache.has(el))return cache.get(el);
 var ok=!!(el.getClientRects().length);if(ok){var cs=getComputedStyle(el);ok=cs.visibility!=="hidden"&&cs.display!=="none"&&cs.opacity!=="0";}
 cache.set(el,ok);return ok;
}
function acende(txt,ctx){
 function lim(x){return String(x||"").replace(/\s+/g," ").toLowerCase();}
 var alvo=lim(txt).trim();if(!alvo)return true;
 var an=ctx?lim(ctx[0]).replace(/^\S*\s/,""):"",de=ctx?lim(ctx[1]).replace(/\s\S*$/,""):"";
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,S="",mapa=[],cache=new Map(),esp=true;
 while((n=w.nextNode())){
  var p=n.parentElement;if(!p||p.closest("script,style,noscript,textarea,#notas-pilula,#notas-toast,#conta-jan"))continue;
  if(!visivel(p,cache))continue;
  var v=n.nodeValue;
  for(var i=0;i<v.length;i++){var c=v.charAt(i);
   if(/\s/.test(c)){if(esp)continue;S+=" ";mapa.push([n,i]);esp=true;}
   else{S+=c.toLowerCase();mapa.push([n,i]);esp=false;}}
  if(!esp){S+=" ";mapa.push([n,v.length]);esp=true;}
 }
 var achou=-1,len=0;
 /* primeiro com as palavras em volta, para achar o mesmo lugar quando o trecho se repete */
 var tenta=[[an,alvo,de],[an,alvo,""],["",alvo,de],["",alvo,""],["",alvo.slice(0,160),""],["",alvo.slice(0,60),""],["",alvo.slice(0,28),""]];
 for(var k=0;k<tenta.length&&achou<0;k++){var A=tenta[k][0],T=tenta[k][1].trim(),D=tenta[k][2];
  if(!T||(k>3&&T.length<3))continue;if(k<3&&!A&&!D)continue;
  var i0=S.indexOf(A+T+D);
  if(i0>=0){achou=i0+A.length;len=T.length;}}
 if(achou<0)return false;
 var a=mapa[achou],b=mapa[Math.min(achou+len-1,mapa.length-1)];
 var r=document.createRange();
 try{r.setStart(a[0],a[1]);r.setEnd(b[0],Math.min(b[1]+1,b[0].nodeValue.length));}catch(e){return false;}
 var box=r.getBoundingClientRect();
 var y=box.top+window.scrollY-Math.max(80,(innerHeight-box.height)/2);
 try{window.scrollTo({top:Math.max(0,y),behavior:calmo?"auto":"smooth"});}catch(e){window.scrollTo(0,Math.max(0,y));}
 /* acende depois de rolar (a rolagem dentro de caixas também move o trecho) */
 try{var cx=a[0].parentElement;cx.scrollIntoView({block:"center",behavior:calmo?"auto":"smooth"});}catch(e){}
 setTimeout(function(){luz(r);},calmo?50:650);
 return true;
}
function luz(r){
 estilo();var rs=[].slice.call(r.getClientRects()).slice(0,40),els=[];
 rs.forEach(function(b){if(b.width<1)return;var d=document.createElement("div");d.className="notas-luz";
  d.style.left=(b.left+window.scrollX-2)+"px";d.style.top=(b.top+window.scrollY-1)+"px";d.style.width=(b.width+4)+"px";d.style.height=(b.height+2)+"px";
  document.body.appendChild(d);els.push(d);});
 setTimeout(function(){els.forEach(function(d){d.style.opacity="0";});},3200);
 setTimeout(function(){els.forEach(function(d){d.remove();});},4600);
}

/* ---------- o caderno em janela sobre o app, sem sair dele ---------- */
var pop=null,popHist=false,esperaVolta=null,ovAntes="";
function abrePop(hash){
 if(pop)return;estilo();
 pop=document.createElement("div");pop.id="notas-pop";pop.setAttribute("role","dialog");pop.setAttribute("aria-modal","true");pop.setAttribute("aria-label","Caderno");
 var m=document.createElement("div");m.className="moldura";
 var f=document.createElement("iframe");f.title="Caderno";f.src=CADERNO+"?pop=1"+(hash||"");f.setAttribute("allow","clipboard-write");
 m.appendChild(f);pop.appendChild(m);document.body.appendChild(pop);
 pop.addEventListener("click",function(e){if(e.target===pop)fechaPop(true);});
 ovAntes=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";
 requestAnimationFrame(function(){pop.classList.add("ver");});
 try{history.pushState({notasPop:1},"");popHist=true;}catch(e){popHist=false;}
 if(btn)btn.classList.add("some");
}
function fechaPop(doUsuario){
 if(!pop)return;var p=pop;pop=null;
 p.classList.remove("ver");setTimeout(function(){if(p.parentNode)p.remove();},260);
 document.documentElement.style.overflow=ovAntes;
 if(btn)btn.classList.remove("some");
 if(doUsuario&&popHist&&history.state&&history.state.notasPop){popHist=false;try{history.back();}catch(e){}}
 popHist=false;
}
function quadro(){var f=pop&&pop.querySelector("iframe");return f&&f.contentWindow;}
/* o voltar do celular: primeiro volta dentro do caderno (da página ao sumário); do sumário, fecha a janela */
window.addEventListener("popstate",function(){
 if(!pop||!popHist)return;popHist=false;
 var w=quadro();if(!w){fechaPop(false);return;}
 try{w.postMessage({notas:"volta"},location.origin);}catch(e){fechaPop(false);return;}
 clearTimeout(esperaVolta);esperaVolta=setTimeout(function(){fechaPop(false);},500);
});
window.addEventListener("message",function(e){
 if(e.origin!==location.origin||!e.data||!e.data.notas||!pop)return;
 var d=e.data;
 if(d.notas==="ficou"){clearTimeout(esperaVolta);try{history.pushState({notasPop:1},"");popHist=true;}catch(x){}}
 else if(d.notas==="fecha"){clearTimeout(esperaVolta);fechaPop(popHist);}
 else if(d.notas==="texto"){voltaAoTexto(d);}
});
/* voltar ao texto de dentro da janela: na mesma tela, só fecha e acende o trecho; noutra, abre o endereço */
function voltaAoTexto(d){
 var u;try{u=new URL(d.url,location.href);}catch(x){u=null;}
 var aqui=u&&u.host===location.host&&u.pathname===location.pathname;
 /* mesma página mas noutra tela (o trecho veio de telas tocadas): só é aqui se o caminho de agora for o mesmo */
 if(aqui){var ir=u.searchParams.get("ir")||"",agora="";try{agora=(window.ATLAS_RASTRO&&ATLAS_RASTRO.pilha?ATLAS_RASTRO.pilha():[]).join("|");}catch(x){}
  var hashIgual=(u.hash||"")===(location.hash||"");if((ir&&ir!==agora)||!hashIgual)aqui=false;}
 fechaPop(true);
 if(!aqui){if(u)setTimeout(function(){location.href=u.toString();},220);return;}
 var tent=0;setTimeout(function busca(){if(acende(d.txt||"",d.ctx||null))return;if(++tent<6)setTimeout(busca,250);else location.href=u.toString();},220);
}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",botao);else botao();
window.NOTAS={guarda:guarda,acende:acende,abre:abrePop,fecha:fechaPop};
})();
