/* Viagem em escala: a trilha inteira numa linha do tempo de lado, em escala real (cada ano ocupa
   a mesma largura), com o contador de anos no alto, zoom por era e piloto automático que corre
   pelo vazio e desacelera em cada cena. Código do app. */
(function(){
const HOJE=new Date().getFullYear();
const PASSOS=[1,2,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000,1e4,2e4,25e3,5e4,1e5,2e5,25e4,5e5,1e6,2e6,5e6];
const MAXPX=8e6;
const E={on:false};
let css=false;
function estilo(){if(css)return;css=true;const s=document.createElement("style");s.textContent=`
#es{position:fixed;inset:0;z-index:60;background:radial-gradient(120% 80% at 50% 0%,#1c1640 0%,#0a0a1d 55%,#05060e 100%);color:var(--perg);overflow:hidden;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#es .es-pista{position:absolute;inset:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior:contain;touch-action:pan-x}
#es .es-pista::-webkit-scrollbar{display:none}
#es .es-dentro{position:relative;height:100%}
#es .es-faixa{position:absolute;top:0;bottom:0;opacity:.07;pointer-events:none}
#es .es-fio{position:absolute;height:3px;pointer-events:none;box-shadow:0 0 10px currentColor}
#es .es-erarot{position:absolute;font-family:'Cinzel',serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;pointer-events:none;opacity:.85}
#es .es-eixo{position:absolute;left:0;right:0;height:1px;background:rgba(217,180,90,.55);pointer-events:none}
#es .es-reg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#es .es-t{position:absolute;width:1px;background:rgba(217,180,90,.4)}
#es .es-tl{position:absolute;transform:translateX(-50%);font-size:12px;color:var(--perg-f);white-space:nowrap;font-variant-numeric:tabular-nums}
#es .es-m{position:absolute;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;width:84px;background:none;border:0;padding:0;cursor:pointer;color:var(--perg);font:inherit}
#es .es-m img,#es .es-m .es-sig{width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid var(--c);background:#140e30;box-shadow:0 0 14px rgba(0,0,0,.7)}
#es .es-m .es-sig{display:flex;align-items:center;justify-content:center;font-family:'Cinzel',serif;color:var(--c);font-size:18px}
#es .es-m b{font-weight:400;font-size:13px;line-height:1.1;margin-top:4px;text-shadow:0 0 6px #000;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#es .es-m small{font-size:11px;color:var(--perg-f);text-shadow:0 0 6px #000}
#es .es-m::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:var(--h);background:var(--c);opacity:.5}
#es .es-m.visto img{filter:none}
#es .es-m.foco img,#es .es-m.foco .es-sig{box-shadow:0 0 0 3px rgba(240,213,138,.35),0 0 22px var(--c)}
#es .es-mini{position:absolute;width:11px;height:11px;margin:-5px 0 0 -5px;border-radius:50%;border:2px solid var(--c);background:#0d0a24;padding:0;cursor:pointer}
#es .es-mini.visto{background:var(--c)}
#es .es-k{position:absolute;width:22px;height:22px;margin-left:-11px;background:none;border:0;padding:0;cursor:pointer}
#es .es-k::before{content:"";position:absolute;left:5px;top:4px;border:6px solid transparent;border-bottom:9px solid #b9a4f0;border-top:0;opacity:.85}
#es .es-agulha{position:absolute;left:50%;top:0;bottom:0;width:1px;margin-left:-.5px;background:linear-gradient(to bottom,rgba(240,213,138,0) 0%,rgba(240,213,138,.55) 22%,rgba(240,213,138,.55) 78%,rgba(240,213,138,0) 100%);pointer-events:none}
#es .es-hud{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 12px) 60px 0 16px;pointer-events:none;text-align:center;background:linear-gradient(to bottom,rgba(5,6,14,.9),rgba(5,6,14,.6) 70%,rgba(5,6,14,0))}
#es .es-era{font-family:'Cinzel',serif;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--ec,#d9b45a);min-height:14px}
#es .es-odo{font-family:'Cinzel',serif;font-size:clamp(26px,7.5vw,44px);color:var(--ouro-claro);line-height:1.1;font-variant-numeric:tabular-nums;text-shadow:0 0 20px rgba(0,0,0,.9)}
#es .es-sub{font-size:13px;color:var(--perg-f);margin-top:2px;font-variant-numeric:tabular-nums}
#es .es-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 2px 10px;pointer-events:auto;justify-content:safe center}
#es .es-chips::-webkit-scrollbar{display:none}
#es .es-chip{flex:none;font:inherit;font-size:13px;padding:5px 11px;border-radius:999px;border:1px solid var(--c,rgba(217,180,90,.55));background:rgba(20,14,48,.85);color:var(--perg);cursor:pointer}
#es .es-x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 6px);right:6px;width:44px;height:44px;border:0;background:none;color:var(--perg);font-size:22px;opacity:.75;cursor:pointer}
#es .es-baixo{position:absolute;left:0;right:0;bottom:0;padding:0 12px calc(env(safe-area-inset-bottom,0px) + 12px);background:linear-gradient(to top,rgba(5,6,14,.95),rgba(5,6,14,.75) 70%,rgba(5,6,14,0));pointer-events:none}
#es .es-card{pointer-events:auto;max-width:560px;margin:0 auto 10px;display:flex;gap:12px;align-items:center;background:rgba(14,10,36,.92);border:1px solid rgba(217,180,90,.35);border-left:3px solid var(--c,#d9b45a);border-radius:14px;padding:10px 12px;min-height:64px}
#es .es-card img{width:54px;height:54px;border-radius:10px;object-fit:cover;flex:none}
#es .es-card .tx{flex:1;min-width:0;font-size:14px;line-height:1.3}
#es .es-card .tx b{display:block;font-weight:400;font-size:16px;color:var(--ouro-claro)}
#es .es-card .tx span{color:var(--perg-f)}
#es .es-card .btn{flex:none;padding:9px 12px;font-size:12px}
#es .es-ctl{pointer-events:auto;display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap}
#es .es-ctl .btn{padding:9px 13px;font-size:12px}
#es .es-ctl .es-z{width:40px;padding:9px 0}
#es .es-esc{text-align:center;font-size:12px;color:var(--perg-f);margin-top:8px;font-variant-numeric:tabular-nums}
@media (min-width:800px){#es .es-m{width:96px}#es .es-m img,#es .es-m .es-sig{width:56px;height:56px}}
`;document.head.appendChild(s);}

/* ---------- datas ---------- */
const sap=()=>S.tr==="sap";
function n0(n){n=Math.round(n);return Math.abs(n)<1e4?String(n):n.toLocaleString("pt-BR");}
function fundo(a){return sap()&&a<=-1e4;}
function odo(a){a=Math.round(a);
  if(fundo(a))return "há "+(-a).toLocaleString("pt-BR")+" anos";
  if(a<0)return (-a)+" a.C.";
  return String(Math.max(1,a));}
function rotulo(a){
  if(fundo(a)){const n=-a;return "há "+(n>=1e6?(n/1e6).toLocaleString("pt-BR",{maximumFractionDigits:2})+(n>=2e6?" milhões":" milhão"):(n/1000).toLocaleString("pt-BR")+" mil");}
  return a<0?(-a)+" a.C.":a===0?"1 d.C.":String(a);}
function quanto(n){n=Math.round(Math.abs(n));if(n>=1e6)return (n/1e6).toLocaleString("pt-BR",{maximumFractionDigits:1})+(n>=2e6?" milhões":" milhão")+" de anos";
  if(n>=1e4)return Math.round(n/1000).toLocaleString("pt-BR")+" mil anos";return n.toLocaleString("pt-BR")+(n===1?" ano":" anos");}

/* ---------- geometria ---------- */
function x(a){return E.pad+(a-E.a0)*E.k;}
function anoEm(px){return E.a0+(px-E.pad)/E.k;}
function centro(){return anoEm(E.pista.scrollLeft+E.vw/2);}
function kReal(){return sap()?1.5:20;}
function limites(){const r=E.a1-E.a0;E.kMin=E.vw*.92/r;E.kMax=Math.min(MAXPX/r,sap()?60:240);}

function monta(){
  estilo();
  const cs=CENAS.map((c,i)=>({c,i,a:c.ano})).sort((p,q)=>p.a-q.a||p.i-q.i);
  const ms=(MARCOS_H||[]).map((m,j)=>({m,j,a:m.a}));
  const amin=Math.min(...cs.map(o=>o.a),...ms.map(o=>o.a));
  E.a1=HOJE;E.a0=amin-Math.max(10,(HOJE-amin)*.015);E.cs=cs;E.ms=ms;
  /* faixas das eras: do primeiro ano de cada era ao começo da seguinte */
  const ini=ERAS.map(e=>Math.min(...CENAS.filter(c=>c.era===e.id).map(c=>c.ano)));
  E.eras=ERAS.map((e,k)=>({e,a:k?ini[k]:E.a0,b:k<ERAS.length-1?ini[k+1]:E.a1})).filter(o=>isFinite(o.a));
  const ov=document.createElement("div");ov.id="es";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Viagem em escala");
  ov.innerHTML=`<div class="es-pista" id="esP" tabindex="0" aria-label="Linha do tempo em escala real. Deslize para o lado."><div class="es-dentro" id="esD"></div></div>
   <div class="es-agulha"></div>
   <div class="es-hud"><div class="es-era" id="esEra"></div><div class="es-odo" id="esOdo" aria-live="off"></div><div class="es-sub" id="esSub"></div>
     <div class="es-chips" id="esChips"><button class="es-chip" data-z="tudo">Tudo</button><button class="es-chip" data-z="real">Escala real</button>${E.eras.map((o,k)=>`<button class="es-chip" style="--c:${o.e.cor}" data-z="${k}">${esc(o.e.nome)}</button>`).join("")}</div></div>
   <button class="es-x" id="esX" aria-label="Fechar">✕</button>
   <div class="es-baixo"><div class="es-card" id="esCard"></div>
     <div class="es-ctl"><button class="btn" id="esAnt" aria-label="Cena anterior">◀ cena</button><button class="btn ouro" id="esAuto">▶ piloto automático</button><button class="btn" id="esProx" aria-label="Próxima cena">cena ▶</button>
       <button class="btn es-z" id="esMenos" aria-label="Afastar">−</button><button class="btn es-z" id="esMais" aria-label="Aproximar">+</button></div>
     <div class="es-esc" id="esEsc"></div></div>`;
  document.body.appendChild(ov);document.body.style.overflow="hidden";
  E.ov=ov;E.pista=ov.querySelector("#esP");E.dentro=ov.querySelector("#esD");
  E.vw=E.pista.clientWidth;E.vh=E.pista.clientHeight;
  E.k=E.k&&E.tr===S.tr?E.k:kReal();E.tr=S.tr;limites();E.k=Math.min(E.kMax,Math.max(E.kMin,E.k));
  liga();desenha();
  const alvo=E.volta!=null&&E.voltaTr===S.tr?E.volta:(()=>{const u=ultDe();return u?CENAS[IDX[u]].ano:cs[0].a;})();
  vaiPara(alvo,false);atualiza(true);
}

/* desenho completo (muda com o zoom e o tamanho da tela) */
function desenha(){
  E.pad=E.vw/2;const W=Math.ceil(E.pad*2+(E.a1-E.a0)*E.k);
  E.eixo=Math.round(E.vh*.64);
  const topo=150,alt=96,nf=Math.max(1,Math.min(4,Math.floor((E.eixo-topo-84)/alt)+1));
  E.dentro.style.width=W+"px";
  let h="";
  E.eras.forEach(o=>{const l=x(o.a),w=Math.max(2,x(o.b)-l);
    h+=`<div class="es-faixa" style="left:${l}px;width:${w}px;background:${o.e.cor}"></div><div class="es-fio" style="left:${l}px;width:${w}px;top:${E.eixo-1}px;background:${o.e.cor};color:${o.e.cor}"></div>
      ${w>o.e.nome.length*9+24?`<div class="es-erarot" style="left:${l+8}px;top:${E.eixo+34}px;color:${o.e.cor}">${esc(o.e.nome)}</div>`:""}`;});
  h+=`<div class="es-eixo" style="top:${E.eixo}px"></div><div class="es-reg" id="esReg"></div>`;
  /* cenas em faixas: cada uma na primeira faixa livre; sem faixa, vira um ponto no eixo */
  const fim=new Array(nf).fill(-1e9),larg=E.vw>=800?100:88;
  E.cs.forEach(o=>{const px=x(o.a),c=o.c,e=ERA[c.era]||{cor:"#d9b45a"},v=P.vistas[c.id]?" visto":"";let f=-1;
    for(let k=0;k<nf;k++)if(px-larg/2>fim[k]+4){f=k;break;}
    o.px=px;
    if(f<0){h+=`<button class="es-mini${v}" data-c="${c.id}" style="left:${px}px;top:${E.eixo}px;--c:${e.cor}" aria-label="${esc(c.titulo)}, ${esc(curto(c))}"></button>`;return;}
    fim[f]=px+larg/2;const top=E.eixo-84-f*alt-22;
    const fig=c.img?`<img src="/filo-art/${c.img}.webp" alt="" loading="lazy" decoding="async">`:`<span class="es-sig">${T.sig}</span>`;
    h+=`<button class="es-m${v}" data-c="${c.id}" style="left:${px}px;top:${top}px;--c:${e.cor};--h:${E.eixo-top-(E.vw>=800?92:84)}px" aria-label="${esc(c.titulo)}, ${esc(curto(c))}, ${esc(anoTxt(c.ano))}">${fig}<b>${esc(curto(c))}</b><small>${esc(anoTxt(c.ano))}</small></button>`;});
  E.ms.forEach(o=>{h+=`<button class="es-k" data-m="${o.j}" style="left:${x(o.a)}px;top:${E.eixo+3}px" aria-label="${esc(anoTxt(o.a))}: acontecimento"></button>`;});
  E.dentro.innerHTML=h;E.reg=E.dentro.querySelector("#esReg");E.regFaixa=null;
  E.dentro.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const c=CENAS[IDX[b.dataset.c]];if(E.foco&&E.foco.id===c.id&&Math.abs(x(c.ano)-(E.pista.scrollLeft+E.vw/2))<4){abre(c.id);return;}
    para();E.fixo={c};vaiPara(c.ano,true);card();});
  E.dentro.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{para();E.fixo={m:MARCOS_H[+b.dataset.m]};card();});
  const n1=Math.round(E.vw*.25/E.k);
  E.ov.querySelector("#esEsc").textContent=(E.k>=1?"1 ano = "+(E.k>=10?Math.round(E.k):E.k.toLocaleString("pt-BR",{maximumFractionDigits:1}))+" pixels":"1 pixel = "+quanto(1/E.k))+" · um quarto de tela = "+quanto(Math.max(1,n1))+(Math.abs(E.k-kReal())<1e-9?" · escala real":"");
}

