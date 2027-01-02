/* Mesa das Raízes: mesa sistêmica em 3D para o constelador.
   As peças ficam sobre as raízes de uma grande árvore; os anéis das raízes marcam as gerações.
   Vistas (mesa, de cima, lateral), superfícies (raízes, céu estrelado, água), etapas da sessão,
   registro da imagem inicial e final, bonecos neutros com energias, nome, papel, geração, cor e marcas,
   ligações, sentimentos, falas, cartas, modelos prontos e gravação da sessão.
   Tudo fica no aparelho de quem usa. Elaborado por Thiago Cabral Rodrigues. */
import * as THREE from "three";
import {OrbitControls} from "/vendor/OrbitControls.js";

const app=document.getElementById("app");
const esc=s=>(s==null?"":String(s)).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const R=5;                       // raio da mesa
const ANEIS=[{k:"cliente",r:0,n:"você"},{k:"pais",r:2.2,n:"pais"},{k:"avos",r:3.3,n:"avós"},{k:"bisavos",r:4.35,n:"bisavós"}];
const GERACOES=[["bisavos","Bisavós"],["avos","Avós"],["pais","Pais e tios"],["cliente","Geração do cliente"],["filhos","Filhos"],["netos","Netos"]];
const RAIO_GER={bisavos:4.35,avos:3.3,pais:2.2,cliente:0.95,filhos:1.5,netos:1.9};
const PAPEIS=[["","sem papel"],["paciente","Paciente"],["representante","Representante"],["foco","Foco da questão"]];
const CENARIOS=[["raizes","raízes da árvore"],["fogo","roda do fogo"],["tear","tapete de tear"],["estrelas","céu estrelado"],["agua","água"]];
/* bonecos neutros: sem sexo; quem é fica no nome e no papel. Sessões antigas são convertidas. */
const ALIAS={homem:"adulto",mulher:"adulto",idoso:"adulto",idosa:"adulto",menino:"crianca",menina:"crianca"};
const PESSOAS=["adulto","crianca","bebe","naonascido","ancestrais"];
/* energia do boneco: expressão e postura, escolhida na condução */
const ENERGIAS=[["neutra","Neutra"],["calma","Calma"],["alegre","Sorrindo"],["triste","Triste"],["brava","Brava"],["medo","Com medo"],["cabisbaixa","Cabisbaixa"],["peso","Com peso"],["fechada","Fechada"],["aberta","Aberta"]];
const nomeEnergia=k=>(ENERGIAS.find(e=>e[0]===k)||["","Neutra"])[1];
function normaliza(p){if(ALIAS[p.tipo])p.tipo=ALIAS[p.tipo];if(!TIPOS[p.tipo])p.tipo="adulto";if(!p.energia)p.energia="neutra";return p;}
const PALETA=["#7fa3b0","#c98a7a","#c9a86a","#8fae8a","#9a8fc0","#c07a5a","#e0c9a0","#5d8fae","#d98aa8","#6f6a7d"];
const MARCAS=["falecido","excluído","esquecido","perda gestacional","adotado","segredo","doença grave","migrou","morte precoce","injustiça"];
const SENTIMENTOS=["medo","raiva","tristeza","culpa","vergonha","alívio","amor","saudade","gratidão","solidão","abandono","rejeição","peso","leveza","paz","confusão","ciúme","desprezo","compaixão","esperança","cansaço","pertencimento","respeito","força"];
const RECURSOS=["um lugar seguro","um ancestral que apoia","a força dos pais","a fé","o corpo","a natureza","um mestre","a criança interior","o humor","a coragem","a família escolhida","o trabalho que honra","o limite","o perdão","o tempo","a terra"];
const TIPOS={
  adulto:{n:"Adulto",h:1.5,c:0,p:1},crianca:{n:"Criança",h:1.0,c:7,p:1},bebe:{n:"Bebê",h:0.62,c:6,p:1},
  naonascido:{n:"Não nascido",h:0.7,c:6},ancestrais:{n:"Ancestrais",h:1.2,c:2},
  morte:{n:"Morte",h:1.6,c:9},dinheiro:{n:"Dinheiro",h:0.6,c:2},casa:{n:"Casa",h:0.9,c:5},
  trabalho:{n:"Trabalho",h:0.6,c:5},doenca:{n:"Doença ou sintoma",h:0.8,c:5},segredo:{n:"Segredo",h:0.6,c:9},
  destino:{n:"Destino",h:1.2,c:2},terra:{n:"Terra natal",h:0.9,c:3},tema:{n:"Tema ou objetivo",h:0.9,c:2}
};
const IMAGENS={
  ponte:["Ponte",'<path d="M6 40 Q32 14 58 40"/><path d="M6 40h52M12 40v-4M20 40v-9M28 40v-12M36 40v-12M44 40v-9M52 40v-4"/><path d="M8 50q6-3 12 0t12 0 12 0 12 0" class="a"/>'],
  portaf:["Porta fechada",'<path d="M18 56V24a14 14 0 0 1 28 0v32z" class="f"/><path d="M18 56V24a14 14 0 0 1 28 0v32"/><circle cx="40" cy="40" r="1.6"/><path d="M12 56h40"/>'],
  portaa:["Porta aberta",'<path d="M18 56V24a14 14 0 0 1 28 0v32" class="l"/><path d="M18 56V24a14 14 0 0 1 28 0v32"/><path d="M18 56V22l12 4v34z" class="f"/><path d="M12 56h40"/>'],
  janela:["Janela",'<rect x="20" y="18" width="24" height="28" class="l"/><rect x="20" y="18" width="24" height="28"/><path d="M32 18v28M20 32h24"/><path d="M20 18l-8 3v28l8-3M44 18l8 3v28l-8-3" class="f"/>'],
  raizes:["Raízes",'<path d="M28 8h8v22h-8z" class="f"/><path d="M28 8v22M36 8v22"/><path d="M30 30q-4 10-16 14M32 30q0 12-6 22M34 30q4 10 16 14M32 30q2 12 10 20M31 32q-10 4-20 2"/>'],
  arvore:["Árvore",'<circle cx="32" cy="24" r="16" class="f"/><circle cx="32" cy="24" r="16"/><path d="M30 38h4v18h-4z"/><path d="M20 56h24"/>'],
  ninho:["Ninho",'<ellipse cx="32" cy="40" rx="22" ry="9" class="f"/><path d="M10 40q22 18 44 0M12 38q20 8 40 0"/><ellipse cx="26" cy="34" rx="4" ry="5" class="l"/><ellipse cx="36" cy="33" rx="4" ry="5" class="l"/>'],
  muro:["Muro",'<rect x="8" y="22" width="48" height="30" class="f"/><path d="M8 22h48v30H8zM8 32h48M8 42h48M20 22v10M36 22v10M50 22v10M14 32v10M28 32v10M44 32v10M20 42v10M36 42v10M50 42v10"/>'],
  escada:["Escada",'<path d="M10 54h12v-10h10v-10h10v-10h12" /><path d="M10 54h44V24" class="f2"/>'],
  labirinto:["Labirinto",'<circle cx="32" cy="32" r="22"/><path d="M32 10v6M52 32h-6"/><circle cx="32" cy="32" r="15" stroke-dasharray="70 10"/><circle cx="32" cy="32" r="8" stroke-dasharray="30 8"/><circle cx="32" cy="32" r="2" class="f"/>'],
  peso:["Peso nas costas",'<circle cx="22" cy="18" r="5"/><path d="M22 24q8 10 4 22l-6 12M26 46l8 10M24 30l-6 10"/><circle cx="38" cy="26" r="11" class="f"/><circle cx="38" cy="26" r="11"/>'],
  mochila:["Mochila pesada",'<rect x="18" y="18" width="28" height="36" rx="8" class="f"/><rect x="18" y="18" width="28" height="36" rx="8"/><path d="M26 18q6-10 12 0M22 34h20v12H22z"/>'],
  farol:["Farol",'<path d="M26 54l4-34h4l4 34z" class="f"/><path d="M26 54l4-34h4l4 34zM24 20h16M32 12v8"/><path d="M40 16l14-4M40 18l14 2" class="a"/><path d="M14 56h36"/>'],
  semente:["Semente",'<ellipse cx="32" cy="46" rx="9" ry="6" class="f"/><ellipse cx="32" cy="46" rx="9" ry="6"/><path d="M32 40q0-14 10-18M32 34q-2-8-10-10"/><path d="M42 22q6 0 6 6-6 0-6-6zM22 24q-6 0-6 6 6 0 6-6z" class="l"/>'],
  rio:["Rio",'<path d="M8 20q12-6 24 0t24 0M8 32q12-6 24 0t24 0M8 44q12-6 24 0t24 0" class="a"/>'],
  chave:["Chave",'<circle cx="20" cy="32" r="9" class="l"/><circle cx="20" cy="32" r="9"/><path d="M29 32h26M48 32v7M54 32v5"/>'],
  sol:["Sol nascente",'<path d="M14 44a18 18 0 0 1 36 0" class="l"/><path d="M14 44a18 18 0 0 1 36 0M6 44h52M32 16v6M16 22l4 4M48 22l-4 4M10 34h5M49 34h5"/><path d="M14 52h36" class="a"/>'],
  caminho:["Caminho",'<path d="M26 12l-14 44M38 12l14 44" /><path d="M32 16v6M32 28v8M32 42v10" class="a"/>'],
  abraco:["Abraço",'<circle cx="25" cy="18" r="6" class="f"/><circle cx="39" cy="18" r="6" class="l"/><path d="M18 56V34q7-8 14 0v22M32 56V34q7-8 14 0v22"/><path d="M18 38q14 8 28 0"/>'],
  coracao:["Coração ferido",'<path d="M32 52S10 38 10 24a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 14-22 28-22 28z" class="f"/><path d="M32 52S10 38 10 24a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 14-22 28-22 28z"/><path d="M32 21l-4 9 6 5-4 8"/>']
};
const MODELOS=[
  {n:"Campo livre",d:"começa sem peças",p:[]},
  {n:"Família de origem",d:"o pai, a mãe e o cliente",p:[["homem","Pai","pais"],["mulher","Mãe","pais"],["homem","Cliente","cliente","paciente"]]},
  {n:"Três gerações",d:"os quatro avós, os pais e o cliente",p:[["idoso","Avô paterno","avos"],["idosa","Avó paterna","avos"],["idoso","Avô materno","avos"],["idosa","Avó materna","avos"],["homem","Pai","pais"],["mulher","Mãe","pais"],["mulher","Cliente","cliente","paciente"]]},
  {n:"Casal",d:"o cliente e o par",p:[["mulher","Cliente","cliente","paciente"],["homem","Par","cliente"]]},
  {n:"Pais e filhos",d:"o pai, a mãe e dois filhos",p:[["homem","Pai","pais"],["mulher","Mãe","pais"],["menino","1º filho","filhos"],["menina","2º filho","filhos"]]},
  {n:"Sintoma ou tema",d:"o cliente, o sintoma e o excluído",p:[["mulher","Cliente","cliente","paciente"],["doenca","Sintoma","cliente","foco"],["homem","Excluído","avos"]]},
  {n:"Dinheiro e prosperidade",d:"o cliente, o dinheiro, o pai e a mãe",p:[["homem","Cliente","cliente","paciente"],["dinheiro","Dinheiro","cliente","foco"],["homem","Pai","pais"],["mulher","Mãe","pais"]]},
  {n:"Organizacional",d:"a liderança, o colaborador, a organização e o cliente",p:[["homem","Liderança","pais"],["mulher","Colaborador","cliente"],["casa","Organização","pais","foco"],["homem","Cliente","cliente","paciente"]]},
  {n:"Movimento aos pais",d:"o cliente diante da mãe e do pai",p:[["mulher","Cliente","cliente","paciente"],["mulher","Mãe","pais"],["homem","Pai","pais"]]}
];
const ETAPAS=["Montar a cena","Conduzir","Encerrar"];
const LIGTIPOS={vinculo:["vínculo","#e8c36a"],tensao:["tensão","#e0645a"],distancia:["distância","#8d93a6"],olhar:["olhar","#7fc4e0"]};

/* ---------- acesso ---------- */
const API_URL="/api/oraculo";
function getCode(){try{return localStorage.getItem("const_code")||"";}catch(e){return "";}}
function setCode(c){try{localStorage.setItem("const_code",c);}catch(e){}}
function porta(){
  app.innerHTML=`<div class="porta"><h1>Mesa das Raízes</h1><p class="mut small">A mesa sistêmica em 3D para quem conduz a constelação. Entre com o mesmo código da Mesa do Constelador.</p>
  <label class="lab">Código de acesso</label><input class="campo" id="code" placeholder="código"><button class="btn" id="go">Entrar</button><div id="acerr"></div>
  <a class="btn ghost" style="text-align:center;text-decoration:none" href="/mesa.html">Voltar à Mesa do Constelador</a></div>`;
  const go=$("go");
  go.onclick=async()=>{const inp=$("code"),c=inp.value.trim();if(!c){inp.focus();return;}go.disabled=true;go.textContent="verificando...";
    const falha=m=>{$("acerr").innerHTML=`<div class="err">${m}</div>`;go.disabled=false;go.textContent="Entrar";};
    try{const r=await fetch(API_URL,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({code:c,check:true})});
      if(r.status===401)return falha("Código inválido.");if(!r.ok)return falha("Não foi possível verificar agora. Tente de novo em instantes.");
      setCode(c);inicia();}catch(e){falha("Sem conexão. Confira a internet e tente de novo.");}};
}

/* ---------- sessões no aparelho ---------- */
const CHAVE="mesa_raizes_v1";
function lerTudo(){let t;try{t=JSON.parse(localStorage.getItem(CHAVE)||"null")||{atual:null,lista:{}};}catch(e){t={atual:null,lista:{}};}
  Object.values(t.lista||{}).forEach(x=>(x.pecas||[]).forEach(normaliza));return t;}
function novaSessao(){const d=new Date();return {id:"s"+Date.now().toString(36),caso:"Novo caso",data:d.toISOString(),etapa:0,fundo:"raizes",pecas:[],lig:[],imgs:{},notas:"",seq:0};}
let TUDO=lerTudo(),SES=null;
function gravaTudo(){TUDO.lista[SES.id]=SES;TUDO.atual=SES.id;
  for(let tent=0;tent<6;tent++){try{localStorage.setItem(CHAVE,JSON.stringify(TUDO));return true;}
    catch(e){const ids=Object.keys(TUDO.lista).filter(k=>k!==SES.id).sort((a,b)=>(TUDO.lista[a].data<TUDO.lista[b].data?-1:1));
      const alvo=ids.find(k=>TUDO.lista[k].imgs&&Object.keys(TUDO.lista[k].imgs).length);if(alvo){TUDO.lista[alvo].imgs={};continue;}
      if(ids.length){delete TUDO.lista[ids[0]];continue;}return false;}}return false;}
