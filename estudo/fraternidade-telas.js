// Grande Fraternidade Branca: telas próprias. O prisma dos sete raios (dois sistemas lado a lado),
// a linhagem dos Mestres em catorze passos e a contemplação da chama do raio do dia.
// Tudo roda no aparelho. Nada é enviado nem guardado.
(function(){
const REF=window.FRAT_REFS||{};
const css=`
.fr-intro{max-width:540px;margin:6px auto;text-align:center}
.fr-svg{display:block;width:100%;max-width:540px;margin:6px auto;height:auto}
.fr-raio{cursor:pointer;transition:opacity .35s,filter .35s}
.fr-raio.off{opacity:.28}
.fr-raio.on{filter:drop-shadow(0 0 6px rgba(255,255,255,.7))}
@keyframes frFeixe{from{stroke-dashoffset:40}to{stroke-dashoffset:0}}
.fr-feixe{stroke-dasharray:8 6;animation:frFeixe 1.4s linear infinite}
.fr-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:540px;margin:8px auto}
.fr-chip{cursor:pointer;font-size:13px;padding:5px 11px;border-radius:999px;border:1px solid rgba(217,180,90,.35);background:rgba(8,6,22,.55);color:var(--pergaminho);display:inline-flex;align-items:center;gap:6px}
.fr-chip i{width:11px;height:11px;border-radius:50%;display:inline-block;box-shadow:0 0 6px rgba(255,255,255,.35)}
.fr-chip.on{border-color:var(--ouro);box-shadow:0 0 0 1px var(--ouro),0 0 12px rgba(240,213,138,.35)}
.fr-card{max-width:540px;margin:12px auto;padding:14px 16px;border-radius:14px;background:rgba(8,6,22,.72);border:1px solid rgba(217,180,90,.45);width:100%;box-sizing:border-box;animation:frSurge .35s ease}
@keyframes frSurge{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.fr-card h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:19px;color:var(--ouro-claro);margin:0 0 2px;text-align:center}
.fr-card .sub{text-align:center;font-size:13px;color:var(--pergaminho-fosco);margin-bottom:8px}
.fr-dois{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.fr-col{padding:10px;border-radius:10px;background:rgba(255,255,255,.035);border:1px solid rgba(217,180,90,.2)}
.fr-col h4{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:12.5px;color:var(--ouro);margin:0 0 6px;letter-spacing:.04em}
.fr-col p{font-size:14px;line-height:1.45;margin:0 0 5px}
.fr-col b{color:var(--ouro);font-size:11px;letter-spacing:.06em;text-transform:uppercase;display:block}
.fr-le{font-size:14px;color:var(--pergaminho-fosco);margin-top:8px;line-height:1.5}
.fr-le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.fr-ref{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic;max-width:540px;margin:6px auto;text-align:center}
.fr-acoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px auto}
.fr-bt{font-family:inherit;font-size:14px;padding:9px 15px;border-radius:999px;border:1px solid rgba(217,180,90,.5);background:rgba(10,8,14,.5);color:var(--pergaminho);cursor:pointer}
.fr-bt.pri{background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));color:#1a1430;border-color:var(--ouro)}
.fr-bt:disabled{opacity:.4;cursor:default}
.fr-no{transition:opacity .4s}
.fr-no.apaga{opacity:.22}
@keyframes frPulsa{0%,100%{r:9}50%{r:12}}
.fr-no.agora circle{animation:frPulsa 1.6s ease-in-out infinite}
.fr-passo{max-width:540px;margin:10px auto;padding:13px 15px;border-radius:12px;background:rgba(8,6,22,.68);border:1px solid rgba(217,180,90,.4);width:100%;box-sizing:border-box}
.fr-passo .q{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ouro)}
.fr-passo h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:18px;color:var(--ouro-claro);margin:3px 0 6px}
.fr-passo p{font-size:15px;line-height:1.55;margin-bottom:6px}
.fr-passo .le{font-size:14px;color:var(--pergaminho-fosco)}
.fr-passo .le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.fr-passo .rf{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic}
.fr-legenda{display:flex;gap:14px;justify-content:center;font-size:12px;color:var(--pergaminho-fosco);margin:2px auto}
.fr-legenda span{display:inline-flex;align-items:center;gap:5px}
.fr-chama{display:block;margin:4px auto;width:170px;height:230px}
.fr-chama .ch{transform-origin:85px 200px;transition:transform 4s ease-in-out}
@keyframes frTremula{0%,100%{transform:skewX(0) scaleY(1)}30%{transform:skewX(2deg) scaleY(1.02)}70%{transform:skewX(-2deg) scaleY(.99)}}
.fr-chama .tr{transform-origin:85px 200px;animation:frTremula 2.6s ease-in-out infinite}
.fr-resp{text-align:center;font-family:'Cinzel',Georgia,serif;font-size:20px;color:var(--ouro-claro);min-height:28px;margin:4px 0}
.fr-tempo{text-align:center;font-size:13px;color:var(--pergaminho-fosco)}
.fr-afirma{max-width:460px;margin:10px auto;text-align:center;font-style:italic;font-size:17px;color:var(--pergaminho);line-height:1.5}
@media (max-width:420px){.fr-dois{grid-template-columns:1fr}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const assina=()=>`<div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
const barra=()=>`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;
function liga(){const v=document.getElementById("volta");if(v)v.onclick=()=>history.back();}

// ---------- Os sete raios ----------
const RAIOS=[
 {n:"Primeiro raio",cor:"#3b78e7",nc:"Azul",m:"El Morya",q:"A vontade de Deus: força, proteção e fé",ret:"Darjeeling, Índia",dia:"Terça",bn:"Vontade, Propósito ou Poder",bm:"Morya",le:"Pede firmeza: começar e sustentar o que é justo, sem dureza."},
 {n:"Segundo raio",cor:"#f3c63a",nc:"Amarelo dourado",m:"Lanto (Kuthumi na tabela de 1986)",q:"A sabedoria de Deus: iluminação e compreensão",ret:"Royal Teton, Wyoming",dia:"Domingo",bn:"Amor-Sabedoria",bm:"Kuthumi e Djwal Khul",le:"Pede estudo com coração: entender antes de julgar."},
 {n:"Terceiro raio",cor:"#f08db3",nc:"Rosa",m:"Paulo Veneziano",q:"O amor de Deus: beleza, criatividade e compaixão",ret:"Château de Liberté, sul da França",dia:"Segunda",bn:"Inteligência Ativa",bm:"o Mahachohan",le:"Pede cuidado nas relações e beleza no que se faz."},
 {n:"Quarto raio",cor:"#f5f3ff",nc:"Branco cristal",m:"Serapis Bey",q:"A pureza de Deus: disciplina e ascensão",ret:"Templo da Ascensão, Luxor, Egito",dia:"Sexta",bn:"Harmonia através do Conflito",bm:"Serapis",le:"Pede disciplina: limpar o que pesa e manter o rumo."},
 {n:"Quinto raio",cor:"#3cc47a",nc:"Verde",m:"Hilarion",q:"A verdade de Deus: ciência, cura e consagração",ret:"Templo da Verdade, sobre Creta",dia:"Quarta",bn:"Conhecimento Concreto ou Ciência",bm:"Hilarion",le:"Pede honestidade com os fatos e cuidado com o corpo."},
 {n:"Sexto raio",cor:"#9b4cc4",c2:"#e8b94a",nc:"Púrpura e ouro",m:"Mestra Nada",q:"A paz de Deus: ministério e serviço",ret:"Templo da Ressurreição, sobre a Terra Santa",dia:"Quinta",bn:"Devoção ou Idealismo",bm:"o Mestre Jesus",le:"Pede serviço sem alarde e paz no modo de servir."},
 {n:"Sétimo raio",cor:"#8b5cf6",nc:"Violeta",m:"Saint Germain",q:"A liberdade de Deus: perdão, misericórdia e transmutação",ret:"Caverna dos Símbolos, Table Mountain, Wyoming",dia:"Sábado",bn:"Ordem Cerimonial",bm:"Rakoczi",le:"Pede perdão e recomeço: transformar o que aconteceu em aprendizado."}
];
const DIA_RAIO=[1,2,0,4,5,3,6]; // domingo, segunda, ..., sábado
const hoje=()=>DIA_RAIO[new Date().getDay()];

function prisma(sel){
 const x0=170,yc=110;
 let raios="";
 RAIOS.forEach((r,k)=>{
  const a=(-27+k*9)*Math.PI/180,a2=a+8*Math.PI/180;
  const L=200;
  const p1=[x0+18,yc-6+k*2],p2=[x0+18,yc-4+k*2];
  const q1=[p1[0]+L*Math.cos(a),p1[1]+L*Math.sin(a)],q2=[p2[0]+L*Math.cos(a2),p2[1]+L*Math.sin(a2)];
  const fill=r.c2?`url(#frg6)`:r.cor;
  raios+=`<polygon class="fr-raio${sel===null?"":(sel===k?" on":" off")}" data-k="${k}" points="${p1.join(",")} ${q1.map(v=>v.toFixed(1)).join(",")} ${q2.map(v=>v.toFixed(1)).join(",")} ${p2.join(",")}" fill="${fill}" opacity=".9"/>`;
 });
 return `<svg class="fr-svg" viewBox="0 0 360 220" role="img" aria-label="Prisma: a luz branca se abre em sete raios">
 <defs><linearGradient id="frg6" x1="0" x2="1"><stop offset="0" stop-color="#9b4cc4"/><stop offset="1" stop-color="#e8b94a"/></linearGradient>
 <radialGradient id="frgl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <line class="fr-feixe" x1="0" y1="${yc+40}" x2="${x0-8}" y2="${yc}" stroke="#fffbe8" stroke-width="5" stroke-linecap="round"/>
 <circle cx="${x0-8}" cy="${yc}" r="16" fill="url(#frgl)"/>
 ${raios}
 <polygon points="${x0-26},${yc+42} ${x0+30},${yc+42} ${x0+2},${yc-44}" fill="rgba(220,235,255,.13)" stroke="rgba(240,213,138,.85)" stroke-width="1.4"/>
 </svg>`;
}
function cartaRaio(k){
 const r=RAIOS[k];
 const bola=r.c2?`background:linear-gradient(90deg,${r.cor},${r.c2})`:`background:${r.cor}`;
 return `<div class="fr-card" id="frcard" style="border-color:${r.cor}">
 <h3><span style="display:inline-block;width:14px;height:14px;border-radius:50%;${bola};margin-right:8px;box-shadow:0 0 10px ${r.cor}"></span>${r.n}</h3>
 <div class="sub">${r.nc} · ${r.dia}${k===hoje()?" · o raio de hoje":""}</div>
 <div class="fr-dois">
  <div class="fr-col"><h4>Mestres Ascensionados</h4>
   <p><b>Mestre</b>${r.m}</p><p><b>Qualidade</b>${r.q}</p><p><b>Retiro</b>${r.ret}</p><p><b>Dia</b>${r.dia}</p></div>
  <div class="fr-col"><h4>Alice Bailey</h4>
   <p><b>Nome do raio</b>${r.bn}</p><p><b>Mestre na tabela</b>${r.bm}</p>
   <p style="font-size:13px;color:var(--pergaminho-fosco)">Em Bailey, raio é tipo de energia e de caráter; ela não fixa as cores que os Mestres Ascensionados usam.</p></div>
 </div>
 <p class="fr-le"><b>Leitura do app</b>${r.le}</p>
 </div>`;
}
function renderRaios(){
 setBg(ARTE);
 const sel=(typeof S.rsel==="number")?S.rsel:null;
 app.innerHTML=cab("Os sete raios")+barra()+
  `<p class="es-nota fr-intro">A luz branca passa pelo prisma e se abre em sete raios. Toque num raio e veja como dois sistemas o descrevem.</p>`+
  `<div id="frpri">${prisma(sel)}</div>`+
  `<div class="fr-chips" id="frchips">${RAIOS.map((r,k)=>`<span class="fr-chip${sel===k?" on":""}" data-k="${k}"><i style="background:${r.c2?`linear-gradient(90deg,${r.cor},${r.c2})`:r.cor}"></i>${k+1}º</span>`).join("")}</div>`+
  `<div class="fr-acoes"><button class="fr-bt pri" id="frhoje">O raio de hoje</button><button class="fr-bt" id="frtodos">Ver todos</button></div>`+
  `<div id="frsel">${sel!==null?cartaRaio(sel):""}</div>`+
  `<div class="fr-card"><h3>Por que discordam</h3><p class="fr-le" style="margin-top:4px">Bailey fala dos raios como tipos de energia e de pessoa: Vontade, Amor-Sabedoria, Inteligência Ativa e assim por diante. Os Mestres Ascensionados dão a cada raio uma cor, um mestre, um retiro e um dia. As duas tabelas não põem os mesmos mestres nos mesmos raios.</p><p class="fr-le"><b>Leitura do app</b>Quando alguém disser que você é de tal raio, vale perguntar: segundo qual sistema?</p></div>`+
  `<p class="fr-ref">${esc(REF.lords||"")}</p><p class="fr-ref">${esc(REF.summitRaios||"")}</p><p class="fr-ref">${esc(REF.lucis||"")}</p><p class="fr-ref">${esc(REF.seteRaios||"")}</p>`+assina();
 liga();
 const escolhe=k=>{S.rsel=k;document.getElementById("frpri").innerHTML=prisma(k);document.getElementById("frsel").innerHTML=cartaRaio(k);
  app.querySelectorAll("#frchips .fr-chip").forEach(c=>c.classList.toggle("on",+c.dataset.k===k));liga2();
  const c=document.getElementById("frcard");if(c&&c.scrollIntoView)c.scrollIntoView({behavior:"smooth",block:"nearest"});};
 const liga2=()=>app.querySelectorAll(".fr-raio").forEach(p=>p.onclick=()=>escolhe(+p.dataset.k));
 liga2();
 app.querySelectorAll("#frchips .fr-chip").forEach(c=>c.onclick=()=>escolhe(+c.dataset.k));
 document.getElementById("frhoje").onclick=()=>escolhe(hoje());
 document.getElementById("frtodos").onclick=()=>{S.rsel=null;renderRaios();};
}

