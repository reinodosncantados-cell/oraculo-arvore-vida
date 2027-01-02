// Escolas de Mistério: telas próprias. Correspondências (as 22 letras, os arcanos e as atribuições da Golden Dawn) e Cruz Cabalística guiada.
// Tudo roda no aparelho. Nada é enviado nem guardado.
(function(){
const REF=window.OCULTISMO_REFS||{};
const css=`
.oc-tabs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px auto}
.oc-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:8px;width:100%;box-sizing:border-box;max-width:540px;margin:8px auto}
.oc-letra{cursor:pointer;border:1px solid rgba(217,180,90,.35);border-radius:12px;padding:8px 4px 7px;background:rgba(8,6,22,.58);text-align:center;transition:transform .15s,border-color .15s}
.oc-letra:hover{border-color:var(--ouro);transform:translateY(-2px)}
.oc-letra .h{font-family:'Times New Roman',serif;font-size:34px;line-height:1.05;color:var(--ouro-claro);text-shadow:0 0 12px rgba(240,213,138,.35)}
.oc-letra .nm{font-size:12px;color:var(--pergaminho);margin-top:2px}
.oc-letra .at{font-size:11px;color:var(--ouro);opacity:.9}
.oc-letra.m{border-color:rgba(229,143,178,.55)}
.oc-letra.d{border-color:rgba(154,122,217,.6)}
.oc-letra.on{box-shadow:0 0 0 2px var(--ouro),0 0 18px rgba(240,213,138,.4)}
.oc-det{max-width:540px;margin:12px auto;padding:14px 15px;border-radius:14px;background:rgba(8,6,22,.66);border:1px solid rgba(217,180,90,.4);display:flex;gap:14px;align-items:flex-start;animation:ocSurge .35s ease}
@keyframes ocSurge{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.oc-det img{flex:0 0 108px;width:108px;border-radius:9px;border:1px solid rgba(217,180,90,.45);box-shadow:0 6px 18px rgba(0,0,0,.5)}
.oc-det .hh{font-family:'Times New Roman',serif;font-size:46px;line-height:1;color:var(--ouro-claro);float:right;margin-left:8px}
.oc-det h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:17px;color:var(--ouro-claro);margin-bottom:4px}
.oc-det p{font-size:14.5px;line-height:1.5;margin-bottom:6px}
.oc-det b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.oc-det .le{color:var(--pergaminho-fosco)}
.oc-ref{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic;max-width:540px;margin:6px auto;text-align:center}
.oc-leg{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;font-size:12.5px;color:var(--pergaminho-fosco);margin:4px 0}
.oc-leg span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px;border:1px solid}
.oc-leg .lm::before{border-color:rgba(229,143,178,.9)}.oc-leg .ld::before{border-color:rgba(154,122,217,.9)}.oc-leg .ls::before{border-color:rgba(217,180,90,.8)}
.oc-treino{max-width:520px;margin:10px auto;padding:14px;border-radius:14px;background:rgba(8,6,22,.62);border:1px solid rgba(217,180,90,.35);text-align:center}
.oc-treino img{width:120px;border-radius:9px;border:1px solid rgba(217,180,90,.45);margin:4px auto 8px;display:block}
.oc-treino .perg{font-size:16px;margin-bottom:10px}
.oc-ops{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.oc-op{font-family:inherit;font-size:15px;padding:10px 8px;border-radius:10px;border:1px solid rgba(217,180,90,.45);background:rgba(10,8,14,.55);color:var(--pergaminho);cursor:pointer}
.oc-op .h{font-family:'Times New Roman',serif;font-size:24px;color:var(--ouro-claro);display:block}
.oc-op.certo{border-color:#7fd1a0;background:rgba(60,140,90,.3)}
.oc-op.errado{border-color:#e58f8f;background:rgba(150,50,50,.3)}
.oc-placar{font-size:13px;color:var(--ouro);margin-top:8px}
.oc-palco{max-width:min(300px,26vh);margin:4px auto;position:relative}
.oc-palco svg{width:100%;height:auto;display:block}
.oc-ponto{fill:rgba(240,213,138,.12);stroke:rgba(240,213,138,.35);stroke-width:1.2;transition:all .6s}
.oc-ponto.on{fill:#fff6d8;stroke:#f0d58a;filter:url(#ocBrilho)}
.oc-ponto.agora{animation:ocPulsa 1.2s ease-in-out infinite}
@keyframes ocPulsa{0%,100%{r:7}50%{r:11}}
.oc-raio{stroke:#f6e3a8;stroke-width:4;stroke-linecap:round;filter:url(#ocBrilho);transition:stroke-dashoffset 1.4s ease}
.oc-palavra{max-width:520px;margin:6px auto;text-align:center}
.oc-palavra .w{font-family:'Cinzel',Georgia,serif;font-size:30px;color:var(--ouro-claro);letter-spacing:.06em;text-shadow:0 0 16px rgba(240,213,138,.45)}
.oc-palavra .pr{font-size:14px;color:var(--ouro);margin-top:2px}
.oc-palavra .tr{font-size:16px;margin-top:4px}
.oc-passo{max-width:520px;margin:8px auto;padding:12px 14px;border-radius:12px;background:rgba(8,6,22,.58);border:1px solid rgba(217,180,90,.3);font-size:15px;line-height:1.55}
.oc-passo b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.oc-acoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px auto}
.oc-bt{font-family:inherit;font-size:14px;padding:9px 15px;border-radius:999px;border:1px solid rgba(217,180,90,.5);background:rgba(10,8,14,.5);color:var(--pergaminho);cursor:pointer}
.oc-bt.pri{background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));color:#1a1430;border-color:var(--ouro)}
.oc-bt:disabled{opacity:.4;cursor:default}
.oc-ler{max-width:540px;margin:12px auto;padding:14px 16px;border-radius:12px;background:rgba(8,6,22,.6);border:1px solid rgba(217,180,90,.35)}
.oc-ler h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:16px;color:var(--ouro-claro);margin-bottom:6px}
.oc-ler p,.oc-ler li{font-size:15px;line-height:1.55;margin-bottom:6px}
.oc-ler ol{padding-left:20px}
.oc-ler .le{font-size:14px;color:var(--pergaminho-fosco)}
.oc-ler .le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
@media (max-width:420px){.oc-det{flex-direction:column;align-items:center;text-align:left}.oc-det img{width:132px;flex-basis:auto}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const assina=()=>`<div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
const barra=()=>`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;
function liga(){const v=document.getElementById("volta");if(v)v.onclick=()=>history.back();}
const T="︎";
const ARC=["O Louco","O Mago","A Sacerdotisa","A Imperatriz","O Imperador","O Hierofante","Os Enamorados","O Carro","A Força","O Eremita","A Roda da Fortuna","A Justiça","O Enforcado","A Morte","A Temperança","O Diabo","A Torre","A Estrela","A Lua","O Sol","O Julgamento","O Mundo"];
const ROM=["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
const G={m:"Letra mãe",d:"Letra dupla",s:"Letra simples"};
const GT={m:"elemento",d:"astro",s:"signo"};
// [letra, nome, chave, grupo, arcano (numeração Rider), atribuição, símbolo, pergunta]
const L=[
 ["א","Aleph",11,"m",0,"Ar","","Onde a vida está pedindo um passo sem garantia?"],
 ["ב","Beth",12,"d",1,"Mercúrio","☿","Que ferramentas você já tem nas mãos e ainda não usou?"],
 ["ג","Gimel",13,"d",2,"Lua","☽","O que você sabe por dentro e ainda não disse?"],
 ["ד","Daleth",14,"d",3,"Vênus","♀","O que em você está pronto para florescer, se for cuidado?"],
 ["ה","He",15,"s",4,"Áries","♈","Que ordem simples traria paz ao seu dia?"],
 ["ו","Vau",16,"s",5,"Touro","♉","Que ensinamento antigo ainda fala com você?"],
 ["ז","Zain",17,"s",6,"Gêmeos","♊","Que escolha honra o que você mais preza?"],
 ["ח","Cheth",18,"s",7,"Câncer","♋","Para onde você quer conduzir a sua vontade agora?"],
 ["ט","Teth",19,"s",8,"Leão","♌","Que força em você pede mansidão em vez de luta?"],
 ["י","Yod",20,"s",9,"Virgem","♍","Que luz própria você encontra quando fica em silêncio?"],
 ["כ","Kaph",21,"d",10,"Júpiter","♃","Em que ponto da roda você está neste ciclo?"],
 ["ל","Lamed",22,"s",11,"Libra","♎","Que conta precisa ser acertada, com justiça e sem culpa?"],
 ["מ","Mem",23,"m",12,"Água","","O que muda se você olhar a situação de cabeça para baixo?"],
 ["נ","Nun",24,"s",13,"Escorpião","♏","O que precisa terminar para que outra coisa nasça?"],
 ["ס","Samekh",25,"s",14,"Sagitário","♐","Que dois lados de você pedem para ser misturados na medida?"],
 ["ע","Ayin",26,"s",15,"Capricórnio","♑","A que você está preso por escolha e chama de destino?"],
 ["פ","Pe",27,"d",16,"Marte","♂","Que estrutura velha já caiu e você ainda sustenta?"],
 ["צ","Tzaddi",28,"s",17,"Aquário","♒","Que esperança você pode regar hoje?"],
 ["ק","Qoph",29,"s",18,"Peixes","♓","Que medo some quando você o olha com calma?"],
 ["ר","Resh",30,"d",19,"Sol","☉","O que em você merece ser visto em plena luz?"],
 ["ש","Shin",31,"m",20,"Fogo","","Que chamado você está ouvindo e ainda não atendeu?"],
 ["ת","Tau",32,"d",21,"Saturno","♄","O que você já completou e ainda não celebrou?"]
];
const img=a=>"taro-art-leve/"+String(a).padStart(2,"0")+".webp";
const atr=x=>x[5]+(x[6]?" "+x[6]+T:"");

function detHTML(x){
 return `<div class="oc-det" id="ocdet"><img src="${img(x[4])}" alt="${esc(ARC[x[4]])}" loading="lazy"><div><span class="hh">${x[0]}</span>
  <h3>${esc(x[1])} · ${esc(ARC[x[4]])}</h3>
  <p><b>Arcano</b>${ROM[x[4]]}, ${esc(ARC[x[4]])}</p>
  <p><b>Atribuição</b>${esc(atr(x))} (${GT[x[3]]})</p>
  <p><b>Grupo</b>${G[x[3]]} no Sefer Yetzirah</p>
  <p><b>Caminho</b>chave ${x[2]} da Árvore da Vida, no sistema da Golden Dawn</p>
  <p class="le"><b>Leitura do app</b>${esc(x[7])}</p></div></div>`;}

function renderLetras(){
 setBg(ARTE);
 const modo=S.lmodo||"explorar",gr=S.lgr||"todas";
 const tabsModo=`<div class="tabs">${[["explorar","Explorar"],["treinar","Treinar"],["tirar","Tirar uma letra"]].map(([k,n])=>`<span class="tab${k===modo?" ativa":""}" data-m="${k}">${n}</span>`).join("")}</div>`;
 let corpo="";
 if(modo==="explorar"){
  const lista=L.filter(x=>gr==="todas"||x[3]===gr);
  corpo=`<div class="oc-tabs">${[["todas","Todas (22)"],["m","Mães (3)"],["d","Duplas (7)"],["s","Simples (12)"]].map(([k,n])=>`<span class="tab${k===gr?" ativa":""}" data-g="${k}">${n}</span>`).join("")}</div>
   <div class="oc-leg"><span class="lm">mãe: elemento</span><span class="ld">dupla: astro</span><span class="ls">simples: signo</span></div>
   <div class="oc-grade">${lista.map(x=>`<div class="oc-letra ${x[3]}${S.lsel===x[1]?" on":""}" data-l="${x[1]}"><div class="h">${x[0]}</div><div class="nm">${esc(x[1])}</div><div class="at">${esc(atr(x))}</div></div>`).join("")}</div>
   <div id="ocsel">${S.lsel?detHTML(L.find(x=>x[1]===S.lsel)):`<p class="es-nota" style="text-align:center">Toque numa letra para ver o arcano, a atribuição e o caminho.</p>`}</div>`;
 }else if(modo==="treinar"){
  corpo=`<div id="octreino"></div>`;
 }else{
  corpo=`<div class="oc-acoes"><button class="oc-bt pri" id="octira">Tirar uma letra</button></div><div id="octirada"></div><p class="es-nota" style="text-align:center">O sorteio é feito no aparelho e nada é guardado. Use a letra como tema de meditação do dia.</p>`;
 }
 app.innerHTML=cab("Correspondências")+barra()+`<p class="es-nota" style="text-align:center">As 22 letras hebraicas, os 22 arcanos maiores e o elemento, astro ou signo de cada um, no sistema da Golden Dawn.</p>`+tabsModo+corpo+
  `<div class="oc-ler"><h3>De onde vem esta tabela</h3><p>O Sefer Yetzirah divide as letras em 3 mães, 7 duplas e 12 simples. A Golden Dawn casou cada letra com um arcano e um caminho da Árvore da Vida. A tabela foi publicada por Crowley e segue no baralho Rider, em que a Força é 8 e a Justiça é 11.</p>
   <p class="le"><b>Leitura do app</b>As versões antigas do Sefer Yetzirah não concordam sobre qual astro vai com cada letra dupla; aqui está a escolha da Golden Dawn. A pergunta de cada letra é um convite à reflexão, não uma previsão.</p></div>
   <p class="oc-ref">${esc(REF.sepher||"")}</p><p class="oc-ref">${esc(REF.magickV||"")}</p><p class="oc-ref">${esc(REF.waite||"")}</p>`+assina();
 liga();
 app.querySelectorAll(".tab[data-m]").forEach(t=>t.onclick=()=>{S.lmodo=t.dataset.m;renderLetras();});
 app.querySelectorAll(".tab[data-g]").forEach(t=>t.onclick=()=>{S.lgr=t.dataset.g;S.lsel=null;renderLetras();});
 const gd=app.querySelector(".oc-grade");
 if(gd)gd.onclick=e=>{const c=e.target.closest(".oc-letra");if(!c)return;S.lsel=c.dataset.l;gd.querySelectorAll(".oc-letra").forEach(n=>n.classList.toggle("on",n===c));
  const x=L.find(y=>y[1]===S.lsel);const box=document.getElementById("ocsel");box.innerHTML=detHTML(x);const d=document.getElementById("ocdet");if(d&&d.scrollIntoView)d.scrollIntoView({behavior:"smooth",block:"nearest"});};
 if(modo==="treinar")treino();
 if(modo==="tirar"){const b=document.getElementById("octira");b.onclick=()=>{const x=L[Math.floor(Math.random()*L.length)];document.getElementById("octirada").innerHTML=detHTML(x);b.textContent="Tirar outra";};}
}

let placar={c:0,t:0};
function embaralha(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function treino(){
 const box=document.getElementById("octreino");if(!box)return;
 const x=L[Math.floor(Math.random()*L.length)];const tipo=Math.floor(Math.random()*3);
 const outros=embaralha(L.filter(y=>y!==x)).slice(0,3);const ops=embaralha([x].concat(outros));
 let perg,ver,opH;
 if(tipo===0){perg=`Que letra corresponde a ${esc(ARC[x[4]])}?`;ver=`<img src="${img(x[4])}" alt="${esc(ARC[x[4]])}">`;opH=y=>`<span class="h">${y[0]}</span>${esc(y[1])}`;}
 else if(tipo===1){perg=`Que arcano corresponde à letra ${esc(x[1])}?`;ver=`<div class="oc-letra" style="max-width:90px;margin:0 auto 8px;cursor:default"><div class="h">${x[0]}</div><div class="nm">${esc(x[1])}</div></div>`;opH=y=>`${ROM[y[4]]} · ${esc(ARC[y[4]])}`;}
 else{perg=`Qual é a atribuição de ${esc(ARC[x[4]])} (${esc(x[1])})?`;ver=`<img src="${img(x[4])}" alt="${esc(ARC[x[4]])}">`;opH=y=>esc(atr(y));}
 box.innerHTML=`<div class="oc-treino">${ver}<div class="perg">${perg}</div><div class="oc-ops">${ops.map((y,i)=>`<button class="oc-op" data-i="${i}">${opH(y)}</button>`).join("")}</div><div class="oc-placar" id="ocplac">${placar.t?`Acertos nesta sessão: ${placar.c} de ${placar.t}`:"Nada é guardado: o placar vale só nesta visita."}</div><div class="oc-acoes" id="ocprox" style="display:none"><button class="oc-bt pri">Próxima</button></div></div>`;
 let feito=false;
 box.querySelectorAll(".oc-op").forEach(b=>b.onclick=()=>{if(feito)return;feito=true;const y=ops[+b.dataset.i];placar.t++;
  if(y===x){placar.c++;b.classList.add("certo");}else{b.classList.add("errado");box.querySelectorAll(".oc-op")[ops.indexOf(x)].classList.add("certo");}
  document.getElementById("ocplac").textContent=`${y===x?"Certo.":"Era "+x[1]+", "+ARC[x[4]]+", "+atr(x)+"."} Acertos nesta sessão: ${placar.c} de ${placar.t}`;
  const p=document.getElementById("ocprox");p.style.display="flex";p.querySelector("button").onclick=treino;});
}

// ---------- Cruz Cabalística ----------
const CRUZ=[
 {w:"Prepare-se",pr:"",tr:"",p:null,corpo:"Fique de pé, com os pés juntos e os braços soltos. Na Golden Dawn o ritual começa voltado para o leste; se não souber onde fica, tudo bem. Respire devagar três vezes.",le:"Imagine acima da cabeça uma esfera de luz branca e serena."},
 {w:"Ateh",pr:"a-TÉ",tr:"Teu é",p:"testa",corpo:"Toque a testa com o indicador da mão direita e diga Ateh, com voz firme e prolongada.",le:"Imagine a luz da esfera descendo até a testa."},
 {w:"Malkuth",pr:"mal-KUT",tr:"o Reino",p:"pes",corpo:"Leve a mão para baixo, apontando para os pés, e diga Malkuth. Malkuth é a décima sephira da Árvore, o Reino, a terra.",le:"Imagine um raio de luz descendo da testa até os pés, atravessando o corpo."},
 {w:"ve-Geburah",pr:"ve-gue-bu-RÁ",tr:"e o Poder",p:"od",corpo:"Toque o ombro direito e diga ve-Geburah. Geburah, a quinta sephira, é a força e o rigor.",le:"Imagine um ponto de luz acendendo no ombro direito."},
 {w:"ve-Gedulah",pr:"ve-gue-du-LÁ",tr:"e a Glória",p:"oe",corpo:"Toque o ombro esquerdo e diga ve-Gedulah. Gedulah, a grandeza, é outro nome de Chesed, a quarta sephira, a misericórdia.",le:"Imagine um raio de luz ligando um ombro ao outro, cruzando o primeiro no peito."},
 {w:"le-Olahm",pr:"le-o-LAM",tr:"para sempre",p:"cor",corpo:"Junte as mãos à altura do coração e diga le-Olahm.",le:"Imagine a cruz de luz inteira brilhando no seu corpo, com o centro no coração."},
 {w:"Amen",pr:"a-MÉN",tr:"Amém",p:"fim",corpo:"Com as mãos ainda juntas, diga Amen. A Cruz está feita. Fique alguns instantes em silêncio antes de seguir o dia.",le:"Imagine a luz se assentando, firme e tranquila."}
];
const PTS={testa:[100,36],pes:[100,284],od:[72,98],oe:[128,98],cor:[100,122]};
function figuraSVG(){
 return `<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figura humana com os pontos da Cruz Cabalística">
  <defs><filter id="ocBrilho" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <radialGradient id="ocEsf"><stop offset="0" stop-color="#fffbe9"/><stop offset=".55" stop-color="#f0d58a" stop-opacity=".6"/><stop offset="1" stop-color="#f0d58a" stop-opacity="0"/></radialGradient></defs>
  <circle id="ocesf" cx="100" cy="2" r="16" fill="url(#ocEsf)" opacity="0" style="transition:opacity 1s"/>
  <g fill="rgba(217,200,255,.10)" stroke="rgba(240,213,138,.55)" stroke-width="1.6" stroke-linejoin="round">
   <circle cx="100" cy="40" r="20"/>
   <path d="M86 62 Q100 70 114 62 L132 72 Q140 76 140 86 L144 160 Q145 168 138 168 L133 168 L128 100 L126 170 L124 286 L106 286 L101 186 L99 186 L94 286 L76 286 L74 170 L72 100 L67 168 L62 168 Q55 168 56 160 L60 86 Q60 76 68 72 Z"/>
  </g>
  <line id="ocv" class="oc-raio" x1="100" y1="36" x2="100" y2="284" stroke-dasharray="248" stroke-dashoffset="248"/>
  <line id="och" class="oc-raio" x1="72" y1="98" x2="128" y2="98" stroke-dasharray="56" stroke-dashoffset="56"/>
  <circle id="occ" cx="100" cy="98" r="0" fill="none" stroke="#f6e3a8" stroke-width="2" filter="url(#ocBrilho)" style="transition:r 1.2s ease"/>
  ${Object.entries(PTS).map(([k,p])=>`<circle class="oc-ponto" data-p="${k}" cx="${p[0]}" cy="${p[1]}" r="7"/>`).join("")}
  <text x="100" y="298" text-anchor="middle" font-size="9.5" fill="rgba(240,213,138,.7)" font-family="EB Garamond,Georgia,serif">a figura está de frente para você</text>
 </svg>`;}
let autoT=null;
function pinta(i){
 const svg=app.querySelector(".oc-palco svg");if(!svg)return;
 const ordem=["testa","pes","od","oe","cor"];
 const feitos=CRUZ.slice(1,i+1).map(c=>c.p);
 svg.querySelectorAll(".oc-ponto").forEach(n=>{const k=n.dataset.p;n.classList.toggle("on",feitos.includes(k)||i>=6);n.classList.toggle("agora",CRUZ[i]&&CRUZ[i].p===k);});
 svg.querySelector("#ocesf").setAttribute("opacity",i>=0?"1":"0");
 svg.querySelector("#ocv").style.strokeDashoffset=i>=2?"0":"248";
 svg.querySelector("#och").style.strokeDashoffset=i>=4?"0":"56";
 const c=svg.querySelector("#occ");c.setAttribute("r",i>=5?"24":"0");c.style.r=i>=5?"24px":"0px";
}
function renderCruz(){
 setBg(ARTE);if(autoT){clearInterval(autoT);autoT=null;}
 let i=Math.max(0,Math.min(S.cpasso||0,CRUZ.length-1));
 app.innerHTML=cab("Cruz Cabalística")+barra()+`<p class="es-nota" style="text-align:center">A abertura e o fecho do ritual menor do pentagrama, o primeiro ensinado na Golden Dawn. Aqui, como estudo e meditação, passo a passo.</p>
  <div class="oc-palco">${figuraSVG()}</div>
  <div class="oc-palavra" id="ocpal"></div>
  <div class="oc-passo" id="ocpasso"></div>
  <div class="oc-acoes"><button class="oc-bt" id="ocant">‹ Anterior</button><button class="oc-bt pri" id="ocprox">Próximo ›</button></div>
  <div class="oc-acoes"><button class="oc-bt" id="ocauto">Guiar sozinho</button><button class="oc-bt" id="ocrec">Recomeçar</button></div>
  <div class="oc-ler"><h3>As palavras</h3><p>Juntas, as seis palavras hebraicas dizem: Teu é o Reino, e o Poder, e a Glória, para sempre. Amém. É o fecho do Pai-Nosso em muitas versões, e liga o corpo a quatro pontos da Árvore da Vida: a coroa acima da cabeça, Malkuth nos pés, Geburah e Gedulah nos ombros.</p>
   <h3 style="margin-top:10px">O ritual completo, em quatro partes</h3>
   <ol><li>A Cruz Cabalística.</li><li>Um pentagrama traçado no ar em cada ponto cardeal, começando pelo leste, com um nome divino: leste, YHVH; sul, Adonai; oeste, Eheieh; norte, AGLA. Um círculo traçado no ar liga os quatro.</li><li>De braços abertos, a invocação dos arcanjos: Rafael à frente, no leste; Gabriel atrás, no oeste; Miguel à direita, no sul; Uriel à esquerda, no norte.</li><li>A Cruz Cabalística, de novo.</li></ol>
   <p class="le"><b>Leitura do app</b>As imagens de luz sugeridas em cada passo são um apoio à concentração. Na Golden Dawn, era o único ritual, além das cerimônias de iniciação, ensinado ao membro antes da Segunda Ordem.</p>
   <div class="oc-ref">${esc(REF.lbrp||"")}</div></div>`+assina();
 liga();
 const mostra=()=>{const c=CRUZ[i];S.cpasso=i;
  document.getElementById("ocpal").innerHTML=`<div class="w">${esc(c.w)}</div>${c.pr?`<div class="pr">pronuncia-se ${esc(c.pr)}</div><div class="tr">${esc(c.tr)}</div>`:""}`;
  document.getElementById("ocpasso").innerHTML=`<b>Passo ${i} de ${CRUZ.length-1}</b>${esc(c.corpo)}<div style="margin-top:6px;color:var(--pergaminho-fosco);font-size:14px"><b>Leitura do app</b>${esc(c.le)}</div>`;
  document.getElementById("ocant").disabled=i===0;
  const pb=document.getElementById("ocprox");pb.textContent=i>=CRUZ.length-1?"Fazer de novo":"Próximo ›";
  pinta(i);};
 document.getElementById("ocant").onclick=()=>{if(i>0){i--;mostra();}};
 document.getElementById("ocprox").onclick=()=>{i=i>=CRUZ.length-1?0:i+1;mostra();};
 document.getElementById("ocrec").onclick=()=>{i=0;mostra();};
 const ab=document.getElementById("ocauto");
 ab.onclick=()=>{if(autoT){clearInterval(autoT);autoT=null;ab.textContent="Guiar sozinho";return;}
  ab.textContent="Pausar";if(i>=CRUZ.length-1)i=0;mostra();
  autoT=setInterval(()=>{if(!document.getElementById("ocpal")){clearInterval(autoT);autoT=null;return;}if(i>=CRUZ.length-1){clearInterval(autoT);autoT=null;ab.textContent="Guiar sozinho";return;}i++;mostra();},9000);};
 mostra();
}

window.ESTUDO_TELAS=Object.assign(window.ESTUDO_TELAS||{},{letras:renderLetras,cruz:renderCruz});
window.ESTUDO_MENU=[
 ["letras","א","Correspondências","As 22 letras, os arcanos e os astros: explore, treine ou tire uma letra."],
 ["cruz","✚","Cruz Cabalística","A prática de abertura da Golden Dawn, passo a passo, com as palavras e os pontos do corpo."]
].concat(window.ESTUDO_MENU||[]);
})();