let tSalva=null;
function salva(){if(REPLAY)return;guardaPasso();const s=$("salvo");if(s)s.textContent="salvando";clearTimeout(tSalva);tSalva=setTimeout(()=>{const ok=gravaTudo();const s2=$("salvo");if(s2)s2.textContent=ok?"✓ salvo":"sem espaço";},400);}

/* ---------- desfazer ---------- */
let PASSADO=[],FUTURO=[];
let OLHO=null,REPLAY=null;   // ver daqui e repetir os movimentos
const foto=()=>JSON.stringify({pecas:SES.pecas,lig:SES.lig});
function marca(){PASSADO.push(foto());if(PASSADO.length>80)PASSADO.shift();FUTURO=[];botoesHist();}
function aplica(j){const o=JSON.parse(j);SES.pecas=o.pecas;SES.lig=o.lig;if(!SES.pecas.find(p=>p.id===SEL))SEL=null;sincroniza();painel();salva();}
function desfaz(){if(!PASSADO.length)return;FUTURO.push(foto());aplica(PASSADO.pop());botoesHist();}
function refaz(){if(!FUTURO.length)return;PASSADO.push(foto());aplica(FUTURO.pop());botoesHist();}
function botoesHist(){const a=$("bUndo");if(a)a.disabled=!PASSADO.length;}
function menu(){const m=modal(`<div class="cab"><h2>Menu</h2><button class="btn ghost min" data-x>Fechar</button></div>
  <div class="menu">
    <button data-a="refaz"${FUTURO.length?"":" disabled"}>↷ Refazer</button>
    <button data-a="marco">⚑ Marcar este momento</button>
    <button data-a="repete"${SES&&(SES.passos||[]).length>1?"":" disabled"}>▶ Repetir os movimentos da sessão</button>
    <button data-a="grava">${rec?"■ Parar a gravação":"● Gravar a sessão em vídeo"}</button>
    <button data-a="ficha">✎ Ficha do cliente</button>
    <button data-a="timbre">❖ Meu timbre (cabeçalho do PDF)</button>
    <button data-a="sess">☰ Sessões salvas e nova sessão</button>
    <button data-a="guia">? Passo a passo</button>
    <button data-a="ajuda">Tudo o que a mesa faz</button></div>`);
  m.querySelector(".menu").onclick=e=>{const b=e.target.closest("[data-a]");if(!b||b.disabled)return;m.remove();
    ({refaz,marco:marcaMomento,repete:repetir,ficha,timbre,grava:gravar,sess:sessoes,guia:()=>guia(0),ajuda})[b.dataset.a]();};}
/* passo a passo do primeiro uso: três telas curtas */
const GUIA=[["Monte a cena","Toque em Pessoas ou Elementos e escolha uma peça: ela entra na mesa. Arraste com o dedo para o lugar e use Girar ou Olhar para mostrar para onde olha. Para começar mais rápido, use um modelo pronto. Quando o cliente disser \"é assim\", registre a imagem inicial."],
  ["Conduza","Toque numa peça para ver o nome e as ações. Energia mostra como ela está (calma, brava, triste...). Sente e Fala guardam o que o representante diz; Ligar mostra vínculos e tensões; Carta oferece uma imagem ou um recurso."],
  ["Encerre","Registre a imagem final, anote o que fica e baixe o resumo em PDF. O botão Ver troca o cenário e mostra os nomes de todos ou os anéis das gerações. Tudo fica salvo neste aparelho."]];
function guia(i){document.querySelectorAll(".modal.guia").forEach(x=>x.remove());const g=GUIA[i];
  const m=modal(`<div class="passo"><span class="num">${i+1} de 3</span><h2>${g[0]}</h2><p>${g[1]}</p>
    <div class="pontos">${GUIA.map((_,j)=>`<i class="${j===i?"on":""}"></i>`).join("")}</div>
    <div class="botoes"><button class="btn ghost min" data-x>${i<2?"Pular":"Fechar"}</button>${i<2?`<button class="btn min" id="gProx">Próximo</button>`:`<button class="btn min" data-x>Começar</button>`}</div></div>`);
  m.classList.add("guia");try{localStorage.setItem("mesa_raizes_guia","1");}catch(e){}
  const p=m.querySelector("#gProx");if(p)p.onclick=()=>guia(i+1);}

/* ---------- ícones da biblioteca ---------- */
function iconeTipo(k){const t=TIPOS[k],c=PALETA[t.c],s=t.h/1.55;
  if(t.p){const hy=40-30*s,hr=4.5*Math.max(.7,s);const corpo=t.f?`<path d="M20 ${hy+hr*2} L12 46 H28 Z" fill="${c}"/>`:`<rect x="14" y="${hy+hr*2}" width="12" height="${46-hy-hr*2}" rx="4" fill="${c}"/>`;
    return `<svg viewBox="0 0 40 50"><ellipse cx="20" cy="47" rx="11" ry="2.5" fill="#000" opacity=".4"/>${corpo}<circle cx="20" cy="${hy+hr}" r="${hr}" fill="${t.v?"#cfc8bb":"#e8d6bd"}"/></svg>`;}
  const m={naonascido:`<circle cx="20" cy="26" r="11" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="20" cy="26" r="5" fill="${c}" opacity=".7"/>`,
    ancestrais:`<circle cx="11" cy="20" r="4" fill="#cfc8bb"/><circle cx="29" cy="20" r="4" fill="#cfc8bb"/><circle cx="20" cy="16" r="4.5" fill="#cfc8bb"/><path d="M5 44v-14q6-6 12 0v14zM23 44v-14q6-6 12 0v14z" fill="${c}"/><path d="M13 44V27q7-7 14 0v17z" fill="${c}" opacity=".85"/>`,
    morte:`<path d="M10 46 L16 18 Q20 8 24 18 L30 46Z" fill="#2a2630" stroke="#6f6a7d"/><circle cx="20" cy="20" r="4" fill="#0e0c12"/>`,
    dinheiro:`<ellipse cx="20" cy="40" rx="12" ry="4" fill="#a8842e"/><ellipse cx="20" cy="34" rx="12" ry="4" fill="#c9a24a"/><ellipse cx="20" cy="28" rx="12" ry="4" fill="#e8c36a"/>`,
    casa:`<path d="M8 24 L20 12 L32 24Z" fill="#8a5a3a"/><rect x="11" y="24" width="18" height="20" fill="${c}"/><rect x="18" y="33" width="5" height="11" fill="#3a2718"/>`,
    trabalho:`<rect x="8" y="22" width="24" height="18" rx="3" fill="${c}"/><path d="M15 22v-4h10v4" fill="none" stroke="${c}" stroke-width="2"/>`,
    doenca:`<circle cx="20" cy="28" r="8" fill="#a8483f"/><path d="M20 14v5M20 37v5M6 28h5M29 28h5M10 18l4 4M30 18l-4 4M10 38l4-4M30 38l-4-4" stroke="#d26a5c" stroke-width="2"/>`,
    segredo:`<rect x="9" y="24" width="22" height="16" rx="2" fill="#3a3346"/><path d="M14 24v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#8d86a0" stroke-width="2"/><circle cx="20" cy="32" r="2" fill="#e8c36a"/>`,
    destino:`<path d="M20 8l4 12h12l-10 7 4 12-10-7-10 7 4-12-10-7h12z" fill="#e8c36a"/>`,
    terra:`<circle cx="20" cy="28" r="12" fill="#4f7a8c"/><path d="M12 22q6 2 6 8t6 4M24 18q4 4 8 4" fill="none" stroke="#8fae8a" stroke-width="3"/>`,
    tema:`<circle cx="20" cy="28" r="12" fill="none" stroke="${c}" stroke-width="2"/><circle cx="20" cy="28" r="6" fill="none" stroke="${c}" stroke-width="2"/><circle cx="20" cy="28" r="2" fill="${c}"/>`};
  return `<svg viewBox="0 0 40 50">${m[k]||""}</svg>`;}
function svgCarta(k){return `<svg viewBox="0 0 64 64" fill="none" stroke="#8a5a32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><style>.f{fill:#e7b3a3}.l{fill:#f6d98e}.a{stroke:#6fa0b8}.f2{stroke:#c9a86a;opacity:.4}</style>${IMAGENS[k][1]}</svg>`;}

/* ---------- estado da tela ---------- */
let SEL=null,MODO=null,LIGTIPO="vinculo",VISTA="mesa",ABA="p";
const peca=id=>SES.pecas.find(p=>p.id===id);
const nomePeca=p=>p?(p.nome||TIPOS[p.tipo].n):"";

function inicia(){
  const t=lerTudo();TUDO=t;SES=(t.atual&&t.lista[t.atual])||novaSessao();
  layout();cena();sincroniza();painel();botoesHist();
  let visto=null;try{visto=localStorage.getItem("mesa_raizes_guia");}catch(e){}if(!visto)setTimeout(()=>guia(0),600);
}
function layout(){
  app.innerHTML=`
  <div class="topo">
    <div class="caso"><input id="caso" value="${esc(SES.caso)}" aria-label="Nome do caso"><small id="dataCaso"></small></div>
    <div class="etapas" id="etapas">${ETAPAS.map((e,i)=>`<button class="etapa" data-e="${i}"><b>${i+1}</b>${e}</button>`).join("")}</div>
    <div class="acoes"><span class="salvo" id="salvo">✓ salvo</span>
      <button class="tx" id="bUndo">↶ Desfazer</button>
      <button class="ib" id="bAjuda" title="Passo a passo" aria-label="Passo a passo">?</button>
      <button class="tx" id="bMenu" aria-haspopup="true">☰ Menu</button></div>
  </div>
  <div class="dica" id="dica"></div>
  <div class="grade">
    <div class="lado esq"><div class="abas" id="abasPecas"><button class="aba on" data-a="p">Pessoas</button><button class="aba" data-a="e">Elementos</button></div>
      <div class="pecas" id="pecas"></div>
      <button class="btn ghost" id="bModelo">Começar por um modelo pronto</button>
      <button class="btn ghost" id="bCartas">Cartas</button></div>
    <div class="centro"><div class="palco" id="palco">
      <div class="carregando" id="carregando">preparando a mesa...</div>
      <div class="vistas">${[["mesa","Mesa"],["cima","De cima"],["lateral","Lateral"]].map(v=>`<button class="vb" data-v="${v[0]}">${v[1]}</button>`).join("")}</div>
      <div class="fundo"><button class="tg" id="bVer">◐ Ver</button><button class="gota" id="gota" style="display:none">Soltar na água</button></div>
      <div class="rec-ind" id="recInd">● gravando</div>
      <div class="vazio" id="vazio">Toque numa peça ao lado para colocá-la sobre as raízes, ou comece por um modelo pronto.</div>
      <div class="aviso" id="aviso"></div>
      <div class="barra" id="barra"></div>
    </div></div>
    <div class="lado dir" id="painel"></div>
  </div>`;
  $("dataCaso").textContent="Constelação · "+new Date(SES.data).toLocaleDateString("pt-BR",{day:"numeric",month:"short",year:"numeric"});
  $("caso").oninput=e=>{SES.caso=e.target.value.slice(0,80);salva();};
  $("etapas").onclick=e=>{const b=e.target.closest(".etapa");if(!b)return;SES.etapa=+b.dataset.e;salva();etapaUI();painel();destaca();barra();};
  $("bUndo").onclick=desfaz;$("bAjuda").onclick=()=>guia(0);$("bMenu").onclick=menu;$("recInd").onclick=()=>{if(rec)rec.stop();};
  $("abasPecas").onclick=e=>{const b=e.target.closest(".aba");if(!b)return;ABA=b.dataset.a;document.querySelectorAll("#abasPecas .aba").forEach(x=>x.classList.toggle("on",x===b));biblioteca();};
  $("bModelo").onclick=modelos;$("bCartas").onclick=()=>cartas(SEL);
  document.querySelector(".vistas").onclick=e=>{const b=e.target.closest(".vb");if(b)vista(b.dataset.v);};
  $("bVer").onclick=ver;
  $("gota").onclick=()=>gota();

  biblioteca();etapaUI();
}
function biblioteca(){const box=$("pecas");if(!box)return;
  const ks=Object.keys(TIPOS).filter(k=>ABA==="p"?PESSOAS.includes(k):!PESSOAS.includes(k));
  box.innerHTML=ks.map(k=>`<button class="peca" data-t="${k}">${iconeTipo(k)}<span>${esc(TIPOS[k].n)}</span></button>`).join("");
  box.onclick=e=>{const b=e.target.closest(".peca");if(b)adiciona(b.dataset.t);};}
function etapaUI(){document.querySelectorAll(".etapa").forEach(b=>b.classList.toggle("on",+b.dataset.e===SES.etapa));
  const n=SES.pecas.length,d=$("dica");
  if(SES.etapa===0)d.innerHTML=`<span><b>A cena está tomando forma.</b> ${n} ${n===1?"peça":"peças"} na mesa. Ajuste as distâncias e para onde cada um olha. Quando o cliente disser "é assim", registre a imagem inicial.</span><button class="btn min" id="bIni">${SES.imgs.inicial?"Registrar de novo a imagem inicial":"Registrar a imagem inicial"}</button>`;
  else if(SES.etapa===1)d.innerHTML=`<span><b>Conduzir.</b> Toque numa peça para registrar o que ela sente e o que fala, ligar relações e oferecer uma carta. Mova as peças conforme os movimentos do campo.</span>`;
  else d.innerHTML=`<span><b>Encerrar.</b> Registre a imagem final, anote o que fica e baixe o resumo da sessão.</span><button class="btn min" id="bFim">${SES.imgs.final?"Registrar de novo a imagem final":"Registrar a imagem final"}</button>`;
  const bi=$("bIni");if(bi)bi.onclick=()=>registra("inicial");const bf=$("bFim");if(bf)bf.onclick=()=>registra("final");
  const v=$("vazio");if(v)v.style.display=n?"none":"flex";}
function aviso(t,ms){const a=$("aviso");if(!a)return;a.textContent=t;a.style.display=t?"block":"none";clearTimeout(aviso.t);if(t&&ms)aviso.t=setTimeout(()=>{a.style.display="none";},ms);}

/* ---------- peças ---------- */
function lugarLivre(ger){const r=RAIO_GER[ger]||2.2;const ocup=SES.pecas;const a0=(ger==="filhos"||ger==="netos")?0:Math.PI;
  const ok=(x,z)=>ocup.every(p=>Math.hypot(p.x-x,p.z-z)>0.95);
  if(r<1.2){for(const [x,z] of [[0,0],[0,1.1],[-1,0.6],[1,0.6],[-1,-0.6],[1,-0.6]])if(ok(x,z))return [x,z];}
  for(let k=0;k<40;k++){const a=a0+(k%2?1:-1)*Math.ceil(k/2)*0.34;const x=r*Math.sin(a),z=r*Math.cos(a);if(ok(x,z))return [x,z];}
  return [(Math.random()-.5)*2,(Math.random()-.5)*2];}
