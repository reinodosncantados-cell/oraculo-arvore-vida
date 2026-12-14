// Budismo: telas próprias. A roda do caminho óctuplo, as quatro verdades nos doze aspectos
// e uma prática guiada da respiração (MN 118) e da bondade amorosa (Sn 1.8).
// Tudo roda no aparelho. Nada é enviado nem guardado.
(function(){
const REF=window.BUDISMO_REFS||{};
const css=`
.bd-intro{max-width:540px;margin:6px auto;text-align:center}
.bd-svg{display:block;width:100%;max-width:500px;margin:6px auto;height:auto;touch-action:manipulation}
.bd-raio{cursor:pointer}
.bd-raio line.vis{transition:stroke-width .3s,opacity .3s}
.bd-raio.off line.vis,.bd-raio.off text,.bd-raio.off circle{opacity:.35}
.bd-raio.on line.vis{stroke-width:5}
.bd-raio.on circle{filter:drop-shadow(0 0 7px rgba(255,240,200,.9))}
@keyframes bdGira{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.bd-cubo{transform-origin:180px 180px;animation:bdGira 90s linear infinite}
.bd-card{max-width:540px;margin:12px auto;padding:14px 16px;border-radius:14px;background:rgba(8,6,22,.72);border:1px solid rgba(217,180,90,.45);width:100%;box-sizing:border-box;animation:bdSurge .35s ease}
@keyframes bdSurge{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.bd-card h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:19px;color:var(--ouro-claro);margin:0 0 2px;text-align:center}
.bd-card .sub{text-align:center;font-size:13px;color:var(--pergaminho-fosco);margin-bottom:8px}
.bd-card p{font-size:15px;line-height:1.5;margin:6px 0}
.bd-le{font-size:14px;color:var(--pergaminho-fosco);margin-top:8px;line-height:1.5}
.bd-le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.bd-ref{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic;max-width:540px;margin:6px auto;text-align:center}
.bd-acoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px auto}
.bd-bt{font-family:inherit;font-size:14px;padding:9px 15px;border-radius:999px;border:1px solid rgba(217,180,90,.5);background:rgba(10,8,14,.5);color:var(--pergaminho);cursor:pointer}
.bd-bt.pri{background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));color:#1a1430;border-color:var(--ouro)}
.bd-legenda{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;font-size:12.5px;color:var(--pergaminho-fosco);margin:2px auto}
.bd-legenda span{display:inline-flex;align-items:center;gap:5px}
.bd-legenda i{width:11px;height:11px;border-radius:50%;display:inline-block}
.bd-grade{display:grid;grid-template-columns:minmax(78px,1.1fr) repeat(3,1fr);gap:6px;max-width:540px;margin:8px auto;width:100%;box-sizing:border-box}
.bd-grade .cab{font-size:11.5px;color:var(--ouro);text-align:center;letter-spacing:.04em;align-self:end;line-height:1.25}
.bd-grade .lin{font-family:'Cinzel',Georgia,serif;font-size:13px;color:var(--ouro-claro);align-self:center;line-height:1.2}
.bd-cel{font-family:inherit;font-size:12.5px;line-height:1.25;padding:9px 4px;border-radius:10px;border:1px solid rgba(217,180,90,.4);background:rgba(10,8,14,.55);color:var(--pergaminho);cursor:pointer;transition:opacity .3s,box-shadow .3s}
.bd-cel.off{opacity:.45}
.bd-cel.on{box-shadow:0 0 10px rgba(240,213,138,.65);border-color:var(--ouro-claro)}
.bd-modos{display:flex;gap:8px;justify-content:center;margin:8px auto}
.bd-modos .bd-bt.on{background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));color:#1a1430}
.bd-sopro{position:relative;width:200px;height:200px;margin:10px auto}
.bd-bola{position:absolute;left:50%;top:50%;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;background:radial-gradient(circle at 40% 35%,rgba(255,248,220,.95),rgba(217,180,90,.55) 55%,rgba(217,180,90,.05) 75%);animation:bdRespira 10s ease-in-out infinite}
@keyframes bdRespira{0%{transform:scale(.7)}40%{transform:scale(1.9)}100%{transform:scale(.7)}}
.bd-sopro span{position:absolute;left:0;right:0;text-align:center;font-size:13px;color:var(--pergaminho-fosco)}
.bd-sopro .a{top:-4px;animation:bdTxtA 10s linear infinite}
.bd-sopro .b{bottom:-4px;animation:bdTxtB 10s linear infinite}
@keyframes bdTxtA{0%,38%{opacity:1}42%,98%{opacity:.15}100%{opacity:1}}
@keyframes bdTxtB{0%,38%{opacity:.15}42%,98%{opacity:1}100%{opacity:.15}}
.bd-passo{font-size:17px;line-height:1.5;text-align:center;color:var(--pergaminho);margin:8px 0}
.bd-pontos{display:flex;gap:5px;justify-content:center;flex-wrap:wrap;margin:6px auto}
.bd-pontos i{width:8px;height:8px;border-radius:50%;background:rgba(244,234,210,.25)}
.bd-pontos i.f{background:var(--ouro)}
.bd-pontos i.a{background:var(--ouro-claro);box-shadow:0 0 6px rgba(240,213,138,.9)}
@media (prefers-reduced-motion:reduce){.bd-bola,.bd-cubo,.bd-sopro .a,.bd-sopro .b{animation:none}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const assina=()=>`<div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
const barra=()=>`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;
function liga(){const v=document.getElementById("volta");if(v)v.onclick=()=>history.back();}
const rola=id=>{const c=document.getElementById(id);if(c&&c.scrollIntoView)c.scrollIntoView({behavior:"smooth",block:"nearest"});};

// ---------- A roda do caminho óctuplo ----------
const AGR=[
 {n:"Discernimento",art:"do",c:"#7fb2ee",d:"visão e intenção"},
 {n:"Virtude",art:"da",c:"#e8b94a",d:"fala, ação e meio de vida"},
 {n:"Concentração",art:"da",c:"#b48ee8",d:"esforço, atenção e concentração"}
];
const FAT=[
 {n:"Visão correta",p:"sammā diṭṭhi",g:0,le:"Como eu vejo o que está acontecendo agora? Vejo a mudança, ou só o que eu queria que fosse?"},
 {n:"Intenção correta",p:"sammā saṅkappa",g:0,le:"Com que intenção eu começo o dia? A direção vem antes do passo."},
 {n:"Fala correta",p:"sammā vācā",g:1,le:"O que eu disse hoje que foi verdadeiro e útil? O que eu disse que não precisava?"},
 {n:"Ação correta",p:"sammā kammanta",g:1,le:"Os cinco preceitos dão o chão desta parte: não ferir, não tomar o que não foi dado."},
 {n:"Meio de vida correto",p:"sammā ājīva",g:1,le:"O modo como ganho a vida está de acordo com o resto do caminho?"},
 {n:"Esforço correto",p:"sammā vāyāma",g:2,le:"Nem forçar demais, nem largar. O caminho do meio vale também para o esforço."},
 {n:"Atenção correta",p:"sammā sati",g:2,le:"Os quatro fundamentos do MN 10 dizem onde pôr a atenção: corpo, sensações, mente e dhammas."},
 {n:"Concentração correta",p:"sammā samādhi",g:2,le:"A mente reunida num ponto. A aba Respirar traz um começo."}
];
function roda(sel){
 const cx=180,cy=180,R1=40,R2=138;let g="";
 FAT.forEach((f,k)=>{
  const ang=(k*45-90)*Math.PI/180,co=Math.cos(ang),si=Math.sin(ang);
  const x1=cx+R1*co,y1=cy+R1*si,x2=cx+R2*co,y2=cy+R2*si;
  const nm=f.n.replace(/ corret[oa]$/,"");
  const an=co>0.3?"start":(co<-0.3?"end":"middle");
  const tx=an==="start"?x2+16:(an==="end"?x2-16:x2),ty=an==="middle"?(si<0?y2-18:y2+28):y2+4.5;
  g+=`<g class="bd-raio${sel===null?"":(sel===k?" on":" off")}" data-k="${k}">
  <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="transparent" stroke-width="30"/>
  <line class="vis" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${AGR[f.g].c}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="11" fill="${AGR[f.g].c}" stroke="rgba(240,213,138,.9)" stroke-width="1.2"/>
  <text x="${x2.toFixed(1)}" y="${(y2+4.5).toFixed(1)}" text-anchor="middle" font-size="12" fill="#1a1430" font-family="Georgia,serif">${k+1}</text>
  <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${an}" font-size="12.5" fill="#f4ead2" font-family="Georgia,serif">${nm}</text></g>`;
 });
 return `<svg class="bd-svg" viewBox="-48 -14 456 392" role="img" aria-label="Roda dos oito fatores do caminho">
 <g class="bd-cubo"><circle cx="180" cy="180" r="138" fill="none" stroke="rgba(240,213,138,.55)" stroke-width="2"/><circle cx="180" cy="180" r="150" fill="none" stroke="rgba(240,213,138,.18)" stroke-width="1"/></g>
 <circle cx="180" cy="180" r="40" fill="rgba(10,8,14,.6)" stroke="rgba(240,213,138,.8)" stroke-width="1.6"/>
 <text x="180" y="176" text-anchor="middle" font-size="11" fill="#f4ead2" font-family="Georgia,serif">caminho</text>
 <text x="180" y="190" text-anchor="middle" font-size="11" fill="#f4ead2" font-family="Georgia,serif">do meio</text>
 ${g}</svg>`;
}
function cartaFat(k){
 const f=FAT[k],a=AGR[f.g];
 return `<div class="bd-card" id="bdcard"><h3>${f.n}</h3><div class="sub">${f.p} · fator ${k+1} de 8</div>
 <p>No MN 44, a monja Dhammadinnā põe este fator no agregado ${a.art} <b style="color:${a.c}">${a.n.toLowerCase()}</b>, ao lado de ${FAT.filter((x,i)=>x.g===f.g&&i!==k).map(x=>x.n.toLowerCase()).join(" e ")}.</p>
 <p class="bd-le"><b>Leitura do app</b>${f.le}</p>
 <div class="bd-acoes"><button class="bd-bt" id="bdant">‹ anterior</button><button class="bd-bt" id="bdprox">próximo ›</button></div></div>`;
}
function renderRoda(){
 setBg(ARTE);
 const sel=(typeof S.rsel==="number"&&FAT[S.rsel])?S.rsel:null;
 app.innerHTML=cab("A roda do caminho")+barra()+
  `<p class="es-nota bd-intro">O primeiro sermão (SN 56.11) chama o caminho do meio de nobre caminho óctuplo. A roda tem um raio por fator. Toque num raio.</p>`+
  `<div id="bdroda">${roda(sel)}</div>`+
  `<div class="bd-legenda">${AGR.map(a=>`<span><i style="background:${a.c}"></i>${a.n}: ${a.d}</span>`).join("")}</div>`+
  `<div id="bdsel">${sel!==null?cartaFat(sel):""}</div>`+
  `<p class="bd-ref">${esc(REF.sn5611||"")}</p><p class="bd-ref">${esc(REF.mn44||"")}</p>`+assina();
 liga();
 const escolhe=k=>{S.rsel=k;document.getElementById("bdroda").innerHTML=roda(k);document.getElementById("bdsel").innerHTML=cartaFat(k);ligaRoda();ligaNav(k);rola("bdcard");};
 const ligaRoda=()=>app.querySelectorAll(".bd-raio").forEach(p=>p.onclick=()=>escolhe(+p.dataset.k));
 const ligaNav=k=>{const a=document.getElementById("bdant"),b=document.getElementById("bdprox");if(a)a.onclick=()=>escolhe((k+7)%8);if(b)b.onclick=()=>escolhe((k+1)%8);};
 ligaRoda();if(sel!==null)ligaNav(sel);
}

