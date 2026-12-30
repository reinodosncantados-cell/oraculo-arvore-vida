/* Atlas dos Mundos vivo: continuar de onde parou, mundos que acendem com o fio dourado,
   o céu de constelações com prévia e o guia de entrada. Lê o rastro (atlas/rastro.js). */
(function(){
"use strict";
var BASE="https://atlasdosmundos.vercel.app";
var calmo=false;try{calmo=matchMedia("(prefers-reduced-motion: reduce)").matches||localStorage.getItem("atlas_calma")==="1";}catch(e){}
var R=window.ATLAS_RASTRO||{ler:function(){try{return JSON.parse(localStorage.getItem("atlas_rastro_v1")||"{}")||{};}catch(e){return {};}},grava:function(o){try{localStorage.setItem("atlas_rastro_v1",JSON.stringify(o));}catch(e){}}};

/* os treze mundos no céu: posição em % do quadro, e o que cada um junta do rastro */
/* o céu desenha o Cão Maior: a Árvore da Vida é Sírius (A), com Sírius B ao lado.
   posição em % do quadro, a partir das estrelas reais; lado do nome: b abaixo, a acima, e à esquerda, d à direita */
var MUNDOS=[
 {id:"historia",x:48,y:11,lado:"a",estrela:"θ",curto:"História",ids:["historia"]},
 {id:"mitos",x:35,y:27,lado:"a",estrela:"Muliphein",curto:"Mitologia",ids:["mitos"]},
 {id:"constelacao",x:45,y:36,lado:"e",estrela:"ι",curto:"Constelação",ids:["constelacao","mesa"],tambem:1},
 {id:"arvore",x:60,y:31,lado:"b",estrela:"Sírius",curto:"Árvore da Vida",ids:["arvore","jardim","sonhos","mensagem","ervas","caminho","animais","tapecaria","cartas","oraculo"]},
 {id:"tradicoes",x:86,y:39,lado:"b",estrela:"Mirzam",curto:"Tradições\nespirituais",ids:["tradicoes","umbanda","espiritismo","xamanismo","contato","geometria","ocultismo","anjos","fraternidade","gita","budismo","oraculo"]},
 {id:"animais",x:72,y:66,lado:"d",estrela:"σ",curto:"Animais",ids:["animais"],tambem:1},
 {id:"diario",x:50,y:62,lado:"d",estrela:"ο¹",curto:"Diário",ids:["diario"]},
 {id:"instrumentos",x:30,y:71,lado:"e",estrela:"Wezen",curto:"Instrumentos",ids:["instrumentos"]},
 {id:"persuasao",x:44,y:84,lado:"b",estrela:"Adhara",curto:"Persuasão",ids:["persuasao"]},
 {id:"circulo",x:12,y:86,lado:"b",estrela:"Aludra",curto:"Círculo",ids:["circulo"]},
 {id:"licao",x:88,y:88,lado:"e",estrela:"Furud",curto:"Lição do dia",ids:["licao"]},
 {id:"caderno",x:63,y:46,lado:"e",estrela:"ν²",curto:"Caderno",ids:["caderno"]},
 {id:"contos",x:21,y:45,lado:"a",estrela:"ξ¹",curto:"Conto do Dia",ids:["contos"]}
];
/* Sírius B, a anã branca que acompanha Sírius */
var SIRIUS_B={x:64.5,y:27};
/* os traços do Cão Maior; acendem em ouro quando os dois mundos já foram visitados */
var LACOS=[["tradicoes","arvore"],["arvore","constelacao"],["constelacao","mitos"],["mitos","historia"],["historia","constelacao"],
 ["arvore","diario"],["diario","instrumentos"],["instrumentos","circulo"],["instrumentos","persuasao"],["tradicoes","licao"],["diario","animais"],["arvore","caderno"],["mitos","contos"]];
var NOMES={contos:"Conto do Dia",arvore:"Árvore da Vida",jardim:"Plante sua Dor",sonhos:"Sonhos e Sinais",mensagem:"Mensagem do Dia",ervas:"Ervas e Cristais",
 caminho:"Caminho Espiritual",animais:"Animais do Poder",tapecaria:"Tapeçaria Divina",cartas:"Baralho Vivo",oraculo:"Oráculo da Árvore",
 umbanda:"Gira de Luz",espiritismo:"Luz da Razão",xamanismo:"Caminho do Xamã",contato:"Contato Estelar",geometria:"Geometria Sagrada",
 ocultismo:"Ocultismo",anjos:"Anjos e Arcanjos",fraternidade:"Fraternidade Branca",gita:"Bhagavad Gita",budismo:"Budismo",mesa:"Mesa do Constelador",
 tradicoes:"Tradições espirituais",constelacao:"Constelação"};

var lis={};[].forEach.call(document.querySelectorAll("#mundos .mundo[data-id]"),function(li){lis[li.getAttribute("data-id")]=li;});
function info(id){var li=lis[id];if(!li)return null;var a=li.querySelector("a");
 return {href:a.getAttribute("href"),sig:li.querySelector(".selo").textContent,num:li.querySelector(".num").textContent,
  nome:li.querySelector(".nome").textContent,texto:li.querySelector(".texto").textContent,tambem:li.querySelector(".tambem"),porta:li.querySelector("a.porta:not(.continuar)")};}

function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function quando(t){if(!t)return "";var d0=new Date();d0.setHours(0,0,0,0);var d=new Date(t);d.setHours(0,0,0,0);
 var n=Math.round((d0-d)/864e5);if(n<=0)return "hoje";if(n===1)return "ontem";if(n<30)return "há "+n+" dias";return "em "+new Date(t).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});}

