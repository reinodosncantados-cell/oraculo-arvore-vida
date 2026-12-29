/* Atlas dos Mundos: Meu mapa.
   O que a pessoa já leu e fez nos mundos vira uma estrela na cor do mundo de onde veio.
   Palavras em comum (um orixá, um animal, um deus, um tema da vida) ligam as estrelas por fios,
   e o fio leva, se ela quiser, ao próximo texto em outro mundo.
   Três vistas: Constelação, Linha do tempo (o calendário, dia a dia) e Lista.
   Sem pontos, metas ou cobrança. Lê o vivido (atlas_vivido_v1, gravado por atlas/rastro.js),
   o rastro de cada mundo, os trechos do Caderno, os contos lidos e, quando a conta única os trouxer,
   os cadernos dos Animais e das Ervas e as tiragens do Baralho Vivo. Nada sai do aparelho por aqui. */
(function(){
"use strict";
var V=window.ATLAS_VIVO,R=window.ATLAS_RASTRO;
var raiz=document.getElementById("mapa");
if(!V||!raiz)return;
var LS=null;try{LS=window.localStorage;}catch(e){}
var esc=V.esc,norm=V.norm,quando=V.quando;
var calmo=function(){try{return document.documentElement.classList.contains("calma")||matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}};
var KV="atlas_vivido_v1",KCORTE="atlas_vivido_corte",KVISTA="atlas_mapa_vista",KSEM="atlas_vivido_semente";
var NS="http://www.w3.org/2000/svg";

/* ---------- as cores dos mundos ---------- */
var COR={historia:"#9cc4ff",mitos:"#f3b765",constelacao:"#ec93bb",arvore:"#ffe3a3",tradicoes:"#b9a0ff",animais:"#ff9e70",
 diario:"#ff86a4",instrumentos:"#7fdcc4",persuasao:"#cdd66e",circulo:"#86d483",licao:"#ffd36b",caderno:"#e2cfa6",contos:"#8fd8ff"};
/* id do rastro (app ou curso) -> mundo do Atlas */
var DONO={};
V.MUNDOS.forEach(function(m){DONO[m.id]=m.id;});
V.MUNDOS.forEach(function(m){m.ids.forEach(function(k){if(!DONO[k])DONO[k]=m.id;});});
DONO.oraculo="tradicoes";DONO.mesa="constelacao";DONO["mesa-raizes"]="constelacao";
function mundoDe(w){return DONO[w]||(COR[w]?w:null);}
function nomeMundo(id){var i=V.info(id);return i?i.nome:(V.NOMES[id]||id);}
function nomeApp(w){var m=mundoDe(w);if(w===m)return "";return V.NOMES[w]||"";}

/* ---------- os fios: temas que atravessam os mundos ---------- */
/* nome do fio e as palavras (sem acento) que o acendem. Palavras com espaço valem como expressão. */
var TEMAS=[
 ["Oxalá",["oxala","obatala","oxaguia","oxaluf a","oxalufa"]],["Iemanjá",["iemanja","yemanja"]],["Oxum",["oxum"]],["Xangô",["xango"]],["Ogum",["ogum"]],
 ["Oxóssi",["oxossi"]],["Iansã",["iansa","oya"]],["Nanã",["nana buruque","nana"]],["Exu",["exu","exus","pombagira","pomba gira"]],["Omolu",["omolu","obaluae","obaluaie"]],
 ["Caboclos",["caboclo","caboclos"]],["Pretos-velhos",["preto velho","pretos velhos","preta velha"]],
 ["Lobo",["lobo","loba"]],["Águia",["aguia"]],["Serpente",["serpente","cobra"]],["Urso",["urso","ursa"]],["Coruja",["coruja"]],["Onça",["onca","jaguar"]],
 ["Leão",["leao","leoa","leoes"]],["Cavalo",["cavalo","egua"]],["Corvo",["corvo"]],["Beija-flor",["beija flor","colibri"]],["Borboleta",["borboleta"]],
 ["Tartaruga",["tartaruga","jabuti"]],["Baleia",["baleia"]],["Cervo",["cervo","veado","corca"]],["Touro",["touro"]],["Raposa",["raposa"]],
 ["Falcão",["falcao","gaviao"]],["Cisne",["cisne"]],["Dragão",["dragao","dragoes"]],
 ["Sol",["sol","solar"]],["Lua",["lua","lunar"]],["Sírius",["sirius"]],["Mar e rio",["mar","oceano","rio","agua","aguas"]],["Fogo",["fogo","chama","fogueira"]],
 ["Vento",["vento","ventos"]],["Floresta",["floresta","mata"]],["Montanha",["montanha","monte"]],["Pedras e cristais",["cristal","cristais","quartzo","ametista","pedra","pedras"]],
 ["Ervas",["erva","ervas","banho","banhos","arruda","alecrim","salvia","lavanda"]],
 ["Morte",["morte","morrer","mortos","morto","luto","psicopompo"]],["Renascimento",["renascimento","renascer","reencarnacao","ressurreicao"]],
 ["Cura",["cura","curar","curador","curandeiro"]],["Sonhos",["sonho","sonhos","sonhar"]],["Amor",["amor","amar","amado","amada"]],
 ["Família e ancestrais",["familia","ancestrais","ancestral","antepassados","linhagem"]],["Mãe",["mae","maes","maternidade"]],["Pai",["pai","pais","paternidade"]],
 ["Tempo",["tempo","cronos","eternidade"]],["Medo",["medo","medos"]],["Coragem",["coragem"]],["Silêncio",["silencio"]],["Respiração",["respiracao","respirar"]],
 ["Meditação",["meditacao","meditar"]],["Oração",["oracao","prece","rezar"]],["Proteção",["protecao","proteger"]],["Perdão",["perdao","perdoar"]],
 ["Gratidão",["gratidao"]],["Sombra",["sombra","sombras"]],["Dor",["dor","dores","sofrimento"]],["Destino",["destino","karma","carma"]],["Alma",["alma","almas"]],
 ["Criação",["criacao","origem"]],["Jornada do herói",["heroi","herois","jornada"]],
 ["Anjos",["anjo","anjos","arcanjo","arcanjos","querubim","serafim"]],["Miguel",["miguel","michael"]],["Gabriel",["gabriel"]],["Rafael",["rafael","raphael"]],["Lúcifer",["lucifer"]],
 ["Zeus",["zeus","jupiter"]],["Atena",["atena","minerva"]],["Apolo",["apolo"]],["Dionísio",["dionisio","baco"]],["Hermes",["hermes","mercurio","trismegisto"]],
 ["Afrodite",["afrodite","venus"]],["Poseidon",["poseidon","netuno"]],["Hades",["hades","plutao"]],["Deméter",["demeter","ceres"]],["Perséfone",["persefone","proserpina"]],
 ["Prometeu",["prometeu"]],["Orfeu",["orfeu","euridice"]],["Hércules",["hercules","heracles"]],["Ulisses",["ulisses","odisseu"]],["Ícaro",["icaro","dedalo"]],
 ["Ártemis",["artemis","diana"]],["Gaia",["gaia"]],["Thor",["thor"]],["Odin",["odin"]],["Loki",["loki"]],
 ["Krishna",["krishna","arjuna"]],["Buda",["buda","buddha","siddhartha","gautama"]],["Jesus",["jesus","cristo","cristica"]],["Kardec",["kardec"]],
 ["Platão",["platao"]],["Sócrates",["socrates"]],["Aristóteles",["aristoteles"]],["Heráclito",["heraclito"]],["Nietzsche",["nietzsche"]],
 ["Saint Germain",["saint germain"]],["Mestra Nada",["mestra nada"]],["Chama violeta",["chama violeta","raio violeta"]],
 ["Tambor",["tambor","tambores","djembe","atabaque","atabaques"]],["Canto e mantra",["mantra","mantras","canto","cantos","ponto cantado"]],
 ["Tarô",["arcano","arcanos","taro","tarot"]],["Cabala",["cabala","sefira","sefirot","sefiroth","kether","malkuth","tiphareth"]],
 ["Flor da Vida",["flor da vida","semente da vida"]],["Pentagrama",["pentagrama"]],["Pemba",["pemba","ponto riscado"]],
 ["Xamã",["xama","xamas","paje","xamanico"]],["Ayahuasca",["ayahuasca","daime"]],["Anunnaki",["anunnaki","nibiru","sitchin","enki","enlil"]],
 ["Capela",["capela"]],["Sapiens",["sapiens"]],["Sete",["sete","setimo","sete raios"]]
];
/* temas da vida e dos elementos só acendem pelo que a pessoa leu ou guardou, não pelo resumo do verbete */
var GERAIS=["Sol","Lua","Mar e rio","Fogo","Vento","Floresta","Montanha","Pedras e cristais","Ervas","Morte","Renascimento","Cura","Sonhos","Amor","Família e ancestrais","Mãe","Pai",
 "Tempo","Medo","Coragem","Silêncio","Respiração","Meditação","Oração","Proteção","Perdão","Gratidão","Sombra","Dor","Destino","Alma","Criação","Jornada do herói","Sete"];
var TEMA_IX=[];
TEMAS.forEach(function(t,i){var g=GERAIS.indexOf(t[0])>=0;t[1].forEach(function(w){TEMA_IX.push({i:i,w:w,multi:w.indexOf(" ")>=0,geral:g});});});
function temasDe(txt,resumo){
 var achou={};
 function olha(texto,soNomes){var n=" "+norm(texto)+" ";if(n.length<3)return;
 TEMA_IX.forEach(function(x){if(achou[x.i]||(soNomes&&x.geral))return;
  if(x.multi){if(n.indexOf(" "+x.w+" ")>=0)achou[x.i]=1;return;}
  if(n.indexOf(" "+x.w+" ")>=0||n.indexOf(" "+x.w+"s ")>=0||n.indexOf(" "+x.w+"es ")>=0)achou[x.i]=1;});}
 olha(txt,false);if(resumo)olha(resumo,true);
 return Object.keys(achou).map(Number);
}

/* ---------- juntar o vivido ---------- */
function lerJ(k,def){try{var v=JSON.parse(LS.getItem(k)||"null");return v==null?def:v;}catch(e){return def;}}
function corte(){var c=0;try{c=+(LS.getItem(KCORTE)||0)||0;}catch(e){}return c;}
var CONTOS=null,contosPedido=false;
function pedeContos(cb){
 /* carrega os títulos uma vez; o aviso de pronto só vem quando chegam */
 if(CONTOS||contosPedido)return;contosPedido=true;
 if(window.CONTOS){CONTOS=window.CONTOS;return;}
 var s=document.createElement("script");s.src="/contos/textos.js";s.async=true;
 s.onload=function(){CONTOS=window.CONTOS||{textos:[]};cb&&cb();};s.onerror=function(){CONTOS={textos:[]};};document.head.appendChild(s);
}
function contoPorId(id){var t=(CONTOS&&CONTOS.textos)||[];for(var i=0;i<t.length;i++)if(t[i].id===id)return t[i];return null;}
function contosLiberados(){
 var t=(CONTOS&&CONTOS.textos)||[];if(!t.length||!CONTOS.inicio)return [];
 var ini=Date.parse(CONTOS.inicio+"T00:00:00-03:00"),n=Math.floor((Date.now()-ini)/864e5)+1;if(n<1)return [];
 return t.slice(0,Math.min(n,t.length));
}

function semeia(){
 /* uma vez: quem já andava pelos mundos encontra o mapa começado, a partir do rastro de cada mundo */
 try{if(LS.getItem(KSEM)==="1")return;}catch(e){return;}
 var r=R?R.ler():lerJ("atlas_rastro_v1",{}),lista=[];
 Object.keys(r||{}).forEach(function(w){var e=r[w];if(!e||!e.t)return;
  var s=(e.s||[]).filter(function(x){return !(R&&R.generico&&R.generico(x));});
  lista.push([e.t-(s.length+1)*1000,w,"",e.u||"",e.h||location.host,[]]);
  s.forEach(function(l,i){lista.push([e.t-(s.length-i)*1000,w,String(l).slice(0,60),e.u||"",e.h||location.host,s.slice(Math.max(0,i-2),i+1)]);});});
 if(R&&R.juntaV)R.juntaV(lista);
 try{LS.setItem(KSEM,"1");}catch(e){}
}

var ITENS=[],VISITAS=[],PORID={},TEMAV=[];
function coleta(){
 var c=corte(),brutos=[];
 lerJ(KV,[]).forEach(function(x){if(!Array.isArray(x)||typeof x[0]!=="number"||x[0]<=c)return;
  var w=x[1],m=mundoDe(w);if(!m)return;
  if(R&&R.generico&&x[2]&&R.generico(x[2]))return;
  brutos.push({t:x[0],w:w,m:m,l:String(x[2]||""),u:x[3]||"",h:x[4]||"",c:x[5]||[],x:""});});
 /* trechos guardados no Caderno */
 try{for(var i=0;i<LS.length;i++){var k=LS.key(i);if(!/^caderno_n_/.test(k))continue;var n=lerJ(k,null);
  if(!n||!n.trecho||!n.trecho.txt)continue;var t=n.criada||n.atual||0;if(t<=c)continue;
  var tx=String(n.trecho.txt).replace(/\s+/g," ").trim();
  brutos.push({t:t,w:"caderno",m:"caderno",l:"Trecho de "+String(n.trecho.app||"um mundo").slice(0,40),u:"/caderno.html",h:"",c:[],x:tx,trecho:tx.slice(0,110)+(tx.length>110?"…":""),chave:"n"+n.id});}}catch(e){}
 /* contos lidos */
 var lidos=lerJ("contos_lidos",{});
 if(lidos&&typeof lidos==="object"&&Object.keys(lidos).length){pedeContos(function(){if(aberto)desenha();});
  Object.keys(lidos).forEach(function(id){var t=+lidos[id]||0;if(t<=c)return;var ct=contoPorId(id);
   brutos.push({t:t,w:"contos",m:"contos",l:ct?ct.titulo:"Um conto",u:"/contos.html?t="+encodeURIComponent(id),h:"",c:[],x:ct?(ct.titulo+" "+(ct.chamada||"")):"",chave:"c"+id});});}
 /* com a conta única, os cadernos da Árvore chegam também aqui */
 lerJ("animais_caderno_v1",[]).forEach(function(e){if(!e||!e.n||!e.t||e.t<=c)return;
  brutos.push({t:e.t,w:"animais",m:"animais",l:String(e.n).slice(0,60),u:"/animais.html",h:"oraculo-arvore-vida.vercel.app",c:[String(e.n)],x:""});});
 lerJ("ervas_caderno_v1",[]).forEach(function(e){if(!e||!e.nome)return;var t=e.t||e.criada||e.quando||0;if(!t||t<=c)return;
  brutos.push({t:t,w:"ervas",m:"arvore",l:String(e.nome).slice(0,60),u:"/ervas.html",h:"oraculo-arvore-vida.vercel.app",c:[],x:String(e.intencao||"")});});
 lerJ("baralhovivo_diario",[]).forEach(function(e){if(!e||!e.ts||e.ts<=c||!Array.isArray(e.cartas)||!e.cartas.length)return;
  var nomes=e.cartas.map(function(k){return typeof k==="string"?k:(k&&(k.nome||k.n||k.name))||"";}).filter(Boolean);if(!nomes.length)return;
  brutos.push({t:e.ts,w:"cartas",m:"arvore",l:(nomes.length>1?"Tiragem: ":"")+nomes.slice(0,3).join(", ").slice(0,56),u:"/cartas.html",h:"oraculo-arvore-vida.vercel.app",c:[],x:nomes.join(" ")});});

 brutos.sort(function(a,b){return a.t-b.t;});
 /* cada coisa é uma estrela; voltar a ela acende de novo a mesma estrela */
 var mapa={},itens=[],visitas=[];
 brutos.forEach(function(b){
  if(!b.l){visitas.push(b);return;}
  var key=b.chave||(b.m+"|"+b.w+"|"+norm(b.l));var it=mapa[key];
  if(!it){it=mapa[key]={id:"i"+itens.length,key:key,m:b.m,w:b.w,l:b.l,prim:b.t,ult:b.t,vezes:0,u:b.u,h:b.h,c:b.c,x:b.x,trecho:b.trecho,toques:[]};itens.push(it);}
  it.vezes++;it.ult=b.t;it.toques.push(b.t);if(b.u){it.u=b.u;it.h=b.h;it.c=b.c;}if(b.x&&!it.x)it.x=b.x;
 });
 ITENS=itens;VISITAS=visitas;PORID={};itens.forEach(function(it){PORID[it.id]=it;});
 /* os fios: rótulo, o resumo do verbete de mesmo nome na busca do Atlas e o texto do trecho */
 var idx=V.idx(),porTitulo=null;
 if(idx){porTitulo={};idx.forEach(function(e){var k=norm(e.t);if(!porTitulo[k])porTitulo[k]=e;});}
 TEMAV=TEMAS.map(function(){return [];});
 itens.forEach(function(it){var resumo="";if(porTitulo){var e=porTitulo[norm(it.l)];if(e)resumo=e.s;}
  it.temas=temasDe(it.l+" "+(it.x||""),resumo);it.temas.forEach(function(ti){TEMAV[ti].push(it);});});
}

/* ---------- por onde seguir: o fio continua noutro mundo ---------- */
function linkItem(it){
 var u=it.u||"/",host=it.h&&it.h!==location.host?"https://"+it.h:"";
 if(/^\/contos\.html|^\/caderno\.html/.test(u))return host+u;
 var i=u.indexOf("#"),cam=i<0?u:u.slice(0,i),h=i<0?"":u.slice(i);var q=[];
 var c=(it.c||[]).filter(Boolean);if(c.length)q.push("ir="+encodeURIComponent(c.join("|")));
 if(it.l&&(!c.length||norm(c[c.length-1])!==norm(it.l)))q.push("achar="+encodeURIComponent(it.l));
 return host+cam+(q.length?(cam.indexOf("?")<0?"?":"&")+q.join("&"):"")+h;
}
function seguir(ti,maximo,exceto){
 /* verbetes da busca única e contos com o mesmo fio, de preferência em mundos que esse fio ainda não tocou */
 var palavras=TEMAS[ti][1],idx=V.idx()||[],vivos={},mundos={};
 ITENS.forEach(function(it){vivos[norm(it.l)]=1;});TEMAV[ti].forEach(function(it){mundos[it.m]=1;});
 var cand=[];
 function bate(txt){var n=" "+norm(txt)+" ";for(var j=0;j<palavras.length;j++){var w=palavras[j];
  if(w.indexOf(" ")>=0?n.indexOf(" "+w+" ")>=0:(n.indexOf(" "+w+" ")>=0||n.indexOf(" "+w+"s ")>=0))return true;}return false;}
 idx.forEach(function(e){if(vivos[norm(e.t)])return;var noT=bate(e.t);if(!noT&&!bate(e.s))return;
  var s=(noT?10:3)+(mundos[e.m]?0:8)+(exceto&&exceto[e.m]?-6:0);
  cand.push({s:s,t:e.t,onde:e.k,m:e.m,href:V.linkIdx(e)});});
 contosLiberados().forEach(function(ct){if(vivos[norm(ct.titulo)])return;var tx=ct.titulo+" "+(ct.chamada||"")+" "+((ct.paragrafos||[]).join(" ")).slice(0,1500);
  if(!bate(tx))return;cand.push({s:(bate(ct.titulo)?12:6)+(mundos.contos?0:8),t:ct.titulo,onde:"Conto do Dia",m:"contos",href:"/contos.html?t="+encodeURIComponent(ct.id)});});
 cand.sort(function(a,b){return b.s-a.s||a.t.length-b.t.length;});
 var out=[],pm={};cand.forEach(function(c){if(out.length>=maximo)return;if(pm[c.m]&&cand.length>maximo*2)return;pm[c.m]=1;out.push(c);});
 if(out.length<maximo)cand.forEach(function(c){if(out.length<maximo&&out.indexOf(c)<0)out.push(c);});
 return out;
}
function seguirHTML(lista,fio){
 return lista.map(function(s){return '<a class="mp-segue" href="'+esc(s.href)+'" data-mundo="'+esc(s.m)+'"><i style="background:'+(COR[s.m]||"#fff")+'"></i><span>'+(fio?'<small>pelo fio de '+esc(fio)+'</small>':'')+'<b>'+esc(s.t)+'</b><em>'+esc(s.onde)+'</em></span><span class="seta">↗</span></a>';}).join("");
}

/* ---------- montagem da aba ---------- */
var vista="constelacao";try{vista=LS.getItem(KVISTA)||"constelacao";}catch(e){}
if(["constelacao","tempo","lista"].indexOf(vista)<0)vista="constelacao";
var aberto=false,montado=false;
function monta(){
 if(montado)return;montado=true;
 raiz.innerHTML=
  '<header class="mp-topo"><h2>Meu mapa</h2><p>O que você leu e fez nos mundos vira estrela, na cor do mundo de onde veio. Palavras em comum ligam os mundos por fios.</p></header>'+
  '<div class="mp-vistas" role="tablist" aria-label="Vistas do meu mapa">'+
   '<button type="button" role="tab" data-v="constelacao">Constelação</button><button type="button" role="tab" data-v="tempo">Linha do tempo</button><button type="button" role="tab" data-v="lista">Lista</button></div>'+
  '<div class="mp-corpo" id="mp-corpo"></div>'+
  '<div class="mp-ficha" id="mp-ficha" hidden role="dialog" aria-modal="false" aria-labelledby="mp-ficha-t"></div>'+
  '<details class="mp-seguir" id="mp-seguir" hidden><summary>Se quiser, por onde seguir</summary><div class="mp-seguir-lista"></div><p class="mp-nota">Sugestões tiradas dos fios do seu mapa. Nada aqui é tarefa.</p></details>'+
  '<p class="mp-rodape">Fica só neste aparelho. Com a <a href="#" data-conta="1">sua conta</a>, o mapa acompanha você entre o celular e o PC. <button type="button" class="mp-apaga">Apagar o meu mapa</button></p>';
 raiz.querySelector(".mp-vistas").addEventListener("click",function(e){var b=e.target.closest("button[data-v]");if(!b)return;vista=b.getAttribute("data-v");try{LS.setItem(KVISTA,vista);}catch(x){}fechaFicha();desenha();});
 raiz.addEventListener("click",cliqueGeral);
 document.addEventListener("keydown",function(e){if(e.key==="Escape")fechaFicha();});
}
function cliqueGeral(e){
 var a=e.target.closest("a.mp-segue,a.mp-abre");
 if(a){var m=a.getAttribute("data-mundo");if(m&&V.marcaVisita)try{V.marcaVisita(m);}catch(x){}if(V.portal)V.portal(e,a);return;}
 var it=e.target.closest("[data-item]");if(it&&!arrastou){abreItem(it.getAttribute("data-item"));return;}
 var tm=e.target.closest("[data-tema]");if(tm&&!arrastou){abreTema(+tm.getAttribute("data-tema"));return;}
 if(e.target.closest(".mp-ficha .fecha")){fechaFicha();return;}
 if(e.target.closest(".mp-ir-ceu")){if(window.ATLAS_MODO)window.ATLAS_MODO("ceu");scrollTo({top:document.querySelector(".modos").offsetTop-20,behavior:calmo()?"auto":"smooth"});return;}
 var ap=e.target.closest(".mp-apaga");
 if(ap){if(ap.getAttribute("data-certeza")!=="1"){ap.setAttribute("data-certeza","1");ap.textContent="Toque de novo para apagar o mapa deste aparelho e da sua conta";setTimeout(function(){if(ap.isConnected){ap.removeAttribute("data-certeza");ap.textContent="Apagar o meu mapa";}},5000);return;}
  try{LS.setItem(KCORTE,String(Date.now()));LS.setItem(KV,"[]");}catch(x){}ap.removeAttribute("data-certeza");ap.textContent="Apagar o meu mapa";fechaFicha();desenha();return;}
 var dia=e.target.closest("[data-dia]");if(dia){diaSel=dia.getAttribute("data-dia");desenha();return;}
 var mes=e.target.closest("[data-mes]");if(mes){mesSel+=+mes.getAttribute("data-mes");diaSel=null;desenha();return;}
 var zb=e.target.closest("[data-zoom]");if(zb){var z=zb.getAttribute("data-zoom");if(z==="0")enquadra(true);else zoomEm(null,z==="+"?1.45:1/1.45);return;}
}

/* ---------- ficha de uma estrela ou de um fio ---------- */
var ficha=null;
function fechaFicha(){if(!ficha||ficha.hidden)return;ficha.hidden=true;ficha.innerHTML="";marcaSel(null);}
function mostraFicha(h){ficha=document.getElementById("mp-ficha");ficha.innerHTML='<button type="button" class="fecha" aria-label="Fechar">×</button>'+h;ficha.hidden=false;
 requestAnimationFrame(function(){var r=ficha.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)ficha.scrollIntoView({block:"nearest",behavior:calmo()?"auto":"smooth"});});}
function data(t){return new Date(t).toLocaleDateString("pt-BR",{day:"numeric",month:"short"}).replace(/\.$/,"");}
function quandoCurto(t){var q=quando(t);return /^em /.test(q)?"em "+data(t):q;}
function hora(t){return new Date(t).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});}
function maiuscula(x){return x?x.charAt(0).toUpperCase()+x.slice(1):x;}
function quandoLongo(t){var q=quando(t);if(q==="hoje")return "Hoje, às "+hora(t);if(q==="ontem")return "Ontem, às "+hora(t);if(/^há /.test(q))return "Há "+q.slice(3)+", em "+data(t);return "Em "+data(t);}
function abreItem(id){
 var it=PORID[id];if(!it)return;marcaSel(id);
 var app=nomeApp(it.w),h='<p class="mp-onde"><i style="background:'+COR[it.m]+'"></i>'+esc(nomeMundo(it.m))+(app&&app!==nomeMundo(it.m)?' · '+esc(app):'')+'</p>'+
  '<p class="mp-titulo" id="mp-ficha-t">'+esc(it.l)+'</p>'+(it.trecho?'<p class="mp-trecho">“'+esc(it.trecho)+'”</p>':'')+
  '<p class="mp-quando">'+(it.vezes>1?'Primeira vez em '+esc(data(it.prim))+', de novo '+esc(quandoCurto(it.ult)):esc(quandoLongo(it.prim)))+'.</p>';
 if(it.temas&&it.temas.length)h+='<p class="mp-fios">Fios: '+it.temas.map(function(ti){return '<button type="button" class="mp-chip" data-tema="'+ti+'">'+esc(TEMAS[ti][0])+'</button>';}).join(" ")+'</p>';
 h+='<a class="mp-abre" href="'+esc(linkItem(it))+'" data-mundo="'+esc(it.m)+'">Abrir de novo ↗</a>';
 if(it.temas&&it.temas.length){var ex={};ex[it.m]=1;var sg=[];it.temas.slice(0,3).forEach(function(ti){seguir(ti,1,ex).forEach(function(s){if(sg.length<2&&!sg.some(function(z){return z.href===s.href;})){s.fio=TEMAS[ti][0];sg.push(s);}});});
  if(sg.length)h+='<div class="mp-continua"><p>Se quiser, o fio continua em:</p>'+sg.map(function(s){return seguirHTML([s],s.fio);}).join("")+'</div>';}
 mostraFicha(h);
}
function abreTema(ti){
 var lista=TEMAV[ti]||[];if(!TEMAS[ti])return;marcaSel("t"+ti);
 var mundos={};lista.forEach(function(it){mundos[it.m]=1;});
 var h='<p class="mp-onde">Fio</p><p class="mp-titulo" id="mp-ficha-t">'+esc(TEMAS[ti][0])+'</p>'+
  '<p class="mp-quando">'+(Object.keys(mundos).length>1?'Liga '+Object.keys(mundos).map(nomeMundo).map(esc).join(", ").replace(/, ([^,]*)$/," e $1")+'.':'Por enquanto, só em '+esc(nomeMundo(Object.keys(mundos)[0]||""))+'.')+'</p>'+
  '<div class="mp-ligados">'+lista.slice().sort(function(a,b){return b.ult-a.ult;}).slice(0,8).map(function(it){return '<button type="button" data-item="'+it.id+'"><i style="background:'+COR[it.m]+'"></i>'+esc(it.l)+'</button>';}).join("")+'</div>';
 var sg=seguir(ti,3);
 if(sg.length)h+='<div class="mp-continua"><p>Se quiser, o fio continua em:</p>'+seguirHTML(sg)+'</div>';
 mostraFicha(h);
}