// ---------- As quatro verdades nos doze aspectos ----------
const VER=[
 {n:"Sofrimento",t:"Nascer, envelhecer, morrer; tristeza, dor, aflição e desespero; juntar-se ao que não se ama, separar-se do que se ama, não ter o que se quer. Em resumo, os cinco agregados de apego.",v:["compreendido","Compreender"],de:"do sofrimento",su:"O sofrimento",le:"O sermão não pede que se negue a dor, nem que se mergulhe nela: pede que seja compreendida."},
 {n:"Origem",t:"O desejo que leva a renascer, acompanhado de paixão e deleite, de três tipos: desejo dos sentidos, desejo de ser e desejo de não ser.",v:["abandonada","Abandonar"],de:"da origem do sofrimento",su:"A origem do sofrimento",le:"Até o desejo de não ser entra na lista. Fugir também é uma forma de sede."},
 {n:"Fim",t:"O desaparecimento sem resto e o fim desse mesmo desejo: renunciar a ele, abandoná-lo, libertar-se dele, deixá-lo ir.",v:["realizado","Realizar"],de:"do fim do sofrimento",su:"O fim do sofrimento",le:"A terceira verdade diz que o sofrimento tem fim. É a boa notícia do sermão."},
 {n:"Caminho",t:"O nobre caminho óctuplo: visão, intenção, fala, ação, meio de vida, esforço, atenção e concentração corretos.",v:["desenvolvido","Desenvolver"],de:"do caminho que leva ao fim do sofrimento",su:"O caminho",le:"O caminho não se compreende só lendo: ele se desenvolve, como um treino. A aba A roda mostra os oito fatores."}
];
const COLS=["É isto","Deve ser","Foi"];
function textoCel(r,c){
 const v=VER[r];
 if(c===0)return `Primeira volta: reconhecer. Esta é a nobre verdade ${v.de}.`;
 if(c===1)return `Segunda volta: saber o que fazer. ${v.su} deve ser ${v.v[0]}.`;
 return `Terceira volta: saber que está feito. ${v.su} foi ${v.v[0]}.`;
}
function grade(r,c){
 let h=`<div class="bd-grade"><div></div>${COLS.map(x=>`<div class="cab">${x}</div>`).join("")}`;
 VER.forEach((v,i)=>{
  h+=`<div class="lin">${i+1}. ${v.n}</div>`;
  COLS.forEach((x,j)=>{const on=(r===i&&c===j);const lab=j===0?v.n:(j===1?v.v[1]:v.v[0][0].toUpperCase()+v.v[0].slice(1));
   h+=`<button class="bd-cel${r===null?"":(on?" on":" off")}" data-r="${i}" data-c="${j}">${lab}</button>`;});
 });
 return h+"</div>";
}
function cartaVer(r,c){
 const v=VER[r];
 return `<div class="bd-card" id="bdvcard"><h3>${r+1}. ${v.n}</h3><div class="sub">aspecto ${r*3+c+1} de 12 · ${COLS[c].toLowerCase()}</div>
 <p>${v.t}</p><p>${textoCel(r,c)}</p>
 <p class="bd-le"><b>Leitura do app</b>${v.le}</p>
 <div class="bd-acoes"><button class="bd-bt" id="bdvant">‹ anterior</button><button class="bd-bt" id="bdvprox">próximo ›</button></div></div>`;
}
function renderVerdades(){
 setBg(ARTE);
 let r=null,c=null;
 if(typeof S.vsel==="number"&&S.vsel>=0&&S.vsel<12){r=Math.floor(S.vsel/3);c=S.vsel%3;}
 app.innerHTML=cab("As quatro verdades")+barra()+
  `<p class="es-nota bd-intro">No primeiro sermão (SN 56.11), o Buda diz que viu cada verdade três vezes: o que ela é, o que deve ser feito com ela e que isso foi feito. São as três voltas e os doze aspectos. Toque num quadro.</p>`+
  `<div id="bdgrade">${grade(r,c)}</div>`+
  `<div id="bdvsel">${r!==null?cartaVer(r,c):""}</div>`+
  `<p class="bd-le" style="text-align:center;max-width:540px;margin:6px auto"><b>No sermão</b>Enquanto esse saber nas três voltas e doze aspectos não estava puro, o Buda não se dizia desperto. Ao ouvir, Koṇḍañña entende que tudo o que tem origem tem fim.</p>`+
  `<p class="bd-ref">${esc(REF.sn5611||"")}</p>`+assina();
 liga();
 const escolhe=k=>{S.vsel=k;const a=Math.floor(k/3),b=k%3;document.getElementById("bdgrade").innerHTML=grade(a,b);document.getElementById("bdvsel").innerHTML=cartaVer(a,b);ligaG();ligaNav(k);rola("bdvcard");};
 const ligaG=()=>app.querySelectorAll(".bd-cel").forEach(b=>b.onclick=()=>escolhe(+b.dataset.r*3+(+b.dataset.c)));
 const ligaNav=k=>{const a=document.getElementById("bdvant"),b=document.getElementById("bdvprox");if(a)a.onclick=()=>escolhe((k+11)%12);if(b)b.onclick=()=>escolhe((k+1)%12);};
 ligaG();if(r!==null)ligaNav(r*3+c);
}