/* o último ponto de cada mundo */
var rastro={},estado={};
function link(e,retomar){
 /* endereços antigos já levam ao Atlas (dez/2026): o link fica no próprio Atlas */
 var u=e.u||"/";var host=e.h&&e.h!==location.host&&!/^(oraculo-arvore-vida|atlas-dos-mundos)\./.test(e.h)?"https://"+e.h:"";
 if(!retomar||!(e.s&&e.s.length)||/#/.test(u))return host+u;
 var i=u.indexOf("#"),cam=i<0?u:u.slice(0,i),h=i<0?"":u.slice(i);
 return host+cam+(cam.indexOf("?")<0?"?":"&")+"retomar=1"+h;
}
function calcula(){
 rastro=R.ler();estado={};
 MUNDOS.forEach(function(m){
  var ult=null,pt=null,uid=null;
  m.ids.forEach(function(k){var e=rastro[k];if(!e||!e.t)return;
   if(!ult||e.t>ult.t)ult=e;
   var temPonto=(e.s&&e.s.length)||/#./.test(e.u||"")||(k!==m.id&&k!=="arvore");
   if(temPonto&&(!pt||e.t>pt.t)){pt=e;uid=k;}});
  if(!ult){estado[m.id]=null;return;}
  if(!pt){estado[m.id]={t:ult.t,rot:"",href:"",ponto:false};return;}
  var partes=[];
  if(uid!==m.id&&NOMES[uid])partes.push(NOMES[uid]);
  /* só o último passo que diz onde a pessoa estava: sem rótulos de botão em maiúsculas nem passos de navegação */
  var passo="";(pt.s||[]).forEach(function(x){x=String(x||"").replace(/^[^A-Za-zÀ-ÿ0-9]+/,"").trim();
   if(!x||!/[a-zà-ÿ]/.test(x)||/^(índice a-z|nenhum desses)/i.test(x))return;passo=x;});
  if(passo)partes.push(passo);
  estado[m.id]={t:ult.t,uid:uid,rot:partes.join(" › "),href:link(pt,true),ponto:!!partes.length};
 });
}
function aceso(id){return !!estado[id];}
function maisRecente(){var r=null;MUNDOS.forEach(function(m){var e=estado[m.id];if(e&&(!r||e.t>estado[r].t))r=m.id;});return r;}

/* marca a visita ao tocar num mundo (vale também sem o rastro da página do mundo) */
function marcaVisita(id){try{history.replaceState(history.state,"",location.pathname+location.search+"#estrela="+encodeURIComponent(id));sessionStorage.setItem("atlas_volta",JSON.stringify({id:id,y:scrollY,t:Date.now()}));}catch(x){}var o=R.ler(),e=o[id]||{};if(!e.u){var inf=info(id);if(inf)e.u=inf.href;}e.t=Date.now();if(!e.h)e.h=location.host;o[id]=e;R.grava(o);}

/* ---------- lista: acesos e "continuar" ---------- */
function pintaLista(){
 MUNDOS.forEach(function(m){
  var li=lis[m.id];if(!li)return;var e=estado[m.id];
  li.classList.toggle("aceso",!!e);
  var c=li.querySelector("a.continuar");if(c)c.remove();
  var v=li.querySelector(".quando");if(v)v.remove();
  if(!e)return;
  var tx=li.querySelector(".texto");tx.insertAdjacentHTML("afterend",'<span class="quando">visitado '+esc(quando(e.t))+'</span>');
  if(e.ponto&&e.rot){
   var a=document.createElement("a");a.className="porta continuar";a.href=e.href;
   a.innerHTML='<span class="sig">↻</span><span><b>Continuar</b> · '+esc(e.rot)+'</span><span class="seta">↗</span>';
   var depois=li.querySelector("a.porta:not(.continuar)");li.insertBefore(a,depois||null);
  }
 });
}

/* ---------- céu ---------- */
var ceu=document.getElementById("ceu");
function pintaCeu(){
 if(!ceu)return;
 var svg='<svg class="lacos" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
 /* com a cidade da pessoa (atlas/tempo.js), a figura gira para a posição em que o Cão Maior está agora no céu */
 var rot=(window.ATLAS_ROT||0)*Math.PI/180,es=rot?.9:1;
 function gira(p){if(!rot)return p;var dx=p.x-50,dy=p.y-50,c=Math.cos(rot),s=Math.sin(rot),o={};for(var k in p)o[k]=p[k];
  o.x=+(50+es*(dx*c-dy*s)).toFixed(1);o.y=+(50+es*(dx*s+dy*c)).toFixed(1);
  /* o nome da estrela gira junto: abaixo, à direita, acima ou à esquerda */
  if(p.lado){var A={d:0,b:90,e:180,a:270},L=["d","b","e","a"];o.lado=L[((Math.round(((A[p.lado]+rot*180/Math.PI)%360+360)%360/90))%4)];}return o;}
 var pos={};MUNDOS.forEach(function(m){pos[m.id]=gira(m);});var SB=gira(SIRIUS_B);
 LACOS.forEach(function(l){var a=pos[l[0]],b=pos[l[1]];var ouro=aceso(l[0])&&aceso(l[1]);
  var d='x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'"';
  if(ouro)svg+='<line class="brilho" '+d+' vector-effect="non-scaling-stroke"/><line class="ouro" pathLength="1" '+d+' vector-effect="non-scaling-stroke"/>';
  else svg+='<line class="fraco" '+d+' vector-effect="non-scaling-stroke"/>';});
 svg+='</svg>';
 var rec=maisRecente(),html=svg;
 MUNDOS.forEach(function(m0){var m=pos[m0.id],e=estado[m.id],inf=info(m.id);if(!inf)return;
  html+='<button type="button" class="astro l-'+(m.lado||"b")+(e?" aceso":"")+(m.id==="arvore"?" mae":"")+(m.id===rec?" recente":"")+'" data-id="'+m.id+'" style="left:'+m.x+'%;top:'+m.y+'%"'+
   ' aria-label="'+esc(inf.nome+(m.tambem?", também na Árvore da Vida":"")+(e?", visitado "+quando(e.t):""))+'"><i></i><span>'+esc(m.curto).replace(/\n/g,"<br>")+(m.tambem?'<b class="marca" aria-hidden="true">⟡</b>':'')+'</span></button>';});
 var ar=pos.arvore;
 html+='<svg class="lacos par" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="'+ar.x+'" y1="'+ar.y+'" x2="'+SB.x+'" y2="'+SB.y+'" vector-effect="non-scaling-stroke"/></svg>'+
  '<span class="sirius-b" style="left:'+SB.x+'%;top:'+SB.y+'%" aria-hidden="true"><i></i><span>Sírius B</span></span>';
 ceu.innerHTML=html;
}
window.atlasPintaCeu=pintaCeu;

/* ---------- prévia de um mundo ---------- */
var previa=document.getElementById("previa"),antesFoco=null;
function abrePrevia(id){
 var inf=info(id);if(!inf||!previa)return;var e=estado[id];
 var h='<div class="cartao" role="document"><button type="button" class="fecha" aria-label="Fechar">×</button>'+(window.ATLAS_POEIRA&&!calmo?'<div class="poeira"></div>':'')+
  '<div class="topo"><span class="selo">'+esc(inf.sig)+'</span><div><span class="num">'+esc(inf.num)+'</span><span class="nome" id="previa-nome">'+esc(inf.nome)+'</span></div></div>'+
  '<p class="texto">'+esc(inf.texto)+'</p>'+(inf.tambem?'<p class="tambem-previa">⟡ Também na Árvore da Vida, como fruto de '+esc(inf.tambem.getAttribute("data-fruto"))+'.</p>':'');
 if(e)h+='<p class="visto">Visitado '+esc(quando(e.t))+'</p>';
 h+='<div class="acoes">';
 if(e&&e.ponto&&e.rot)h+='<a class="botao cheio" href="'+esc(e.href)+'">↻ Continuar<small>'+esc(e.rot)+'</small></a>';
 h+='<a class="botao'+(e&&e.ponto&&e.rot?"":" cheio")+'" href="'+esc(inf.href)+'">'+(e?"Entrar":"Entrar neste mundo")+' ↗</a></div>';
 if(inf.porta)h+='<a class="porta-previa" href="'+esc(inf.porta.getAttribute("href"))+'">'+inf.porta.innerHTML+'</a>';
 h+='</div>';
 previa.innerHTML=h;previa.hidden=false;previa.setAttribute("data-id",id);
 antesFoco=document.activeElement;
 requestAnimationFrame(function(){previa.classList.add("aberta");var f=previa.querySelector(".botao");if(f)f.focus({preventScroll:true});
  var pz=previa.querySelector(".poeira");if(pz&&window.ATLAS_POEIRA)try{window.ATLAS_POEIRA.abre(pz,id,inf.sig);}catch(x){}});
}
function fechaPrevia(){if(!previa||previa.hidden)return;if(window.ATLAS_POEIRA)window.ATLAS_POEIRA.fecha();previa.classList.remove("aberta");setTimeout(function(){previa.hidden=true;previa.innerHTML="";},calmo?0:220);
 if(antesFoco&&antesFoco.focus)try{antesFoco.focus({preventScroll:true});}catch(e){}}
if(previa){
 previa.addEventListener("click",function(e){if(e.target===previa||e.target.closest(".fecha")){fechaPrevia();return;}
  var a=e.target.closest("a");if(a){var id=previa.getAttribute("data-id");if(id)marcaVisita(id);portal(e,a);}});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")fechaPrevia();});
}
if(ceu)ceu.addEventListener("click",function(e){var b=e.target.closest(".astro");if(b)abrePrevia(b.getAttribute("data-id"));});

/* passagem dourada (a mesma dos cartões) */
function portal(e,a){
 var p=document.getElementById("portal");if(!p||calmo||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 e.preventDefault();var r=a.getBoundingClientRect();
 p.style.left=(r.left+r.width/2)+"px";p.style.top=(r.top+r.height/2)+"px";
 p.classList.remove("abre");void p.offsetWidth;p.classList.add("abre");
 setTimeout(function(){location.href=a.href;},300);
}
window.ATLAS_PORTAL=portal;

/* toque num mundo da lista também conta como visita */
var lista=document.getElementById("mundos");
if(lista)lista.addEventListener("click",function(e){var li=e.target.closest(".mundo[data-id]");if(li&&e.target.closest("a"))marcaVisita(li.getAttribute("data-id"));},true);

/* ---------- céu ou lista ---------- */
var MODO="atlas_modo";
function modo(m,salvar){
 document.body.setAttribute("data-modo",m);
 [].forEach.call(document.querySelectorAll(".modos button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-modo")===m?"true":"false");});
 if(m==="lista")[].forEach.call(document.querySelectorAll(".mundo"),function(li){li.classList.add("visto");});
 if(salvar)try{localStorage.setItem(MODO,m);}catch(e){}
}
[].forEach.call(document.querySelectorAll(".modos button"),function(b){b.addEventListener("click",function(){modo(b.getAttribute("data-modo"),true);});});
var m0="ceu";try{m0=localStorage.getItem(MODO)||"ceu";}catch(e){}
if(/^#mapa/.test(location.hash))m0="mapa";
modo(m0==="lista"||m0==="mapa"?m0:"ceu",false);
window.ATLAS_MODO=function(m){modo(m,true);};

/* ---------- guia de entrada ---------- */
var B=BASE;
var GUIA=[
 {kw:["acalmar","calma","ansiedade","ansioso","ansiosa","respirar","respiracao","meditar","meditacao","estresse","paz","mente","relaxar","dormir"],
  mundo:"tradicoes",ponto:"Budismo › Respirar",por:"Os dezesseis passos da respiração, um de cada vez.",href:B+"/budismo.html?ir=Respirar"},
 {kw:["sonho","sonhei","sonhos","sinal","sinais","pesadelo"],mundo:"arvore",ponto:"Sonhos e Sinais",por:"Para registrar o sonho e ler o que ele traz.",href:B+"/sonhos.html"},
 {kw:["leitura","tarot","taro","carta","cartas","baralho","cigano","oraculo para hoje","consulta","jogar"],mundo:"arvore",ponto:"Baralho Vivo",por:"Tarô e baralho cigano, com a tiragem na hora.",href:B+"/cartas.html"},
 {kw:["mensagem","conselho","hoje","dia","arcano do dia"],mundo:"arvore",ponto:"Mensagem do Dia",por:"Um arcano e uma mensagem para hoje.",href:B+"/mensagem.html"},
 {kw:["dor","luto","perda","perdi","tristeza","triste","saudade","sofrimento","magoa","machucado","ferida"],mundo:"arvore",ponto:"Plante sua Dor",por:"A dor vira semente e floresce no jardim da Mestra Nada.",href:B+"/jardim.html"},
 {kw:["erva","ervas","cristal","cristais","pedra","pedras","planta","plantas","cha"],mundo:"arvore",ponto:"Ervas e Cristais",por:"Plantas e pedras e os seus usos.",href:B+"/ervas.html"},
 {kw:["animal","animais","animal de poder","totem"],mundo:"animais",ponto:"Animais do Poder",por:"O animal que guia e protege, por tradição.",href:B+"/animais.html"},
 {kw:["pergunta","duvida espiritual","varias linhas","tapecaria"],mundo:"arvore",ponto:"Tapeçaria Divina",por:"Uma pergunta respondida por várias linhas lado a lado.",href:B+"/tapecaria.html"},
 {kw:["comecar","por onde","trilha","iniciante","caminho espiritual"],mundo:"arvore",ponto:"Caminho Espiritual",por:"Trilhas guiadas para começar.",href:B+"/caminho.html"},
 {kw:["cabala","sefira","sefirot","arvore da vida","kether","malkuth"],mundo:"tradicoes",ponto:"Oráculo da Árvore",por:"Uma pergunta percorre as portas da Árvore da Vida. Pede o código de acesso.",href:B+"/"},
 {kw:["familia","pai","mae","irmao","irma","avo","ancestral","ancestrais","heranca","constelacao","hellinger","sistemica"],mundo:"constelacao",ponto:"Constelação guiada",por:"Você conta a questão e monta a imagem do campo da família.",href:"/constelacao.html"},
 {kw:["constelador","conduzir","atendimento","cliente de constelacao","mesa"],mundo:"constelacao",ponto:"Mesa do Constelador",por:"Para quem conduz o campo num atendimento.",href:"/mesa.html"},
 {kw:["casal","namoro","namorada","namorado","relacionamento","relacao","parceiro","parceira","casamento","marido","esposa","amor"],mundo:"diario",ponto:"Diário de um Relacionamento",por:"Tarefas a dois, práticas que aproximam e um diário que só você lê.",href:"/diario-do-casal"},
 {kw:["convencer","negociar","negociacao","vender","venda","persuadir","persuasao","influencia","reuniao","falar em publico","cliente","pnl","hipnose","carnegie"],mundo:"persuasao",ponto:"Caminho do curso",por:"Lições curtas de influência, ajustadas a quem você é.",href:"/persuasao/"},
 {kw:["mito","mitos","mitologia","deus","deuses","deusa","heroi","zeus","odin","grego","grega","arquetipo","bulfinch","jornada"],mundo:"mitos",ponto:"Mitologia Grega",por:"Os deuses e heróis gregos pelo livro de Bulfinch, com outras mitologias ao lado para comparar.",href:"/mitologia.html"},
 {kw:["filosofia","filosofo","platao","aristoteles","socrates","kant","nietzsche","habermas","russell"],mundo:"historia",ponto:"História da Filosofia",por:"De Tales a Habermas, em cenas de um minuto.",href:"/historia-em-cenas?ir="+encodeURIComponent("História da Filosofia")},
 {kw:["sapiens","humanidade","pre historia","evolucao","harari"],mundo:"historia",ponto:"História do Homo sapiens",por:"De animal insignificante a senhor do planeta.",href:"/historia-em-cenas?ir="+encodeURIComponent("História do Homo sapiens")},
 {kw:["anunnaki","sitchin","sumeria","sumerios","nibiru","cronicas"],mundo:"historia",ponto:"História da humanidade na visão espiritual",por:"As Crônicas da Terra, de Zecharia Sitchin.",href:"/historia-em-cenas?ir="+encodeURIComponent("História da humanidade na visão espiritual")},
 {kw:["tambor","musica","ritmo","djembe","atabaque","maraca","tigela","instrumento","tocar","metronomo"],mundo:"instrumentos",ponto:"Instrumentos do Poder",por:"Instrumentos, lições de ritmo e metrônomo.",href:"/instrumentos.html"},
 {kw:["ayahuasca","cerimonia","daime","medicina","floresta","trabalho espiritual","agenda"],mundo:"circulo",ponto:"Círculo da Floresta",por:"Agenda de trabalhos, relatos e rede de apoio.",href:"/ayahuasca.html"},
 {kw:["crianca","filha","filho","escola","licao","alfabetizacao","primeiro ano","luiza","brincadeira"],mundo:"licao",ponto:"Lição do dia",por:"Uma lição por dia, com um amigo que acompanha.",href:"/licao.html"},
 {kw:["nota","notas","anotar","anotacao","anotacoes","caderno","trecho","trechos","escrever","desenhar","desenho","rabisco","sublinhar"],mundo:"caderno",ponto:"Caderno",por:"Trechos guardados dos apps, que levam de volta ao texto, e páginas para escrever à mão ou desenhar.",href:"/caderno.html"},
 {kw:["estudar","curso","tradicao","tradicoes","religiao","doutrina","linha espiritual"],mundo:"tradicoes",ponto:"Os onze cursos",por:"Cada linha com o seu curso, as suas fontes e o seu tutor.",href:"/tradicoes.html"},
 {kw:["umbanda","orixa","orixas","guia","caboclo","preto velho","exu","terreiro","gira"],mundo:"tradicoes",ponto:"Gira de Luz",por:"Linhas, orixás e fundamentos de Umbanda.",href:B+"/umbanda.html"},
 {kw:["pemba","ponto riscado","riscar"],mundo:"tradicoes",ponto:"Gira de Luz › Curso de pemba",por:"Como se risca um ponto e o que os sinais querem dizer.",href:B+"/umbanda.html?ir="+encodeURIComponent("Curso de pemba")},
 {kw:["espiritismo","kardec","espirita","mediunidade","medium","reencarnacao","chico xavier"],mundo:"tradicoes",ponto:"Luz da Razão",por:"O Espiritismo de Allan Kardec e as suas obras.",href:B+"/espiritismo.html"},
 {kw:["xama","xamanismo","xamanico","pajé","paje"],mundo:"tradicoes",ponto:"Caminho do Xamã",por:"Origens, ramos e práticas do xamanismo.",href:B+"/xamanismo.html"},
 {kw:["et","ets","extraterrestre","ovni","ufo","ufologia","estelar","estelares","contato"],mundo:"tradicoes",ponto:"Contato Estelar",por:"A história do contato e os seres estelares.",href:B+"/contato.html"},
 {kw:["geometria","flor da vida","metatron","numerologia","numero","proporcao"],mundo:"tradicoes",ponto:"Geometria Sagrada",por:"Construa as formas e calcule os seus números.",href:B+"/geometria.html"},
 {kw:["ocultismo","oculto","hermes","hermetismo","crowley","thelema","golden dawn","blavatsky","rosa cruz","magia"],mundo:"tradicoes",ponto:"Ocultismo",por:"Os quinze autores, de Hermes a Gardner.",href:B+"/ocultismo.html"},
 {kw:["cruz cabalistica","ritual de abertura"],mundo:"tradicoes",ponto:"Ocultismo › Cruz Cabalística",por:"A prática de abertura da Golden Dawn, passo a passo.",href:B+"/ocultismo.html?ir="+encodeURIComponent("Cruz Cabalística")},
 {kw:["anjo","anjos","arcanjo","arcanjos","miguel","rafael","gabriel","lucifer"],mundo:"tradicoes",ponto:"Anjos e Arcanjos",por:"Os 72 nomes e as listas de arcanjos, com a fonte de cada uma.",href:B+"/anjos.html"},
 {kw:["mestre","mestres","raio","raios","saint germain","fraternidade","chama violeta","eu sou"],mundo:"tradicoes",ponto:"Fraternidade Branca",por:"Os Mestres e os sete raios.",href:B+"/fraternidade.html"},
 {kw:["krishna","gita","hindu","hinduismo","yoga","ioga","karma","vedanta"],mundo:"tradicoes",ponto:"Bhagavad Gita e Hinduísmo",por:"A canção de Krishna e Arjuna e as três gunas.",href:B+"/gita.html"},
 {kw:["buda","budismo","budista","zen","sutta","nirvana","dharma"],mundo:"tradicoes",ponto:"Budismo",por:"O caminho do meio, pelos suttas.",href:B+"/budismo.html"}
];
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();}
function procura(q){
 var n=norm(q);if(!n)return [];var ws=n.split(" ");
 var r=[];GUIA.forEach(function(g,i){var s=0;g.kw.forEach(function(k){k=norm(k);
  if(k.indexOf(" ")>=0){if((" "+n+" ").indexOf(" "+k+" ")>=0||n.indexOf(k)>=0)s+=3;}
  else if(ws.some(function(w){return w===k||(k.length>=4&&w.indexOf(k)===0)||(w.length>=5&&k.indexOf(w)===0);}))s+=2;});
  if(s)r.push({g:g,s:s,i:i});});
 r.sort(function(a,b){return b.s-a.s||a.i-b.i;});
 var vistos={},out=[];r.forEach(function(x){var k=x.g.ponto;if(!vistos[k]&&out.length<2){vistos[k]=1;out.push(x.g);}});
 return out;
}