/* régua: só o trecho visível, refeita ao rolar */
function regua(){
  const sl=E.pista.scrollLeft,ya=anoEm(sl-E.vw),yb=anoEm(sl+E.vw*2);
  if(E.regFaixa&&ya>=E.regFaixa[0]&&yb<=E.regFaixa[1])return;
  const ra=anoEm(sl-E.vw*2.5),rb=anoEm(sl+E.vw*3.5);E.regFaixa=[ra,rb];
  const minL=fundo(centro())?120:84;let st=PASSOS.find(p=>p*E.k>=minL)||PASSOS[PASSOS.length-1];
  let mi=[st/10,st/5,st/4,st/2].find(p=>Number.isInteger(p)&&p*E.k>=9)||0;
  let h="";const top=E.eixo;
  if(mi){for(let a=Math.ceil(Math.max(ra,E.a0)/mi)*mi;a<=Math.min(rb,E.a1);a+=mi){if(a%st===0)continue;h+=`<i class="es-t" style="left:${x(a)}px;top:${top-4}px;height:8px;opacity:.6"></i>`;}}
  for(let a=Math.ceil(Math.max(ra,E.a0)/st)*st;a<=Math.min(rb,E.a1);a+=st){const px=x(a);
    h+=`<i class="es-t" style="left:${px}px;top:${top-9}px;height:18px"></i><span class="es-tl" style="left:${px}px;top:${top+12}px">${rotulo(a)}</span>`;}
  E.reg.innerHTML=h;
}