// ---------- Respirar: MN 118 e Sn 1.8 ----------
const RESP=[
 {g:"Corpo",t:"Inspirando longo, sabe que inspira longo. Expirando longo, sabe que expira longo."},
 {g:"Corpo",t:"Inspirando curto, sabe que inspira curto. Expirando curto, sabe que expira curto."},
 {g:"Corpo",t:"Treina inspirar e expirar sentindo o corpo inteiro."},
 {g:"Corpo",t:"Treina inspirar e expirar acalmando a atividade do corpo."},
 {g:"Sensações",t:"Treina inspirar e expirar sentindo a alegria (pīti)."},
 {g:"Sensações",t:"Treina inspirar e expirar sentindo o bem-estar (sukha)."},
 {g:"Sensações",t:"Treina inspirar e expirar sentindo a atividade da mente."},
 {g:"Sensações",t:"Treina inspirar e expirar acalmando a atividade da mente."},
 {g:"Mente",t:"Treina inspirar e expirar sentindo a mente."},
 {g:"Mente",t:"Treina inspirar e expirar alegrando a mente."},
 {g:"Mente",t:"Treina inspirar e expirar concentrando a mente."},
 {g:"Mente",t:"Treina inspirar e expirar libertando a mente."},
 {g:"Dhammas",t:"Treina inspirar e expirar contemplando a impermanência."},
 {g:"Dhammas",t:"Treina inspirar e expirar contemplando o desapego."},
 {g:"Dhammas",t:"Treina inspirar e expirar contemplando a cessação."},
 {g:"Dhammas",t:"Treina inspirar e expirar contemplando o abandono."}
];
const METTA=[
 {g:"O desejo",t:"Que todos os seres sejam felizes e tranquilos no coração."},
 {g:"Os seres",t:"Os fracos e os fortes, sem exceção."},
 {g:"Os seres",t:"Os longos e os grandes, os médios e os pequenos, os sutis e os visíveis."},
 {g:"Os seres",t:"Os que se veem e os que não se veem."},
 {g:"Os seres",t:"Os que vivem perto e os que vivem longe."},
 {g:"Os seres",t:"Os que já nasceram e os que ainda vão nascer."},
 {g:"A conduta",t:"Que ninguém engane nem despreze o outro, nem deseje o mal de alguém por raiva."},
 {g:"A mãe",t:"Como a mãe protege com a própria vida o filho único, cultivar um coração sem limites por todos os seres."},
 {g:"Sempre",t:"Em pé, andando, sentado ou deitado, manter essa boa vontade sem limites."}
];
function cartaPasso(L,k){const p=L[k];return `<div class="bd-card" id="bdpcard"><div class="sub">${p.g} · passo ${k+1} de ${L.length}</div><p class="bd-passo">${p.t}</p>
  <div class="bd-pontos">${L.map((x,i)=>`<i class="${i<k?"f":(i===k?"a":"")}"></i>`).join("")}</div>
  <div class="bd-acoes"><button class="bd-bt" id="bdpant">‹ anterior</button><button class="bd-bt pri" id="bdpprox">${k===L.length-1?"recomeçar":"próximo ›"}</button></div></div>`;}