/* ---------- caminhos de dois ou três mundos: só um convite fechado, para quem quiser (dez/2026) ---------- */
var ROTAS={
 "acalmar a mente":[["mensagem","Mensagem do Dia","/mensagem.html","tire a carta e respire"],["animais","Animais do Poder","/animais.html","a prática guiada de 3 minutos"],["caderno","Caderno","/caderno.html","uma linha sobre o que ficou"]],
 "entender um sonho":[["arvore","Diário de Sonhos e Sinais","/sonhos.html","registre o sonho"],["arvore","Baralho Vivo","/cartas.html","uma carta para o sonho"],["caderno","Caderno","/caderno.html","o que você entendeu"]],
 "uma leitura para hoje":[["mensagem","Mensagem do Dia","/mensagem.html","o arcano de hoje"],["arvore","Baralho Vivo","/cartas.html","uma tiragem para a pergunta"],["caderno","Caderno","/caderno.html","guarde o que fez sentido"]],
 "atravessar uma dor":[["arvore","Plante sua Dor","/jardim.html","escreva e plante"],["animais","Animais do Poder","/animais.html","a prática de 3 minutos"],["caderno","Caderno","/caderno.html","o que mudou depois"]],
 "questoes de familia":[["constelacao","Constelação Familiar","/constelacao.html","monte a imagem do campo"],["arvore","Plante sua Dor","/jardim.html","se algo doer, plante"],["caderno","Caderno","/caderno.html","a frase que ficou"]],
 "estudar uma tradicao":[["tradicoes","Tradições espirituais","/tradicoes.html","escolha um curso"],["mitos","Mitologia grega","/mitologia.html","compare com os mitos"],["caderno","Caderno","/caderno.html","guarde os trechos"]]
};
function rotaHTML(q){var r=ROTAS[norm(q)];if(!r)return "";
 return '<details class="rota"><summary>Se quiser, um caminho em '+r.length+' passos</summary><ol>'+r.map(function(p){
  return '<li><a class="rota-passo" href="'+esc(p[2])+'" data-mundo="'+esc(p[0])+'">'+esc(p[1])+'</a> <small>'+esc(p[3])+'</small></li>';}).join("")+
  '</ol><p class="rota-nota">É só uma sugestão. Cada mundo também se abre sozinho.</p>'+
  '<div class="pouso"><button type="button" class="pouso-abre" data-rota="'+esc(q)+'">Fechar o caminho</button>'+
  '<div class="pouso-q" hidden><label>Uma linha sobre o que fica, se quiser<input type="text" maxlength="200" placeholder="O que você leva desta travessia?"></label>'+
  '<div class="pouso-bt"><button type="button" class="pouso-sim">Guardar no Caderno</button><button type="button" class="pouso-nao">Agora não</button></div></div></div></details>';}
