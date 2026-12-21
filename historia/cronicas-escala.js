/* Crônicas da Terra: "Viagem em escala". A história segundo Sitchin numa faixa que corre de lado, com as datas
   em escala real dentro de cada capítulo e um zoom na passagem de um capítulo ao outro (o céu mede bilhões de anos,
   o nosso tempo mede séculos). Um contador acompanha o ano no centro da tela; o piloto automático faz a viagem sozinho.
   As cenas ficam no ponto exato do ano delas; as que caem quase no mesmo ponto vão juntas num só cartão.
   Os losangos de baixo marcam o que a arqueologia e a ciência datam. Código e texto do app. */
(function(){
"use strict";
const CAP=[
 {nome:"I · O céu e a origem",y0:-4.2e9,y1:-5e5,k:1.7,f:"ceu",cor:"#b9a4f0"},
 {nome:"II · A descida dos Anunnaki",y0:-5e5,y1:-2e4,k:3.2,f:"terra",cor:"#8fc4f0"},
 {nome:"III · O Dilúvio e depois",y0:-2e4,y1:-4e3,k:5,f:"dna",cor:"#9fd0c0"},
 {nome:"IV · Os reinos dos homens",y0:-4e3,y1:0,k:3.4,f:"tabua",cor:"#e0a85a"},
 {nome:"V · O nosso tempo e o retorno",y0:0,y1:3000,k:4.4,f:"ceu",cor:"#d7a6e8"}];
const VIDEO={tabua:"/cronicas-art/v-tabua.mp4",ceu:"/cronicas-art/v-ceu.mp4",terra:"/cronicas-art/v-terra.mp4",dna:"/cronicas-art/v-dna.mp4"};
const HOJE=new Date().getFullYear();
const E={on:false,W:0,pad:0,segs:[],cl:[],cap:-1,auto:false,raf:0,t0:0,toast:0,ult:-1};
const reduz=matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- números ---------- */
const mil=n=>Math.round(n).toLocaleString("pt-BR");
function dec(n,d){return n.toFixed(d).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"").replace(".",",");}
function cont(y){
  if(y<=-1e9){const v=-y/1e9;return `há ${dec(v,2)} ${v<2?"bilhão":"bilhões"} de anos`;}
  if(y<=-1e6){const v=-y/1e6;return `há ${dec(v,1)} ${v<2?"milhão":"milhões"} de anos`;}
  if(y<=-2e4)return `há ${mil(Math.round(-y/100)*100)} anos`;
  if(y<0)return `${-y>=1e4?mil(-y):Math.round(-y)} a.C.`;
  const a=Math.max(1,Math.round(y));return a>HOJE?`${a} d.C., no futuro`:`${a} d.C.`;}
function dur(n){
  if(n>=1e9)return `${dec(n/1e9,1)} ${n<2e9?"bilhão":"bilhões"} de anos`;
  if(n>=1e6)return `${dec(n/1e6,1)} ${n<2e6?"milhão":"milhões"} de anos`;
  if(n>=1e4)return `${mil(n/1e3)} mil anos`;
  return `${mil(Math.max(1,Math.round(n)))} anos`;}
function rot(y){/* rótulo curto de uma marca da régua */
  if(y<=-1e9)return `${dec(-y/1e9,1)} bi`;
  if(y<=-1e6)return `${dec(-y/1e6,1)} mi`;
  if(y<=-2e4)return `${mil(-y/1e3)} mil`;
  if(y<0)return `${-y>=1e4?mil(-y):Math.round(-y)} a.C.`;
  return y===0?"ano 1":`${Math.round(y)}`;}

/* ---------- escala ---------- */
function monta_escala(){
  const W=E.W;let x=E.pad;E.segs=CAP.map((c,i)=>{const w=Math.round(c.k*W),s={...c,i,x0:x,w};x+=w;return s;});
  E.total=x+E.pad;}
function xDe(y){for(const s of E.segs)if(y<=s.y1||s===E.segs[E.segs.length-1]){const t=Math.max(0,Math.min(1,(y-s.y0)/(s.y1-s.y0)));return s.x0+t*s.w;}return E.total-E.pad;}
function segDoX(x){let s=E.segs[0];for(const g of E.segs)if(x>=g.x0)s=g;return s;}
function yDe(x){const s=segDoX(x),t=Math.max(0,Math.min(1,(x-s.x0)/s.w));return s.y0+t*(s.y1-s.y0);}
function passo(s){/* uma marca a cada ~1/4 de tela, num número redondo */
  const ypp=(s.y1-s.y0)/s.w,alvo=ypp*E.W/4,p=Math.pow(10,Math.floor(Math.log10(alvo)));
  for(const m of [1,2,5,10])if(m*p>=alvo)return m*p;return 10*p;}

/* ---------- cenas agrupadas ---------- */
function agrupa(CW){
  const cs=CENAS.map((c,i)=>({c,i,x:xDe(c.ano)})).sort((a,b)=>a.x-b.x||a.c.ano-b.c.ano);
  const cl=[];for(const o of cs){const u=cl[cl.length-1];if(u&&u.it.length<3&&o.x-u.x<CW*.62)u.it.push(o);else cl.push({x:o.x,it:[o]});}
  return cl;}

/* ---------- interface ---------- */
function css(){if(document.getElementById("es-css"))return;const s=document.createElement("style");s.id="es-css";s.textContent=`
#esc{position:fixed;inset:0;z-index:60;background:#07081a;color:var(--perg);display:grid;grid-template-columns:minmax(0,1fr);
 grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-areas:"top" "jan" "tri" "nav";row-gap:10px;
 padding-top:calc(env(safe-area-inset-top,0px) + 12px);--jh:clamp(120px,19vh,200px);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.es-top{grid-area:top;padding:0 64px 0 18px}
.es-cap{font-family:'Cinzel',serif;font-size:10px;letter-spacing:.24em;color:var(--ouro);opacity:.9;min-height:1.2em}
.es-cont{font-family:'Cinzel',serif;font-size:clamp(23px,6.4vw,38px);color:var(--ouro-claro);line-height:1.1;margin-top:3px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.es-esc{margin-top:6px;font-size:13px;color:var(--perg-f)}
.es-esc b{color:var(--perg);font-weight:400}
.es-x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);right:8px;width:44px;height:44px;border:0;background:none;color:var(--perg);font-size:20px;opacity:.7;cursor:pointer;z-index:3}
.es-jan{grid-area:jan;position:relative;margin:0 14px;height:var(--jh);border-radius:14px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#2a2350,#07081a);
 border:1px solid color-mix(in srgb,var(--ec,#e0a85a) 50%,transparent);transition:border-color .8s}
.es-jan video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s}
.es-jan video.on{opacity:1}
.es-tri{grid-area:tri;position:relative;min-height:0}
.es-rol{position:absolute;inset:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:pan-x;overscroll-behavior-x:contain}
.es-rol::-webkit-scrollbar{display:none}
.es-fx{position:relative;height:100%;background-image:radial-gradient(1px 1px at 23px 41px,rgba(243,234,214,.45),transparent),radial-gradient(1px 1px at 97px 113px,rgba(243,234,214,.3),transparent),radial-gradient(1.4px 1.4px at 151px 19px,rgba(243,234,214,.4),transparent),radial-gradient(1px 1px at 61px 157px,rgba(243,234,214,.25),transparent);background-size:190px 180px}
.es-seg{position:absolute;top:0;bottom:0;border-left:1px solid rgba(236,224,200,.08)}
.es-seg i{position:absolute;inset:0;opacity:.07}
.es-seg b{position:absolute;top:6px;left:10px;font-family:'Cinzel',serif;font-weight:400;font-size:10px;letter-spacing:.2em;white-space:nowrap;opacity:.85}
.es-eixo{position:absolute;left:0;right:0;height:1px;background:rgba(236,224,200,.35)}
.es-tk{position:absolute;width:1px;height:8px;background:rgba(236,224,200,.45)}
.es-tk span{position:absolute;top:11px;left:0;transform:translateX(-50%);font-size:10.5px;color:var(--perg-f);white-space:nowrap;font-variant-numeric:tabular-nums}
.es-zoom{position:absolute;top:24px;width:0;border-left:1px dashed rgba(217,180,90,.55)}
.es-zoom span{position:absolute;top:0;left:6px;font-family:'Cinzel',serif;font-size:10px;letter-spacing:.12em;color:var(--ouro);white-space:nowrap;background:#07081a;padding:2px 6px;border:1px solid rgba(217,180,90,.4);border-radius:999px}
.es-cl{position:absolute;width:var(--cw);border-radius:10px;background:#0f1028;border:1px solid rgba(236,224,200,.14);padding:7px 9px 8px;box-shadow:0 6px 18px rgba(0,0,0,.4)}
.es-cl::after{content:"";position:absolute;left:13px;top:100%;width:1px;height:var(--hs);background:linear-gradient(rgba(236,224,200,.5),rgba(236,224,200,.15))}
.es-cl .q{font-size:11px;color:var(--perg-f);margin-bottom:3px;line-height:1.25}
.es-cl button{display:block;width:100%;text-align:left;background:none;border:0;border-left:3px solid var(--c);padding:3px 0 3px 7px;margin-top:4px;color:#f2e7cf;font:inherit;font-size:14px;line-height:1.22;cursor:pointer}
.es-cl button:hover,.es-cl button:focus-visible{background:rgba(255,255,255,.05);outline:none}
.es-cl.perto{border-color:color-mix(in srgb,var(--ouro) 70%,transparent);box-shadow:0 0 0 1px color-mix(in srgb,var(--ouro) 40%,transparent),0 0 22px color-mix(in srgb,var(--ouro) 22%,transparent)}
.es-pin{position:absolute;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:var(--c);box-shadow:0 0 10px var(--c)}
.es-mc{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;transform:rotate(45deg);border:1px solid #9fd0c0;background:#07081a;cursor:pointer;padding:0}
.es-mc::before{content:"";position:absolute;inset:-12px}
.es-hoje{position:absolute;width:2px;margin-left:-1px;background:linear-gradient(transparent,#f6ecd6)}
.es-hoje span{position:absolute;top:-18px;left:0;transform:translateX(-50%);font-family:'Cinzel',serif;font-size:10px;letter-spacing:.16em;color:#f6ecd6}
.es-cursor{position:absolute;top:0;bottom:0;left:50%;width:0;border-left:1px solid color-mix(in srgb,var(--ouro) 70%,transparent);pointer-events:none;z-index:2}
.es-cursor::before{content:"";position:absolute;top:-1px;left:-6px;border:6px solid transparent;border-top-color:var(--ouro)}
.es-fade{position:absolute;top:0;bottom:0;width:22px;pointer-events:none;z-index:2}
.es-fade.l{left:0;background:linear-gradient(90deg,#07081a,transparent)}.es-fade.r{right:0;background:linear-gradient(-90deg,#07081a,transparent)}
.es-toast{position:absolute;left:14px;right:14px;bottom:8px;z-index:3;background:#121434;border:1px solid rgba(159,208,192,.5);border-radius:10px;padding:8px 11px;font-size:13.5px;line-height:1.35;color:#ece0c8;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s;pointer-events:none}
.es-toast.on{opacity:1;transform:none}
.es-toast b{display:block;font-family:'Cinzel',serif;font-weight:400;font-size:10px;letter-spacing:.16em;color:#9fd0c0;margin-bottom:2px}
.es-nav{grid-area:nav;display:flex;align-items:center;gap:8px;padding:0 18px calc(env(safe-area-inset-bottom,0px) + 10px)}
.es-b{width:40px;height:40px;flex:0 0 40px;border-radius:50%;border:1px solid rgba(217,180,90,.4);background:rgba(10,8,28,.6);color:var(--ouro-claro);font-size:16px;cursor:pointer}
.es-b:disabled{opacity:.25}
.es-piloto{flex:1;height:40px;border-radius:999px;border:1px solid rgba(217,180,90,.55);background:rgba(10,8,28,.6);color:var(--ouro-claro);font-family:'Cinzel',serif;font-size:11.5px;letter-spacing:1px;cursor:pointer}
.es-piloto.on{background:var(--ouro);color:#1a1230;border-color:var(--ouro)}
.es-leg{font-size:11px;color:var(--perg-f);padding:0 18px;grid-area:nav;align-self:start;margin-top:-22px;pointer-events:none;display:none}
@media (min-width:900px) and (min-aspect-ratio:1/1){
 #esc{grid-template-columns:minmax(0,1fr) min(34vw,440px);grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:"top jan" "tri tri" "nav nav";column-gap:30px;padding:26px 0 0;--jh:clamp(150px,30vh,260px)}
 .es-top{padding-left:44px;align-self:end}
 .es-jan{margin:0 44px 0 0}
 .es-x{right:auto;left:calc(100% - min(34vw,440px) - 44px - 52px)}
 .es-nav{padding-left:44px;padding-right:44px;max-width:720px}
}
@media (max-height:700px){#esc{--jh:clamp(84px,14vh,120px);row-gap:6px}.es-cont{font-size:clamp(20px,5.6vw,30px)}}
`;document.head.appendChild(s);}

function monta(){css();
  const ov=document.createElement("div");ov.id="esc";
  ov.innerHTML=`<div class="es-top"><div class="es-cap" id="esCap"></div><div class="es-cont" id="esCont" aria-live="off"></div>
   <div class="es-esc" id="esEsc"></div></div>
  <button class="es-x" id="esX" aria-label="Fechar a viagem em escala">✕</button>
  <div class="es-jan" id="esJan"><video id="esV" muted loop playsinline preload="auto" aria-hidden="true"></video></div>
  <div class="es-tri" id="esTri"><div class="es-rol" id="esRol" tabindex="0" aria-label="A linha do tempo em escala. Role para o lado."><div class="es-fx" id="esFx"></div></div>
   <div class="es-cursor"></div><div class="es-fade l"></div><div class="es-fade r"></div><div class="es-toast" id="esToast"></div></div>
  <div class="es-nav"><button class="es-b" id="esAnt" aria-label="Cena anterior">‹</button>
   <button class="es-piloto" id="esPil" aria-pressed="false">▶ piloto automático</button>
   <button class="es-b" id="esPro" aria-label="Próxima cena">›</button></div>`;
  document.body.appendChild(ov);document.body.style.overflow="hidden";
  const rol=ov.querySelector("#esRol");
  ov.querySelector("#esX").onclick=()=>VOLTAR.volta(()=>ir({tela:"inicio"}));
  ov.querySelector("#esPil").onclick=()=>piloto(!E.auto);
  ov.querySelector("#esAnt").onclick=()=>pula(-1);
  ov.querySelector("#esPro").onclick=()=>pula(1);
  rol.addEventListener("scroll",atualiza,{passive:true});
  ["pointerdown","touchstart"].forEach(ev=>rol.addEventListener(ev,()=>{if(E.auto)piloto(false);},{passive:true}));
  rol.addEventListener("wheel",ev=>{if(Math.abs(ev.deltaY)>Math.abs(ev.deltaX)){ev.preventDefault();rol.scrollLeft+=ev.deltaY;if(E.auto)piloto(false);}},{passive:false});
  /* arrastar com o mouse */
  let arr=null;rol.addEventListener("mousedown",ev=>{if(ev.target.closest("button"))return;arr={x:ev.clientX,s:rol.scrollLeft};});
  addEventListener("mousemove",E.mm=ev=>{if(arr)rol.scrollLeft=arr.s-(ev.clientX-arr.x);});
  addEventListener("mouseup",E.mu=()=>{arr=null;});
  desenha();}

function desenha(yCentro){
  const rol=document.getElementById("esRol"),fx=document.getElementById("esFx");if(!rol)return;
  E.W=rol.clientWidth;E.H=rol.clientHeight;E.pad=Math.round(E.W/2);monta_escala();
  const CW=Math.round(Math.min(200,Math.max(158,E.W*.42)));fx.style.width=E.total+"px";fx.style.setProperty("--cw",CW+"px");
  const eixo=E.H-44;let h="";
  /* capítulos, réguas e portas de zoom */
  E.segs.forEach((s,k)=>{h+=`<div class="es-seg" style="left:${s.x0}px;width:${s.w}px;color:${s.cor}"><i style="background:linear-gradient(180deg,${s.cor},transparent 70%)"></i><b>${s.nome}</b></div>`;
    const p=passo(s),ini=Math.ceil(s.y0/p)*p;for(let y=ini;y<=s.y1+1e-6;y+=p){if(k<E.segs.length-1&&y>=s.y1)break;const x=xDe(y);h+=`<div class="es-tk" style="left:${x}px;top:${eixo}px"><span>${rot(y)}</span></div>`;}
    if(k>0){const a=E.segs[k-1],z=((a.y1-a.y0)/a.w)/((s.y1-s.y0)/s.w);h+=`<div class="es-zoom" style="left:${s.x0}px;height:${eixo-24}px"><span>zoom ×${z>=1e3?mil(Math.round(z/10)*10):mil(z)}</span></div>`;}});
  h+=`<div class="es-eixo" style="top:${eixo}px"></div>`;
  /* hoje */
  const xh=xDe(HOJE);h+=`<div class="es-hoje" style="left:${xh}px;top:${eixo-70}px;height:70px"><span>hoje</span></div>`;
  /* marcos da ciência */
  (window.CRO_MARCOS||[]).forEach((m,k)=>{h+=`<button class="es-mc" data-m="${k}" style="left:${xDe(m.a)}px;top:${eixo}px" aria-label="${esc(cont(m.a))}: ${esc(m.t)}"></button>`;});
  /* cenas */
  E.cl=agrupa(CW);const nl=Math.max(2,Math.min(4,Math.floor((eixo-34)/150))),lh=(eixo-34)/nl,ult=new Array(nl).fill(-1e9);
  E.cl.forEach((g,k)=>{let l=-1;for(let j=0;j<nl;j++){const c=(k+j)%nl;if(ult[c]<g.x-14-12){l=c;break;}}if(l<0){l=ult.indexOf(Math.min(...ult));}ult[l]=g.x-14+CW;g.l=l;
    const fundo=eixo-14-l*lh,hs=eixo-fundo;
    const q=g.it.length>1?`${esc(g.it[0].c.quando)}${g.it.length>1?` · ${g.it.length} cenas`:""}`:esc(g.it[0].c.quando);
    h+=`<div class="es-cl" id="esCl${k}" style="left:${g.x-14}px;bottom:${E.H-fundo}px;--hs:${hs}px;max-height:${lh-14}px;overflow:hidden;z-index:${10+k}"><div class="q">${q}</div>${g.it.map(o=>`<button data-c="${o.c.id}" style="--c:${ERA[o.c.era].cor}">${esc(o.c.titulo)}</button>`).join("")}</div>`;
    g.it.forEach(o=>{h+=`<i class="es-pin" style="left:${o.x}px;top:${eixo-4.5}px;--c:${ERA[o.c.era].cor}"></i>`;});});
  fx.innerHTML=h;
  fx.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{piloto(false);ir({tela:"percurso",c:b.dataset.c});});
  fx.querySelectorAll("[data-m]").forEach(b=>b.onclick=ev=>{ev.stopPropagation();const m=CRO_MARCOS[+b.dataset.m];toast(`<b>O que a ciência data · ${esc(cont(m.a))}</b>${esc(m.t)}`);});
  if(yCentro!=null)rol.scrollLeft=xDe(yCentro)-E.pad;
  E.cap=-1;E.ult=-1;atualiza();}