function cria(tipo,nome,ger,papel){tipo=ALIAS[tipo]||tipo;const t=TIPOS[tipo];const g=ger||(t.p?(t.h<1.1?"filhos":"pais"):"cliente");
  const [x,z]=lugarLivre(g);
  return {id:++SES.seq,tipo,nome:nome||"",papel:papel||"",ger:g,cor:t.p&&tipo!=="bebe"?(SES.seq+1)%PALETA.length:t.c,energia:"neutra",marcas:[],x,z,rot:Math.hypot(x,z)>1.2?Math.atan2(-x,-z):0,sente:[],senteTxt:"",fala:"",carta:null,nota:""};}
function adiciona(tipo){marca();const p=cria(tipo);SES.pecas.push(p);SEL=p.id;sincroniza();painel();salva();etapaUI();}
function remove(id){marca();SES.pecas=SES.pecas.filter(p=>p.id!==id);SES.lig=SES.lig.filter(l=>l.a!==id&&l.b!==id);if(SEL===id)SEL=null;sincroniza();painel();salva();etapaUI();}
function duplica(id){const o=peca(id);if(!o)return;marca();const p=JSON.parse(JSON.stringify(o));p.id=++SES.seq;p.x=clamp(o.x+0.9,-R+.4,R-.4);p.z=clamp(o.z+0.3,-R+.4,R-.4);SES.pecas.push(p);SEL=p.id;sincroniza();painel();salva();etapaUI();}
function muda(fn){const p=peca(SEL);if(!p)return;marca();fn(p);atualizaPeca(p);painel();salva();}

/* ---------- painel lateral ---------- */
function painel(){const box=$("painel");if(!box)return;barra();
  if(SES.etapa===2&&!SEL)return painelFim(box);
  const p=peca(SEL);
  if(!p){box.innerHTML=`<h3>Na mesa</h3>${SES.pecas.length?SES.pecas.map(q=>`<div class="lig" style="cursor:pointer" data-s="${q.id}"><span>${esc(nomePeca(q))}${q.papel==="paciente"?' <span class="mut small">paciente</span>':""}</span><span class="mut small">${esc((GERACOES.find(g=>g[0]===q.ger)||[0,""])[1])}</span></div>`).join(""):`<p class="mut small">Nenhuma peça ainda.</p>`}
    ${SES.lig.length?`<h3 style="margin-top:14px">Ligações</h3>`+SES.lig.map((l,i)=>`<div class="lig"><span>${esc(nomePeca(peca(l.a)))} · ${LIGTIPOS[l.t][0]} · ${esc(nomePeca(peca(l.b)))}</span><button data-l="${i}" aria-label="Apagar ligação">✕</button></div>`).join(""):""}
    <p class="mut small" style="margin-top:12px">Toque numa peça na mesa para editar. Arraste para mover; gire a mesa com um dedo fora das peças e aproxime com dois.</p>`;
    box.querySelectorAll("[data-s]").forEach(n=>n.onclick=()=>{SEL=+n.dataset.s;destaca();painel();});
    box.querySelectorAll("[data-l]").forEach(n=>n.onclick=()=>{marca();SES.lig.splice(+n.dataset.l,1);ligacoes();painel();salva();});return;}
  const t=TIPOS[p.tipo];
  const reg=[p.energia&&p.energia!=="neutra"?"energia: "+nomeEnergia(p.energia).toLowerCase():"",p.sente.length||p.senteTxt?"sente "+p.sente.concat(p.senteTxt?[p.senteTxt]:[]).join(", "):"",p.fala?"fala “"+p.fala+"”":"",p.carta?"carta: "+nomeCarta(p.carta):""].filter(Boolean);
  box.innerHTML=`<h3>${esc(t.n)}</h3>
    <label class="lab">Nome</label><input class="campo" id="pNome" value="${esc(p.nome)}" placeholder="ex.: Marina, o pai, o sintoma" maxlength="40">
    <label class="lab">Papel</label><select class="campo" id="pPapel">${PAPEIS.map(o=>`<option value="${o[0]}"${p.papel===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select>
    ${reg.length?`<p class="small" style="margin:10px 0 0">${esc(reg.join("; "))}</p>`:""}
    <details class="mais"${painel.aberto?" open":""}><summary>Mais detalhes</summary>
    <label class="lab">Geração</label><div class="chips" id="pGer">${GERACOES.map(g=>`<button class="chip${p.ger===g[0]?" on":""}" data-g="${g[0]}">${g[1]}</button>`).join("")}</div>
    <button class="btn ghost" id="pAnel" style="margin-top:8px">Levar para o anel da geração</button>
    <label class="lab">Forma</label><select class="campo" id="pTipo">${Object.keys(TIPOS).map(k=>`<option value="${k}"${p.tipo===k?" selected":""}>${esc(TIPOS[k].n)}</option>`).join("")}</select>
    <label class="lab">Cor</label><div class="cores" id="pCor">${PALETA.map((c,i)=>`<button class="cor${p.cor===i?" on":""}" data-c="${i}" style="background:${c}" aria-label="cor ${i+1}"></button>`).join("")}</div>
    <label class="lab">Marcas</label><div class="chips" id="pMar">${MARCAS.map(m=>`<button class="chip${p.marcas.includes(m)?" on":""}" data-m="${esc(m)}">${esc(m)}</button>`).join("")}</div>
    <label class="lab">Nota sua</label><textarea class="campo" id="pNota" placeholder="só para você">${esc(p.nota)}</textarea></details>
    <button class="btn ghost" id="pFecha">Fechar</button>`;
  box.querySelector("details.mais").ontoggle=e=>{painel.aberto=e.target.open;};
  $("pNome").oninput=e=>{p.nome=e.target.value.slice(0,40);atualizaPeca(p);salva();};
  $("pNome").onfocus=()=>marca();
  $("pPapel").onchange=e=>muda(q=>{q.papel=e.target.value;});
  $("pTipo").onchange=e=>muda(q=>{q.tipo=e.target.value;});
  $("pGer").onclick=e=>{const b=e.target.closest("[data-g]");if(b)muda(q=>{q.ger=b.dataset.g;});};
  $("pAnel").onclick=()=>{piscaAneis();muda(q=>{const r=RAIO_GER[q.ger]||2.2;let a=Math.atan2(q.x,q.z);if(!isFinite(a)||(q.x===0&&q.z===0))a=0;q.x=r*Math.sin(a);q.z=r*Math.cos(a);ligacoes();});};
  $("pCor").onclick=e=>{const b=e.target.closest("[data-c]");if(b)muda(q=>{q.cor=+b.dataset.c;});};
  $("pMar").onclick=e=>{const b=e.target.closest("[data-m]");if(b)muda(q=>{const m=b.dataset.m;q.marcas=q.marcas.includes(m)?q.marcas.filter(x=>x!==m):q.marcas.concat([m]);});};
  $("pNota").oninput=e=>{p.nota=e.target.value;salva();};
  $("pFecha").onclick=()=>{SEL=null;destaca();painel();};}
function painelFim(box){const im=SES.imgs;
  const linhas=SES.pecas.map(p=>{const partes=[];if(p.energia&&p.energia!=="neutra")partes.push("energia "+nomeEnergia(p.energia).toLowerCase());if(p.sente.length||p.senteTxt)partes.push("sente "+p.sente.concat(p.senteTxt?[p.senteTxt]:[]).join(", "));if(p.fala)partes.push("fala “"+p.fala+"”");if(p.carta)partes.push("carta: "+nomeCarta(p.carta));
    return `<p><b style="color:var(--gold2);font-weight:normal">${esc(nomePeca(p))}</b>${partes.length?": "+esc(partes.join("; ")):""}</p>`;}).join("");
  box.innerHTML=`<h3>Encerramento</h3><div class="fotos">${["inicial","final"].map(k=>`<figure>${im[k]?`<img src="${im[k].u}" alt="imagem ${k}">`:'<div class="mut small" style="padding:20px 6px;text-align:center">ainda não registrada</div>'}<figcaption>Imagem ${k}${im[k]?" · "+new Date(im[k].t).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):""}</figcaption></figure>`).join("")}</div>
    <div class="resumo" style="margin-top:10px">${linhas||'<p class="mut small">Nenhuma peça na mesa.</p>'}${SES.lig.length?`<p class="mut small" style="margin-top:6px">Ligações: ${esc(SES.lig.map(l=>nomePeca(peca(l.a))+" e "+nomePeca(peca(l.b))+" ("+LIGTIPOS[l.t][0]+")").join("; "))}</p>`:""}</div>
    <label class="lab">O que fica desta sessão</label><textarea class="campo" id="notas" placeholder="anotações suas">${esc(SES.notas)}</textarea>
    <button class="btn" id="bPdf">Baixar o resumo (PDF)</button><button class="btn ghost" id="bNova">Nova sessão</button>`;
  $("notas").oninput=e=>{SES.notas=e.target.value;salva();};$("bPdf").onclick=pdf;
  $("bNova").onclick=()=>{if(!confirm("Começar uma nova sessão? Esta fica salva em Sessões."))return;gravaTudo();SES=novaSessao();abreSessao();};}

/* ---------- barra da peça selecionada ---------- */
function barra(){const b=$("barra");if(!b)return;const p=peca(SEL);if(!p){b.style.display="none";return;}
  const bt=(id,i,t,cl)=>`<button id="${id}" class="${cl||""}"><i>${i}</i>${t}</button>`;
  b.innerHTML=bt("tMo","✥","Mover",MODO==="mover"?"on":"")+bt("tGi","⟳","Girar")+bt("tOl","◉","Olhar para",MODO==="olhar"?"on":"")+bt("tLi","⌇","Ligar",MODO==="ligar"?"on":"")
    +(SES.etapa>=1?bt("tEn","☺","Energia"):"")+bt("tVd","◎","Ver daqui")+bt("tSe","♡","Sente")+bt("tFa","❝","Fala")+bt("tCa","▭","Carta")+bt("tMa","⋯","Mais");
  b.style.display="flex";
  $("tMo").onclick=()=>{MODO=MODO==="mover"?null:"mover";aviso(MODO?"Toque no lugar da mesa para onde a peça vai. Você também pode arrastá-la com o dedo.":"");barra();};
  $("tGi").onclick=()=>muda(q=>{q.rot-=Math.PI/4;});
  $("tOl").onclick=()=>{MODO=MODO==="olhar"?null:"olhar";aviso(MODO?"Toque na peça ou no ponto para onde ela olha":"");barra();};
  $("tLi").onclick=()=>{if(MODO==="ligar"){MODO=null;aviso("");barra();return;}escolheLig();};
  if($("tEn"))$("tEn").onclick=energia;
  $("tVd").onclick=()=>olharDa(SEL);$("tSe").onclick=sente;$("tFa").onclick=fala;$("tCa").onclick=()=>cartas(SEL);
  $("tMa").onclick=()=>{const m=modal(`<div class="cab"><h2>${esc(nomePeca(p))}</h2><button class="btn ghost min" data-x>Fechar</button></div><div class="menu"><button data-a="gl">⟲ Girar para o outro lado</button><button data-a="du">⧉ Duplicar a peça</button><button data-a="ap" class="del">✕ Tirar da mesa</button></div>`);
    m.querySelector(".menu").onclick=e=>{const k=e.target.closest("[data-a]");if(!k)return;m.remove();if(k.dataset.a==="gl")muda(q=>{q.rot+=Math.PI/4;});else if(k.dataset.a==="du")duplica(SEL);else if(confirm("Tirar "+nomePeca(p)+" da mesa?"))remove(p.id);};};}
function energia(){const p=peca(SEL);if(!p)return;
  const m=modal(`<div class="cab"><h2>Como ${esc(nomePeca(p))} está</h2><button class="btn ghost min" data-x>Fechar</button></div>
    <p class="mut small">A energia muda o rosto e a postura do boneco. Escolha o que o representante mostra.</p>
    <div class="energias" id="eGrade">${ENERGIAS.map(e=>`<button class="en${(p.energia||"neutra")===e[0]?" on":""}" data-e="${e[0]}"><img alt="" src="${rostoCanvas(e[0]).toDataURL()}"><span>${e[1]}</span></button>`).join("")}</div>`);
  m.querySelector("#eGrade").onclick=e=>{const b=e.target.closest("[data-e]");if(!b)return;muda(q=>{q.energia=b.dataset.e;});m.remove();};}
function escolheLig(){const m=modal(`<div class="cab"><h2>Ligar ${esc(nomePeca(peca(SEL)))}</h2><button class="btn ghost min" data-x>Fechar</button></div>
  <p class="mut small">Escolha o tipo de ligação e depois toque na outra peça na mesa.</p><div class="chips">${Object.keys(LIGTIPOS).map(k=>`<button class="chip" data-k="${k}" style="border-color:${LIGTIPOS[k][1]}">${LIGTIPOS[k][0]}</button>`).join("")}</div>`);
  m.querySelector(".chips").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;LIGTIPO=b.dataset.k;MODO="ligar";m.remove();aviso("Toque na outra peça para ligar ("+LIGTIPOS[LIGTIPO][0]+")");barra();};}
function sente(){const p=peca(SEL);if(!p)return;let esc2=p.sente.slice();
  const m=modal(`<div class="cab"><h2>O que ${esc(nomePeca(p))} sente</h2><button class="btn ghost min" data-x>Fechar</button></div>
    <div class="chips" id="sChips" style="margin:10px 0">${SENTIMENTOS.map(s=>`<button class="chip${esc2.includes(s)?" on":""}" data-s="${s}">${s}</button>`).join("")}</div>
    <label class="lab">Nas palavras do representante</label><input class="campo" id="sTxt" maxlength="80" value="${esc(p.senteTxt)}" placeholder="ex.: um aperto no peito"><button class="btn" id="sOk">Registrar</button>`);
  $("sChips").onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;const s=b.dataset.s;esc2=esc2.includes(s)?esc2.filter(x=>x!==s):esc2.concat([s]);b.classList.toggle("on");};
  $("sOk").onclick=()=>{muda(q=>{q.sente=esc2;q.senteTxt=$("sTxt").value.trim().slice(0,80);});m.remove();};}
function fala(){const p=peca(SEL);if(!p)return;
  const m=modal(`<div class="cab"><h2>O que ${esc(nomePeca(p))} fala</h2><button class="btn ghost min" data-x>Fechar</button></div>
    <p class="mut small">A frase aparece num balão sobre a peça. Deixe em branco para tirar.</p><textarea class="campo" id="fTxt" maxlength="160" placeholder="ex.: Eu também pertenço">${esc(p.fala)}</textarea><button class="btn" id="fOk">Registrar</button>`);
  $("fOk").onclick=()=>{muda(q=>{q.fala=$("fTxt").value.trim().slice(0,160);});m.remove();};}

/* ---------- janelas ---------- */
function modal(html){const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="caixa" role="dialog">${html}</div>`;
  m.addEventListener("click",e=>{if(e.target===m||e.target.closest("[data-x]"))m.remove();});document.body.appendChild(m);return m;}
function nomeCarta(c){if(!c)return "";if(c.g==="img")return (IMAGENS[c.k]||["?"])[0];return c.k;}
function cartas(alvo){let aba="img";
  const m=modal(`<div class="cab"><div><span class="mut small">CARTAS</span><h2>Escolha uma carta</h2></div><button class="btn ghost min" data-x>Fechar</button></div>
    <div class="cab" style="margin-top:6px"><div class="abas" id="cAbas"><button class="chip on" data-a="img">Imagens ${Object.keys(IMAGENS).length}</button><button class="chip" data-a="sent">Sentimentos ${SENTIMENTOS.length}</button><button class="chip" data-a="rec">Recursos ${RECURSOS.length}</button></div>
    <label class="small mut">Para <select class="campo" id="cPara" style="width:auto;display:inline-block">${SES.pecas.length?SES.pecas.map(p=>`<option value="${p.id}"${p.id===alvo?" selected":""}>${esc(nomePeca(p))}</option>`).join(""):'<option value="">nenhuma peça na mesa</option>'}</select></label></div>
    <p class="mut small" id="cTxt">Imagens simbólicas para o cliente dizer sem precisar explicar.</p><div class="cartas" id="cGrade"></div>
    <button class="btn ghost" id="cTira" style="display:none">Tirar a carta desta peça</button>`);
  const pinta=()=>{const para=peca(+$("cPara").value);const at=para&&para.carta;
    $("cTxt").textContent=aba==="img"?"Imagens simbólicas para o cliente dizer sem precisar explicar.":aba==="sent"?"Sentimentos para nomear o que está no campo.":"Recursos para fortalecer quem precisa.";
    $("cGrade").innerHTML=aba==="img"?Object.keys(IMAGENS).map(k=>`<button class="carta${at&&at.g==="img"&&at.k===k?" on":""}" data-k="${k}">${svgCarta(k)}<span>${IMAGENS[k][0]}</span></button>`).join("")
      :(aba==="sent"?SENTIMENTOS:RECURSOS).map(k=>`<button class="carta txt${at&&at.g===aba&&at.k===k?" on":""}" data-k="${esc(k)}">${esc(k)}</button>`).join("");
    $("cTira").style.display=at?"block":"none";};
  $("cAbas").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;aba=b.dataset.a;m.querySelectorAll("#cAbas .chip").forEach(x=>x.classList.toggle("on",x===b));pinta();};
  $("cPara").onchange=pinta;
  $("cGrade").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;const p=peca(+$("cPara").value);if(!p){aviso("Coloque uma peça na mesa primeiro",2500);return;}
    marca();p.carta={g:aba,k:b.dataset.k};atualizaPeca(p);SEL=p.id;destaca();painel();salva();m.remove();};
  $("cTira").onclick=()=>{const p=peca(+$("cPara").value);if(!p)return;marca();p.carta=null;atualizaPeca(p);painel();salva();m.remove();};
  pinta();}