function pouso(e){var b=e.target.closest(".pouso-abre,.pouso-sim,.pouso-nao");if(!b)return false;var box=b.closest(".pouso"),q=box.querySelector(".pouso-q");
 if(b.classList.contains("pouso-abre")){q.hidden=false;b.hidden=true;var i=q.querySelector("input");if(i)i.focus();return true;}
 if(b.classList.contains("pouso-nao")){box.innerHTML='<p class="rota-nota">Caminho fechado. Até a próxima travessia.</p>';return true;}
 var t=(q.querySelector("input").value||"").trim();if(!t){q.querySelector("input").focus();return true;}
 var chip=box.querySelector(".pouso-abre").getAttribute("data-rota"),id=Date.now().toString(36)+Math.random().toString(36).slice(2,6),ag=Date.now();
 try{localStorage.setItem("caderno_n_"+id,JSON.stringify({v:1,id:id,criada:ag,atual:ag,tipo:"livre",folha:"pautada",trecho:null,texto:"Pouso do caminho \""+chip+"\"\n"+t,tracos:[],alt:900}));
  box.innerHTML='<p class="rota-nota">Guardado no Caderno.</p>';}catch(x){box.innerHTML='<p class="rota-nota">Não coube no aparelho agora.</p>';}
 return true;}


