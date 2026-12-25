/* Toque leve (dez/2026): uma vibração curta ao virar uma carta ou tocar um fruto, em celulares que vibram.
   Não vibra no modo calma do Atlas nem com "reduzir movimento" ligado no aparelho. */
(function(){
"use strict";
function pode(){
 if(!navigator.vibrate)return false;
 try{if(localStorage.getItem("atlas_calma")==="1"||localStorage.getItem("arvore_vibra")==="0")return false;}catch(e){}
 if(document.documentElement.classList.contains("calma"))return false;
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return false;
 return true;
}
var ult=0;
window.toqueLeve=function(){var t=Date.now();if(t-ult<250||!pode())return;ult=t;try{navigator.vibrate(12);}catch(e){}};
/* qualquer carta que receba a classe "virada" vibra uma vez */
if("MutationObserver" in window){
 new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];
  if(m.attributeName==="class"&&m.target.classList&&m.target.classList.contains("virada")&&!(m.oldValue||"").match(/\bvirada\b/)){window.toqueLeve();return;}}})
 .observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:["class"],attributeOldValue:true});
}
})();