function toast(html){const t=document.getElementById("esToast");if(!t)return;t.innerHTML=html;t.classList.add("on");clearTimeout(E.toast);E.toast=setTimeout(()=>t.classList.remove("on"),6500);}
function centroX(){const r=document.getElementById("esRol");return r?r.scrollLeft+E.pad:0;}
function atualiza(){if(!E.on)return;const x=centroX(),y=yDe(x),s=segDoX(x);
  document.getElementById("esCont").textContent=cont(y);
  if(s.i!==E.cap){E.cap=s.i;document.getElementById("esCap").textContent=s.nome;
    document.getElementById("esEsc").innerHTML=`uma tela = <b>${dur((s.y1-s.y0)/s.w*E.W)}</b>`;
    document.getElementById("esJan").style.setProperty("--ec",s.cor);video(s.f);}
  /* cartão mais perto do centro */
  let m=-1,d=1e9;E.cl.forEach((g,k)=>{const dd=Math.abs(g.x-x);if(dd<d){d=dd;m=k;}});
  const perto=d<E.W*.22?m:-1;if(perto!==E.ult){if(E.ult>=0){const o=document.getElementById("esCl"+E.ult);if(o)o.classList.remove("perto");}
    if(perto>=0){const o=document.getElementById("esCl"+perto);if(o)o.classList.add("perto");}E.ult=perto;}
  const r=document.getElementById("esRol");document.getElementById("esAnt").disabled=r.scrollLeft<4;document.getElementById("esPro").disabled=r.scrollLeft>=r.scrollWidth-r.clientWidth-4;}
