// Gira de Luz: curso de pemba. Aulas, mesa de riscar e fontes.
// Cada afirmação diz a sua base: pesquisa com obra e página, ou tradição de terreiro, que muda de casa para casa.
(function(){
var F={
 solera:"SOLERA, Osvaldo Olavo Ortiz. A magia do ponto riscado na Umbanda esotérica. Dissertação (Mestrado em Ciências da Religião), PUC-SP, 2018.",
 serra:"SERRA, Ordep. No caminho de Aruanda: a umbanda candanga revisitada. Afro-Ásia, n. 25-26, 2001, p. 215-256.",
 valle:"VALLE, Arthur. Pontos riscados: invocação espiritual, nomeação, pensamento geométrico. Revista de História da Arte e Arqueologia, Campinas, n. 33, 2020.",
 pereira:"PEREIRA, Ana Cristina da Silva. Traçados & Caminhos: desenhando espaços encantados de existência a partir dos pontos riscados. Religião & Sociedade, v. 46, n. 2, e460211, 2026.",
 steel:"STEEL, Roderick Peter. Riscando pontos. GIS: Gesto, Imagem e Som, Revista de Antropologia, v. 6, n. 1, e175885, 2021.",
 trad:"Tradição de terreiro, varia por casa",
 app:"Leitura do app"
};
// fontes do curso entram no estudo nas fontes da Gira de Luz
if(window.ESTUDO&&ESTUDO.fontes){
 ESTUDO.fontes.push({g:"Pemba e pontos riscados",d:"A base do curso de pemba: pesquisa acadêmica com obra e página, e a tradição dos terreiros, que muda de casa para casa.",itens:[
  {ref:F.solera,tema:"A Lei de Pemba na Umbanda esotérica",t:"Estuda o ponto riscado na corrente de W. W. da Matta e Silva. Os pontos são chamados de Lei de Pemba, pontos de pemba ou pontos riscados: sinais traçados com giz mineral para atrair ou afastar forças e para identificar a entidade. Apresenta os três sinais dessa corrente (flecha, chave e raiz) e registra que ali os pontos são riscados por sacerdotes iniciados.",i:"É a leitura de uma corrente. Outras casas não usam esse sistema."},
  {ref:F.serra,tema:"O ponto como sinal de identidade",t:"Descreve os pontos riscados como enunciados gráficos do grande mito da Umbanda, das sete linhas e suas falanges (p. 225), e como signos que identificam os espíritos na manifestação, ao lado da fala e da dança (p. 233)."},
  {ref:F.valle+" Citado por Pereira (2026).",tema:"Diagramas com muitas funções",t:"Define os pontos riscados como diagramas mágicos com diversas funções, sobretudo invocar ou identificar entidades espirituais (p. 68, na citação de Pereira, 2026)."},
  {ref:F.pereira,tema:"Riscar é abrir caminho",t:"Ensaio que trata o ponto riscado como grafia sagrada e pensamento geométrico, a partir de Valle (2020) e de Thompson (1983)."},
  {ref:F.steel,tema:"O ponto como cosmograma",t:"Etnografia de um terreiro: o caboclo incorporado risca o ponto na sessão, e cada caboclo tem a sua assinatura. Lê o ponto como cosmograma: a cruz divide o espaço em quatro partes; com Thompson (1983), aproxima-o da cruz kongo que liga o mundo dos vivos ao dos mortos (Kalunga); registra a estrela de seis pontas como equilíbrio entre terra e céu e, na fala do pai de santo, as setas como direção das forças."},
  {ref:F.trad,tema:"A pemba",t:"Giz ritual em bastão, de calcário, em várias cores. A branca é a mais usada. Fica no congá e se usa com prece e permissão da casa.",i:"A cor ligada a cada linha muda de casa para casa."},
  {ref:F.trad,tema:"Sinais das linhas",t:"Flechas, folhas e arco nos pontos de caboclo e de Oxóssi; ondas e lua nos das águas; machado de duas lâminas nos de Xangô; espada nos de Ogum; cruz, cachimbo e coração nos de preto-velho; tridente nos de exu."}
 ]});
 ESTUDO.baseTutor=(ESTUDO.baseTutor||"")+`
Curso de pemba do app: a pemba é o giz ritual (tradição). O ponto riscado identifica a entidade e firma a sua presença (Serra, Afro-Ásia 25-26, 2001, p. 233); diagramas com várias funções, sobretudo invocar ou identificar (Valle, 2020, p. 68, citado por Pereira, 2026); cosmograma em que a cruz divide o espaço em quatro (Steel, GIS v. 6 n. 1, 2021, com Thompson, 1983). Na Umbanda esotérica de Matta e Silva, flecha (banda), chave (linha) e raiz (a entidade, seu plano e grau), segundo Solera (PUC-SP, 2018). Sinais por linha são tradição e mudam de casa para casa. O app ensina a desenhar os sinais como estudo; riscar ponto de trabalho cabe à entidade ou a quem a casa autoriza. Nunca ensine ponto para prejudicar alguém.`;
}

// ---------- os sinais ----------
function arco(cx,cy,r,a0,a1,n){n=n||40;var p=[];for(var k=0;k<=n;k++){var a=(a0+(a1-a0)*k/n)*Math.PI/180;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}return p;}
function estrela5(){var p=[];for(var k=0;k<=5;k++){var a=(-90+k*144)*Math.PI/180;p.push([50+40*Math.cos(a),54+40*Math.sin(a)]);}return [p];}
function coracao(){var p=[];for(var k=0;k<=60;k++){var t=Math.PI*2*k/60,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);p.push([50+x*2.3,46-y*2.3]);}return [p];}
function ondas(){var r=[];[32,50,68].forEach(function(y){var p=[];for(var x=10;x<=90;x+=2)p.push([x,y+6*Math.sin((x-10)/80*Math.PI*4)]);r.push(p);});return r;}
var SIMB=[
 {id:"circulo",n:"Círculo",onde:"Muitos pontos, de várias linhas",s:"Fecha o espaço do ponto, o campo firmado.",b:F.trad,tr:[arco(50,50,38,-90,270,60)]},
 {id:"cruz",n:"Cruz de braços iguais",onde:"Base de muitos pontos",s:"Divide o espaço em quatro partes, os caminhos que se cruzam. Steel (2021), com Thompson (1983), a aproxima da cruz kongo que liga o mundo dos vivos ao dos mortos.",b:F.steel,tr:[[[50,12],[50,88]],[[12,50],[88,50]]]},
 {id:"estrela6",n:"Estrela de seis pontas",onde:"Pontos de várias linhas",s:"Dois triângulos que se cruzam; no terreiro estudado por Steel (2021), o equilíbrio entre a terra e o céu.",b:F.steel,tr:[[[50,12],[83,69],[17,69],[50,12]],[[50,88],[17,31],[83,31],[50,88]]]},
 {id:"estrela5",n:"Estrela de cinco pontas",onde:"Pontos de caboclo e de várias linhas",s:"A estrela como luz e guia. Desenhe sem tirar a pemba do chão.",b:F.trad,tr:estrela5()},
 {id:"flecha",n:"Flecha",onde:"Caboclos e Oxóssi",s:"Direção e alcance. Na Umbanda esotérica, a flecha é também o primeiro sinal, que indica a banda da entidade (Solera, 2018).",b:F.trad+"; "+F.solera,tr:[[[15,85],[85,15]],[[62,15],[85,15],[85,38]],[[15,85],[15,68]],[[15,85],[32,85]]]},
 {id:"arco",n:"Arco e flecha",onde:"Oxóssi e os caboclos das matas",s:"O caçador que acerta o alvo: foco e provimento.",b:F.trad,tr:[arco(8,50,46,-55,55,30),[[34.4,12.3],[34.4,87.7]],[[18,50],[88,50]],[[78,42],[88,50],[78,58]]]},
 {id:"folha",n:"Folha",onde:"Caboclos, Oxóssi e as matas",s:"A mata e as ervas, a cura que vem das plantas.",b:F.trad,tr:[[[50,90],[40,70],[32,48],[36,28],[50,10]],[[50,10],[64,28],[68,48],[60,70],[50,90]],[[50,90],[50,14]],[[50,62],[38,52]],[[50,62],[62,52]],[[50,44],[40,36]],[[50,44],[60,36]]]},
 {id:"ondas",n:"Ondas",onde:"Iemanjá, Oxum e o povo d'água",s:"As águas, o mar e os rios.",b:F.trad,tr:ondas()},
 {id:"lua",n:"Lua crescente",onde:"Iemanjá e as águas, em muitas casas",s:"O ciclo, a noite e as marés.",b:F.trad,tr:[arco(50,50,36,50,310,50).concat(arco(80,50,28.45,256,104,40))]},
 {id:"machado",n:"Machado de duas lâminas",onde:"Xangô",s:"O oxé, a justiça que corta para os dois lados.",b:F.trad,tr:[[[50,14],[50,90]],[[50,22],[26,10],[26,44],[50,32]],[[50,22],[74,10],[74,44],[50,32]]]},
 {id:"espada",n:"Espada",onde:"Ogum",s:"A demanda vencida, a abertura de caminhos.",b:F.trad,tr:[[[50,8],[44,20],[44,68],[56,68],[56,20],[50,8]],[[32,68],[68,68]],[[50,68],[50,90]]]},
 {id:"coracao",n:"Coração",onde:"Pretos-velhos e crianças, em muitas casas",s:"O amor e a caridade.",b:F.trad,tr:coracao()},
 {id:"tridente",n:"Tridente",onde:"Exu",s:"O guardião das encruzilhadas e da porteira.",b:F.trad,tr:[[[50,92],[50,10]],[[30,14],[30,40],[70,40],[70,14]],[[25,22],[30,12],[35,22]],[[45,18],[50,8],[55,18]],[[65,22],[70,12],[75,22]]]},
 {id:"chave",n:"Chave",onde:"Umbanda esotérica",s:"Na Lei de Pemba de Matta e Silva, o segundo sinal: indica a linha, a vibração original da entidade (Solera, 2018).",b:F.solera,tr:[arco(50,22,12,90,450,36),[[50,34],[50,88]],[[50,78],[63,78]],[[50,68],[60,68]]]},
 {id:"raiz",n:"Raiz",onde:"Umbanda esotérica",s:"Na Lei de Pemba de Matta e Silva, o terceiro sinal: situa a entidade, seu plano e seu grau (Solera, 2018).",b:F.solera,tr:[[[50,10],[50,50]],[[50,50],[36,70],[26,90]],[[50,50],[50,90]],[[50,50],[64,70],[74,90]],[[36,70],[44,86]],[[64,70],[56,86]]]}
];
function simbIdx(id){for(var k=0;k<SIMB.length;k++)if(SIMB[k].id===id)return k;return 0;}

// ---------- as aulas ----------
var AULAS=[
 {t:"O que é a pemba",obj:"Conhecer o giz ritual e o cuidado com ele.",
  texto:["A pemba é o giz ritual da Umbanda: um bastão de calcário, arredondado, em várias cores. A branca é a mais usada. É com ela que se riscam os pontos no chão, numa tábua ou no congá.","Na tradição dos terreiros, a pemba não é giz comum. Fica guardada no congá e é usada com prece e com a permissão da casa. Solera (2018) a descreve como giz mineral, com o qual se traçam sinais para atrair ou afastar forças e para identificar a entidade.","Cada casa liga as cores às linhas do seu jeito. Por isso o app não traz uma tabela de cores: pergunte no seu terreiro."],
  ler:[F.solera,F.trad],simb:["circulo"],
  ex:[{q:"A pemba é:",ops:["Um atabaque","O giz ritual com que se riscam os pontos","Uma erva de banho"],ok:1,ex:"Giz de calcário, usado com prece e permissão da casa."},
      {q:"A cor da pemba para cada linha:",ops:["É igual em todos os terreiros","Muda de casa para casa"],ok:1,ex:"É tradição de terreiro, e varia."}]},
 {t:"O ponto riscado: assinatura e chamado",obj:"Entender para que serve o ponto.",
  texto:["O ponto riscado é um desenho feito com pemba que identifica a entidade e firma a sua presença no trabalho. Serra (2001, p. 233) o descreve como signo que identifica os espíritos na manifestação, ao lado da fala e da dança.","Valle (2020, p. 68), na citação de Pereira (2026), define os pontos como diagramas mágicos com várias funções, sobretudo invocar ou identificar entidades. Na Umbanda esotérica, segundo Solera (2018), é pelo ponto que a entidade se identifica.","Quem risca? Na etnografia de Steel (2021), é o próprio caboclo incorporado, durante a sessão, e cada caboclo tem a sua assinatura. Na Umbanda esotérica, os pontos são riscados por sacerdotes iniciados (Solera, 2018). Por isso o sentido exato de cada ponto fica com a casa e com o médium."],
  ler:[F.serra,F.valle+" Citado por Pereira (2026).",F.steel],simb:["cruz","circulo"],
  ex:[{q:"Segundo Serra (2001), o ponto riscado:",ops:["Enfeita o terreiro","Identifica o espírito que se manifesta","Substitui o ponto cantado"],ok:1,ex:"Afro-Ásia 25-26, p. 233."},
      {q:"Na etnografia de Steel (2021), quem risca o ponto?",ops:["Qualquer visitante","O caboclo incorporado, na sessão"],ok:1,ex:"Cada caboclo tem a sua assinatura."}]},
 {t:"A geometria do chão",obj:"Ler o círculo, a cruz e as estrelas.",
  texto:["Muitos pontos começam por formas simples. O círculo fecha o espaço. A cruz de braços iguais o divide em quatro caminhos.","Steel (2021) lê o ponto como cosmograma, um mapa do mundo traçado no chão. Com Thompson (1983), aproxima a cruz do sinal kongo que liga o mundo dos vivos ao mundo dos mortos, a Kalunga. A herança banto da Umbanda torna essa aproximação plausível, e ela é uma leitura do autor.","No terreiro estudado por Steel, a estrela de seis pontas, feita de dois triângulos, equilibra terra e céu, e as setas dirigem as forças. Treine estas formas primeiro: são a base da mão firme."],
  ler:[F.steel,F.pereira],simb:["circulo","cruz","estrela6","estrela5"],
  ex:[{q:"Para Steel (2021), o ponto riscado pode ser lido como:",ops:["Cosmograma","Assinatura comercial","Mapa de rua"],ok:0,ex:"Um mapa do mundo traçado no chão."}]},
 {t:"Os sinais das linhas",obj:"Reconhecer os sinais mais comuns de cada linha.",
  texto:["Alguns sinais aparecem com frequência nos pontos de cada linha. É tradição dos terreiros, e muda de casa para casa.","Caboclos e Oxóssi: flecha, arco e folha. Águas, Iemanjá e Oxum: ondas e lua. Xangô: o machado de duas lâminas. Ogum: a espada. Pretos-velhos: cruz, cachimbo e coração. Crianças: coração e flores. Exu: o tridente.","Um ponto completo junta vários sinais num desenho só, e é da entidade. Reconhecer os sinais ajuda a ler, não a inventar ponto de entidade."],
  ler:[F.trad],simb:["flecha","arco","folha","ondas","lua","machado","espada","coracao","tridente"],
  ex:[{q:"O machado de duas lâminas costuma aparecer nos pontos de:",ops:["Iemanjá","Xangô","Exu"],ok:1,ex:"O oxé de Xangô, na tradição dos terreiros."},
      {q:"O tridente costuma aparecer nos pontos de:",ops:["Exu","Oxum","Crianças"],ok:0,ex:"Tradição de terreiro."}]},
 {t:"A Lei de Pemba na Umbanda esotérica",obj:"Conhecer o sistema de flecha, chave e raiz.",
  texto:["W. W. da Matta e Silva, fundador da corrente chamada Umbanda esotérica, deu ao ponto riscado uma gramática própria, a Lei de Pemba. Solera (2018) a estuda na sua dissertação.","Três sinais compõem o ponto. A flecha indica a banda da entidade (criança, caboclo ou preto-velho). A chave indica a linha, a vibração original. A raiz situa a entidade: seu plano, suas ordens e seu grau.","Esse sistema é de uma corrente. Muitas casas não o usam e leem os pontos de outro modo."],
  ler:[F.solera],simb:["flecha","chave","raiz"],
  ex:[{q:"Na Lei de Pemba de Matta e Silva, a chave indica:",ops:["A banda","A linha","O dia da gira"],ok:1,ex:"Solera, 2018."},
      {q:"Esse sistema de flecha, chave e raiz:",ops:["Vale para toda a Umbanda","É de uma corrente, a Umbanda esotérica"],ok:1,ex:"Outras casas leem os pontos de outro modo."}]},
 {t:"Como riscar, com respeito",obj:"Treinar a mão e saber o limite do estudo.",
  texto:["Para treinar: use giz comum numa ardósia, num papel escuro ou nesta mesa de riscar. Segure o giz como um lápis grosso, perto da ponta, e trace devagar, sem levantar a mão no meio da linha.","Comece pelo círculo e pela cruz, depois as estrelas, depois os sinais das linhas. Primeiro olhe como se risca, depois risque por cima do traço guia, depois tente sem ele. Proporção e traço firme valem mais que velocidade.","No terreiro é outra coisa. A pemba é consagrada, o ponto de trabalho é riscado pela entidade ou por quem a casa autoriza, ninguém pisa nele por descuido, e ele é apagado ao fim conforme o costume da casa. O app ensina a ler e a desenhar; firmar ponto se aprende com o dirigente."],
  ler:[F.trad,F.solera],simb:["circulo","cruz","estrela5","estrela6"],
  ex:[{q:"Para treinar o traço, o melhor é:",ops:["Riscar com pemba consagrada em qualquer lugar","Treinar com giz comum, devagar, sem levantar a mão"],ok:1,ex:"A pemba consagrada fica para o terreiro."}]}
];

// ---------- progresso ----------
var CH="giradeluz.pemba.v1";
function P(){try{return JSON.parse(localStorage.getItem(CH))||{lidas:{},quiz:{},simb:{}};}catch(e){return {lidas:{},quiz:{},simb:{}};}}
function salva(p){try{localStorage.setItem(CH,JSON.stringify(p));}catch(e){}}
function e(s){return esc(String(s==null?"":s));}
var CSS=`<style>
.pb-lista .mcard{position:relative}.pb-ok{color:#8fcf8f;font-size:.8rem}
.pb-mesa{max-width:560px;margin:10px auto;text-align:center}
.pb-mesa canvas{width:100%;max-width:520px;aspect-ratio:1/1;border-radius:14px;border:1px solid var(--ouro-fosco);background:radial-gradient(circle at 50% 45%,#2c2a30,#121014 75%);touch-action:none;display:block;margin:0 auto}
.pb-bar{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}
.pb-bar button{background:rgba(10,8,14,.55);color:var(--pergaminho);border:1px solid var(--ouro-fosco);border-radius:20px;padding:7px 13px;font-family:inherit;font-size:.9rem;cursor:pointer}
.pb-bar button.on{border-color:var(--ouro);color:var(--ouro)}
.pb-sig{max-width:560px;margin:8px auto;text-align:left}
.pb-sig h3{margin:.2em 0}.pb-base{font-size:.8rem;opacity:.7}
.pb-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:560px;margin:8px auto}
.pb-chips span{border:1px solid var(--ouro-fosco);border-radius:16px;padding:5px 11px;font-size:.85rem;cursor:pointer}
.pb-nota{font-size:.85rem;opacity:.8;text-align:center;max-width:540px;margin:8px auto}
.pb-quiz{max-width:560px;margin:14px auto}.pb-quiz summary{cursor:pointer;text-align:center;font-size:.85rem;opacity:.75;list-style:none}.pb-quiz summary::-webkit-details-marker{display:none}
</style>`;
if(!document.getElementById('pbcss')){var st=document.createElement('div');st.id='pbcss';st.innerHTML=CSS;document.head.appendChild(st.firstChild);st.firstChild;document.head.lastChild.id='pbcss';}
function topo(){return `<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;}

function renderPemba(){
 setBg(ARTE);
 if(S.pMesa!=null)return renderMesa();
 if(S.pAula!=null)return renderAula(S.pAula);
 var p=P(),n=Object.keys(p.lidas).length,ns=Object.keys(p.simb).length;
 app.innerHTML=cab("Curso de pemba")+topo()+
  `<div class="bloco-texto"><p>Como se risca um ponto e o que os sinais querem dizer: seis aulas curtas, uma mesa para treinar o traço com o dedo e as fontes de cada afirmação.</p></div>
  <p class="pb-nota">${n} de ${AULAS.length} aulas lidas · ${ns} de ${SIMB.length} sinais riscados</p>
  <div class="menu pb-lista">${AULAS.map(function(a,k){return `<div class="mcard" data-a="${k}"><div class="mt" data-sig="${k+1}">${e(a.t)}${p.lidas[k]?' <span class="pb-ok">✓</span>':''}</div><div class="md">${e(a.obj)}</div></div>`;}).join("")}
   <div class="mcard" data-m="1"><div class="mt" data-sig="✎">Mesa de riscar</div><div class="md">Veja como se risca cada sinal e trace por cima com o dedo.</div></div>
   <div class="mcard" data-f="1"><div class="mt" data-sig="❦">Fontes da pemba</div><div class="md">Pesquisa acadêmica com obra e página, e a tradição dos terreiros.</div></div>
   <div class="mcard" data-t="1"><div class="mt" data-sig="❂">Pergunte ao tutor</div><div class="md">Tire dúvidas sobre a pemba e os pontos riscados.</div></div></div>
  <p class="nota-rodape">Material de estudo. O ponto de trabalho é da entidade e de quem a casa autoriza; firmar ponto se aprende no terreiro, com o dirigente.</p>
  <div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
 volta();
 document.querySelector(".pb-lista").addEventListener("click",function(ev){var c=ev.target.closest(".mcard");if(!c)return;
  if(c.dataset.a!=null){S.pAula=+c.dataset.a;render();}
  else if(c.dataset.m){S.pMesa=0;render();}
  else if(c.dataset.f){var gi=ESTUDO.fontes.length-1;S.tela="fontes";S.fonteG=gi;S.fonteRef="";render();}
  else if(c.dataset.t){S.tela="tutor";render();}});
}
function renderAula(k){
 var a=AULAS[k],p=P(),R=p.quiz[k]||{};
 app.innerHTML=cab("Curso de pemba · aula "+(k+1)+" de "+AULAS.length)+topo()+
  `<div class="bloco-texto"><h2>${e(a.t)}</h2><p style="font-style:italic;opacity:.85">${e(a.obj)}</p>${a.texto.map(function(t){return `<p>${e(t)}</p>`;}).join("")}</div>
  <div class="es-grupo"><h2>Riscar agora</h2><p>Toque num sinal para treinar na mesa.</p></div>
  <div class="pb-chips" id="pbs">${a.simb.map(function(id){return `<span data-s="${id}">${e(SIMB[simbIdx(id)].n)}</span>`;}).join("")}</div>
  <div class="es-grupo"><h2>Para ler nas fontes</h2></div>
  <div class="pb-chips" id="pbf">${a.ler.map(function(r){return `<span data-r="${e(r)}">${e(r.split(".")[0])}</span>`;}).join("")}</div>
  <details class="pb-quiz"${Object.keys(R).length?" open":""}><summary>fazer o quiz da aula (opcional)</summary><div id="pbq">${a.ex.map(function(q,i){var r=R[i];return `<div class="item"><h3 style="font-size:1rem">${i+1}. ${e(q.q)}</h3>${q.ops.map(function(o,j){var c="";if(r!=null){if(j===q.ok)c=" certo";else if(j===r)c=" errado";}return `<button class="es-op${c}" data-i="${i}" data-j="${j}">${e(o)}</button>`;}).join("")}<div class="es-int" style="display:${r!=null?"block":"none"}">${r!=null?e(q.ex):""}</div></div>`;}).join("")}</div></details>
  <div class="centrado"><button class="btn" id="pbLida">${p.lidas[k]?"AULA LIDA ✓":"MARCAR COMO LIDA"}</button>${k+1<AULAS.length?` <button class="btn" id="pbProx">PRÓXIMA AULA</button>`:""}</div>
  <div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
 volta();
 document.getElementById("pbs").onclick=function(ev){var c=ev.target.closest("span");if(!c)return;S.pMesa=simbIdx(c.dataset.s);S.pLista=a.simb.slice();render();};
 document.getElementById("pbf").onclick=function(ev){var c=ev.target.closest("span");if(!c)return;S.tela="fontes";S.fonteRef=c.dataset.r;S.fonteG=null;render();};
 document.getElementById("pbq").onclick=function(ev){var b=ev.target.closest(".es-op");if(!b)return;var i=+b.dataset.i,j=+b.dataset.j,pp=P();pp.quiz[k]=pp.quiz[k]||{};if(pp.quiz[k][i]!=null)return;pp.quiz[k][i]=j;salva(pp);
  var q=a.ex[i],card=b.closest(".item");card.querySelectorAll(".es-op").forEach(function(op){var oj=+op.dataset.j;if(oj===q.ok)op.classList.add("certo");else if(oj===j)op.classList.add("errado");});
  var x=card.querySelector(".es-int");x.style.display="block";x.innerHTML=(j===q.ok?"<b style='color:#8fcf8f'>Certo</b> ":"<b style='color:#e0a0a0'>Não é essa</b> ")+e(q.ex);};
 document.getElementById("pbLida").onclick=function(){var pp=P();pp.lidas[k]=Date.now();salva(pp);this.textContent="AULA LIDA ✓";};
 var px=document.getElementById("pbProx");if(px)px.onclick=function(){var pp=P();pp.lidas[k]=pp.lidas[k]||Date.now();salva(pp);S.pAula=k+1;render();};
}

// ---------- mesa de riscar ----------
function renderMesa(){
 var lista=S.pLista&&S.pLista.length?S.pLista.map(simbIdx):SIMB.map(function(x,i){return i;});
 var pos=lista.indexOf(S.pMesa);if(pos<0){pos=0;S.pMesa=lista[0];}
 var s=SIMB[S.pMesa],p=P();
 app.innerHTML=cab("Mesa de riscar")+topo()+
  `<div class="pb-mesa"><canvas id="pbc" width="720" height="720" aria-label="Mesa de riscar: ${e(s.n)}"></canvas>
  <div class="pb-bar"><button id="pbVer">ver como se risca</button><button id="pbGuia" class="on">traço guia</button><button id="pbApaga">apagar</button><button id="pbConf">conferir</button></div>
  <p class="pb-nota" id="pbMsg">Trace por cima do guia com o dedo ou o mouse.</p>
  <div class="pb-bar"><button id="pAnt" aria-label="sinal anterior">anterior</button><span style="align-self:center;font-size:.85rem;opacity:.75">${pos+1} de ${lista.length}</span><button id="pbSeg">próximo</button></div></div>
  <div class="pb-sig bloco-texto"><h3>${e(s.n)}${p.simb[s.id]?' <span class="pb-ok">✓</span>':''}</h3><p><b>Onde costuma aparecer:</b> ${e(s.onde)}.</p><p>${e(s.s)}</p><p class="pb-base">Base: ${e(String(s.b).replace(/\.$/,""))}.</p></div>
  ${S.pLista?`<p class="pb-nota"><a href="#" id="pbTodos" style="color:inherit">treinar todos os ${SIMB.length} sinais</a></p>`:""}
  <p class="nota-rodape">Treino de traço para estudo. Na gira, o ponto de trabalho é da entidade e de quem a casa autoriza.</p>
  <div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
 volta();
 var cv=document.getElementById("pbc"),cx=cv.getContext&&cv.getContext("2d");
 var guia=true,meus=[],atual=null,anim=null;
 var W=720,M=60,E=(W-2*M)/100;function T(pt){return [M+pt[0]*E,M+pt[1]*E];}
 function giz(c,pts,cor,lw){if(pts.length<2)return;for(var r=0;r<3;r++){c.beginPath();c.strokeStyle=cor;c.globalAlpha=r?0.35:0.9;c.lineWidth=lw-(r*3);c.lineCap="round";c.lineJoin="round";
   for(var i=0;i<pts.length;i++){var q=pts[i],j=r?((i*7919+r*31)%5-2)*0.8:0;if(i)c.lineTo(q[0]+j,q[1]-j);else c.moveTo(q[0]+j,q[1]+j);}c.stroke();}c.globalAlpha=1;}
 function desenha(parcial){if(!cx)return;cx.clearRect(0,0,W,W);
  if(guia||parcial!=null){var tot=parcial==null?1e9:parcial;s.tr.forEach(function(tr){if(tot<=0)return;var pts=tr.map(T);
    if(parcial!=null){var corta=Math.min(pts.length,Math.max(0,tot));giz(cx,pts.slice(0,corta),"#f4efe2",14);tot-=pts.length;}
    else{cx.setLineDash([10,12]);cx.beginPath();cx.strokeStyle="rgba(217,180,90,.55)";cx.lineWidth=4;pts.forEach(function(q,i){if(i)cx.lineTo(q[0],q[1]);else cx.moveTo(q[0],q[1]);});cx.stroke();cx.setLineDash([]);}});}
  meus.forEach(function(m){giz(cx,m,"#f7f3ea",12);});}
 function pt(ev){var r=cv.getBoundingClientRect();return [(ev.clientX-r.left)*W/r.width,(ev.clientY-r.top)*W/r.height];}
 cv.addEventListener("pointerdown",function(ev){if(anim)return;ev.preventDefault();try{cv.setPointerCapture(ev.pointerId);}catch(_){}atual=[pt(ev)];meus.push(atual);desenha();});
 cv.addEventListener("pointermove",function(ev){if(!atual)return;atual.push(pt(ev));desenha();});
 ["pointerup","pointercancel","pointerleave"].forEach(function(t){cv.addEventListener(t,function(){atual=null;});});
 function amostra(){var a=[];s.tr.forEach(function(tr){var pts=tr.map(T);for(var i=1;i<pts.length;i++){var p0=pts[i-1],p1=pts[i],d=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),n=Math.max(1,Math.round(d/12));for(var k=0;k<n;k++)a.push([p0[0]+(p1[0]-p0[0])*k/n,p0[1]+(p1[1]-p0[1])*k/n]);}a.push(pts[pts.length-1]);});return a;}
 document.getElementById("pbVer").onclick=function(){if(anim)return;meus=[];var total=s.tr.reduce(function(t,tr){return t+tr.length;},0),i=0;
  anim=setInterval(function(){i+=Math.max(1,Math.round(total/90));desenha(i);if(i>=total){clearInterval(anim);anim=null;setTimeout(function(){desenha();},700);}},30);
  document.getElementById("pbMsg").textContent="Observe a ordem dos traços. Depois risque por cima.";};
 document.getElementById("pbGuia").onclick=function(){guia=!guia;this.classList.toggle("on",guia);desenha();};
 document.getElementById("pbApaga").onclick=function(){meus=[];desenha();document.getElementById("pbMsg").textContent="Mesa limpa. Trace de novo.";};
 document.getElementById("pbConf").onclick=function(){var A=amostra(),tod=[];meus.forEach(function(m){tod=tod.concat(m);});
  if(!tod.length){document.getElementById("pbMsg").textContent="Ainda não há traço na mesa.";return;}
  var ok=A.filter(function(a){return tod.some(function(b){return Math.hypot(a[0]-b[0],a[1]-b[1])<26;});}).length,pc=Math.round(100*ok/A.length);
  var fora=tod.filter(function(b){return !A.some(function(a){return Math.hypot(a[0]-b[0],a[1]-b[1])<40;});}).length,pf=Math.round(100*fora/tod.length);
  var msg="Você cobriu "+pc+"% do traço"+(pf>25?", com "+pf+"% fora do desenho":"")+".";
  if(pc>=80&&pf<=25){msg+=" Traço firme.";var pp=P();pp.simb[s.id]=Date.now();salva(pp);if(guia)msg+=" Agora tente sem o guia.";}else msg+=" Vá devagar, sem levantar a mão no meio da linha.";
  document.getElementById("pbMsg").textContent=msg;};
 document.getElementById("pAnt").onclick=function(){S.pMesa=lista[(pos-1+lista.length)%lista.length];render();};
 document.getElementById("pbSeg").onclick=function(){S.pMesa=lista[(pos+1)%lista.length];render();};
 var td=document.getElementById("pbTodos");if(td)td.onclick=function(ev){ev.preventDefault();S.pLista=null;render();};
 desenha();
}
window.ESTUDO_TELAS=window.ESTUDO_TELAS||{};
ESTUDO_TELAS.pemba=renderPemba;
window.PEMBA={SIMB:SIMB,AULAS:AULAS};
})();
