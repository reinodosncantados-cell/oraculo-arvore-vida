/* Letra maior (dez/2026): um botão Aa discreto, no canto, em todos os mundos.
   Três tamanhos (normal, grande, maior) e, junto, mais contraste no texto. A escolha vale para todos os mundos
   deste endereço e fica só no aparelho (localStorage "leitura_tam": 0, 1 ou 2). */
(function(){
"use strict";
var K="leitura_tam",T=[1,1.15,1.3],n=0;
try{n=+(localStorage.getItem(K)||0)||0;}catch(e){}
if(n<0||n>2)n=0;
var css=document.createElement("style");
css.textContent=
 "html.leitura-1 body,html.leitura-2 body{zoom:var(--leitura-zoom,1)}html.leitura-1 .leitura-bt,html.leitura-2 .leitura-bt{zoom:calc(1 / var(--leitura-zoom,1))}"+
"html.leitura-1 p,html.leitura-1 li,html.leitura-1 label,html.leitura-1 small,html.leitura-2 p,html.leitura-2 li,html.leitura-2 label,html.leitura-2 small{opacity:1!important}"+
 ".leitura-bt{position:fixed;left:14px;bottom:calc(66px + env(safe-area-inset-bottom));z-index:2147483001;min-width:38px;height:38px;padding:0 8px;border-radius:19px;"+
 "border:1px solid rgba(233,199,123,.45);background:rgba(10,14,34,.66);color:#e9c77b;font:600 14px Georgia,serif;cursor:pointer;opacity:.7;"+
 "backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}"+
 ".leitura-bt:hover,.leitura-bt:focus-visible{opacity:1}.leitura-bt b{font-size:1.2em}"+
 "@media print{.leitura-bt{display:none}}";
(document.head||document.documentElement).appendChild(css);
function aplica(){var h=document.documentElement;h.classList.remove("leitura-1","leitura-2");if(n)h.classList.add("leitura-"+n);
 /* páginas com tamanhos fixos em px: aumenta tudo junto */
 h.style.setProperty("--leitura-zoom",T[n]);
 if(bt){bt.innerHTML=n?'A<b>a</b>'+(n===2?'+':''):'Aa';
  bt.setAttribute("aria-label","Tamanho da letra: "+["normal","grande","maior"][n]+". Toque para mudar.");}}
var bt=document.createElement("button");bt.type="button";bt.className="leitura-bt";
bt.addEventListener("click",function(){n=(n+1)%3;try{localStorage.setItem(K,String(n));}catch(e){}aplica();});
aplica();
function poe(){if(!bt.parentNode)document.body.appendChild(bt);aplica();}
if(document.body)poe();else document.addEventListener("DOMContentLoaded",poe);
})();
/* Botões fixos (dez/2026): letra e som somem ao descer a página, para não cobrir o texto, e voltam ao subir
   (caderno e meu caminho já faziam isso). Nas três primeiras visitas, cada botão mostra por alguns segundos um nome curto. */
(function(){
"use strict";
var NOMES=[[".leitura-bt","letra"],["#notas-btn","caderno"],[".som-ambiente","som"],[".som-mundo","som"],["#fio-btn","meu caminho"]];
var css=document.createElement("style");
css.textContent=".leitura-bt,.som-ambiente,.som-mundo{transition:opacity .3s,transform .3s}"+
 ".fixo-some{opacity:0!important;transform:translateY(70px)!important;pointer-events:none!important}"+
 ".fixo-rot{position:fixed;z-index:2147483002;font:italic 13px Georgia,serif;color:#f4ead2;background:rgba(10,14,34,.88);border:1px solid rgba(233,199,123,.45);"+
 "border-radius:10px;padding:2px 8px;pointer-events:none;white-space:nowrap;transition:opacity .5s}.fixo-rot.vai{opacity:0}@media print{.fixo-rot{display:none}}";
(document.head||document.documentElement).appendChild(css);
var y0=window.scrollY||0;
function some(on){[].forEach.call(document.querySelectorAll(".leitura-bt,.som-ambiente,.som-mundo"),function(b){b.classList.toggle("fixo-some",on);});}
window.addEventListener("scroll",function(){var y=window.scrollY||0,fim=y+innerHeight>=document.documentElement.scrollHeight-40;
 if(y>y0+4&&!fim&&y>60)some(true);else if(y<y0-4||y<60||fim)some(false);y0=y;tiraRotulos();},{passive:true});
var rots=[];
function tiraRotulos(){if(!rots.length)return;var r=rots;rots=[];r.forEach(function(e){e.classList.add("vai");setTimeout(function(){e.remove();},600);});}
function rotulos(){
 var n=0;try{n=+(localStorage.getItem("fixos_vistos")||0)||0;}catch(e){}
 if(n>=3)return;try{localStorage.setItem("fixos_vistos",String(n+1));}catch(e){}
 NOMES.forEach(function(p){var b=document.querySelector(p[0]);if(!b)return;var r=b.getBoundingClientRect();if(r.width<4||r.height<4)return;
  var s=document.createElement("span");s.className="fixo-rot";s.textContent=p[1];s.setAttribute("aria-hidden","true");
  s.style.top=Math.round(r.top+r.height/2-11)+"px";
  if(r.left+r.width/2>innerWidth/2)s.style.right=Math.round(innerWidth-r.left+6)+"px";else s.style.left=Math.round(r.right+6)+"px";
  document.body.appendChild(s);rots.push(s);});
 setTimeout(tiraRotulos,6000);}
function poe(){setTimeout(rotulos,1200);}
if(document.readyState==="complete")poe();else window.addEventListener("load",poe);
})();