/* ---------- desenhar a vista escolhida ---------- */
function desenha(){
 if(!montado)monta();
 coleta();
 [].forEach.call(raiz.querySelectorAll(".mp-vistas button"),function(b){var on=b.getAttribute("data-v")===vista;b.setAttribute("aria-selected",on?"true":"false");b.tabIndex=on?0:-1;});
 var corpo=document.getElementById("mp-corpo");
 if(!ITENS.length&&!VISITAS.length){
  corpo.innerHTML='<div class="mp-vazio"><p>O seu mapa começa quando você abre um mundo e toca no que lê: um mito, uma carta, um animal, uma lição.</p><p>Cada coisa vira uma estrela aqui, na cor do mundo de onde veio.</p><button type="button" class="mp-ir-ceu">Ver o céu dos mundos</button></div>';
  document.getElementById("mp-seguir").hidden=true;return;}
 if(vista==="constelacao")constelacao(corpo);else if(vista==="tempo")tempo(corpo);else listaV(corpo);
 porOndeSeguir();
}
function porOndeSeguir(){
 var box=document.getElementById("mp-seguir"),alvo=box.querySelector(".mp-seguir-lista");
 /* os fios tocados mais recentemente, um verbete de cada */
 var fios=TEMAV.map(function(l,ti){var u=0;l.forEach(function(it){if(it.ult>u)u=it.ult;});return {ti:ti,u:u,n:l.length};}).filter(function(f){return f.n;});
 fios.sort(function(a,b){return b.u-a.u;});
 var out=[],vistos={};
 fios.forEach(function(f){if(out.length>=3)return;var s=seguir(f.ti,2).filter(function(x){return !vistos[x.href];})[0];if(s){vistos[s.href]=1;s.fio=TEMAS[f.ti][0];out.push(s);}});
 if(!out.length&&!V.idx()){V.carregaIdx(function(){if(aberto)desenha();});}
 if(!out.length){box.hidden=true;return;}
 alvo.innerHTML=out.map(function(s){return seguirHTML([s],s.fio);}).join("");box.hidden=false;
}

