/* Ter no celular e lembrar todo dia (dez/2026).
   Um cartão discreto, fechado por padrão, com duas coisas opcionais:
   1. instalar o app na tela inicial (sem loja e sem custo);
   2. um lembrete diário na agenda do próprio celular, na hora escolhida
      (Google Agenda pelo link, ou arquivo de agenda para iPhone, Samsung e outras).
   Nada sai do aparelho: o lembrete fica na agenda da pessoa e ela apaga quando quiser.
   Uso: Instalar.montar(elemento, {app:"Mensagem do Dia", url:"/mensagem.html", lembrete:true}) */
(function(){
"use strict";
if(window.Instalar)return;
var pedido=null;
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();pedido=e;atualiza();});
window.addEventListener("appinstalled",function(){pedido=null;atualiza();});
function standalone(){try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;}catch(e){return false;}}
var ua=navigator.userAgent||"";
var ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var css=".inst{margin:18px auto 6px;max-width:560px;border:1px solid rgba(217,180,90,.3);border-radius:14px;background:rgba(10,8,22,.86);color:inherit;font-size:.92rem;text-align:left}"
+".inst summary{cursor:pointer;padding:11px 14px;color:#e8cf8a;list-style:none;font-size:.9rem}"
+".inst summary::-webkit-details-marker{display:none}"
+".inst summary:after{content:' ▾';opacity:.7}.inst[open] summary:after{content:' ▴'}"
+".inst .in{padding:0 14px 14px}.inst h4{margin:12px 0 4px;font-weight:normal;color:#e8cf8a;font-size:.86rem;letter-spacing:.04em}"
+".inst p{margin:4px 0 8px;line-height:1.5;opacity:.9}.inst .lin{display:flex;flex-wrap:wrap;gap:8px;align-items:center}"
+".inst button,.inst a.b{border:1px solid rgba(217,180,90,.45);background:rgba(217,180,90,.12);color:#f0d58a;border-radius:999px;padding:8px 14px;font:inherit;font-size:.86rem;text-decoration:none;cursor:pointer}"
+".inst input[type=time]{background:rgba(0,0,0,.35);border:1px solid rgba(217,180,90,.35);color:inherit;border-radius:8px;padding:7px 9px;font:inherit;color-scheme:dark}"
+".inst small{opacity:.75;font-size:.8rem}";
function estilo(){if(document.getElementById("inst-css"))return;var s=document.createElement("style");s.id="inst-css";s.textContent=css;document.head.appendChild(s);}
var vagas=[];
function blocoInstalar(){
  if(standalone())return "";
  if(pedido)return '<h4>Na tela inicial</h4><p>Instale e o app passa a abrir como aplicativo, sem loja e sem custo.</p><div class="lin"><button type="button" data-inst="1">Instalar</button></div>';
  if(ios)return '<h4>Na tela inicial</h4><p>No Safari, toque em Compartilhar (o quadrado com a seta) e depois em <b>Adicionar à Tela de Início</b>.</p>';
  return '<h4>Na tela inicial</h4><p>No Chrome do celular, abra o menu <b>⋮</b> e toque em <b>Adicionar à tela inicial</b> ou <b>Instalar app</b>.</p>';}
function hora(){try{return localStorage.getItem("lembrete_hora")||"08:00";}catch(e){return "08:00";}}
function blocoLembrete(o){
  return '<h4>Lembrete diário</h4><p>Um aviso por dia na agenda do seu celular, na hora que você escolher, com o link de '+o.app+'. Para parar, é só apagar o evento na agenda.</p>'
  +'<div class="lin"><label>Hora <input type="time" data-hora value="'+hora()+'"></label>'
  +'<button type="button" data-lem="g">Google Agenda</button><button type="button" data-lem="i">Outra agenda (iPhone, Samsung)</button></div>'
  +'<small>Nada fica guardado fora do seu aparelho.</small>';}
