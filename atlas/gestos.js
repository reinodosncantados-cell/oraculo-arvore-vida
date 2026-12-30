/* Os mesmos gestos em todos os mundos (dez/2026): Ouvir, Aprofundar, Guardar e Presentear.
   Gestos.guardar({app,titulo,txt,url}) põe uma página no Caderno, neste aparelho.
   Gestos.presentear({tipo,titulo,caminho,imagem}) abre o WhatsApp de quem envia com a mensagem e o link do presente.
   Gestos.chegada({tipo}) mostra, a quem abre um link de presente, o envelope antes do conteúdo. */
(function(){
"use strict";
if(window.Gestos)return;
var SITE="https://atlasdosmundos.vercel.app",LS=null;try{LS=window.localStorage;}catch(e){}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function limpa(x){return String(x||"").replace(/[<>\u0000-\u001f]/g,"").replace(/\s+/g," ").trim().slice(0,40);}
function css(){if(document.getElementById("gestos-css"))return;var st=document.createElement("style");st.id="gestos-css";
 st.textContent=".gs-fundo{position:fixed;inset:0;z-index:99980;background:rgba(4,5,14,.9);display:flex;align-items:center;justify-content:center;padding:18px}"+
 ".gs-caixa{width:min(440px,100%);max-height:92vh;overflow:auto;background:#0d1028;color:#f4ead2;border:1px solid rgba(233,199,123,.45);border-radius:18px;padding:20px 18px;box-shadow:0 20px 60px rgba(0,0,0,.6);font-family:'EB Garamond',Georgia,serif}"+
 ".gs-caixa h3{font:600 20px 'Cinzel',Georgia,serif;color:#ffe3a3;margin:0 0 6px}.gs-caixa p{margin:6px 0;font-size:16px;line-height:1.45}.gs-caixa .gs-f{color:#cdbf9f;font-size:14.5px}"+
 ".gs-caixa label{display:block;font-size:14px;color:#cdbf9f;margin:10px 0 3px}.gs-caixa input{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid rgba(233,199,123,.4);background:rgba(255,255,255,.06);color:#f4ead2;font:16px 'EB Garamond',Georgia,serif}"+
 ".gs-bts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.gs-bts button,.gs-bts a{flex:1 1 auto;padding:10px 14px;border-radius:999px;border:1px solid rgba(233,199,123,.55);background:none;color:#ffe3a3;font:600 13.5px 'Cinzel',Georgia,serif;letter-spacing:.5px;cursor:pointer;text-align:center;text-decoration:none}"+
 ".gs-bts .gs-forte{background:linear-gradient(180deg,#f6d98f,#c9963f);color:#2a1a05;border:0}"+
 ".gs-env{position:fixed;inset:0;z-index:99985;background:radial-gradient(ellipse at 50% 40%,#1b1f45,#05060f 75%);display:flex;align-items:center;justify-content:center;padding:22px;text-align:center;transition:opacity .9s ease}"+
 ".gs-env.sai{opacity:0;pointer-events:none}.gs-env .gs-selo{font-size:54px;color:#ffe3a3;text-shadow:0 0 24px rgba(255,227,163,.6);animation:gsPulsa 2.4s ease-in-out infinite}"+
 ".gs-env h2{font:600 26px 'Cinzel',Georgia,serif;color:#ffe3a3;margin:10px 0 4px}.gs-env p{color:#f4ead2;font:18px 'EB Garamond',Georgia,serif;max-width:420px;margin:6px auto}"+
 ".gs-env button{margin-top:18px;padding:12px 26px;border-radius:999px;border:0;background:linear-gradient(180deg,#f6d98f,#c9963f);color:#2a1a05;font:600 15px 'Cinzel',Georgia,serif;cursor:pointer}"+
 ".gs-env small{display:block;margin-top:22px;color:#cdbf9f;font:14px 'EB Garamond',Georgia,serif}.gs-env small a{color:#ffe3a3}"+
 "@keyframes gsPulsa{50%{transform:scale(1.08)}}@media (prefers-reduced-motion:reduce){.gs-env .gs-selo{animation:none}.gs-env{transition:none}}"+
 ".gs-toast{position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;background:#0d1028;color:#f4ead2;border:1px solid rgba(233,199,123,.5);border-radius:999px;padding:9px 16px;font:15px 'EB Garamond',Georgia,serif;box-shadow:0 8px 24px rgba(0,0,0,.5)}.gs-toast a{color:#ffe3a3;margin-left:8px}";
 document.head.appendChild(st);}
function toast(t,link){css();var a=document.querySelector(".gs-toast");if(a)a.remove();a=document.createElement("div");a.className="gs-toast";a.setAttribute("role","status");
 a.innerHTML=esc(t)+(link?'<a href="'+esc(link[1])+'">'+esc(link[0])+'</a>':"");document.body.appendChild(a);setTimeout(function(){a.remove();},3200);}
function guardar(o){if(!LS)return false;var id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),ag=Date.now();
 var u=o.url||location.href;try{var x=new URL(u,location.href);["presente","para","de"].forEach(function(k){x.searchParams.delete(k);});u=x.toString();}catch(e){}
 try{LS.setItem("caderno_n_"+id,JSON.stringify({v:1,id:id,criada:ag,atual:ag,tipo:"trecho",folha:"pautada",
  trecho:{txt:String(o.txt||"").slice(0,4000),app:o.app||document.title,url:u,antes:"",depois:""},texto:o.titulo?String(o.titulo):"",tracos:[],alt:900}));}
 catch(e){toast("Não coube no aparelho. Libere espaço e tente de novo.");return false;}
 try{if(LS.getItem("arvore_vibra")!=="0"&&navigator.vibrate)navigator.vibrate(14);}catch(e){}
 toast("Guardado no Caderno.",["Abrir","/caderno.html#n="+id]);return true;}
function link(o,p){var c=o.caminho||location.pathname+location.search;var x;try{x=new URL(c,SITE);}catch(e){x=new URL("/",SITE);}
 x.searchParams.set("presente","1");if(p.para)x.searchParams.set("para",p.para);if(p.de)x.searchParams.set("de",p.de);return SITE+x.pathname+x.search+x.hash;}
function presentear(o){css();var meu="";try{meu=LS.getItem("baralhovivo_meunome")||"";}catch(e){}
 var f=document.createElement("div");f.className="gs-fundo";f.setAttribute("role","dialog");f.setAttribute("aria-label","Presentear");
 f.innerHTML='<div class="gs-caixa"><h3>Presentear</h3><p>Mande '+esc(o.tipo||"este texto")+', \u201c'+esc(o.titulo||"")+'\u201d, para alguém. Quem receber abre um envelope e depois o presente.</p>'+
  '<label for="gs-para">Para quem? (opcional)</label><input id="gs-para" maxlength="40" placeholder="o nome de quem vai receber">'+
  '<label for="gs-de">Seu nome, para aparecer no presente (opcional)</label><input id="gs-de" maxlength="40" placeholder="como a pessoa conhece você" value="'+esc(meu)+'">'+
  '<div class="gs-bts"><button type="button" class="gs-forte" data-z>Enviar pelo WhatsApp</button>'+(o.imagem?'<button type="button" data-i>Como imagem</button>':'')+'<button type="button" data-x>Fechar</button></div>'+
  '<p class="gs-f">O WhatsApp abre com a mensagem pronta e o link. Você escolhe a conversa e envia.</p></div>';
 document.body.appendChild(f);
 function dados(){var p={para:limpa(f.querySelector("#gs-para").value),de:limpa(f.querySelector("#gs-de").value)};try{LS.setItem("baralhovivo_meunome",p.de);}catch(e){}return p;}
 f.addEventListener("click",function(e){var b=e.target.closest("button");if(e.target===f||(b&&b.hasAttribute("data-x"))){f.remove();return;}if(!b)return;
  if(b.hasAttribute("data-z")){var p=dados(),tx=(p.para?p.para+", e":"E")+"scolhi "+(o.tipo||"um texto")+" do Atlas dos Mundos pensando em você: \u201c"+(o.titulo||"")+"\u201d. Abra o presente: "+link(o,p);
   window.open("https://wa.me/?text="+encodeURIComponent(tx),"_blank","noopener");return;}
  if(b.hasAttribute("data-i")){f.remove();try{o.imagem();}catch(x){}}});
 setTimeout(function(){var i=f.querySelector("#gs-para");if(i)i.focus();},50);}
function chegada(o){var q;try{q=new URLSearchParams(location.search);}catch(e){return;}if(q.get("presente")!=="1")return;
 css();var para=limpa(q.get("para")),de=limpa(q.get("de"));
 var env=document.createElement("div");env.className="gs-env";env.setAttribute("role","dialog");env.setAttribute("aria-label","Um presente para você");
 env.innerHTML='<div><div class="gs-selo" aria-hidden="true">✉</div><h2>Um presente para você</h2>'+(para?'<p>Para '+esc(para)+'</p>':'')+
  '<p>'+(de?esc(de):"Alguém")+' escolheu '+esc(o&&o.tipo||"um texto")+' do Atlas dos Mundos pensando em você.</p><button type="button">Abrir o presente</button>'+
  '<small>O Atlas dos Mundos reúne apps de autoconhecimento, cursos e contos de Thiago C Rodrigues. <a href="/atlas-dos-mundos">Conhecer o Atlas</a></small></div>';
 document.body.appendChild(env);var bt=env.querySelector("button");setTimeout(function(){bt.focus();},60);
 bt.addEventListener("click",function(){env.classList.add("sai");setTimeout(function(){env.remove();},950);
  try{var u=new URL(location.href);["presente","para","de"].forEach(function(k){u.searchParams.delete(k);});history.replaceState(history.state,"",u);}catch(e){}});}
window.Gestos={guardar:guardar,presentear:presentear,chegada:chegada,toast:toast};
})();
