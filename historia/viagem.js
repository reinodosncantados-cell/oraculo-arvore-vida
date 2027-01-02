/* Viagem pelo mapa: as cenas da trilha em sequência, com a câmera indo de um lugar a outro,
   o ano no alto, a legenda embaixo e a linha do tempo das cenas no rodapé. Código do app. */
(function(){
const NS="http://www.w3.org/2000/svg",KX=.82;
const X=lon=>lon*KX,Y=lat=>-lat;
function precisaMundo(cb){if(window.MUNDO)return cb();let s=document.querySelector("script[data-mundo]");
  if(!s){s=document.createElement("script");s.src="/historia/mundo.js?v=3";s.dataset.mundo=1;document.head.appendChild(s);}
  s.addEventListener("load",()=>cb());s.addEventListener("error",()=>cb(true));}
window.precisaMundo=precisaMundo;
function lugaresDe(id){const L=(window.LUGARES||{})[id];if(!L)return {pts:[]};if(Array.isArray(L))return {pts:L};return {pts:[],caixa:L.caixa,rot:L.rot};}
function grat(){let d="";for(let lo=-180;lo<=180;lo+=15)d+=`M${X(lo)} -85V85`;for(let la=-75;la<=75;la+=15)d+=`M${X(-180)} ${Y(la)}H${X(180)}`;return d;}
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const lerp=(a,b,t)=>a+(b-a)*t;

/* ---------- mini mapa na página da cena ---------- */
window.miniMapa=function(el,id,lista){precisaMundo(err=>{if(err||!el.isConnected)return;
  const L=lugaresDe(id),i=lista.findIndex(c=>c.id===id);
  let pts=L.pts.map(p=>[X(p[1]),Y(p[2]),p[0]]);
  let x0,x1,y0,y1;
  if(L.caixa){[x0,y0,x1,y1]=[X(L.caixa[0]),Y(L.caixa[3]),X(L.caixa[2]),Y(L.caixa[1])];}
  else if(pts.length){x0=Math.min(...pts.map(p=>p[0]));x1=Math.max(...pts.map(p=>p[0]));y0=Math.min(...pts.map(p=>p[1]));y1=Math.max(...pts.map(p=>p[1]));}
  else return;
  const sap=/^sap_/.test(id),min=sap?40:S.tr==="cro"?16:9;let w=Math.max(x1-x0,min)*1.5,h=Math.max(y1-y0,min*.5)*1.5;
  const a=2.2;if(w/h<a)w=h*a;else h=w/a;const cx=(x0+x1)/2,cy=(y0+y1)/2,vb=[cx-w/2,cy-h/2,w,h],k=w/360;
  const viz=[lista[i-1],lista[i+1]].filter(Boolean).map(c=>({c,p:lugaresDe(c.id).pts[0]})).filter(o=>o.p);
  el.innerHTML=`<svg viewBox="${vb.join(" ")}" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:auto;aspect-ratio:2.2" role="img" aria-label="Mapa: ${pts.map(p=>p[2]).join(", ")}">
   <rect x="${vb[0]-5}" y="${vb[1]-5}" width="${w+10}" height="${h+10}" fill="#0a0f1e"/>
   <path d="${grat()}" stroke="#8fa8d0" stroke-opacity=".08" fill="none" vector-effect="non-scaling-stroke"/>
   <path d="${MUNDO}" fill="#2b2445"/><path d="${MUNDO}" fill="none" stroke="#d9b45a" stroke-opacity=".5" stroke-width="1" vector-effect="non-scaling-stroke"/>
   ${viz.map(o=>`<circle cx="${X(o.p[1])}" cy="${Y(o.p[2])}" r="${3*k}" fill="#c3b490" opacity=".55"/><text x="${X(o.p[1])+5*k}" y="${Y(o.p[2])+4*k}" font-size="${10*k}" fill="#c3b490" opacity=".75" font-family="EB Garamond,serif" style="paint-order:stroke" stroke="#0a0f1e" stroke-width="${3*k}">${o.c.curto||o.c.quem.split(" ")[0]}</text>`).join("")}
   ${pts.length>1?`<path d="M${pts.map(p=>p[0]+" "+p[1]).join("L")}" fill="none" stroke="var(--era)" stroke-width="1.5" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`:""}
   ${pts.map((p,j)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${5*k}" fill="var(--era)" stroke="#0a0f1e" stroke-width="${1.5*k}"/>${(()=>{const f=p[0]+7*k+(p[2].length*.5+1)*13*k>vb[0]+w-4*k;return `<text x="${f?p[0]-7*k:p[0]+7*k}" y="${f?p[1]+15*k:p[1]-6*k}" text-anchor="${f?"end":"start"}" font-size="${13*k}"`;})()} fill="#f6ecd6" font-family="EB Garamond,serif" style="paint-order:stroke" stroke="#0a0f1e" stroke-width="${3.5*k}">${p[2]}</text>`).join("")}
   ${L.caixa?`<text x="${cx}" y="${cy}" text-anchor="middle" font-size="${16*k}" fill="#f6ecd6" font-family="Cinzel,serif" style="paint-order:stroke" stroke="#0a0f1e" stroke-width="${4*k}">${L.rot||""}</text>`:""}
  </svg>`;});};

/* ---------- a viagem ---------- */
const V={on:false,i:0,beat:0,cam:{x:20,y:-40,w:60},fr:null,to:null,t0:0,dur:1,raf:0,auto:false,autoAt:0,tok:0,idle:0,fy:.32};
window.VGfecha=function(){if(!V.on)return;V.on=false;cancelAnimationFrame(V.raf);const el=document.getElementById("vg");if(el)el.remove();document.body.style.overflow="";removeEventListener("keydown",tecla);removeEventListener("resize",tamanho);};
function el(t,a){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;}
function alvo(i){const c=CENAS[i],L=lugaresDe(c.id),W=innerWidth,H=innerHeight,a=W/H;let x0,x1,y0,y1;
  if(L.caixa){x0=X(L.caixa[0]);x1=X(L.caixa[2]);y0=Y(L.caixa[3]);y1=Y(L.caixa[1]);}
  else if(L.pts.length){x0=Math.min(...L.pts.map(p=>X(p[1])));x1=Math.max(...L.pts.map(p=>X(p[1])));y0=Math.min(...L.pts.map(p=>Y(p[2])));y1=Math.max(...L.pts.map(p=>Y(p[2])));}
  else{x0=-10;x1=40;y0=-55;y1=-25;}
  const sap=S.tr==="sap",min=sap?34:S.tr==="cro"?12:6.5;let rw=Math.max(x1-x0,min)*1.4,rh=Math.max(y1-y0,min*.55)*1.45;
  const largo=a>1.15,frH=largo?.62:.5,frW=largo?.62:.88;V.fy=largo?.42:.31;
  const w=Math.max(rw/frW,rh/frH*a);return {x:largo?(x0+x1)/2+w*.12:(x0+x1)/2,y:(y0+y1)/2,w:Math.min(w,420)};}
function voa(i,ime){const t=alvo(i);if(ime){V.cam={...t};V.fr=V.to=null;return;}
  V.fr={...V.cam};V.to=t;const d=Math.hypot(t.x-V.fr.x,t.y-V.fr.y),m=Math.max(V.fr.w,t.w);
  V.bump=d>m*.5?Math.log(Math.max(1,d*1.6/m)):0;V.dur=1.7+Math.min(1.8,d/m*.5);V.t0=performance.now();}
function passoCam(now){if(!V.to)return;const k=Math.min(1,(now-V.t0)/(V.dur*1000)),e=ease(k);
  V.cam.x=lerp(V.fr.x,V.to.x,e);V.cam.y=lerp(V.fr.y,V.to.y,e);V.cam.w=Math.exp(lerp(Math.log(V.fr.w),Math.log(V.to.w),e)+V.bump*Math.sin(Math.PI*e));
  if(k>=1){V.cam={...V.to};V.to=null;}}
function tamanho(){if(!V.on)return;voa(V.i,!V.to);}

function monta(){
  const ov=document.createElement("div");ov.id="vg";
  ov.innerHTML=`<svg class="vg-mapa" id="vgM" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
  <div class="vg-sombra"></div>
  <div class="vg-relogio"><div class="vg-ano" id="vgAno"></div><div class="vg-loc" id="vgLoc"></div></div>
  <button class="vg-x vgUI" id="vgX" aria-label="Fechar a viagem">✕</button>
  <img class="vg-rosto" id="vgRosto" alt="" hidden>
  <div class="vg-cap"><p class="vg-h" id="vgH" aria-live="polite"></p><div class="vg-p" id="vgP"></div>
   <div class="vg-mais"><span class="vg-pips" id="vgPips"></span><span class="vg-dica" id="vgDica"></span></div>
   <div class="vg-nav vgUI"><button class="vg-b" id="vgAnt" aria-label="Cena anterior">‹</button>
    <div class="vg-tl" id="vgTl" role="slider" aria-label="Linha do tempo das cenas" tabindex="0"></div>
    <span class="vg-n" id="vgN"></span>
    <button class="vg-b" id="vgAuto" aria-label="Avançar sozinho">▶</button>
    <button class="vg-abre" id="vgAbre">cena ↗</button></div></div>`;
  document.body.appendChild(ov);document.body.style.overflow="hidden";
  const svg=ov.querySelector("#vgM");
  svg.appendChild(el("rect",{x:-3000,y:-2000,width:6000,height:4000,fill:"#060913"}));
  svg.appendChild(el("path",{d:grat(),stroke:"#8fa8d0","stroke-opacity":".07",fill:"none","vector-effect":"non-scaling-stroke"}));
  /* preenchimento e contorno em caminhos separados: o Chrome inverte o preenchimento de caminhos enormes com non-scaling-stroke quando o mapa está muito ampliado */
  svg.appendChild(el("path",{d:MUNDO,fill:"none",stroke:"#000","stroke-opacity":".5","stroke-width":"7","vector-effect":"non-scaling-stroke"}));
  svg.appendChild(el("path",{d:MUNDO,fill:"#2b2445"}));
  svg.appendChild(el("path",{d:MUNDO,fill:"none",stroke:"#d9b45a","stroke-opacity":".55","stroke-width":"1","vector-effect":"non-scaling-stroke"}));
  V.gR=svg.appendChild(el("g",{}));V.gD=svg.appendChild(el("g",{}));V.gRota=svg.appendChild(el("g",{}));V.gP=svg.appendChild(el("g",{}));V.gT=svg.appendChild(el("g",{}));V.svg=svg;
  /* pontos de todas as cenas da trilha: o caminho inteiro, apagado até ser visitado */
  V.dots=[];const vistos={};
  CENAS.forEach((c,i)=>{const p=lugaresDe(c.id).pts[0];if(!p)return;const k=p[1]+","+p[2];if(vistos[k]){vistos[k].is.push(i);return;}
    const d=el("circle",{cx:X(p[1]),cy:Y(p[2]),r:.3,fill:ERA[c.era].cor});V.gD.appendChild(d);vistos[k]={d,is:[i]};V.dots.push(vistos[k]);});
  V.rastro=el("path",{fill:"none",stroke:"#d9b45a","stroke-opacity":".45","stroke-width":"1.2","stroke-dasharray":"2 5","vector-effect":"non-scaling-stroke"});V.gR.appendChild(V.rastro);
  /* linha do tempo */
  const tl=ov.querySelector("#vgTl"),N=CENAS.length;let h="";
  ERAS.forEach(e=>{const is=CENAS.map((c,i)=>c.era===e.id?i:-1).filter(i=>i>=0);if(!is.length)return;const a=is[0]/(N-1)*100,b=is[is.length-1]/(N-1)*100;
    h+=`<i class="vg-era" style="left:calc(${a}% - 3px);width:calc(${b-a}% + 6px);background:${e.cor}"></i>`;});
  CENAS.forEach((c,i)=>{h+=`<i class="vg-tk" data-i="${i}" style="left:${i/(N-1)*100}%;background:${ERA[c.era].cor}"></i>`;});
  tl.innerHTML=h+`<b class="vg-cur" id="vgCur"></b>`;
  let arr=false;const daX=ev=>{const r=tl.getBoundingClientRect();return Math.round(Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width))*(N-1));};
  tl.addEventListener("pointerdown",ev=>{arr=true;tl.setPointerCapture(ev.pointerId);preve(daX(ev));});
  tl.addEventListener("pointermove",ev=>{if(arr)preve(daX(ev));});
  tl.addEventListener("pointerup",ev=>{if(!arr)return;arr=false;dica("");vai(daX(ev));});
  tl.addEventListener("pointercancel",()=>{arr=false;dica("");});
  tl.addEventListener("keydown",ev=>{if(ev.key==="ArrowRight"){ev.preventDefault();ev.stopPropagation();vai(V.i+1);}else if(ev.key==="ArrowLeft"){ev.preventDefault();ev.stopPropagation();vai(V.i-1);}});
  function preve(i){const c=CENAS[i];dica(`${curto(c)} · ${anoTxt(c.ano)}`);document.getElementById("vgCur").style.left=(i/(N-1)*100)+"%";}
  ov.querySelector("#vgX").onclick=()=>VOLTAR.volta(()=>ir({tela:"inicio"}));
  ov.querySelector("#vgAnt").onclick=volta;
  ov.querySelector("#vgAuto").onclick=function(){V.auto=!V.auto;this.textContent=V.auto?"❚❚":"▶";this.classList.toggle("on",V.auto);if(V.auto)V.autoAt=performance.now()+1500;};
  ov.querySelector("#vgAbre").onclick=()=>ir({tela:"cena",c:CENAS[V.i].id});
  /* toques: tocar avança, deslizar troca de cena */
  let p0=null;
  ov.addEventListener("pointerdown",ev=>{if(ev.target.closest(".vgUI"))return;p0={x:ev.clientX,y:ev.clientY,t:performance.now()};});
  ov.addEventListener("pointerup",ev=>{if(!p0)return;const dx=ev.clientX-p0.x,dy=ev.clientY-p0.y,dt=performance.now()-p0.t;p0=null;V.idle=performance.now();
    if(Math.hypot(dx,dy)<10&&dt<700)avanca();else if(Math.abs(dx)>54&&Math.abs(dx)>1.5*Math.abs(dy))dx<0?avanca():volta();});
  ov.addEventListener("pointercancel",()=>{p0=null;});
}
function tecla(e){if(!V.on)return;if(e.key==="ArrowRight"||e.key===" "||e.key==="Enter"){if(e.target.tagName==="BUTTON"&&e.key!=="ArrowRight")return;e.preventDefault();avanca();}
  else if(e.key==="ArrowLeft"){e.preventDefault();volta();}else if(e.key==="Escape"){VOLTAR.volta(()=>ir({tela:"inicio"}));}}
function dica(t){const d=document.getElementById("vgDica");if(d){d.textContent=t;d.classList.toggle("on",!!t);}}

function batidas(c){const pr=(window.PROF||{})[c.id],b=[{h:c.titulo,p:esc(c.mundo)}];
  if(S.tr==="cro"){b.push({h:"A leitura de Sitchin",p:c.ideia.map(esc).join(" ")});
    if(c.critica&&c.critica.length)b.push({h:"O que dizem os especialistas",p:c.critica.map(x=>`<p>${esc(x)}</p>`).join("")});return b;}
  b.push({h:pr&&pr.tese?pr.tese:c.ideia[0].replace(/\.\s.*$/,"."),p:c.ideia.map(esc).join(" ")});
  if(pr&&pr.arg&&pr.arg.length)b.push({h:"O argumento, passo a passo",p:"<ol>"+pr.arg.map(s=>`<li>${esc(s)}</li>`).join("")+"</ol>"});
  if(pr&&pr.obj)b.push({h:"A objeção mais forte",p:`<p>${esc(pr.obj)}</p>${pr.resp?`<p class="vg-resp"><b>Resposta.</b> ${esc(pr.resp)}</p>`:""}`});
  return b;}
const leitura=b=>Math.min(26,Math.max(7,(b.h.split(" ").length+b.p.replace(/<[^>]+>/g," ").split(/\s+/).length)*.28+4));
function legenda(b,atraso){const tok=++V.tok,H=document.getElementById("vgH"),Pp=document.getElementById("vgP");
  H.classList.add("sai");Pp.classList.remove("on");
  setTimeout(()=>{if(tok!==V.tok||!V.on)return;H.classList.remove("sai");Pp.innerHTML="";
    H.innerHTML=b.h.split(" ").map((w,i)=>`<span class="w" style="transition-delay:${(i*.07).toFixed(2)}s">${esc(w)} </span>`).join("");
    requestAnimationFrame(()=>requestAnimationFrame(()=>H.querySelectorAll(".w").forEach(s=>s.classList.add("on"))));
    setTimeout(()=>{if(tok!==V.tok)return;Pp.innerHTML=b.p;Pp.scrollTop=0;Pp.classList.add("on");},Math.min(1400,b.h.split(" ").length*70+450));
  },atraso==null?450:atraso);
  V.autoAt=performance.now()+(atraso||450)+leitura(b)*1000;}
function pips(){const n=V.bs.length;document.getElementById("vgPips").innerHTML=n>1?V.bs.map((_,i)=>`<i class="${i===V.beat?"on":""}"></i>`).join(""):"";}
function cenaEm(i,ime){const c=CENAS[i],e=ERA[c.era],L=lugaresDe(c.id);V.i=i;V.beat=0;V.bs=batidas(c);S.c=c.id;
  P.vistas[c.id]=1;if(S.tr==="filo")P.ult=c.id;P.ultT=P.ultT||{};P.ultT[S.tr]=c.id;grava();
  document.documentElement.style.setProperty("--era",e.cor);
  const ano=document.getElementById("vgAno"),loc=document.getElementById("vgLoc");ano.classList.add("troca");loc.style.opacity=0;
  setTimeout(()=>{if(!V.on)return;ano.textContent=anoTxt(c.ano);ano.classList.remove("troca");loc.textContent=`${e.nome} · ${L.rot||c.onde}`;loc.style.opacity=1;},380);
  const r=document.getElementById("vgRosto");if(c.img){r.src=`/filo-art/${c.img}.webp`;r.hidden=false;}else r.hidden=true;
  document.getElementById("vgN").textContent=`${i+1}/${CENAS.length}`;document.getElementById("vgAnt").disabled=i===0;
  document.getElementById("vgCur").style.left=(i/(CENAS.length-1)*100)+"%";document.getElementById("vgCur").style.background=e.cor;
  document.querySelectorAll("#vgTl .vg-tk").forEach(t=>t.classList.toggle("feito",!!P.vistas[CENAS[+t.dataset.i].id]));
  /* rota e alfinetes da cena */
  V.gRota.innerHTML="";V.gP.innerHTML="";V.gT.innerHTML="";V.pins=[];V.rots=[];
  const pts=L.pts.map(p=>[X(p[1]),Y(p[2]),p[0]]);
  if(pts.length>1){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let j=1;j<pts.length;j++){const [ax,ay]=pts[j-1],[bx,by]=pts[j],mx=(ax+bx)/2,my=(ay+by)/2,dd=Math.hypot(bx-ax,by-ay);d+=`Q${mx} ${my-dd*.22} ${bx} ${by}`;}
    const rp=el("path",{d,fill:"none",stroke:e.cor,"stroke-width":"2","stroke-linecap":"round","vector-effect":"non-scaling-stroke",class:"vg-rotap"});V.gRota.appendChild(rp);}
  pts.forEach((p,j)=>{const g=el("g",{});const anel=el("circle",{cx:p[0],cy:p[1],fill:"none",stroke:e.cor,"stroke-width":"1.5","vector-effect":"non-scaling-stroke"}),
    pt=el("circle",{cx:p[0],cy:p[1],fill:e.cor,stroke:"#080c19","stroke-width":"2","vector-effect":"non-scaling-stroke"});g.appendChild(anel);g.appendChild(pt);V.gP.appendChild(g);
    const t=el("text",{x:p[0],y:p[1],fill:"#f6ecd6","font-family":"EB Garamond,serif",class:"vg-rot",style:`animation-delay:${.9+j*.35}s`});t.textContent=p[2];V.gT.appendChild(t);
    V.pins.push({anel,pt,j});V.rots.push({t,x:p[0],y:p[1]});});
  if(L.caixa){const t=el("text",{x:(X(L.caixa[0])+X(L.caixa[2]))/2,y:(Y(L.caixa[1])+Y(L.caixa[3]))/2,fill:"#f6ecd6","font-family":"Cinzel,serif","text-anchor":"middle",class:"vg-rot"});t.textContent=L.rot||"";V.gT.appendChild(t);V.rots.push({t,x:+t.getAttribute("x"),y:+t.getAttribute("y"),grande:1});}
  /* rastro do caminho até aqui */
  const caminho=[];for(let j=0;j<=i;j++){const p=lugaresDe(CENAS[j].id).pts[0];if(p){const q=[X(p[1]),Y(p[2])];const u=caminho[caminho.length-1];if(!u||u[0]!==q[0]||u[1]!==q[1])caminho.push(q);}}
  V.rastro.setAttribute("d",caminho.length>1?"M"+caminho.map(q=>q.join(" ")).join("L"):"");
  V.dots.forEach(o=>{const vis=o.is.some(k=>k<i),agora=o.is.includes(i);o.d.style.opacity=agora?0:vis?.9:.28;});
  voa(i,ime);pips();legenda(V.bs[0],ime?900:Math.min(1300,V.dur*600));dica(i===0&&!V.tocou?"toque para continuar":"");
}
function avanca(){V.tocou=true;dica("");if(V.beat<V.bs.length-1){V.beat++;pips();legenda(V.bs[V.beat]);return;}
  if(V.i<CENAS.length-1)cenaEm(V.i+1);else{V.auto=false;const b=document.getElementById("vgAuto");b.textContent="▶";b.classList.remove("on");dica("fim da trilha");}}
function volta(){if(V.beat>0){V.beat--;pips();legenda(V.bs[V.beat]);return;}if(V.i>0)cenaEm(V.i-1);}
function vai(i){i=Math.max(0,Math.min(CENAS.length-1,i));if(i!==V.i)cenaEm(i);}
function quadro(now){if(!V.on)return;V.raf=requestAnimationFrame(quadro);passoCam(now);
  const W=innerWidth,H=innerHeight,a=W/H,w=V.cam.w,h=w/a,k=w/W;
  V.svg.setAttribute("viewBox",`${(V.cam.x-w/2).toFixed(3)} ${(V.cam.y-V.fy*h).toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}`);
  V.dots.forEach(o=>o.d.setAttribute("r",(3.2*k).toFixed(4)));
  const pulso=.5+.5*Math.sin(now/420);
  (V.pins||[]).forEach(p=>{p.pt.setAttribute("r",(6*k).toFixed(4));const f=((now/1600)+p.j*.3)%1;p.anel.setAttribute("r",(6*k+f*22*k).toFixed(4));p.anel.setAttribute("stroke-opacity",(1-f).toFixed(3));});
  (V.rots||[]).forEach(r=>{const fs=(r.grande?20:15)*k;r.t.setAttribute("font-size",fs.toFixed(4));r.t.setAttribute("stroke-width",(4*k).toFixed(4));
    if(!r.grande){const dir=V.cam.x+w/2-14*k,lw=(r.t.textContent.length*.5+1)*fs,fim=r.x+10*k+lw>dir;r.t.setAttribute("text-anchor",fim?"end":"start");r.t.setAttribute("x",(fim?r.x-10*k:r.x+10*k).toFixed(4));r.t.setAttribute("y",(fim?r.y+22*k:r.y-9*k).toFixed(4));}});
  if(V.auto&&!V.to&&now>V.autoAt&&now-V.idle>4000)avanca();}

window.viagem=function(){
  if(!window.MUNDO){document.getElementById("app").innerHTML=`<div class="painel"><p>Abrindo o mapa…</p></div>`;
    precisaMundo(err=>{if(err){document.getElementById("app").innerHTML=`<div class="painel"><p>O mapa não carregou. Verifique a conexão e tente de novo.</p><div class="botoes"><button class="btn" onclick="ir({tela:'inicio'})">voltar</button></div></div>`;return;}if(S.tela==="viagem")viagem();});return;}
  VGfecha();V.on=true;V.auto=false;V.tocou=false;V.idle=0;monta();addEventListener("keydown",tecla);addEventListener("resize",tamanho);
  const i=S.c&&IDX[S.c]!=null?IDX[S.c]:0;cenaEm(i,true);V.raf=requestAnimationFrame(quadro);
};
})();