function desenha(v){var html=blocoInstalar()+(v.o.lembrete?blocoLembrete(v.o):"");
  if(!html){v.el.innerHTML="";return;}
  v.el.innerHTML='<details class="inst"'+(v.aberto?" open":"")+'><summary>'+(v.o.titulo||(v.o.lembrete?"✦ Ter no celular e lembrar todo dia":"✦ Ter no celular"))+'</summary><div class="in">'+html+'</div></details>';
  var d=v.el.querySelector("details");d.addEventListener("toggle",function(){v.aberto=d.open;});}
function atualiza(){vagas.forEach(function(v){if(document.body.contains(v.el))desenha(v);});}
function dois(n){return (n<10?"0":"")+n;}
function inicio(hm){var p=hm.split(":"),d=new Date();d.setHours(+p[0]||8,+p[1]||0,0,0);if(d.getTime()<Date.now()-60000)d.setDate(d.getDate()+1);return d;}
function fmt(d){return d.getFullYear()+dois(d.getMonth()+1)+dois(d.getDate())+"T"+dois(d.getHours())+dois(d.getMinutes())+"00";}
function link(o){return location.origin+o.url+(o.url.indexOf("?")<0?"?":"&")+"origem=lembrete";}
function google(o,hm){var d=inicio(hm),f=new Date(d.getTime()+5*60000),tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";}catch(e){}
  var u="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("✦ "+o.app)
   +"&dates="+fmt(d)+"/"+fmt(f)+"&recur="+encodeURIComponent("RRULE:FREQ=DAILY")
   +"&details="+encodeURIComponent((o.convite||"Um momento para você.")+"\n"+link(o))+(tz?"&ctz="+encodeURIComponent(tz):"");
  window.open(u,"_blank","noopener");}
function ics(o,hm){var d=inicio(hm),agora=new Date(),uid="lembrete-"+o.url.replace(/[^a-z0-9]/gi,"")+"-"+agora.getTime()+"@atlasdosmundos";
  var stamp=agora.toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z");
  var desc=((o.convite||"Um momento para você.")+"\\n"+link(o)).replace(/,/g,"\\,").replace(/;/g,"\\;");
  var t=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Thiago C Rodrigues//Atlas dos Mundos//PT","CALSCALE:GREGORIAN","METHOD:PUBLISH","BEGIN:VEVENT","UID:"+uid,"DTSTAMP:"+stamp,
    "DTSTART:"+fmt(d),"DURATION:PT5M","RRULE:FREQ=DAILY","SUMMARY:✦ "+o.app,"DESCRIPTION:"+desc,"URL:"+link(o),
    "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+o.app,"TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  var href="data:text/calendar;charset=utf-8,"+encodeURIComponent(t);
  if(ios){location.href=href;return;}
  var a=document.createElement("a");a.href=href;a.download="lembrete-"+(o.app||"app").toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g,"-")+".ics";document.body.appendChild(a);a.click();a.remove();}
function montar(el,o){if(!el)return;estilo();o=o||{};o.app=o.app||document.title;o.url=o.url||location.pathname;
  var v=null;vagas=vagas.filter(function(x){return document.body.contains(x.el);});
  for(var i=0;i<vagas.length;i++)if(vagas[i].el===el)v=vagas[i];
  if(!v){v={el:el,o:o,aberto:false};vagas.push(v);
    el.addEventListener("click",function(e){var b=e.target.closest("[data-inst],[data-lem]");if(!b)return;
      if(b.hasAttribute("data-inst")){if(pedido){pedido.prompt();pedido.userChoice.then(function(){pedido=null;atualiza();}).catch(function(){});}return;}
      var inp=el.querySelector("[data-hora]"),hm=(inp&&inp.value)||"08:00";try{localStorage.setItem("lembrete_hora",hm);}catch(_){}
      if(b.dataset.lem==="g")google(v.o,hm);else ics(v.o,hm);});}
  else v.o=o;
  desenha(v);}
function montarTodos(){document.querySelectorAll("[data-instalar]").forEach(function(el){var d=el.dataset;montar(el,{app:d.app,url:d.url,lembrete:el.hasAttribute("data-lembrete"),convite:d.convite,titulo:d.titulo});});}
window.Instalar={montar:montar,montarTodos:montarTodos};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",montarTodos);else montarTodos();
})();