function modelos(){const m=modal(`<div class="cab"><h2>Começar por um modelo pronto</h2><button class="btn ghost min" data-x>Fechar</button></div>
  <p class="mut small">As peças entram nos anéis das suas gerações. Tudo pode ser renomeado, movido e apagado depois.</p>
  <div class="modelos">${MODELOS.map((o,i)=>`<div class="item" data-i="${i}"><b>${esc(o.n)}</b> <span class="mut small">${o.p.length?o.p.length+" peças":"vazio"}</span><div class="mut small">${esc(o.d)}</div></div>`).join("")}</div>`);
  m.querySelector(".modelos").onclick=e=>{const it=e.target.closest("[data-i]");if(!it)return;const o=MODELOS[+it.dataset.i];
    if(SES.pecas.length&&!confirm("Trocar as peças da mesa por este modelo?"))return;
    marca();SES.pecas=[];SES.lig=[];SEL=null;o.p.forEach(([t,n,g,pp])=>SES.pecas.push(cria(t,n,g,pp)));
    // as peças de fora olham para o centro
    sincroniza();painel();salva();etapaUI();m.remove();};}


/* marcos (dez/2026): nomear momentos da sessão; aparecem na repetição e no PDF */
function marcaMomento(){guardaPasso();const n=(SES.passos||[]).length-1;
  const m=modal(`<div class="cab"><h2>Marcar este momento</h2><button class="btn ghost min" data-x>Fechar</button></div>
    <p class="mut small">Dê um nome ao que acabou de acontecer. O marco aparece ao repetir os movimentos e no PDF.</p>
    <input class="campo" id="mNome" maxlength="80" placeholder="ex.: a avó entra no campo"><button class="btn" id="mOk">Guardar o marco</button>`);
  setTimeout(()=>{const i=$("mNome");if(i)i.focus();},50);
  $("mOk").onclick=()=>{const nm=$("mNome").value.trim();if(!nm){$("mNome").focus();return;}SES.marcos=(SES.marcos||[]).concat([{i:Math.max(0,n),nome:nm,t:Date.now()}]);salva();m.remove();aviso("Marco guardado: "+nm,2200);};}
function marcoNo(i){const ms=(SES.marcos||[]).filter(x=>x.i===i);return ms.length?ms.map(x=>x.nome).join(" · "):"";}
/* o que mudou entre a imagem inicial (ou o primeiro passo) e a mesa de agora */
function mudancas(){const base=SES.fotoIni||(SES.passos&&SES.passos[0]);if(!base)return [];let A;try{A=JSON.parse(base).pecas;}catch(e){return [];}
  const B=SES.pecas,out=[];
  B.forEach(q=>{const p=A.find(x=>x.id===q.id);if(!p){out.push(nomePeca(q)+" entrou no campo.");return;}
    const d=Math.hypot(q.x-p.x,q.z-p.z),r0=Math.hypot(p.x,p.z),r1=Math.hypot(q.x,q.z);let dr=Math.abs(Math.atan2(Math.sin(q.rot-p.rot),Math.cos(q.rot-p.rot)));
    const partes=[];if(d>.6)partes.push(r1<r0-.4?"aproximou-se do centro":r1>r0+.4?"afastou-se do centro":"mudou de lugar");if(dr>.5)partes.push("virou para outro lado");
    out.push(nomePeca(q)+(partes.length?" "+partes.join(" e ")+".":" ficou onde estava."));});
  A.forEach(p=>{if(!B.find(x=>x.id===p.id))out.push(nomePeca(p)+" saiu do campo.");});
  return out;}
/* modo atendimento (dez/2026): ficha do cliente em cada sessão e o timbre do constelador no PDF. Tudo fica neste aparelho. */
const TIMBRE="mesa_timbre_v1";
function lerTimbre(){try{return JSON.parse(localStorage.getItem(TIMBRE)||"{}")||{};}catch(e){return {};}}
function ficha(){const c=SES.cliente||{};
  const m=modal(`<div class="cab"><h2>Ficha do cliente</h2><button class="btn ghost min" data-x>Fechar</button></div>
    <p class="mut small">Fica só neste aparelho, junto desta sessão. No PDF entram o nome e o tema; o contato e as observações, só se você marcar.</p>
    <label class="lab">Nome do cliente</label><input class="campo" id="fNome" maxlength="80" value="${esc(c.nome)}">
    <label class="lab">Contato (telefone ou e-mail)</label><input class="campo" id="fCont" maxlength="120" value="${esc(c.contato)}">
    <label class="lab">Tema que trouxe</label><textarea class="campo" id="fTema" maxlength="400">${esc(c.tema)}</textarea>
    <label class="lab">Observações do constelador</label><textarea class="campo" id="fObs" maxlength="1200">${esc(c.obs)}</textarea>
    <label class="mut small" style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="fPdf"${c.noPdf?" checked":""}> Pôr contato e observações no PDF</label>
    <button class="btn" id="fOk">Guardar a ficha</button>`);
  $("fOk").onclick=()=>{SES.cliente={nome:$("fNome").value.trim(),contato:$("fCont").value.trim(),tema:$("fTema").value.trim(),obs:$("fObs").value.trim(),noPdf:$("fPdf").checked};
    if(SES.cliente.nome&&(!SES.caso||SES.caso==="Novo caso")){SES.caso=SES.cliente.nome;topoSessao();}salva();m.remove();aviso("Ficha guardada",2000);};}
function timbre(){const t=lerTimbre();
  const m=modal(`<div class="cab"><h2>Meu timbre</h2><button class="btn ghost min" data-x>Fechar</button></div>
    <p class="mut small">Aparece no alto do PDF de cada sessão. Fica só neste aparelho.</p>
    <label class="lab">Seu nome</label><input class="campo" id="tNome" maxlength="80" value="${esc(t.nome)}">
    <label class="lab">Formação ou registro</label><input class="campo" id="tForm" maxlength="120" value="${esc(t.form)}" placeholder="ex.: Consteladora familiar sistêmica">
    <label class="lab">Contato</label><input class="campo" id="tCont" maxlength="120" value="${esc(t.cont)}" placeholder="telefone, e-mail ou site">
    <label class="lab">Cidade</label><input class="campo" id="tCid" maxlength="60" value="${esc(t.cid)}">
    <button class="btn" id="tOk">Guardar o timbre</button>`);
  $("tOk").onclick=()=>{try{localStorage.setItem(TIMBRE,JSON.stringify({nome:$("tNome").value.trim(),form:$("tForm").value.trim(),cont:$("tCont").value.trim(),cid:$("tCid").value.trim()}));}catch(e){}m.remove();aviso("Timbre guardado",2000);};}
function sessoes(){gravaTudo();const ids=Object.keys(TUDO.lista).sort((a,b)=>TUDO.lista[a].data<TUDO.lista[b].data?1:-1);
  const m=modal(`<div class="cab"><h2>Sessões salvas</h2><button class="btn ghost min" data-x>Fechar</button></div>
    <p class="mut small">Ficam só neste aparelho.</p><div class="modelos">${ids.map(id=>{const s=TUDO.lista[id];return `<div class="item" data-id="${id}"><b>${esc(s.caso)}</b>${s.cliente&&s.cliente.nome&&s.cliente.nome!==s.caso?` <span class="mut small">· ${esc(s.cliente.nome)}</span>`:""}${id===SES.id?' <span class="mut small">aberta</span>':""}<div class="mut small">${new Date(s.data).toLocaleDateString("pt-BR")} · ${s.pecas.length} peças · ${ETAPAS[s.etapa]}</div>${id!==SES.id?`<button class="chip" data-del="${id}" style="margin-top:6px">apagar</button>`:""}</div>`;}).join("")}</div>
    <button class="btn" id="sNova">Nova sessão</button>`);
  m.querySelector(".modelos").onclick=e=>{const d=e.target.closest("[data-del]");if(d){e.stopPropagation();if(confirm("Apagar esta sessão do aparelho?")){delete TUDO.lista[d.dataset.del];gravaTudo();m.remove();sessoes();}return;}
    const it=e.target.closest("[data-id]");if(!it||it.dataset.id===SES.id)return;SES=TUDO.lista[it.dataset.id];abreSessao();m.remove();};
  $("sNova").onclick=()=>{SES=novaSessao();abreSessao();m.remove();};}
function abreSessao(){PASSADO=[];FUTURO=[];SEL=null;MODO=null;topoSessao();superficie();sincroniza();painel();botoesHist();salva();vista("mesa");}
function topoSessao(){$("caso").value=SES.caso;$("dataCaso").textContent="Constelação · "+new Date(SES.data).toLocaleDateString("pt-BR",{day:"numeric",month:"short",year:"numeric"});etapaUI();}
function ajuda(){modal(`<div class="cab"><h2>Como usar a Mesa das Raízes</h2><button class="btn ghost min" data-x>Fechar</button></div>
  <div class="resumo"><p><b style="color:var(--gold2);font-weight:normal">1. Montar a cena.</b> Toque numa peça ao lado, ou comece por um modelo pronto. Os anéis marcam as gerações: no centro o cliente, depois pais, avós e bisavós. Arraste as peças e use girar e olhar para mostrar para onde cada uma se volta. Quando o cliente disser "é assim", registre a imagem inicial.</p>
  <p><b style="color:var(--gold2);font-weight:normal">2. Conduzir.</b> Na peça tocada, registre o que ela sente e o que fala, ligue relações (vínculo, tensão, distância, olhar) e ofereça uma carta. Desfazer e refazer ficam no alto.</p>
  <p><b style="color:var(--gold2);font-weight:normal">3. Encerrar.</b> Registre a imagem final, anote o que fica e baixe o resumo em PDF.</p>
  <p><b style="color:var(--gold2);font-weight:normal">Vistas e cenários.</b> Mesa, de cima e lateral. Em Ver, o cenário pode ser raízes da árvore, roda do fogo, tapete de tear, céu estrelado ou água; na água, "soltar na água" faz ondas a partir da peça tocada.</p>
  <p><b style="color:var(--gold2);font-weight:normal">Campo limpo.</b> Nome, papel, energia, marcas, fala e carta de cada peça aparecem quando você toca nela. Em Ver, você mostra os nomes de todas e os anéis das gerações; no encerramento e nas imagens registradas os nomes aparecem sozinhos. Os anéis também surgem ao arrastar uma peça.</p>
  <p><b style="color:var(--gold2);font-weight:normal">Bonecos e energias.</b> Os bonecos são neutros, sem sexo: quem é cada um fica no nome e no papel. Na condução, Energia muda o rosto e a postura (calma, sorrindo, triste, brava, com medo, cabisbaixa, com peso, fechada, aberta).</p>
  <p><b style="color:var(--gold2);font-weight:normal">Gravar.</b> No Menu, "Gravar a sessão" grava a mesa em vídeo, só neste aparelho; toque de novo para parar e baixar.</p>
  <p class="mut small">Tudo fica salvo neste aparelho. A Mesa é um apoio à sua condução e não substitui o seu trabalho nem atendimento de saúde.</p></div>`);}