/* contador, era atual e cartão */
function atualiza(forca){
  const c=centro(),ca=Math.min(E.a1,Math.max(E.a0,c));
  E.ov.querySelector("#esOdo").textContent=odo(ca);
  const er=E.eras.slice().reverse().find(o=>ca>=o.a)||E.eras[0];
  const he=E.ov.querySelector("#esEra");he.textContent=er?er.e.nome:"";he.style.setProperty("--ec",er?er.e.cor:"#d9b45a");
  const ini=E.cs[0].a;
  E.ov.querySelector("#esSub").textContent=ca<ini?"faltam "+quanto(ini-ca)+" para a primeira cena":"até hoje: "+quanto(E.a1-ca)+" · desde a primeira cena: "+quanto(ca-ini);
  regua();
  /* cena no centro */
  const cx=E.pista.scrollLeft+E.vw/2;let perto=null,d=1e9;
  E.cs.forEach(o=>{const dd=Math.abs(o.px-cx);if(dd<d){d=dd;perto=o;}});
  const foco=d<=Math.max(30,E.vw*.04)?perto.c:null;
  if(foco!==E.foco||forca){E.foco=foco;
    E.dentro.querySelectorAll(".es-m.foco").forEach(b=>b.classList.remove("foco"));
    if(foco){const b=E.dentro.querySelector(`.es-m[data-c="${foco.id}"]`);if(b)b.classList.add("foco");}
    if(foco)E.fixo=null;card();}
  else if(!foco&&!E.fixo)card();
}
function proxima(dir){const cx=E.pista.scrollLeft+E.vw/2;
  if(dir>0)return E.cs.find(o=>o.px>cx+2);for(let i=E.cs.length-1;i>=0;i--)if(E.cs[i].px<cx-2)return E.cs[i];return null;}