/* ---------- vista 1: constelação, com arrastar e aproximar ---------- */
var svg=null,cena=null,tf={x:0,y:0,k:1},arrastou=false,posItem={},posTema={},selAtual=null;
function rnd(seed){var h=2166136261;for(var i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619);}return function(){h^=h<<13;h^=h>>>17;h^=h<<5;return ((h>>>0)%10000)/10000;};}
function constelacao(corpo){
 corpo.innerHTML='<div class="mp-campo" id="mp-campo"><svg id="mp-svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet" aria-label="Constelação do que você viveu nos mundos"></svg>'+
  '<div class="mp-zoom"><button type="button" data-zoom="+" aria-label="Aproximar">+</button><button type="button" data-zoom="-" aria-label="Afastar">−</button><button type="button" data-zoom="0" aria-label="Ver o mapa todo">⤢</button></div>'+
  '<p class="mp-dica">Arraste para andar, aproxime com dois dedos ou com a roda. Toque numa estrela ou num fio.</p></div>'+
  '<p class="mp-legenda">'+V.MUNDOS.filter(function(m){return ITENS.some(function(it){return it.m===m.id;})||VISITAS.some(function(v){return v.m===m.id;});}).map(function(m){return '<span><i style="background:'+COR[m.id]+'"></i>'+esc(m.curto.replace(/\n/g," "))+'</span>';}).join("")+'</p>';
 svg=document.getElementById("mp-svg");
 /* centros: os mundos no desenho do Cão Maior do céu do Atlas */
 var C={};V.MUNDOS.forEach(function(m){C[m.id]={x:60+m.x*8.8,y:60+m.y*8.8};});
 var porMundo={};ITENS.forEach(function(it){(porMundo[it.m]=porMundo[it.m]||[]).push(it);});
 posItem={};var ang=2.39996;
 Object.keys(porMundo).forEach(function(m){var l=porMundo[m].slice().sort(function(a,b){return a.prim-b.prim;}),c=C[m];
  l.forEach(function(it,i){var r=34+24*Math.sqrt(i),a=i*ang+(rnd(m)()*6.28);posItem[it.id]={x:c.x+r*Math.cos(a),y:c.y+r*Math.sin(a)};});});
 /* os fios: um nó por palavra em comum, entre as estrelas que ela liga */
 posTema={};var temas=[];
 TEMAV.forEach(function(l,ti){if(!l.length)return;var x=0,y=0;l.forEach(function(it){x+=posItem[it.id].x;y+=posItem[it.id].y;});x/=l.length;y/=l.length;
  if(l.length===1){var c=C[l[0].m],dx=x-c.x,dy=y-c.y,d=Math.sqrt(dx*dx+dy*dy)||1;x+=dx/d*72;y+=dy/d*72;}
  else{var r=rnd("t"+ti);x+=(r()-.5)*30;y+=(r()-.5)*30;}
  posTema[ti]={x:x,y:y};temas.push(ti);});
 var pts=Object.keys(posItem).map(function(k){return posItem[k];});
 for(var it2=0;it2<80;it2++){temas.forEach(function(a){var p=posTema[a];
  temas.forEach(function(b){if(a===b)return;var q=posTema[b],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy)||.1;if(d<92){var f=(92-d)/92*3;p.x+=dx/d*f;p.y+=dy/d*f;}});
  pts.forEach(function(q){var dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy)||.1;if(d<44){var f=(44-d)/44*3;p.x+=dx/d*f;p.y+=dy/d*f;}});
  p.x=Math.max(30,Math.min(970,p.x));p.y=Math.max(30,Math.min(970,p.y));});}
 /* de longe, só o nome do mais recente de cada mundo (até cinco); de perto, todos */
 var recentes=[],jaM={};ITENS.slice().sort(function(a,b){return b.ult-a.ult;}).forEach(function(it){if(recentes.length<5&&!jaM[it.m]){jaM[it.m]=1;recentes.push(it.id);}});
 var h='<defs><radialGradient id="mp-brilho"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><g id="mp-cena">';
 /* os mundos, de leve, como referência */
 V.MUNDOS.forEach(function(m){var c=C[m.id],tem=!!porMundo[m.id]||VISITAS.some(function(v){return v.m===m.id;});
  h+='<g class="mp-mundo'+(tem?" aceso":"")+'"><circle cx="'+c.x.toFixed(1)+'" cy="'+c.y.toFixed(1)+'" r="'+(tem?5:3)+'" fill="'+COR[m.id]+'"/>'+
   '<text x="'+c.x.toFixed(1)+'" y="'+(c.y-12).toFixed(1)+'" fill="'+COR[m.id]+'">'+esc(m.curto.replace(/\n/g," "))+'</text></g>';});
 /* os fios, à mão */
 h+='<g class="mp-fios-g">';
 TEMAV.forEach(function(l,ti){if(!l.length)return;var p=posTema[ti],solto=l.length===1;
  l.forEach(function(it){var a=posItem[it.id],r=rnd(it.id+ti),mx=(a.x+p.x)/2,my=(a.y+p.y)/2,dx=p.x-a.x,dy=p.y-a.y,len=Math.sqrt(dx*dx+dy*dy)||1,
   off=(r()-.5)*len*.42,c1x=mx-dy/len*off+(r()-.5)*8,c1y=my+dx/len*off+(r()-.5)*8;
   h+='<path class="mp-fio'+(solto?" solto":"")+'" data-de="'+it.id+'" data-para="t'+ti+'" d="M'+a.x.toFixed(1)+' '+a.y.toFixed(1)+' Q'+c1x.toFixed(1)+' '+c1y.toFixed(1)+' '+p.x.toFixed(1)+' '+p.y.toFixed(1)+'" stroke="'+COR[it.m]+'" pathLength="1"/>';});});
 h+='</g><g class="mp-estrelas">';
 ITENS.forEach(function(it){var p=posItem[it.id],r=3.2+Math.min(4,Math.log(1+it.vezes)*1.6),rec=recentes.indexOf(it.id)>=0;
  h+='<g class="mp-estrela'+(rec?" recente":"")+'" data-item="'+it.id+'" tabindex="0" role="button" aria-label="'+esc(it.l+", "+nomeMundo(it.m)+", "+quando(it.ult))+'">'+
   '<circle class="halo" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+(r*3.2).toFixed(1)+'" fill="'+COR[it.m]+'"/>'+
   '<circle class="nucleo" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+COR[it.m]+'"/>'+
   '<circle class="toque" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="15" fill="transparent"/>'+
   (function(){var esq=p.x>C[it.m].x+4||p.x>760;return '<text class="rot" x="'+(esq?p.x-r-4:p.x+r+4).toFixed(1)+'" y="'+(p.y+3.5).toFixed(1)+'"'+(esq?' text-anchor="end"':'')+'>'+esc(it.l.length>30?it.l.slice(0,29)+"…":it.l)+'</text>';})()+'</g>';});
 h+='</g><g class="mp-temas">';
 temas.forEach(function(ti){var p=posTema[ti],mm={};TEMAV[ti].forEach(function(it){mm[it.m]=1;});var n=Object.keys(mm).length;
  h+='<g class="mp-tema'+(n>1?" ponte":"")+'" data-tema="'+ti+'" tabindex="0" role="button" aria-label="Fio '+esc(TEMAS[ti][0])+'">'+
   '<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="2.4"/><circle class="toque" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="16" fill="transparent"/>'+
   '<text x="'+p.x.toFixed(1)+'" y="'+(p.y-6).toFixed(1)+'">'+esc(TEMAS[ti][0])+'</text></g>';});
 h+='</g></g>';
 svg.innerHTML=h;cena=document.getElementById("mp-cena");
 if(!calmo())svg.classList.add("anima");
 svg.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){var g=e.target.closest("[data-item],[data-tema]");if(g){e.preventDefault();if(g.hasAttribute("data-item"))abreItem(g.getAttribute("data-item"));else abreTema(+g.getAttribute("data-tema"));}}});
 ligaGestos(document.getElementById("mp-campo"));
 enquadra(false);
}
function marcaSel(id){selAtual=id;if(!svg||!svg.isConnected)return;
 svg.classList.toggle("com-sel",!!id);
 [].forEach.call(svg.querySelectorAll(".sel"),function(x){x.classList.remove("sel");});
 if(!id)return;
 [].forEach.call(svg.querySelectorAll('[data-item="'+id+'"],[data-tema="'+id.slice(1)+'"]'),function(x){if((id.charAt(0)==="t")===x.hasAttribute("data-tema"))x.classList.add("sel");});
 [].forEach.call(svg.querySelectorAll('path[data-de="'+id+'"],path[data-para="'+id+'"]'),function(p){p.classList.add("sel");
  var o=p.getAttribute(p.getAttribute("data-de")===id?"data-para":"data-de"),g=o.charAt(0)==="t"?svg.querySelector('[data-tema="'+o.slice(1)+'"]'):svg.querySelector('[data-item="'+o+'"]');if(g)g.classList.add("sel");});
}
function aplica(){if(!cena)return;cena.setAttribute("transform","translate("+tf.x.toFixed(1)+" "+tf.y.toFixed(1)+") scale("+tf.k.toFixed(3)+")");
 var r=svg.getBoundingClientRect(),s=Math.min(r.width,r.height)/1000||.4,px=1/(s*tf.k);
 svg.style.setProperty("--fs",(12.5*px).toFixed(2)+"px");svg.style.setProperty("--fst",(14*px).toFixed(2)+"px");svg.style.setProperty("--fsm",(11*px).toFixed(2)+"px");
 svg.classList.toggle("perto",tf.k*s>.7);}