function renderRespirar(){
 setBg(ARTE);
 const modo=S.rmodo==="metta"?"metta":"resp";
 const L=modo==="metta"?METTA:RESP;
 let k=modo==="metta"?S.mpasso:S.rpasso;if(typeof k!=="number"||k<0||k>=L.length)k=0;
 const intro=modo==="metta"
  ?`O Metta Sutta (Sn 1.8) deseja o bem a todos os seres, grupo por grupo. Leia cada frase devagar, em silêncio, e passe para a próxima quando quiser.`
  :`O MN 118 ensina a atenção à respiração em dezesseis passos. Sente-se com as costas eretas, deixe a respiração vir como vier e leia um passo de cada vez.`;
 app.innerHTML=cab("Respirar")+barra()+
  `<div class="bd-modos"><button class="bd-bt${modo==="resp"?" on":""}" id="bdmr">Respiração (MN 118)</button><button class="bd-bt${modo==="metta"?" on":""}" id="bdmm">Bondade (Sn 1.8)</button></div>`+
  `<p class="es-nota bd-intro">${intro}</p>`+
  `<div class="bd-sopro"><span class="a">inspira</span><div class="bd-bola"></div><span class="b">expira</span></div>`+
  cartaPasso(L,k)+
  `<p class="bd-le" style="text-align:center;max-width:540px;margin:6px auto"><b>Leitura do app</b>O círculo que cresce e diminui marca um ritmo calmo, escolhido pelo app; o sutta não dá tempos. Respire no seu próprio ritmo. É uma prática apresentada como estudo: não substitui um professor nem um tratamento, e se algo incomodar, pare.</p>`+
  `<p class="bd-ref">${esc(REF[modo==="metta"?"metta":"mn118"]||"")}</p>`+assina();
 liga();
 const ligaP=k=>{document.getElementById("bdpant").onclick=()=>vai((k+L.length-1)%L.length);document.getElementById("bdpprox").onclick=()=>vai((k+1)%L.length);};
 const vai=i=>{if(modo==="metta")S.mpasso=i;else S.rpasso=i;document.getElementById("bdpcard").outerHTML=cartaPasso(L,i);ligaP(i);rola("bdpcard");};
 ligaP(k);
 document.getElementById("bdmr").onclick=()=>{S.rmodo="resp";renderRespirar();};
 document.getElementById("bdmm").onclick=()=>{S.rmodo="metta";renderRespirar();};
}

window.ESTUDO_TELAS=Object.assign(window.ESTUDO_TELAS||{},{roda:renderRoda,verdades:renderVerdades,respirar:renderRespirar});
window.ESTUDO_MENU=[
 ["roda","☸","A roda do caminho","Os oito fatores do caminho do meio, agrupados em virtude, concentração e discernimento."],
 ["verdades","◫","As quatro verdades","As três voltas e os doze aspectos do primeiro sermão."],
 ["respirar","◯","Respirar","Os dezesseis passos da respiração e a bondade amorosa, um passo de cada vez."]
].concat(window.ESTUDO_MENU||[]);
})();