/* ---------- o céu acompanha a lua e as estações (hemisfério sul) e sugere, de leve, a prática do momento (dez/2026) ---------- */
function luaHoje(d){var idade=((d.getTime()-Date.UTC(2000,0,6,18,14))/864e5)%29.530588853;if(idade<0)idade+=29.530588853;
 var F=[[1.85,"Lua nova","nova"],[5.54,"Lua crescente","cresce"],[9.23,"Quarto crescente","cresce"],[12.92,"Crescente gibosa","cresce"],[16.61,"Lua cheia","cheia"],[20.30,"Minguante gibosa","mingua"],[23.99,"Quarto minguante","mingua"],[27.68,"Lua minguante","mingua"],[30,"Lua nova","nova"]];
 for(var i=0;i<F.length;i++)if(idade<F[i][0])return {nome:F[i][1],g:F[i][2]};return {nome:"Lua nova",g:"nova"};}
function estacaoHoje(d){var a=d.getFullYear(),t=d.getTime(),M=[[a,2,20,"outono","equinócio de outono"],[a,5,21,"inverno","solstício de inverno"],[a,8,23,"primavera","equinócio de primavera"],[a,11,21,"verão","solstício de verão"]];
 var est="verão",marco="";M.forEach(function(m){var dm=new Date(m[0],m[1],m[2]).getTime();if(t>=dm)est=m[3];if(Math.abs(t-dm)<=3*864e5)marco=m[4];});
 return {nome:est,marco:marco};}