/* ---------- 3D ---------- */
let renderer,scene,camera,controls,grupoMesa,grupoPecas,grupoLig,arvore,vagalumes,folhas,agua=null,aguaBase=null,gotas=[];
const OBJ=new Map();
function texCanvas(w,h,fn){const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
function cena(){
  const palco=$("palco");
  try{renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});}
  catch(e){$("carregando").textContent="Este aparelho não abriu o 3D. Tente outro navegador.";return;}
  renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  palco.insertBefore(renderer.domElement,palco.firstChild);
  scene=new THREE.Scene();
  scene.background=CEU=texCanvas(16,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#05040f");gr.addColorStop(.45,"#141033");gr.addColorStop(.7,"#2a1d3a");gr.addColorStop(1,"#3a2a2a");g.fillStyle=gr;g.fillRect(0,0,w,h);});
  scene.fog=new THREE.Fog(0x120e24,24,60);
  camera=new THREE.PerspectiveCamera(42,1,0.1,200);
  scene.add(new THREE.HemisphereLight(0xb9a8ff,0x3a2414,0.75));
  const sol=new THREE.DirectionalLight(0xffe2b0,1.6);sol.position.set(4,11,7);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);
  Object.assign(sol.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:30});scene.add(sol);
  const brilho=new THREE.PointLight(0xffc870,1.4,16,1.6);brilho.position.set(0,3.5,-6.5);scene.add(brilho);
  ceu();arvore3d();
  grupoMesa=new THREE.Group();scene.add(grupoMesa);grupoAneis=new THREE.Group();scene.add(grupoAneis);grupoFundo=new THREE.Group();scene.add(grupoFundo);grupoPecas=new THREE.Group();scene.add(grupoPecas);grupoLig=new THREE.Group();scene.add(grupoLig);
  superficie();
  // eventos de toque antes dos controles, para que arrastar uma peça não gire a mesa
  const cv=renderer.domElement;cv.addEventListener("pointerdown",abaixa);cv.addEventListener("pointermove",move);cv.addEventListener("pointerup",solta);cv.addEventListener("pointercancel",solta);
  controls=new OrbitControls(camera,cv);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=5;controls.maxDistance=34;controls.maxPolarAngle=1.42;controls.target.set(0,.5,0);
  new ResizeObserver(redimensiona).observe(palco);redimensiona();vista(VISTA,true);addEventListener("resize",()=>{});
  $("carregando").remove();
  renderer.setAnimationLoop(quadro);
}
function redimensiona(){const p=$("palco");if(!p||!renderer)return;const w=p.clientWidth,h=p.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();capa();}
function ceu(){const n=900,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,y=Math.random()*.9+.08,r=70;pos[i*3]=r*Math.cos(a)*Math.sqrt(1-y*y);pos[i*3+1]=r*y;pos[i*3+2]=r*Math.sin(a)*Math.sqrt(1-y*y);}
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));
  scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xfff1d6,size:.35,sizeAttenuation:true,transparent:true,opacity:.85,fog:false})));}
function arvore3d(){arvore=new THREE.Group();arvore.position.set(0,0,-7.6);
  const casca=new THREE.MeshStandardMaterial({color:0x4a3020,roughness:.95});
  const tronco=new THREE.Mesh(new THREE.CylinderGeometry(.45,.95,5,14,6),casca);tronco.position.y=2.5;tronco.castShadow=true;
  const pg=tronco.geometry.attributes.position;for(let i=0;i<pg.count;i++){const y=pg.getY(i);pg.setX(i,pg.getX(i)*(1+.08*Math.sin(y*3+i)));pg.setZ(i,pg.getZ(i)*(1+.08*Math.cos(y*2.5+i)));}tronco.geometry.computeVertexNormals();
  arvore.add(tronco);
  [[-.9,4.4,.2,.9],[1,4.6,-.2,-.8],[.1,5.1,.6,.2],[-.3,4.8,-.7,-.3]].forEach(([x,y,z,rz])=>{const g=new THREE.Mesh(new THREE.CylinderGeometry(.12,.28,2.2,8),casca);g.position.set(x*.6,y-.6,z*.6);g.rotation.z=rz;g.rotation.x=z*.5;arvore.add(g);});
  const copa=new THREE.MeshStandardMaterial({color:0x3f5a2e,roughness:.8,flatShading:true,emissive:0x16200c,emissiveIntensity:.6});
  [[0,6.4,0,2.3],[-1.9,5.7,.3,1.6],[1.9,5.8,-.2,1.7],[-.9,7.3,-.4,1.5],[1,7.2,.3,1.4],[0,5.6,1.2,1.5],[-2.6,4.9,-.6,1.1],[2.7,5,.2,1.1]].forEach(([x,y,z,r])=>{const c=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),copa);c.position.set(x,y,z);c.castShadow=true;arvore.add(c);});
  const n=420,pos=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,r=Math.random()*3.2,y=4.6+Math.random()*3.6;pos[i*3]=Math.cos(a)*r;pos[i*3+1]=y;pos[i*3+2]=Math.sin(a)*r*.7+.6;}
  const fg=new THREE.BufferGeometry();fg.setAttribute("position",new THREE.BufferAttribute(pos,3));
  folhas=new THREE.Points(fg,new THREE.PointsMaterial({color:0xf3cf74,size:.12,transparent:true,opacity:.9}));arvore.add(folhas);
  // raízes que descem do tronco e entram na mesa
  for(let k=0;k<9;k++){const a=-1.15+k*(2.3/8);
    const alvo=new THREE.Vector3((R-.2)*Math.sin(a*1.1),.05,-(R-.2)*Math.cos(a*1.1)+7.6);
    const curva=new THREE.CatmullRomCurve3([new THREE.Vector3(Math.sin(a)*.6,.9,Math.cos(a)*.3),new THREE.Vector3(Math.sin(a)*1.6,.25,.9),new THREE.Vector3(alvo.x*.7,.12,alvo.z*.6+.6),alvo]);
    const raiz=new THREE.Mesh(new THREE.TubeGeometry(curva,24,.11-.004*Math.abs(k-4),6),casca);raiz.castShadow=true;arvore.add(raiz);}
  scene.add(arvore);
  const vn=70,vp=new Float32Array(vn*3);for(let i=0;i<vn;i++){vp[i*3]=(Math.random()-.5)*14;vp[i*3+1]=.6+Math.random()*4;vp[i*3+2]=(Math.random()-.5)*14;}
  const vg=new THREE.BufferGeometry();vg.setAttribute("position",new THREE.BufferAttribute(vp,3));
  vagalumes=new THREE.Points(vg,new THREE.PointsMaterial({color:0xffd27a,size:.09,transparent:true,opacity:.9}));scene.add(vagalumes);}
function ruido(g,w,h,n,cor){for(let i=0;i<n;i++){g.fillStyle=cor();g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3);}}
function texRaizes(){return texCanvas(1024,1024,(g,w,h)=>{const c=w/2;
  const gr=g.createRadialGradient(c,c,40,c,c,c);gr.addColorStop(0,"#6a4a2c");gr.addColorStop(.6,"#4a3220");gr.addColorStop(1,"#2a1c12");g.fillStyle=gr;g.fillRect(0,0,w,h);
  ruido(g,w,h,5000,()=>`rgba(${20+Math.random()*60|0},${12+Math.random()*30|0},6,${Math.random()*.35})`);
  // raízes finas que vêm do fundo, onde fica a árvore, e se espalham pela mesa
  for(let k=0;k<26;k++){let x=c+(Math.random()-.5)*w*.5,y=-10,a=Math.PI/2+(Math.random()-.5)*.9,lw=7+Math.random()*6;
    g.strokeStyle=`rgba(${120+Math.random()*40|0},${80+Math.random()*30|0},45,${.25+Math.random()*.2})`;
    for(let i=0;i<60&&lw>.6;i++){const nx=x+Math.cos(a)*18,ny=y+Math.sin(a)*18;g.lineWidth=lw;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny;a+=(Math.random()-.5)*.5;lw*=.955;}}});}
function texEstrelas(){return texCanvas(1024,1024,(g,w,h)=>{const c=w/2;const gr=g.createRadialGradient(c,c,20,c,c,c);gr.addColorStop(0,"#1e2a6a");gr.addColorStop(.7,"#0f1640");gr.addColorStop(1,"#080b24");g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<1400;i++){const a=Math.random()*.9+.1;g.fillStyle=`rgba(255,250,235,${a})`;const s=Math.random()<.04?2.6:Math.random()*1.6+.4;g.beginPath();g.arc(Math.random()*w,Math.random()*h,s,0,7);g.fill();}});}
function texFogo(){return texCanvas(1024,1024,(g,w,h)=>{const c=w/2;const gr=g.createRadialGradient(c,c,30,c,c,c);gr.addColorStop(0,"#7a5134");gr.addColorStop(.7,"#5e3e27");gr.addColorStop(1,"#33221a");g.fillStyle=gr;g.fillRect(0,0,w,h);
  ruido(g,w,h,7000,()=>Math.random()<.5?`rgba(30,18,10,${Math.random()*.3})`:`rgba(190,150,100,${Math.random()*.18})`);
  for(let i=0;i<140;i++){const a=Math.random()*7,r=c*(.2+Math.random()*.75);g.fillStyle=`rgba(${110+Math.random()*50|0},${95+Math.random()*40|0},80,.55)`;g.beginPath();g.ellipse(c+r*Math.cos(a),c+r*Math.sin(a),3+Math.random()*7,2+Math.random()*5,Math.random()*3,0,7);g.fill();}
});}
function texTear(){return texCanvas(1024,1024,(g,w,h)=>{const c=w/2;g.fillStyle="#7a2f24";g.fillRect(0,0,w,h);
  const faixas=[["#7a2f24",0],["#c98a3a",.12],["#2e3f63",.2],["#e8d7b0",.32],["#7a2f24",.38],["#c98a3a",.52],["#2e3f63",.6],["#e8d7b0",.74],["#7a2f24",.8],["#2e3f63",.92]];
  for(let i=0;i<faixas.length;i++){g.fillStyle=faixas[i][0];g.beginPath();g.arc(c,c,c*(1-faixas[i][1]),0,7);g.fill();}
  // losangos e ziguezagues em três faixas
  [[.27,"#e8d7b0",28],[.56,"#2e3f63",36],[.86,"#c98a3a",44]].forEach(([fr,cor,n])=>{const r=c*(1-fr);g.fillStyle=cor;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=c+r*Math.cos(a),y=c+r*Math.sin(a);g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-9,0);g.lineTo(0,-9);g.lineTo(9,0);g.lineTo(0,9);g.closePath();g.fill();g.restore();}});
  // trama: fios cruzados
  g.globalAlpha=.16;for(let y=0;y<h;y+=4){g.fillStyle=y%8?"#000":"#fff";g.fillRect(0,y,w,1);}for(let x=0;x<w;x+=4){g.fillStyle=x%8?"#000":"#fff";g.fillRect(x,0,1,h);}g.globalAlpha=1;
  ruido(g,w,h,4000,()=>`rgba(0,0,0,${Math.random()*.12})`);});}
function texto3d(t,tam){return texCanvas(256,64,(g,w,h)=>{g.font=`italic ${tam||30}px Georgia`;g.textAlign="center";g.textBaseline="middle";g.fillStyle="rgba(10,8,20,.55)";const tw=g.measureText(t).width+28;g.beginPath();g.roundRect((w-tw)/2,10,tw,44,20);g.fill();g.fillStyle="#f0d58a";g.fillText(t,w/2,33);});}
/* os anéis das gerações ficam num grupo à parte: aparecem quando se liga "Gerações", ao arrastar uma peça ou ao levar uma peça para o anel */
let grupoAneis=null,grupoFundo=null,fogo=null,piscaT=0,CEU=null;
/* pinturas de fundo feitas no Gemini: quando existe a do cenário, ela substitui o céu e os objetos que pinta */
const PINTURA={raizes:"/mesa/art/raizes.webp?v=1",fogo:"/mesa/art/fogo.webp?v=1",tear:"/mesa/art/tear.webp?v=1"},PINT={};
function pintura(f){if(!scene)return;const url=PINTURA[f];const usa=t=>{if(SES.fundo!==f)return;scene.background=t;capa();
    if(arvore&&f==="raizes")arvore.visible=false;grupoFundo.traverse(o=>{if(o.userData.pinta)o.visible=false;});};
  if(!url){scene.background=CEU;return;}
  if(PINT[f]===false){scene.background=CEU;return;}
  if(PINT[f]){usa(PINT[f]);return;}
  scene.background=CEU;
  new THREE.TextureLoader().load(url,t=>{t.colorSpace=THREE.SRGBColorSpace;t.userData.img=1;PINT[f]=t;usa(t);},undefined,()=>{PINT[f]=false;});}
function capa(){const t=scene&&scene.background;if(!t||!t.userData||!t.userData.img||!t.image)return;const ia=t.image.width/t.image.height,ca=camera.aspect||1;
  if(ca>ia){t.repeat.set(1,ia/ca);t.offset.set(0,1-ia/ca);}else{t.repeat.set(ca/ia,1);t.offset.set((1-ca/ia)/2,0);}}
function aneisVis(){if(!grupoAneis)return;grupoAneis.visible=!!(SES.aneis||arrasto||performance.now()<piscaT);togglesUI();}
function piscaAneis(){piscaT=performance.now()+2600;aneisVis();setTimeout(aneisVis,2700);}
function togglesUI(){}
function ver(){const m=modal(`<div class="cab"><h2>Ver</h2><button class="btn ghost min" data-x>Fechar</button></div>
  <label class="lab">Cenário</label><div class="chips" id="vCen">${CENARIOS.map(c=>`<button class="chip${SES.fundo===c[0]?" on":""}" data-c="${c[0]}">${c[1]}</button>`).join("")}</div>
  <label class="lab">Na mesa</label><div class="chips" id="vTg"><button class="chip${SES.nomes?" on":""}" data-t="nomes">Nomes de todas as peças</button><button class="chip${SES.aneis?" on":""}" data-t="aneis">Anéis das gerações</button></div>
  <p class="mut small" style="margin-top:10px">Sem esses dois, o nome aparece só na peça tocada e os anéis surgem ao arrastar uma peça.</p>`);
  m.querySelector("#vCen").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;SES.fundo=b.dataset.c;salva();superficie();m.querySelectorAll("#vCen .chip").forEach(x=>x.classList.toggle("on",x===b));};
  m.querySelector("#vTg").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;const k=b.dataset.t;SES[k]=!SES[k];salva();b.classList.toggle("on",!!SES[k]);k==="aneis"?aneisVis():destaca();};}
