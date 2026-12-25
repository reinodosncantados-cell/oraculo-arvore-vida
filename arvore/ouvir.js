/* Ouvir em vez de ler (dez/2026): a voz do próprio aparelho lê o texto em português, frase a frase.
   Ouvir.ler(texto, aoAcabar) começa; Ouvir.parar() para; Ouvir.falando() diz se está lendo.
   Ouvir.botao(el, pegaTexto) liga um botão que alterna entre ouvir e parar. Nada sai do aparelho. */
(function(){
"use strict";
if(window.Ouvir)return;
var ok="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
var voz=null,fila=[],ativo=false,fimCb=null,botaoAtivo=null;
function escolheVoz(){if(!ok)return;var vs=speechSynthesis.getVoices()||[];
 voz=vs.filter(function(v){return /^pt(-|_)BR/i.test(v.lang);})[0]||vs.filter(function(v){return /^pt/i.test(v.lang);})[0]||null;}
if(ok){escolheVoz();try{speechSynthesis.addEventListener("voiceschanged",escolheVoz);}catch(e){speechSynthesis.onvoiceschanged=escolheVoz;}}
function frases(t){return (String(t||"").replace(/\s+/g," ").trim().match(/[^.!?;:]+[.!?;:]*\s*/g)||[]).reduce(function(a,f){f=f.trim();
 if(!f)return a;if(f.length>220){f.split(/,\s+/).forEach(function(p){a.push(p);});}else a.push(f);return a;},[]);}
function proxima(){if(!ativo)return;var f=fila.shift();if(!f){ativo=false;marca();var c=fimCb;fimCb=null;if(c)c();return;}
 var u=new SpeechSynthesisUtterance(f);u.lang="pt-BR";if(voz)u.voice=voz;u.rate=.95;u.pitch=1;
 u.onend=proxima;u.onerror=function(){ativo=false;marca();};speechSynthesis.speak(u);}
function ler(t,cb){if(!ok)return false;parar();fila=frases(t);if(!fila.length)return false;ativo=true;fimCb=cb||null;
 try{speechSynthesis.resume();}catch(e){}proxima();return true;}
function parar(){if(!ok)return;ativo=false;fila=[];fimCb=null;try{speechSynthesis.cancel();}catch(e){}marca();}
function marca(){if(botaoAtivo&&!ativo){botaoAtivo.textContent=botaoAtivo.getAttribute("data-rotulo")||"▶ Ouvir";botaoAtivo.setAttribute("aria-pressed","false");botaoAtivo=null;}}
function botao(el,pega){if(!el)return;if(!ok){el.hidden=true;return;}
 if(!el.getAttribute("data-rotulo"))el.setAttribute("data-rotulo",el.textContent);el.setAttribute("aria-pressed","false");
 el.addEventListener("click",function(e){e.preventDefault();
  if(ativo&&botaoAtivo===el){parar();return;}
  var t=typeof pega==="function"?pega():pega;if(ler(t)){botaoAtivo=el;el.textContent="■ Parar a leitura";el.setAttribute("aria-pressed","true");}});}
document.addEventListener("visibilitychange",function(){if(document.hidden&&ativo)parar();});
window.addEventListener("pagehide",parar);
window.Ouvir={ok:ok,ler:ler,parar:parar,falando:function(){return ativo;},botao:botao};
})();