function card(){
  const el=E.ov.querySelector("#esCard");
  if(E.fixo&&E.fixo.m){const m=E.fixo.m;el.style.setProperty("--c","#b9a4f0");el.innerHTML=`<div class="tx"><b>${esc(anoTxt(m.a))}</b><span>${esc(m.t)}</span></div>`;return;}
  const c=E.foco||(E.fixo&&E.fixo.c);
  if(c){const e=ERA[c.era]||{cor:"#d9b45a"};el.style.setProperty("--c",e.cor);
    el.innerHTML=`${c.img?`<img src="/filo-art/${c.img}.webp" alt="">`:""}<div class="tx"><b>${esc(c.titulo)}</b><span>${esc(c.quem)} · ${esc(anoTxt(c.ano))}</span></div><button class="btn ouro" id="esAbre">Abrir a cena</button>`;
    el.querySelector("#esAbre").onclick=()=>abre(c.id);return;}
  const p=proxima(1),a=proxima(-1),ca=centro();el.style.setProperty("--c","rgba(217,180,90,.5)");
  el.innerHTML=`<div class="tx">${p?`<b>Próxima cena: ${esc(curto(p.c))}</b><span>daqui a ${quanto(p.a-ca)}${a?` · a anterior, ${esc(curto(a.c))}, ficou ${quanto(ca-a.a)} atrás`:""}</span>`:`<b>Você chegou a hoje</b><span>${a?`a última cena, ${esc(curto(a.c))}, ficou ${quanto(ca-a.a)} atrás`:""}</span>`}</div>`;
}
function abre(id){E.volta=CENAS[IDX[id]].ano;E.voltaTr=S.tr;para();ir({tela:"cena",c:id});}