function video(f){const v=document.getElementById("esV");if(!v)return;const u=VIDEO[f];if(!u||reduz){v.classList.remove("on");v.removeAttribute("src");return;}
  if(v.dataset.f===f)return;v.dataset.f=f;v.classList.remove("on");setTimeout(()=>{if(v.dataset.f!==f)return;v.src=u;v.oncanplay=()=>{if(v.dataset.f!==f)return;v.classList.add("on");v.play().catch(()=>{});};},v.src?400:0);}
function pula(dir){piloto(false);const r=document.getElementById("esRol"),x=centroX();
  const alvo=dir>0?E.cl.find(g=>g.x>x+8):[...E.cl].reverse().find(g=>g.x<x-8);
  if(alvo)r.scrollTo({left:alvo.x-E.pad,behavior:reduz?"auto":"smooth"});else r.scrollTo({left:dir>0?r.scrollWidth:0,behavior:reduz?"auto":"smooth"});}
function piloto(on){E.auto=on;const b=document.getElementById("esPil");if(b){b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");b.textContent=on?"❚❚ pausar":"▶ piloto automático";}
  cancelAnimationFrame(E.raf);if(!on)return;const r=document.getElementById("esRol");if(r.scrollLeft>=r.scrollWidth-r.clientWidth-4)r.scrollLeft=0;
  let t0=performance.now(),acc=r.scrollLeft;
  const passo=now=>{if(!E.auto||!E.on)return;const dt=Math.min(64,now-t0);t0=now;const x=centroX();
    let d=1e9;for(const g of E.cl){const dd=Math.abs(g.x-x);if(dd<d)d=dd;}
    const v=E.W*(.07+.29*Math.min(1,d/(E.W*.28)));/* devagar perto das cenas, depressa entre elas (px por segundo) */
    acc+=v*dt/1000;r.scrollLeft=acc;if(r.scrollLeft>=r.scrollWidth-r.clientWidth-1){piloto(false);return;}
    E.raf=requestAnimationFrame(passo);};
  E.raf=requestAnimationFrame(passo);}
function tecla(e){if(!E.on)return;if(e.key==="ArrowRight"){e.preventDefault();pula(1);}else if(e.key==="ArrowLeft"){e.preventDefault();pula(-1);}
  else if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault();piloto(!E.auto);}else if(e.key==="Escape"){VOLTAR.volta(()=>ir({tela:"inicio"}));}}
let rt=0;function tam(){clearTimeout(rt);rt=setTimeout(()=>{if(E.on)desenha(yDe(centroX()));},150);}

window.ESCfecha=function(){if(!E.on)return;E.on=false;E.auto=false;cancelAnimationFrame(E.raf);clearTimeout(E.toast);
  const el=document.getElementById("esc");if(el)el.remove();document.body.style.overflow="";
  removeEventListener("keydown",tecla);removeEventListener("resize",tam);removeEventListener("mousemove",E.mm);removeEventListener("mouseup",E.mu);};
window.croEscala=function(){window.ESCfecha();if(window.PCfecha)PCfecha();if(window.VGfecha)VGfecha();E.on=true;monta();
  addEventListener("keydown",tecla);addEventListener("resize",tam);
  const c=S.c&&IDX[S.c]!=null?CENAS[IDX[S.c]]:null;
  requestAnimationFrame(()=>{desenha(c?c.ano:null);if(!c)document.getElementById("esRol").scrollLeft=0;atualiza();});};
})();
