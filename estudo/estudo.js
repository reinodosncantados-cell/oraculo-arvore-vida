// Motor de estudo compartilhado pela Luz da Razão e pela Gira de Luz.
// Usa o que cada app já define: app, S, render, cab, esc, setBg, ARTE, CODE, FUND.
// Telas: fontes (estudo nas fontes), curso (módulos em ordem, progresso no aparelho) e conversa (tutor e consulta).
(function(){
const E=window.ESTUDO;if(!E)return;
if(!window.Ouvir&&!document.querySelector('script[src*="ouvir.js"]')){const so=document.createElement("script");so.src="/arvore/ouvir.js?v=1";document.head.appendChild(so);}
const css=`
.es-ref{font-size:12px;letter-spacing:.04em;color:var(--ouro);opacity:.9;margin-bottom:4px}
.es-cit{font-style:italic;color:var(--ouro-claro,#f0d58a);margin:.35em 0 .5em;padding-left:10px;border-left:2px solid rgba(217,180,90,.5)}
.es-int{font-size:14px;color:var(--pergaminho-fosco,#c3b490);margin-top:.5em}
.es-int b{color:var(--ouro);font-weight:600;font-size:12px;letter-spacing:.05em;text-transform:uppercase;margin-right:4px}
.es-grupo{margin:22px auto 6px;max-width:560px;text-align:left}
.es-grupo h2,.es-grupo p{text-align:left}
.es-grupo h2{margin:0 0 4px;font-size:1.15rem}
.es-grupo p{margin:0;font-size:14px;color:var(--pergaminho-fosco,#c3b490)}
.es-nota{max-width:520px;margin:6px auto 10px;font-size:13.5px;line-height:1.5;color:var(--pergaminho-fosco,#c3b490)}
.es-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-start;margin:8px auto;max-width:560px}
.es-chips.centro{justify-content:center}
#esrefl{display:block;width:100%;box-sizing:border-box;min-height:90px}
.es-chip{font-size:13px;padding:6px 11px;border-radius:999px;border:1px solid rgba(217,180,90,.45);background:rgba(10,8,14,.45);color:var(--pergaminho);cursor:pointer}
.es-chip.on{background:rgba(217,180,90,.22);border-color:var(--ouro)}
.es-alvo{box-shadow:0 0 0 2px var(--ouro),0 0 24px rgba(217,180,90,.35)}
.es-barra{height:8px;border-radius:6px;background:rgba(255,255,255,.08);overflow:hidden;max-width:520px;margin:6px auto 4px}
.es-barra i{display:block;height:100%;background:linear-gradient(90deg,var(--ouro-fosco),var(--ouro))}
.es-quiz{max-width:560px;margin:14px auto}.es-quiz summary{cursor:pointer;text-align:center;font-size:.85rem;opacity:.75;list-style:none}.es-quiz summary::-webkit-details-marker{display:none}.es-quiz[open] summary{margin-bottom:10px}
.es-mod{display:flex;gap:12px;align-items:flex-start;cursor:pointer}
.es-mod .n{flex:0 0 30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(217,180,90,.5);color:var(--ouro);font-size:14px}
.es-mod.feito .n{background:rgba(111,174,111,.25);border-color:#6fae6f;color:#bfe3bf}
.es-mod.fechado{opacity:.45;cursor:default}
.es-mod h3{margin:3px 0 2px;font-size:1rem}
.es-mod p{margin:0;font-size:14px}
.es-op{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 12px;border-radius:8px;border:1px solid rgba(217,180,90,.3);background:rgba(10,8,14,.4);color:var(--pergaminho);font-family:inherit;font-size:14px;cursor:pointer}
.es-op.certo{border-color:#6fae6f;background:rgba(80,150,80,.22)}
.es-op.errado{border-color:#c76b6b;background:rgba(170,70,70,.18)}
.es-chat{max-width:560px;margin:0 auto}
.es-msg{margin:10px 0;padding:12px 14px;border-radius:14px;line-height:1.55;font-size:16px;backdrop-filter:blur(4px)}
.es-msg.eu{background:rgba(217,180,90,.14);border:1px solid rgba(217,180,90,.35);margin-left:14%}
.es-msg.ele{background:rgba(8,6,22,.55);border:1px solid rgba(217,180,90,.22);margin-right:4%}
.es-msg .rev-fonte{margin-top:10px}
.es-modo{display:flex;gap:6px;justify-content:center;margin:4px 0 8px}
.es-entrada{position:sticky;bottom:0;padding:10px 0 calc(10px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(7,6,20,0),rgba(7,6,20,.9) 30%)}
.es-entrada textarea{min-height:64px}
.es-linha{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:8px}
.es-link{background:none;border:none;color:var(--ouro);font-family:inherit;font-size:13px;cursor:pointer;text-decoration:underline;opacity:.85}
.es-aprof{max-width:560px;margin:10px auto 6px;border:1px solid rgba(217,180,90,.4);border-radius:12px;background:rgba(10,8,20,.55)}
.es-aprof>summary{cursor:pointer;list-style:none;padding:12px 16px;font-size:14px;letter-spacing:.08em;color:var(--ouro);text-transform:uppercase}
.es-aprof>summary::-webkit-details-marker{display:none}
.es-aprof>summary::after{content:" ▾";opacity:.7}.es-aprof[open]>summary::after{content:" ▴"}
.es-aprof .ap-corpo{padding:0 16px 14px;text-align:left}
.es-aprof .ap-corpo p{font-size:15.5px;line-height:1.6;margin:.2em 0 .8em}
.es-obras{margin-top:10px;padding-top:10px;border-top:1px solid rgba(217,180,90,.25)}
.es-obras b{display:block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ouro);margin-bottom:4px}
.es-obras li{font-size:13.5px;line-height:1.45;color:var(--pergaminho-fosco,#c3b490);margin:3px 0}
.es-obras ul{margin:0;padding-left:18px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

// ---------- progresso no aparelho ----------
function ler(){try{return JSON.parse(localStorage.getItem(E.chave)||"{}")||{};}catch(e){return{};}}
function grava(o){try{localStorage.setItem(E.chave,JSON.stringify(o));}catch(e){}}
const P=ler();P.feitos=P.feitos||{};P.resp=P.resp||{};P.refl=P.refl||{};P.chat=P.chat||[];
function salva(){grava(P);}
function liberado(i){return i===0||!!P.feitos[E.curso[i-1].id];}
const assina=()=>`<div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
const barraTopo=(extra)=>`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span>${extra||"<span></span>"}</div>`;
function liga(){document.getElementById("volta").onclick=()=>history.back();}
const limpa=t=>String(t||"").replace(/\s*[—–]\s*/g,", ");

// ---------- fontes ----------
function itemHTML(it,alvo){
  return `<div class="item${alvo?" es-alvo":""}" data-ref="${esc(it.ref)}"><div class="es-ref">${esc(it.ref)}</div><h3>${esc(it.tema)}</h3>${it.cit?`<div class="es-cit">“${esc(it.cit)}”</div>`:""}<p>${esc(it.t)}</p>${it.i?`<div class="es-int"><b>Leitura do app</b>${esc(it.i)}</div>`:""}</div>`;
}
function renderFontes(){
  setBg(ARTE);
  const g=S.fonteG==null?0:S.fonteG,alvo=S.fonteRef||"";
  let gi=g;if(alvo){E.fontes.forEach((G,k)=>{if(G.itens.some(x=>x.ref===alvo))gi=k;});}
  app.innerHTML=cab("Estudo nas fontes")+barraTopo()+
   `<p class="es-nota">${esc(E.notaFontes)}</p>
    <input id="esbusca" placeholder="buscar nas fontes..." style="width:100%;max-width:520px;display:block;margin:0 auto;box-sizing:border-box;padding:11px 13px;border-radius:10px;border:1px solid var(--ouro-fosco);background:rgba(10,8,14,.5);color:var(--pergaminho);font-family:inherit;font-size:15px">
    <div class="es-chips centro" id="esg">${E.fontes.map((G,k)=>`<span class="es-chip${k===gi?" on":""}" data-k="${k}">${esc(G.g)}</span>`).join("")}</div>
    <div id="eslista"></div>`+assina();
  liga();
  const lista=document.getElementById("eslista"),bq=document.getElementById("esbusca");
  function pinta(){
    const q=bq.value.trim().toLowerCase();
    if(q){const res=[];E.fontes.forEach(G=>G.itens.forEach(it=>{if((it.ref+" "+it.tema+" "+(it.cit||"")+" "+it.t+" "+(it.i||"")).toLowerCase().includes(q))res.push(it);}));
      lista.innerHTML=res.length?res.map(it=>itemHTML(it)).join(""):`<p class="nota-rodape">Nada encontrado para "${esc(q)}".</p>`;return;}
    const G=E.fontes[gi];
    lista.innerHTML=`<div class="es-grupo"><h2>${esc(G.g)}</h2><p>${esc(G.d)}</p></div>`+G.itens.map(it=>itemHTML(it,it.ref===alvo)).join("");
  }
  document.getElementById("esg").addEventListener("click",e=>{const c=e.target.closest(".es-chip");if(!c)return;gi=+c.dataset.k;S.fonteG=gi;S.fonteRef="";document.querySelectorAll("#esg .es-chip").forEach(x=>x.classList.toggle("on",x===c));pinta();});
  bq.addEventListener("input",pinta);
  pinta();
  if(alvo){const n=lista.querySelector(".es-alvo");if(n)setTimeout(()=>n.scrollIntoView({block:"center",behavior:"smooth"}),80);}
}
function achaFonte(ref){for(const G of E.fontes)for(const it of G.itens)if(it.ref===ref)return it;return null;}

// ---------- curso ----------
function renderCurso(){
  setBg(ARTE);
  if(S.modulo!=null&&E.curso[S.modulo])return renderModulo(S.modulo);
  const n=E.curso.length,f=E.curso.filter(m=>P.feitos[m.id]).length;
  app.innerHTML=cab("Curso em módulos")+barraTopo()+
   `<p class="es-nota" style="text-align:center">${f} de ${n} módulos concluídos. O progresso fica guardado neste aparelho.</p>
    <div class="es-barra"><i style="width:${Math.round(100*f/n)}%"></i></div>
    <div id="esmods">${E.curso.map((m,i)=>{const ok=!!P.feitos[m.id],lib=liberado(i);
      return `<div class="item es-mod${ok?" feito":""}${lib?"":" fechado"}" data-i="${i}"><div class="n">${ok?"✓":i+1}</div><div><h3>${esc(m.t)}</h3><p>${esc(lib?m.obj:"Conclua o módulo anterior para abrir.")}</p></div></div>`;}).join("")}</div>
    ${f?`<div class="centrado" style="margin-top:8px"><button class="es-link" id="eszera">recomeçar o curso do zero</button></div>`:""}`+assina();
  liga();
  document.getElementById("esmods").addEventListener("click",e=>{const c=e.target.closest(".es-mod");if(!c||c.classList.contains("fechado"))return;S.modulo=+c.dataset.i;render();});
  const z=document.getElementById("eszera");if(z)z.onclick=()=>{if(!confirm("Apagar o progresso do curso neste aparelho?"))return;P.feitos={};P.resp={};P.refl={};salva();render();};
}
function aprofHTML(m){const M=(window.ESTUDO_MAIS||{})[m.id]||m.mais;if(!M)return "";
  return `<details class="es-aprof"><summary>✦ Aprofundar</summary><div class="ap-corpo">${M.t.map(p=>`<p>${esc(p)}</p>`).join("")}${M.obras&&M.obras.length?`<div class="es-obras"><b>Para ir às obras</b><ul>${M.obras.map(o=>`<li>${esc(o)}</li>`).join("")}</ul></div>`:""}</div></details>`;}
function renderModulo(i){
  if(window.Ouvir)Ouvir.parar();
  const m=E.curso[i];if(!liberado(i)){S.modulo=null;return renderCurso();}
  const R=P.resp[m.id]=P.resp[m.id]||{};
  const exHTML=m.ex.map((q,k)=>{const r=R[k];return `<div class="item" data-k="${k}"><h3 style="font-size:1rem">${k+1}. ${esc(q.q)}</h3>${q.ops.map((o,j)=>{let c="";if(r!=null){if(j===q.ok)c=" certo";else if(j===r)c=" errado";}return `<button class="es-op${c}" data-k="${k}" data-j="${j}">${esc(o)}</button>`;}).join("")}<div class="es-int" style="display:${r!=null?"block":"none"}">${r!=null?(r===q.ok?"<b style='color:#8fcf8f'>Certo</b>":"<b style='color:#e0a0a0'>Não é essa</b>")+esc(q.ex):""}</div></div>`;}).join("");
  app.innerHTML=cab("Módulo "+(i+1)+" de "+E.curso.length)+barraTopo(`<span class="voltar" id="esmlist">módulos ›</span>`)+
   `<div class="bloco-texto"><h2>${esc(m.t)}</h2><p style="font-style:italic;opacity:.85">${esc(m.obj)}</p><p><button class="btn ghost" id="esOuvir" style="padding:6px 14px;font-size:.88rem">▶ Ouvir o módulo</button></p>${m.texto.map(p=>`<p>${esc(p)}</p>`).join("")}</div>${aprofHTML(m)}
    <div class="es-grupo"><h2>Para ler nas fontes</h2><p>Toque para abrir o verbete.</p></div>
    <div class="es-chips" id="esler">${m.ler.map(r=>`<span class="es-chip" data-r="${esc(r)}">${esc(achaFonte(r)?(achaFonte(r).tema+" · "+r):r)}</span>`).join("")}</div>
    <details class="es-quiz"${Object.keys(R).length?" open":""}><summary>fazer o quiz do módulo (opcional)</summary><div id="esex">${exHTML}</div></details>
    <div class="es-grupo"><h2>Para refletir</h2><p>${esc(m.refl)}</p></div>
    <div style="max-width:560px;margin:8px auto"><textarea id="esrefl" placeholder="Escreva aqui, se quiser. Fica só neste aparelho.">${esc(P.refl[m.id]||"")}</textarea></div>
    <div class="centrado" id="esfim"></div>`+assina();
  liga();
  document.getElementById("esmlist").onclick=()=>{S.modulo=null;render();};
  {const bo=document.getElementById("esOuvir");if(bo){if(window.Ouvir)Ouvir.botao(bo,()=>m.t+". "+m.texto.join(" "));else bo.onclick=()=>{if(window.Ouvir){bo.onclick=null;Ouvir.botao(bo,()=>m.t+". "+m.texto.join(" "));bo.click();}};}}
  document.getElementById("esler").addEventListener("click",e=>{const c=e.target.closest(".es-chip");if(!c)return;S.fonteRef=c.dataset.r;S.fonteG=null;S.tela="fontes";render();});
  const rf=document.getElementById("esrefl");rf.addEventListener("input",()=>{P.refl[m.id]=rf.value;salva();});
  const fim=document.getElementById("esfim");
  function pintaFim(){
    const resp=m.ex.filter((q,k)=>R[k]!=null).length,acertos=m.ex.filter((q,k)=>R[k]===q.ok).length,ok=!!P.feitos[m.id];
    const nota=resp===m.ex.length?`<p class="es-nota" style="text-align:center">Quiz: ${acertos} de ${m.ex.length} certas.</p>`:"";
    if(ok){fim.innerHTML=nota+`<p class="es-nota" style="text-align:center">Módulo concluído.</p>${i+1<E.curso.length?`<button class="btn" id="esprox">PRÓXIMO MÓDULO</button>`:`<p class="es-nota" style="text-align:center">Você concluiu o curso.</p>`}`;}
    else{fim.innerHTML=nota+`<button class="btn" id="esconc">CONCLUIR MÓDULO</button>${resp===m.ex.length&&acertos<m.ex.length?`<div style="margin-top:6px"><span class="voltar" id="esrefaz">refazer o quiz</span></div>`:""}`;}
    const b1=document.getElementById("esconc");if(b1)b1.onclick=()=>{P.feitos[m.id]=Date.now();salva();pintaFim();};
    const b2=document.getElementById("esprox");if(b2)b2.onclick=()=>{S.modulo=i+1;render();};
    const b3=document.getElementById("esrefaz");if(b3)b3.onclick=()=>{P.resp[m.id]={};salva();render();};
  }
  document.getElementById("esex").addEventListener("click",e=>{const b=e.target.closest(".es-op");if(!b)return;const k=+b.dataset.k,j=+b.dataset.j;if(R[k]!=null)return;R[k]=j;salva();
    const q=m.ex[k],card=b.closest(".item");card.querySelectorAll(".es-op").forEach(op=>{const oj=+op.dataset.j;if(oj===q.ok)op.classList.add("certo");else if(oj===j)op.classList.add("errado");});
    const x=card.querySelector(".es-int");x.style.display="block";x.innerHTML=(j===q.ok?"<b style='color:#8fcf8f'>Certo</b>":"<b style='color:#e0a0a0'>Não é essa</b>")+esc(q.ex);pintaFim();});
  pintaFim();
}

// ---------- conversa ----------
function refsCompactas(){const out=[];E.fontes.forEach(G=>G.itens.forEach(it=>out.push("- "+it.ref+": "+it.tema+(it.cit?' ("'+it.cit+'")':""))));return out.join("\n");}
function montaPrompt(modo,hist,pergunta){
  const consulta=modo==="consulta";
  const conversa=hist.slice(-8).map(m=>(m.de==="eu"?"PESSOA: ":"VOCÊ: ")+m.txt).join("\n\n");
  return `Você conversa em português do Brasil, com clareza, calor humano e respeito, sobre ${E.sobre||(E.app==="espiritismo"?"o Espiritismo":"a Umbanda")}. ${consulta?"Modo CONSULTA: a pessoa traz algo que está vivendo e quer refletir à luz da religião.":"Modo ESTUDO: você é um tutor que ensina e conversa, não um oráculo."}
BASE QUE VOCÊ OBEDECE:
${E.baseTutor}
${consulta?E.consulta.regras+"\n":""}REFERÊNCIAS VERIFICADAS (as únicas que você pode citar com número, capítulo ou edição):
${refsCompactas()}
REGRAS:
- ${consulta?"Responda com fôlego, entre 300 e 500 palavras, em parágrafos curtos, acolhendo primeiro e depois refletindo.":"Responda entre 180 e 320 palavras, em parágrafos curtos, explicando com densidade e exemplos."}
- Converse: leve em conta o que já foi dito abaixo e termine com uma pergunta curta que convide a pessoa a seguir (sobre o que ela pensa, vive ou quer aprofundar).
- Não invente citações nem números de pergunta, capítulo, página ou edição. Cite com número só o que está na lista acima. Fora dela, cite a obra ou o autor sem número, ou diga que é uma leitura sua (interpretação).
- ${E.regraApp?E.regraApp:E.app==="umbanda"?"A Umbanda não tem autoridade central: quando falar de prática, cor, dia ou linha, diga que varia de casa para casa. Exu é guardião, não demônio.":"Fale da doutrina como Kardec a apresenta; quando trouxer autores posteriores (Chico Xavier, Emmanuel, André Luiz, Divaldo), diga que são obras complementares, não da codificação."}
- Se a pessoa falar em se ferir, em suicídio ou em perigo, acolha e indique, antes de tudo, o CVV pelo telefone 188 (gratuito, 24 horas) ou o SAMU 192.
- Não prescreva remédio nem desaconselhe tratamento médico ou psicológico.
- Não use travessão. Não use listas com marcadores nem asteriscos ou outra marcação; escreva em prosa simples.
- Não abra com saudação nem com elogio à pergunta: comece pelo conteúdo, ou, na consulta, acolhendo o que a pessoa contou.
- Termine com uma linha isolada no formato: Fonte: (as referências da lista que você usou, ou "leitura do tutor" se não usou nenhuma)
${conversa?"CONVERSA ATÉ AQUI:\n"+conversa+"\n":""}NOVA MENSAGEM DA PESSOA: ${pergunta}`;
}
async function chama(prompt,fundo){
  try{return await chama1(prompt,fundo);}catch(e){if(/upstream|rate_limited|http_5/.test(e.message)){await new Promise(r=>setTimeout(r,1800));return await chama1(prompt,fundo);}throw e;}
}
async function chama1(prompt,fundo){
  const r=await fetch("/api/oraculo",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(fundo?{code:CODE,prompt,model:"deep"}:{code:CODE,prompt})});
  if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.error||("http_"+r.status));}
  const j=await r.json();return (j.text||"").trim();
}
function msgHTML(m){
  if(m.de==="eu")return `<div class="es-msg eu">${esc(m.txt).replace(/\n/g,"<br>")}</div>`;
  const s=separaFonte(m.txt);
  return `<div class="es-msg ele">${esc(s.corpo).replace(/\*\*([^*\n]+)\*\*/g,"<b>$1</b>").replace(/\*([^*\n]+)\*/g,"<i>$1</i>").replace(/\n+/g,"<br><br>")}${s.fonte?`<div class="rev-fonte">Fonte: ${esc(s.fonte)}</div>`:""}</div>`;
}
function renderConversa(){
  setBg(ARTE);
  const modo=S.esModo||"estudo";
  const desc=modo==="consulta"?E.consulta.desc:"Pergunte o que quiser. O tutor explica, cita as fontes que tem e continua a conversa com você.";
  app.innerHTML=cab("Conversa")+barraTopo(P.chat.length?`<span class="voltar" id="esnova">nova conversa</span>`:"")+
   `<div class="es-modo"><span class="es-chip${modo==="estudo"?" on":""}" data-m="estudo">Estudar com o tutor</span><span class="es-chip${modo==="consulta"?" on":""}" data-m="consulta">${esc(E.consulta.rotulo)}</span></div>
    <p class="es-nota" style="text-align:center">${esc(desc)}</p>
    <div class="es-chat" id="eschat">${P.chat.map(msgHTML).join("")}</div>
    ${P.chat.length?"":`<div class="exemplos" id="esex">${(typeof EXEMPLOS!=="undefined"?EXEMPLOS:[]).map(q=>`<span class="ex">${esc(q)}</span>`).join("")}</div>`}
    <div class="es-chat es-entrada"><textarea id="esperg" placeholder="${modo==="consulta"?"Conte o que está vivendo...":"O que você quer entender?"}"></textarea>
      <div class="es-linha"><button class="btn" id="esgo">${modo==="consulta"?"CONVERSAR":"PERGUNTAR"}</button></div>
      <p class="es-nota" style="text-align:center;font-size:12px;margin-top:8px">A conversa fica guardada só neste aparelho. As respostas são geradas por IA a partir das fontes e podem errar: confira nas obras.</p></div>`;
  liga();
  document.querySelector(".es-modo").addEventListener("click",e=>{const c=e.target.closest(".es-chip");if(!c)return;S.esModo=c.dataset.m;renderConversa();});
  const nova=document.getElementById("esnova");if(nova)nova.onclick=()=>{if(!confirm("Começar uma nova conversa? A atual será apagada deste aparelho."))return;P.chat=[];salva();renderConversa();};
  const perg=document.getElementById("esperg"),chat=document.getElementById("eschat"),go=document.getElementById("esgo");
  const exs=document.getElementById("esex");if(exs)exs.addEventListener("click",e=>{const x=e.target.closest(".ex");if(!x)return;perg.value=x.textContent;envia();});
  go.onclick=envia;
  if(P.chat.length)setTimeout(()=>{const u=chat.lastElementChild;if(u)u.scrollIntoView({block:"start"});},60);
  async function envia(){
    const q=perg.value.trim();if(!q){perg.focus();return;}
    if(exs)exs.remove();
    const hist=P.chat.slice();P.chat.push({de:"eu",txt:q,m:modo});salva();
    chat.insertAdjacentHTML("beforeend",msgHTML(P.chat[P.chat.length-1]));perg.value="";go.disabled=true;
    chat.insertAdjacentHTML("beforeend",`<div class="carregando" id="espensa"><span class="pulsa">${modo==="consulta"?"refletindo com você...":"o tutor prepara a resposta..."}</span></div>`);
    document.getElementById("espensa").scrollIntoView({block:"end",behavior:"smooth"});
    try{
      const txt=limpa(await chama(montaPrompt(modo,hist,q),false));
      P.chat.push({de:"ele",txt,m:modo});if(P.chat.length>40)P.chat=P.chat.slice(-40);salva();
      document.getElementById("espensa").remove();chat.insertAdjacentHTML("beforeend",msgHTML(P.chat[P.chat.length-1]));
      chat.lastElementChild.scrollIntoView({block:"start",behavior:"smooth"});
    }catch(err){const n=document.getElementById("espensa");if(n)n.outerHTML=`<div class="es-msg ele">Não consegui responder agora (${esc(err.message)}). Tente de novo em instantes.</div>`;P.chat.pop();salva();perg.value=q;}
    go.disabled=false;
  }
}

