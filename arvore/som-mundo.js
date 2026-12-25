/* Som ambiente de cada mundo (dez/2026): floresta no Círculo, fogo na roda da Mesa, água nas Ervas, sinos na Árvore.
   Gerado no próprio aparelho, sem arquivo. Começa desligado; só toca depois que a pessoa toca no botão ♪.
   Uso: <script src="/arvore/som-mundo.js" data-som="floresta|fogo|agua|sinos"></script>
   A Mesa das Raízes troca o som com o cenário: SomMundo.tipo("fogo"). */
(function(){
"use strict";
var eu=document.currentScript,TIPO=(eu&&eu.getAttribute("data-som"))||"sinos";
var NOMES={floresta:"floresta",fogo:"fogo",agua:"água",sinos:"sinos"};
var K="som_mundo_"+location.pathname.replace(/[^a-z]/gi,"");
var ctx=null,mestre=null,ligado=false,fontes=[],timers=[];
var bt=document.createElement("button");bt.type="button";bt.className="som-mundo";
var css=document.createElement("style");
css.textContent=".som-mundo{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:40;width:44px;height:44px;border-radius:50%;border:1px solid rgba(233,199,123,.45);background:rgba(10,14,34,.72);color:#e9c77b;font:16px Georgia,serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}"+
 ".som-mundo small{font:9px Georgia,serif;letter-spacing:.5px;margin-top:2px;opacity:.85}.som-mundo:not(.on) b{opacity:.5;text-decoration:line-through}.som-mundo.on{box-shadow:0 0 14px rgba(233,199,123,.4)}"+
 ".som-mundo.espera{border-style:dashed}";
document.head.appendChild(css);
function rotulo(){bt.innerHTML='<b aria-hidden="true">♪</b><small>'+NOMES[TIPO]+'</small>';
 bt.setAttribute("aria-pressed",ligado?"true":"false");bt.classList.toggle("on",ligado);
 bt.setAttribute("aria-label","Som de "+NOMES[TIPO]+": "+(ligado?"ligado. Toque para desligar.":"desligado. Toque para ligar."));}
function poe(){if(!bt.parentNode)document.body.appendChild(bt);rotulo();}
if(document.body)poe();else document.addEventListener("DOMContentLoaded",poe);

function ruido(seg,marrom){var b=ctx.createBuffer(1,ctx.sampleRate*seg,ctx.sampleRate),d=b.getChannelData(0),u=0;
 for(var i=0;i<d.length;i++){var w=Math.random()*2-1;if(marrom){u=(u+.02*w)/1.02;d[i]=u*3.5;}else d[i]=w;}return b;}
function laco(buf,ganho,filtros){var s=ctx.createBufferSource();s.buffer=buf;s.loop=true;var g=ctx.createGain();g.gain.value=ganho;var n=s;
 (filtros||[]).forEach(function(f){var q=ctx.createBiquadFilter();q.type=f[0];q.frequency.value=f[1];if(f[2])q.Q.value=f[2];n.connect(q);n=q;});
 n.connect(g);g.connect(mestre);s.start();fontes.push(s);return g;}
function respira(g,base,amp,hz){var l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=hz;lg.gain.value=amp;l.connect(lg);lg.connect(g.gain);g.gain.value=base;l.start();fontes.push(l);}
function vez(fn,min,max){var t;(function prox(){t=setTimeout(function(){if(ligado)fn();prox();},min+Math.random()*(max-min));timers.push(t);})();}
function tom(f,dur,vol,tipo,de){var t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=tipo||"sine";o.frequency.setValueAtTime(f,t);
 if(de)o.frequency.exponentialRampToValueAtTime(de,t+dur*.6);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);g.connect(mestre);o.start(t);o.stop(t+dur+.05);}
function estalo(vol,corte){var t=ctx.currentTime,s=ctx.createBufferSource();s.buffer=ruido(.06);var f=ctx.createBiquadFilter();f.type="highpass";f.frequency.value=corte;
 var g=ctx.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.05+Math.random()*.06);s.connect(f);f.connect(g);g.connect(mestre);s.start(t);}

