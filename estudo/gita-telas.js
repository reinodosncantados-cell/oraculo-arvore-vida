// Bhagavad Gita e hinduísmo: telas próprias. A carruagem dos 18 capítulos,
// as três gunas com um exercício de observação e o mapa das escolas.
// Tudo roda no aparelho. Nada é enviado nem guardado.
(function(){
const REF=window.GITA_REFS||{};
const css=`
.gt-intro{max-width:540px;margin:6px auto;text-align:center}
.gt-svg{display:block;width:100%;max-width:520px;margin:6px auto;height:auto;touch-action:manipulation}
.gt-raio{cursor:pointer}
.gt-raio line.vis{transition:stroke-width .3s,opacity .3s}
.gt-raio.off line.vis,.gt-raio.off text{opacity:.35}
.gt-raio.on line.vis{stroke-width:4.5}
.gt-raio.on circle{filter:drop-shadow(0 0 6px rgba(255,240,200,.9))}
@keyframes gtGira{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.gt-cubo{transform-origin:180px 180px;animation:gtGira 60s linear infinite}
.gt-card{max-width:540px;margin:12px auto;padding:14px 16px;border-radius:14px;background:rgba(8,6,22,.72);border:1px solid rgba(217,180,90,.45);width:100%;box-sizing:border-box;animation:gtSurge .35s ease}
@keyframes gtSurge{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.gt-card h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:19px;color:var(--ouro-claro);margin:0 0 2px;text-align:center}
.gt-card .sub{text-align:center;font-size:13px;color:var(--pergaminho-fosco);margin-bottom:8px}
.gt-card p{font-size:15px;line-height:1.5;margin:6px 0}
.gt-verso{font-style:italic;font-size:16px;line-height:1.5;color:var(--pergaminho);border-left:2px solid var(--ouro);padding:2px 0 2px 10px;margin:10px 0}
.gt-verso small{display:block;font-style:normal;font-size:12px;color:var(--ouro);margin-top:3px}
.gt-le{font-size:14px;color:var(--pergaminho-fosco);margin-top:8px;line-height:1.5}
.gt-le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.gt-ref{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic;max-width:540px;margin:6px auto;text-align:center}
.gt-acoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px auto}
.gt-bt{font-family:inherit;font-size:14px;padding:9px 15px;border-radius:999px;border:1px solid rgba(217,180,90,.5);background:rgba(10,8,14,.5);color:var(--pergaminho);cursor:pointer}
.gt-bt.pri{background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));color:#1a1430;border-color:var(--ouro)}
.gt-legenda{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;font-size:12.5px;color:var(--pergaminho-fosco);margin:2px auto}
.gt-legenda span{display:inline-flex;align-items:center;gap:5px}
.gt-legenda i{width:11px;height:11px;border-radius:50%;display:inline-block}
.gt-no{cursor:pointer;transition:opacity .35s}
.gt-no.off{opacity:.38}
.gt-no.on rect{stroke-width:2.4;filter:drop-shadow(0 0 6px rgba(240,213,138,.6))}
.gt-guna{cursor:pointer;transition:opacity .35s}
.gt-guna.off{opacity:.4}
.gt-guna.on circle{filter:drop-shadow(0 0 10px rgba(255,255,255,.7))}
.gt-ponto{transition:cx .5s ease,cy .5s ease}
.gt-slider{max-width:460px;margin:10px auto;width:100%;box-sizing:border-box}
.gt-slider label{display:flex;justify-content:space-between;font-size:14px;color:var(--pergaminho);margin-bottom:3px}
.gt-slider label span{color:var(--pergaminho-fosco);font-size:12.5px}
.gt-slider input{width:100%;accent-color:#d9b45a}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const assina=()=>`<div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
const barra=()=>`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;
function liga(){const v=document.getElementById("volta");if(v)v.onclick=()=>history.back();}
const rola=id=>{const c=document.getElementById(id);if(c&&c.scrollIntoView)c.scrollIntoView({behavior:"smooth",block:"nearest"});};

// ---------- A carruagem: os 18 capítulos ----------
const GRUPO=[{n:"Ação",c:"#e8b94a"},{n:"Devoção",c:"#e98aa8"},{n:"Conhecimento",c:"#7fb2ee"}];
const CAP=[
 {s:"Arjuna Vishada Yoga",p:"O desalento de Arjuna",v:47,r:"Os dois exércitos se encaram em Kurukshetra. Arjuna vê do outro lado parentes, amigos e mestres, larga o arco e se recusa a lutar."},
 {s:"Samkhya Yoga",p:"O conhecimento",v:72,r:"Krishna responde ao luto de Arjuna: o si mesmo não morre. Ensina a agir sem apego ao fruto e descreve quem é firme na sabedoria.",k:"Teu direito é à ação, não aos seus frutos. Não faças do fruto o motivo, nem te prendas à inação.",kr:"2.47"},
 {s:"Karma Yoga",p:"A ação",v:43,r:"Ninguém vive sem agir. A ação feita como oferenda, sem apego, não prende. Cada um tem o seu dever.",k:"Melhor o próprio dever, mesmo imperfeito, que o dever alheio bem cumprido.",kr:"3.35"},
 {s:"Jnana Karma Sanyasa Yoga",p:"Conhecimento e renúncia da ação",v:42,r:"Krishna fala das suas vindas ao mundo e do conhecimento que solta o apego às obras.",k:"Sempre que o dharma declina, eu me manifesto.",kr:"4.7"},
 {s:"Karma Sanyasa Yoga",p:"A renúncia à ação",v:29,r:"Renunciar às obras ou agir sem apego: os dois caminhos levam ao mesmo fim, e a Gita prefere a ação desapegada."},
 {s:"Atma Samyama Yoga",p:"A meditação",v:47,r:"O lugar, a postura, a moderação no comer e no dormir. A mente é inquieta como o vento e se aquieta pela prática e pelo desapego.",k:"A mente firme é como uma lâmpada num lugar sem vento: a chama não oscila.",kr:"6.19"},
 {s:"Jnana Vijnana Yoga",p:"Conhecimento e discernimento",v:30,r:"Krishna fala da própria natureza, que sustenta o mundo, e de quem o procura."},
 {s:"Akshara Brahma Yoga",p:"O imperecível",v:28,r:"O Brahman imperecível, e o que a pessoa traz no pensamento na hora da morte."},
 {s:"Raja Vidya Raja Guhya Yoga",p:"O saber régio e o segredo régio",v:34,r:"O segredo maior é a devoção: tudo o que se oferece com amor é aceito.",k:"Uma folha, uma flor, um fruto, um pouco de água, oferecidos com devoção, eu aceito.",kr:"9.26"},
 {s:"Vibhuti Yoga",p:"As manifestações",v:42,r:"Krishna diz onde se mostra com mais brilho em cada classe de coisas."},
 {s:"Vishvarupa Darshana Yoga",p:"A visão da forma universal",v:55,r:"Arjuna pede para ver a forma universal e vê o cosmos inteiro, que cria e devora. Assusta-se e pede de volta a forma humana do amigo.",k:"Sou o Tempo, destruidor dos mundos.",kr:"11.32"},
 {s:"Bhakti Yoga",p:"A devoção",v:20,r:"O capítulo da devoção termina descrevendo um caráter, não um rito.",k:"É querido quem não odeia nenhum ser, é amigo e compassivo, igual na dor e no prazer.",kr:"12.13 e 12.14"},
 {s:"Kshetra Kshetrajna Vibhaga Yoga",p:"O campo e o conhecedor do campo",v:34,r:"O corpo é o campo; quem o conhece é o conhecedor do campo. Distinguir os dois é o saber."},
 {s:"Gunatraya Vibhaga Yoga",p:"As três gunas",v:27,r:"Sattva, rajas e tamas, as três qualidades da natureza, prendem o ser. Quem vai além delas fica como testemunha.",k:"Sattva, rajas e tamas, nascidas da natureza, prendem ao corpo o ser que não perece.",kr:"14.5"},
 {s:"Purushottama Yoga",p:"A pessoa suprema",v:20,r:"A imagem da árvore com as raízes no alto e os galhos embaixo, e a pessoa suprema além do perecível e do imperecível."},
 {s:"Daivasura Sampad Vibhaga Yoga",p:"Qualidades divinas e demoníacas",v:24,r:"Duas naturezas: as qualidades que libertam e as que prendem."},
 {s:"Shraddha Traya Vibhaga Yoga",p:"As três espécies de fé",v:28,r:"A fé, o alimento, o sacrifício e a austeridade, cada um segundo as três gunas."},
 {s:"Moksha Sanyasa Yoga",p:"Libertação e renúncia",v:78,r:"O resumo final: a renúncia verdadeira, o próprio dever e a entrega. Arjuna diz que a dúvida se foi e que fará o que Krishna diz.",k:"Deixa todos os deveres e toma refúgio só em mim; eu te livrarei.",kr:"18.66"}
];
function roda(sel){
 const cx=180,cy=180,R1=34,R2=150;
 let s="";
 CAP.forEach((c,k)=>{
  const a=(-90+k*20)*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
  const g=GRUPO[Math.floor(k/6)].c;
  const x1=cx+R1*co,y1=cy+R1*si,x2=cx+R2*co,y2=cy+R2*si,xt=cx+(R2+18)*co,yt=cy+(R2+18)*si;
  s+=`<g class="gt-raio${sel===null?"":(sel===k?" on":" off")}" data-k="${k}">
  <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="transparent" stroke-width="22"/>
  <line class="vis" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${g}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="${xt.toFixed(1)}" cy="${yt.toFixed(1)}" r="13" fill="rgba(10,8,22,.85)" stroke="${g}" stroke-width="1.4"/>
  <text x="${xt.toFixed(1)}" y="${(yt+4.5).toFixed(1)}" text-anchor="middle" font-size="12.5" fill="#f4ead2" font-family="Georgia,serif">${k+1}</text></g>`;
 });
 return `<svg class="gt-svg" viewBox="0 0 360 360" role="img" aria-label="A roda da carruagem com os 18 capítulos">
 <circle cx="180" cy="180" r="150" fill="none" stroke="rgba(240,213,138,.55)" stroke-width="3"/>
 <circle cx="180" cy="180" r="144" fill="none" stroke="rgba(240,213,138,.18)" stroke-width="1"/>
 ${s}
 <g class="gt-cubo"><circle cx="180" cy="180" r="34" fill="rgba(10,8,22,.9)" stroke="rgba(240,213,138,.8)" stroke-width="1.6"/>
 <circle cx="180" cy="180" r="26" fill="none" stroke="rgba(240,213,138,.3)" stroke-dasharray="3 4"/></g>
 <text x="180" y="190" text-anchor="middle" font-size="26" fill="#f0d58a" font-family="Georgia,serif">ॐ</text>
 </svg>`;
}
function cartaCap(k){
 const c=CAP[k],g=GRUPO[Math.floor(k/6)];
 return `<div class="gt-card" id="gtcard"><h3>Capítulo ${k+1}: ${c.p}</h3>
 <div class="sub">${c.s} · ${c.v} versos · grupo ${g.n.toLowerCase()}</div>
 <p><b style="color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase">Resumo do app</b> ${c.r}</p>
 ${c.k?`<div class="gt-verso">${c.k}<small>Bhagavad Gita ${c.kr}, paráfrase do app</small></div>`:""}
 <div class="gt-acoes"><button class="gt-bt" id="gtant">‹ ${k===0?18:k}</button><button class="gt-bt" id="gtprox">${k===17?1:k+2} ›</button></div>
 </div>`;
}
function renderCarruagem(){
 setBg(ARTE);
 const sel=(typeof S.gcap==="number")?S.gcap:null;
 app.innerHTML=cab("A carruagem")+barra()+
  `<p class="es-nota gt-intro">Krishna conduz a carruagem de Arjuna. A roda tem 18 raios, um por capítulo. Toque num raio.</p>`+
  `<div id="gtroda">${roda(sel)}</div>`+
  `<div class="gt-legenda">${GRUPO.map((g,i)=>`<span><i style="background:${g.c}"></i>${i*6+1} a ${i*6+6}: ${g.n}</span>`).join("")}</div>`+
  `<p class="gt-le" style="text-align:center;max-width:540px;margin:6px auto"><b>Leitura do app</b>Yāmunācārya divide a Gita em três grupos de seis capítulos. Ler os grupos como ação, devoção e conhecimento é um costume; os três temas aparecem em todos.</p>`+
  `<div id="gtsel">${sel!==null?cartaCap(sel):""}</div>`+
  `<p class="gt-ref">${esc(REF.titulos||"")}</p><p class="gt-ref">${esc(REF.yamuna||"")}</p><p class="gt-ref">${esc(REF.falas||"")}</p>`+assina();
 liga();
 const escolhe=k=>{S.gcap=k;document.getElementById("gtroda").innerHTML=roda(k);document.getElementById("gtsel").innerHTML=cartaCap(k);ligaRoda();ligaNav(k);rola("gtcard");};
 const ligaRoda=()=>app.querySelectorAll(".gt-raio").forEach(p=>p.onclick=()=>escolhe(+p.dataset.k));
 const ligaNav=k=>{const a=document.getElementById("gtant"),b=document.getElementById("gtprox");if(a)a.onclick=()=>escolhe((k+17)%18);if(b)b.onclick=()=>escolhe((k+1)%18);};
 ligaRoda();if(sel!==null)ligaNav(sel);
}

// ---------- As três gunas ----------
const GUNAS=[
 {n:"Sattva",c:"#f6edc8",x:180,y:42,q:"luz, clareza, calma",ver:"Sattva é pura e luminosa, sem mal; prende pelo apego à felicidade e ao saber.",vr:"14.6",dela:"Dela nasce o saber.",sl:"clareza, calma, vontade de entender",le:"Até a luz prende quando a pessoa se apega a ela: a Gita não pede só ser bom, pede ir além."},
 {n:"Rajas",c:"#e2643f",x:52,y:262,q:"paixão, desejo, movimento",ver:"Rajas é desejo, nasce da sede e do apego; prende pela ação.",vr:"14.7",dela:"Dela nasce a cobiça.",sl:"pressa, desejo, inquietação",le:"Rajas é a força que move. Ela prende quando cada ação vira busca de mais."},
 {n:"Tamas",c:"#4b5bb0",x:308,y:262,q:"inércia, peso, escuridão",ver:"Tamas nasce da ignorância e confunde todos os seres; prende pela negligência, pela preguiça e pelo sono.",vr:"14.8",dela:"Dela nasce a ilusão.",sl:"peso, sono, confusão",le:"Tamas também é descanso e chão; prende quando vira fuga."}
];
function triangulo(sel,pt){
 const [a,b,c]=GUNAS;
 let g="";
 GUNAS.forEach((u,k)=>{
  const ty=k===0?u.y-30:u.y+38;
  g+=`<g class="gt-guna${sel===null?"":(sel===k?" on":" off")}" data-k="${k}">
  <circle cx="${u.x}" cy="${u.y}" r="22" fill="${u.c}" fill-opacity=".9" stroke="rgba(240,213,138,.9)" stroke-width="1.4"/>
  <text x="${u.x}" y="${ty}" text-anchor="middle" font-size="15" fill="#f4ead2" font-family="Georgia,serif">${u.n}</text></g>`;
 });
 const ponto=pt?`<circle class="gt-ponto" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="9" fill="#fffbe8" stroke="#f0d58a" stroke-width="2"/><circle class="gt-ponto" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="16" fill="none" stroke="rgba(255,251,232,.45)"/>`:"";
 return `<svg class="gt-svg" viewBox="0 -16 360 336" role="img" aria-label="Triângulo das três gunas">
 <defs><linearGradient id="gtgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6edc8" stop-opacity=".22"/><stop offset="1" stop-color="#4b5bb0" stop-opacity=".18"/></linearGradient></defs>
 <polygon points="${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}" fill="url(#gtgr)" stroke="rgba(240,213,138,.6)" stroke-width="1.5"/>
 <circle cx="180" cy="189" r="5" fill="none" stroke="rgba(240,213,138,.7)"/>
 <text x="180" y="210" text-anchor="middle" font-size="11" fill="rgba(244,234,210,.7)" font-family="Georgia,serif">a testemunha</text>
 ${g}${ponto}</svg>`;
}
function cartaGuna(k){
 const u=GUNAS[k];
 return `<div class="gt-card" id="gtgcard"><h3>${u.n}</h3><div class="sub">${u.q}</div>
 <div class="gt-verso">${u.ver}<small>Bhagavad Gita ${u.vr}, paráfrase do app</small></div>
 <p>${u.dela} <span style="color:var(--pergaminho-fosco);font-size:13px">(14.17)</span></p>
 <p class="gt-le"><b>Leitura do app</b>${u.le}</p></div>`;
}
function renderGunas(){
 setBg(ARTE);
 const sel=(typeof S.gsel==="number")?S.gsel:null;
 let v=[5,5,5],mostra=false;
 const ponto=()=>{const t=v[0]+v[1]+v[2];if(!t)return [180,189];return [0,1].map(e=>GUNAS.reduce((s,u,i)=>s+(e?u.y:u.x)*v[i],0)/t);};
 app.innerHTML=cab("As três gunas")+barra()+
  `<p class="es-nota gt-intro">O capítulo 14 descreve três qualidades da natureza que prendem o ser. Toque numa delas.</p>`+
  `<div id="gttri">${triangulo(sel,null)}</div>`+
  `<div id="gtgsel">${sel!==null?cartaGuna(sel):""}</div>`+
  `<div class="gt-card"><h3>Observar sem julgar</h3><div class="sub">um exercício a partir de 14.17 e 14.22 a 14.25</div>
  <p>Neste momento, quanto de cada qualidade você percebe em si? Mova as barras. O ponto se desloca no triângulo. Nada é guardado.</p>
  ${GUNAS.map((u,i)=>`<div class="gt-slider"><label>${u.n} <span>${u.sl}</span></label><input type="range" min="0" max="10" value="5" data-i="${i}" aria-label="${u.n}"></div>`).join("")}
  <div class="gt-acoes"><button class="gt-bt pri" id="gtver">Ver onde estou</button></div>
  <div id="gtleitura"></div></div>`+
  `<div class="gt-card"><h3>Além das gunas</h3><div class="gt-verso">Quem vai além das gunas fica como quem assiste: igual diante do torrão, da pedra e do ouro, do elogio e da censura, do amigo e do inimigo.<small>Bhagavad Gita 14.22 a 14.25, paráfrase do app</small></div>
  <p class="gt-le"><b>Leitura do app</b>O exercício não mede ninguém. A Gita não manda ter só sattva: o centro do triângulo é a testemunha, que vê as três passarem.</p></div>`+
  `<p class="gt-ref">${esc(REF.g14||"")}</p><p class="gt-ref">${esc(REF.iep||"")}</p>`+assina();
 liga();
 const desenha=()=>{document.getElementById("gttri").innerHTML=triangulo(S.gsel??null,mostra?ponto():null);ligaG();};
 const leitura=()=>{
  const m=Math.max(...v),top=v.map((x,i)=>x===m?i:-1).filter(i=>i>=0);
  let txt;
  if(m-Math.min(...v)<=1)txt="As três estão perto do equilíbrio agora. Repare no que muda ao longo do dia.";
  else if(top.length>1)txt=`${top.map(i=>GUNAS[i].n).join(" e ")} aparecem juntas mais fortes. Repare qual delas puxa a outra.`;
  else{const u=GUNAS[top[0]];txt=`${u.n} está mais forte agora: ${u.sl}. ${u.dela} (14.17)`;}
  document.getElementById("gtleitura").innerHTML=`<p class="gt-le"><b>Leitura do app</b>${txt} Volte ao centro: quem percebe as três não é nenhuma delas.</p>`;
 };
 const ligaG=()=>app.querySelectorAll(".gt-guna").forEach(p=>p.onclick=()=>{const k=+p.dataset.k;S.gsel=k;desenha();document.getElementById("gtgsel").innerHTML=cartaGuna(k);rola("gtgcard");});
 ligaG();
 app.querySelectorAll(".gt-slider input").forEach(r=>r.oninput=()=>{v[+r.dataset.i]=+r.value;if(mostra){desenha();leitura();}});
 document.getElementById("gtver").onclick=()=>{mostra=true;desenha();leitura();rola("gttri");};
}

// ---------- O mapa das escolas ----------
const ESC={
 vedas:{n:"Os Vedas",x:190,y:30,w:130,c:"#f0d58a",sub:"śruti, a revelação ouvida",t:"Rigveda, Yajurveda, Samaveda e Atharvaveda, com as Upanixades. As escolas se dividem pela pergunta: aceitam ou não a autoridade dos Vedas?",r:"rig"},
 nyaya:{n:"Nyaya",x:65,y:100,w:104,c:"#9fc6f0",sub:"Akṣapāda Gautama",t:"A lógica: quatro meios de conhecimento válido.",r:"darsana"},
 vaise:{n:"Vaisheshika",x:65,y:146,w:104,c:"#9fc6f0",sub:"Kanada",t:"A natureza feita de átomos.",r:"darsana"},
 samkhya:{n:"Samkhya",x:190,y:100,w:104,c:"#c9a6ee",sub:"Kapila",t:"Dois princípios: Purusha, a consciência, e Prakriti, a natureza, de onde vêm as três gunas.",r:"darsana"},
 yoga:{n:"Yoga",x:190,y:146,w:104,c:"#c9a6ee",sub:"Patañjali",t:"O ioga como aquietar os movimentos da mente (Yoga Sutras 1.2) e os oito membros (2.29). Aceita Ishvara (1.23 e 1.24).",r:"ys"},
 mimamsa:{n:"Mimamsa",x:315,y:100,w:104,c:"#f2b38a",sub:"Jaimini",t:"O rito e o dharma: como entender e cumprir o que os Vedas mandam.",r:"darsana"},
 vedanta:{n:"Vedanta",x:315,y:146,w:104,c:"#f2b38a",sub:"Badarayana, Brahma Sutras",t:"O fim dos Vedas: Brahman e o si mesmo. Apoia-se em três textos, as Upanixades, os Brahma Sutras e a Bhagavad Gita; por isso cada escola de Vedanta comenta a Gita.",r:"prasthana"},
 advaita:{n:"Advaita",x:200,y:222,w:62,c:"#f2b38a",sub:"Shankara, séc. VIII",t:"Não dualismo: o si mesmo é Brahman. Para Shankara, o caminho decisivo é o conhecimento.",r:"shankara"},
 visista:{n:"Vishisht",n2:"advaita",x:265,y:222,w:62,c:"#f2b38a",sub:"Ramanuja",t:"Não dualismo qualificado: um só Brahman, com diferenças reais dentro dele. A devoção a um Deus pessoal.",r:"ramanuja"},
 dvaita:{n:"Dvaita",x:330,y:222,w:62,c:"#f2b38a",sub:"Madhva, 1238 a 1317",t:"Dualismo: Deus e as almas são para sempre distintos.",r:"madhva"},
 charvaka:{n:"Charvaka",x:65,y:316,w:104,c:"#b9b2a2",sub:"atribuída a Brihaspati",t:"O materialismo: só vale o que se percebe.",r:"nastika"},
 budismo:{n:"Budismo",x:190,y:316,w:104,c:"#b9b2a2",sub:"o Buda",t:"Não aceita a autoridade dos Vedas. Terá um app próprio no pomar.",r:"nastika"},
 jainismo:{n:"Jainismo",x:315,y:316,w:104,c:"#b9b2a2",sub:"Mahavira",t:"Não aceita a autoridade dos Vedas.",r:"nastika"}
};
const ARESTAS=[["vedas","nyaya"],["vedas","samkhya"],["vedas","mimamsa"],["nyaya","vaise"],["samkhya","yoga"],["mimamsa","vedanta"],["vedanta","advaita"],["vedanta","visista"],["vedanta","dvaita"]];
function mapa(sel){
 const h=15;
 const lin=ARESTAS.map(([a,b])=>{const p=ESC[a],q=ESC[b];const par=(a==="nyaya"||a==="samkhya"||a==="mimamsa");
  return `<line x1="${p.x}" y1="${p.y+h}" x2="${q.x}" y2="${q.y-h}" stroke="rgba(240,213,138,${par?".75":".45"})" stroke-width="${par?2:1.3}" ${par?'stroke-dasharray="2 3"':""}/>`;}).join("");
 const nos=Object.entries(ESC).map(([id,e])=>{
  const fs=e.w<70?10.5:13;
  const tx=e.n2?`<text x="${e.x}" y="${e.y-2}" text-anchor="middle" font-size="${fs}" fill="#1a1430" font-family="Georgia,serif">${e.n}</text><text x="${e.x}" y="${e.y+10}" text-anchor="middle" font-size="${fs}" fill="#1a1430" font-family="Georgia,serif">${e.n2}</text>`
   :`<text x="${e.x}" y="${e.y+4.5}" text-anchor="middle" font-size="${fs}" fill="#1a1430" font-family="Georgia,serif">${e.n}</text>`;
  return `<g class="gt-no${sel?(sel===id?" on":" off"):""}" data-id="${id}"><rect x="${e.x-e.w/2}" y="${e.y-h}" width="${e.w}" height="${2*h}" rx="10" fill="${e.c}" stroke="rgba(240,213,138,.9)" stroke-width="1"/>${tx}</g>`;
 }).join("");
 return `<svg class="gt-svg" viewBox="0 0 380 345" role="img" aria-label="Mapa das escolas de filosofia da Índia">
 ${lin}
 <line x1="10" y1="270" x2="370" y2="270" stroke="rgba(244,234,210,.4)" stroke-dasharray="5 5"/>
 <text x="190" y="290" text-anchor="middle" font-size="11" fill="rgba(244,234,210,.75)" font-family="Georgia,serif">não aceitam a autoridade dos Vedas (nāstika)</text>
 <text x="190" y="257" text-anchor="middle" font-size="11" fill="rgba(244,234,210,.75)" font-family="Georgia,serif">aceitam a autoridade dos Vedas (āstika)</text>
 ${nos}</svg>`;
}
function cartaEsc(id){
 const e=ESC[id];
 return `<div class="gt-card" id="gtecard"><h3>${e.n}${e.n2||""}</h3><div class="sub">${e.sub}</div><p>${e.t}</p><p class="gt-ref" style="text-align:left;margin:6px 0 0">${esc(REF[e.r]||"")}</p></div>`;
}
function renderEscolas(){
 setBg(ARTE);
 const sel=S.dsel&&ESC[S.dsel]?S.dsel:null;
 app.innerHTML=cab("As escolas")+barra()+
  `<p class="es-nota gt-intro">Seis escolas aceitam a autoridade dos Vedas, três não. O Vedanta se abre em três leituras da Gita. Toque numa escola.</p>`+
  `<div id="gtmapa">${mapa(sel)}</div>`+
  `<p class="gt-le" style="text-align:center;max-width:540px;margin:4px auto"><b>Leitura do app</b>Os manuais costumam agrupar as seis em três pares, ligados aqui por linhas pontilhadas.</p>`+
  `<div id="gtesel">${sel?cartaEsc(sel):""}</div>`+
  `<p class="gt-ref">${esc(REF.darsana||"")}</p><p class="gt-ref">${esc(REF.nastika||"")}</p>`+assina();
 liga();
 const liga2=()=>app.querySelectorAll(".gt-no").forEach(n=>n.onclick=()=>{const id=n.dataset.id;S.dsel=id;document.getElementById("gtmapa").innerHTML=mapa(id);document.getElementById("gtesel").innerHTML=cartaEsc(id);liga2();rola("gtecard");});
 liga2();
}

window.ESTUDO_TELAS=Object.assign(window.ESTUDO_TELAS||{},{carruagem:renderCarruagem,gunas:renderGunas,escolas:renderEscolas});
window.ESTUDO_MENU=[
 ["carruagem","☸","A carruagem","A roda dos 18 capítulos: título, número de versos, resumo e um verso de cada."],
 ["gunas","△","As três gunas","Sattva, rajas e tamas no capítulo 14, com um exercício de observação."],
 ["escolas","◇","As escolas","O mapa das seis escolas, das três que dizem não e das leituras do Vedanta."]
].concat(window.ESTUDO_MENU||[]);
})();