/* movimento */
function vaiPara(a,anima){const alvo=Math.max(0,x(a)-E.vw/2);
  if(!anima){E.pista.scrollLeft=alvo;E.pos=alvo;return;}
  const de=E.pista.scrollLeft,t0=performance.now(),dur=Math.min(1100,250+Math.abs(alvo-de)*.25);
  cancelAnimationFrame(E.anim);
  const passo=t=>{const u=Math.min(1,(t-t0)/dur),q=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;E.pista.scrollLeft=de+(alvo-de)*q;E.pos=E.pista.scrollLeft;if(u<1)E.anim=requestAnimationFrame(passo);};
  E.anim=requestAnimationFrame(passo);}
function zoom(k,ancora){const a=ancora!=null?ancora:centro();cancelAnimationFrame(E.anim);
  E.k=Math.min(E.kMax,Math.max(E.kMin,k));desenha();vaiPara(a,false);atualiza(true);}
function zoomEra(o){const r=o.b-o.a;zoom(E.vw*.84/Math.max(r,1),o.a+r/2);}
function auto(){
  if(E.auto){para();return;}
  E.auto=true;E.fixo=null;E.pausa=0;E.pos=E.pista.scrollLeft;E.t=performance.now();
  E.ov.querySelector("#esAuto").textContent="❚❚ pausar";
  const passo=t=>{if(!E.auto||!E.on)return;const dt=Math.max(0,Math.min(.05,(t-E.t)/1000));E.t=t;
    if(E.pausa>0){E.pausa-=dt;E.raf=requestAnimationFrame(passo);return;}
    const cx=E.pos+E.vw/2,p=E.cs.find(o=>o.px>cx+.5);
    if(!p){const fimx=x(E.a1)-E.vw/2;if(E.pos>=fimx-.5){para();return;}E.pos=Math.min(fimx,E.pos+Math.max(120,(fimx-E.pos)*1.3)*dt);E.pista.scrollLeft=E.pos;E.raf=requestAnimationFrame(passo);return;}
    const d=p.px-cx,v=Math.min(160000,Math.max(110,d*1.35));
    if(d<=v*dt){E.pos+=d;E.pista.scrollLeft=E.pos;E.pausa=2.2;}else{E.pos+=v*dt;E.pista.scrollLeft=E.pos;}
    E.raf=requestAnimationFrame(passo);};
  E.raf=requestAnimationFrame(passo);}
