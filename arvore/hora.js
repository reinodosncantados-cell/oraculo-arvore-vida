/* Todos os mundos acompanham o dia e a noite de quem visita (dez/2026).
   Uma luz bem leve por cima da página, sem tirar a identidade de cada mundo: rosa no amanhecer, claridade no dia,
   dourado no entardecer, nada à noite (é o visual de sempre) e azul fundo na madrugada.
   A mesma divisão do Atlas: madrugada até 5h, amanhecer até 7h, dia até 17h, entardecer até 19h, noite depois.
   Para ver uma hora agora: acrescente ?hora=dia (ou amanhecer, entardecer, madrugada, noite) ao endereço.
   No modo calma a luz troca sem transição. Quem preferir pode desligar: localStorage "mundos_hora" = "0". */
(function(){
"use strict";
var H=["madrugada","amanhecer","dia","entardecer","noite"];
function fase(h){return h<5?"madrugada":h<7?"amanhecer":h<17?"dia":h<19?"entardecer":"noite";}
var forca=null;try{forca=new URLSearchParams(location.search).get("hora");}catch(e){}
try{if(localStorage.getItem("mundos_hora")==="0")return;}catch(e){}
var calmo=false;try{calmo=localStorage.getItem("atlas_calma")==="1"||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);}catch(e){}
var css=document.createElement("style");
css.textContent=
 ".hora-luz{position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:0;transition:opacity 2s ease,background 2s ease}"+
 "html.hora-calma .hora-luz{transition:none}"+
 "html[data-hora=madrugada] .hora-luz{opacity:1;mix-blend-mode:multiply;background:linear-gradient(180deg,rgba(40,50,110,.34),rgba(30,36,80,.26))}"+
 "html[data-hora=amanhecer] .hora-luz{opacity:1;mix-blend-mode:soft-light;background:linear-gradient(180deg,rgba(255,170,200,.42) 0%,rgba(255,200,160,.32) 55%,rgba(255,220,170,.2) 100%)}"+
 "html[data-hora=dia] .hora-luz{opacity:1;mix-blend-mode:soft-light;background:radial-gradient(120% 70% at 50% 0%,rgba(255,248,225,.5),rgba(200,225,255,.28) 60%,rgba(255,255,255,.12) 100%)}"+
 "html[data-hora=entardecer] .hora-luz{opacity:1;mix-blend-mode:soft-light;background:linear-gradient(180deg,rgba(255,140,70,.4) 0%,rgba(220,90,120,.3) 60%,rgba(120,60,140,.24) 100%)}"+
 "html[data-hora=noite] .hora-luz{opacity:0}"+
 "@media print{.hora-luz{display:none}}";
(document.head||document.documentElement).appendChild(css);
if(calmo)document.documentElement.classList.add("hora-calma");
var luz=document.createElement("div");luz.className="hora-luz";luz.setAttribute("aria-hidden","true");
var COR={madrugada:"#0a0d24",amanhecer:"#2a1a34",dia:"#1a2a44",entardecer:"#2e1622"};
var atual=null,corOriginal=null;
function poe(){var f=H.indexOf(forca)>=0?forca:fase(new Date().getHours());if(f===atual)return;atual=f;
 document.documentElement.setAttribute("data-hora",f);
 var m=document.querySelector('meta[name="theme-color"]');
 if(m){if(corOriginal===null)corOriginal=m.getAttribute("content");m.setAttribute("content",COR[f]||corOriginal);}}
function monta(){if(!luz.parentNode)document.body.appendChild(luz);poe();}
poe();
if(document.body)monta();else document.addEventListener("DOMContentLoaded",monta);
setInterval(poe,60*1000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)poe();});
})();