var PRATICA_LUA={nova:["Mensagem do Dia","/mensagem.html","mensagem","comece o ciclo com uma pergunta"],cresce:["Animais do Poder","/animais.html","animais","a prática de 3 minutos, para o que está crescendo"],
 cheia:["Baralho Vivo","/cartas.html","arvore","uma tiragem na lua cheia"],mingua:["Plante sua Dor","/jardim.html","arvore","soltar o que pesa"]};
function ceuDoTempo(){var leg=document.querySelector(".ceu-legenda");if(!leg)return;var alvo=document.getElementById("ceu-tempo");
 if(!alvo){alvo=document.createElement("p");alvo.id="ceu-tempo";alvo.className="ceu-sugere ceu-tempo";leg.parentNode.insertBefore(alvo,leg);
  alvo.addEventListener("click",function(e){var a=e.target.closest("a");if(a){marcaVisita(a.getAttribute("data-mundo"));portal(e,a);}});}
 var d=new Date(),l=luaHoje(d),es=estacaoHoje(d),p=PRATICA_LUA[l.g];
 alvo.innerHTML='☾ '+esc(l.nome)+' · '+esc(es.marco?es.marco:es.nome)+'. Se quiser, a prática do momento: <a href="'+esc(p[1])+'" data-mundo="'+esc(p[2])+'">'+esc(p[0])+'</a>, '+esc(p[3])+'.';}

/* ---------- voltar à estrela tocada: ao sair de um mundo, o Atlas reabre no mesmo ponto (dez/2026) ---------- */
function voltaEstrela(){var m=/#estrela=([a-z]+)/.exec(location.hash||"");if(!m)return;var id=m[1];
 var el=document.body.getAttribute("data-modo")==="lista"?lis[id]:(ceu&&ceu.querySelector('.astro[data-id="'+id+'"]'));if(!el)return;
 var v=null;try{v=JSON.parse(sessionStorage.getItem("atlas_volta")||"null");}catch(x){}
 setTimeout(function(){if(v&&v.id===id&&typeof v.y==="number")scrollTo(0,v.y);else el.scrollIntoView({block:"center"});
  el.classList.add("indicado");setTimeout(function(){el.classList.remove("indicado");},2600);},60);}
/* ---------- modo calma: menos animação e leitura estável (dez/2026) ---------- */
function calmaUI(){var g=document.querySelector(".modos");if(!g||document.getElementById("bCalma"))return;
 var b=document.createElement("button");b.type="button";b.id="bCalma";b.className="calma-bt";
 function pinta(){var on=document.documentElement.classList.contains("calma");b.setAttribute("aria-pressed",on?"true":"false");b.textContent=on?"◌ Modo calma ligado":"◌ Modo calma";b.title="Menos animação no céu, para quem chega cansado";}
 b.addEventListener("click",function(){var on=!document.documentElement.classList.contains("calma");document.documentElement.classList.toggle("calma",on);calmo=on||(function(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}})();
  try{localStorage.setItem("atlas_calma",on?"1":"0");}catch(x){}pinta();});
 pinta();
 var aj=document.createElement("div");aj.className="ajustes";
 aj.innerHTML='<button type="button" class="ajustes-bt" aria-expanded="false" aria-controls="ajustes-corpo">Ajustes: letra, som, calma e tempo ▾</button><div class="ajustes-corpo" id="ajustes-corpo" hidden></div>';
 g.parentNode.insertBefore(aj,g.nextSibling);
 var corpo=aj.querySelector(".ajustes-corpo"),abre=aj.querySelector(".ajustes-bt");
 abre.addEventListener("click",function(){var on=corpo.hidden;corpo.hidden=!on;abre.setAttribute("aria-expanded",on?"true":"false");abre.textContent="Ajustes: letra, som, calma e tempo "+(on?"▴":"▾");if(on)pintaProx();});
 /* letra e som: os botões de sempre ficam escondidos no Atlas e são acionados daqui */
 var bL=document.createElement("button");bL.type="button";bL.className="aj-bt";
 var bS=document.createElement("button");bS.type="button";bS.className="aj-bt";
 function pintaProx(){var l=document.querySelector(".leitura-bt"),sm=document.querySelector(".som-ambiente");
  var nl=document.documentElement.classList.contains("leitura-2")?2:document.documentElement.classList.contains("leitura-1")?1:0;
  bL.textContent="Aa Letra: "+["normal","grande","maior"][nl];bL.hidden=!l;
  var so=!!(sm&&sm.classList.contains("on"));bS.textContent=so?"♪ Som ambiente ligado":"♪ Som ambiente";bS.setAttribute("aria-pressed",so?"true":"false");bS.hidden=!sm;}
 bL.addEventListener("click",function(){var l=document.querySelector(".leitura-bt");if(l)l.click();pintaProx();});
 bS.addEventListener("click",function(){var sm=document.querySelector(".som-ambiente");if(sm)sm.click();setTimeout(pintaProx,60);});
 corpo.appendChild(bL);corpo.appendChild(bS);corpo.appendChild(b);
 var t=document.querySelector(".tempo-bt");if(t)corpo.appendChild(t);
 setTimeout(pintaProx,400);}