// ---------- aprofundar das telas de tema (window.ESTUDO_TEMA, por tela) ----------
function temaBloco(){const T=window.ESTUDO_TEMA,a=document.getElementById("app");if(!T||!a||typeof S==="undefined")return;
  const v=a.querySelector(".es-aprof[data-tema]");if(v){if(v.dataset.tema===S.tela)return;v.remove();}
  const M=T[S.tela];if(!M)return;
  const d=document.createElement("div");d.innerHTML=aprofHTML({id:"",mais:M});const el=d.firstElementChild;el.dataset.tema=S.tela;
  const sig=[...a.children].reverse().find(x=>x.classList.contains("marca-autor"));if(sig)a.insertBefore(el,sig);else a.appendChild(el);}
(function(){const a=document.getElementById("app");if(a)new MutationObserver(temaBloco).observe(a,{childList:true});})();

window.ESTUDO_TELAS={fontes:renderFontes,curso:renderCurso,tutor:renderConversa};
window.ESTUDO_MENU=[
 ["curso","❋","Curso em módulos",E.menuCurso||"Oito módulos em ordem, com progresso guardado no aparelho e quiz opcional."],
 ["fontes","❦","Estudo nas fontes",E.menuFontes||(E.app==="espiritismo"?"Kardec por obra, parte e pergunta, com o que é texto e o que é leitura.":"Bibliografia, tradição de terreiro e o que varia de casa para casa.")],
 ["tutor","❂","Conversa",E.menuTutor||(E.app==="espiritismo"?"Estude com o tutor ou peça uma orientação à luz da doutrina.":"Estude com o tutor ou converse sobre o que está vivendo.")]
];
})();
/* "Comece aqui" (dez/2026): no menu de cada curso, a primeira porta vem destacada e o resto fica em "Ou explore",
   para quem chega e não sabe por onde começar. */
(function(){
"use strict";
var st=document.createElement("style");
st.textContent=".menu .mcard.comece{border-color:rgba(255,220,150,.9)!important;box-shadow:0 0 22px rgba(233,199,123,.3)}"+
 ".comece-rot,.explore-rot{grid-column:1/-1;font:600 11px Cinzel,Georgia,serif;letter-spacing:3px;text-transform:uppercase;color:#e9c77b;margin:2px 2px 2px;text-shadow:0 1px 6px #000}"+
 ".explore-rot{margin-top:12px}";
(document.head||document.documentElement).appendChild(st);
function marca(){[].forEach.call(document.querySelectorAll(".menu"),function(m){if(m.getAttribute("data-comece"))return;var cs=m.querySelectorAll(".mcard");if(cs.length<6)return;
 m.setAttribute("data-comece","1");var c=cs[0];c.classList.add("comece");
 var r=document.createElement("div");r.className="comece-rot";r.textContent="Comece aqui";m.insertBefore(r,c);
 var e=document.createElement("div");e.className="explore-rot";e.textContent="Ou explore";c.parentNode.insertBefore(e,c.nextSibling);});}
if(window.MutationObserver)new MutationObserver(marca).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",marca);else marca();
})();