// ---------- A linhagem ----------
const NOS=[
 {x:180,y:20,t:"Eckartshausen"},{x:180,y:60,t:"Blavatsky"},{x:75,y:98,t:"Cartas M. e K. H."},{x:288,y:98,t:"Hodgson",c:1},
 {x:300,y:142,t:"Guénon",c:1},{x:250,y:184,t:"Bailey"},{x:50,y:184,t:"Spalding"},{x:140,y:142,t:"Leadbeater"},
 {x:130,y:226,t:"Ballard"},{x:300,y:226,t:"Suprema Corte",c:2},{x:85,y:268,t:"Ponte"},{x:225,y:268,t:"Summit"},{x:85,y:308,t:"Brasil"},{x:300,y:308,t:"K. P. Johnson",c:1}
];
const ARESTAS=[[0,1],[1,2],[1,3,1],[1,4,1],[2,7],[1,5],[7,8],[6,8],[5,8],[8,9,1],[8,10],[8,11],[10,11],[10,12],[11,12],[1,13,1]];
const LIN=[
 {a:"c. 1800",h:"O Conselho de Luz",p:"O místico Karl von Eckartshausen descreve uma comunidade interior e invisível de iluminados que guarda a sabedoria.",le:"Ainda não há nomes de Mestres: é uma igreja interior.",r:"eckart"},
 {a:"1875 e 1877",h:"Blavatsky e a Irmandade Oculta",p:"Fundada a Sociedade Teosófica em Nova York. Em Isis sem véu, Blavatsky fala dos Mahatmas, homens vivos no Himalaia.",le:"Os Mestres são homens, não espíritos nem ascensionados.",r:"isis"},
 {a:"1880 a 1884",h:"As cartas a Sinnett",p:"Cartas assinadas por M. e K. H., Morya e Koot Hoomi, ensinam a Sinnett o cosmos teosófico. Barker as publica em 1923.",le:"Morya e Kuthumi nascem aqui como autores de cartas.",r:"mahatma"},
 {a:"1885",h:"O relatório Hodgson",p:"Para a Society for Psychical Research, Hodgson conclui que Blavatsky escreveu as cartas. Em 1997, Harrison contesta a perícia.",le:"A primeira dúvida documentada.",r:"hodgson"},
 {a:"1921",h:"Guénon",p:"René Guénon chama a Teosofia de pseudorreligião.",le:"Uma crítica feita a partir de outra ideia de tradição.",r:"guenon"},
 {a:"1922",h:"Alice Bailey e o Tibetano",p:"Bailey publica Iniciação humana e solar e funda a editora; em 1923, a Escola Arcana. Dirá depois que o Tibetano, Djwal Khul, ditou os seus livros.",le:"Os raios virão como psicologia, de 1936 a 1960.",r:"bailey"},
 {a:"1924",h:"Spalding",p:"Baird Spalding publica relatos de viagem com Mestres no Extremo Oriente, que se tornam um sucesso.",le:"Uma ponte popular para a ideia de mestres que venceram a morte.",r:"spalding"},
 {a:"1925",h:"Leadbeater nomeia a Fraternidade",p:"Em Os Mestres e o Caminho, a Grande Fraternidade Branca ganha nome e chefe: Sanat Kumara, Senhor do Mundo, em Shamballa.",le:"A hierarquia que os movimentos seguintes vão herdar.",r:"leadbeater"},
 {a:"1930 a 1935",h:"Saint Germain no monte Shasta",p:"Guy Ballard diz ter encontrado Saint Germain em 1930 e publica Mistérios desvelados (1934). Os Mestres passam a ser ascensionados.",le:"Nasce a Atividade EU SOU: Presença, decretos e chama violeta.",r:"ballard"},
 {a:"1944",h:"A Suprema Corte",p:"Em United States v. Ballard, a Corte decide que o júri não julga a verdade de uma crença, só a sua sinceridade.",le:"Uma decisão sobre liberdade religiosa que ultrapassou o movimento.",r:"usvBallard"},
 {a:"1951",h:"A Ponte para a Liberdade",p:"Geraldine Innocente funda a Ponte e narra a fundação da Fraternidade por Sanat Kumara e a chama trina de Shamballa.",le:"Os sete raios ganham chohans e ditados regulares.",r:"ponte"},
 {a:"1958",h:"A Summit Lighthouse",p:"Mark L. Prophet funda a Summit em Washington. Com Elizabeth Clare Prophet, fixa as cores, os mestres e os dias dos raios.",le:"A tabela que o app usa no prisma.",r:"lords"},
 {a:"1972",h:"O Brasil",p:"A Ponte para a Liberdade chega ao Rio Grande do Sul com Silvina Rohde Diederichs. Em 1992 nasce o Santuário Mestre Saint Germain, em Porto Alegre.",le:"Aqui os raios convivem com a Umbanda e o Espiritismo.",r:"brasil"},
 {a:"1994",h:"Os Mestres revelados",p:"K. Paul Johnson propõe que os Mestres de Blavatsky eram pessoas reais, cujas identidades ela disfarçou e idealizou.",le:"A leitura histórica mais discutida hoje.",r:"johnson"}
];
function arvore(i){
 const ativo=new Set(LIN.slice(0,i+1).map((_,k)=>k));
 const cor=n=>n.c===1?"#d98a7a":(n.c===2?"#9cc3e8":"#f0d58a");
 const ar=ARESTAS.map(([a,b,d])=>{const A=NOS[a],B=NOS[b],on=ativo.has(a)&&ativo.has(b);
  return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="${on?(d?"#d98a7a":"#f0d58a"):"rgba(240,213,138,.18)"}" stroke-width="${on?1.8:1}" ${d?'stroke-dasharray="4 4"':""}/>`;}).join("");
 const nos=NOS.map((n,k)=>{const on=ativo.has(k);
  return `<g class="fr-no${on?"":" apaga"}${k===i?" agora":""}"><circle cx="${n.x}" cy="${n.y}" r="${k===i?10:7}" fill="${on?cor(n):"rgba(240,213,138,.25)"}" ${on?`style="filter:drop-shadow(0 0 5px ${cor(n)})"`:""}/><text x="${n.x}" y="${n.y+(n.y>300?-14:20)}" text-anchor="middle" font-size="10.5" fill="#efe3c4" font-family="Georgia,serif">${n.t}</text></g>`;}).join("");
 return `<svg class="fr-svg" viewBox="0 0 360 330" role="img" aria-label="A linhagem dos Mestres">${ar}${nos}</svg>`;
}
function renderLinhagem(){
 setBg(ARTE);
 let i=typeof S.lpasso==="number"?S.lpasso:0;
 app.innerHTML=cab("A linhagem dos Mestres")+barra()+
  `<p class="es-nota fr-intro">De um conselho invisível a um santuário em Porto Alegre, em catorze passos. Cada passo acende a árvore.</p>`+
  `<div id="frarv"></div><div class="fr-legenda"><span><i style="width:10px;height:10px;border-radius:50%;background:#f0d58a;display:inline-block"></i>ensinamento</span><span><i style="width:10px;height:10px;border-radius:50%;background:#d98a7a;display:inline-block"></i>crítica</span><span><i style="width:10px;height:10px;border-radius:50%;background:#9cc3e8;display:inline-block"></i>direito</span></div>`+
  `<div id="frpasso"></div>`+
  `<div class="fr-acoes"><button class="fr-bt" id="frant">‹ Anterior</button><button class="fr-bt pri" id="frprox">Próximo ›</button></div>`+
  `<div class="fr-card"><h3>O que se estuda aqui</h3><p class="fr-le" style="margin-top:4px">A história de uma ideia, com as datas dos livros e as críticas no mesmo mapa. Não se trata de provar nem de negar os Mestres.</p><p class="fr-le"><b>Leitura do app</b>Ver a linhagem ajuda a saber de onde vem cada traço: o nome é de Leadbeater, as cores são da Summit, a chama violeta é de Ballard.</p></div>`+assina();
 liga();
 const mostra=()=>{const c=LIN[i];S.lpasso=i;
  document.getElementById("frarv").innerHTML=arvore(i);
  document.getElementById("frpasso").innerHTML=`<div class="fr-passo"><div class="q">${i+1} de ${LIN.length} · ${esc(c.a)}</div><h3>${esc(c.h)}</h3><p>${esc(c.p)}</p><p class="le"><b>Leitura do app</b>${esc(c.le)}</p><p class="rf">${esc(REF[c.r]||"")}</p></div>`;
  document.getElementById("frant").disabled=i===0;
  document.getElementById("frprox").textContent=i>=LIN.length-1?"Recomeçar":"Próximo ›";};
 document.getElementById("frant").onclick=()=>{if(i>0){i--;mostra();}};
 document.getElementById("frprox").onclick=()=>{i=i>=LIN.length-1?0:i+1;mostra();};
 mostra();
}

// ---------- A chama do dia ----------
const AFIRMA=[
 "Eu sou a vontade do bem, firme e serena, agindo em mim agora.",
 "Eu sou a luz da compreensão, que vê antes de julgar.",
 "Eu sou o amor que cuida, e faz do dia algo belo.",
 "Eu sou a pureza que escolhe o essencial e segue o rumo.",
 "Eu sou a verdade que acolhe os fatos e cuida da vida.",
 "Eu sou a paz que serve em silêncio.",
 "Eu sou o perdão que transforma o que passou em liberdade."
];
const FASES=[["Inspire",4],["Segure",4],["Expire",6]];
let _frT=null;
function para(){if(_frT){clearInterval(_frT);_frT=null;}}
function chamaSVG(k){
 const r=RAIOS[k],c2=r.c2||"#fff8e0";
 return `<svg class="fr-chama" viewBox="0 0 170 230" aria-label="Chama ${r.nc}">
 <defs><radialGradient id="frch" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#fffdf2"/><stop offset=".35" stop-color="${c2}"/><stop offset="1" stop-color="${r.cor}" stop-opacity=".9"/></radialGradient>
 <radialGradient id="frha"><stop offset="0" stop-color="${r.cor}" stop-opacity=".55"/><stop offset="1" stop-color="${r.cor}" stop-opacity="0"/></radialGradient></defs>
 <circle cx="85" cy="140" r="82" fill="url(#frha)"/>
 <g class="ch" id="frch"><g class="tr"><path d="M85 22 C 112 70, 138 102, 132 148 C 127 186, 104 204, 85 204 C 66 204, 43 186, 38 148 C 32 102, 58 70, 85 22 Z" fill="url(#frch)"/>
 <path d="M85 92 C 98 118, 108 134, 104 160 C 101 180, 93 190, 85 190 C 77 190, 69 180, 66 160 C 62 134, 72 118, 85 92 Z" fill="#fffdf2" opacity=".75"/></g></g>
 <ellipse cx="85" cy="212" rx="38" ry="6" fill="rgba(240,213,138,.35)"/></svg>`;
}
function renderChama(){
 para();
 setBg(ARTE);
 let k=(typeof S.csel==="number")?S.csel:hoje();
 let min=(typeof S.cmin==="number")?S.cmin:3;
 app.innerHTML=cab("A chama do dia")+barra()+
  `<p class="es-nota fr-intro">Uma contemplação de poucos minutos com a cor do raio. O dia da semana segue a tabela de Lords of the Seven Rays (1986); você pode escolher outro.</p>`+
  `<div class="fr-chips" id="frcch">${RAIOS.map((r,j)=>`<span class="fr-chip${j===k?" on":""}" data-k="${j}"><i style="background:${r.c2?`linear-gradient(90deg,${r.cor},${r.c2})`:r.cor}"></i>${r.dia}</span>`).join("")}</div>`+
  `<div id="frchama"></div><div class="fr-resp" id="frresp">&nbsp;</div><div class="fr-tempo" id="frtempo"></div>`+
  `<div class="fr-afirma" id="frafirma"></div>`+
  `<div class="fr-chips" id="frmin">${[1,3,5].map(m=>`<span class="fr-chip${m===min?" on":""}" data-m="${m}">${m} min</span>`).join("")}</div>`+
  `<div class="fr-acoes"><button class="fr-bt pri" id="frcomeca">Começar</button><button class="fr-bt" id="frpara" disabled>Parar</button></div>`+
  `<div class="fr-card"><h3>Como estudo</h3><p class="fr-le" style="margin-top:4px">A visualização de uma chama colorida e as afirmações começadas por Eu sou vêm do movimento EU SOU de Ballard e dos que o seguiram. A respiração é a de muitas tradições de meditação: inspirar em quatro tempos, segurar em quatro, soltar em seis.</p><p class="fr-le"><b>Leitura do app</b>As frases são escritas pelo app no estilo dos decretos; não são decretos oficiais de nenhum movimento. É um momento de calma, não um tratamento: não substitui cuidado médico ou psicológico.</p></div>`+
  `<p class="fr-ref">${esc(REF.eam||"")}</p><p class="fr-ref">${esc(REF.lords||"")}</p>`+assina();
 liga();
 const pinta=()=>{const r=RAIOS[k];document.getElementById("frchama").innerHTML=chamaSVG(k);
  document.getElementById("frafirma").innerHTML=`<span style="color:${r.cor};font-style:normal;font-size:12px;letter-spacing:.08em;text-transform:uppercase">${esc(r.n)} · ${esc(r.nc)} · ${esc(r.m)}</span><br>${esc(AFIRMA[k])}`;
  app.querySelectorAll("#frcch .fr-chip").forEach(c=>c.classList.toggle("on",+c.dataset.k===k));};
 pinta();
 app.querySelectorAll("#frcch .fr-chip").forEach(c=>c.onclick=()=>{k=+c.dataset.k;S.csel=k;pinta();});
 app.querySelectorAll("#frmin .fr-chip").forEach(c=>c.onclick=()=>{min=+c.dataset.m;S.cmin=min;app.querySelectorAll("#frmin .fr-chip").forEach(x=>x.classList.toggle("on",x===c));});
 const bC=document.getElementById("frcomeca"),bP=document.getElementById("frpara");
 const fim=(txt)=>{para();const ch=document.getElementById("frch");if(ch)ch.style.transform="";const rs=document.getElementById("frresp");if(rs)rs.textContent=txt;const t=document.getElementById("frtempo");if(t)t.textContent="";if(bC)bC.disabled=false;if(bP)bP.disabled=true;};
 bC.onclick=()=>{
  para();bC.disabled=true;bP.disabled=false;
  let resta=min*60,f=0,s=FASES[0][1];
  const passo=()=>{
   const rs=document.getElementById("frresp"),ch=document.getElementById("frch"),t=document.getElementById("frtempo");
   if(!rs||!ch){para();return;}
   const [nome]=FASES[f];
   rs.textContent=`${nome} · ${s}`;
   ch.style.transform=nome==="Inspire"?"scale(1.18)":(nome==="Expire"?"scale(.9)":"scale(1.18)");
   t.textContent=`${Math.floor(resta/60)}:${String(resta%60).padStart(2,"0")}`;
  };
  passo();
  _frT=setInterval(()=>{
   if(!document.getElementById("frresp")){para();return;}
   resta--;s--;
   if(resta<=0){fim("Gratidão. Volte quando quiser.");return;}
   if(s<=0){f=(f+1)%FASES.length;s=FASES[f][1];}
   passo();
  },1000);
 };
 bP.onclick=()=>fim("Parado.");
}

window.ESTUDO_TELAS=Object.assign(window.ESTUDO_TELAS||{},{raios:renderRaios,linhagem:renderLinhagem,chama:renderChama});
window.ESTUDO_MENU=[
 ["raios","◬","Os sete raios","O prisma: a luz branca se abre em sete. Toque num raio e veja dois sistemas lado a lado."],
 ["linhagem","❈","A linhagem dos Mestres","De Eckartshausen ao Brasil em catorze passos, com as críticas no mesmo mapa."],
 ["chama","✸","A chama do dia","A cor do raio de hoje, uma respiração guiada e uma frase no estilo dos decretos."]
].concat(window.ESTUDO_MENU||[]);
})();
