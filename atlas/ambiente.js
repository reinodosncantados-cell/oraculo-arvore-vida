/* Atlas dos Mundos: o céu segue a hora de quem visita, e um som ambiente opcional (desligado até a pessoa ligar).
   O som é gerado no próprio aparelho, sem arquivo: um acorde grave que respira e sinos raros. */
(function(){
"use strict";
/* ---------- céu pela hora ---------- */
var NOMES={madrugada:"Céu da madrugada",amanhecer:"Céu do amanhecer",dia:"Céu do dia",entardecer:"Céu do entardecer",noite:"Céu da noite"};
function fase(h){return h<5?"madrugada":h<7?"amanhecer":h<17?"dia":h<19?"entardecer":"noite";}
var FORCA=null;try{FORCA=new URLSearchParams(location.search).get("hora");}catch(e){}
function poeHora(){var f=NOMES[FORCA]?FORCA:fase(new Date().getHours());document.body.setAttribute("data-hora",f);
 var el=document.getElementById("ceu-hora");if(el)el.textContent=NOMES[f]+", pela sua hora.";}
poeHora();setInterval(poeHora,5*60*1000);

/* ---------- som ambiente ---------- */
var K="atlas_som",ctx=null,mestre=null,ligado=false,sinoT=0;
var bt=document.createElement("button");bt.type="button";bt.className="som-ambiente";
bt.setAttribute("aria-pressed","false");bt.setAttribute("aria-label","Som ambiente: desligado. Toque para ligar.");
bt.innerHTML='<span aria-hidden="true">♪</span><small>som</small>';
document.body.appendChild(bt);
function monta(){
 var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 ctx=new AC();mestre=ctx.createGain();mestre.gain.value=0;mestre.connect(ctx.destination);
 var filtro=ctx.createBiquadFilter();filtro.type="lowpass";filtro.frequency.value=520;filtro.Q.value=.4;filtro.connect(mestre);
 var lfo=ctx.createOscillator(),lfoG=ctx.createGain();lfo.frequency.value=.05;lfoG.gain.value=260;lfo.connect(lfoG);lfoG.connect(filtro.frequency);lfo.start();
 /* acorde em ré, bem grave, com as vozes levemente desafinadas para respirar */
 [[73.42,"sine",.22],[110,"triangle",.09],[146.83,"sine",.1],[220.5,"sine",.035],[110.6,"sine",.08]].forEach(function(v){
  var o=ctx.createOscillator(),g=ctx.createGain();o.type=v[1];o.frequency.value=v[0];g.gain.value=v[2];
  var tr=ctx.createOscillator(),trg=ctx.createGain();tr.frequency.value=.07+Math.random()*.08;trg.gain.value=v[2]*.45;tr.connect(trg);trg.connect(g.gain);tr.start();
  o.connect(g);g.connect(filtro);o.start();});
 return true;
}
var ESCALA=[587.33,659.25,739.99,880,987.77,1174.66,1318.51];
function sino(){
 if(!ligado||!ctx)return;var t=ctx.currentTime,f=ESCALA[(Math.random()*ESCALA.length)|0];
 [1,2.76].forEach(function(m,i){var o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=f*m;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(i?.012:.05,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+(i?2.2:5.5));
  o.connect(g);g.connect(mestre);o.start(t);o.stop(t+6);});
 sinoT=setTimeout(sino,4500+Math.random()*7000);
}
function liga(on,salvar){
 if(on&&!ctx&&!monta())return;
 ligado=on;bt.setAttribute("aria-pressed",on?"true":"false");bt.classList.toggle("on",on);
 bt.setAttribute("aria-label","Som ambiente: "+(on?"ligado. Toque para desligar.":"desligado. Toque para ligar."));
 if(salvar)try{localStorage.setItem(K,on?"1":"0");}catch(e){}
 if(!ctx)return;var t=ctx.currentTime;mestre.gain.cancelScheduledValues(t);mestre.gain.setValueAtTime(mestre.gain.value,t);
 if(on){if(ctx.state==="suspended")ctx.resume();mestre.gain.linearRampToValueAtTime(.32,t+2.5);clearTimeout(sinoT);sinoT=setTimeout(sino,1800);}
 else{mestre.gain.linearRampToValueAtTime(0,t+.8);clearTimeout(sinoT);setTimeout(function(){if(!ligado&&ctx)ctx.suspend();},900);}
}
bt.addEventListener("click",function(){liga(!ligado,true);});
/* quem deixou ligado da última vez: liga no primeiro toque na página (o navegador só deixa tocar depois de um toque) */
var quer=false;try{quer=localStorage.getItem(K)==="1";}catch(e){}
if(quer){bt.classList.add("espera");
 var prim=function(e){if(e.target.closest&&e.target.closest(".som-ambiente"))return;removeEventListener("pointerdown",prim,true);bt.classList.remove("espera");liga(true,false);};
 addEventListener("pointerdown",prim,true);}
document.addEventListener("visibilitychange",function(){if(!ctx)return;if(document.hidden)ctx.suspend();else if(ligado)ctx.resume();});
/* ao sair por um link, o som some devagar junto com a passagem dourada */
addEventListener("pagehide",function(){if(ctx)try{ctx.close();}catch(e){}});
})();