function montaAneis(f){while(grupoAneis.children.length){const o=grupoAneis.children.pop();o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material&&x.material.map)x.material.map.dispose();});}
  const lista=ANEIS.slice(1).concat([{r:.95,n:"você"}]);
  if(f==="raizes"){const mat=new THREE.MeshStandardMaterial({color:0x8a6238,roughness:.85,emissive:0x2a1806,emissiveIntensity:.5});
    ANEIS.slice(1).forEach((an,j)=>{const pts=[];for(let i=0;i<=120;i++){const a=i/120*Math.PI*2;const r=an.r+.06*Math.sin(a*7+j)+.04*Math.sin(a*13);pts.push(new THREE.Vector3(r*Math.sin(a),.03+.025*Math.sin(a*5+j),r*Math.cos(a)));}
      grupoAneis.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),240,.07-.012*j,6,true),mat));});
    const c=new THREE.EllipseCurve(0,0,.95,.95);const l=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(c.getPoints(96)),new THREE.LineBasicMaterial({color:0xf0d58a,transparent:true,opacity:.5}));l.rotation.x=-Math.PI/2;l.position.y=.05;grupoAneis.add(l);}
  else{const cor={fogo:0xffc070,tear:0xf3e2b8,estrelas:0xdce6ff,agua:0xffffff}[f]||0xffffff;
    lista.forEach(an=>{const m=new THREE.Mesh(new THREE.RingGeometry(an.r-.025,an.r+.025,128),new THREE.MeshBasicMaterial({color:cor,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=f==="agua"?.1:.015;grupoAneis.add(m);});}
  lista.forEach(an=>{const s=sprite(texto3d(an.n),1.9,.25);s.position.set(0,.3,an.r+.3);s.renderOrder=5;grupoAneis.add(s);});
  aneisVis();}
/* o que fica em volta da mesa em cada cenário */
function montaFundo(f){if(arvore)arvore.visible=f==="raizes";fogo=null;
  while(grupoFundo.children.length){const o=grupoFundo.children.pop();o.traverse(x=>{if(x.geometry)x.geometry.dispose();});}
  const solo=new THREE.Mesh(new THREE.CircleGeometry(40,64),new THREE.MeshStandardMaterial({color:{raizes:0x1c130c,fogo:0x22170f,tear:0x2a1a14,estrelas:0x0b0e24,agua:0x0b2430}[f]||0x14101c,roughness:1}));solo.rotation.x=-Math.PI/2;solo.position.y=-.52;solo.receiveShadow=true;solo.userData.pinta=1;grupoFundo.add(solo);
  if(f==="fogo"){const pedra=new THREE.MeshStandardMaterial({color:0x6d665e,roughness:.95,flatShading:true});
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2+.13,r=R+1.35;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.55,0),pedra);const sy=1.6+(i%3)*.35;m.scale.set(.7,sy,.55);m.position.set(r*Math.sin(a),-.6+.5*sy,r*Math.cos(a));m.rotation.y=-a;m.castShadow=true;m.userData.pinta=1;grupoFundo.add(m);}
    const fz=-R-2.2,fg=new THREE.Group();fg.position.set(0,-.5,fz);fg.userData.pinta=1;grupoFundo.add(fg);
    const luz=new THREE.PointLight(0xff9a40,6,18,1.4);luz.position.set(0,1.4,0);fg.add(luz);
    const lenha=new THREE.MeshStandardMaterial({color:0x3a2416,roughness:.9});
    for(let i=0;i<5;i++){const t=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,.62,7),lenha);t.rotation.z=Math.PI/2;t.rotation.y=i/5*Math.PI;t.position.y=.07;fg.add(t);}
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const p=new THREE.Mesh(new THREE.DodecahedronGeometry(.07,0),pedra);p.position.set(.36*Math.sin(a),.05,.36*Math.cos(a));fg.add(p);}
    const chamas=[];[[0,.5,0xffb347,.17],[.07,.38,0xff7a2e,.13],[-.07,.36,0xff6a1e,.12],[0,.28,0xffe7a0,.09]].forEach(([x,hh,cor,r])=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,hh,10),new THREE.MeshBasicMaterial({color:cor,transparent:true,opacity:.85,depthWrite:false}));m.position.set(x,.12+hh/2,0);m.userData.h=hh;fg.add(m);chamas.push(m);});fg.scale.setScalar(2.6);
    fogo={luz,chamas};fg.remove(luz);luz.position.set(0,2.5,fz+1.5);grupoFundo.add(luz);}
  else if(f==="tear"){const mad=new THREE.MeshStandardMaterial({color:0x5a3a22,roughness:.8});const z=-R-1.6;const g0=grupoFundo.children.length;
    [[-2.6],[2.6]].forEach(([x])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.22,4.2,.22),mad);p.position.set(x,2.1,z);p.castShadow=true;grupoFundo.add(p);});
    [3.9,.55].forEach(y=>{const v=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,5.6,10),mad);v.rotation.z=Math.PI/2;v.position.set(0,y,z);grupoFundo.add(v);});
    const pano=new THREE.Mesh(new THREE.PlaneGeometry(4.9,1.7),new THREE.MeshStandardMaterial({map:texTear(),roughness:.9,side:THREE.DoubleSide}));pano.position.set(0,1.45,z+.02);grupoFundo.add(pano);
    const fios=[];for(let i=0;i<=48;i++){const x=-2.4+i*.1;fios.push(new THREE.Vector3(x,2.3,z),new THREE.Vector3(x,3.85,z));}
    grupoFundo.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(fios),new THREE.LineBasicMaterial({color:0xe8d7b0,transparent:true,opacity:.6})));
    grupoFundo.children.slice(g0).forEach(o=>{o.userData.pinta=1;});
    const luz=new THREE.PointLight(0xffd9a0,1.2,14,1.6);luz.position.set(0,3,z+2);grupoFundo.add(luz);}}
function superficie(){try{if(window.SomMundo)SomMundo.tipo({raizes:"floresta",fogo:"fogo",tear:"fogo",estrelas:"sinos",agua:"agua"}[SES.fundo]||"floresta");}catch(e){}if(!grupoMesa)return;while(grupoMesa.children.length){const o=grupoMesa.children.pop();o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material&&x.material.map)x.material.map.dispose();});}
  agua=null;const f=SES.fundo;const gota=$("gota");if(gota)gota.style.display=f==="agua"?"inline-block":"none";
  const madeira=f==="raizes"||f==="fogo";
  const base=new THREE.Mesh(new THREE.CylinderGeometry(R+.25,R+.55,.5,96),new THREE.MeshStandardMaterial({color:madeira?0x2c1d12:f==="tear"?0x3a2418:0xd9d6cf,roughness:.9}));base.position.y=-.27;base.receiveShadow=true;grupoMesa.add(base);
  const borda=new THREE.Mesh(new THREE.TorusGeometry(R+.12,.16,10,120),new THREE.MeshStandardMaterial({color:f==="fogo"?0x6d665e:madeira?0x5a3a22:f==="tear"?0xc98a3a:0xf2efe8,roughness:.8}));borda.rotation.x=Math.PI/2;borda.position.y=.02;grupoMesa.add(borda);
  if(f==="agua"){const g=new THREE.RingGeometry(.001,R,128,40);aguaBase=g.attributes.position.array.slice();
    agua=new THREE.Mesh(g,new THREE.MeshPhongMaterial({color:0x34c3d6,specular:0xeaffff,shininess:90,transparent:true,opacity:.92,side:THREE.DoubleSide}));agua.rotation.x=-Math.PI/2;agua.position.y=.0;agua.receiveShadow=true;grupoMesa.add(agua);
    const fundo=new THREE.Mesh(new THREE.CircleGeometry(R,64),new THREE.MeshStandardMaterial({color:0x0e5c78}));fundo.rotation.x=-Math.PI/2;fundo.position.y=-.12;grupoMesa.add(fundo);}
  else{const tex={raizes:texRaizes,estrelas:texEstrelas,fogo:texFogo,tear:texTear}[f]||texRaizes;
    const chao=new THREE.Mesh(new THREE.CircleGeometry(R,128),new THREE.MeshStandardMaterial({map:tex(),roughness:f==="estrelas"?.6:.95,emissive:f==="estrelas"?0x0a1030:0,emissiveIntensity:.6}));chao.rotation.x=-Math.PI/2;chao.receiveShadow=true;grupoMesa.add(chao);}
  montaAneis(f);montaFundo(f);pintura(f);}
function gota(){if(SES.fundo!=="agua")return;const p=peca(SEL);gotas.push({x:p?p.x:0,z:p?p.z:0,t:performance.now()});if(gotas.length>6)gotas.shift();}

/* rosto do boneco conforme a energia: olhos, sobrancelhas e boca num disco claro */
const ROSTOS={};
function rostoCanvas(en){const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d");
  g.fillStyle="#ead7bd";g.beginPath();g.arc(64,64,62,0,7);g.fill();
  g.strokeStyle="#3a2418";g.fillStyle="#3a2418";g.lineWidth=6;g.lineCap="round";
  const olho=(x,y,rr)=>{g.beginPath();g.arc(x,y,rr||6,0,7);g.fill();};
  const arco=(x,y,w,cima)=>{g.beginPath();g.arc(x,y+(cima?6:-6),w,cima?Math.PI*1.15:Math.PI*.15,cima?Math.PI*1.85:Math.PI*.85);g.stroke();};
  const linha=(x1,y1,x2,y2)=>{g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();};
  const boca=(tipo)=>{if(tipo==="sorri"){g.beginPath();g.arc(64,74,22,.2*Math.PI,.8*Math.PI);g.stroke();}
    else if(tipo==="leve"){g.beginPath();g.arc(64,70,16,.3*Math.PI,.7*Math.PI);g.stroke();}
    else if(tipo==="triste"){g.beginPath();g.arc(64,104,20,1.2*Math.PI,1.8*Math.PI);g.stroke();}
    else if(tipo==="reta")linha(50,92,78,92);else if(tipo==="o"){g.beginPath();g.arc(64,94,8,0,7);g.stroke();}};
  switch(en){
    case "calma":arco(44,54,11,false);arco(84,54,11,false);boca("leve");break;
    case "alegre":arco(44,58,11,true);arco(84,58,11,true);boca("sorri");break;
    case "triste":olho(44,58);olho(84,58);linha(32,44,54,38);linha(96,44,74,38);boca("triste");break;
    case "brava":olho(44,60);olho(84,60);g.lineWidth=7;linha(30,40,56,52);linha(98,40,72,52);g.lineWidth=6;boca("triste");break;
    case "medo":g.lineWidth=4;[44,84].forEach(x=>{g.beginPath();g.arc(x,56,11,0,7);g.stroke();olho(x,56,4);});g.lineWidth=6;boca("o");break;
    case "cabisbaixa":linha(34,60,54,62);linha(74,62,94,60);boca("reta");break;
    case "peso":linha(34,58,54,62);linha(74,62,94,58);boca("triste");break;
    case "fechada":olho(44,58);olho(84,58);linha(34,44,54,46);linha(74,46,94,44);boca("reta");break;
    case "aberta":olho(44,56);olho(84,56);boca("sorri");break;
    default:olho(44,58);olho(84,58);}
  return c;}
function rostoTex(en){if(ROSTOS[en])return ROSTOS[en];const t=new THREE.CanvasTexture(rostoCanvas(en));t.colorSpace=THREE.SRGBColorSpace;t.userData.cache=1;ROSTOS[en]=t;return t;}
/* figura de cada peça */
function matCor(c,extra){return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.04},extra||{}));}
function corpo(p){const t=TIPOS[p.tipo],cor=new THREE.Color(PALETA[p.cor]||PALETA[0]),g=new THREE.Group();const add=(m,x,y,z)=>{m.position.set(x||0,y||0,z||0);m.castShadow=true;g.add(m);return m;};
  if(t.p){const h=t.h,r=h*.17,bh=h*.6,en=p.energia||"neutra";const m=matCor(cor,en==="brava"?{emissive:0x8a1a10,emissiveIntensity:.35}:en==="alegre"?{emissive:0x6a4a10,emissiveIntensity:.3}:{});
    const tronco=new THREE.Group();g.add(tronco);const addT=(mm,x,y,z)=>{mm.position.set(x||0,y||0,z||0);mm.castShadow=true;tronco.add(mm);return mm;};
    addT(new THREE.Mesh(new THREE.CylinderGeometry(r*.6,r*.86,bh,24),m),0,bh/2);
    addT(new THREE.Mesh(new THREE.SphereGeometry(r*.66,20,12),m),0,bh-r*.12).scale.set(1.18,.6,1);
    // braços: fechada cruza diante do peito, aberta abre para os lados
    if(en==="fechada"){const b=addT(new THREE.Mesh(new THREE.CapsuleGeometry(r*.2,r*1.1,4,10),m),0,bh*.66,r*.62);b.rotation.z=Math.PI/2;}
    if(en==="aberta"){[-1,1].forEach(sx=>{const b=addT(new THREE.Mesh(new THREE.CapsuleGeometry(r*.17,r*1.05,4,10),m),sx*r*1.05,bh*.78,0);b.rotation.z=sx*1.05;});}
    const hr=r*.8,hy=bh+hr*1.12;const cabeca=new THREE.Group();cabeca.position.set(0,hy,0);tronco.add(cabeca);
    const cab=new THREE.Mesh(new THREE.SphereGeometry(hr,24,18),matCor(0xead7bd));cab.castShadow=true;cabeca.add(cab);
    const face=new THREE.Mesh(new THREE.CircleGeometry(hr*.78,28),new THREE.MeshBasicMaterial({map:rostoTex(en),transparent:true,alphaTest:.05}));face.position.z=hr*1.005;cabeca.add(face);
    // postura
    if(en==="cabisbaixa"){cabeca.rotation.x=.62;cabeca.position.z=hr*.28;cabeca.position.y-=hr*.18;tronco.rotation.x=.12;}
    else if(en==="triste"){cabeca.rotation.x=.28;tronco.rotation.x=.06;}
    else if(en==="medo"){tronco.scale.setScalar(.9);tronco.rotation.x=-.12;cabeca.rotation.x=-.12;}
    else if(en==="peso"){tronco.scale.set(1.04,.86,1.04);tronco.rotation.x=.14;const pd=new THREE.Mesh(new THREE.DodecahedronGeometry(hr*.95,0),matCor(0x4a4450,{flatShading:true,roughness:.95}));pd.position.set(0,hy+hr*1.45,-hr*.1);pd.castShadow=true;tronco.add(pd);}
    else if(en==="alegre"){cabeca.rotation.x=-.1;}
    else if(en==="calma"){const halo=new THREE.Mesh(new THREE.TorusGeometry(hr*1.25,hr*.06,8,36),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.6}));halo.rotation.x=Math.PI/2;halo.position.y=hr*1.15;cabeca.add(halo);}
    add(new THREE.Mesh(new THREE.ConeGeometry(.07,.2,8),matCor(0xd9b45a,{emissive:0x553a10})),0,.06,.5).rotation.x=Math.PI/2;
    g.userData.h=(hy+hr)*(en==="peso"?1.12:en==="medo"?.9:1)+(en==="peso"?hr*1.4:0);return g;}
  const k=p.tipo;let h=t.h;
  if(k==="naonascido"){const m=new THREE.Mesh(new THREE.SphereGeometry(.32,24,16),matCor(cor,{transparent:true,opacity:.55,emissive:cor,emissiveIntensity:.5}));add(m,0,.55);add(new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),matCor(0xffe9c4,{emissive:0xffd89a,emissiveIntensity:.7})),0,.55);h=.9;}
  else if(k==="ancestrais"){[[-.32,0,.1,.9],[.32,0,.1,.9],[0,0,-.18,1.05]].forEach(([x,y,z,s])=>{add(new THREE.Mesh(new THREE.CylinderGeometry(.12*s,.17*s,.7*s,14),matCor(cor)),x,.35*s,z);add(new THREE.Mesh(new THREE.SphereGeometry(.13*s,14,10),matCor(0xcfc6b8)),x,.82*s,z);});h=1.1;}
  else if(k==="morte"){add(new THREE.Mesh(new THREE.ConeGeometry(.36,1.35,20),matCor(0x24202c,{roughness:.9})),0,.68);add(new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),matCor(0x0d0b10)),0,1.38,.03);h=1.6;}
  else if(k==="dinheiro"){for(let i=0;i<4;i++)add(new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.08,26),matCor(0xe0b848,{metalness:.7,roughness:.3})),(i%2)*.04,.05+i*.09,0);h=.5;}
  else if(k==="casa"){add(new THREE.Mesh(new THREE.BoxGeometry(.6,.5,.6),matCor(cor)),0,.25);add(new THREE.Mesh(new THREE.ConeGeometry(.5,.35,4),matCor(0x7a4a32)),0,.67).rotation.y=Math.PI/4;h=.9;}
  else if(k==="trabalho"){add(new THREE.Mesh(new THREE.BoxGeometry(.66,.44,.22),matCor(cor)),0,.24);add(new THREE.Mesh(new THREE.TorusGeometry(.12,.03,8,16,Math.PI),matCor(cor)),0,.46);h=.6;}
  else if(k==="doenca"){add(new THREE.Mesh(new THREE.IcosahedronGeometry(.3,0),matCor(0xa8483f,{flatShading:true,emissive:0x400a08})),0,.45);for(let i=0;i<8;i++){const s=add(new THREE.Mesh(new THREE.ConeGeometry(.05,.18,6),matCor(0xd26a5c)),0,.45);const d=new THREE.Vector3(Math.sin(i*2.4),Math.cos(i*1.7),Math.sin(i*1.1)).normalize();s.position.add(d.clone().multiplyScalar(.33));s.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);}h=.85;}
  else if(k==="segredo"){add(new THREE.Mesh(new THREE.BoxGeometry(.56,.34,.4),matCor(0x3a3346)),0,.17);add(new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.56,16,1,false,0,Math.PI),matCor(0x4a4258)),0,.34).rotation.z=Math.PI/2;add(new THREE.Mesh(new THREE.BoxGeometry(.08,.1,.03),matCor(0xe8c36a,{metalness:.6})),0,.24,.21);h=.6;}
  else if(k==="destino"){const s=add(new THREE.Mesh(new THREE.OctahedronGeometry(.32,0),matCor(0xf0d070,{emissive:0x8a6a10,emissiveIntensity:.6,metalness:.4})),0,.75);s.userData.gira=1;h=1.15;}
  else if(k==="terra"){add(new THREE.Mesh(new THREE.SphereGeometry(.36,24,16),matCor(0x4f7a8c)),0,.42);add(new THREE.Mesh(new THREE.SphereGeometry(.365,12,8),matCor(0x8fae8a,{wireframe:true})),0,.42);h=.85;}
  else {add(new THREE.Mesh(new THREE.TorusGeometry(.3,.05,8,32),matCor(cor)),0,.45);add(new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),matCor(cor)),0,.45);h=.85;}
  // seta discreta para a frente
  add(new THREE.Mesh(new THREE.ConeGeometry(.07,.2,8),matCor(0xd9b45a,{emissive:0x553a10})),0,.06,.5).rotation.x=Math.PI/2;
  g.userData.h=h;return g;}
