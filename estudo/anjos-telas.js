// Anjos e Arcanjos: telas próprias. Os 72 nomes de Êxodo 14, arcanjos nas tradições (as listas lado a lado) e a história de Lúcifer.
// Tudo roda no aparelho. Nada é enviado nem guardado.
(function(){
const REF=window.ANJOS_REFS||{};
const css=`
.an-intro{max-width:540px;margin:6px auto;text-align:center}
.an-vers{max-width:540px;margin:10px auto;padding:10px 10px 8px;border-radius:12px;background:rgba(8,6,22,.6);border:1px solid rgba(217,180,90,.3);width:100%;box-sizing:border-box}
.an-vers h4{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:13.5px;color:var(--ouro-claro);margin:0 0 6px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.an-vers h4 span{font-family:inherit;font-size:12px;color:var(--pergaminho-fosco)}
.an-linha{display:grid;grid-template-columns:repeat(12,1fr);gap:2px;direction:rtl;width:100%;box-sizing:border-box}
.an-c{font-family:'Times New Roman',serif;font-size:17px;line-height:1.5;text-align:center;color:var(--pergaminho);border-radius:5px;transition:background .25s,color .25s,box-shadow .25s}
.an-c.on{background:linear-gradient(180deg,#fff2c4,var(--ouro));color:#1a1430;box-shadow:0 0 12px rgba(240,213,138,.7)}
.an-coros{max-width:540px;margin:8px auto;width:100%;box-sizing:border-box}
.an-coro{margin:10px 0 4px;font-family:'Cinzel',Georgia,serif;font-size:13px;letter-spacing:.06em;color:var(--ouro);text-align:center}
.an-nomes{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;width:100%;box-sizing:border-box}
.an-n{cursor:pointer;border:1px solid rgba(217,180,90,.3);border-radius:10px;padding:5px 3px;background:rgba(8,6,22,.55);text-align:center;transition:transform .15s,border-color .15s}
.an-n:hover{border-color:var(--ouro);transform:translateY(-2px)}
.an-n .h{font-family:'Times New Roman',serif;font-size:20px;color:var(--ouro-claro);direction:rtl}
.an-n .t{font-size:11.5px;color:var(--pergaminho)}
.an-n .k{font-size:10px;color:var(--ouro);opacity:.8}
.an-n.on{box-shadow:0 0 0 2px var(--ouro),0 0 16px rgba(240,213,138,.45)}
.an-det{max-width:540px;margin:12px auto;padding:14px 16px;border-radius:14px;background:rgba(8,6,22,.7);border:1px solid rgba(217,180,90,.45);text-align:center;animation:anSurge .35s ease;width:100%;box-sizing:border-box}
@keyframes anSurge{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.an-det .tri{font-family:'Times New Roman',serif;font-size:44px;line-height:1.1;color:var(--ouro-claro);text-shadow:0 0 16px rgba(240,213,138,.5);direction:rtl}
.an-det .nome{font-family:'Times New Roman',serif;font-size:24px;color:var(--pergaminho);direction:rtl}
.an-det h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:18px;color:var(--ouro-claro);margin:4px 0}
.an-det p{font-size:14.5px;line-height:1.5;margin:4px 0;text-align:left}
.an-det b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.an-acoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px auto}
.an-bt{font-family:inherit;font-size:14px;padding:9px 15px;border-radius:999px;border:1px solid rgba(217,180,90,.5);background:rgba(10,8,14,.5);color:var(--pergaminho);cursor:pointer}
.an-bt.pri{background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));color:#1a1430;border-color:var(--ouro)}
.an-bt:disabled{opacity:.4;cursor:default}
.an-ler{max-width:540px;margin:12px auto;padding:14px 16px;border-radius:12px;background:rgba(8,6,22,.6);border:1px solid rgba(217,180,90,.35);width:100%;box-sizing:border-box}
.an-ler h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:16px;color:var(--ouro-claro);margin-bottom:6px}
.an-ler p{font-size:15px;line-height:1.55;margin-bottom:6px}
.an-ler .le{font-size:14px;color:var(--pergaminho-fosco)}
.an-ler .le b,.an-trad .le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.an-ref{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic;max-width:540px;margin:6px auto;text-align:center}
.an-filtro{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:540px;margin:8px auto}
.an-trad{max-width:540px;margin:10px auto;padding:11px 13px;border-radius:12px;background:rgba(8,6,22,.6);border:1px solid rgba(217,180,90,.3);width:100%;box-sizing:border-box}
.an-trad h4{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:15px;color:var(--ouro-claro);margin:0 0 2px}
.an-trad .src{font-size:12px;color:var(--pergaminho-fosco);margin-bottom:7px}
.an-chips{display:flex;flex-wrap:wrap;gap:6px}
.an-chip{font-size:13px;padding:5px 9px;border-radius:9px;border:1px solid rgba(217,180,90,.28);background:rgba(10,8,14,.5);line-height:1.3;transition:all .25s}
.an-chip i{font-style:normal;display:block;font-size:11px;color:var(--pergaminho-fosco)}
.an-chip.on{border-color:var(--ouro);background:rgba(240,213,138,.18);box-shadow:0 0 12px rgba(240,213,138,.35)}
.an-chip.off{opacity:.38}
.an-trad .le{font-size:13.5px;color:var(--pergaminho-fosco);margin-top:7px}
.an-sentidos{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:540px;margin:8px auto}
.an-sent{font-size:11.5px;padding:3px 8px;border-radius:999px;border:1px solid rgba(217,180,90,.25);color:var(--pergaminho-fosco);opacity:.45;transition:all .3s}
.an-sent.vis{opacity:.85}
.an-sent.agora{opacity:1;color:#1a1430;background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));border-color:var(--ouro)}
.an-estrela{display:block;margin:4px auto;width:110px;height:110px}
.an-passo{max-width:540px;margin:8px auto;padding:13px 15px;border-radius:12px;background:rgba(8,6,22,.66);border:1px solid rgba(217,180,90,.38);animation:anSurge .35s ease;width:100%;box-sizing:border-box}
.an-passo .q{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ouro)}
.an-passo h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:18px;color:var(--ouro-claro);margin:3px 0 6px}
.an-passo p{font-size:15px;line-height:1.55;margin-bottom:6px}
.an-passo .cit{font-style:italic;color:var(--pergaminho)}
.an-passo .le{font-size:14px;color:var(--pergaminho-fosco)}
.an-passo .le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.an-passo .rf{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic}
@media (max-width:420px){.an-c{font-size:15px}.an-nomes{grid-template-columns:repeat(auto-fill,minmax(80px,1fr))}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const assina=()=>`<div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
const barra=()=>`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;
function liga(){const v=document.getElementById("volta");if(v)v.onclick=()=>history.back();}

// ---------- Os 72 nomes ----------
const V=[
 "ויסע מלאך האלהים ההלך לפני מחנה ישראל וילך מאחריהם ויסע עמוד הענן מפניהם ויעמד מאחריהם",
 "ויבא בין מחנה מצרים ובין מחנה ישראל ויהי הענן והחשך ויאר את הלילה ולא קרב זה אל זה כל הלילה",
 "ויט משה את ידו על הים ויולך יהוה את הים ברוח קדים עזה כל הלילה וישם את הים לחרבה ויבקעו המים"
].map(s=>Array.from(s.replace(/ /g,"")));
const FIN={"ך":"כ","ם":"מ","ן":"נ","ף":"פ","ץ":"צ"};
const nf=c=>FIN[c]||c;
const NOMES="והויה יליאל סיטאל עלמיה מהשיה ללהאל אכאיה כהתאל הזיאל אלדיה לאויה ההעיה יזלאל מבהאל הריאל הקמיה לאויה כליאל לוויה פהליה נלכאל יייאל מלהאל חהויה נתהיה האאיה ירתאל שאהיה רייאל אומאל לכבאל ושריה יחויה להחיה כוקיה מנדאל אניאל חעמיה רהעאל ייזאל הההאל מיכאל ווליה ילהיה סאליה עריאל עשליה מיהאל והואל דניאל החשיה עממיה ננאאל ניתאל מבהיה פויאל נממיה יילאל הרחאל מצראל ומבאל יההאל ענואל מחיאל דמביה מנקאל איעאל חבויה ראהאל יבמיה הייאל מומיה".split(" ");
const TRANS=("Vehuiah Jelial Sitael Elemiah Mahasiah Lelahel Achaiah Cahethel Haziel Aladiah Laviah Hahaiah Iezalel Mebahel Hariel Hakamiah Loviah Caliel Leuuiah Pahaliah Nelchael Ieiaiel Melahel Haiviah Nithhaiah Haaiah Ierathel Saeehiah Reiaiel Omael Lecabel Vasariah Iehuiah Lehahiah Chavakiah Manadel Aniel Haamiah Rehael Ieiazel Hahahel Mikael Veualiah Ielahiah Sealiah Ariel Asaliah Mihael Vehuel Daniel Hahasiah Imamiah Nanael Nithael Mebahiah Poiel Nemamiah Ieialel Harahel Mizrael Vmabel Iahhael Anavel Mehiel Damabiah Manakel Eiael Habuiah Roehel Yabamiah Haiaiel Mumiah").split(" ");
const COROS=["Serafins","Querubins","Tronos","Dominações","Potestades","Virtudes","Principados","Arcanjos","Anjos"];
const tri=i=>nf(V[0][i])+nf(V[1][71-i])+nf(V[2][i]);
const VNOME=["Êxodo 14:19 · da direita para a esquerda","Êxodo 14:20 · lido de trás para a frente","Êxodo 14:21 · da direita para a esquerda"];
const VTXT=["O anjo de Deus, que ia à frente do acampamento de Israel, passou para trás deles; e a coluna de nuvem saiu da frente deles e se pôs atrás.","E veio entre o acampamento do Egito e o de Israel; havia nuvem e trevas, e ela iluminava a noite; e um não se aproximou do outro a noite toda.","Moisés estendeu a mão sobre o mar, e o Senhor fez o mar recuar com um forte vento oriental a noite toda, e o mar virou terra seca, e as águas se dividiram."];

function detNome(i){
 const t=tri(i);
 return `<div class="an-det" id="andet"><div class="tri">${t}</div><div class="nome">${NOMES[i]}</div>
  <h3>${i+1}. ${esc(TRANS[i])}</h3>
  <p><b>Tríade</b><bdi>${t}</bdi>: a ${i+1}ª letra de Êxodo 14:19 (<bdi>${V[0][i]}</bdi>), a ${72-i}ª de Êxodo 14:20 (<bdi>${V[1][71-i]}</bdi>), contada do fim, e a ${i+1}ª de Êxodo 14:21 (<bdi>${V[2][i]}</bdi>).</p>
  <p><b>Nome angélico</b>a tríade com a terminação ${NOMES[i].endsWith("אל")?"-el (<bdi>אל</bdi>)":"-yah (<bdi>יה</bdi>)"}, como fez Reuchlin em 1517.</p>
  <p><b>Coro</b>${COROS[Math.floor(i/8)]}, nas listas modernas que dão oito anjos a cada um dos nove coros.</p>
  <p class="le" style="color:var(--pergaminho-fosco)"><b>Leitura do app</b>As listas que dão a cada anjo dias do ano e qualidades vêm de Lenain (1823) e de autores posteriores. O app não as apresenta como fato: aqui o nome é um convite a ler devagar três versículos sobre uma travessia.</p></div>`;}

function acende(i){
 document.querySelectorAll(".an-c.on").forEach(c=>c.classList.remove("on"));
 [[0,i],[1,71-i],[2,i]].forEach(([v,k])=>{const c=document.getElementById(`anc${v}_${k}`);if(c)c.classList.add("on");});
 document.querySelectorAll(".an-n").forEach(n=>n.classList.toggle("on",+n.dataset.i===i));
}
function renderNomes(){
 setBg(ARTE);
 const sel=(typeof S.nsel==="number")?S.nsel:null;
 const versos=V.map((ls,v)=>`<div class="an-vers"><h4>${esc(VNOME[v].split(" · ")[0])}<span>${esc(VNOME[v].split(" · ")[1])}</span></h4>
   <div class="an-linha">${ls.map((c,k)=>`<span class="an-c" id="anc${v}_${k}">${c}</span>`).join("")}</div>
   <p class="es-nota" style="margin:6px 2px 0;font-size:12.5px">${esc(VTXT[v])}</p></div>`).join("");
 const lista=COROS.map((c,g)=>`<div class="an-coro">${esc(c)}</div><div class="an-nomes">${NOMES.slice(g*8,g*8+8).map((n,j)=>{const i=g*8+j;return `<div class="an-n${sel===i?" on":""}" data-i="${i}"><div class="h">${tri(i)}</div><div class="t">${esc(TRANS[i])}</div><div class="k">${i+1}</div></div>`;}).join("")}</div>`).join("");
 app.innerHTML=cab("Os 72 nomes")+barra()+
  `<p class="es-nota an-intro">Três versículos do Êxodo, com 72 letras cada um. Toque num nome e veja de onde vêm as suas três letras.</p>`+
  `<div class="an-acoes"><button class="an-bt pri" id="antira">Tirar um nome</button></div>`+
  `<div id="ansel">${sel!==null?detNome(sel):""}</div>`+versos+
  `<div class="an-coros">${lista}</div>`+
  `<div class="an-ler"><h3>Como se lê</h3><p>Escreva o versículo 19 da direita para a esquerda, o 20 de trás para a frente e o 21 de novo da direita. Tome a primeira letra de cada linha, de cima para baixo: sai o primeiro nome, והו. A segunda letra de cada linha dá o segundo, e assim até 72. Rashi explica o método no Talmude, e o Sefer ha-Bahir o desenvolve.</p>
   <p>Os nomes eram nomes divinos, não anjos. Reuchlin, em 1517, acrescentou -el ou -yah a cada um, e Agrippa publicou a tabela em 1533.</p>
   <p class="le"><b>Leitura do app</b>O app conferiu as 72 tríades contra o texto massorético, letra por letra. As letras finais (ך ם ן ף ץ) são lidas como as comuns. Os nomes em letras latinas seguem as listas modernas, acertados às letras hebraicas onde as listas trocam uma letra.</p></div>`+
  `<p class="an-ref">${esc(REF.shem||"")}</p><p class="an-ref">${esc(REF.reuchlin||"")}</p><p class="an-ref">${esc(REF.agrippa||"")}</p><p class="an-ref">${esc(REF.lenain||"")}</p>`+assina();
 liga();
 const mostra=i=>{S.nsel=i;document.getElementById("ansel").innerHTML=detNome(i);acende(i);const d=document.getElementById("andet");if(d&&d.scrollIntoView)d.scrollIntoView({behavior:"smooth",block:"nearest"});};
 app.querySelector(".an-coros").onclick=e=>{const n=e.target.closest(".an-n");if(n)mostra(+n.dataset.i);};
 document.getElementById("antira").onclick=e=>{mostra(Math.floor(Math.random()*72));e.target.textContent="Tirar outro";};
 if(sel!==null)acende(sel);
}

// ---------- Arcanjos nas tradições ----------
const NM={miguel:"Miguel",gabriel:"Gabriel",rafael:"Rafael",uriel:"Uriel",haniel:"Haniel / Anael",metatron:"Metatron",kamael:"Camael / Kamael",tzadkiel:"Tzadkiel / Zadkiel"};
const TRAD=[
 {n:"Daniel e Novo Testamento",s:"Dn 8:16; 9:21; 10:13; 12:1; Lc 1:19; Jd 9",l:[["Gabriel","explica as visões","gabriel"],["Miguel","um dos primeiros príncipes","miguel"]],le:"Os únicos dois nomes da Bíblia hebraica."},
 {n:"Tobias",s:"Tb 12:15",l:[["Rafael","um dos sete; cura e guia","rafael"]],le:"Daqui vem a ideia de sete arcanjos diante de Deus."},
 {n:"1 Enoque 20",s:"trad. R. H. Charles, 1912",l:[["Uriel","o mundo e o Tártaro","uriel"],["Rafael","os espíritos dos homens","rafael"],["Raguel","vinga o mundo dos luzeiros",""],["Miguel","a melhor parte da humanidade","miguel"],["Saraqael","os que pecam no espírito",""],["Gabriel","o Paraíso e os querubins","gabriel"],["Remiel","os que ressuscitam",""]],le:"A lista mais antiga de sete nomes."},
 {n:"3 Enoque",s:"ed. Odeberg, 1928",l:[["Metatron","Enoque transformado, príncipe dos anjos","metatron"]],le:"Um ser humano que se torna o maior dos anjos."},
 {n:"Islã",s:"Alcorão 2:98; 32:11; hadices",l:[["Jibril","traz a revelação","gabriel"],["Mikal","nomeado junto a Jibril","miguel"],["Israfil","tocará a trombeta (hadices)",""],["O anjo da morte","Alcorão 32:11",""]],le:"Crer nos anjos é artigo de fé no Islã."},
 {n:"Igrejas ortodoxas",s:"tradição bizantina",l:[["Miguel","","miguel"],["Gabriel","","gabriel"],["Rafael","","rafael"],["Uriel","","uriel"],["Selafiel","",""],["Jegudiel","",""],["Baraquiel","",""],["Jeremiel","às vezes, o oitavo",""]],le:"Sete, como em Enoque, mas não os mesmos sete."},
 {n:"Planetas: Calendário Mágico",s:"Großschedel, 1617 ou 1618",l:[["Zaphkiel","Saturno",""],["Zadkiel","Júpiter","tzadkiel"],["Camael","Marte","kamael"],["Raphael","Sol","rafael"],["Haniel","Vênus","haniel"],["Michael","Mercúrio","miguel"],["Gabriel","Lua","gabriel"]],le:"Raphael no Sol e Michael em Mercúrio."},
 {n:"Planetas: Agrippa",s:"De occulta philosophia, II, 10",l:[["Oriphiel","Saturno",""],["Zachariel","Júpiter",""],["Zamael","Marte",""],["Michael","Sol","miguel"],["Anael","Vênus","haniel"],["Raphael","Mercúrio","rafael"],["Gabriel","Lua","gabriel"]],le:"O contrário do Calendário: Michael no Sol e Raphael em Mercúrio."},
 {n:"Cabala hermética",s:"Low, 2002",l:[["Metatron","Kether","metatron"],["Ratziel","Chokmah",""],["Cassiel","Binah",""],["Tzadkiel","Chesed","tzadkiel"],["Kamael","Geburah","kamael"],["Michael","Tiphareth","miguel"],["Haniel","Netzach","haniel"],["Raphael","Hod","rafael"],["Gabriel","Yesod","gabriel"],["Sandalphon","Malkuth",""]],le:"Um arcanjo para cada sephira da Árvore da Vida."},
 {n:"Golden Dawn",s:"Regardie, 1937, v. 1",l:[["Rafael","leste","rafael"],["Miguel","sul","miguel"],["Gabriel","oeste","gabriel"],["Uriel","norte","uriel"]],le:"Os quatro quadrantes do Ritual Menor do Pentagrama."},
 {n:"Pérsia: a Heptade",s:"Boyce, Encyclopaedia Iranica",l:[["Vohu Manah","Bom Propósito",""],["Asha Vahishta","Melhor Retidão",""],["Xshathra Vairya","Domínio Desejável",""],["Spenta Armaiti","Santa Devoção",""],["Haurvatat","Integridade",""],["Ameretat","Imortalidade",""]],le:"Não são arcanjos com nome bíblico, mas são sete com Ahura Mazda, e muitos historiadores os veem como um ancestral da ideia."}
];
function renderArcanjos(){
 setBg(ARTE);
 const a=S.asel||"";
 const conta=a?TRAD.filter(t=>t.l.some(x=>x[2]===a)).length:0;
 app.innerHTML=cab("Arcanjos nas tradições")+barra()+
  `<p class="es-nota an-intro">Onze listas, lado a lado. Escolha um nome e veja onde ele aparece e com que função. As listas não concordam, e é isso que se aprende aqui.</p>`+
  `<div class="an-filtro"><span class="tab${a?"":" ativa"}" data-a="">Todos</span>${Object.keys(NM).map(k=>`<span class="tab${k===a?" ativa":""}" data-a="${k}">${esc(NM[k])}</span>`).join("")}</div>`+
  (a?`<p class="es-nota an-intro"><b style="color:var(--ouro)">${esc(NM[a])}</b> aparece em ${conta} das ${TRAD.length} listas.</p>`:"")+
  TRAD.map(t=>{const tem=a&&t.l.some(x=>x[2]===a);return `<div class="an-trad"${a&&!tem?' style="opacity:.55"':""}><h4>${esc(t.n)}</h4><div class="src">${esc(t.s)}</div>
   <div class="an-chips">${t.l.map(x=>`<span class="an-chip${a?(x[2]===a?" on":" off"):""}">${esc(x[0])}${x[1]?`<i>${esc(x[1])}</i>`:""}</span>`).join("")}</div>
   <p class="le"><b>Leitura do app</b>${esc(t.le)}</p></div>`;}).join("")+
  `<div class="an-ler"><h3>Por que discordam</h3><p>Cada lista nasceu de uma necessidade: Daniel fala de um povo em perigo, Enoque organiza o cosmo em sete funções, os magos do Renascimento casam anjos com planetas, a Golden Dawn com os pontos cardeais. Os nomes viajam, e as funções mudam com eles.</p>
   <p class="le"><b>Leitura do app</b>Quando um livro ou um site diz que um arcanjo rege um dia, um planeta ou uma cor, vale perguntar: segundo qual lista?</p></div>`+
  [REF.daniel,REF.tobias,REF.enoque,REF.enoque3,REF.burge,REF.ortodoxos,REF.calendario,REF.agrippa,REF.low,REF.lbrp,REF.boyce].map(r=>`<p class="an-ref">${esc(r||"")}</p>`).join("")+assina();
 liga();
 app.querySelectorAll(".an-filtro .tab").forEach(t=>t.onclick=()=>{S.asel=t.dataset.a;renderArcanjos();});
}

// ---------- Lúcifer ----------
const SENT=["um rei","a estrela da manhã","Cristo","o anjo caído","quem traz o conhecimento","o rebelde trágico","a energia","o portador da luz","uma força a equilibrar","um espírito que pode melhorar","o exilado que recomeça","o orixá demonizado"];
const LUC=[
 {q:"Isaías 14",h:"O brilhante, filho da aurora",cit:"Como caíste do céu, ó estrela da manhã, filho da aurora! (Is 14:12)",p:"O profeta canta um escárnio contra o rei da Babilônia (14:4). Compara o rei a Helel ben Shachar, o brilhante, filho da aurora: o astro que quis subir acima das estrelas de Deus e caiu.",le:"No texto, a estrela que cai é imagem de um rei orgulhoso.",s:[0],r:"isaias"},
 {q:"A Vulgata",h:"Lucifer, o que traz a luz",cit:"quomodo cecidisti de caelo lucifer qui mane oriebaris",p:"A tradução latina põe lucifer no lugar de Helel. Lucifer era o nome latino de Vênus quando aparece antes do sol. A mesma Vulgata usa a palavra para Cristo em 2 Pedro 1:19: até que o dia clareie e a estrela da manhã nasça em vossos corações.",le:"Lucifer ainda não é nome próprio de ninguém: é a estrela da manhã, e pode até designar Cristo.",s:[1,2],r:"isaias"},
 {q:"Os intérpretes cristãos",h:"A queda do anjo",p:"Intérpretes cristãos passaram a ler Isaías 14 junto com outros textos, como Lucas 10:18 (eu via Satanás cair do céu como um relâmpago), e a estrela caída virou o nome do anjo rebelde antes da queda.",le:"É uma leitura, não o sentido original de Isaías. Russell conta essa formação em detalhe.",s:[3],r:"russell"},
 {q:"Nag Hammadi, séculos II a III",h:"A serpente que instrui",p:"Na Hipóstase dos Arcontes, o deus que se julga único é um arconte cego, Yaldabaoth, também chamado Samael e Saklas. O espírito entra na serpente para instruir Adão e Eva, e comer do fruto é um passo para o conhecimento.",le:"O texto não usa o nome Lúcifer, mas inverte o papel de quem oferece o conhecimento. Essa inversão volta séculos depois.",s:[4],r:"hipostase"},
 {q:"Milton, 1667",h:"Melhor reinar no Inferno",cit:"Better to reign in Hell, than serve in Heav'n (I, 263)",p:"No Paraíso Perdido, Satã, que no céu se chamava Lúcifer, é o personagem mais vivo do poema: eloquente, orgulhoso, derrotado.",le:"Milton era puritano e queria justificar os caminhos de Deus. Os leitores românticos viram outra coisa.",s:[5],r:"milton"},
 {q:"Blake, c. 1790",h:"Do partido do Diabo",p:"Blake escreve que Milton era do partido do Diabo sem o saber. Para ele, o Diabo do poema é a energia, e a energia é deleite eterno.",le:"Byron, Shelley e Hazlitt seguiram essa leitura; C. S. Lewis discordou dela.",s:[6],r:"blake"},
 {q:"Blavatsky, Londres, 1887",h:"A revista Lucifer",p:"Blavatsky dá a uma revista teosófica o nome Lucifer e explica no primeiro editorial: é a estrela da manhã, o Eósforo dos gregos, o portador da luz.",le:"Foi uma provocação contra o uso cristão do nome. A revista virou The Theosophical Review em 1897.",s:[7],r:"hpb"},
 {q:"Steiner, 1903 a 1923",h:"Entre Lúcifer e Ahriman",p:"Steiner publica a revista Lucifer-Gnosis e ensina que Lúcifer é a força que eleva e entusiasma até o delírio, e Ahriman a que endurece no intelecto frio. Com Edith Maryon, esculpe O Representante da Humanidade entre os dois.",le:"Para Steiner, Lúcifer não é o mal absoluto, mas um dos dois desvios que o ser humano aprende a equilibrar.",s:[8],r:"steiner"},
 {q:"Kardec, 1857 e 1865",h:"Nenhum mal eterno",p:"Kardec ensina que não há seres votados ao mal para sempre: isso contrariaria a bondade de Deus. Os chamados demônios são Espíritos imperfeitos, que podem melhorar.",le:"Na leitura espírita, a figura do anjo caído para sempre perde o sentido.",s:[9],r:"kardecLE"},
 {q:"Emmanuel e Armond, século XX",h:"Os exilados de Capela",p:"Em A caminho da luz, Emmanuel conta que espíritos orgulhosos de um mundo de Capela foram exilados na Terra. Armond aproxima essa história das tradições sobre anjos caídos.",le:"A queda vira degredo e recomeço. O livro de Emmanuel liga esses espíritos a raças da classificação da época; a ciência de hoje não reconhece raças como hierarquia.",s:[10],r:"emmanuel"},
 {q:"Prandi, 2001",h:"Exu não é o diabo",p:"Prandi mostra como o orixá Exu, o mensageiro iorubá, foi identificado com o diabo cristão pelos missionários e pelo sincretismo católico no Brasil.",le:"A história de Lúcifer ensina a perguntar quem deu a cada figura o sentido que ela tem hoje.",s:[11],r:"prandi"}
];
function estrela(i){
 const f=i/(LUC.length-1),y=26+f*58,op=1-f*.35;
 return `<svg class="an-estrela" viewBox="0 0 110 110" aria-hidden="true"><defs><radialGradient id="anG"><stop offset="0" stop-color="#fff8e0"/><stop offset=".4" stop-color="#f0d58a" stop-opacity=".7"/><stop offset="1" stop-color="#f0d58a" stop-opacity="0"/></radialGradient></defs>
  <line x1="6" y1="96" x2="104" y2="96" stroke="rgba(217,180,90,.35)" stroke-width="1"/>
  <circle cx="55" cy="${y.toFixed(1)}" r="20" fill="url(#anG)" opacity="${op.toFixed(2)}"/><circle cx="55" cy="${y.toFixed(1)}" r="4.5" fill="#fffbe9"/></svg>`;}
function renderLucifer(){
 setBg(ARTE);
 let i=typeof S.lpasso==="number"?S.lpasso:0;
 app.innerHTML=cab("Lúcifer: história de um nome")+barra()+
  `<p class="es-nota an-intro">A mesma palavra serviu a um rei, a Cristo, ao anjo caído e a uma revista. Siga os onze passos.</p>`+
  `<div id="anest"></div><div class="an-sentidos" id="ansent"></div><div id="anpasso"></div>`+
  `<div class="an-acoes"><button class="an-bt" id="anant">‹ Anterior</button><button class="an-bt pri" id="anprox">Próximo ›</button></div>`+
  `<div class="an-ler"><h3>O que se estuda aqui</h3><p>A história de uma palavra e de uma figura, cada passo com o seu texto. Não há aqui culto nem invocação.</p>
   <p class="le"><b>Leitura do app</b>Ver como um sentido nasce e muda ajuda a não confundir camadas: o que Isaías escreveu, o que intérpretes leram depois e o que cada escola fez do nome.</p></div>`+
  `<p class="an-ref">${esc(REF.russell||"")}</p>`+assina();
 liga();
 const mostra=()=>{const c=LUC[i];S.lpasso=i;
  document.getElementById("anest").innerHTML=estrela(i);
  const vis=new Set(LUC.slice(0,i+1).flatMap(x=>x.s));
  document.getElementById("ansent").innerHTML=SENT.map((s,k)=>`<span class="an-sent${c.s.includes(k)?" agora":(vis.has(k)?" vis":"")}">${esc(s)}</span>`).join("");
  document.getElementById("anpasso").innerHTML=`<div class="an-passo"><div class="q">${i+1} de ${LUC.length} · ${esc(c.q)}</div><h3>${esc(c.h)}</h3>${c.cit?`<p class="cit">${esc(c.cit)}</p>`:""}<p>${esc(c.p)}</p><p class="le"><b>Leitura do app</b>${esc(c.le)}</p><p class="rf">${esc(REF[c.r]||"")}</p></div>`;
  document.getElementById("anant").disabled=i===0;
  document.getElementById("anprox").textContent=i>=LUC.length-1?"Recomeçar":"Próximo ›";};
 document.getElementById("anant").onclick=()=>{if(i>0){i--;mostra();}};
 document.getElementById("anprox").onclick=()=>{i=i>=LUC.length-1?0:i+1;mostra();};
 mostra();
}

window.ESTUDO_TELAS=Object.assign(window.ESTUDO_TELAS||{},{nomes:renderNomes,arcanjos:renderArcanjos,lucifer:renderLucifer});
window.ESTUDO_MENU=[
 ["nomes","ש","Os 72 nomes","Três versículos do Êxodo, 72 letras cada: acenda um nome e veja de onde ele vem."],
 ["arcanjos","✥","Arcanjos nas tradições","Onze listas lado a lado, de Enoque à Golden Dawn: onde cada nome aparece."],
 ["lucifer","☆","Lúcifer","A história de um nome em onze passos, de Isaías a Steiner e Capela."]
].concat(window.ESTUDO_MENU||[]);
})();
