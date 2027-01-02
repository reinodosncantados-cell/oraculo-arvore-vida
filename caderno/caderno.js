/* Caderno do Atlas dos Mundos.
   Um caderno de bolso: guarda os trechos salvos nos apps (arvore/notas.js) e as páginas próprias,
   escritas pelo teclado, à mão com caneta ou dedo, com desenhos e formas.
   Cada página é uma chave no navegador (caderno_n_<id>); com a conta única, segue para a nuvem
   pela conta/conta.js, como os demais apps, e aparece no celular e no PC.
   Coordenadas dos traços em unidades da folha: 600 de largura, para a página ter o mesmo desenho em qualquer tela. */
(function(){
"use strict";
var PREF="caderno_n_",W=600,L=48,ALT0=900,MAXC=780000;
var LS=null;try{LS=window.localStorage;}catch(e){}
function $(s,r){return (r||document).querySelector(s);}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var calmo=false;try{calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
function vibra(ms){try{if(LS&&LS.getItem("arvore_vibra")==="0")return;if(navigator.vibrate)navigator.vibrate(ms||12);}catch(e){}}

/* ---------- as notas ---------- */
var notas=[],rascunho=null;
function ler(id){try{var v=JSON.parse(LS.getItem(PREF+id));return v&&v.id?v:null;}catch(e){return null;}}
function carregaTodas(){
 var r=[];if(!LS){notas=r;return;}
 importaDosApps();
 var aberta=pg&&pg.n&&pg.n.__mudou?pg.n:null;
 for(var i=0;i<LS.length;i++){var k=LS.key(i);if(k&&k.indexOf(PREF)===0){var n=ler(k.slice(PREF.length));if(n)r.push(aberta&&aberta.id===n.id?aberta:n);}}
 r.sort(function(a,b){return (b.atual||0)-(a.atual||0);});
 notas=r;
}
/* um caderno só (dez/2026): o que se registra nos Animais, nas Ervas, na Mensagem do Dia e no Diário de Sonhos
   aparece aqui também, como página do caderno com o nome do app e o caminho de volta.
   A cópia vai uma vez para cada registro; se a pessoa apagar a página aqui, ela não volta.
   Se o registro mudar no app e a página não tiver sido escrita aqui, a página acompanha. */
var IMPK="caderno_importados_v1",ARC=["O Louco","O Mago","A Sacerdotisa","A Imperatriz","O Imperador","O Hierofante","Os Enamorados","O Carro","A Força","O Eremita","A Roda da Fortuna","A Justiça","O Enforcado","A Morte","A Temperança","O Diabo","A Torre","A Estrela","A Lua","O Sol","O Julgamento","O Mundo"];
var importou=false;
function lerJ(k,pad){try{var v=JSON.parse(LS.getItem(k)||"null");return v==null?pad:v;}catch(e){return pad;}}
function dm(t){var d=new Date(t);return ("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2);}
function bonito(slug){return String(slug||"").replace(/-/g," ").replace(/^./,function(c){return c.toUpperCase();});}
function registrosDosApps(){var r=[];
 var an=lerJ("animais_caderno_v1",[]);if(Array.isArray(an))an.forEach(function(x){if(!x||!x.t)return;r.push({id:"an"+x.t,t:x.t,app:"Animais do Poder",url:"/animais.html",txt:"Encontro com "+(x.n||bonito(x.s)),texto:[x.r||"",x.i?"Intenção: "+x.i:""].filter(Boolean).join("\n")});});
 var er=lerJ("ervas_caderno_v1",[]);if(Array.isArray(er))er.forEach(function(x){if(!x||!x.id)return;r.push({id:"er"+x.id,t:x.t||x.id,app:"Ervas e Cristais",url:"/ervas.html",txt:(x.nome||"")+(x.det?": "+x.det:""),
   texto:[x.int?"Intenção: "+x.int:""].concat((x.usos||[]).filter(function(u){return u&&u.n;}).map(function(u){return dm(u.t)+": "+u.n;})).filter(Boolean).join("\n")});});
 var P=lerJ("mensagem_pratica_v1",{}),PR={sim:"pratiquei",parte:"pratiquei em parte",nao:"ainda não pratiquei"};
 if(P&&typeof P==="object")Object.keys(P).forEach(function(k){var x=P[k];if(!x||(!x.r&&!x.pr))return;var n=+k,t=n*86400000+43200000;if(!isFinite(t))return;
   r.push({id:"me"+k,t:t,app:"Mensagem do Dia",url:"/mensagem.html",txt:"Mensagem do Dia de "+dm(t)+": "+(ARC[x.a]||"um arcano")+(x.pr?" · "+PR[x.pr]:""),texto:x.r||""});});
 var so=lerJ("diario_sonhos",[]);if(Array.isArray(so))so.forEach(function(x){if(!x||!x.id)return;r.push({id:"so"+String(x.id).replace(/[^a-z0-9]/gi,""),t:x.ts||Date.now(),app:"Diário de Sonhos e Sinais",url:"/sonhos.html",
   txt:(x.tipo==="sinal"?"Sinal: ":"Sonho: ")+(x.titulo||"sem título"),texto:[x.texto||"",(x.tags&&x.tags.length)?"Marcas: "+x.tags.join(", "):""].filter(Boolean).join("\n")});});
 return r;}
function importaDosApps(){if(importou||!LS)return;importou=true;
 var feitos=lerJ(IMPK,{});if(!feitos||typeof feitos!=="object")feitos={};var mudou=false;
 registrosDosApps().forEach(function(x){if(!x.txt)return;var id="ap"+x.id,sig=x.txt+"|"+x.texto,n=ler(id);
  if(feitos[id]&&!n)return;
  if(n){if(feitos[id]===sig)return;
   if(n.trecho)n.trecho.txt=x.txt;if(n.texto===n.imp)n.texto=x.texto;n.imp=x.texto;}
  else n={v:1,id:id,criada:x.t,atual:x.t,tipo:"trecho",folha:"pautada",trecho:{txt:x.txt,app:x.app,url:x.url,antes:"",depois:""},texto:x.texto,imp:x.texto,tracos:[],alt:ALT0};
  try{LS.setItem(PREF+id,JSON.stringify(n));feitos[id]=sig;mudou=true;}catch(e){}});
 if(mudou)try{LS.setItem(IMPK,JSON.stringify(feitos));}catch(e){}}

/* baixar em PDF: as páginas que estão no sumário (com o filtro e a busca de agora), só o texto */
function baixaPdf(lista){
 function gera(){var J=window.jspdf&&window.jspdf.jsPDF;if(!J){toast("Não consegui preparar o PDF agora. Tente de novo.");return;}
  var d=new J({unit:"mm",format:"a4"}),y=20,M=18,LW=174;
  function lat(t){return String(t||"").normalize("NFC").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,"-").replace(/[^\x09\x0A\x0D\x20-\x7E\u00A0-\u00FF]/g,"");}
  function linha(t,tam,cor,est){d.setFont("helvetica",est||"normal");d.setFontSize(tam);d.setTextColor(cor||40);
   d.splitTextToSize(lat(t),LW).forEach(function(l){if(y>280){d.addPage();y=20;}d.text(l,M,y);y+=tam*.45;});}
  linha("Caderno",20,30,"bold");linha("Atlas dos Mundos · "+lista.length+(lista.length===1?" página":" páginas")+" · "+dataLonga(Date.now()),10,110);y+=4;
  lista.slice().sort(function(a,b){return (a.criada||0)-(b.criada||0);}).forEach(function(n){
   if(y>265){d.addPage();y=20;}d.setDrawColor(200);d.line(M,y-2,M+LW,y-2);y+=3;
   linha(dataLonga(n.criada||n.atual)+(n.trecho?" · de "+(n.trecho.app||"um app"):""),9,120);
   if(n.trecho)linha(n.trecho.txt,11,40,"italic");
   if((n.texto||"").trim())linha(n.texto,11,25);
   if(n.tracos&&n.tracos.length)linha("(esta página tem um desenho, que fica só no app)",9,140);
   y+=4;});
  linha("Elaborado por Thiago Cabral Rodrigues · reinodosncantados@gmail.com",8,140);
  d.save("caderno-atlas-dos-mundos.pdf");}
 if(window.jspdf)return gera();
 var sc=document.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js";sc.onload=gera;sc.onerror=function(){toast("Não consegui preparar o PDF agora. Confira a internet e tente de novo.");};document.head.appendChild(sc);}
/* carta do mês (dez/2026): um resumo feito aqui mesmo, só com o que a pessoa registrou neste aparelho */
var MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
var PARADA=" a o e é de da do das dos em no na nos nas um uma uns umas que se por para com sem como mais mas eu me meu minha meus minhas você voce ele ela eles elas isso isto aquilo esse essa este esta foi ser ter tem estou está esta sou era muito pouco já ja não nao sim também tambem ao aos à às ou quando onde porque pra pro hoje dia lhe nos nós seu sua seus suas tudo todo toda nada algo ainda só so ";
function cartaDoMes(){var D=dadosDoMes(),titulo=D.titulo,linhas=D.linhas;mostraCarta(titulo,linhas);}
function dadosDoMes(){
 var d=new Date(),ini=new Date(d.getFullYear(),d.getMonth(),1).getTime(),fim=new Date(d.getFullYear(),d.getMonth()+1,1).getTime();
 function noMes(t){return t>=ini&&t<fim;}
 carregaTodas();
 var pags=notas.filter(function(n){return noMes(n.criada||n.atual||0);});
 var porApp={};pags.forEach(function(n){var a=n.trecho?(n.trecho.app||"um app"):"suas páginas";porApp[a]=(porApp[a]||0)+1;});
 var H=lerJ("mensagem_do_dia_v1",{}),arc={};Object.keys(H||{}).forEach(function(k){var t=(+k)*864e5+432e5;if(noMes(t)&&ARC[H[k]])arc[ARC[H[k]]]=(arc[ARC[H[k]]]||0)+1;});
 var P=lerJ("mensagem_pratica_v1",{}),dias=0;Object.keys(P||{}).forEach(function(k){var x=P[k],t=(+k)*864e5+432e5;if(x&&noMes(t)&&(x.pr==="sim"||x.pr==="parte"))dias++;});
 var an={},AN=lerJ("animais_caderno_v1",[]);if(Array.isArray(AN))AN.forEach(function(x){if(x&&noMes(x.t||0)){var nm=x.n||bonito(x.s);an[nm]=(an[nm]||0)+1;}});
 var pal={};pags.forEach(function(n){norm(n.texto||"").split(/[^a-z0-9]+/).forEach(function(w){if(w.length<4||PARADA.indexOf(" "+w+" ")>=0)return;pal[w]=(pal[w]||0)+1;});});
 function top(o,k,min){return Object.keys(o).filter(function(x){return o[x]>=(min||1);}).sort(function(a,b){return o[b]-o[a];}).slice(0,k);}
 var linhas=[],titulo="Carta de "+MESES[d.getMonth()]+" de "+d.getFullYear();
 if(!pags.length&&!Object.keys(arc).length&&!dias&&!Object.keys(an).length)linhas.push("Este mês ainda não tem registros neste aparelho. A carta se escreve sozinha conforme você usa os apps.");
 else{
  linhas.push(pags.length+(pags.length===1?" página guardada":" páginas guardadas")+" no caderno este mês"+(pags.length?": "+Object.keys(porApp).map(function(a){return porApp[a]+" de "+a;}).join(", "):"")+".");
  var ta=top(arc,3);if(ta.length)linhas.push("As cartas que mais voltaram: "+ta.map(function(x){return x+(arc[x]>1?" ("+arc[x]+" vezes)":"");}).join(", ")+".");
  if(dias)linhas.push("Você viveu a prática da Mensagem do Dia em "+dias+(dias===1?" dia.":" dias."));
  var tn=top(an,3);if(tn.length)linhas.push("Animais que caminharam com você: "+tn.join(", ")+".");
  var tp=top(pal,5,2);if(tp.length)linhas.push("Palavras que se repetiram no que você escreveu: "+tp.join(", ")+".");
  linhas.push("O que esse mês quis te mostrar?");}
 return {titulo:titulo,linhas:linhas,pags:pags,ini:ini,fim:fim,mes:MESES[d.getMonth()]+" de "+d.getFullYear()};}
function mostraCarta(titulo,linhas){
 var ov=el("div","carta-mes");ov.setAttribute("role","dialog");ov.setAttribute("aria-label",titulo);
 ov.innerHTML='<div class="cm-caixa"><h3>'+esc(titulo)+'</h3>'+linhas.map(function(l){return "<p>"+esc(l)+"</p>";}).join("")+
  '<div class="cm-bt"><button type="button" data-g="1">Guardar como página</button><button type="button" data-x="1">Fechar</button></div><small>Feita só com o que está neste aparelho.</small></div>';
 if(!document.getElementById("cm-css")){var st=document.createElement("style");st.id="cm-css";st.textContent=".carta-mes{position:fixed;inset:0;z-index:80;background:rgba(5,4,12,.7);display:flex;align-items:center;justify-content:center;padding:16px}.cm-caixa{background:#f6ecd4;color:#3b2a14;border-radius:14px;max-width:460px;width:100%;max-height:86vh;overflow:auto;padding:20px 20px 14px;box-shadow:0 12px 40px rgba(0,0,0,.5);font:17px/1.55 'EB Garamond',Georgia,serif}.cm-caixa h3{margin:0 0 10px;font:600 20px Cinzel,serif;color:#6b4513}.cm-caixa p{margin:0 0 9px}.cm-bt{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 6px}.cm-bt button{border:1px solid #8a5a14;background:#8a5a14;color:#fff6e0;border-radius:999px;padding:8px 14px;font:inherit;font-size:15px;cursor:pointer}.cm-bt button[data-x]{background:none;color:#8a5a14}.cm-caixa small{opacity:.7;font-size:13px}";document.head.appendChild(st);}
 document.body.appendChild(ov);
 ov.addEventListener("click",function(e){var b=e.target.closest("button");if(e.target===ov||(b&&b.hasAttribute("data-x"))){ov.remove();return;}
  if(b&&b.hasAttribute("data-g")){var n=nova("pautada");n.texto=titulo+"\n\n"+linhas.join("\n");n.criada=n.atual=Date.now();salva(n,true);ov.remove();carregaTodas();rerenderSumario();toast("A carta do mês virou uma página do caderno.");}});
}

/* livro do mês (dez/2026): um capítulo do Livro do Viajante, para imprimir ou salvar em PDF, só com o que está neste aparelho */
function livroDoMes(){
 var D=dadosDoMes(),w=window.open("","_blank");if(!w){toast("O navegador bloqueou a janela. Permita janelas para este site e tente de novo.");return;}
 function monta(C){
  var T=(C&&C.textos)||[],porId={};T.forEach(function(t){porId[t.id]=t;});
  var fav=lerJ("contos_favoritos",{}),favs=Object.keys(fav||{}).filter(function(k){return fav[k]>=D.ini&&fav[k]<D.fim&&porId[k];}).map(function(k){return porId[k].titulo;});
  var pags=D.pags.slice().sort(function(a,b){return (a.criada||0)-(b.criada||0);});
  var corpo=pags.map(function(n){var dt=new Date(n.criada||n.atual||0).toLocaleDateString("pt-BR",{day:"2-digit",month:"long"});
   var h='<section class="pg"><div class="dt">'+esc(dt)+(n.trecho&&n.trecho.app?" · "+esc(n.trecho.app):"")+'</div>';
   if(n.trecho&&n.trecho.txt)h+='<blockquote>'+esc(n.trecho.txt)+'</blockquote>';
   if(n.texto)h+=String(n.texto).split(/\n+/).map(function(l){return "<p>"+esc(l)+"</p>";}).join("");
   if(n.tracos&&n.tracos.length&&!n.texto&&!(n.trecho&&n.trecho.txt))h+='<p class="nota">Uma página desenhada, que fica no caderno.</p>';
   return h+'</section>';}).join("");
  var html='<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Livro do Viajante · '+esc(D.mes)+'</title>'+
   '<style>@page{size:A4;margin:18mm}body{font-family:Georgia,serif;color:#222;max-width:720px;margin:0 auto;padding:20px;line-height:1.5}'+
   '.capa{min-height:min(88vh,1000px);display:flex;flex-direction:column;justify-content:flex-end;padding:40px;color:#fff;background:#0b0e20 url('+location.origin+'/atlas/fundo.webp) center 30%/cover;border-radius:6px;page-break-after:always;text-shadow:0 2px 10px #000}'+
   '.capa small{letter-spacing:4px;text-transform:uppercase;font-size:12px}.capa h1{font-size:44px;margin:8px 0;font-weight:normal}.capa p{font-style:italic;font-size:18px}'+
   'h2{font-weight:normal;font-size:24px;border-bottom:1px solid #c9a86a;padding-bottom:6px;margin-top:30px}.pg{margin:18px 0;page-break-inside:avoid}.dt{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8a6a2a}'+
   'blockquote{margin:8px 0;padding-left:14px;border-left:3px solid #c9a86a;font-style:italic}.nota{color:#777;font-style:italic}'+
   '.bt{position:fixed;right:16px;top:16px;padding:10px 18px;border-radius:999px;border:0;background:#c9963f;color:#2a1a05;font:600 14px Georgia,serif;cursor:pointer}@media print{.bt{display:none}.capa{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
   'footer{margin-top:40px;font-size:12px;color:#777;text-align:center}</style></head><body>'+
   '<button class="bt" onclick="print()">Imprimir ou salvar em PDF</button>'+
   '<div class="capa"><small>Atlas dos Mundos</small><h1>Livro do Viajante</h1><p>'+esc(D.mes)+'</p></div>'+
   '<h2>'+esc(D.titulo)+'</h2>'+D.linhas.map(function(l){return "<p>"+esc(l)+"</p>";}).join("")+
   (favs.length?'<h2>Contos que você guardou</h2><p>'+favs.map(esc).join(" · ")+'</p>':'')+
   '<h2>O que você guardou</h2>'+(corpo||'<p class="nota">Nenhuma página neste mês ainda.</p>')+
   '<footer>Feito só com o que está neste aparelho. Atlas dos Mundos, de Thiago Cabral Rodrigues.</footer></body></html>';
  w.document.open();w.document.write(html);w.document.close();}
 if(window.CONTOS)monta(window.CONTOS);
 else{var sc=document.createElement("script");sc.src="/contos/textos.js?v=3";sc.onload=function(){monta(window.CONTOS);};sc.onerror=function(){monta(null);};document.head.appendChild(sc);}
}
/* cápsula do tempo (dez/2026): uma carta para si mesmo que só abre na data escolhida.
   Fica guardada à parte das páginas (não aparece no sumário, na busca nem no PDF) até o dia chegar; então vira uma página. */
var CAPK="caderno_capsulas_v1";
function capsulas(){var c=lerJ(CAPK,[]);return Array.isArray(c)?c:[];}
function gravaCaps(c){try{LS.setItem(CAPK,JSON.stringify(c));}catch(e){}}
function diaLocal(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function abreEm(c){var p=String(c.abre||"").split("-");return new Date(+p[0],(+p[1]||1)-1,+p[2]||1).getTime();}
function cssCm(){if(!document.getElementById("cm-css")){var st=document.createElement("style");st.id="cm-css";st.textContent=".carta-mes{position:fixed;inset:0;z-index:80;background:rgba(5,4,12,.7);display:flex;align-items:center;justify-content:center;padding:16px}.cm-caixa{background:#f6ecd4;color:#3b2a14;border-radius:14px;max-width:460px;width:100%;max-height:86vh;overflow:auto;padding:20px 20px 14px;box-shadow:0 12px 40px rgba(0,0,0,.5);font:17px/1.55 'EB Garamond',Georgia,serif}.cm-caixa h3{font-family:Cinzel,Georgia,serif;font-size:18px;margin:0 0 8px;color:#6b3f0a}.cm-caixa small{display:block;opacity:.7;font-size:13px}.cm-bt{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 6px}.cm-bt button{border:1px solid #8a5a14;background:#8a5a14;color:#fff6e0;border-radius:999px;padding:8px 14px;font:inherit;font-size:15px;cursor:pointer}.cm-bt button[data-x]{background:none;color:#8a5a14}";document.head.appendChild(st);}
 if(!document.getElementById("cap-css")){var s2=document.createElement("style");s2.id="cap-css";s2.textContent=".cap-caixa textarea{width:100%;min-height:150px;box-sizing:border-box;border:1px solid #c9a96a;border-radius:10px;padding:10px;font:17px/1.5 'EB Garamond',Georgia,serif;background:#fffaf0;color:#3b2a14}.cap-caixa label{display:block;font-size:15px;margin:10px 0 4px}.cap-caixa input[type=date]{font:16px Georgia,serif;padding:6px 8px;border:1px solid #c9a96a;border-radius:8px;background:#fffaf0;color:#3b2a14}.cap-rap{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.cap-rap button{border:1px solid #c9a96a;background:none;color:#6b3f0a;border-radius:999px;padding:5px 11px;font:14px Georgia,serif;cursor:pointer}.capsula-aviso{margin:10px 0;padding:10px 12px;border:1px dashed #b98c3c;border-radius:10px;font-style:italic;font-size:15px}.capsula-aviso button{background:none;border:0;padding:0;font:inherit;color:#8a5a14;text-decoration:underline;cursor:pointer}";document.head.appendChild(s2);}}
function capsulaNova(){
 cssCm();var d=new Date(),am=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1),um=new Date(d.getFullYear()+1,d.getMonth(),d.getDate());
 var ov=el("div","carta-mes");ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Cápsula do tempo");
 ov.innerHTML='<div class="cm-caixa cap-caixa"><h3>✉ Cápsula do tempo</h3><p>Escreva para quem você vai ser. A carta fica fechada até o dia que você escolher, e então aparece aqui no caderno.</p>'+
  '<textarea id="capTx" maxlength="6000" placeholder="Querido eu de daqui a um tempo…"></textarea>'+
  '<label for="capDt">Abrir em</label><input type="date" id="capDt" min="'+diaLocal(am)+'" value="'+diaLocal(um)+'">'+
  '<div class="cap-rap"><button type="button" data-m="1">1 mês</button><button type="button" data-m="6">6 meses</button><button type="button" data-m="12">1 ano</button><button type="button" data-m="60">5 anos</button></div>'+
  '<div class="cm-bt"><button type="button" data-fecha="1">Fechar a cápsula</button><button type="button" data-x="1">Cancelar</button></div><small>Fica só neste aparelho, a não ser que você entre na sua conta.</small></div>';
 document.body.appendChild(ov);var tx=$("#capTx",ov),dt=$("#capDt",ov);setTimeout(function(){tx.focus();},50);
 ov.addEventListener("click",function(e){var b=e.target.closest("button");if(e.target===ov||(b&&b.hasAttribute("data-x"))){ov.remove();return;}
  if(!b)return;
  if(b.hasAttribute("data-m")){var m=+b.getAttribute("data-m");dt.value=diaLocal(new Date(d.getFullYear(),d.getMonth()+m,d.getDate()));return;}
  if(b.hasAttribute("data-fecha")){var t=tx.value.trim();if(!t){toast("Escreva a carta antes de fechar a cápsula.");return;}
   if(!dt.value||dt.value<=diaLocal(d)){toast("Escolha um dia a partir de amanhã.");return;}
   var c=capsulas();c.push({id:"cap"+Date.now().toString(36),escrita:Date.now(),abre:dt.value,texto:t});gravaCaps(c);ov.remove();rerenderSumario();
   toast("Cápsula fechada. Ela abre em "+dataLonga(abreEm({abre:dt.value}))+".");}});
}
function capsulaHTML(){try{
 var c=capsulas();if(!c.length)return"";var hoje=Date.now(),prontas=c.filter(function(x){return abreEm(x)<=hoje;}),fech=c.filter(function(x){return abreEm(x)>hoje;});
 var h="";
 if(prontas.length){var x=prontas[0];h+='<div class="capsula-aviso">✉ Chegou a sua cápsula do tempo, escrita em '+esc(dataLonga(x.escrita))+'. <button type="button" data-capabre="'+esc(x.id)+'">Abrir a carta</button></div>';}
 if(fech.length){fech.sort(function(a,b){return abreEm(a)-abreEm(b);});
  h+='<div class="capsula-aviso">✉ '+(fech.length===1?"1 cápsula fechada":fech.length+" cápsulas fechadas")+'. A próxima abre em '+esc(dataLonga(abreEm(fech[0])))+'.</div>';}
 return h;}catch(e){return"";}}
function capsulaAbre(id){
 var c=capsulas(),x=null;c=c.filter(function(k){if(k.id===id){x=k;return false;}return true;});if(!x)return;
 var n=nova("pautada");n.texto="Cápsula do tempo, escrita em "+dataLonga(x.escrita)+"\n\n"+x.texto;n.criada=n.atual=Date.now();salva(n,true);gravaCaps(c);
 carregaTodas();abreNota(n.id,S.tela==="nota"?"replace":"");}
/* releitura (dez/2026): o que a pessoa escreveu antes sobre o mesmo símbolo, juntando Mensagem do Dia e Sonhos */
function releituraHTML(){try{
 var d=new Date(),hoje=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
 var H=lerJ("mensagem_do_dia_v1",{}),P=lerJ("mensagem_pratica_v1",{}),sai=null;
 var a=H&&H[hoje];
 if(a!=null){var ks=Object.keys(P||{}).map(Number).filter(function(k){return k<hoje&&P[k]&&P[k].r&&(P[k].a===a||H[k]===a);}).sort(function(x,y){return y-x;});
  if(ks.length)sai=ARC[a]+" voltou hoje. Em "+dm(ks[0]*864e5+432e5)+" você escreveu: “"+P[ks[0]].r.slice(0,220)+"”";}
 if(!sai){var S=lerJ("diario_sonhos",[]);if(Array.isArray(S)&&S.length){var rec=S.filter(function(x){return x&&x.ts>Date.now()-2*864e5&&x.tags&&x.tags.length;});
  rec.some(function(r){return r.tags.some(function(tg){var ant=S.filter(function(x){return x&&x.ts<r.ts-864e5&&(x.tags||[]).indexOf(tg)>=0;}).sort(function(p,q){return q.ts-p.ts;})[0];
   if(ant){sai="“"+tg+"” voltou nos seus sonhos. Em "+dm(ant.ts)+" você anotou: “"+String(ant.texto||ant.titulo||"").slice(0,220)+"”";return true;}return false;});});}}
 if(!sai){var alvo=[hoje-7,hoje-6,hoje-8];for(var i=0;i<alvo.length&&!sai;i++){var x=P&&P[alvo[i]];if(x&&x.r)sai="Há uma semana, com "+(ARC[x.a]||"a carta do dia")+", você escreveu: “"+x.r.slice(0,220)+"”";}}
 return sai?'<div class="aviso-nuvem releitura"><b>↺ Releitura.</b> '+esc(sai)+'</div>':"";}catch(e){return "";}}
function vazia(n){return !n.trecho&&!(n.texto||"").trim()&&!(n.tracos&&n.tracos.length);}
function novoId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function nova(folha){return {v:1,id:novoId(),criada:Date.now(),atual:Date.now(),tipo:"livre",folha:folha||"pautada",trecho:null,texto:"",tracos:[],alt:ALT0};}
var tSalva=null,cheia=false;
function salva(n,ja){
 if(!n)return;
 clearTimeout(tSalva);
 var faz=function(){
  if(vazia(n)){if(LS.getItem(PREF+n.id)!==null)LS.removeItem(PREF+n.id);return;}
  n.atual=Date.now();
  var s=JSON.stringify(n,function(k,v){return k.slice(0,2)==="__"?undefined:v;});
  cheia=s.length>MAXC;
  var c=$(".cheia");if(c)c.hidden=!cheia;
  if(cheia)return;
  try{LS.setItem(PREF+n.id,s);if(rascunho===n){rascunho=null;if(notas.indexOf(n)<0)notas.unshift(n);}}catch(e){toast("O aparelho não tem mais espaço para guardar esta página.");}
 };
 if(ja)faz();else tSalva=setTimeout(faz,500);
}
function apaga(n){clearTimeout(tSalva);try{LS.removeItem(PREF+n.id);}catch(e){}if(rascunho===n)rascunho=null;}

/* ---------- estado e navegação ---------- */
var S={tela:"capa",id:null,filtro:"todas",busca:"",ferr:"texto",forma:"linha",cor:0,corM:0,esp:1};
try{var sv=JSON.parse(LS.getItem("caderno_pref_v1")||"{}");["ferr","forma","cor","corM","esp"].forEach(function(k){if(sv[k]!=null)S[k]=sv[k];});}catch(e){}
function guardaPref(){try{LS.setItem("caderno_pref_v1",JSON.stringify({ferr:S.ferr,forma:S.forma,cor:S.cor,corM:S.corM,esp:S.esp}));}catch(e){}}
var CORES=[["#1d1b2a","nanquim"],["#213f8f","azul"],["#9c1a2a","vermelho"],["#9a7224","dourado"],["#2f6b3f","verde"]];
var MARCAS=[["#ffd54a","amarelo"],["#ff9fb2","rosa"],["#9be38f","verde"]];
var ESP=[2.2,3.6,6.2];
var dupla=false;
function nota(){if(!S.id)return null;if(rascunho&&rascunho.id===S.id)return rascunho;for(var i=0;i<notas.length;i++)if(notas[i].id===S.id)return notas[i];return null;}

function medidas(){
 var vw=Math.min(window.innerWidth,document.documentElement.clientWidth||9999);
 dupla=vw>=960;
 var u=dupla?Math.min(.9,(Math.min(vw,1160)-40)/2/W):Math.min(1,(vw-20)/W);
 document.documentElement.style.setProperty("--u",u+"px");
 return u;
}
var U=medidas();

/* dentro de um app, o caderno abre numa janela (?pop=1): quem cuida do voltar do celular é o app */
var POP=/[?&]pop=1\b/.test(location.search)&&window.parent!==window;
function avisaPai(msg){try{window.parent.postMessage(msg,location.origin);}catch(e){}}
/* na janela, os links não podem abrir dentro dela: o voltar ao texto avisa o app, e os demais abrem na página de cima.
   Fica em captura e antes da areia (que leva o link adiante sozinha). */
if(POP)window.addEventListener("click",function(e){
 if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a||a.hasAttribute("data-conta"))return;
 var h=a.getAttribute("href")||"";if(h.charAt(0)==="#"||/^mailto:/i.test(h))return;
 e.preventDefault();e.stopImmediatePropagation();
 if(a.closest(".trecho .de")){var n=nota();saiDaNota();if(n)avisaPai(dadosVolta(n));return;}
 try{window.top.location.href=a.href;}catch(x){location.href=a.href;}
},true);
function vai(estado,modo){ /* modo: push | replace */
 if(POP)modo="replace";
 var st={t:estado.tela,id:estado.id||null};
 try{if(modo==="push")history.pushState(st,"");else history.replaceState(st,"");}catch(e){}
}
var profundidade=0;
window.addEventListener("popstate",function(e){
 var st=e.state||{t:"capa"};profundidade=Math.max(0,profundidade-1);
 saiDaNota();
 var antes=S.tela;S.tela=st.t||"capa";S.id=st.id||null;
 if(S.tela==="capa")fecha();else render(antes==="nota"&&S.tela==="sumario"?"volta":"");
});
function abreCaderno(){
 if(S.tela!=="capa")return;
 var lv=$("#livro");lv.classList.add("abre");vibra(15);
 var po=$("#portal");if(po&&!calmo){po.classList.remove("some");setTimeout(function(){po.classList.add("abre");},450);}
 setTimeout(function(){S.tela="sumario";S.id=null;profundidade++;vai(S,"push");render("entra");
  if(po){po.classList.add("some");setTimeout(function(){po.classList.remove("abre","some");},650);}},calmo?0:1150);
}
function fecha(){
 S.tela="capa";S.id=null;
 $("#aberto").hidden=true;$("#ferr").hidden=true;$("#mesa").hidden=false;
 var lv=$("#livro");lv.classList.add("abre");void lv.offsetWidth;
 setTimeout(function(){lv.classList.remove("abre");},30);
 contaNotas();
}
function abreNota(id,como){
 saiDaNota();
 S.id=id;var era=S.tela;S.tela="nota";
 if(era==="nota"||como==="replace")vai(S,"replace");else{profundidade++;vai(S,"push");}
 render(como==="volta"?"volta":"entra");
}
function paraSumario(){
 if(S.tela!=="nota")return;
 if(profundidade>0&&history.state&&history.state.t==="nota"){history.back();return;}
 saiDaNota();S.tela="sumario";S.id=null;vai(S,"replace");render("volta");
}
function saiDaNota(){
 var n=nota();if(!n)return;
 clearTimeout(tSalva);
 if(vazia(n))apaga(n);else if(n.__mudou){salva(n,true);n.__mudou=false;}
 delete n.__mudou;
}

/* ---------- desenho da tela ---------- */
function contaNotas(){carregaTodas();var c=notas.length;$("#conta-notas").textContent=c?(c===1?"1 nota":c+" notas"):"nenhuma nota ainda";}
function render(anim){
 carregaTodas();U=medidas();pg=null;
 $("#mesa").hidden=true;$("#aberto").hidden=false;
 var sp=$("#spread");sp.innerHTML="";sp.className="spread"+(dupla?" dupla":"");
 var n=nota();
 if(S.tela==="nota"&&!n){S.tela="sumario";S.id=null;vai(S,"replace");}
 if(dupla){
  sp.appendChild(folhaSumario("esq"));
  var dir=S.tela==="nota"?folhaNota(n):folhaVazia();
  sp.appendChild(dir);
  if(anim&&!calmo)dir.classList.add(anim==="volta"?"vira-volta":"vira-entra");
 }else{
  var f=S.tela==="nota"?folhaNota(n):folhaSumario("");
  sp.appendChild(f);
  if(anim&&!calmo)f.classList.add(anim==="volta"?"vira-volta":"vira-entra");
 }
 $("#ferr").hidden=S.tela!=="nota";
 if(S.tela==="nota")montaFerr();
 if(S.tela==="nota")setTimeout(function(){ajustaPagina(true);},0);
 window.scrollTo(0,0);
}
function folhaVazia(){
 var f=el("article","folha pautada dir");
 f.innerHTML='<div class="marcador"></div><div class="sum"><h2>&nbsp;</h2><p class="vazio">Escolha uma nota no sumário, ou comece uma folha nova.</p>'+
  '<p class="vazio">Nos apps, selecione um trecho e toque em <b>Guardar no Caderno</b>: ele aparece aqui e leva de volta ao texto.</p></div>';
 return f;
}
function dataCurta(t){var d=new Date(t);return ("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2);}
function dataLonga(t){try{return new Date(t).toLocaleDateString("pt-BR",{day:"numeric",month:"long",year:"numeric"});}catch(e){return dataCurta(t);}}
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
function primeiraLinha(t){return String(t||"").split("\n").map(function(x){return x.trim();}).filter(Boolean)[0]||"";}
function resumo(n){
 if(n.trecho)return {ic:"❝",tx:n.trecho.txt.replace(/\s+/g," "),l2:"de "+(n.trecho.app||"um app")+((n.texto||"").trim()?" · "+primeiraLinha(n.texto):"")};
 var p=primeiraLinha(n.texto);var d=(n.tracos||[]).length;
 return {ic:p?"✎":"✐",tx:p||(d?"desenho":"folha em branco"),l2:(n.folha==="branca"?"folha em branco":"folha pautada")+(d?" · com desenho":"")};
}
function folhaSumario(lado){
 var f=el("article","folha pautada sum-folha "+lado);
 var h='<div class="marcador"></div><div class="sum"><h2>Sumário</h2>'+
  '<div class="busca"><span aria-hidden="true">⌕</span><input type="search" id="busca" placeholder="procurar nas notas" value="'+esc(S.busca)+'" aria-label="Procurar nas notas"></div>'+
  '<div class="filtros" role="group" aria-label="Mostrar">'+
   [["todas","Todas"],["trechos","Trechos"],["minhas","Minhas páginas"]].map(function(x){return '<button type="button" data-f="'+x[0]+'" aria-pressed="'+(S.filtro===x[0])+'">'+x[1]+'</button>';}).join("")+'</div>'+
  '<div class="novas"><button type="button" data-nova="pautada">+ folha pautada</button><button type="button" data-nova="branca">+ folha em branco</button><button type="button" data-pdf="1">⇩ baixar em PDF</button><button type="button" data-carta="1">✦ carta do mês</button><button type="button" data-livro="1">❡ livro do mês</button><button type="button" data-viveu="1">✧ o que você viveu</button><button type="button" data-capsula="1">✉ cápsula do tempo</button></div>';
 var logado=window.Conta&&Conta.info&&Conta.info().usuario;
 if(!logado)h+='<div class="aviso-nuvem">As notas ficam neste aparelho. Entre na sua conta para levá-las ao celular e ao computador.<br><button type="button" data-conta="1">Entrar</button></div>';
 if(!S.busca)h+=capsulaHTML()+releituraHTML();
 var q=norm(S.busca).trim(),lista=notas.filter(function(n){
  if(S.filtro==="trechos"&&!n.trecho)return false;
  if(S.filtro==="minhas"&&n.trecho)return false;
  if(q){var t=norm((n.trecho?n.trecho.txt+" "+(n.trecho.app||""):"")+" "+(n.texto||""));return t.indexOf(q)>=0;}
  return true;});
 f.__lista=lista;
 if(!lista.length){
  h+='<p class="vazio">'+(notas.length?"Nada encontrado com esse filtro.":"O caderno ainda está em branco. Selecione um trecho em qualquer app e toque em Guardar no Caderno, ou comece uma folha nova.")+'</p>';
 }else{
  h+='<ol class="lista">'+lista.map(function(n){var r=resumo(n);
   return '<li><button type="button" data-id="'+esc(n.id)+'"'+(n.id===S.id?' class="atual"':'')+'><span class="l1"><span class="ic">'+r.ic+'</span><span class="tx">'+esc(r.tx)+'</span><span class="dt">'+dataCurta(n.atual||n.criada)+'</span></span><span class="l2">'+esc(r.l2)+'</span></button></li>';}).join("")+'</ol>';
 }
 h+='</div>';
 f.innerHTML=h;
 var b=$("#busca",f),tb=null;
 b.addEventListener("input",function(){S.busca=b.value;clearTimeout(tb);tb=setTimeout(function(){var pos=b.selectionStart;rerenderSumario();var nb=$("#busca");if(nb){nb.focus();try{nb.setSelectionRange(pos,pos);}catch(e){}}},220);});
 f.addEventListener("click",function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.hasAttribute("data-carta")){cartaDoMes();return;}
  if(t.hasAttribute("data-livro")){livroDoMes();return;}
  if(t.hasAttribute("data-viveu")){location.href="/atlas-dos-mundos#mapa";return;}
  if(t.hasAttribute("data-capsula")){capsulaNova();return;}
  if(t.hasAttribute("data-capabre")){capsulaAbre(t.getAttribute("data-capabre"));return;}
  if(t.hasAttribute("data-pdf")){if(!(f.__lista||[]).length){toast("Não há páginas para baixar com esse filtro.");return;}baixaPdf(f.__lista);return;}
  if(t.hasAttribute("data-f")){S.filtro=t.getAttribute("data-f");rerenderSumario();return;}
  if(t.hasAttribute("data-nova")){saiDaNota();rascunho=nova(t.getAttribute("data-nova"));abreNota(rascunho.id,S.tela==="nota"?"replace":"");return;}
  if(t.hasAttribute("data-id")){var id=t.getAttribute("data-id");if(id===S.id)return;abreNota(id,S.tela==="nota"?"replace":"");}
 });
 return f;
}
function rerenderSumario(){
 carregaTodas();
 var velho=$(".sum-folha");if(!velho)return;
 var novo=folhaSumario(dupla?"esq":"");velho.parentNode.replaceChild(novo,velho);
}

/* ---------- a página ---------- */
var pg=null; /* {n, folha, base, viva, ta, desf:[], ref:[]} */
function folhaNota(n){
 var f=el("article","folha pagina "+(n.folha==="branca"?"branca":"pautada")+(dupla?" dir":""));
 var lista=notas.slice();if(rascunho&&lista.indexOf(rascunho)<0)lista.unshift(rascunho);
 var i=-1;for(var k=0;k<lista.length;k++)if(lista[k].id===n.id)i=k;
 var h='<div class="marcador"></div>'+
  '<div class="pg-cab"><span>'+esc(dataLonga(n.criada))+'</span><span class="acoes">'+
  (dupla?'':'<button type="button" data-a="sumario" aria-label="Sumário" title="Sumário">☰</button>')+
  '<button type="button" data-a="menu" aria-label="Mais opções" title="Mais opções">⋯</button></span></div>';
 if(n.trecho){
  var app=n.trecho.app||"o app";
  h+='<div class="trecho"><div class="q">'+esc(n.trecho.txt)+'</div><div class="de">de '+esc(app)+' · <a href="'+esc(linkVolta(n))+'">voltar ao texto ↗</a></div></div>';
 }
 h+='<textarea class="texto" aria-label="Texto da página" placeholder="'+(n.trecho?"O que este trecho desperta em você…":"Escreva aqui, ou pegue a caneta…")+'" spellcheck="true"></textarea>'+
  '<p class="cheia" hidden>Esta página ficou cheia. Comece uma folha nova para continuar.</p>'+
  '<button type="button" class="mais" data-a="maisfolha">+ mais folha</button>'+
  '<div class="pg-pe"><button type="button" data-a="ant" aria-label="Página anterior" title="Página anterior"'+(i<=0?" disabled":"")+'>‹</button>'+
  '<span>'+(i>=0?(i+1)+" de "+lista.length:"")+'</span><button type="button" data-a="prox" aria-label="Próxima página" title="Próxima página"'+(i<0||i>=lista.length-1?" disabled":"")+'>›</button></div>'+
  '<canvas class="camada base"></canvas><canvas class="camada viva"></canvas>';
 f.innerHTML=h;
 var ta=$(".texto",f);ta.value=n.texto||"";
 pg={n:n,folha:f,base:$(".base",f),viva:$(".viva",f),ta:ta,desf:[],ref:[],lista:lista,i:i};
 ta.addEventListener("input",function(){n.texto=ta.value;n.__mudou=true;salva(n);ajustaPagina();});
 f.addEventListener("click",function(e){
  var b=e.target.closest("button[data-a]");if(!b)return;var a=b.getAttribute("data-a");
  if(a==="sumario")paraSumario();
  else if(a==="menu")menu(b);
  else if(a==="maisfolha"){n.alt=Math.max(n.alt||ALT0,altConteudo())+L*8;n.__mudou=true;salva(n);ajustaPagina(true);try{b.scrollIntoView({block:"center",behavior:"smooth"});}catch(x){}}
  else if(a==="ant"&&i>0)vira(lista[i-1].id,"volta");
  else if(a==="prox"&&i<lista.length-1)vira(lista[i+1].id,"entra");
 });
 ligaDesenho(f);
 aplicaFerr();
 return f;
}
function vira(id,lado){
 var f=pg&&pg.folha;
 if(f&&!calmo){f.classList.remove("vira-entra","vira-volta");f.classList.add("vira-sai");setTimeout(function(){abreNota(id,"replace");},300);}
 else abreNota(id,"replace");
 vibra(8);
}
function dadosVolta(n){var t=n.trecho||{};return {notas:"texto",url:linkVolta(n),txt:t.txt||"",ctx:[t.antes||"",t.depois||""]};}
function linkVolta(n){
 var t=n.trecho;if(!t||!t.url)return "#";
 try{var u=new URL(t.url,location.href);u.searchParams.set("nota",n.id);u.searchParams.set("tq",t.txt.replace(/\s+/g," ").trim().slice(0,80));return u.toString();}catch(e){return t.url;}
}
function altConteudo(){ /* em unidades: onde termina o texto */
 if(!pg)return ALT0;
 var r=pg.folha.getBoundingClientRect(),t=pg.ta.getBoundingClientRect();
 return Math.ceil((t.bottom-r.top)/U)+L*2;
}
function altTracos(n){var m=0;(n.tracos||[]).forEach(function(it){if(it.p){for(var i=1;i<it.p.length;i+=3)if(it.p[i]>m)m=it.p[i];}else if(it.a){m=Math.max(m,it.a[1],it.a[3]);}});return m;}
function ajustaPagina(redesenha){
 if(!pg)return;
 var n=pg.n,ta=pg.ta,lu=L*U;
 /* o trecho ocupa linhas inteiras, para a escrita cair sobre as pautas */
 var tr=$(".trecho",pg.folha);if(tr){tr.style.minHeight="";var th=tr.offsetHeight;tr.style.minHeight=(Math.ceil((th+2)/lu)*lu)+"px";}
 ta.style.height="auto";var hh=Math.max(ta.scrollHeight,lu*6);ta.style.height=(Math.ceil(hh/lu)*lu)+"px";
 var alvo=Math.max(n.alt||ALT0,altTracos(n)+60);
 pg.folha.style.minHeight=(alvo*U)+"px";
 var w=pg.folha.clientWidth,h=pg.folha.scrollHeight;
 if(redesenha||pg.cw!==w||pg.ch!==h){tamCanvas(w,h);desenhaTudo();}
}
var DPR=1;
function tamCanvas(w,h){
 DPR=Math.min(window.devicePixelRatio||1,2);
 while(w*h*DPR*DPR>16e6&&DPR>1)DPR-=.25;
 [pg.base,pg.viva].forEach(function(c){c.width=Math.round(w*DPR);c.height=Math.round(h*DPR);c.style.width=w+"px";c.style.height=h+"px";});
 pg.cw=w;pg.ch=h;
}
window.addEventListener("resize",function(){var u0=U;U=medidas();
 if(S.tela!=="capa"){var era=dupla;medidas();if(u0!==U||era!==dupla){if(pg&&pg.n.__mudou)salva(pg.n,true);render("");}else ajustaPagina();}});

/* ---------- tinta ---------- */
function ctx(c){var g=c.getContext("2d");g.setTransform(DPR,0,0,DPR,0,0);return g;}
function desenhaTudo(){
 if(!pg)return;var g=ctx(pg.base);g.clearRect(0,0,pg.cw,pg.ch);
 (pg.n.tracos||[]).forEach(function(it){desenhaItem(g,it);});
}
function desenhaItem(g,it){if(it.k==="f")forma(g,it);else traco(g,it);}
function traco(g,it){
 var p=it.p,n=Math.floor(p.length/3),u=U;if(!n)return;
 g.save();g.lineCap="round";g.lineJoin="round";g.strokeStyle=it.c;g.fillStyle=it.c;
 if(it.k==="m"){
  g.globalAlpha=.36;try{g.globalCompositeOperation="multiply";}catch(e){}
  g.lineWidth=it.w*u;g.beginPath();g.moveTo(p[0]*u,p[1]*u);
  if(n===1)g.lineTo(p[0]*u+.1,p[1]*u);
  for(var i=1;i<n-1;i++){var mx=(p[i*3]+p[i*3+3])/2,my=(p[i*3+1]+p[i*3+4])/2;g.quadraticCurveTo(p[i*3]*u,p[i*3+1]*u,mx*u,my*u);}
  if(n>1)g.lineTo(p[(n-1)*3]*u,p[(n-1)*3+1]*u);
  g.stroke();g.restore();return;
 }
 g.globalAlpha=.93;
 if(n===1){g.beginPath();g.arc(p[0]*u,p[1]*u,Math.max(.6,it.w*p[2]*u/2),0,Math.PI*2);g.fill();g.restore();return;}
 function P(i){return [p[i*3],p[i*3+1],p[i*3+2]];}
 for(var j=1;j<n;j++){
  var a=P(j-1),b=P(j),c=j<n-1?P(j+1):null;
  var x0=j===1?a[0]:(a[0]+b[0])/2,y0=j===1?a[1]:(a[1]+b[1])/2;
  var x1=c?(b[0]+c[0])/2:b[0],y1=c?(b[1]+c[1])/2:b[1];
  g.beginPath();g.moveTo(x0*u,y0*u);
  if(c)g.quadraticCurveTo(b[0]*u,b[1]*u,x1*u,y1*u);else g.lineTo(x1*u,y1*u);
  g.lineWidth=Math.max(.5,it.w*((a[2]+b[2])/2)*u);g.stroke();
 }
 g.restore();
}
/* formas com o tremor leve de uma mão, sempre o mesmo para a mesma forma */
function semente(a){var s=0;a.forEach(function(v){s=(s*31+Math.round(v*10))%233280;});return function(){s=(s*9301+49297)%233280;return s/233280-.5;};}
function linhaTremida(g,x0,y0,x1,y1,r,u){
 var d=Math.hypot(x1-x0,y1-y0),k=Math.max(2,Math.min(8,Math.round(d/40))),nx=-(y1-y0)/(d||1),ny=(x1-x0)/(d||1);
 g.moveTo(x0*u,y0*u);
 for(var i=1;i<=k;i++){var t=i/k,j=i<k?r()*1.6:0;g.lineTo((x0+(x1-x0)*t+nx*j)*u,(y0+(y1-y0)*t+ny*j)*u);}
}
function forma(g,it){
 var a=it.a,u=U,r=semente(a);
 g.save();g.lineCap="round";g.lineJoin="round";g.strokeStyle=it.c;g.lineWidth=it.w*u;g.globalAlpha=.93;g.beginPath();
 var x0=a[0],y0=a[1],x1=a[2],y1=a[3];
 if(it.f==="linha"||it.f==="seta"){
  linhaTremida(g,x0,y0,x1,y1,r,u);
  if(it.f==="seta"){var ang=Math.atan2(y1-y0,x1-x0),cab=Math.min(Math.hypot(x1-x0,y1-y0)*.4,14+it.w*2.2);
   [.5,-.5].forEach(function(d){g.moveTo(x1*u,y1*u);g.lineTo((x1-Math.cos(ang+d)*cab)*u,(y1-Math.sin(ang+d)*cab)*u);});}
 }else if(it.f==="ret"){
  var l=Math.min(x0,x1),t=Math.min(y0,y1),R=Math.max(x0,x1),B=Math.max(y0,y1),o=1.5;
  linhaTremida(g,l-o,t,R+o,t,r,u);linhaTremida(g,R,t-o,R,B+o,r,u);linhaTremida(g,R+o,B,l-o,B,r,u);linhaTremida(g,l,B+o,l,t-o,r,u);
 }else if(it.f==="circ"){
  var cx=(x0+x1)/2,cy=(y0+y1)/2,rx=Math.abs(x1-x0)/2,ry=Math.abs(y1-y0)/2,f0=r()*.4,amp=.012+Math.abs(r())*.02;
  for(var s=0;s<=52;s++){var th=f0+s/48*Math.PI*2,q=1+Math.sin(th*3+f0*5)*amp;var px=cx+Math.cos(th)*rx*q,py=cy+Math.sin(th)*ry*q;if(s)g.lineTo(px*u,py*u);else g.moveTo(px*u,py*u);}
 }
 g.stroke();g.restore();
}

/* ---------- caneta, marca-texto, formas e borracha ---------- */
var penVisto=false;
function ligaDesenho(f){
 var viva=$(".viva",f),atual=null,ini=null,ult=null,toqueScroll=null;
 function pt(e){var r=viva.getBoundingClientRect();return [(e.clientX-r.left)/U,(e.clientY-r.top)/U];}
 function fator(e,x,y,t){
  if(e.pointerType==="pen"&&e.pressure>0&&e.pressure!==.5)return Math.max(.3,Math.min(1.6,.35+e.pressure*1.3));
  if(!ult)return .8;
  var dt=Math.max(1,t-ult.t),v=Math.hypot(x-ult.x,y-ult.y)/dt;
  var alvo=Math.max(.55,Math.min(1.3,1.3-v*.45));return ult.f*.62+alvo*.38;
 }
 viva.addEventListener("pointerdown",function(e){
  if(S.ferr==="texto")return;
  if(e.pointerType==="pen")penVisto=true;
  if(penVisto&&e.pointerType==="touch"){toqueScroll={y:e.clientY,x:e.clientX};return;} /* com caneta, o dedo rola a página */
  e.preventDefault();try{viva.setPointerCapture(e.pointerId);}catch(x){}
  var p=pt(e),t=performance.now();
  if(S.ferr==="borracha"){apagaEm(p[0],p[1]);atual={borracha:1};return;}
  if(S.ferr==="forma"){ini=p;atual={k:"f",f:S.forma,c:CORES[S.cor][0],w:ESP[S.esp],a:[p[0],p[1],p[0],p[1]]};return;}
  var marca=S.ferr==="marca";
  atual={k:marca?"m":"t",c:marca?MARCAS[S.corM][0]:CORES[S.cor][0],w:marca?ESP[S.esp]*5+6:ESP[S.esp],p:[r1(p[0]),r1(p[1]),.7]};
  ult={x:p[0],y:p[1],t:t,f:.7};
  vivo();
 });
 viva.addEventListener("pointermove",function(e){
  if(toqueScroll&&e.pointerType==="touch"){window.scrollBy(toqueScroll.x-e.clientX,toqueScroll.y-e.clientY);toqueScroll={y:e.clientY,x:e.clientX};return;}
  if(!atual)return;e.preventDefault();
  var evs=e.getCoalescedEvents?e.getCoalescedEvents():null;if(!evs||!evs.length)evs=[e];
  evs.forEach(function(ev){
   var p=pt(ev),t=ev.timeStamp||performance.now();
   if(atual.borracha){apagaEm(p[0],p[1]);return;}
   if(atual.k==="f"){atual.a[2]=p[0];atual.a[3]=p[1];return;}
   if(Math.hypot(p[0]-ult.x,p[1]-ult.y)<1.1)return;
   var fa=atual.k==="m"?1:fator(ev,p[0],p[1],t);
   atual.p.push(r1(p[0]),r1(p[1]),Math.round(fa*100)/100);ult={x:p[0],y:p[1],t:t,f:fa};
  });
  if(!atual.borracha)vivo();
 });
 function fim(e){
  if(toqueScroll){toqueScroll=null;return;}
  if(!atual)return;var it=atual;atual=null;ult=null;
  ctx(viva).clearRect(0,0,pg.cw,pg.ch);
  if(it.borracha)return;
  if(it.k==="f"){if(Math.hypot(it.a[2]-it.a[0],it.a[3]-it.a[1])<5)return;it.a=it.a.map(r1);}
  else{var p=it.p,n=p.length/3;if(it.k==="t"&&n>2){p[n*3-1]=Math.max(.45,p[n*3-1]*.7);}}
  adiciona(it);
 }
 viva.addEventListener("pointerup",fim);viva.addEventListener("pointercancel",fim);
 function vivo(){var g=ctx(viva);g.clearRect(0,0,pg.cw,pg.ch);desenhaItem(g,atual);}
}
function r1(v){return Math.round(v*10)/10;}
function adiciona(it){
 var n=pg.n;n.tracos=n.tracos||[];n.tracos.push(it);pg.desf.push({t:"add",it:it});pg.ref=[];
 desenhaItem(ctx(pg.base),it);mudou();
}
function mudou(){var n=pg.n;n.__mudou=true;var a=altTracos(n)+60;if(a>(n.alt||ALT0))n.alt=Math.ceil(a/L)*L;salva(n);atualizaDesfazer();ajustaPagina();}
function distSeg(px,py,x0,y0,x1,y1){var dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((px-x0)*dx+(py-y0)*dy)/l)):0;return Math.hypot(px-(x0+t*dx),py-(y0+t*dy));}
function toca(it,x,y,r){
 if(it.p){var p=it.p,m=r+it.w/2;for(var i=0;i<p.length;i+=3){if(Math.abs(p[i]-x)<m&&Math.abs(p[i+1]-y)<m&&Math.hypot(p[i]-x,p[i+1]-y)<m)return true;
   if(i>=3&&distSeg(x,y,p[i-3],p[i-2],p[i],p[i+1])<m)return true;}return false;}
 var a=it.a,R=r+it.w/2;
 if(it.f==="linha"||it.f==="seta")return distSeg(x,y,a[0],a[1],a[2],a[3])<R;
 var l=Math.min(a[0],a[2]),t=Math.min(a[1],a[3]),Rr=Math.max(a[0],a[2]),B=Math.max(a[1],a[3]);
 if(it.f==="ret")return Math.min(distSeg(x,y,l,t,Rr,t),distSeg(x,y,Rr,t,Rr,B),distSeg(x,y,Rr,B,l,B),distSeg(x,y,l,B,l,t))<R;
 var cx=(l+Rr)/2,cy=(t+B)/2,rx=Math.max(1,(Rr-l)/2),ry=Math.max(1,(B-t)/2),d=Math.hypot((x-cx)/rx,(y-cy)/ry);
 return Math.abs(d-1)*Math.min(rx,ry)<R;
}
function apagaEm(x,y){
 var n=pg.n,r=10+ESP[S.esp]*2,tira=[];
 (n.tracos||[]).forEach(function(it,i){if(toca(it,x,y,r))tira.push([i,it]);});
 if(!tira.length)return;
 for(var k=tira.length-1;k>=0;k--)n.tracos.splice(tira[k][0],1);
 pg.desf.push({t:"del",lst:tira});pg.ref=[];desenhaTudo();mudou();vibra(6);
}
function desfaz(){
 var op=pg&&pg.desf.pop();if(!op)return;var n=pg.n;
 if(op.t==="add"){var i=n.tracos.lastIndexOf(op.it);if(i>=0)n.tracos.splice(i,1);}
 else if(op.t==="del"){op.lst.forEach(function(x){n.tracos.splice(Math.min(x[0],n.tracos.length),0,x[1]);});}
 else if(op.t==="limpa"){n.tracos=op.antes.slice();}
 pg.ref.push(op);desenhaTudo();mudou();
}
function refaz(){
 var op=pg&&pg.ref.pop();if(!op)return;var n=pg.n;
 if(op.t==="add")n.tracos.push(op.it);
 else if(op.t==="del"){for(var k=op.lst.length-1;k>=0;k--){var i=n.tracos.indexOf(op.lst[k][1]);if(i>=0)n.tracos.splice(i,1);}}
 else if(op.t==="limpa")n.tracos=[];
 pg.desf.push(op);desenhaTudo();mudou();
}

/* ---------- barra de ferramentas ---------- */
var FERR=[["texto","⌨","Teclado"],["caneta","✒","Caneta"],["marca","▰","Marca-texto"],["forma","◇","Formas"],["borracha","⌫","Borracha"]];
var FORMAS=[["linha","╱","Linha"],["seta","➝","Seta"],["ret","▭","Retângulo"],["circ","◯","Círculo"]];
function montaFerr(){
 var b=$("#ferr"),h='';
 FERR.forEach(function(x){h+='<button type="button" data-ferr="'+x[0]+'" aria-label="'+x[2]+'" title="'+x[2]+'"><span aria-hidden="true">'+x[1]+'</span><small>'+x[2]+'</small></button>';});
 h+='<span class="sep"></span><span class="sub" id="sub-cor">';
 CORES.forEach(function(c,i){h+='<button type="button" class="cor-b" data-cor="'+i+'" aria-label="Tinta '+c[1]+'" title="'+c[1]+'"><span class="cor" style="background:'+c[0]+'"></span></button>';});
 h+='</span><span class="sub" id="sub-marca">';
 MARCAS.forEach(function(c,i){h+='<button type="button" class="cor-b" data-corm="'+i+'" aria-label="Marca-texto '+c[1]+'" title="'+c[1]+'"><span class="cor" style="background:'+c[0]+'"></span></button>';});
 h+='</span><span class="sub" id="sub-forma">';
 FORMAS.forEach(function(x){h+='<button type="button" data-forma="'+x[0]+'" aria-label="'+x[2]+'" title="'+x[2]+'">'+x[1]+'</button>';});
 h+='</span><span class="sub" id="sub-esp"><span class="sep"></span>';
 ESP.forEach(function(w,i){h+='<button type="button" data-esp="'+i+'" aria-label="Traço '+["fino","médio","grosso"][i]+'" title="Traço '+["fino","médio","grosso"][i]+'"><span class="esp" style="width:'+(6+i*5)+'px;height:'+(2+i*2.5)+'px"></span></button>';});
 h+='</span><span class="sep"></span><button type="button" data-a="desfaz" aria-label="Desfazer" title="Desfazer">↶</button><button type="button" data-a="refaz" aria-label="Refazer" title="Refazer">↷</button>';
 b.innerHTML=h;
 b.onclick=function(e){
  var t=e.target.closest("button");if(!t)return;
  if(t.hasAttribute("data-ferr")){S.ferr=t.getAttribute("data-ferr");if(S.ferr==="texto"&&pg){try{pg.ta.focus({preventScroll:true});}catch(x){}}}
  else if(t.hasAttribute("data-cor"))S.cor=+t.getAttribute("data-cor");
  else if(t.hasAttribute("data-corm"))S.corM=+t.getAttribute("data-corm");
  else if(t.hasAttribute("data-forma")){S.forma=t.getAttribute("data-forma");S.ferr="forma";}
  else if(t.hasAttribute("data-esp"))S.esp=+t.getAttribute("data-esp");
  else if(t.getAttribute("data-a")==="desfaz")desfaz();
  else if(t.getAttribute("data-a")==="refaz")refaz();
  guardaPref();aplicaFerr();
 };
 aplicaFerr();
}
function aplicaFerr(){
 var b=$("#ferr");if(!b.firstChild)return;
 [].forEach.call(b.querySelectorAll("[data-ferr]"),function(x){x.setAttribute("aria-pressed",x.getAttribute("data-ferr")===S.ferr);});
 [].forEach.call(b.querySelectorAll("[data-cor]"),function(x){x.setAttribute("aria-pressed",+x.getAttribute("data-cor")===S.cor);});
 [].forEach.call(b.querySelectorAll("[data-corm]"),function(x){x.setAttribute("aria-pressed",+x.getAttribute("data-corm")===S.corM);});
 [].forEach.call(b.querySelectorAll("[data-forma]"),function(x){x.setAttribute("aria-pressed",x.getAttribute("data-forma")===S.forma);});
 [].forEach.call(b.querySelectorAll("[data-esp]"),function(x){x.setAttribute("aria-pressed",+x.getAttribute("data-esp")===S.esp);});
 var f=S.ferr;
 $("#sub-cor").classList.toggle("ver",f==="caneta"||f==="forma");
 $("#sub-marca").classList.toggle("ver",f==="marca");
 $("#sub-forma").classList.toggle("ver",f==="forma");
 $("#sub-esp").classList.toggle("ver",f!=="texto");
 if(pg)pg.folha.classList.toggle("desenho",f!=="texto");
 atualizaDesfazer();
}
function atualizaDesfazer(){var b=$("#ferr");if(!b.firstChild)return;var d=b.querySelector('[data-a="desfaz"]'),r=b.querySelector('[data-a="refaz"]');
 if(d)d.disabled=!(pg&&pg.desf.length);if(r)r.disabled=!(pg&&pg.ref.length);}
document.addEventListener("keydown",function(e){
 if(S.tela!=="nota"||!pg)return;var tg=e.target&&e.target.tagName;if(tg==="TEXTAREA"||tg==="INPUT")return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();if(e.shiftKey)refaz();else desfaz();}
});

/* ---------- menu da página ---------- */
var menuAberto=null;
function fechaMenu(){if(menuAberto){menuAberto.remove();menuAberto=null;}}
function menu(btn){
 fechaMenu();var n=pg.n;
 var m=el("div","menu");m.setAttribute("role","menu");
 var h='';
 if(n.trecho)h+='<button type="button" data-m="volta">Voltar ao texto de origem</button>';
 h+='<button type="button" data-m="folha">'+(n.folha==="branca"?"Usar folha pautada":"Usar folha em branco")+'</button>';
 if((n.tracos||[]).length)h+='<button type="button" data-m="limpa">Limpar os desenhos desta página</button>';
 h+='<button type="button" class="perigo" data-m="apaga">Apagar esta página</button>';
 m.innerHTML=h;document.body.appendChild(m);menuAberto=m;
 var r=btn.getBoundingClientRect();m.style.top=Math.min(r.bottom+6,innerHeight-m.offsetHeight-10)+"px";m.style.left=Math.max(10,Math.min(r.right-m.offsetWidth,innerWidth-m.offsetWidth-10))+"px";
 m.onclick=function(e){
  var b=e.target.closest("button");if(!b)return;var a=b.getAttribute("data-m");fechaMenu();
  if(a==="volta"){saiDaNota();if(POP)avisaPai(dadosVolta(n));else location.href=linkVolta(n);}
  else if(a==="folha"){n.folha=n.folha==="branca"?"pautada":"branca";n.__mudou=true;salva(n);pg.folha.classList.toggle("branca",n.folha==="branca");pg.folha.classList.toggle("pautada",n.folha!=="branca");}
  else if(a==="limpa"){if(!confirm("Limpar todos os desenhos desta página? O texto fica."))return;pg.desf.push({t:"limpa",antes:n.tracos.slice()});pg.ref=[];n.tracos=[];desenhaTudo();mudou();}
  else if(a==="apaga"){if(!confirm("Apagar esta página do caderno? Isso não tem volta."))return;apaga(n);n.__apagada=1;S.id=null;
   if(profundidade>0&&history.state&&history.state.t==="nota"){pg=null;history.back();}else{pg=null;S.tela="sumario";vai(S,"replace");render("volta");}
   toast("Página apagada.");}
 };
 setTimeout(function(){document.addEventListener("pointerdown",function fora(e){if(menuAberto&&!menuAberto.contains(e.target)){fechaMenu();}document.removeEventListener("pointerdown",fora,true);},true);},0);
}

/* ---------- avisos ---------- */
var tToast=null;
function toast(t){var x=$(".toast");if(x)x.remove();x=el("div","toast");x.textContent=t;document.body.appendChild(x);clearTimeout(tToast);tToast=setTimeout(function(){x.remove();},3200);}

/* ---------- conta: estado e novidades da nuvem ---------- */
function ligaConta(){
 if(!window.Conta||!Conta.aoMudar)return;
 var nv=$("#nuvem");
 Conta.aoMudar(function(s){
  var ok=!!s.usuario;nv.classList.toggle("ok",ok);
  nv.querySelector("span").textContent=ok?(s.estado==="sincronizando"?"Sincronizando…":s.estado==="erro"?"Nuvem com erro":"Na sua conta"):"Guardar na conta";
  if(S.tela!=="capa"&&!(pg&&pg.n.__mudou)){
   var aviso=$(".aviso-nuvem");if(aviso&&ok)aviso.remove();
  }
 });
}
/* chamado pela conta quando a nuvem traz notas de outro aparelho: atualiza sem recarregar a página */
window.__contaNovidade=function(){
 if(S.tela==="capa"){contaNotas();return true;}
 var n=pg&&pg.n;
 if(n&&S.tela==="nota"){
  if(n.__mudou)return true; /* a página aberta guarda o que está sendo escrito; a nuvem recebe em seguida */
  var nv=ler(n.id);if(nv){render("");}
 }else rerenderSumario();
 toast("O caderno foi atualizado com a sua conta.");
 return true;
};
window.addEventListener("pagehide",function(){var n=nota();if(n&&n.__mudou){salva(n,true);}});
document.addEventListener("visibilitychange",function(){if(document.hidden){var n=nota();if(n&&n.__mudou)salva(n,true);}});

/* ---------- início ---------- */
function estrelas(){
 if(calmo)return;var box=$(".estrelas");if(!box)return;var n=innerWidth>900?26:14;
 for(var i=0;i<n;i++){var e=document.createElement("i");e.style.left=(3+Math.random()*94)+"%";e.style.top=(2+Math.random()*92)+"%";
  e.style.setProperty("--d",(3.5+Math.random()*5).toFixed(1)+"s");e.style.setProperty("--t",(Math.random()*6).toFixed(1)+"s");if(Math.random()<.3)e.style.width=e.style.height="3px";box.appendChild(e);}
}
function inicio(){
 estrelas();
 if(!LS){$("#conta-notas").textContent="Este navegador não deixa guardar notas.";return;}
 contaNotas();
 var lv=$("#livro");
 lv.addEventListener("click",abreCaderno);
 lv.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();abreCaderno();}});
 var m=/^#n=([a-z0-9]+)/i.exec(location.hash||"");
 if(m&&ler(m[1])){
  S.tela="nota";S.id=m[1];
  try{history.replaceState({t:"nota",id:S.id},"",location.pathname+location.search);}catch(e){}
  render("entra");
 }else{
  try{history.replaceState({t:"capa"},"");}catch(e){}
 }
 if(window.Conta)ligaConta();else window.addEventListener("load",ligaConta);
 if(POP)modoJanela();
}
function modoJanela(){
 document.documentElement.classList.add("pop");
 var at=$(".topo a.atlas");if(at){var b=el("button","fechar-pop","× Fechar");b.type="button";b.setAttribute("aria-label","Fechar o caderno");
  b.addEventListener("click",function(){saiDaNota();avisaPai({notas:"fecha"});});at.parentNode.replaceChild(b,at);}
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!menuAberto){saiDaNota();avisaPai({notas:"fecha"});}});
 window.addEventListener("message",function(e){
  if(e.origin!==location.origin||!e.data||e.data.notas!=="volta")return;
  if(S.tela==="nota"){saiDaNota();S.tela="sumario";S.id=null;vai(S,"replace");render("volta");avisaPai({notas:"ficou"});}
  else{saiDaNota();avisaPai({notas:"fecha"});}
 });
 if(S.tela==="capa"){S.tela="sumario";S.id=null;vai(S,"replace");render("entra");}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inicio);else inicio();
window.CADERNO={notas:function(){carregaTodas();return notas;},S:S};
})();
