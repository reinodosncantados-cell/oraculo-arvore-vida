/* Atlas dos Mundos: o tempo e o céu da cidade de quem visita (dez/2026).
   Só liga se a pessoa tocar em "Tempo e céu da minha cidade" e o navegador permitir a localização.
   A posição fica só neste aparelho, arredondada (cerca de 10 km). O tempo vem do Open-Meteo, gratuito e sem cadastro.
   Chuva, neblina e vento aparecem de leve sobre a pintura; o som de chuva só toca se o som ambiente estiver ligado.
   Sírius e o Cão Maior giram para a posição em que estão agora no céu da cidade. Sem permissão, tudo segue como antes. */
(function(){
"use strict";
var KL="atlas_tempo_local",KC="atlas_tempo_cache";
var calmo=document.documentElement.classList.contains("calma")||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
function ler(k){try{return JSON.parse(localStorage.getItem(k)||"null");}catch(e){return null;}}
function grava(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var local=ler(KL),estado=null,fraseT="";

/* ---------- botão e linha ---------- */
var bt=document.createElement("button");bt.type="button";bt.className="tempo-bt";
var linha=document.createElement("p");linha.className="tempo-linha";linha.hidden=true;
function poeUI(){
 var aj=document.getElementById("ajustes-corpo"),ref=document.querySelector(".calma-bt")||document.querySelector(".modos");
 if(!bt.parentNode){if(aj)aj.appendChild(bt);else if(ref)ref.insertAdjacentElement("afterend",bt);}
 var leg=document.querySelector(".ceu-legenda")||document.querySelector(".ceu-dica");
 if(leg&&!linha.parentNode)leg.insertAdjacentElement("afterend",linha);
 bt.textContent=local?"☂ Esquecer minha cidade":"☂ Tempo e céu da minha cidade";
 bt.setAttribute("aria-label",local?"Esquecer a localização guardada e voltar ao céu de sempre":"Usar a localização aproximada para o tempo e o céu da sua cidade");
}
bt.addEventListener("click",function(){
 if(local){local=null;grava(KL,null);grava(KC,null);estado=null;fraseT="";limpa();poeUI();linha.hidden=true;return;}
 if(!navigator.geolocation){mostra("Este navegador não informa a localização.");return;}
 mostra("Esperando a permissão do navegador…");
 navigator.geolocation.getCurrentPosition(function(p){
  local={lat:Math.round(p.coords.latitude*10)/10,lon:Math.round(p.coords.longitude*10)/10};grava(KL,local);poeUI();atualiza(true);
 },function(){mostra("Sem a localização, o Atlas segue com o céu de sempre.");setTimeout(function(){if(!local)linha.hidden=true;},5000);},
 {enableHighAccuracy:false,maximumAge:36e5,timeout:15000});
});
function mostra(t){linha.textContent=t;linha.hidden=false;}

/* ---------- o tempo ---------- */
function atualiza(forca){
 if(!local)return;
 var c=ler(KC);
 if(!forca&&c&&c.lat===local.lat&&c.lon===local.lon&&Date.now()-c.t<30*60*1000){aplica(c.d);return;}
 var u="https://api.open-meteo.com/v1/forecast?latitude="+local.lat+"&longitude="+local.lon+"&current=weather_code,wind_speed_10m,wind_direction_10m,cloud_cover&timezone=auto";
 fetch(u).then(function(r){return r.json();}).then(function(j){
  var d=j&&j.current;if(!d)return;var dd={cod:d.weather_code,vento:d.wind_speed_10m,dir:d.wind_direction_10m,nuvens:d.cloud_cover};
  grava(KC,{lat:local.lat,lon:local.lon,t:Date.now(),d:dd});aplica(dd);
 }).catch(function(){ceuReal();});
}
function tipo(c){
 if(c==null)return"";
 if(c>=95)return"trovoada";if((c>=51&&c<=67)||(c>=80&&c<=82))return"chuva";if((c>=71&&c<=77)||c===85||c===86)return"neve";
 if(c===45||c===48)return"neblina";return"";
}
function aplica(d){
 estado={tipo:tipo(d.cod),vento:d.vento||0,dir:d.dir||0,nuvens:d.nuvens||0};
 var t=estado.tipo,v=estado.vento,frase="";
 if(t==="chuva")frase="Chove agora na sua região.";else if(t==="trovoada")frase="Chuva com trovoada na sua região.";
 else if(t==="neblina")frase="Há neblina na sua região.";else if(t==="neve")frase="Cai neve na sua região.";
 if(v>=25)frase+=(frase?" ":"")+"Venta forte, "+Math.round(v)+" km/h.";
 document.documentElement.setAttribute("data-tempo",t||"limpo");
 document.dispatchEvent(new CustomEvent("atlas-tempo",{detail:estado}));
 fraseT=frase;desenha();ceuReal();
}

/* ---------- chuva, neblina e vento sobre a pintura ---------- */
var cv=null,cx=null,gotas=[],nevoa=[],raf=0,W=0,H=0;
function limpa(){document.documentElement.removeAttribute("data-tempo");cancelAnimationFrame(raf);raf=0;if(cv){cv.remove();cv=null;}
 document.dispatchEvent(new CustomEvent("atlas-tempo",{detail:{tipo:""}}));pintaCeuReal(null);}
function tamanho(){if(!cv)return;W=cv.width=innerWidth;H=cv.height=innerHeight;}
function desenha(){
 if(!estado)return;var t=estado.tipo,ventoso=estado.vento>=25;
 if(!t&&!ventoso){if(cv){cancelAnimationFrame(raf);raf=0;cv.remove();cv=null;}return;}
 if(!cv){cv=document.createElement("canvas");cv.className="tempo-tela";cv.setAttribute("aria-hidden","true");
  var f=document.querySelector(".fundo");(f&&f.parentNode||document.body).insertBefore(cv,f?f.nextSibling:null);addEventListener("resize",tamanho);}
 tamanho();cx=cv.getContext("2d");
 /* inclinação da chuva pelo vento: até cerca de 35 graus */
 var incl=Math.min(estado.vento/60,.7)*(Math.sin(estado.dir*Math.PI/180)>=0?1:-1);
 var n=t==="chuva"||t==="trovoada"?Math.min(160,Math.round(W*H/9000)):t==="neve"?70:ventoso?26:0;
 gotas=[];for(var i=0;i<n;i++)gotas.push({x:Math.random()*W,y:Math.random()*H,v:.6+Math.random()*.8,l:8+Math.random()*12});
 nevoa=[];if(t==="neblina")for(i=0;i<7;i++)nevoa.push({x:Math.random()*W,y:H*(.25+Math.random()*.6),r:W*(.35+Math.random()*.35),v:.08+Math.random()*.15});
 if(calmo){quadro(incl,t,ventoso,0);return;}
 cancelAnimationFrame(raf);var ant=performance.now();
 (function anda(ag){var dt=Math.min(50,ag-ant);ant=ag;quadro(incl,t,ventoso,dt);raf=requestAnimationFrame(anda);})(ant);
}
function quadro(incl,t,ventoso,dt){
 cx.clearRect(0,0,W,H);var k=dt/16;
 if(t==="neblina"){nevoa.forEach(function(nv){nv.x+=nv.v*k*(1+estado.vento/20);if(nv.x-nv.r>W)nv.x=-nv.r;
  var g=cx.createRadialGradient(nv.x,nv.y,0,nv.x,nv.y,nv.r);g.addColorStop(0,"rgba(220,226,235,.08)");g.addColorStop(1,"rgba(220,226,235,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H);});}
 if(t==="chuva"||t==="trovoada"){cx.strokeStyle="rgba(200,215,240,.32)";cx.lineWidth=1;cx.beginPath();
  gotas.forEach(function(g){var vy=g.v*14*k;g.y+=vy;g.x+=vy*incl;if(g.y>H){g.y=-g.l;g.x=Math.random()*W;}if(g.x>W)g.x-=W;if(g.x<0)g.x+=W;
   cx.moveTo(g.x,g.y);cx.lineTo(g.x-g.l*incl*.9,g.y-g.l);});cx.stroke();}
 else if(t==="neve"){cx.fillStyle="rgba(255,255,255,.6)";gotas.forEach(function(g){g.y+=g.v*1.4*k;g.x+=Math.sin(g.y/40)*.4+incl*k;if(g.y>H){g.y=-4;g.x=Math.random()*W;}
   cx.beginPath();cx.arc(g.x,g.y,1.4,0,6.3);cx.fill();});}
 else if(ventoso){cx.strokeStyle="rgba(255,240,210,.12)";cx.lineWidth=1;var dir=incl>=0?1:-1;
  gotas.forEach(function(g){g.x+=dir*g.v*6*k;g.y+=Math.sin((g.x+g.l*40)/90)*.3;if(g.x>W+60)g.x=-60;if(g.x<-60)g.x=W+60;
   cx.beginPath();cx.moveTo(g.x,g.y);cx.quadraticCurveTo(g.x-dir*20,g.y-3,g.x-dir*44,g.y);cx.stroke();});}
}

/* ---------- Sírius no céu da cidade ---------- */
/* Sírius: ascensão reta 101,287°, declinação -16,716° (J2000) */
function astro(lat,lon,quando){
 var rad=Math.PI/180,jd=quando/864e5+2440587.5,d=jd-2451545;
 var gmst=(280.46061837+360.98564736629*d)%360,lst=(gmst+lon+360)%360,H=(lst-101.287+360)%360*rad;
 var de=-16.716*rad,fi=lat*rad;
 var alt=Math.asin(Math.sin(fi)*Math.sin(de)+Math.cos(fi)*Math.cos(de)*Math.cos(H));
 var az=Math.atan2(-Math.sin(H),Math.tan(de)*Math.cos(fi)-Math.sin(fi)*Math.cos(H));
 var q=Math.atan2(Math.sin(H),Math.tan(fi)*Math.cos(de)-Math.sin(de)*Math.cos(H));
 return{alt:alt/rad,az:((az/rad)+360)%360,q:q/rad};
}
var RUMOS=["norte","nordeste","leste","sudeste","sul","sudoeste","oeste","noroeste"];
function pintaCeuReal(p){
 window.ATLAS_ROT=p&&p.alt>0?p.q:0;if(typeof window.atlasPintaCeu==="function")window.atlasPintaCeu();
 var c=document.getElementById("ceu");if(c)c.classList.toggle("abaixo",!!(p&&p.alt<0));
}
function ceuReal(){
 if(!local){pintaCeuReal(null);return;}
 var p=astro(local.lat,local.lon,Date.now());pintaCeuReal(p);
 var s=p.alt>0?"Agora, no céu da sua cidade, Sírius está "+Math.round(p.alt)+"° acima do horizonte, para o "+RUMOS[Math.round(p.az/45)%8]+", e o Cão Maior aparece nesta posição."
  :"Agora Sírius está abaixo do horizonte da sua cidade; quando subir, o Cão Maior gira aqui para a posição em que aparece no céu.";
 mostra((fraseT?fraseT+" ":"")+s);
}

/* ---------- começo ---------- */
function inicia(){poeUI();if(local){ceuReal();atualiza(false);}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inicia);else inicia();
setInterval(function(){if(local){ceuReal();atualiza(false);}},5*60*1000);
document.addEventListener("visibilitychange",function(){if(!document.hidden&&local)atualiza(false);});
})();