function para(){if(!E.auto)return;E.auto=false;cancelAnimationFrame(E.raf);const b=E.ov&&E.ov.querySelector("#esAuto");if(b)b.textContent="▶ piloto automático";}

function liga(){
  const P_=E.pista;let rq=0;
  P_.addEventListener("scroll",()=>{if(rq)return;rq=requestAnimationFrame(()=>{rq=0;atualiza();});},{passive:true});
  ["pointerdown","touchstart"].forEach(ev=>P_.addEventListener(ev,()=>{para();cancelAnimationFrame(E.anim);},{passive:true}));
  P_.addEventListener("wheel",ev=>{para();
    if(ev.ctrlKey){ev.preventDefault();zoom(E.k*Math.exp(-ev.deltaY*.01),anoEm(P_.scrollLeft+ev.clientX));return;}
    if(Math.abs(ev.deltaY)>Math.abs(ev.deltaX)){ev.preventDefault();P_.scrollLeft+=ev.deltaY*(ev.deltaMode===1?40:1);}},{passive:false});
  const q=s=>E.ov.querySelector(s);
  q("#esX").onclick=()=>{para();VOLTAR.volta(()=>ir({tela:"inicio"}));};
  q("#esAuto").onclick=auto;
  q("#esProx").onclick=()=>{para();const p=proxima(1);if(p){E.fixo={c:p.c};vaiPara(p.a,true);}};
  q("#esAnt").onclick=()=>{para();const p=proxima(-1);if(p){E.fixo={c:p.c};vaiPara(p.a,true);}};
  q("#esMais").onclick=()=>{para();zoom(E.k*2.5);};
  q("#esMenos").onclick=()=>{para();zoom(E.k/2.5);};
  E.ov.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{para();const z=b.dataset.z;
    if(z==="tudo")zoom(E.kMin,(E.a0+E.a1)/2);else if(z==="real")zoom(kReal());else zoomEra(E.eras[+z]);});
  addEventListener("keydown",tecla);addEventListener("resize",tamanho);
}
function tecla(ev){if(!E.on)return;const k=ev.key;
  if(k==="Escape"){para();VOLTAR.volta(()=>ir({tela:"inicio"}));}
  else if(k==="ArrowRight"||k==="ArrowLeft"){if(document.activeElement===E.pista)return;para();E.pista.scrollLeft+=(k==="ArrowRight"?1:-1)*E.vw*.35;}
  else if(k==="+"||k==="="){zoom(E.k*2.5);}else if(k==="-"){zoom(E.k/2.5);}
  else if(k===" "&&ev.target===document.body){ev.preventDefault();auto();}}
function tamanho(){if(!E.on)return;const a=centro();E.vw=E.pista.clientWidth;E.vh=E.pista.clientHeight;limites();E.k=Math.min(E.kMax,Math.max(E.kMin,E.k));desenha();vaiPara(a,false);atualiza(true);}

window.ESfecha=function(){if(!E.on)return;E.on=false;para();cancelAnimationFrame(E.anim);if(E.on===false&&E.pista)E.volta=centro(),E.voltaTr=S.tr;
  const el=document.getElementById("es");if(el)el.remove();document.body.style.overflow="";removeEventListener("keydown",tecla);removeEventListener("resize",tamanho);};
window.escala=function(){ESfecha();E.on=true;E.auto=false;E.fixo=null;E.foco=null;monta();};
})();