/* ---------- um mundo por conhecer, conforme o uso, só neste aparelho (dez/2026) ---------- */
var SUG="atlas_sugestao_dispensada";
function sugereMundo(){
 var alvo=document.getElementById("ceu-sugere");if(!alvo){var leg=document.querySelector(".ceu-legenda");if(!leg)return;alvo=document.createElement("p");alvo.id="ceu-sugere";alvo.className="ceu-sugere";leg.parentNode.insertBefore(alvo,leg.nextSibling);
  alvo.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
   if(b.hasAttribute("data-ver")){abrePrevia(b.getAttribute("data-ver"));return;}
   if(b.hasAttribute("data-fora")){var d={};try{d=JSON.parse(localStorage.getItem(SUG)||"{}")||{};}catch(x){}d[b.getAttribute("data-fora")]=Date.now()+30*864e5;try{localStorage.setItem(SUG,JSON.stringify(d));}catch(x){}sugereMundo();}});}
 var vis=MUNDOS.filter(function(m){return aceso(m.id);}).map(function(m){return m.id;});
 var fora={};try{fora=JSON.parse(localStorage.getItem(SUG)||"{}")||{};}catch(x){}
 var cands=MUNDOS.filter(function(m){return !aceso(m.id)&&m.id!=="licao"&&!(fora[m.id]>Date.now())&&info(m.id);});
 if(vis.length<2||!cands.length){alvo.hidden=true;alvo.innerHTML="";return;}
 var viz=cands.filter(function(m){return LACOS.some(function(l){return (l[0]===m.id&&vis.indexOf(l[1])>=0)||(l[1]===m.id&&vis.indexOf(l[0])>=0);});});
 var pool=viz.length?viz:cands,dia=Math.floor(Date.now()/864e5),m=pool[dia%pool.length],inf=info(m.id);
 alvo.innerHTML='Pelo que você já visitou, talvez goste de conhecer <button type="button" class="sug-ver" data-ver="'+m.id+'">'+esc(inf.nome)+'</button>. <button type="button" class="sug-fora" data-fora="'+m.id+'" aria-label="Não sugerir este mundo">✕</button>';
 alvo.hidden=false;}
/* ---------- novidades: uma linha discreta quando um mundo já visitado ganhou algo novo depois da última visita (dez/2026) ---------- */
/* Para anunciar algo novo, acrescente aqui: mundo, data (AAAA-MM-DD) e o que mudou, em poucas palavras. */
var NOVIDADES=[
 {mundo:"mitos",d:"2026-12-26",t:"cada história pode ser partilhada como imagem"},
 {mundo:"contos",d:"2026-12-26",t:"cada conto pode ser partilhado como imagem"},
 {mundo:"arvore",d:"2026-12-25",t:"a pintura da Árvore muda com a hora do dia"},
 {mundo:"animais",d:"2026-12-25",t:"a prática de três minutos tem modo vela"},
 {mundo:"caderno",d:"2026-12-25",t:"carta do mês e releitura do que você guardou"},
 {mundo:"instrumentos",d:"2026-12-25",t:"teste rápido do microfone antes de treinar"},
 {mundo:"constelacao",d:"2026-12-25",t:"na Mesa das Raízes, ver pelo olhar da peça"}
];
var NOVK="atlas_novidades_vistas";
function novidades(){
 var alvo=document.getElementById("novidades");
 if(!alvo){var ref=document.querySelector(".modos");if(!ref)return;alvo=document.createElement("p");alvo.id="novidades";alvo.className="novidades";ref.parentNode.insertBefore(alvo,ref);
  alvo.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
   if(b.hasAttribute("data-ver")){abrePrevia(b.getAttribute("data-ver"));return;}
   if(b.hasAttribute("data-ok")){var v={};try{v=JSON.parse(localStorage.getItem(NOVK)||"{}")||{};}catch(x){}v[b.getAttribute("data-ok")]=1;try{localStorage.setItem(NOVK,JSON.stringify(v));}catch(x){}novidades();}});}
 var vistas={};try{vistas=JSON.parse(localStorage.getItem(NOVK)||"{}")||{};}catch(x){}
 var hoje=Date.now(),lista=NOVIDADES.filter(function(n){var e=estado[n.mundo],t=Date.parse(n.d+"T00:00:00-03:00"),k=n.mundo+"|"+n.d;
  return e&&e.t<t&&!vistas[k]&&hoje-t<10*864e5&&info(n.mundo);});
 if(!lista.length){alvo.hidden=true;alvo.innerHTML="";return;}
 var n=lista[0],inf=info(n.mundo),k=n.mundo+"|"+n.d;
 alvo.innerHTML='Novo em <button type="button" class="nov-ver" data-ver="'+n.mundo+'">'+esc(inf.nome)+'</button>: '+esc(n.t)+'.'+(lista.length>1?' <span class="nov-mais">E mais '+(lista.length-1)+' '+(lista.length>2?'mundos':'mundo')+' com novidade.</span>':'')+
  ' <button type="button" class="nov-ok" data-ok="'+esc(k)+'" aria-label="Já vi esta novidade">✕</button>';
 alvo.hidden=false;}