function enquadra(suave){
 /* mostra tudo o que já acendeu, com folga */
 var xs=[],ys=[];Object.keys(posItem).forEach(function(k){xs.push(posItem[k].x);ys.push(posItem[k].y);});Object.keys(posTema).forEach(function(k){xs.push(posTema[k].x);ys.push(posTema[k].y);});
 if(!xs.length)VISITAS.forEach(function(v){var m=V.MUNDOS.filter(function(z){return z.id===v.m;})[0];if(m){xs.push(60+m.x*8.8);ys.push(60+m.y*8.8);}});
 if(!xs.length){tf={x:0,y:0,k:1};aplica();return;}
 var x0=Math.min.apply(0,xs)-90,x1=Math.max.apply(0,xs)+90,y0=Math.min.apply(0,ys)-70,y1=Math.max.apply(0,ys)+70;
 /* usa a área inteira do quadro, também no celular em pé */
 var rr=svg.getBoundingClientRect(),sc=Math.min(rr.width,rr.height)/1000||1,AW=rr.width?rr.width/sc:1000,AH=rr.height?rr.height/sc:1000;
 var k=Math.min(AW*.94/(x1-x0),AH*.94/(y1-y0),2.6);k=Math.max(k,.6);
 var alvo={k:k,x:500-k*(x0+x1)/2,y:500-k*(y0+y1)/2};
 if(!suave||calmo()){tf=alvo;aplica();return;}
 var de={x:tf.x,y:tf.y,k:tf.k},t0=performance.now();
 (function passo(t){var f=Math.min(1,(t-t0)/380),e=1-Math.pow(1-f,3);tf={x:de.x+(alvo.x-de.x)*e,y:de.y+(alvo.y-de.y)*e,k:de.k+(alvo.k-de.k)*e};aplica();if(f<1)requestAnimationFrame(passo);})(t0);
}
function pontoSvg(cx,cy){var r=svg.getBoundingClientRect(),s=Math.min(r.width/1000,r.height/1000),ox=(r.width-1000*s)/2,oy=(r.height-1000*s)/2;return {x:(cx-r.left-ox)/s,y:(cy-r.top-oy)/s};}
function zoomEm(p,f){if(!p)p={x:500,y:500};var k=Math.max(.5,Math.min(6,tf.k*f));f=k/tf.k;tf.x=p.x-(p.x-tf.x)*f;tf.y=p.y-(p.y-tf.y)*f;tf.k=k;aplica();}
function ligaGestos(el){
 var ptrs={},ini=null,dist0=0,k0=1,mov=0;
 el.addEventListener("pointerdown",function(e){if(e.target.closest(".mp-zoom"))return;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(ptrs).length===1){ini={x:e.clientX,y:e.clientY,tx:tf.x,ty:tf.y};mov=0;arrastou=false;}
  if(Object.keys(ptrs).length===2){var p=Object.keys(ptrs).map(function(k){return ptrs[k];});dist0=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);k0=tf.k;}
 });
 el.addEventListener("pointermove",function(e){if(!ptrs[e.pointerId])return;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
  if(ks.length===2){var p=ks.map(function(k){return ptrs[k];}),d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);if(dist0>0){var c=pontoSvg((p[0].x+p[1].x)/2,(p[0].y+p[1].y)/2);zoomEm(c,(k0*d/dist0)/tf.k);}arrastou=true;e.preventDefault();return;}
  if(!ini)return;var dx=e.clientX-ini.x,dy=e.clientY-ini.y;mov=Math.max(mov,Math.abs(dx)+Math.abs(dy));
  if(mov>6){arrastou=true;if(!el.hasPointerCapture(e.pointerId))try{el.setPointerCapture(e.pointerId);}catch(x){}
   var r=svg.getBoundingClientRect(),s=Math.min(r.width,r.height)/1000;tf.x=ini.tx+dx/s;tf.y=ini.ty+dy/s;aplica();e.preventDefault();}
 },{passive:false});
 function solta(e){delete ptrs[e.pointerId];if(!Object.keys(ptrs).length){ini=null;setTimeout(function(){arrastou=false;},30);}else{var k=Object.keys(ptrs)[0];ini={x:ptrs[k].x,y:ptrs[k].y,tx:tf.x,ty:tf.y};}}
 el.addEventListener("pointerup",solta);el.addEventListener("pointercancel",solta);
 el.addEventListener("wheel",function(e){e.preventDefault();zoomEm(pontoSvg(e.clientX,e.clientY),e.deltaY<0?1.15:1/1.15);},{passive:false});
 el.addEventListener("dblclick",function(e){if(e.target.closest("[data-item],[data-tema],.mp-zoom"))return;zoomEm(pontoSvg(e.clientX,e.clientY),1.6);});
}
addEventListener("resize",function(){if(aberto&&vista==="constelacao")aplica();});