function rotulo(txt1,txt2,papel){return texCanvas(512,150,(g,w,h)=>{g.font="bold 40px Georgia";const t1=txt1||"";const tw=Math.min(w-20,Math.max(g.measureText(t1).width+(papel?150:0),txt2?(g.font="26px Georgia",g.measureText(txt2).width):0)+44);
  g.font="bold 40px Georgia";const x0=(w-tw)/2;g.fillStyle="rgba(8,10,30,.78)";g.beginPath();g.roundRect(x0,txt2?14:40,tw,txt2?122:70,26);g.fill();g.strokeStyle="rgba(127,195,240,.55)";g.lineWidth=2;g.stroke();
  g.fillStyle="#f6ecd4";g.textAlign="center";g.textBaseline="middle";const yy=txt2?50:75;
  if(papel){const pw=g.measureText(t1).width;g.fillText(t1,w/2-62,yy);g.font="bold 22px Georgia";g.fillStyle="#f0d58a";g.fillText(papel.toUpperCase(),w/2+pw/2-50,yy+2);}else g.fillText(t1,w/2,yy);
  if(txt2){g.font="26px Georgia";g.fillStyle="#cfc2a4";g.fillText(txt2.length>34?txt2.slice(0,33)+"…":txt2,w/2,100);}});}
function balao(txt){const linhas=[];let l="";txt.split(/\s+/).forEach(p=>{if((l+" "+p).trim().length>24){linhas.push(l);l=p;}else l=(l+" "+p).trim();});if(l)linhas.push(l);const L=linhas.slice(0,4);
  return [texCanvas(512,60+L.length*44,(g,w,h)=>{g.fillStyle="rgba(255,250,236,.96)";g.beginPath();g.roundRect(10,6,w-20,h-30,22);g.fill();g.beginPath();g.moveTo(w/2-16,h-25);g.lineTo(w/2,h-4);g.lineTo(w/2+16,h-25);g.fill();
    g.fillStyle="#2a1f3a";g.font="italic 34px Georgia";g.textAlign="center";g.textBaseline="middle";L.forEach((x,i)=>g.fillText((i===0?"“":"")+x+(i===L.length-1?"”":""),w/2,34+i*44));}),(60+L.length*44)/512];}
function cartaSprite(c){return texCanvas(160,220,(g,w,h)=>{g.fillStyle="#f6ead0";g.beginPath();g.roundRect(4,4,w-8,h-8,16);g.fill();g.strokeStyle="#c9a86a";g.lineWidth=4;g.stroke();
  g.fillStyle="#8a5a32";g.font="bold 22px Georgia";g.textAlign="center";g.textBaseline="middle";const n=nomeCarta(c);const ws=n.split(" ");let y=h/2-(ws.length-1)*14;ws.forEach(x=>{g.fillText(x,w/2,y);y+=28;});
  g.fillStyle="#c9a86a";g.font="20px Georgia";g.fillText(c.g==="img"?"imagem":c.g==="sent"?"sentimento":"recurso",w/2,h-26);});}
function sprite(tex,larg,prop){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,depthTest:false,transparent:true}));s.scale.set(larg,larg*prop,1);s.renderOrder=10;return s;}
function montaObj(p){const o=OBJ.get(p.id);if(o){scene.remove(o.g);o.g.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material&&x.material.map&&!x.material.map.userData.cache)x.material.map.dispose();});}
  const g=new THREE.Group();g.userData.id=p.id;
  const sel=new THREE.Mesh(new THREE.RingGeometry(.46,.56,40),new THREE.MeshBasicMaterial({color:0xf0d58a,transparent:true,opacity:0,side:THREE.DoubleSide}));sel.rotation.x=-Math.PI/2;sel.position.y=.03;g.add(sel);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.42,.46,.06,32),matCor(0x1a1a24,{roughness:.4}));base.position.y=.03;base.receiveShadow=true;g.add(base);
  const anel=new THREE.Mesh(new THREE.TorusGeometry(.43,.025,8,40),matCor(PALETA[p.cor],{emissive:PALETA[p.cor],emissiveIntensity:.35}));anel.rotation.x=Math.PI/2;anel.position.y=.06;g.add(anel);
  const c=corpo(p);c.position.y=.06;const piv=new THREE.Group();piv.add(c);g.add(piv);
  const h=c.userData.h+.06;
  const papel=(PAPEIS.find(x=>x[0]===p.papel)||[0,""])[1];
  const linha2=(p.energia&&p.energia!=="neutra"?[nomeEnergia(p.energia).toLowerCase()]:[]).concat(p.marcas,p.sente.slice(0,2)).join(" · ");
  const det=[];const lb=sprite(rotulo(nomePeca(p),linha2,p.papel==="paciente"?papel:""),1.9,150/512);lb.position.y=h+.42;g.add(lb);det.push(lb);
  let topo=h+.42+(linha2?.28:.2);
  if(p.fala){const [tx,pr]=balao(p.fala);const b=sprite(tx,2.1,pr);b.position.y=topo+2.1*pr/2+.05;g.add(b);det.push(b);}
  if(p.carta){const cs=sprite(cartaSprite(p.carta),.5,220/160);cs.position.set(.62,.5,0);g.add(cs);det.push(cs);}
  g.position.set(p.x,0,p.z);piv.rotation.y=p.rot;
  scene.add(g);OBJ.set(p.id,{g,piv,sel,det,tipo:p.tipo,h});}
function atualizaPeca(p){montaObj(p);destaca();ligacoes();}
function sincroniza(){if(!scene)return;for(const [id,o] of OBJ){if(!peca(id)){scene.remove(o.g);OBJ.delete(id);}}SES.pecas.forEach(montaObj);destaca();ligacoes();etapaUI();}
let TUDOVIS=false;
function destaca(){const todos=TUDOVIS||SES.nomes||SES.etapa===2;for(const [id,o] of OBJ){o.sel.material.opacity=id===SEL?.9:0;o.det.forEach(d=>{d.visible=todos||id===SEL;});}togglesUI();barra();}
function ligacoes(){if(!grupoLig)return;while(grupoLig.children.length){const o=grupoLig.children.pop();o.geometry.dispose();}
  SES.lig.forEach(l=>{const a=peca(l.a),b=peca(l.b);if(!a||!b)return;const A=new THREE.Vector3(a.x,.35,a.z),B=new THREE.Vector3(b.x,.35,b.z);const M=A.clone().add(B).multiplyScalar(.5);M.y=.35+A.distanceTo(B)*.18;
    const curva=new THREE.QuadraticBezierCurve3(A,M,B);const cor=LIGTIPOS[l.t][1];
    if(l.t==="distancia"||l.t==="olhar"){const pts=curva.getPoints(40);for(let i=0;i<40;i+=2){const seg=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(pts[i],pts[i+1]),1,.025,5),new THREE.MeshBasicMaterial({color:cor,transparent:true,opacity:.85}));grupoLig.add(seg);}}
    else grupoLig.add(new THREE.Mesh(new THREE.TubeGeometry(curva,40,l.t==="tensao"?.035:.04,6),new THREE.MeshStandardMaterial({color:cor,emissive:cor,emissiveIntensity:.45})));});}

/* vistas */
let tween=null;
/* ver daqui: a câmera fica no lugar da figura e mostra o que ela vê (dez/2026) */
function olhoUI(){const pal=$("palco");if(!pal)return;let d=$("olhoUi");
  if(!OLHO){if(d)d.remove();return;}
  if(!d){d=document.createElement("div");d.id="olhoUi";d.className="olho-ui";pal.appendChild(d);}
  d.innerHTML=`<span>Pelo olhar de <b>${esc(nomePeca(peca(OLHO.id)))}</b></span><button data-g="-1" aria-label="Olhar mais para a esquerda">◀</button><button data-g="1" aria-label="Olhar mais para a direita">▶</button><button data-s>Sair</button>`;
  d.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.hasAttribute("data-s"))vista(VISTA);else{OLHO.giro-=(+b.dataset.g)*Math.PI/8;poeOlho();}};}
function poeOlho(ja){if(!OLHO||!camera)return;const p=peca(OLHO.id);if(!p){vista(VISTA);return;}const o=OBJ.get(p.id);
  for(const [id,x] of OBJ)x.g.visible=id!==p.id;
  const a=p.rot+OLHO.giro,sx=Math.sin(a),cz=Math.cos(a),y=.06+((o&&o.h)||1)*.86;
  const pos=new THREE.Vector3(p.x+sx*.06,y,p.z+cz*.06),alvo=new THREE.Vector3(p.x+sx*6,y*.5,p.z+cz*6);
  controls.enableRotate=false;controls.enableZoom=false;controls.minDistance=1;controls.maxPolarAngle=1.7;
  if(ja){camera.position.copy(pos);controls.target.copy(alvo);controls.update();}
  else tween={de:camera.position.clone(),dt:controls.target.clone(),para:pos,pt:alvo,t0:performance.now()};}
function olharDa(id){if(!peca(id))return;OLHO={id,giro:0};SEL=null;MODO=null;aviso("");destaca();painel();poeOlho();olhoUI();}

/* repetir os movimentos: cada mudança da mesa vira um passo, e a sessão pode ser revista do começo (dez/2026) */
function guardaPasso(){if(REPLAY||!SES)return;const f=foto();if(!SES.passos)SES.passos=[];const ps=SES.passos;
  if(ps[ps.length-1]===f)return;ps.push(f);if(ps.length>120)ps.splice(1,1);}
function mostraPasso(j){const o=JSON.parse(j);SES.pecas=o.pecas;SES.lig=o.lig;SEL=null;sincroniza();painel();}
function replayUI(){let d=$("replayUi");if(!REPLAY){if(d)d.remove();return;}
  if(!d){d=document.createElement("div");d.id="replayUi";d.className="replay";d.innerHTML=`<div class="replay-caixa" role="group" aria-label="Repetir os movimentos"><span id="rpTxt"></span><div class="replay-bt"><button data-r="ant" aria-label="Passo anterior">◀</button><button data-r="play" id="rpPlay"></button><button data-r="prox" aria-label="Próximo passo">▶</button><button data-r="sair" class="sair">Sair da repetição</button></div></div>`;document.body.appendChild(d);
    d.onclick=e=>{const b=e.target.closest("[data-r]");if(!b||!REPLAY)return;const k=b.dataset.r;
      if(k==="sair")fimReplay();else if(k==="play"){REPLAY.play=!REPLAY.play;if(REPLAY.play){if(REPLAY.i>=REPLAY.ps.length-1){REPLAY.i=0;mostraPasso(REPLAY.ps[0]);}agenda(400);}else clearTimeout(REPLAY.t);replayUI();}
      else{REPLAY.play=false;clearTimeout(REPLAY.t);const i=Math.max(0,Math.min(REPLAY.ps.length-1,REPLAY.i+(k==="prox"?1:-1)));if(i!==REPLAY.i){const de=REPLAY.i;REPLAY.i=i;if(i>de)anima(REPLAY.ps[de],REPLAY.ps[i]);else mostraPasso(REPLAY.ps[i]);}replayUI();}};}
  const n=REPLAY.ps.length,i=REPLAY.i;const mk=marcoNo(i);$("rpTxt").textContent=(i>=n-1&&!REPLAY.play?`Passo ${i+1} de ${n}: a mesa como ficou`:`Passo ${i+1} de ${n}`)+(mk?` · ⚑ ${mk}`:"");
  $("rpPlay").textContent=REPLAY.play?"❚❚ Pausar":"▶ Tocar";}
function anima(a,b){const A=JSON.parse(a).pecas,B=JSON.parse(b).pecas,t0=performance.now(),D=850;const pares=[];
  B.forEach(q=>{const p=A.find(x=>x.id===q.id),o=OBJ.get(q.id);if(p&&o&&(p.x!==q.x||p.z!==q.z||p.rot!==q.rot)){let dr=q.rot-p.rot;dr=Math.atan2(Math.sin(dr),Math.cos(dr));pares.push({o,p,q,dr});}});
  const tok=REPLAY.tok=(REPLAY.tok||0)+1;
  (function f(){if(!REPLAY||REPLAY.tok!==tok)return;const k=Math.min(1,(performance.now()-t0)/D),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    pares.forEach(({o,p,q,dr})=>{o.g.position.set(p.x+(q.x-p.x)*e,0,p.z+(q.z-p.z)*e);o.piv.rotation.y=p.rot+dr*e;});
    if(k<1)requestAnimationFrame(f);else{mostraPasso(b);replayUI();}})();}