/* ---------- busca única: verbetes de todos os mundos ---------- */
var IDX=null,idxPedido=false,idxEspera=[];
function carregaIdx(cb){
 if(IDX){cb&&cb();return;}if(cb)idxEspera.push(cb);if(idxPedido)return;idxPedido=true;
 fetch("/atlas/busca.json?v=2").then(function(r){return r.json();}).then(function(d){
  var K=d.k;IDX=d.e.map(function(r){var k=K[r[2]];return {t:r[0],s:r[1],k:k[0],m:k[1],b:k[2],ir:r[3],ac:r[4],n:" "+norm(r[0])+" ",x:" "+norm(r[0]+" "+k[0]+" "+r[1])+" "};});
  var f=idxEspera;idxEspera=[];f.forEach(function(g){g();});
 }).catch(function(){idxPedido=false;});
}
function procuraIdx(q){
 if(!IDX)return [];var n=norm(q);if(n.length<2)return [];var ws=n.split(" ").filter(function(w){return w.length>1||n.length<3;});if(!ws.length)return [];
 var r=[];IDX.forEach(function(e){var s=0;
  for(var i=0;i<ws.length;i++){var w=ws[i];if(e.x.indexOf(" "+w)<0)return;
   if(e.n.indexOf(" "+w+" ")>=0)s+=24;else if(e.n.indexOf(" "+w)>=0)s+=14;else s+=3;}
  if(e.n===" "+n+" ")s+=120;else if(e.n.indexOf(" "+n)===0)s+=50;
  r.push({e:e,s:s});});
 r.sort(function(a,b){return b.s-a.s||a.e.t.length-b.e.t.length;});
 return r.slice(0,30).map(function(x){return x.e;});
}
function linkIdx(e){
 var base=e.b.charAt(0)==="~"?B+e.b.slice(1):e.b,q=[];
 var ir=e.ir===1?e.t:(typeof e.ir==="string"&&e.ir.charAt(0)==="+"?e.ir.slice(1)+"|"+e.t:e.ir);
 var ac=e.ac===1?e.t:e.ac;
 if(ir)q.push("ir="+encodeURIComponent(ir));if(ac)q.push("achar="+encodeURIComponent(ac));
 return base+(q.length?"?"+q.join("&"):"");
}
var form=document.getElementById("guia"),campo=document.getElementById("guia-q"),resp=document.getElementById("guia-r"),ultimaQ="",todos=false;
function responde(q,vivo){
 ultimaQ=q;
 var achou=procura(q),itens=procuraIdx(q);
 [].forEach.call(document.querySelectorAll(".astro.indicado"),function(b){b.classList.remove("indicado");});
 if(!norm(q)){resp.hidden=true;resp.innerHTML="";return;}
 if(!IDX)carregaIdx(function(){if(ultimaQ===q)responde(q,vivo);});
 if(!achou.length&&!itens.length){
  if(vivo&&!IDX)return;
  resp.innerHTML='<p class="nada">Não achei nada com essas palavras. Tente outras, ou toque numa estrela do céu.</p>';resp.hidden=false;return;}
 var h="";
 if(achou.length){h+=(achou.length>1?'<p class="dica">Indico estes:</p>':'<p class="dica">Indico este:</p>');
  achou.forEach(function(g,k){var inf=info(g.mundo);
  h+='<a class="indica'+(k?" segunda":"")+'" href="'+esc(g.href)+'" data-mundo="'+g.mundo+'"><span class="selo">'+esc(inf?inf.sig:"✦")+'</span>'+
   '<span><span class="num">'+esc(inf?inf.nome:"")+'</span><b>'+esc(g.ponto)+'</b><small>'+esc(g.por)+'</small></span><span class="seta">↗</span></a>';});
  h+=rotaHTML(q);}
 if(itens.length){
  var mostra=todos?itens:itens.slice(0,achou.length?4:6);
  h+='<p class="dica">'+(achou.length?"E nos mundos:":"Achei nos mundos:")+'</p><div class="achados">';
  mostra.forEach(function(e){var inf=info(e.m);
   h+='<a class="achado" href="'+esc(linkIdx(e))+'" data-mundo="'+esc(e.m)+'"><span class="selo">'+esc(inf?inf.sig:"✦")+'</span>'+
    '<span><b>'+esc(e.t)+'</b><span class="onde">'+esc(e.k)+'</span><small>'+esc(e.s)+'</small></span></a>';});
  h+='</div>';
  if(itens.length>mostra.length)h+='<button type="button" class="mais-achados">ver mais '+(itens.length>=30?"":"("+(itens.length-mostra.length)+")")+'</button>';
 }
 resp.innerHTML=h;resp.hidden=false;
 if(achou.length){var b=ceu&&ceu.querySelector('.astro[data-id="'+achou[0].mundo+'"]');if(b)b.classList.add("indicado");}
}
if(form){
 var tmr=0;
 form.addEventListener("submit",function(e){e.preventDefault();todos=false;responde(campo.value);});
 campo.addEventListener("focus",function(){carregaIdx();},{once:true});
 campo.addEventListener("input",function(){clearTimeout(tmr);todos=false;tmr=setTimeout(function(){var v=campo.value;if(norm(v).length>=2||!norm(v))responde(v,true);},200);});
 [].forEach.call(form.querySelectorAll(".chip"),function(c){c.addEventListener("click",function(){campo.value=c.textContent;todos=false;responde(c.getAttribute("data-q")||c.textContent);});});
 resp.addEventListener("click",function(e){
  if(pouso(e))return;
  if(e.target.closest(".mais-achados")){todos=true;responde(ultimaQ);return;}
  var a=e.target.closest("a.indica,a.achado,a.rota-passo");if(a){marcaVisita(a.getAttribute("data-mundo"));portal(e,a);}});
}

/* ---------- primeira visita ---------- */
var bv=document.getElementById("boas-vindas");
if(bv){
 var fechado=false;try{fechado=localStorage.getItem("atlas_bv_fechado")==="1";}catch(e){}
 if(!fechado&&!Object.keys(R.ler()).length)bv.hidden=false;
 bv.addEventListener("click",function(e){
  if(e.target.closest(".fecha")){bv.hidden=true;try{localStorage.setItem("atlas_bv_fechado","1");}catch(x){}return;}
  var a=e.target.closest("a[data-mundo]");if(a){marcaVisita(a.getAttribute("data-mundo"));portal(e,a);}
 });
}

/* o que o "Meu mapa" (atlas/mapa.js) usa daqui */
window.ATLAS_VIVO={MUNDOS:MUNDOS,LACOS:LACOS,NOMES:NOMES,info:info,abrePrevia:abrePrevia,marcaVisita:marcaVisita,portal:portal,linkIdx:linkIdx,carregaIdx:carregaIdx,
 idx:function(){return IDX;},norm:norm,esc:esc,quando:quando};
function tudo(){calcula();pintaLista();pintaCeu();try{sugereMundo();}catch(e){}try{ceuDoTempo();}catch(e){}try{novidades();}catch(e){}}
tudo();try{calmaUI();voltaEstrela();}catch(e){}
/* a conta pode trazer o rastro de outro aparelho depois de entrar */
addEventListener("storage",function(e){if(e.key==="atlas_rastro_v1")tudo();});
addEventListener("pageshow",function(e){if(e.persisted)tudo();});
document.addEventListener("visibilitychange",function(){if(!document.hidden)tudo();});
})();
