/* Primeira visita: três telas curtas que explicam a árvore e o caminho.
   Aparece uma vez por aparelho, depois do percurso de luz; volta com hub.html?apresentacao=1. */
(function(){
"use strict";
var KEY="arvore_boasvindas_v1";
var TELAS=[
 {sig:"✦",t:"A árvore",x:"Cada fruto é um app de prática e consulta, um em cada esfera da Árvore da Vida da Cabala: do jardim, na terra, ao Oráculo da Árvore, no alto, 10 ao todo. Os cursos das tradições moram no Atlas dos Mundos. Passe o dedo pela árvore para acender os frutos e toque num deles para entrar."},
 {sig:"⟡",t:"O seu caminho",x:"O que você abre fica violeta e entra no seu caminho. O botão ⟡, no canto de cada app, leva ao mapa, ao tema da semana e a um guia que conhece todos os frutos."},
 {sig:"❦",t:"A árvore cresce com você",x:"A cada dia de caminho as raízes se espalham pela terra, e os frutos que você conclui ganham folhas. Tudo fica guardado só neste aparelho."}
];
/* versão clássica (hub2d): sem raízes nem toque de luz */
var cs=document.currentScript;
if(cs&&cs.hasAttribute("data-classica")){
 TELAS[0].x="Cada fruto é um app de prática e consulta, um em cada esfera da Árvore da Vida da Cabala: do jardim, na terra, ao Oráculo da Árvore, no alto, 10 ao todo. Os cursos das tradições moram no Atlas dos Mundos. Toque num fruto para entrar.";
 TELAS[2].x="Cada dia de caminho fica guardado, e os frutos que você conclui aparecem no mapa do ⟡. Tudo fica só neste aparelho.";
}
var aberto=false;
function visto(){try{return localStorage.getItem(KEY)==="1";}catch(e){return true;}}
function marca(){try{localStorage.setItem(KEY,"1");}catch(e){}}
function estilo(){if(document.getElementById("bv-estilo"))return;var s=document.createElement("style");s.id="bv-estilo";s.textContent=
".bv{position:fixed;inset:0;z-index:9500;display:grid;place-items:center;padding:20px;background:rgba(4,3,14,.72);backdrop-filter:blur(3px);opacity:0;transition:opacity .45s}"+
".bv.on{opacity:1}.bv-card{width:min(420px,100%);text-align:center;padding:28px 24px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(20,16,46,.96),rgba(8,6,22,.97));"+
"border:1px solid rgba(217,180,90,.55);box-shadow:0 0 40px rgba(217,180,90,.18);color:#ece0c8;font-family:'EB Garamond',Georgia,serif}"+
".bv-sig{font-size:40px;line-height:1;color:#f0d58a;text-shadow:0 0 18px rgba(240,213,138,.8);margin-bottom:10px}"+
".bv-t{font-family:'Cinzel','Trajan Pro',Georgia,serif;font-size:22px;letter-spacing:1.5px;color:#f0d58a;margin:0 0 10px}"+
".bv-x{font-size:18px;line-height:1.5;margin:0 0 18px;min-height:5.5em}"+
".bv-pts{display:flex;gap:8px;justify-content:center;margin-bottom:16px}.bv-pts i{width:8px;height:8px;border-radius:50%;background:rgba(240,213,138,.25);transition:background .3s}.bv-pts i.on{background:#f0d58a;box-shadow:0 0 8px #f0d58a}"+
".bv-bt{display:flex;gap:10px;justify-content:space-between}.bv-bt button{font-family:'Cinzel',Georgia,serif;font-size:13px;letter-spacing:1.3px;padding:11px 18px;border-radius:3px;cursor:pointer;min-height:44px}"+
".bv-pula{background:transparent;color:#c3b490;border:1px solid rgba(217,180,90,.35)}.bv-vai{flex:1;background:linear-gradient(180deg,#f0d58a,#c9a24c);color:#1a1430;border:none}"+
".bv-slide{animation:bvEntra .45s ease both}@keyframes bvEntra{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"+
"@media (prefers-reduced-motion:reduce){.bv,.bv-slide{transition:none;animation:none}}";
document.head.appendChild(s);}
function mostra(){
 if(aberto)return;aberto=true;estilo();
 var i=0,fundo=document.createElement("div");fundo.className="bv";fundo.setAttribute("role","dialog");fundo.setAttribute("aria-modal","true");fundo.setAttribute("aria-label","Apresentação da Árvore da Vida");
 fundo.innerHTML='<div class="bv-card"><div class="bv-slide"><div class="bv-sig"></div><h2 class="bv-t"></h2><p class="bv-x"></p></div><div class="bv-pts">'+TELAS.map(function(){return "<i></i>";}).join("")+'</div><div class="bv-bt"><button class="bv-pula" type="button">PULAR</button><button class="bv-vai" type="button">PRÓXIMO</button></div></div>';
 document.body.appendChild(fundo);
 var sl=fundo.querySelector(".bv-slide"),vai=fundo.querySelector(".bv-vai"),pula=fundo.querySelector(".bv-pula"),pts=fundo.querySelectorAll(".bv-pts i");
 function pinta(){var T=TELAS[i];sl.querySelector(".bv-sig").textContent=T.sig;sl.querySelector(".bv-t").textContent=T.t;sl.querySelector(".bv-x").textContent=T.x;
  sl.classList.remove("bv-slide");void sl.offsetWidth;sl.classList.add("bv-slide");
  for(var k=0;k<pts.length;k++)pts[k].classList.toggle("on",k===i);vai.textContent=i===TELAS.length-1?"COMEÇAR":"PRÓXIMO";pula.style.visibility=i===TELAS.length-1?"hidden":"visible";}
 function fecha(){marca();fundo.classList.remove("on");document.removeEventListener("keydown",tecla);setTimeout(function(){fundo.remove();aberto=false;},450);}
 function tecla(e){if(e.key==="Escape")fecha();else if(e.key==="ArrowRight"||e.key==="Enter"){e.preventDefault();vai.click();}else if(e.key==="ArrowLeft"&&i>0){i--;pinta();}}
 vai.onclick=function(){if(i<TELAS.length-1){i++;pinta();}else fecha();};pula.onclick=fecha;
 var x0=null;fundo.addEventListener("pointerdown",function(e){x0=e.clientX;});fundo.addEventListener("pointerup",function(e){if(x0==null)return;var dx=e.clientX-x0;x0=null;if(dx<-50&&i<TELAS.length-1){i++;pinta();}else if(dx>50&&i>0){i--;pinta();}});
 ["pointerdown","pointermove","pointerup","touchstart","touchmove","wheel"].forEach(function(t){fundo.addEventListener(t,function(e){e.stopPropagation();},{passive:true});});
 document.addEventListener("keydown",tecla);pinta();requestAnimationFrame(function(){fundo.classList.add("on");vai.focus();});
}
var pedida=/[?&]apresentacao=1/.test(location.search);
window.BOAS_VINDAS={
 talvez:function(){if(pedida||!visto())setTimeout(mostra,pedida?300:900);},
 mostra:mostra
};
if(pedida){try{history.replaceState(history.state,"",location.pathname);}catch(e){}setTimeout(mostra,1200);pedida=false;}
})();
