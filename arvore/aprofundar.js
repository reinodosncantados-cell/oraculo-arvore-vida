/* Aprofundar: camada opcional de texto mais denso, com obras de referência, presa a um tema da tela.
   Os temas de cada app ficam em /aprofundar/<app>.js (window.APROF = [{sel, txt, box, t, obras}]).
   A tela segue enxuta: o bloco só abre quando a pessoa toca em "Aprofundar". */
(function(){
"use strict";
var L=window.APROF;if(!L||!L.length)return;
var css=".ap-bloco{margin:12px 0 6px;border:1px solid rgba(217,180,90,.42);border-radius:12px;background:rgba(10,8,20,.6);text-align:left;color:inherit}"+
".ap-bloco>summary{cursor:pointer;list-style:none;padding:11px 15px;font-size:13px;letter-spacing:.09em;text-transform:uppercase;color:#e2c375}"+
".ap-bloco>summary::-webkit-details-marker{display:none}.ap-bloco>summary::after{content:' \\25BE';opacity:.7}.ap-bloco[open]>summary::after{content:' \\25B4'}"+
".ap-bloco .ap-c{padding:0 15px 13px}.ap-bloco .ap-c h4{margin:2px 0 8px;font-size:15px;font-weight:600;color:#f0d58a;letter-spacing:.02em;text-transform:none}"+
".ap-bloco .ap-c p{font-size:15.5px;line-height:1.62;margin:.2em 0 .85em;opacity:.95}"+
".ap-bloco .ap-o{margin-top:8px;padding-top:9px;border-top:1px solid rgba(217,180,90,.25)}"+
".ap-bloco .ap-o b{display:block;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#e2c375;margin-bottom:4px}"+
".ap-bloco .ap-o ul{margin:0;padding-left:18px}.ap-bloco .ap-o li{font-size:13.5px;line-height:1.45;opacity:.85;margin:3px 0}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function norm(s){return (s||"").replace(/\s+/g," ").trim().toLowerCase();}
function bloco(e){
  var d=document.createElement("details");d.className="ap-bloco";d.setAttribute("data-ap",e.id||e.txt||"");
  var s=document.createElement("summary");s.textContent="✦ Aprofundar"+(e.rot?": "+e.rot:"");d.appendChild(s);
  var c=document.createElement("div");c.className="ap-c";
  (e.secoes||[e]).forEach(function(q){
    if(q.tit){var h=document.createElement("h4");h.textContent=q.tit;c.appendChild(h);}
    (q.t||[]).forEach(function(p){var x=document.createElement("p");x.textContent=p;c.appendChild(x);});
  });
  var ob=e.obras||[];(e.secoes||[]).forEach(function(q){(q.obras||[]).forEach(function(r){if(ob.indexOf(r)<0)ob.push(r);});});
  if(ob.length){var o=document.createElement("div");o.className="ap-o";var b=document.createElement("b");b.textContent="Para ir às obras";o.appendChild(b);var u=document.createElement("ul");
    ob.forEach(function(r){var li=document.createElement("li");li.textContent=r;u.appendChild(li);});o.appendChild(u);c.appendChild(o);}
  d.appendChild(c);return d;
}
function aplica(){
  L.forEach(function(e){
    var alvo=norm(e.txt);
    document.querySelectorAll(e.sel||"h1,h2,h3").forEach(function(el){
      if(el.closest(".ap-bloco"))return;
      var t=norm(el.textContent);
      if(alvo&&(e.contem?t.indexOf(alvo)<0:t!==alvo))return;
      var box=e.box?el.closest(e.box):null;
      var chave=(e.id||e.txt||"").replace(/"/g,"");
      var raiz=box||el.parentElement;if(!raiz)return;
      if(raiz.querySelector('.ap-bloco[data-ap="'+chave+'"]'))return;
      var b=bloco(e);
      if(e.apos){var sib=el.nextElementSibling;while(sib&&!sib.matches(e.apos))sib=sib.nextElementSibling;if(sib){sib.insertAdjacentElement("afterend",b);return;}}
      if(box)box.appendChild(b);else if(e.depois==="titulo")el.insertAdjacentElement("afterend",b);else{var ass=null;for(var k=0;k<raiz.children.length;k++){if(/^\s*Elaborado por/.test(raiz.children[k].textContent||"")){ass=raiz.children[k];break;}}if(ass)raiz.insertBefore(b,ass);else raiz.appendChild(b);}
    });
  });
}
var tm=null;function agenda(){if(tm)return;tm=setTimeout(function(){tm=null;aplica();},120);}
aplica();
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var n=ms[i].target;if(n&&n.closest&&n.closest(".ap-bloco"))continue;agenda();return;}}).observe(document.body,{childList:true,subtree:true});
})();