function agenda(ms){clearTimeout(REPLAY.t);REPLAY.t=setTimeout(function passo(){if(!REPLAY||!REPLAY.play)return;
  if(REPLAY.i>=REPLAY.ps.length-1){REPLAY.play=false;replayUI();return;}
  const de=REPLAY.i;REPLAY.i++;anima(REPLAY.ps[de],REPLAY.ps[REPLAY.i]);replayUI();REPLAY.t=setTimeout(passo,1700);},ms==null?1700:ms);}
function repetir(){const ps=(SES.passos||[]).slice();if(ps.length<2){aviso("Ainda não há movimentos para repetir",2500);return;}
  if(OLHO)vista(VISTA);clearTimeout(tSalva);gravaTudo();
  REPLAY={ps,i:0,orig:foto(),play:true,t:null};MODO=null;aviso("");mostraPasso(ps[0]);painel();replayUI();agenda(1200);}
function fimReplay(){if(!REPLAY)return;clearTimeout(REPLAY.t);const o=JSON.parse(REPLAY.orig);REPLAY=null;SES.pecas=o.pecas;SES.lig=o.lig;SEL=null;sincroniza();painel();replayUI();}

function vista(v,ja){if(OLHO){OLHO=null;for(const x of OBJ.values())x.g.visible=true;if(controls){controls.minDistance=5;controls.enableZoom=true;}olhoUI();}VISTA=v;document.querySelectorAll(".vb").forEach(b=>b.classList.toggle("on",b.dataset.v===v));if(!camera)return;
  const asp=camera.aspect||1,d=12.8*Math.max(1,1.25/asp);
  const alvo={mesa:[new THREE.Vector3(0,d*.5,d*.88),new THREE.Vector3(0,.2,-.6)],cima:[new THREE.Vector3(0,d*1.12,.01),new THREE.Vector3(0,0,0)],lateral:[new THREE.Vector3(0,1.7,d*.92),new THREE.Vector3(0,.9,0)]}[v];
  controls.enableRotate=v==="mesa";controls.maxPolarAngle=v==="lateral"?1.55:1.42;
  if(ja){camera.position.copy(alvo[0]);controls.target.copy(alvo[1]);controls.update();return;}
  tween={de:camera.position.clone(),dt:controls.target.clone(),para:alvo[0],pt:alvo[1],t0:performance.now()};}

/* toque */
const ray=new THREE.Raycaster(),ptr=new THREE.Vector2(),chao=new THREE.Plane(new THREE.Vector3(0,1,0),0);
let arrasto=null,toque=null;
function aponta(e){const r=renderer.domElement.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ptr,camera);}
function pecaNoToque(){const hs=ray.intersectObjects([...OBJ.values()].map(o=>o.g),true);for(const h of hs){if(!vis(h.object))continue;let o=h.object;while(o&&o.userData.id==null)o=o.parent;if(o&&!(h.object.isSprite&&h.object.position.y>3))return o.userData.id;}return null;}
function vis(o){while(o){if(!o.visible)return false;o=o.parent;}return true;}
function pontoChao(){const v=new THREE.Vector3();return ray.ray.intersectPlane(chao,v)?v:null;}
function abaixa(e){if(e.button>0)return;aponta(e);const id=pecaNoToque();toque={x:e.clientX,y:e.clientY,id};
  if(MODO==="olhar"&&SEL){const p=peca(SEL),q=id&&id!==SEL?peca(id):null,pt=q?{x:q.x,z:q.z}:pontoChao();if(pt){marca();p.rot=Math.atan2(pt.x-p.x,pt.z-p.z);atualizaPeca(p);salva();}MODO=null;aviso("");barra();controls.enabled=false;return;}
  if(MODO==="mover"&&SEL){const pt=pontoChao();if(pt&&!(id&&id!==SEL)){const p=peca(SEL);let x=pt.x,z=pt.z;const r=Math.hypot(x,z);if(r>R-.35){x*=(R-.35)/r;z*=(R-.35)/r;}marca();p.x=x;p.z=z;atualizaPeca(p);salva();MODO=null;aviso("");barra();controls.enabled=false;return;}MODO=null;aviso("");barra();}
  if(MODO==="ligar"&&SEL){if(id&&id!==SEL){marca();SES.lig.push({a:SEL,b:id,t:LIGTIPO});ligacoes();painel();salva();MODO=null;aviso("");barra();}else aviso("Toque em outra peça para ligar",2000);controls.enabled=false;return;}
  if(id){SEL=id;destaca();painel();const p=peca(id),pt=pontoChao();if(pt){arrasto={id,dx:p.x-pt.x,dz:p.z-pt.z,antes:foto(),moveu:false};aneisVis();controls.enabled=false;renderer.domElement.setPointerCapture(e.pointerId);}}}
function move(e){if(!arrasto)return;aponta(e);const pt=pontoChao();if(!pt)return;const p=peca(arrasto.id);if(!p)return;let x=pt.x+arrasto.dx,z=pt.z+arrasto.dz;const r=Math.hypot(x,z);if(r>R-.35){x*=(R-.35)/r;z*=(R-.35)/r;}
  p.x=x;p.z=z;arrasto.moveu=true;const o=OBJ.get(p.id);if(o)o.g.position.set(x,0,z);ligacoes();}
function solta(e){if(arrasto){if(arrasto.moveu){PASSADO.push(arrasto.antes);if(PASSADO.length>80)PASSADO.shift();FUTURO=[];botoesHist();salva();}arrasto=null;aneisVis();}
  if(toque&&!toque.id&&Math.hypot(e.clientX-toque.x,e.clientY-toque.y)<6&&!MODO&&SEL){SEL=null;destaca();painel();}
  toque=null;setTimeout(()=>{if(controls)controls.enabled=true;},0);}

/* quadro a quadro */
function quadro(){const t=performance.now();if(OLHO){const oo=OBJ.get(OLHO.id);if(oo)oo.g.visible=false;}
  if(tween){const k=Math.min(1,(t-tween.t0)/650),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;camera.position.lerpVectors(tween.de,tween.para,e);controls.target.lerpVectors(tween.dt,tween.pt,e);if(k>=1)tween=null;}
  controls.update();
  if(vagalumes){const a=vagalumes.geometry.attributes.position;for(let i=0;i<a.count;i++){a.setY(i,a.getY(i)+Math.sin(t*.001+i)*.002);a.setX(i,a.getX(i)+Math.cos(t*.0007+i*1.3)*.002);}a.needsUpdate=true;vagalumes.material.opacity=.6+.3*Math.sin(t*.002);}
  if(folhas)folhas.material.opacity=.7+.25*Math.sin(t*.0013);
  for(const o of OBJ.values())o.g.traverse(x=>{if(x.userData.gira)x.rotation.y=t*.001;});
  if(fogo){fogo.luz.intensity=5.5+1.2*Math.sin(t*.013)+.7*Math.sin(t*.031);fogo.chamas.forEach((m,i)=>{const k=1+.18*Math.sin(t*.011+i*1.7)+.1*Math.sin(t*.027+i);m.scale.set(1/k*1.05,k,1/k*1.05);m.position.y=.12+m.userData.h*k/2;m.rotation.y=t*.002*(i%2?1:-1);});}
  if(agua&&aguaBase){const pos=agua.geometry.attributes.position;gotas=gotas.filter(gg=>t-gg.t<6000);
    for(let i=0;i<pos.count;i++){const x=aguaBase[i*3],y=aguaBase[i*3+1];let z=.035*Math.sin(x*1.6+t*.0011)+.03*Math.cos(y*1.9+t*.0009);
      for(const gg of gotas){const dt=(t-gg.t)/1000,d=Math.hypot(x-gg.x,y+gg.z),fr=d-dt*2.2;if(fr<0&&fr>-2.4)z+=.16*Math.exp(-dt*.7)*Math.sin(fr*5)*Math.exp(fr*.6);}
      pos.setZ(i,z);}pos.needsUpdate=true;agua.geometry.computeVertexNormals();}
  renderer.render(scene,camera);}

/* registro da imagem */
function captura(){renderer.render(scene,camera);const src=renderer.domElement;const w=Math.min(1100,src.width),h=Math.round(src.height*w/src.width);const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(src,0,0,w,h);return c.toDataURL("image/jpeg",.8);}
function registra(k){if(k==="inicial")SES.fotoIni=foto();const sel=SEL;SEL=null;TUDOVIS=true;destaca();const u=captura();TUDOVIS=false;SEL=sel;destaca();SES.imgs[k]={u,t:Date.now()};salva();etapaUI();painel();
  aviso(k==="inicial"?"Imagem inicial registrada":"Imagem final registrada",2200);if(k==="inicial"&&SES.etapa===0){SES.etapa=1;etapaUI();}}

/* gravação */
let rec=null,pedacos=[],recT0=0,recTimer=null;
function gravar(){const b=$("bMenu")||document.createElement("i");
  if(rec){rec.stop();return;}
  if(!renderer||!renderer.domElement.captureStream||typeof MediaRecorder==="undefined"){aviso("Este navegador não grava a tela da mesa",3000);return;}
  const tipos=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"];const mime=tipos.find(x=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x))||"";
  try{rec=new MediaRecorder(renderer.domElement.captureStream(30),mime?{mimeType:mime,videoBitsPerSecond:4e6}:undefined);}catch(e){aviso("Não consegui começar a gravação",3000);rec=null;return;}
  pedacos=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)pedacos.push(e.data);};
  rec.onstop=()=>{clearInterval(recTimer);$("recInd").style.display="none";b.classList.remove("rec");const tipo=rec.mimeType||mime||"video/webm";const blob=new Blob(pedacos,{type:tipo});rec=null;
    const url=URL.createObjectURL(blob),ext=tipo.includes("mp4")?"mp4":"webm",nome=("sessao-"+(SES.caso||"mesa")).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/gi,"-").toLowerCase()+"."+ext;
    modal(`<div class="cab"><h2>Gravação pronta</h2><button class="btn ghost min" data-x>Fechar</button></div><video src="${url}" controls playsinline style="width:100%;border-radius:10px;margin-top:8px"></video><a class="btn" href="${url}" download="${nome}" style="text-align:center;text-decoration:none">Baixar o vídeo</a><p class="mut small">O vídeo fica só neste aparelho até você baixar ou partilhar.</p>`);};
  rec.start(1000);recT0=Date.now();b.classList.add("rec");const ind=$("recInd");ind.style.display="block";
  recTimer=setInterval(()=>{const s=Math.floor((Date.now()-recT0)/1000);ind.textContent="● gravando "+String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");},500);}

/* resumo em PDF */
function pdf(){const J=window.jspdf&&window.jspdf.jsPDF;if(!J){aviso("O gerador de PDF ainda está carregando; tente de novo em instantes",3000);return;}
  const doc=new J({unit:"mm",format:"a4"});let y=18;const W=210,M=16,L=W-2*M;
  const linha=(t,tam,cor,est)=>{doc.setFont("times",est||"normal");doc.setFontSize(tam);doc.setTextColor(...(cor||[40,30,20]));doc.splitTextToSize(t,L).forEach(s=>{if(y>282){doc.addPage();y=18;}doc.text(s,M,y);y+=tam*.45;});y+=1.5;};
  const tb=lerTimbre(),cl=SES.cliente||{};
  if(tb.nome){linha(tb.nome,15,[138,106,47],"bold");const sub=[tb.form,tb.cont,tb.cid].filter(Boolean).join(" · ");if(sub)linha(sub,9.5,[110,100,90]);doc.setDrawColor(200,180,140);doc.line(M,y,W-M,y);y+=6;}
  linha("Mesa das Raízes",tb.nome?14:18,[138,106,47],"bold");linha(SES.caso+" · "+new Date(SES.data).toLocaleDateString("pt-BR"),12,[90,80,70]);y+=2;
  if(cl.nome||cl.tema){linha("Cliente",13,[138,106,47],"bold");if(cl.nome)linha(cl.nome,11);if(cl.tema)linha("Tema: "+cl.tema,10.5);
    if(cl.noPdf){if(cl.contato)linha("Contato: "+cl.contato,10.5);if(cl.obs)linha("Observações: "+cl.obs,10.5,[90,80,70],"italic");}y+=2;}
  ["inicial","final"].forEach(k=>{const im=SES.imgs[k];if(!im)return;const p=doc.getImageProperties(im.u);const h=Math.min(95,L*p.height/p.width),w=h*p.width/p.height;if(y+h+10>285){doc.addPage();y=18;}
    linha("Imagem "+k+" ("+new Date(im.t).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})+")",11,[120,100,70],"italic");doc.addImage(im.u,"JPEG",M+(L-w)/2,y,w,h);y+=h+6;});
  linha("Peças",13,[138,106,47],"bold");
  SES.pecas.forEach(p=>{const g=(GERACOES.find(x=>x[0]===p.ger)||[0,""])[1],pa=(PAPEIS.find(x=>x[0]===p.papel)||[0,""])[1];
    const partes=[TIPOS[p.tipo].n,g,p.papel?pa:"",p.marcas.join(", ")].filter(Boolean).join("; ");
    linha(nomePeca(p)+" ("+partes+")",11,[40,30,20],"bold");if(p.energia&&p.energia!=="neutra")linha("Energia: "+nomeEnergia(p.energia),10.5);
    if(p.sente.length||p.senteTxt)linha("Sente: "+p.sente.concat(p.senteTxt?[p.senteTxt]:[]).join(", "),10.5);
    if(p.fala)linha("Fala: “"+p.fala+"”",10.5);if(p.carta)linha("Carta: "+nomeCarta(p.carta),10.5);if(p.nota)linha("Nota: "+p.nota,10.5,[90,80,70],"italic");});
  if(SES.lig.length){y+=2;linha("Ligações",13,[138,106,47],"bold");SES.lig.forEach(l=>linha(nomePeca(peca(l.a))+" e "+nomePeca(peca(l.b))+": "+LIGTIPOS[l.t][0],10.5));}
  {const mu=mudancas();if(mu.length){y+=2;linha(SES.fotoIni?"O que mudou desde a imagem inicial":"O que mudou desde o começo",13,[138,106,47],"bold");mu.forEach(t=>linha(t,10.5));}}
  if((SES.marcos||[]).length){y+=2;linha("Marcos da sessão",13,[138,106,47],"bold");SES.marcos.forEach(mk=>linha(new Date(mk.t).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})+" · "+mk.nome,10.5));}
  if(SES.notas){y+=2;linha("O que fica desta sessão",13,[138,106,47],"bold");linha(SES.notas,10.5);}
  y+=4;linha("Elaborado por Thiago Cabral Rodrigues · reinodosncantados@gmail.com · Mesa das Raízes, Atlas dos Mundos",8.5,[130,120,100],"italic");
  doc.save(("mesa-raizes-"+(SES.caso||"sessao")).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/gi,"-").toLowerCase()+".pdf");}

addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();e.shiftKey?refaz():desfaz();}
  if(e.key==="Escape"&&MODO){MODO=null;aviso("");barra();}});
if(getCode())inicia();else porta();
