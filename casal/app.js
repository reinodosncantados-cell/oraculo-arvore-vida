// Diário de um Relacionamento: telas e lógica.
import { criarStore } from "./store.js?v=2";

const D = window.CASAL;
const Q = new URLSearchParams(location.search);
const DEMO = Q.has("demo");
const CODE = "constelacao"; // código de acesso do proxy do Gemini (mesmo dos outros apps)
const app = document.getElementById("app");
const nav = document.getElementById("nav");

let store = null, user = null, perfil = null, cid = null, casal = null;
let tarefas = [], mural = [], presentes = [], temasDoc = null, semanaDoc = null, desejosDoc = null;
const subs = [];
const S = { tela: "carregando", sub: null, aux: null };

// ---------- utilidades ----------
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, r = document) => r.querySelector(sel);
const $$ = (sel, r = document) => [...r.querySelectorAll(sel)];
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
function semanaDe(dt) {
  const d = new Date(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()));
  const dia = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - dia);
  const ini = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const n = Math.ceil(((d - ini) / 864e5 + 1) / 7);
  return `${d.getUTCFullYear()}-S${String(n).padStart(2, "0")}`;
}
const semanaAtual = () => semanaDe(new Date());
const mesDe = iso => iso.slice(0, 7);
function semente(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
const doDia = (lista, extra = "") => lista[Math.floor(semente(hoje() + extra)() * lista.length)];
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function codigoCasal() { const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; let s = ""; const r = crypto.getRandomValues(new Uint8Array(8)); r.forEach(b => s += A[b % A.length]); return s; }
const fonte = id => { const f = D.FONTES[id]; if (!f) return ""; return f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.ref)}</a>` : esc(f.ref); };
const par = () => casal && casal.membros ? casal.membros.find(m => m !== user.uid) : null;
const nomePar = () => { const p = par(); return p ? (casal.nomes && casal.nomes[p]) || "seu par" : null; };
const meuNome = () => (perfil && perfil.nome) || (user && user.nome) || "você";
function aviso(txt) { const t = $("#toast"); t.textContent = txt; t.classList.add("on"); clearTimeout(aviso.t); aviso.t = setTimeout(() => t.classList.remove("on"), 2600); }
function erroDb(e) {
  console.warn(e);
  if (e && (e.code === "permission-denied" || /permission/i.test(e.message || ""))) aviso("O banco ainda não liberou esta ação. Se o app acabou de ser instalado, falta colar as regras no Firebase.");
  else aviso("Não consegui salvar agora. Confira a internet e tente de novo.");
}
function vibra(ms = 12) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }

// ---------- histórico (voltar do celular) ----------
let _pop = false;
function ir(tela, sub = null, aux = null, substituir = false) {
  S.tela = tela; S.sub = sub; S.aux = aux; _topo = true;
  const st = { tela, sub, aux };
  try { (substituir ? history.replaceState : history.pushState).call(history, st, ""); } catch (e) {}
  render();
}
window.addEventListener("popstate", e => {
  const st = e.state;
  if (!st || !user || !cid) { if (st) { S.tela = st.tela; S.sub = st.sub; S.aux = st.aux; _topo = true; render(); } return; }
  S.tela = st.tela; S.sub = st.sub; S.aux = st.aux; _topo = true; render();
});
// Volta ao topo só quando a tela muda, não quando o par atualiza algo.
let _topo = true;
function topo() { if (_topo) { _topo = false; window.scrollTo(0, 0); } }

// ---------- linguagens ----------
function minhasLing() { return (perfil && perfil.linguagens) || []; }
function lingPar() { const p = par(); return p && casal.linguagens ? casal.linguagens[p] || [] : []; }
const nomeLing = l => D.LINGUAGENS[l] ? D.LINGUAGENS[l].nome.toLowerCase() : l;

// ---------- prática da semana (sinal comum, sem texto e sem autor) ----------
function pesosRecentes() {
  const sem = (temasDoc && temasDoc.semanas) || {};
  const atual = semanaAtual();
  const chaves = Object.keys(sem).filter(k => k < atual).sort().slice(-4);
  const p = {}; Object.keys(D.TEMAS).forEach(t => p[t] = 1);
  chaves.forEach((k, i) => { const fator = (i + 1) / chaves.length; for (const t in sem[k]) p[t] = (p[t] || 1) + sem[k][t] * 2 * fator; });
  return p;
}
function escolherPratica() {
  const sem = semanaAtual();
  const hist = (semanaDoc && semanaDoc.hist) || [];
  const p = pesosRecentes();
  const r = semente(cid + sem);
  const ruido = {}; Object.keys(p).forEach(t => ruido[t] = p[t] * (0.6 + r() * 0.8));
  const temas = Object.keys(ruido).sort((a, b) => ruido[b] - ruido[a]);
  for (const t of temas) {
    const ops = D.PRATICAS.filter(x => x.tema === t && !hist.slice(-6).includes(x.id));
    if (ops.length) return ops[Math.floor(r() * ops.length)];
  }
  return D.PRATICAS[0];
}
async function garantirSemana() {
  if (!cid) return;
  const sem = semanaAtual();
  if (semanaDoc && semanaDoc.semana === sem) return;
  const p = escolherPratica();
  const hist = ((semanaDoc && semanaDoc.hist) || []).concat(p.id).slice(-12);
  try { await store.salvarComum(cid, "semana", { semana: sem, pratica: p.id, tema: p.tema, hist, feita: {} }); } catch (e) { erroDb(e); }
}
const praticaDaSemana = () => D.PRATICAS.find(x => semanaDoc && x.id === semanaDoc.pratica) || null;
function licaoDaSemana() {
  const pr = praticaDaSemana(); const tema = pr ? pr.tema : "comunicacao";
  const mapa = { comunicacao: "cnv", conflito: "cavaleiros", tempo: "chamados", tarefas: "carga", intimidade: "controle", afeto: "chamados", confianca: "pergunta", dinheiro: "permanentes", familia: "permanentes", estresse: "inundacao" };
  return achaLicao(mapa[tema]);
}
function achaLicao(id) { for (const tr of D.ESCOLA) for (const l of tr.licoes) if (l.id === id) return { trilha: tr, licao: l }; return null; }

// ---------- leitura dos relatos ----------
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
function temasDoTexto(txt) {
  const n = norm(txt); const achados = [];
  for (const id in D.TEMAS) if (D.TEMAS[id].palavras.some(p => n.includes(norm(p)))) achados.push(id);
  return achados;
}
function temPerigo(txt) { const n = norm(txt); return D.PERIGO.some(p => n.includes(norm(p))); }
function cartaoAjuda(titulo) {
  return `<div class="card perigo"><h3>${esc(titulo || "Sua segurança vem primeiro")}</h3>
  <p>O que você escreveu pode ser sinal de perigo. Aqui o app não tenta melhorar a relação: o mais importante agora é você estar bem e em segurança.</p>
  <ul class="ajuda">${D.AJUDA.map(a => `<li><a href="tel:${a.n}">${a.n}</a> ${esc(a.t)}</li>`).join("")}</ul>
  <p class="mini">A Lei Maria da Penha reconhece como violência doméstica também a psicológica, a sexual, a patrimonial e a moral, não só a física. Um psicólogo ou o CRAS da sua cidade podem ajudar a pensar os próximos passos. Este registro fica só com você, e nada dele chega ao seu par.</p>
  <p class="mini">${fonte("mariadapenha")} · ${fonte("cvv")}</p></div>`;
}

// ---------- assinatura dos dados do casal ----------
function limparSubs() { while (subs.length) { try { subs.pop()(); } catch (e) {} } }
function assinarCasal() {
  limparSubs();
  subs.push(store.ouvirCasal(cid, d => { casal = d; if (!d) return; renderSuave(); }, erroDb));
  subs.push(store.ouvirLista(cid, "tarefas", l => { tarefas = l; renderSuave(); }, erroDb));
  subs.push(store.ouvirLista(cid, "mural", l => { mural = l.sort((a, b) => b.em - a.em); renderSuave(); }, erroDb));
  subs.push(store.ouvirLista(cid, "presentes", l => { presentes = l.sort((a, b) => b.em - a.em); renderSuave(); }, erroDb));
  subs.push(store.ouvirComum(cid, "temas", d => { temasDoc = d; }, erroDb));
  subs.push(store.ouvirComum(cid, "semana", d => { semanaDoc = d; if (!d || d.semana !== semanaAtual()) garantirSemana(); renderSuave(); }, erroDb));
  subs.push(store.ouvirComum(cid, "desejos", d => { desejosDoc = d; renderSuave(); }, erroDb));
}
let _rs = null;
function renderSuave() {
  // Não redesenha enquanto a pessoa digita.
  const a = document.activeElement;
  if (a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && a.type === "text"))) { clearTimeout(_rs); _rs = setTimeout(renderSuave, 1500); return; }
  clearTimeout(_rs); _rs = setTimeout(render, 60);
}

// ---------- início ----------
async function iniciar() {
  try { store = await criarStore(DEMO); }
  catch (e) { app.innerHTML = `<div class="tela"><div class="card"><h2>Não consegui carregar</h2><p>Confira a internet e recarregue a página.</p></div></div>`; return; }
  if (DEMO) montarDemo();
  store.aoMudarUsuario(async u => {
    user = u; perfil = null; cid = null; casal = null; limparSubs();
    // Nada de uma pessoa fica na memória quando outra entra no mesmo aparelho.
    relatos = null; meusDesejos = null; tarefas = []; mural = []; presentes = []; temasDoc = null; semanaDoc = null; desejosDoc = null;
    if (!u) { ir("entrar", null, null, true); return; }
    try { perfil = await store.perfil(u.uid); } catch (e) { erroDb(e); }
    if (!perfil || !perfil.aceitouEm) { ir("combinado", null, null, true); return; }
    if (!perfil.linguagens || !perfil.linguagens.length) { ir("linguagem", null, null, true); return; }
    if (!perfil.casal) { ir("conectar", null, null, true); return; }
    cid = perfil.casal; assinarCasal(); ir("hoje", null, null, true);
  });
}
function montarDemo() {
  const b = document.createElement("div"); b.className = "demo";
  b.innerHTML = `Modo de demonstração: tudo fica só neste aparelho. <button data-q="demo-a">Ser Ana</button><button data-q="demo-b">Ser Rafa</button><button data-z>Zerar</button>`;
  document.body.prepend(b);
  b.addEventListener("click", e => {
    const q = e.target.dataset.q; if (q) store.trocar(q);
    if (e.target.dataset.z !== undefined && confirm("Apagar tudo da demonstração?")) { store.zerar(); store.trocar(null); }
  });
}

// ---------- telas de entrada ----------
function telaEntrar() {
  nav.hidden = true;
  app.innerHTML = `<div class="tela entrada">
    <div class="logo ${window.ARTE ? "cena" : ""}">${window.ARTE ? window.ARTE.entrada : svgCoracoes()}</div>
    <h1>Diário de um Relacionamento</h1>
    <p class="lead">Um lugar para o casal cuidar do dia a dia: tarefas a dois, práticas que aproximam, presentes, uma escola sobre o outro e um diário que só você lê.</p>
    ${DEMO ? `<p>Escolha quem você é na barra de cima.</p>` : `<button class="bt grande" id="g">Entrar com Google</button>`}
    <p class="mini">Cada pessoa entra com a própria conta. Depois vocês se conectam por um código.</p>
    ${DEMO ? "" : `<p class="mini"><a href="?demo=1">Ver uma demonstração sem login</a></p>`}
  </div>`;
  const g = $("#g"); if (g) g.onclick = async () => { try { await store.entrar(); } catch (e) { aviso("Não consegui entrar. Tente de novo."); console.warn(e); } };
}

function telaCombinado() {
  nav.hidden = true;
  app.innerHTML = `<div class="tela">
    <h1>O combinado</h1>
    <p class="lead">Antes de começar, leia como o app funciona. O seu par lê e aceita o mesmo combinado quando entrar.</p>
    <div class="card"><ol class="combinado">
      <li><b>O diário é só seu.</b> O que você escreve sobre problemas fica guardado na sua parte e o seu par não consegue ler.</li>
      <li><b>O app lê o seu diário para ajudar o casal.</b> Ele identifica os temas (por exemplo, "casa e carga" ou "tempo juntos"), sem guardar texto nem autor na parte comum, e usa a soma dos temas dos dois para escolher a prática da semana e a lição da semana. A escolha muda só na segunda-feira seguinte, para que ninguém consiga ligar uma sugestão a um relato.</li>
      <li><b>O que é do casal os dois veem:</b> nomes, check-list, mural, presentes, prática da semana, as formas de carinho preferidas e, no jogo do apimentar, os itens marcados com sim ou talvez (a tela mostra só as coincidências).</li>
      <li><b>O Guia não é terapeuta.</b> É um orientador que conhece pesquisas sobre casais. Ele não substitui psicólogo. Se houver violência, ameaça, abuso ou risco de vida, ele não tenta salvar a relação: mostra onde pedir ajuda.</li>
      <li><b>Conteúdo para maiores de 18 anos</b>, com uma parte sobre sexo sempre baseada em consentimento.</li>
    </ol></div>
    <label class="campo">Como quer ser chamado(a)?<input type="text" id="nome" maxlength="40" value="${esc(meuNome() === "você" ? "" : meuNome())}"></label>
    <label class="chk"><input type="checkbox" id="c18"> Tenho 18 anos ou mais.</label>
    <label class="chk"><input type="checkbox" id="cok"> Entendi o combinado e quero usar o app assim.</label>
    <button class="bt grande" id="ok">Começar</button>
    <p class="mini"><a href="#" id="priv">Onde ficam os dados?</a></p>
  </div>`;
  $("#priv").onclick = e => { e.preventDefault(); aviso("Explicado em Perfil, depois de entrar."); };
  $("#ok").onclick = async () => {
    const nome = $("#nome").value.trim();
    if (!nome) return aviso("Escreva um nome.");
    if (!$("#c18").checked || !$("#cok").checked) return aviso("Marque as duas caixas para continuar.");
    try {
      await store.salvarPerfil(user.uid, { nome, aceitouEm: Date.now(), adulto: true, lembrete: "todos" });
      perfil = await store.perfil(user.uid);
      ir("linguagem", null, null, true);
    } catch (e) { erroDb(e); }
  };
}

function telaLinguagem() {
  const dentro = !!(perfil && perfil.casal);
  nav.hidden = !dentro;
  const modo = S.sub || "escolha";
  if (modo === "teste") return telaTeste();
  const atuais = minhasLing();
  app.innerHTML = `<div class="tela">
    ${dentro ? `<div class="topo"><span class="volta" id="vt">‹ voltar</span></div>` : ""}
    <h1>Como você se sente cuidado(a)?</h1>
    <p class="lead">Isso ajusta os presentes, os lembretes e as sugestões que o seu par recebe sobre você.</p>
    <button class="bt grande" id="teste">Fazer o teste (12 perguntas, 2 minutos)</button>
    <p class="mini">Ou, se você já sabe, escolha até duas:</p>
    <div class="lings">${Object.entries(D.LINGUAGENS).map(([id, l]) => `<button class="ling ${atuais.includes(id) ? "on" : ""}" data-l="${id}"><span>${l.ic}</span><b>${esc(l.nome)}</b><small>${esc(l.d)}</small></button>`).join("")}</div>
    <button class="bt" id="salva">Salvar escolha</button>
    <div class="card nota"><p>Inspirado nas cinco linguagens do amor de Gary Chapman. A revisão de Impett, Park e Muise (2024) encontrou pouca evidência de que cada pessoa tenha uma linguagem fixa; por isso aqui ela vale como preferência de agora, e o app sugere também as outras formas.</p><p class="mini">${fonte("chapman")} · ${fonte("impett")}</p></div>
  </div>`;
  const sel = new Set(atuais);
  $$(".ling").forEach(b => b.onclick = () => {
    const l = b.dataset.l;
    if (sel.has(l)) sel.delete(l); else { if (sel.size >= 2) return aviso("Escolha no máximo duas."); sel.add(l); }
    b.classList.toggle("on", sel.has(l));
  });
  $("#teste").onclick = () => ir("linguagem", "teste", { i: 0, r: [] });
  $("#salva").onclick = () => { if (!sel.size) return aviso("Escolha pelo menos uma."); salvarLing([...sel], null); };
  const vt = $("#vt"); if (vt) vt.onclick = () => history.back();
}
function telaTeste() {
  const st = S.aux || { i: 0, r: [] };
  const i = st.i;
  if (i >= D.TESTE.length) return resultadoTeste(st.r);
  const [a, ta, b, tb] = D.TESTE[i];
  app.innerHTML = `<div class="tela teste">
    <div class="topo"><span class="volta" id="vt">‹ voltar</span><span class="mini">${i + 1} de ${D.TESTE.length}</span></div>
    <div class="barra"><i style="width:${(i / D.TESTE.length) * 100}%"></i></div>
    <h2>O que faz você se sentir mais amado(a)?</h2>
    <button class="op" data-v="${a}">${esc(ta)}</button>
    <div class="ou">ou</div>
    <button class="op" data-v="${b}">${esc(tb)}</button>
  </div>`;
  $$(".op").forEach(o => o.onclick = () => { vibra(); ir("linguagem", "teste", { i: i + 1, r: st.r.concat(o.dataset.v) }, true); });
  $("#vt").onclick = () => { if (i > 0) ir("linguagem", "teste", { i: i - 1, r: st.r.slice(0, -1) }, true); else history.back(); };
}
function resultadoTeste(resps) {
  const vezes = {}, esc_ = {};
  D.TESTE.forEach(([a, , b]) => { vezes[a] = (vezes[a] || 0) + 1; vezes[b] = (vezes[b] || 0) + 1; });
  resps.forEach(r => esc_[r] = (esc_[r] || 0) + 1);
  const notas = Object.keys(D.LINGUAGENS).map(l => ({ l, v: (esc_[l] || 0) / (vezes[l] || 1) })).sort((x, y) => y.v - x.v);
  const top = notas.filter((n, k) => k === 0 || (k === 1 && n.v >= notas[0].v * 0.6)).map(n => n.l);
  app.innerHTML = `<div class="tela">
    <h1>Seu resultado</h1>
    <div class="card">${notas.map(n => `<div class="res"><span>${D.LINGUAGENS[n.l].ic} ${esc(D.LINGUAGENS[n.l].nome)}</span><div class="barra"><i style="width:${Math.round(n.v * 100)}%"></i></div></div>`).join("")}</div>
    <p>Mais forte agora: <b>${top.map(nomeLing).join(" e ")}</b>.</p>
    <button class="bt grande" id="ok">Usar este resultado</button>
    <button class="bt claro" id="refaz">Refazer</button>
  </div>`;
  $("#ok").onclick = () => salvarLing(top, notas);
  $("#refaz").onclick = () => ir("linguagem", "teste", { i: 0, r: [] }, true);
}
async function salvarLing(ls, notas) {
  try {
    await store.salvarPerfil(user.uid, { linguagens: ls, linguagensNotas: notas ? notas.map(n => [n.l, Math.round(n.v * 100)]) : null });
    perfil = await store.perfil(user.uid);
    if (cid) { await store.atualizarCasal(cid, { [`linguagens.${user.uid}`]: ls }); ir("perfil", null, null, true); aviso("Salvo."); }
    else ir("conectar", null, null, true);
  } catch (e) { erroDb(e); }
}

function telaConectar() {
  nav.hidden = true;
  const conv = (Q.get("c") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  app.innerHTML = `<div class="tela">
    <h1>Conectar o casal</h1>
    <p class="lead">Uma pessoa cria o casal e manda o código. A outra entra com ele.</p>
    <div class="card"><h3>Sou quem entra primeiro</h3><button class="bt" id="criar">Criar o nosso casal</button></div>
    <div class="card"><h3>Recebi um código</h3><label class="campo">Código<input type="text" id="cod" maxlength="8" value="${esc(conv)}" autocapitalize="characters"></label><button class="bt" id="entrar">Entrar no casal</button></div>
    <p class="mini"><a href="#" id="sair">Sair desta conta</a></p>
  </div>`;
  $("#criar").onclick = async () => {
    try { const c = codigoCasal(); await store.criarCasal(user.uid, meuNome(), c); await ligarAoCasal(c); }
    catch (e) { erroDb(e); }
  };
  $("#entrar").onclick = async () => {
    const c = $("#cod").value.trim().toUpperCase();
    if (c.length < 6) return aviso("Confira o código.");
    try { await store.entrarCasal(c, user.uid, meuNome()); await ligarAoCasal(c); }
    catch (e) { if (e.message === "cheio") aviso("Este casal já tem duas pessoas."); else if (e.message === "nao_achei" || (e.code === "permission-denied")) aviso("Não achei esse código, ou o casal já está completo."); else erroDb(e); }
  };
  $("#sair").onclick = e => { e.preventDefault(); store.sair(); };
}
async function ligarAoCasal(c) {
  await store.salvarPerfil(user.uid, { casal: c });
  perfil = await store.perfil(user.uid); cid = c;
  await store.atualizarCasal(c, { [`linguagens.${user.uid}`]: minhasLing() });
  assinarCasal(); ir("hoje", null, null, true);
}

// ---------- abas ----------
const ABAS = [["hoje", "🏠", "Hoje"], ["adois", "✅", "A dois"], ["presente", "🎁", "Presentes"], ["diario", "📓", "Diário"], ["escola", "🧭", "Escola"], ["apimentar", "🔥", "Nós"], ["guia", "🌿", "Guia"]];
function montarNav() {
  nav.hidden = false;
  nav.innerHTML = ABAS.map(([id, ic, t]) => `<button data-a="${id}" class="${S.tela === id ? "on" : ""}"><span>${ic}</span>${t}${id === "presente" && naoAbertos() ? `<i class="ponto"></i>` : ""}</button>`).join("");
  $$("button", nav).forEach(b => b.onclick = () => { vibra(8); if (S.tela !== b.dataset.a) ir(b.dataset.a); });
}
const naoAbertos = () => presentes.filter(p => p.para === user.uid && !p.aberto).length;
const LINHAS = {
  adois: "O que é dos dois, dividido às claras.",
  presente: "Um gesto pequeno, na hora certa.",
  diario: "Escreva sem filtro. Só você lê.",
  escola: "Entender o outro também se aprende.",
  apimentar: "Desejo com conversa e consentimento.",
  guia: "Uma conversa para clarear a cabeça."
};
function dataHoje() {
  try { const t = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); return t[0].toUpperCase() + t.slice(1); } catch (e) { return ""; }
}
function heroi() {
  const A = window.ARTE; if (!A || S.sub || !A[S.tela]) return "";
  const linha = S.tela === "hoje" ? dataHoje() : LINHAS[S.tela] || "";
  return `<div class="heroi h-${S.tela}">${A[S.tela]}${linha ? `<p>${esc(linha)}</p>` : ""}</div>`;
}
function cab(titulo, extra = "") {
  return `<header class="cab"><h1>${esc(titulo)}</h1><button class="perf" id="perf" aria-label="Perfil">${esc((meuNome()[0] || "?").toUpperCase())}</button></header>${heroi()}${extra}`;
}
const festa = (el) => { if (!window.FESTA) return; let x, y; if (el && el.getBoundingClientRect) { const r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; } window.FESTA(x, y); };
function pontosDoCasal() {
  const fp = semanaDoc && semanaDoc.feita ? Object.keys(semanaDoc.feita).length : 0;
  const hist = semanaDoc && semanaDoc.hist ? Math.max(0, semanaDoc.hist.length - 1) : 0;
  return tarefas.filter(t => t.feitoEm).length + mural.length + presentes.length + fp + hist;
}
function cartaoJardim() {
  if (!window.JARDIM) return "";
  const n = pontosDoCasal(), j = window.JARDIM(n);
  const nomes = ["Uma semente", "O broto", "As primeiras folhas", "A primeira flor", "Um canteiro", "Um jardim florido"];
  const prox = [2, 5, 10, 18, 30][j.fase];
  return `<div class="card jardim"><div>${j.svg}</div><div><div class="eti">O jardim de vocês</div><h3>${nomes[j.fase]}</h3>
    <p class="mini">Cresce com o que vocês fazem juntos: tarefas feitas, bilhetes no mural, presentes e práticas da semana.${prox ? ` ${prox - n === 1 ? "Falta 1 gesto" : `Faltam ${prox - n} gestos`} para a próxima fase.` : ""}</p></div></div>`;
}
function ligarCab() { const p = $("#perf"); if (p) p.onclick = () => ir("perfil"); }

// ---------- Hoje ----------
function telaHoje() {
  const p = nomePar();
  const pr = praticaDaSemana();
  const dica = doDia(D.DICAS);
  const tipo = (perfil && perfil.lembrete) || "todos";
  const lemb = doDia(D.LEMBRETES[tipo] || D.LEMBRETES.todos, "l");
  const pend = tarefas.filter(t => !feita(t) && (t.r === "dia")).length;
  const recebidos = presentes.filter(x => x.para === user.uid && !x.aberto);
  const lp = lingPar();
  const lic = licaoDaSemana();
  const feitaPr = semanaDoc && semanaDoc.feita ? semanaDoc.feita : {};
  app.innerHTML = cab(`Olá, ${meuNome()}`) + `<div class="tela">
    ${!p ? `<div class="card destaque"><h3>Falta o seu par</h3><p>Mande este código para ele(a) entrar: <b class="codigo">${esc(cid)}</b></p>
      <a class="bt" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`Vamos usar o Diário de um Relacionamento? Entre por aqui e use o código ${cid}: ${location.origin}${location.pathname}?c=${cid}`)}">Mandar pelo WhatsApp</a>
      <button class="bt claro" id="copia">Copiar o link</button></div>` : `<p class="lead">Você e ${esc(p)}.</p>`}
    ${recebidos.length ? `<button class="card presente-novo" id="abrir">🎁 <b>${esc(p || "Seu par")} mandou ${recebidos.length > 1 ? recebidos.length + " presentes" : "um presente"}.</b> Toque para abrir.</button>` : ""}
    ${pr ? `<div class="card pratica"><div class="eti">Prática da semana · ${esc(pr.tempo)}</div><h2>${esc(pr.t)}</h2>
      <ol>${pr.passos.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <div class="linha">${[user.uid, par()].filter(Boolean).map(u => `<span class="selo ${feitaPr[u] ? "on" : ""}">${feitaPr[u] ? "✓" : "○"} ${esc(u === user.uid ? "Você" : p)}</span>`).join("")}
      ${feitaPr[user.uid] ? "" : `<button class="bt mini-bt" id="fiz">Fizemos</button>`}</div>
      <p class="fonte">${fonte(pr.f)}</p></div>` : ""}
    ${p ? cartaoJardim() : ""}
    ${lp.length ? `<div class="card"><div class="eti">Para cuidar de ${esc(p)}</div><p>${esc(p)} se sente mais cuidado(a) com <b>${lp.map(nomeLing).join(" e ")}</b>. ${esc(sugestaoPara(lp))}</p><button class="bt claro" id="irpres">Mandar um presente</button></div>` : ""}
    <div class="card"><div class="eti">Lembrete do dia</div><p>${esc(lemb.t)}</p><p class="fonte">${fonte(lemb.f)}</p></div>
    <div class="card"><div class="eti">Dica do dia</div><p>${esc(dica.t)}</p><p class="fonte">${fonte(dica.f)}</p></div>
    ${lic ? `<button class="card link" id="lic"><div class="eti">Lição da semana</div><b>${esc(lic.licao.t)}</b> <span class="mini">${esc(lic.trilha.nome)}</span></button>` : ""}
    <button class="card link" id="tar"><div class="eti">Check-list de hoje</div>${pend ? `<b>${pend}</b> ${pend > 1 ? "itens do dia ainda abertos" : "item do dia ainda aberto"}` : "Tudo do dia feito, ou nada marcado para hoje."}</button>
    <div class="card"><div class="eti">Mural de carinho</div>
      <div class="mural">${mural.slice(0, 6).map(m => `<div class="nota-m ${m.de === user.uid ? "minha" : ""}"><p>${esc(m.texto)}</p><small>${esc(m.de === user.uid ? "você" : (casal.nomes[m.de] || ""))}</small></div>`).join("") || `<p class="mini">Ainda vazio. Escreva um agradecimento concreto.</p>`}</div>
      <div class="add"><input type="text" id="mtxt" maxlength="200" placeholder="Obrigado(a) por..."><button class="bt" id="madd">Pôr</button></div></div>
  </div>`;
  ligarCab();
  const c = $("#copia"); if (c) c.onclick = () => { navigator.clipboard && navigator.clipboard.writeText(`${location.origin}${location.pathname}?c=${cid}`); aviso("Link copiado."); };
  const ab = $("#abrir"); if (ab) ab.onclick = () => ir("presente", "recebidos");
  const f = $("#fiz"); if (f) f.onclick = async () => { vibra(); festa(f); try { await store.salvarComum(cid, "semana", { feita: { [user.uid]: Date.now() } }); } catch (e) { erroDb(e); } };
  const ip = $("#irpres"); if (ip) ip.onclick = () => ir("presente");
  const l = $("#lic"); if (l) l.onclick = () => ir("escola", lic.trilha.id, lic.licao.id);
  $("#tar").onclick = () => ir("adois");
  $("#madd").onclick = async () => {
    const t = $("#mtxt").value.trim(); if (!t) return;
    festa($("#madd"));
    try { await store.salvarItem(cid, "mural", novoId(), { texto: t, de: user.uid, em: Date.now() }); $("#mtxt").value = ""; vibra(); } catch (e) { erroDb(e); }
  };
}
function sugestaoPara(ls) {
  const m = { palavras: "Um elogio concreto ou uma carta pesa muito.", tempo: "Atenção inteira, sem celular, vale mais que presente.", presentes: "Uma lembrancinha que mostre que você prestou atenção funciona bem.", servico: "Aliviar o dia dele(a), assumindo uma tarefa inteira, fala alto.", toque: "Abraço, mão dada e cafuné fazem diferença." };
  return m[ls[0]] || "";
}

// ---------- A dois (check-list) ----------
function feita(t) {
  if (!t.feitoEm) return false;
  const d = new Date(t.feitoEm), agora = new Date();
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  if (t.r === "dia") return iso === hoje();
  if (t.r === "semana") return semanaDe(d) === semanaDe(agora);
  if (t.r === "mes") return mesDe(iso) === mesDe(hoje());
  return true;
}
const REP = { dia: "todo dia", semana: "toda semana", mes: "todo mês", uma: "uma vez" };
function telaAdois() {
  if (S.sub === "sugestoes") return telaSugestoes();
  const p = nomePar() || "par";
  const grupos = {};
  tarefas.forEach(t => (grupos[t.cat || "outro"] = grupos[t.cat || "outro"] || []).push(t));
  const contaDono = u => tarefas.filter(t => t.dono === u).length;
  app.innerHTML = cab("A dois") + `<div class="tela">
    <p class="lead">Cada tarefa pode ter um dono que lembra, planeja e faz (método Fair Play, de Eve Rodsky).</p>
    ${tarefas.length ? `<div class="divisao"><span>Você: <b>${contaDono(user.uid)}</b></span><span>${esc(p)}: <b>${contaDono(par())}</b></span><span>Os dois: <b>${tarefas.filter(t => t.dono === "nos").length}</b></span></div>` : ""}
    ${Object.keys(D.CATS).filter(c => grupos[c]).map(c => `<h3 class="sec">${esc(D.CATS[c])}</h3><div class="lista">${grupos[c].sort((a, b) => (a.criadoEm || 0) - (b.criadoEm || 0)).map(t => itemTarefa(t)).join("")}</div>`).join("") || `<div class="card"><p>Ainda não há tarefas. Comece pelas sugestões.</p></div>`}
    <button class="bt claro" id="sug">Ver sugestões de tarefas</button>
    <div class="card"><h3>Nova tarefa</h3>
      <label class="campo">O quê<input type="text" id="tt" maxlength="80"></label>
      <div class="linha3"><label class="campo">Grupo<select id="tc">${Object.entries(D.CATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
      <label class="campo">Repete<select id="tr">${Object.entries(REP).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
      <label class="campo">Dono<select id="td"><option value="${user.uid}">Eu</option>${par() ? `<option value="${par()}">${esc(p)}</option>` : ""}<option value="nos">Os dois</option></select></label></div>
      <button class="bt" id="tadd">Adicionar</button></div>
    <p class="fonte">${fonte("rodsky")}</p>
  </div>`;
  ligarCab();
  $$(".tarefa input[type=checkbox]").forEach(ch => ch.onchange = async () => {
    const id = ch.closest(".tarefa").dataset.id; vibra(); if (ch.checked) festa(ch);
    try { await store.salvarItem(cid, "tarefas", id, ch.checked ? { feitoEm: Date.now(), feitoPor: user.uid } : { feitoEm: null, feitoPor: null }); } catch (e) { erroDb(e); }
  });
  $$(".tarefa select").forEach(sel => sel.onchange = async () => { try { await store.salvarItem(cid, "tarefas", sel.closest(".tarefa").dataset.id, { dono: sel.value }); } catch (e) { erroDb(e); } });
  $$(".tarefa .x").forEach(x => x.onclick = async () => { if (!confirm("Tirar esta tarefa da lista?")) return; try { await store.apagarItem(cid, "tarefas", x.closest(".tarefa").dataset.id); } catch (e) { erroDb(e); } });
  $("#sug").onclick = () => ir("adois", "sugestoes");
  $("#tadd").onclick = async () => {
    const t = $("#tt").value.trim(); if (!t) return aviso("Escreva a tarefa.");
    try { await store.salvarItem(cid, "tarefas", novoId(), { t, cat: $("#tc").value, r: $("#tr").value, dono: $("#td").value, criadoEm: Date.now(), por: user.uid }); $("#tt").value = ""; } catch (e) { erroDb(e); }
  };
}
function itemTarefa(t) {
  const ok = feita(t);
  const quem = t.feitoPor && ok ? (t.feitoPor === user.uid ? "você" : nomePar()) : "";
  return `<div class="tarefa ${ok ? "ok" : ""}" data-id="${esc(t.id)}">
    <label><input type="checkbox" ${ok ? "checked" : ""}><span>${esc(t.t)}</span></label>
    <div class="meta"><small>${esc(REP[t.r] || "")}${quem ? " · feito por " + esc(quem) : ""}</small>
    <select aria-label="Dono"><option value="${user.uid}" ${t.dono === user.uid ? "selected" : ""}>Eu</option>${par() ? `<option value="${par()}" ${t.dono === par() ? "selected" : ""}>${esc(nomePar())}</option>` : ""}<option value="nos" ${t.dono === "nos" || !t.dono ? "selected" : ""}>Os dois</option></select>
    <button class="x" aria-label="Tirar">✕</button></div></div>`;
}
function telaSugestoes() {
  const ja = new Set(tarefas.map(t => t.t));
  app.innerHTML = cab("Sugestões") + `<div class="tela"><div class="topo"><span class="volta" id="vt">‹ voltar</span></div>
    <p class="lead">Toque para pôr no check-list de vocês.</p>
    ${Object.keys(D.CATS).filter(c => D.TAREFAS.some(x => x.cat === c)).map(c => `<h3 class="sec">${D.CATS[c]}</h3><div class="lista">${D.TAREFAS.filter(x => x.cat === c).map((x, i) => `<button class="sug ${ja.has(x.t) ? "on" : ""}" data-i="${D.TAREFAS.indexOf(x)}" ${ja.has(x.t) ? "disabled" : ""}>${ja.has(x.t) ? "✓" : "+"} ${esc(x.t)} <small>${REP[x.r]}</small></button>`).join("")}</div>`).join("")}
  </div>`;
  ligarCab();
  $("#vt").onclick = () => history.back();
  $$(".sug").forEach(b => b.onclick = async () => {
    const x = D.TAREFAS[+b.dataset.i];
    try { await store.salvarItem(cid, "tarefas", novoId(), { t: x.t, cat: x.cat, r: x.r, dono: "nos", criadoEm: Date.now(), por: user.uid }); b.disabled = true; b.classList.add("on"); vibra(); } catch (e) { erroDb(e); }
  });
}

// ---------- Presentes ----------
function telaPresente() {
  const p = nomePar();
  if (S.sub === "recebidos") return telaRecebidos();
  if (S.sub === "montar") return telaMontar();
  const lp = lingPar();
  const ordem = D.PRESENTES.slice().sort((a, b) => (lp.includes(b.l) ? 1 : 0) - (lp.includes(a.l) ? 1 : 0));
  const meus = presentes.filter(x => x.de === user.uid).slice(0, 8);
  const rec = presentes.filter(x => x.para === user.uid);
  app.innerHTML = cab("Presentes") + `<div class="tela">
    ${!p ? `<div class="card"><p>Os presentes chegam quando o seu par entrar no casal.</p></div>` : `<p class="lead">Mande algo para ${esc(p)}. ${lp.length ? `Os marcados com ★ combinam com o que ${esc(p)} disse que mais gosta.` : ""}</p>`}
    <button class="card link" id="rec"><div class="eti">Recebidos</div>${rec.length ? `${rec.length} no total${naoAbertos() ? `, <b>${naoAbertos()} para abrir</b>` : ""}` : "Nenhum ainda."}</button>
    <div class="grade">${ordem.map(x => `<button class="pres ${lp.includes(x.l) ? "combina" : ""}" data-id="${x.id}" ${p ? "" : "disabled"}><span>${x.ic}</span>${esc(x.t)}${lp.includes(x.l) ? `<i>★</i>` : ""}</button>`).join("")}</div>
    ${meus.length ? `<h3 class="sec">Você mandou</h3><div class="lista">${meus.map(x => `<div class="enviado">${esc(iconeDe(x.tipo))} ${esc(tituloDe(x.tipo))} <small>${x.resgatado ? "resgatado" : x.aberto ? "aberto" : "ainda não aberto"}</small></div>`).join("")}</div>` : ""}
    <div class="card nota"><p>Os presentes daqui vivem dentro do app: nada é comprado nem cobrado. Quer mandar flores de verdade? Procure uma floricultura da sua cidade que entregue: <a href="https://www.google.com/maps/search/floricultura+entrega" target="_blank" rel="noopener">floriculturas perto de você</a>.</p></div>
  </div>`;
  ligarCab();
  $("#rec").onclick = () => ir("presente", "recebidos");
  $$(".pres").forEach(b => b.onclick = () => ir("presente", "montar", b.dataset.id));
}
const iconeDe = id => (D.PRESENTES.find(x => x.id === id) || {}).ic || "🎁";
const tituloDe = id => (D.PRESENTES.find(x => x.id === id) || {}).t || "Presente";
function telaMontar() {
  const g = D.PRESENTES.find(x => x.id === S.aux); if (!g) return ir("presente", null, null, true);
  const p = nomePar();
  const precisaTexto = g.id === "carta" || g.id === "elogio";
  const ideias = g.id === "elogio" ? D.ELOGIOS : [];
  app.innerHTML = cab("Presentes") + `<div class="tela"><div class="topo"><span class="volta" id="vt">‹ voltar</span></div>
    <div class="embrulho"><span class="grande-ic">${g.ic}</span><h2>${esc(g.t)}</h2><p class="mini">para ${esc(p)}</p></div>
    ${ideias.length ? `<p class="mini">Ideias (toque para usar e depois deixe com a sua cara):</p><div class="chips">${ideias.map((e, i) => `<button class="chip" data-i="${i}">${esc(e)}</button>`).join("")}</div>` : ""}
    <label class="campo">${precisaTexto ? "Sua mensagem" : "Bilhete (opcional)"}<textarea id="msg" maxlength="${g.id === "carta" ? 2000 : 300}" rows="${g.id === "carta" ? 8 : 3}"></textarea></label>
    ${g.id === "musica" ? `<label class="campo">Link da música (YouTube, Spotify...)<input type="text" id="lk" placeholder="https://"></label>` : ""}
    <button class="bt grande" id="env">Mandar para ${esc(p)}</button>
  </div>`;
  ligarCab();
  $("#vt").onclick = () => history.back();
  $$(".chip").forEach(c => c.onclick = () => { $("#msg").value = ideias[+c.dataset.i]; });
  $("#env").onclick = async () => {
    const texto = $("#msg").value.trim();
    if (precisaTexto && !texto) return aviso("Escreva a mensagem.");
    let link = "";
    if (g.id === "musica") { link = ($("#lk").value || "").trim(); if (link && !/^https:\/\//i.test(link)) return aviso("O link precisa começar com https://"); }
    try {
      await store.salvarItem(cid, "presentes", novoId(), { tipo: g.id, texto, link, de: user.uid, para: par(), em: Date.now(), aberto: false, vale: !!g.vale, resgatado: false });
      vibra(30); festa(); aviso(`Mandado para ${p}.`); ir("presente", null, null, true);
    } catch (e) { erroDb(e); }
  };
}
function telaRecebidos() {
  const rec = presentes.filter(x => x.para === user.uid);
  app.innerHTML = cab("Recebidos") + `<div class="tela"><div class="topo"><span class="volta" id="vt">‹ voltar</span></div>
    ${rec.map(x => `<div class="card recebido ${x.aberto ? "" : "fechado"}" data-id="${esc(x.id)}">
      ${x.aberto ? `<div class="abre"><span class="grande-ic">${iconeDe(x.tipo)}</span><h3>${esc(tituloDe(x.tipo))}</h3>
        ${x.texto ? `<p class="carta">${esc(x.texto)}</p>` : ""}
        ${x.link && /^https:\/\//i.test(x.link) ? `<p><a href="${esc(x.link)}" target="_blank" rel="noopener">Ouvir a música</a></p>` : ""}
        <small>de ${esc(nomePar() || "")} · ${new Date(x.em).toLocaleDateString("pt-BR")}</small>
        ${x.vale ? (x.resgatado ? `<p class="selo on">✓ Vale resgatado</p>` : `<button class="bt mini-bt resg">Resgatar o vale</button>`) : ""}</div>`
      : `<button class="embrulhado">🎁<br><b>Toque para abrir</b></button>`}
    </div>`).join("") || `<div class="card"><p>Nenhum presente ainda.</p></div>`}
  </div>`;
  ligarCab();
  $("#vt").onclick = () => history.back();
  $$(".embrulhado").forEach(b => b.onclick = async () => {
    const id = b.closest(".recebido").dataset.id; vibra(40); festa(b);
    b.classList.add("abrindo");
    setTimeout(async () => { try { await store.salvarItem(cid, "presentes", id, { aberto: true, abertoEm: Date.now() }); } catch (e) { erroDb(e); } }, 450);
  });
  $$(".resg").forEach(b => b.onclick = async () => {
    const id = b.closest(".recebido").dataset.id;
    try { await store.salvarItem(cid, "presentes", id, { resgatado: true, resgatadoEm: Date.now() }); aviso("Vale resgatado. Combine com o seu par."); } catch (e) { erroDb(e); }
  });
}

// ---------- Diário (privado) ----------
let relatos = null;
async function carregarRelatos() {
  try { relatos = (await store.listarPriv(cid, user.uid, "relatos")).sort((a, b) => b.em - a.em); } catch (e) { relatos = []; erroDb(e); }
}
function telaDiario() {
  if (relatos === null) { app.innerHTML = cab("Diário") + `<div class="tela"><p>Abrindo...</p></div>`; ligarCab(); carregarRelatos().then(() => S.tela === "diario" && render()); return; }
  if (S.sub === "depois") return telaDepois();
  app.innerHTML = cab("Diário") + `<div class="tela">
    <div class="card cadeado">🔒 Só você lê o que escreve aqui. ${esc(nomePar() || "Seu par")} não vê o texto nem sabe quando você escreve.</div>
    <div class="card"><h3>O que está pesando?</h3>
      <textarea id="rt" rows="5" maxlength="3000" placeholder="Escreva do seu jeito. Pode ser um desabafo."></textarea>
      <p class="mini">Sobre o quê? (o app sugere enquanto você escreve; ajuste se precisar)</p>
      <div class="chips" id="tch">${Object.entries(D.TEMAS).map(([id, t]) => `<button class="chip" data-t="${id}">${t.ic} ${esc(t.nome)}</button>`).join("")}</div>
      <p class="mini">Quanto está pesando?</p>
      <input type="range" id="ri" min="1" max="5" value="3"><div class="escala"><span>leve</span><span>muito</span></div>
      <label class="chk"><input type="checkbox" id="rp"> Estou com medo ou em perigo</label>
      <button class="bt grande" id="rs">Guardar no diário</button>
    </div>
    ${relatos.length ? `<h3 class="sec">Seus relatos</h3>${relatos.map(r => `<div class="card relato" data-id="${esc(r.id)}"><small>${new Date(r.em).toLocaleDateString("pt-BR")} · ${(r.temas || []).map(t => D.TEMAS[t] ? D.TEMAS[t].ic : "").join(" ")}${r.perigo ? " · ⚠️" : ""}</small><p>${esc(r.texto)}</p><button class="x apaga">apagar</button></div>`).join("")}` : ""}
  </div>`;
  ligarCab();
  const sel = new Set(); let manual = false;
  const marca = () => $$("#tch .chip").forEach(c => c.classList.toggle("on", sel.has(c.dataset.t)));
  $("#rt").oninput = () => { if (manual) return; sel.clear(); temasDoTexto($("#rt").value).forEach(t => sel.add(t)); marca(); };
  $$("#tch .chip").forEach(c => c.onclick = () => { manual = true; sel.has(c.dataset.t) ? sel.delete(c.dataset.t) : sel.add(c.dataset.t); marca(); });
  $("#rs").onclick = async () => {
    const texto = $("#rt").value.trim(); if (!texto) return aviso("Escreva algo antes.");
    const perigo = $("#rp").checked || temPerigo(texto);
    const temas = [...sel];
    const r = { texto, temas, intensidade: +$("#ri").value, perigo, em: Date.now() };
    try {
      await store.salvarPriv(cid, user.uid, "relatos", novoId(), r);
      // Sinal comum: só os temas, sem texto e sem autor. Nunca quando há perigo.
      if (!perigo && temas.length) await store.somarTemas(cid, semanaAtual(), temas);
      relatos = null; await carregarRelatos();
      ir("diario", "depois", { perigo, temas }, true);
    } catch (e) { erroDb(e); }
  };
  $$(".relato .apaga").forEach(b => b.onclick = async () => {
    if (!confirm("Apagar este relato para sempre?")) return;
    try { await store.apagarPriv(cid, user.uid, "relatos", b.closest(".relato").dataset.id); relatos = null; render(); } catch (e) { erroDb(e); }
  });
}
function telaDepois() {
  const { perigo, temas } = S.aux || {};
  if (perigo) {
    app.innerHTML = cab("Diário") + `<div class="tela">${cartaoAjuda()}<button class="bt claro" id="vt">Voltar ao diário</button></div>`;
    ligarCab(); $("#vt").onclick = () => ir("diario", null, null, true); return;
  }
  const prs = (temas || []).map(t => D.PRATICAS.find(p => p.tema === t)).filter(Boolean).slice(0, 2);
  const lics = (temas || []).map(t => ({ comunicacao: "cnv", conflito: "inicio", tempo: "chamados", tarefas: "carga", intimidade: "responsivo", afeto: "chamados", confianca: "pergunta", dinheiro: "permanentes", familia: "permanentes", estresse: "inundacao" }[t])).filter(Boolean).map(achaLicao).filter(Boolean).slice(0, 2);
  app.innerHTML = cab("Diário") + `<div class="tela">
    <div class="card"><h3>Guardado.</h3><p>Só você vê este texto. Os temas entram, sem texto e sem seu nome, na soma que escolhe a prática do casal da próxima semana.</p></div>
    <div class="card"><div class="eti">O que você pode fazer agora</div>
      <p>Antes de conversar, tente dizer o que sente e do que precisa, sem acusar. Por exemplo: "eu fico... quando... e preciso de...".</p><p class="fonte">${fonte("rosenberg")}</p></div>
    ${prs.map(p => `<div class="card"><div class="eti">Prática que pode ajudar</div><h3>${esc(p.t)}</h3><ol>${p.passos.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p class="fonte">${fonte(p.f)}</p></div>`).join("")}
    ${lics.map(l => `<button class="card link" data-tr="${l.trilha.id}" data-l="${l.licao.id}"><div class="eti">Para entender melhor</div><b>${esc(l.licao.t)}</b></button>`).join("")}
    <button class="bt" id="guia">Conversar com o Guia sobre isso</button>
    <button class="bt claro" id="vt">Voltar ao diário</button>
  </div>`;
  ligarCab();
  $$("[data-tr]").forEach(b => b.onclick = () => ir("escola", b.dataset.tr, b.dataset.l));
  $("#guia").onclick = () => ir("guia", null, "relato");
  $("#vt").onclick = () => ir("diario", null, null, true);
}

// ---------- Escola ----------
function lidas() { try { return JSON.parse(localStorage.getItem("casal-lidas-" + user.uid)) || {}; } catch (e) { return {}; } }
function telaEscola() {
  const L = lidas();
  if (S.sub && S.aux) {
    const a = achaLicao(S.aux); if (!a) return ir("escola", null, null, true);
    const { trilha, licao } = a;
    L[licao.id] = 1; localStorage.setItem("casal-lidas-" + user.uid, JSON.stringify(L));
    const i = trilha.licoes.indexOf(licao), prox = trilha.licoes[i + 1];
    app.innerHTML = cab("Escola") + `<div class="tela licao"><div class="topo"><span class="volta" id="vt">‹ ${esc(trilha.nome)}</span></div>
      <h2>${esc(licao.t)}</h2>${licao.p.map(x => `<p>${esc(x)}</p>`).join("")}
      <div class="card pratica"><div class="eti">Na prática</div><p>${esc(licao.pr)}</p></div>
      <p class="fonte">Fonte: ${fonte(licao.f)}</p>
      ${prox ? `<button class="bt" id="px">Próxima: ${esc(prox.t)}</button>` : ""}
      <button class="bt claro" id="pg">Perguntar ao Guia sobre isto</button></div>`;
    ligarCab();
    $("#vt").onclick = () => ir("escola", trilha.id, null, true);
    const px = $("#px"); if (px) px.onclick = () => ir("escola", trilha.id, prox.id, true);
    $("#pg").onclick = () => ir("guia", null, "licao:" + licao.id);
    return;
  }
  if (S.sub) {
    const tr = D.ESCOLA.find(t => t.id === S.sub); if (!tr) return ir("escola", null, null, true);
    app.innerHTML = cab("Escola") + `<div class="tela"><div class="topo"><span class="volta" id="vt">‹ trilhas</span></div>
      <h2>${tr.ic} ${esc(tr.nome)}</h2>
      ${tr.licoes.map(l => `<button class="card link" data-l="${l.id}">${L[l.id] ? "✓ " : ""}<b>${esc(l.t)}</b></button>`).join("")}</div>`;
    ligarCab();
    $("#vt").onclick = () => ir("escola", null, null, true);
    $$("[data-l]").forEach(b => b.onclick = () => ir("escola", tr.id, b.dataset.l));
    return;
  }
  const lic = licaoDaSemana();
  app.innerHTML = cab("Escola") + `<div class="tela">
    <p class="lead">O que a pesquisa sobre casais diz, em lições curtas, cada uma com algo para fazer. Vale para qualquer casal e qualquer gênero.</p>
    ${lic ? `<button class="card link destaque" data-tr="${lic.trilha.id}" data-l="${lic.licao.id}"><div class="eti">Lição da semana</div><b>${esc(lic.licao.t)}</b></button>` : ""}
    ${D.ESCOLA.map(t => `<button class="card link trilha" data-t="${t.id}"><span class="ic">${t.ic}</span><b>${esc(t.nome)}</b><small>${t.licoes.filter(l => L[l.id]).length} de ${t.licoes.length}</small></button>`).join("")}
    <div class="card"><div class="eti">Lembretes do dia</div><p>Escolha para quem os lembretes da tela Hoje são pensados.</p>
      <div class="chips">${[["todos", "Qualquer casal"], ["homem", "Homem com mulher"], ["mulher", "Mulher com homem"]].map(([k, v]) => `<button class="chip ${((perfil && perfil.lembrete) || "todos") === k ? "on" : ""}" data-lb="${k}">${v}</button>`).join("")}</div>
      <p class="mini">Os lembretes para casais de homem e mulher vêm de pesquisas feitas com esses casais (por exemplo, Gottman e colegas, 1998; IBGE, 2022) e trazem a fonte.</p></div>
  </div>`;
  ligarCab();
  $$("[data-t]").forEach(b => b.onclick = () => ir("escola", b.dataset.t));
  $$("[data-tr]").forEach(b => b.onclick = () => ir("escola", b.dataset.tr, b.dataset.l));
  $$("[data-lb]").forEach(b => b.onclick = async () => { try { await store.salvarPerfil(user.uid, { lembrete: b.dataset.lb }); perfil.lembrete = b.dataset.lb; render(); aviso("Lembretes ajustados."); } catch (e) { erroDb(e); } });
}

// ---------- Nós (apimentar) ----------
let meusDesejos = null;
function telaApimentar() {
  const sub = S.sub || "inicio";
  if (sub === "jogo") return telaJogo();
  if (sub === "ideias") {
    app.innerHTML = cab("Nós") + `<div class="tela"><div class="topo"><span class="volta" id="vt">‹ voltar</span></div>
      <h2>Ideias para a semana</h2><p class="mini">Tudo combinado antes, e qualquer um pode parar a qualquer momento.</p>
      ${D.IDEIAS.map(x => `<div class="card"><h3>${esc(x.t)}</h3><ol>${x.passos.map(p => `<li>${esc(p)}</li>`).join("")}</ol><p class="fonte">${fonte(x.f)}</p></div>`).join("")}</div>`;
    ligarCab(); $("#vt").onclick = () => history.back(); return;
  }
  const tr = D.ESCOLA.find(t => t.id === "desejo");
  app.innerHTML = cab("Nós") + `<div class="tela">
    <div class="card adulto"><b>Só para maiores de 18.</b> Aqui o ponto de partida é o consentimento: sim livre, talvez é não por enquanto, e qualquer um pode mudar de ideia no meio, sem explicar.</div>
    <button class="card link destaque" id="jogo"><div class="eti">Jogo</div><b>Sim, talvez, não</b><p class="mini">Cada um marca sozinho. Quando os dois terminam, aparece só o que coincide.</p></button>
    <button class="card link" id="ideias"><div class="eti">Ideias</div><b>${D.IDEIAS.length} ideias para apimentar</b></button>
    <button class="card link" id="trilha"><div class="eti">Escola</div><b>${tr.ic} ${esc(tr.nome)}</b> <small>${tr.licoes.length} lições</small></button>
  </div>`;
  ligarCab();
  $("#jogo").onclick = () => ir("apimentar", "jogo");
  $("#ideias").onclick = () => ir("apimentar", "ideias");
  $("#trilha").onclick = () => ir("escola", "desejo");
}
async function carregarDesejos() { try { meusDesejos = (await store.lerPriv(cid, user.uid, "itens", "desejos")) || { r: {} }; } catch (e) { meusDesejos = { r: {} }; erroDb(e); } }
function telaJogo() {
  if (meusDesejos === null) { app.innerHTML = cab("Nós") + `<div class="tela"><p>Abrindo...</p></div>`; ligarCab(); carregarDesejos().then(() => S.tela === "apimentar" && render()); return; }
  const r = meusDesejos.r || {};
  const dd = desejosDoc || {};
  const pronto = dd.prontos || {};
  const p = par(), pn = nomePar();
  const ambos = p && pronto[user.uid] && pronto[p];
  let coinc = "";
  if (ambos) {
    const a = new Set(dd[user.uid] || []), b = dd[p] || [];
    const lista = D.DESEJOS.filter(x => a.has(x.id) && b.includes(x.id));
    coinc = `<div class="card destaque"><h3>O que coincide</h3>${lista.length ? `<ul class="coinc">${lista.map(x => `<li>${esc(x.t)}</li>`).join("")}</ul><p class="mini">Coincidir é convite para conversar, não promessa. O combinado vale na hora.</p>` : `<p>Nada coincidiu desta vez. Tudo bem: conversem sobre o que cada um gostaria, sem pressão.</p>`}</div>`;
  }
  app.innerHTML = cab("Nós") + `<div class="tela"><div class="topo"><span class="volta" id="vt">‹ voltar</span></div>
    <h2>Sim, talvez, não</h2>
    <p class="mini">Seus "não" ficam só na sua parte. Os itens com sim ou talvez vão para a parte do casal, e a tela mostra só o que os dois marcaram. Responda com sinceridade: quem marcar tudo como sim fica sabendo dos sins do outro.</p>
    ${coinc}
    ${!ambos && pronto[user.uid] ? `<div class="card"><p>Você terminou. Falta ${esc(pn || "seu par")} terminar.</p></div>` : ""}
    <div class="lista">${D.DESEJOS.map(x => `<div class="desejo" data-id="${x.id}"><span>${esc(x.t)}</span><div class="stn">${[["s", "Sim"], ["t", "Talvez"], ["n", "Não"]].map(([k, v]) => `<button data-v="${k}" class="${r[x.id] === k ? "on " + k : ""}">${v}</button>`).join("")}</div></div>`).join("")}</div>
    <button class="bt grande" id="pr">${pronto[user.uid] ? "Atualizar minhas respostas" : "Terminei"}</button>
  </div>`;
  ligarCab();
  $("#vt").onclick = () => history.back();
  $$(".desejo .stn button").forEach(b => b.onclick = () => {
    const id = b.closest(".desejo").dataset.id; r[id] = b.dataset.v; meusDesejos.r = r;
    $$("button", b.parentNode).forEach(x => x.className = x === b ? "on " + x.dataset.v : ""); vibra(6);
  });
  $("#pr").onclick = async () => {
    const faltam = D.DESEJOS.filter(x => !r[x.id]).length;
    if (faltam && !confirm(`Faltam ${faltam} itens. Os sem resposta contam como não. Continuar?`)) return;
    try {
      await store.salvarPriv(cid, user.uid, "itens", "desejos", { r, em: Date.now() });
      const sins = D.DESEJOS.filter(x => r[x.id] === "s" || r[x.id] === "t").map(x => x.id);
      await store.salvarComum(cid, "desejos", { [user.uid]: sins, prontos: { [user.uid]: Date.now() } });
      aviso("Respostas guardadas."); render();
    } catch (e) { erroDb(e); }
  };
}

// ---------- Guia ----------
const chaveGuia = () => "casal-guia-" + (user ? user.uid : "");
function conversa() { try { return JSON.parse(localStorage.getItem(chaveGuia())) || []; } catch (e) { return []; } }
function guardaConversa(c) { localStorage.setItem(chaveGuia(), JSON.stringify(c.slice(-40))); }
function telaGuia() {
  const c = conversa();
  let sugestao = "";
  if (S.aux === "relato" && relatos && relatos[0]) sugestao = "Quero pensar sobre o que acabei de escrever no diário.";
  if (S.aux && String(S.aux).startsWith("licao:")) { const a = achaLicao(S.aux.slice(6)); if (a) sugestao = `Como aplicar "${a.licao.t}" no nosso dia a dia?`; }
  app.innerHTML = cab("Guia") + `<div class="tela guia">
    <div class="card nota">Sou um guia que conhece pesquisas sobre casais, não um psicólogo. Não sei nada do que o seu par escreve. Se houver violência, ameaça ou risco de vida, procure ajuda: <a href="tel:190">190</a>, <a href="tel:180">180</a>, <a href="tel:188">188</a> (CVV). Para terapia de casal, procure um psicólogo com CRP; clínicas-escola de psicologia das universidades costumam atender a preço baixo.</div>
    <div class="chat" id="chat">${c.map(m => `<div class="msg ${m.q}">${m.q === "eu" ? esc(m.t) : formatar(m.t)}</div>`).join("") || `<div class="msg ele">Oi, ${esc(meuNome())}. Sobre o que você quer conversar? Pode ser uma briga, uma dúvida, uma ideia para surpreender ou algo que você leu na Escola.</div>`}</div>
    <div class="add"><textarea id="gq" rows="2" maxlength="1500" placeholder="Escreva aqui">${esc(sugestao)}</textarea><button class="bt" id="ge">Enviar</button></div>
    <p class="mini">A conversa fica só neste aparelho. Para responder, o que você escreve aqui e seus três relatos mais recentes vão para o Gemini, do Google. <a href="#" id="gl">Apagar a conversa</a></p>
  </div>`;
  ligarCab();
  const ch = $("#chat"); ch.scrollTop = ch.scrollHeight;
  $("#gl").onclick = e => { e.preventDefault(); if (confirm("Apagar a conversa deste aparelho?")) { guardaConversa([]); render(); } };
  $("#ge").onclick = enviarGuia;
}
function formatar(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>"); }
async function enviarGuia() {
  const q = $("#gq").value.trim(); if (!q) return;
  const c = conversa(); c.push({ q: "eu", t: q }); guardaConversa(c);
  if (relatos === null) await carregarRelatos();
  const perigo = temPerigo(q);
  render();
  const ch = $("#chat");
  if (perigo) { const d = document.createElement("div"); d.innerHTML = cartaoAjuda("Antes de tudo"); ch.appendChild(d.firstChild); }
  const espera = document.createElement("div"); espera.className = "msg ele espera"; espera.textContent = "pensando..."; ch.appendChild(espera); ch.scrollTop = ch.scrollHeight;
  const recentes = (relatos || []).slice(0, 3).map(r => `- ${new Date(r.em).toLocaleDateString("pt-BR")}: ${r.texto.slice(0, 600)}`).join("\n");
  const pr = praticaDaSemana();
  const prompt = `Você é o Guia do app "Diário de um Relacionamento". Você é um orientador de bem-estar a dois que conhece pesquisas sobre casais (John Gottman, Sue Johnson, Marshall Rosenberg, Esther Perel, Emily Nagoski, Eve Rodsky). Você NÃO é psicólogo nem terapeuta: não diagnostique ninguém, não use rótulos de transtorno, não prometa resultados.
Regras:
1. Responda em português do Brasil, com calor e clareza, em no máximo 180 palavras, sem travessões, sem listas longas. Termine com uma pergunta ou uma prática concreta para o casal.
2. Quando usar uma ideia de um autor, diga o nome dele. Não invente números nem estudos.
3. Você só conhece o que esta pessoa escreveu. Você não sabe nada do que o par dela escreveu e nunca deve dar a entender que sabe.
4. Se houver qualquer sinal de violência física, ameaça, controle, humilhação constante, coerção sexual, abuso de criança ou ideação suicida: não tente melhorar a relação nem sugerir conversa com quem agride. Diga com cuidado que a segurança vem primeiro e indique 190 (polícia), 180 (Central de Atendimento à Mulher), 188 (CVV) e um psicólogo.
5. Em temas de sexo, fale de forma adulta e respeitosa, sem descrições explícitas, sempre com consentimento dos dois.
6. Se a pessoa precisar de mais do que conversa, sugira psicólogo com registro no CRP, terapia de casal ou clínicas-escola de universidades.
Nome da pessoa: ${meuNome()}. Formas de carinho que ela prefere: ${minhasLing().map(nomeLing).join(", ") || "não informado"}.
${pr ? `Prática do casal nesta semana: ${pr.t}.` : ""}
${recentes ? `Relatos recentes do diário desta pessoa (privados, só dela):\n${recentes}` : ""}
Conversa até agora:
${c.slice(-10).map(m => (m.q === "eu" ? "Pessoa: " : "Guia: ") + m.t).join("\n")}
Guia:`;
  let resp = "";
  try {
    for (let tent = 0; tent < 2 && !resp; tent++) {
      const r = await fetch("/api/oraculo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: CODE, prompt }) });
      if (r.ok) { const j = await r.json(); resp = (j.text || "").trim(); }
      else if (r.status < 500) break;
    }
  } catch (e) {}
  if (!resp) resp = "Não consegui responder agora. Tente de novo em instantes.";
  resp = resp.replace(/\s*[—–]\s*/g, ", ");
  const c2 = conversa(); c2.push({ q: "ele", t: resp }); guardaConversa(c2);
  if (S.tela === "guia") { S.aux = null; render(); }
}

// ---------- Perfil ----------
function telaPerfil() {
  const p = nomePar();
  app.innerHTML = cab("Perfil") + `<div class="tela"><div class="topo"><span class="volta" id="vt">‹ voltar</span></div>
    <div class="card"><label class="campo">Seu nome<input type="text" id="pn" maxlength="40" value="${esc(meuNome())}"></label><button class="bt" id="ps">Salvar nome</button></div>
    <div class="card"><div class="eti">Casal</div><p>${p ? `Conectado com <b>${esc(p)}</b>.` : `Esperando o seu par. Código: <b class="codigo">${esc(cid)}</b>`}</p></div>
    <div class="card"><div class="eti">Formas de carinho</div><p>Você: <b>${minhasLing().map(nomeLing).join(" e ") || "não escolhido"}</b>${p ? `<br>${esc(p)}: <b>${lingPar().map(nomeLing).join(" e ") || "não escolhido"}</b>` : ""}</p><button class="bt claro" id="pl">Refazer o teste ou mudar</button></div>
    <div class="card"><div class="eti">Onde ficam os dados</div>
      <p>${store.demo ? "No modo de demonstração, tudo fica só neste navegador." : "No Firebase (Google), no mesmo projeto do Círculo da Floresta, com regras que só deixam cada pessoa ler a própria parte privada."}</p>
      <p><b>Só seu:</b> diário, suas respostas completas do jogo, a conversa com o Guia (esta fica só neste aparelho) e o que você leu na Escola.</p>
      <p><b>Do casal:</b> nomes, check-list, mural, presentes, prática da semana, formas de carinho, contagem de temas por semana (sem texto e sem autor) e os itens marcados com sim ou talvez no jogo.</p>
      <p><b>Guia:</b> quando você manda uma mensagem, ela e seus três relatos mais recentes vão para o Gemini (Google) para gerar a resposta.</p></div>
    <button class="bt claro" id="apaga">Apagar todo o meu diário</button>
    <button class="bt claro" id="sair">Sair desta conta</button>
  </div>`;
  ligarCab();
  $("#vt").onclick = () => history.back();
  $("#ps").onclick = async () => {
    const n = $("#pn").value.trim(); if (!n) return;
    try { await store.salvarPerfil(user.uid, { nome: n }); perfil.nome = n; await store.atualizarCasal(cid, { [`nomes.${user.uid}`]: n }); aviso("Nome salvo."); } catch (e) { erroDb(e); }
  };
  $("#pl").onclick = () => ir("linguagem");
  $("#apaga").onclick = async () => {
    if (!confirm("Apagar todos os seus relatos para sempre?")) return;
    try { const l = await store.listarPriv(cid, user.uid, "relatos"); for (const r of l) await store.apagarPriv(cid, user.uid, "relatos", r.id); relatos = []; aviso("Diário apagado."); } catch (e) { erroDb(e); }
  };
  $("#sair").onclick = () => { localStorage.removeItem(chaveGuia()); store.sair(); };
}

// ---------- render ----------
function render() {
  if (_topo) { document.body.classList.add("anima"); clearTimeout(render.t); render.t = setTimeout(() => document.body.classList.remove("anima"), 900); }
  desenhar(); topo();
}
function desenhar() {
  const t = S.tela;
  document.body.dataset.tela = t;
  if (t === "carregando") { nav.hidden = true; app.innerHTML = `<div class="tela entrada"><div class="logo pulsa">${svgCoracoes()}</div></div>`; return; }
  if (t === "entrar") return telaEntrar();
  if (!user) return telaEntrar();
  if (t === "combinado") return telaCombinado();
  if (t === "linguagem") return telaLinguagem();
  if (t === "conectar") return telaConectar();
  if (!cid) return telaConectar();
  if (!casal) { nav.hidden = true; app.innerHTML = `<div class="tela entrada"><div class="logo pulsa">${svgCoracoes()}</div></div>`; return; }
  montarNav();
  const T = { hoje: telaHoje, adois: telaAdois, presente: telaPresente, diario: telaDiario, escola: telaEscola, apimentar: telaApimentar, guia: telaGuia, perfil: telaPerfil }[t] || telaHoje;
  T();
}
function svgCoracoes() {
  return `<svg viewBox="0 0 120 100" width="120" height="100" aria-hidden="true"><path d="M44 82C20 64 8 50 8 34a18 18 0 0 1 36-4 18 18 0 0 1 36 4c0 16-12 30-36 48z" fill="var(--rosa)" opacity=".85"/><path d="M76 90C52 72 40 58 40 42a18 18 0 0 1 36-4 18 18 0 0 1 36 4c0 16-12 30-36 48z" fill="var(--terra)" opacity=".9"/></svg>`;
}

render();
iniciar();
