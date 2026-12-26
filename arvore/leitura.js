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