function monta(){
 var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 ctx=new AC();mestre=ctx.createGain();mestre.gain.value=0;mestre.connect(ctx.destination);return true;}
function para(){fontes.forEach(function(s){try{s.stop();}catch(e){}});fontes=[];timers.forEach(clearTimeout);timers=[];}
function toca(){
 para();
 if(TIPO==="floresta"){var v=laco(ruido(4),.0,[["lowpass",700],["highpass",120]]);respira(v,.22,.1,.07);
  vez(function(){var f=2600+Math.random()*1600;tom(f,.18,.035,"sine",f*1.25);setTimeout(function(){tom(f*1.1,.14,.03,"sine",f*.9);},160);},3500,9000);
  vez(function(){tom(420+Math.random()*80,.5,.02,"triangle",380);},9000,20000);}
 else if(TIPO==="fogo"){var r=laco(ruido(4,true),.0,[["lowpass",400]]);respira(r,.35,.1,.3);laco(ruido(3),.03,[["bandpass",1800,.7]]);
  vez(function(){var k=1+Math.floor(Math.random()*3);for(var i=0;i<k;i++)setTimeout(function(){estalo(.12+Math.random()*.12,1500+Math.random()*2500);},i*(40+Math.random()*90));},250,1400);}
 else if(TIPO==="agua"){var a=laco(ruido(4),.0,[["bandpass",1100,.6]]);respira(a,.14,.05,.45);laco(ruido(4,true),.25,[["lowpass",500]]);
  vez(function(){var f=700+Math.random()*900;tom(f,.12,.03,"sine",f*1.6);},700,2600);}
 else{var p=ctx.createOscillator(),pg=ctx.createGain();p.type="sine";p.frequency.value=196;pg.gain.value=.02;p.connect(pg);pg.connect(mestre);p.start();fontes.push(p);
  var E=[523.25,587.33,659.25,783.99,880,1046.5];vez(function(){var f=E[(Math.random()*E.length)|0];tom(f,5,.045);tom(f*2.76,2,.008);},3500,9000);}
}
function liga(on,salvar){
 if(on&&!ctx&&!monta())return;ligado=on;rotulo();bt.classList.remove("espera");
 if(salvar)try{localStorage.setItem(K,on?"1":"0");}catch(e){}
 if(!ctx)return;var t=ctx.currentTime;mestre.gain.cancelScheduledValues(t);mestre.gain.setValueAtTime(mestre.gain.value,t);
 if(on){if(ctx.state==="suspended")ctx.resume();toca();mestre.gain.linearRampToValueAtTime(.5,t+2);}
 else{mestre.gain.linearRampToValueAtTime(0,t+.8);setTimeout(function(){if(!ligado){para();ctx.suspend();}},900);}
}
bt.addEventListener("click",function(){liga(!ligado,true);});
/* quem deixou ligado da última vez: volta no primeiro toque (o navegador só toca som depois de um toque) */
var quer=false;try{quer=localStorage.getItem(K)==="1";}catch(e){}
if(quer){bt.classList.add("espera");var prim=function(e){if(e.target.closest&&e.target.closest(".som-mundo"))return;removeEventListener("pointerdown",prim,true);liga(true,false);};addEventListener("pointerdown",prim,true);}
document.addEventListener("visibilitychange",function(){if(!ctx)return;if(document.hidden)ctx.suspend();else if(ligado)ctx.resume();});
addEventListener("pagehide",function(){if(ctx)try{ctx.close();}catch(e){}});
window.SomMundo={tipo:function(t){if(!NOMES[t]||t===TIPO)return;TIPO=t;rotulo();if(ligado&&ctx)toca();},ligado:function(){return ligado;}};
})();