/* ---------- vista 2: linha do tempo, o calendário do caminho ---------- */
var mesSel=0,diaSel=null;
function chaveDia(t){var d=new Date(t);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function tempo(corpo){
 var todos=ITENS.map(function(it){return it.toques.map(function(t){return {t:t,it:it};});}).reduce(function(a,b){return a.concat(b);},[])
  .concat(VISITAS.map(function(v){return {t:v.t,v:v};}));
 var porDia={};todos.forEach(function(x){var k=chaveDia(x.t);(porDia[k]=porDia[k]||[]).push(x);});
 var ultimo=todos.reduce(function(a,x){return Math.max(a,x.t);},0)||Date.now();
 var base=new Date(ultimo);base.setDate(1);base.setMonth(base.getMonth()+mesSel);
 var ano=base.getFullYear(),mes=base.getMonth(),primeiro=new Date(ano,mes,1).getDay(),dias=new Date(ano,mes+1,0).getDate();
 if(!diaSel){var dl=new Date(ultimo);diaSel=(dl.getFullYear()===ano&&dl.getMonth()===mes)?chaveDia(ultimo):null;
  if(!diaSel)for(var dd=dias;dd>=1;dd--){var kk=ano+"-"+(mes+1)+"-"+dd;if(porDia[kk]){diaSel=kk;break;}}}
 var hoje=chaveDia(Date.now());
 var h='<div class="mp-cal"><div class="mp-cal-topo"><button type="button" data-mes="-1" aria-label="Mês anterior">‹</button><b>'+esc(maiuscula(new Date(ano,mes,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"})))+'</b><button type="button" data-mes="1" aria-label="Mês seguinte"'+(mesSel>=0?" disabled":"")+'>›</button></div>'+
  '<div class="mp-cal-sem"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div><div class="mp-cal-grade">';
 for(var i=0;i<primeiro;i++)h+='<span class="vazio"></span>';
 for(var d=1;d<=dias;d++){var k=ano+"-"+(mes+1)+"-"+d,l=porDia[k]||[],ms={};l.forEach(function(x){ms[x.it?x.it.m:x.v.m]=1;});
  var pts=Object.keys(ms).slice(0,5).map(function(m){return '<i style="background:'+COR[m]+'"></i>';}).join("");
  h+='<button type="button" class="dia'+(l.length?" tem":"")+(k===diaSel?" sel":"")+(k===hoje?" hoje":"")+'"'+(l.length?' data-dia="'+k+'"':' disabled')+' aria-label="'+d+(l.length?", "+Object.keys(ms).length+" mundo"+(Object.keys(ms).length>1?"s":""):"")+'"><span>'+d+'</span><span class="pts">'+pts+'</span></button>';}
 h+='</div></div>';
 var sel=diaSel&&porDia[diaSel];
 if(sel){
  sel.sort(function(a,b){return a.t-b.t;});
  /* uma entrada no mundo só aparece se, naquele dia, nada daquele mundo foi tocado */
  var comItem={};sel.forEach(function(x){if(x.it)comItem[x.it.m]=1;});
  /* a mesma coisa aberta de novo logo em seguida aparece uma vez só */
  var vistos={},ant=null,linha=sel.filter(function(x){if(x.it){if(ant===x.it.id)return false;ant=x.it.id;return true;}var k=x.v.m;if(comItem[k]||vistos[k])return false;vistos[k]=1;return true;});
  var p=diaSel.split("-");
  h+='<div class="mp-dia"><p class="mp-dia-t">'+esc(maiuscula(new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})))+'</p><ol class="mp-trilha">'+
   linha.map(function(x){var m=x.it?x.it.m:x.v.m,hr=new Date(x.t).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
    if(x.it)return '<li><button type="button" data-item="'+x.it.id+'"><i style="background:'+COR[m]+'"></i><span><b>'+esc(x.it.l)+'</b><small>'+esc(nomeMundo(m))+' · '+hr+'</small></span></button></li>';
    return '<li class="so-entrada"><span><i style="background:'+COR[m]+'"></i><span><b>Entrou em '+esc(nomeApp(x.v.w)||nomeMundo(m))+'</b><small>'+hr+'</small></span></span></li>';}).join("")+'</ol></div>';
 }else h+='<p class="mp-nota">Neste mês, nenhum caminho registrado.</p>';
 corpo.innerHTML=h;
}

/* ---------- vista 3: lista, por mundo ---------- */
function listaV(corpo){
 var h='';
 V.MUNDOS.forEach(function(m){var l=ITENS.filter(function(it){return it.m===m.id;}).sort(function(a,b){return b.ult-a.ult;}),vs=VISITAS.filter(function(v){return v.m===m.id;});
  if(!l.length&&!vs.length)return;
  var ult=Math.max(l.reduce(function(a,it){return Math.max(a,it.ult);},0),vs.reduce(function(a,v){return Math.max(a,v.t);},0));
  h+='<section class="mp-grupo"><h3><i style="background:'+COR[m.id]+'"></i>'+esc(nomeMundo(m.id))+'<small>'+esc(quando(ult))+'</small></h3>';
  if(!l.length)h+='<p class="mp-nota">Você passou por aqui.</p>';
  else h+='<ul>'+l.map(function(it){var app=nomeApp(it.w);return '<li><button type="button" data-item="'+it.id+'"><b>'+esc(it.l)+'</b><small>'+(app&&app!==nomeMundo(m.id)?esc(app)+' · ':'')+esc(quando(it.ult))+(it.temas&&it.temas.length?' · '+it.temas.slice(0,3).map(function(ti){return esc(TEMAS[ti][0]);}).join(", "):'')+'</small></button></li>';}).join("")+'</ul>';
  h+='</section>';});
 var pontes=TEMAV.map(function(l,ti){var ms={};l.forEach(function(it){ms[it.m]=1;});return {ti:ti,ms:Object.keys(ms),n:l.length};}).filter(function(f){return f.ms.length>1;});
 if(pontes.length){h+='<section class="mp-grupo"><h3>Fios entre mundos</h3><ul>'+pontes.map(function(f){return '<li><button type="button" data-tema="'+f.ti+'"><b>'+esc(TEMAS[f.ti][0])+'</b><small>'+f.ms.map(function(m){return '<i style="background:'+COR[m]+'"></i>';}).join("")+' '+f.ms.map(nomeMundo).map(esc).join(", ")+'</small></button></li>';}).join("")+'</ul></section>';}
 corpo.innerHTML=h;
}

/* ---------- abrir quando a aba é escolhida ---------- */
function confere(){var on=document.body.getAttribute("data-modo")==="mapa";
 if(on&&!aberto){aberto=true;semeia();desenha();if(!V.idx())V.carregaIdx(function(){if(aberto)desenha();});}
 else if(!on&&aberto){aberto=false;fechaFicha();}}
new MutationObserver(confere).observe(document.body,{attributes:true,attributeFilter:["data-modo"]});
/* com a conta, o vivido de outro aparelho pode chegar depois: redesenha se a chave mudar */
addEventListener("storage",function(e){if(aberto&&(e.key===KV||e.key===KCORTE))desenha();});
var tConta=0;if(window.Conta&&window.Conta.aoMudar)try{window.Conta.aoMudar(function(){if(!aberto)return;clearTimeout(tConta);tConta=setTimeout(function(){if(aberto&&vista!=="constelacao")desenha();},600);});}catch(e){}
confere();
window.ATLAS_MAPA={desenha:function(){if(aberto)desenha();}};
})();
