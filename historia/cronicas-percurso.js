/* Crônicas da Terra: o percurso "Do céu ao DNA", no lugar da viagem pelo mapa.
   As 30 cenas em sequência sobre quatro fundos animados: as tábuas (era 1), o sistema solar com a órbita
   de Nibiru (era 2 e o retorno), a descida dos Anunnaki sobre a Terra (era 3) e, da criação do homem em
   diante, uma dupla hélice de DNA em que cada degrau aceso é uma cena. Cada parada traz a pequena animação
   da cena, o texto antigo, a leitura de Sitchin e a crítica; "aprofundar" acrescenta o argumento passo a passo, a objeção e leituras.
   Código e texto do app. Usa o mesmo estilo (#vg, .vg-*) da viagem da História em Cenas. */
(function(){
"use strict";
const FASE={sumeria:"tabua",tabuas:"tabua",panteao:"tabua",selo:"ceu",enuma:"ceu",nibiru:"ceu",fim:"ceu",
  chegada:"terra",ouro:"terra",cidades:"terra",reis:"terra",motim:"terra"};
const fase=id=>FASE[id]||"dna";
const ATO={tabua:"I · As tábuas",ceu:"II · O céu",terra:"III · A descida",dna:"IV · As fitas"};
/* vídeos curtos (Gemini) para cada fundo, quando existirem: /cronicas-art/v-<fase>.mp4 */
const VIDEO={tabua:"/cronicas-art/v-tabua.mp4",ceu:"/cronicas-art/v-ceu.mp4",terra:"/cronicas-art/v-terra.mp4",dna:"/cronicas-art/v-dna.mp4"};
const CH="pc_fundo";
const PC={on:false,i:0,beat:0,bs:[],auto:false,autoAt:0,tok:0,idle:0,raf:0,f:"tabua",fa:null,fk:1,t0:0,
  hy:0,hyAlvo:0,ter:{lon:46,lat:30,z:1},terA:null,cv:null,cx:null,W:0,H:0,dpr:1,est:[],cun:[],belt:[],fundo:false};
const reduz=matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const lerp=(a,b,t)=>a+(b-a)*t;
function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
const DNA_PASSO=118;/* distância vertical entre duas cenas na hélice */
function dnaIdx(i){let k=0;for(let j=0;j<i;j++)if(fase(CENAS[j].id)==="dna")k++;return k;}

window.PCfecha=function(){if(!PC.on)return;PC.on=false;cancelAnimationFrame(PC.raf);const el=document.getElementById("vg");if(el)el.remove();
  document.body.style.overflow="";removeEventListener("keydown",tecla);removeEventListener("resize",tam);try{PALCO.para();}catch(e){}};

function css(){if(document.getElementById("pc-css"))return;const s=document.createElement("style");s.id="pc-css";s.textContent=`
/* janela no alto: o vídeo (ou, sem ele, o fundo desenhado) num quadro próprio; o texto corre abaixo em fundo liso */
#vg.pc{background:#07081a;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto minmax(0,1fr);
 grid-template-areas:"rel" "jan" "med" "cap";row-gap:10px;--jh:clamp(140px,22vh,230px);padding:calc(env(safe-area-inset-top,0px) + 14px) 0 0}
#vg.pc .vg-sombra{display:none}
#vg.pc .vg-relogio{grid-area:rel;position:relative;top:auto;left:auto;right:auto;padding:0 64px 0 18px}
#vg.pc .vg-ano,#vg.pc .vg-loc,#vg.pc .pc-ato{text-shadow:none}
.pc-jan{grid-area:jan;position:relative;margin:0 14px;height:var(--jh);border-radius:14px;overflow:hidden;background:#04050d;
 border:1px solid color-mix(in srgb,var(--era) 50%,transparent);box-shadow:0 0 22px color-mix(in srgb,var(--era) 18%,transparent)}
.pc-jan canvas{position:absolute;inset:0;width:100%;height:100%;display:block;transition:opacity 1.2s}
.pc-jan video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.2s}
.pc-jan video.on{opacity:1}
.pc-jan.vid canvas{opacity:0}
.pc-med{grid-area:med;position:relative;margin:0 14px;height:var(--jh);display:flex;flex-direction:column;border-radius:14px;overflow:hidden;
 border:1px solid color-mix(in srgb,var(--era) 45%,transparent);background:#0b0c20;transition:opacity .6s;opacity:0}
.pc-med.on{opacity:1}
.pc-med svg{display:block;flex:1 1 auto;min-height:0;width:100%;height:100%}
.pc-med .pc-leg{flex:0 0 auto;padding:6px 10px 8px;font-size:14px;line-height:1.3;min-height:2.6em;display:flex;align-items:center;justify-content:center;text-align:center;color:#f6ecd6;border-top:1px solid color-mix(in srgb,var(--era) 30%,transparent);transition:opacity .38s}
#vg.pc .vg-cap{grid-area:cap;position:relative;left:auto;right:auto;bottom:auto;min-height:0;display:flex;flex-direction:column;gap:8px;padding:2px 18px calc(env(safe-area-inset-bottom,0px) + 10px)}
#vg.pc .vg-h{flex:0 0 auto;text-shadow:none;font-size:clamp(21px,5.2vw,30px)}
#vg.pc .vg-p{flex:1 1 auto;min-height:0;max-height:none;text-shadow:none;font-size:16.5px;padding-top:2px;
 -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 10px,#000 calc(100% - 14px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 10px,#000 calc(100% - 14px),transparent 100%)}
#vg.pc .vg-mais,#vg.pc .vg-nav{flex:0 0 auto}
.pc-ato{font-family:'Cinzel',serif;font-size:10px;letter-spacing:.24em;color:var(--ouro);opacity:.85;margin-bottom:4px}
.pc-fundo{height:30px;padding:0 11px;border-radius:999px;border:1px solid rgba(217,180,90,.45);background:rgba(10,8,28,.6);color:var(--perg);font-family:'Cinzel',serif;font-size:10.5px;letter-spacing:1px;cursor:pointer;margin-left:auto;white-space:nowrap}
.pc-esc{margin-left:auto}
.pc-fundo.on{background:var(--era);color:#140f28;border-color:var(--era)}
.pc .vg-p{scrollbar-width:thin;scrollbar-color:rgba(217,180,90,.45) transparent}
.pc .vg-p::-webkit-scrollbar{width:6px}.pc .vg-p::-webkit-scrollbar-thumb{background:rgba(217,180,90,.45);border-radius:3px}.pc .vg-p::-webkit-scrollbar-track{background:transparent}
.pc .vg-p ul{padding-left:20px}.pc .vg-p .pc-r{font-family:'Cinzel',serif;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--ouro-claro);display:block;margin:10px 0 3px}
@media (max-height:760px){#vg.pc{--jh:clamp(100px,17vh,140px);row-gap:7px}.pc-med .pc-leg{font-size:13px;min-height:2.4em;padding:4px 8px 5px}}
@media (min-width:900px) and (min-aspect-ratio:1/1){
 #vg.pc{grid-template-columns:minmax(0,1fr) min(38vw,500px);grid-template-rows:auto minmax(0,1fr) auto;grid-template-areas:"rel jan" "cap jan" "cap med";column-gap:34px;row-gap:14px;padding:30px 44px 0 0;--jh:calc((100vh - 66px) / 2)}
 #vg.pc .vg-relogio{padding-left:44px}
 .pc-jan{margin:0;align-self:start}
 .pc-med{margin:0 0 22px}
 #vg.pc .vg-cap{padding-left:44px;padding-right:0}
}
`;document.head.appendChild(s);}

/* ---------- fundos ---------- */
function prepara(){const r=rnd(7);PC.est=[];for(let k=0;k<260;k++)PC.est.push([r(),r(),r()*1.3+.2,r()*6.28]);
  PC.cun=[];for(let l=0;l<9;l++){const row=[];let x=0;while(x<1){const w=.035+r()*.05;row.push([x,w,r()<.3?1:0,r()]);x+=w+.012+r()*.02;}PC.cun.push(row);}
  PC.belt=[];for(let k=0;k<170;k++)PC.belt.push([r()*6.283,.95+r()*.16,r()]);}
function tam(){const cv=PC.cv;if(!cv)return;PC.dpr=Math.min(2,devicePixelRatio||1);const jb=cv.parentNode.getBoundingClientRect();PC.W=Math.max(60,jb.width);PC.H=Math.max(60,jb.height);
  cv.width=Math.round(PC.W*PC.dpr);cv.height=Math.round(PC.H*PC.dpr);}
function estrelas(cx,t,a){const W=PC.W,H=PC.H;for(const s of PC.est){const tw=.55+.45*Math.sin(t*.0012+s[3]);cx.globalAlpha=a*tw*(.35+s[2]*.45);
  cx.fillStyle="#f3ead6";cx.beginPath();cx.arc(s[0]*W,s[1]*H,s[2]*.9,0,6.283);cx.fill();}cx.globalAlpha=1;}
function centro(){const largo=PC.W/PC.H>.9;return {x:PC.W*.5,y:PC.H*.5,largo};}

function fTabua(cx,t,a,id){const W=PC.W,H=PC.H,c=centro();
  const g=cx.createRadialGradient(c.x,c.y,10,c.x,c.y,Math.max(W,H)*.8);g.addColorStop(0,"#3a2816");g.addColorStop(1,"#0b0710");
  cx.globalAlpha=a*bg("tabua");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.globalAlpha=a;
  const tw=c.largo?Math.min(W*.5,H*.62,520):Math.min(W*.64,H*.42,520),th=tw*1.28;cx.save();cx.translate(c.x,c.largo?c.y:H*.5);cx.rotate(-.06+Math.sin(t*.0003)*.02);
  cx.fillStyle="#8a6a44";cx.shadowColor="rgba(0,0,0,.6)";cx.shadowBlur=40;
  cx.beginPath();if(cx.roundRect)cx.roundRect(-tw/2,-th/2,tw,th,tw*.08);else cx.rect(-tw/2,-th/2,tw,th);cx.fill();cx.shadowBlur=0;
  const gg=cx.createLinearGradient(-tw/2,-th/2,tw/2,th/2);gg.addColorStop(0,"rgba(255,230,180,.16)");gg.addColorStop(1,"rgba(0,0,0,.28)");cx.fillStyle=gg;cx.fill();
  const lin=PC.cun.length,lh=th*.78/lin,real={sumeria:0,tabuas:3,panteao:6}[id]||0,k=(t*.00025)%1;
  PC.cun.forEach((row,l)=>{const y=-th*.39+l*lh+lh*.55;cx.strokeStyle="rgba(60,38,20,.45)";cx.lineWidth=1;cx.beginPath();cx.moveTo(-tw*.42,y+lh*.42);cx.lineTo(tw*.42,y+lh*.42);cx.stroke();
    const luz=l>=real&&l<real+3?.5+.5*Math.sin(t*.003-l*.9):0;
    row.forEach(w=>{const x=-tw*.42+w[0]*tw*.84,s=lh*.42;const brilho=Math.max(0,luz-Math.abs(w[3]-k)*1.4);
      cx.fillStyle=brilho>.05?`rgba(255,${200+brilho*40|0},120,${.35+brilho*.6})`:"rgba(48,30,16,.78)";
      cx.beginPath();if(w[2]){cx.moveTo(x,y-s*.5);cx.lineTo(x+s*.45,y+s*.5);cx.lineTo(x-s*.45,y+s*.5);}else{cx.moveTo(x,y);cx.lineTo(x+w[1]*tw*.84,y-s*.22);cx.lineTo(x+w[1]*tw*.84,y+s*.22);}
      cx.closePath();cx.fill();});});
  cx.restore();
  for(let k2=0;k2<40;k2++){const s=PC.est[k2],y=(s[1]*H-t*.01*(1+s[2]))%H;cx.globalAlpha=a*.3*s[2];cx.fillStyle="#f0d58a";cx.beginPath();cx.arc(s[0]*W,(y+H)%H,1.2,0,6.283);cx.fill();}
  cx.globalAlpha=1;}

function fCeu(cx,t,a,id){const W=PC.W,H=PC.H,c=centro(),R=Math.min(W*(c.largo?.36:.44),H*.42);
  cx.globalAlpha=a*bg("ceu");cx.fillStyle="#04050d";cx.fillRect(0,0,W,H);cx.globalAlpha=a;estrelas(cx,t,a);
  const sy=.36,ox=c.x,oy=c.largo?c.y-H*.04:H*.6;
  /* o Sol */
  const gs=cx.createRadialGradient(ox,oy,0,ox,oy,R*.22);gs.addColorStop(0,"rgba(255,240,190,1)");gs.addColorStop(.3,"rgba(255,200,90,.85)");gs.addColorStop(1,"rgba(255,160,60,0)");
  cx.globalAlpha=a;cx.fillStyle=gs;cx.beginPath();cx.arc(ox,oy,R*.22,0,6.283);cx.fill();
  /* órbitas e planetas */
  const orb=[.12,.17,.23,.3,.5,.62,.74,.86,.96],cor=["#b8b0a0","#e8c98a","#8fc4f0","#d98a6a","#e0b88a","#e6d29a","#9fd0e0","#7fa0e8","#c3b490"];
  const vel=[4.1,1.6,1,.53,.084,.034,.012,.006,.004];
  orb.forEach((r,k)=>{cx.strokeStyle="rgba(236,224,200,.12)";cx.lineWidth=1;cx.beginPath();cx.ellipse(ox,oy,R*r,R*r*sy,0,0,6.283);cx.stroke();
    if(id==="enuma"&&k===2)return;
    const an=t*.00028*vel[k]+k*1.7,px=ox+Math.cos(an)*R*r,py=oy+Math.sin(an)*R*r*sy;cx.fillStyle=cor[k];cx.beginPath();cx.arc(px,py,Math.max(1.6,R*(k>3&&k<6?.028:.016)),0,6.283);cx.fill();});
  /* cinturão de asteroides: nasce na batalha celeste */
  const bk=id==="enuma"?Math.min(1,((t%14000)/14000)*1.6):1;
  PC.belt.forEach(b=>{const an=b[0]+t*.00004,rr=R*.4*b[1];cx.globalAlpha=a*.55*bk*(b[2]*.6+.3);cx.fillStyle="#cbb99a";cx.fillRect(ox+Math.cos(an)*rr*(1+(1-bk)*.3),oy+Math.sin(an)*rr*sy,1.3,1.3);});
  cx.globalAlpha=a;
  /* Nibiru: elipse longa que cruza entre Marte e Júpiter */
  const ex=R*1.25,ey=R*1.25*sy*.62,ecx=ox-R*.86,ecy=oy+R*.06,rot=-.12,real=id==="nibiru"||id==="fim"||id==="enuma";
  cx.save();cx.translate(ecx,ecy);cx.rotate(rot);cx.strokeStyle=real?"rgba(185,164,240,.7)":"rgba(185,164,240,.3)";cx.lineWidth=real?1.6:1;cx.setLineDash([5,6]);
  cx.beginPath();cx.ellipse(0,0,ex,ey,0,0,6.283);cx.stroke();cx.setLineDash([]);
  let fn;if(id==="enuma"){const k=(t%14000)/14000;fn=Math.PI*.9+k*1.1;}else if(id==="fim"){fn=.35+Math.sin(t*.00018)*.55;}else fn=t*.00011+2.4;
  const nx=Math.cos(fn)*ex,ny=Math.sin(fn)*ey;
  const gn=cx.createRadialGradient(nx,ny,0,nx,ny,R*.09);gn.addColorStop(0,"rgba(220,200,255,1)");gn.addColorStop(.35,"rgba(185,164,240,.8)");gn.addColorStop(1,"rgba(185,164,240,0)");
  cx.fillStyle=gn;cx.beginPath();cx.arc(nx,ny,R*.09,0,6.283);cx.fill();
  cx.fillStyle="#f6ecd6";cx.font=`${Math.max(12,R*.05)}px Cinzel,serif`;cx.globalAlpha=a*.85;cx.fillText("Nibiru",nx+R*.06,ny-R*.04);
  cx.restore();
  /* a colisão da batalha celeste */
  if(id==="enuma"){const k=(t%14000)/14000;if(k>.2&&k<.62){const q=(k-.2)/.42,px=ox+R*.23*Math.cos(2.2),py=oy+R*.23*sy*Math.sin(2.2);
    cx.globalAlpha=a*(1-q);cx.fillStyle="#fff2c8";cx.beginPath();cx.arc(px,py,R*(.02+q*.12),0,6.283);cx.fill();}}
  /* o selo VA 243: os onze pontos em volta da estrela */
  if(id==="selo"){cx.globalAlpha=a*.85;for(let k=0;k<11;k++){const an=k/11*6.283+t*.00005,rr=R*.34;cx.fillStyle="#f0d58a";cx.beginPath();cx.arc(ox+Math.cos(an)*rr,oy+Math.sin(an)*rr,R*.018,0,6.283);cx.fill();}
    cx.strokeStyle="rgba(240,213,138,.5)";cx.beginPath();cx.arc(ox,oy,R*.4,0,6.283);cx.stroke();}
  cx.globalAlpha=1;}

function fTerra(cx,t,a,id){const W=PC.W,H=PC.H,c=centro();
  cx.globalAlpha=a*bg("terra");cx.fillStyle="#03040b";cx.fillRect(0,0,W,H);cx.globalAlpha=a;estrelas(cx,t,a*.8);
  const R=Math.max(W,H)*.62,gx=c.x,gy=H*.66+R*.62;
  /* atmosfera */
  const ga=cx.createRadialGradient(gx,gy,R*.96,gx,gy,R*1.09);ga.addColorStop(0,"rgba(120,180,255,.55)");ga.addColorStop(1,"rgba(120,180,255,0)");
  cx.fillStyle=ga;cx.beginPath();cx.arc(gx,gy,R*1.09,0,6.283);cx.fill();
  cx.save();cx.beginPath();cx.arc(gx,gy,R,0,6.283);cx.clip();cx.fillStyle="#0c2346";cx.fillRect(gx-R,gy-R,2*R,2*R);
  const T=PC.ter,z=R/48*T.z,fx=gx,fy=c.largo?gy-R*.78:H*.58;
  if(window.MUNDO){if(!PC.p2d)try{PC.p2d=new Path2D(MUNDO);}catch(e){PC.p2d=null;}
    if(PC.p2d){cx.save();cx.translate(fx,fy);cx.scale(z,z);cx.translate(-T.lon*.82,T.lat);cx.fillStyle="#3b4a3a";cx.fill(PC.p2d);
      cx.strokeStyle="rgba(217,180,90,.5)";cx.lineWidth=1/z;cx.stroke(PC.p2d);cx.restore();}}
  const sh=cx.createRadialGradient(gx-R*.25,gy-R*.6,R*.1,gx,gy,R);sh.addColorStop(0,"rgba(255,255,255,.06)");sh.addColorStop(.7,"rgba(0,0,10,.1)");sh.addColorStop(1,"rgba(0,0,10,.75)");
  cx.fillStyle=sh;cx.fillRect(gx-R,gy-R,2*R,2*R);cx.restore();
  /* os lugares da cena, sobre o mapa */
  const L=(window.LUGARES||{})[id],pts=Array.isArray(L)?L:[],pos=p=>[fx+(p[1]*.82-T.lon*.82)*z,fy+(-p[2]+T.lat)*z];
  cx.globalAlpha=a;cx.font="14px 'EB Garamond',serif";
  pts.forEach((p,j)=>{const [x,y]=pos(p);const f=((t/1600)+j*.3)%1;cx.strokeStyle=`rgba(240,213,138,${1-f})`;cx.lineWidth=1.4;cx.beginPath();cx.arc(x,y,5+f*18,0,6.283);cx.stroke();
    cx.fillStyle="#f0d58a";cx.beginPath();cx.arc(x,y,4.5,0,6.283);cx.fill();if(j<3){cx.fillStyle="#f6ecd6";cx.fillText(p[0],x+9,y-8);}});
  /* a descida: um ponto de luz que vem do céu */
  if(pts.length&&(id==="chegada"||id==="ouro")){const [x,y]=pos(pts[id==="ouro"?1:pts.length-1]),k=(t%6000)/6000,q=ease(Math.min(1,k*1.3));
    const sx=x+W*.3,sy2=-40,lx=lerp(sx,x,q),ly=lerp(sy2,y,q);
    const gl=cx.createLinearGradient(sx,sy2,lx,ly);gl.addColorStop(0,"rgba(240,213,138,0)");gl.addColorStop(1,"rgba(240,213,138,.8)");
    cx.strokeStyle=gl;cx.lineWidth=2;cx.beginPath();cx.moveTo(sx,sy2);cx.lineTo(lx,ly);cx.stroke();
    cx.fillStyle="#fff4d6";cx.beginPath();cx.arc(lx,ly,3.5,0,6.283);cx.fill();}
  cx.globalAlpha=1;}

function fDna(cx,t,a,i){const W=PC.W,H=PC.H,c=centro();
  const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#050817");g.addColorStop(1,"#0b0620");cx.globalAlpha=a*bg("dna");cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.globalAlpha=a;estrelas(cx,t,a*.5);
  const A=Math.min(W*(c.largo?.16:.27),170),P=DNA_PASSO*2.2,rot=reduz?0:t*.00055,yc=H*(c.largo?.5:.58),x0=c.largo?W*.3:W*.5,dy=PC.hy;
  const passo=DNA_PASSO/10,ini=Math.floor((dy-yc)/passo)-2,fim=Math.ceil((dy-yc+H)/passo)+2;
  const ys=v=>yc+(v*passo-dy),ang=v=>v*passo/P*6.283+rot;
  /* hélices: segmentos de trás primeiro */
  const segs=[];for(let v=ini;v<fim;v++)for(let s=0;s<2;s++){const a0=ang(v)+s*Math.PI,a1=ang(v+1)+s*Math.PI;segs.push([Math.cos((a0+a1)/2),x0+A*Math.sin(a0),ys(v),x0+A*Math.sin(a1),ys(v+1),s]);}
  segs.sort((p,q)=>p[0]-q[0]);
  const bases=["#8fd49a","#e0a85a","#8fc4f0","#e88a8a"];
  for(let v=ini;v<fim;v++){const an=ang(v),x1=x0+A*Math.sin(an),x2=x0-A*Math.sin(an),y=ys(v),k=v/10;
    if(v%2||(Number.isInteger(k)&&k>=0&&k<PC.nDna))continue;
    cx.globalAlpha=a*.28*(.6+.4*Math.abs(Math.cos(an)));cx.strokeStyle=bases[(((v/2)%4)+4)%4];cx.lineWidth=2.4;cx.beginPath();cx.moveTo(x1,y);cx.lineTo(x2,y);cx.stroke();}
  segs.forEach(s=>{const d=(s[0]+1)/2;cx.globalAlpha=a*(.25+.65*d);cx.strokeStyle=s[5]?"#b9a4f0":"#f0d58a";cx.lineWidth=2+d*3.2;cx.lineCap="round";cx.beginPath();cx.moveTo(s[1],s[2]);cx.lineTo(s[3],s[4]);cx.stroke();});
  /* os degraus das cenas */
  const atual=PC.dnaAtual;cx.font="15px 'EB Garamond',serif";
  PC.dnaCenas.forEach((o,k)=>{const v=k*10;if(v<ini||v>fim)return;const an=ang(v),x1=x0+A*Math.sin(an),x2=x0-A*Math.sin(an),y=ys(v),cor=ERA[o.c.era].cor,
      vis=P_vistas(o.c.id),eh=k===atual,pul=eh?.5+.5*Math.sin(t*.005):0;
    cx.globalAlpha=a*(eh?1:vis?.85:.4);cx.strokeStyle=cor;cx.lineWidth=eh?5:3.2;cx.beginPath();cx.moveTo(x1,y);cx.lineTo(x2,y);cx.stroke();
    if(eh){cx.globalAlpha=a*(.25+.3*pul);cx.lineWidth=14;cx.beginPath();cx.moveTo(x1,y);cx.lineTo(x2,y);cx.stroke();}
    cx.globalAlpha=a*(eh?1:vis?.9:.5);cx.fillStyle=eh?"#fff4d6":cor;cx.beginPath();cx.arc(x0,y,eh?6+pul*2:4,0,6.283);cx.fill();
    cx.fillStyle=eh?"#f6ecd6":"#c3b490";cx.textAlign="left";cx.fillText(curto(o.c),x0+A+16,y+5);cx.textAlign="start";});
  cx.globalAlpha=1;}
/* com vídeo do Gemini por baixo, o fundo pintado no canvas fica translúcido */
function bg(f){return 1;}
function P_vistas(id){try{return !!P.vistas[id];}catch(e){return false;}}

function desenha(now){const cx=PC.cx;if(PC.vOn&&PC.vOn===PC.f)return;cx.setTransform(PC.dpr,0,0,PC.dpr,0,0);
  const id=CENAS[PC.i].id,f=PC.f;
  /* câmeras */
  PC.hy+=(PC.hyAlvo-PC.hy)*(reduz?1:.06);
  if(PC.terA){const k=Math.min(1,(now-PC.terA.t0)/1800),e=ease(k);PC.ter.lon=lerp(PC.terA.a.lon,PC.terA.b.lon,e);PC.ter.lat=lerp(PC.terA.a.lat,PC.terA.b.lat,e);PC.ter.z=lerp(PC.terA.a.z,PC.terA.b.z,e);if(k>=1)PC.terA=null;}
  const fk=reduz?1:Math.min(1,(now-PC.t0)/900);
  if(PC.fa&&fk<1){desenhaFase(PC.fa,cx,now,1,PC.idA);}
  desenhaFase(f,cx,now,PC.fa&&fk<1?ease(fk):1,id);
  if(fk>=1)PC.fa=null;}
function desenhaFase(f,cx,now,a,id){if(f==="tabua")fTabua(cx,now,a,id);else if(f==="ceu")fCeu(cx,now,a,id);else if(f==="terra")fTerra(cx,now,a,id);else fDna(cx,now,a,PC.i);}

/* ---------- interface ---------- */
function monta(){css();
  const ov=document.createElement("div");ov.id="vg";ov.className="pc";
  ov.innerHTML=`<div class="vg-relogio"><div class="pc-ato" id="pcAto"></div><div class="vg-ano" id="vgAno"></div><div class="vg-loc" id="vgLoc"></div></div>
  <div class="pc-jan" id="pcJan"><canvas id="pcC" aria-hidden="true"></canvas><video id="pcV" muted loop playsinline preload="auto" aria-hidden="true"></video></div>
  <button class="vg-x vgUI" id="vgX" aria-label="Fechar o percurso">✕</button>
  <div class="pc-med vgUI" id="pcMed"><svg id="pcPalco" viewBox="0 0 360 220" role="img"></svg><div class="pc-leg" id="pcLeg"></div></div>
  <div class="vg-cap"><p class="vg-h" id="vgH" aria-live="polite"></p><div class="vg-p" id="vgP"></div>
   <div class="vg-mais"><span class="vg-pips" id="vgPips"></span><span class="vg-dica" id="vgDica"></span><button class="pc-fundo pc-esc vgUI" id="pcEsc">em escala ↔</button><button class="pc-fundo vgUI" id="pcFundo" aria-pressed="false" style="margin-left:0">aprofundar</button></div>
   <div class="vg-nav vgUI"><button class="vg-b" id="vgAnt" aria-label="Parada anterior">‹</button>
    <div class="vg-tl" id="vgTl" role="slider" aria-label="As paradas do percurso" tabindex="0"></div>
    <span class="vg-n" id="vgN"></span>
    <button class="vg-b" id="vgAuto" aria-label="Avançar sozinho">▶</button>
    <button class="vg-abre" id="vgAbre">cena ↗</button></div></div>`;
  document.body.appendChild(ov);document.body.style.overflow="hidden";
  PC.cv=ov.querySelector("#pcC");PC.cx=PC.cv.getContext("2d");tam();try{new ResizeObserver(()=>tam()).observe(ov.querySelector("#pcJan"));}catch(e){}
  PC.dnaCenas=CENAS.map((c,i)=>({c,i})).filter(o=>fase(o.c.id)==="dna");PC.nDna=PC.dnaCenas.length;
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
  tl.addEventListener("keydown",ev=>{if(ev.key==="ArrowRight"){ev.preventDefault();ev.stopPropagation();vai(PC.i+1);}else if(ev.key==="ArrowLeft"){ev.preventDefault();ev.stopPropagation();vai(PC.i-1);}});
  function preve(i){const c=CENAS[i];dica(`${curto(c)} · ${anoTxt(c.ano)}`);document.getElementById("vgCur").style.left=(i/(N-1)*100)+"%";}
  ov.querySelector("#vgX").onclick=()=>VOLTAR.volta(()=>ir({tela:"inicio"}));
  ov.querySelector("#vgAnt").onclick=volta;
  ov.querySelector("#vgAuto").onclick=function(){PC.auto=!PC.auto;this.textContent=PC.auto?"❚❚":"▶";this.classList.toggle("on",PC.auto);if(PC.auto)PC.autoAt=performance.now()+1500;};
  ov.querySelector("#vgAbre").onclick=()=>ir({tela:"cena",c:CENAS[PC.i].id});
  ov.querySelector("#pcEsc").onclick=()=>{if(window.croEscala)ir({tela:"escalaCro",c:CENAS[PC.i].id});};
  const bf=ov.querySelector("#pcFundo");bf.onclick=()=>{PC.fundo=!PC.fundo;try{localStorage.setItem(CH,PC.fundo?"1":"");}catch(e){}marcaFundo();
    const b0=PC.beat;PC.bs=batidas(CENAS[PC.i]);if(PC.fundo&&PC.bs.length>3){PC.beat=3;legenda(PC.bs[3]);}else{PC.beat=Math.min(b0,PC.bs.length-1);legenda(PC.bs[PC.beat]);}pips();};
  marcaFundo();
  let p0=null;
  ov.addEventListener("pointerdown",ev=>{if(ev.target.closest(".vgUI,.vg-p"))return;p0={x:ev.clientX,y:ev.clientY,t:performance.now()};});
  ov.addEventListener("pointerup",ev=>{if(!p0)return;const dx=ev.clientX-p0.x,dy=ev.clientY-p0.y,dt=performance.now()-p0.t;p0=null;PC.idle=performance.now();
    if(Math.hypot(dx,dy)<10&&dt<700)avanca();else if(Math.abs(dx)>54&&Math.abs(dx)>1.5*Math.abs(dy))dx<0?avanca():volta();});
  ov.addEventListener("pointercancel",()=>{p0=null;});}
function marcaFundo(){const b=document.getElementById("pcFundo");if(!b)return;b.classList.toggle("on",PC.fundo);b.setAttribute("aria-pressed",PC.fundo?"true":"false");b.textContent=PC.fundo?"aprofundando":"aprofundar";}
function tecla(e){if(!PC.on)return;if(e.key==="ArrowRight"||e.key===" "||e.key==="Enter"){if(e.target.tagName==="BUTTON"&&e.key!=="ArrowRight")return;e.preventDefault();avanca();}
  else if(e.key==="ArrowLeft"){e.preventDefault();volta();}else if(e.key==="Escape"){VOLTAR.volta(()=>ir({tela:"inicio"}));}}
function dica(t){const d=document.getElementById("vgDica");if(d){d.textContent=t;d.classList.toggle("on",!!t);}}
function batidas(c){const b=[{h:c.titulo,p:`<span class="pc-r">O texto antigo</span>${esc(c.mundo)}`},
  {h:"A leitura de Sitchin",p:c.ideia.map(x=>`<p>${esc(x)}</p>`).join("")+`<p class="nota">Em ${esc(c.livro)}.</p>`}];
  if(c.critica&&c.critica.length)b.push({h:"O que dizem os especialistas",p:c.critica.map(x=>`<p>${esc(x)}</p>`).join("")});
  if(!PC.fundo)return b;
  const ap=(window.APROF||{})[c.id];if(ap)ap.forEach(([t,ps])=>b.push({h:t,p:ps.map(x=>`<p>${esc(x)}</p>`).join("")}));
  const pr=(window.PROF||{})[c.id];
  if(pr&&pr.arg&&pr.arg.length)b.push({h:"O argumento, passo a passo",p:(pr.tese?`<p><i>${esc(pr.tese)}</i></p>`:"")+"<ol>"+pr.arg.map(s=>`<li>${esc(s)}</li>`).join("")+"</ol>"+(pr.fonte?`<p class="nota">${esc(pr.fonte)}</p>`:"")});
  if(pr&&pr.obj)b.push({h:"A objeção mais forte",p:`<p>${pr.quem?`<span class="pc-r">${esc(pr.quem)}</span>`:""}${esc(pr.obj)}</p>${pr.resp?`<p class="vg-resp"><b>Resposta.</b> ${esc(pr.resp)}</p>`:""}${pr.ler&&pr.ler.length?`<span class="pc-r">Para ir além</span><ul>${pr.ler.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}`});
  return b;}
const leitura=b=>Math.min(30,Math.max(8,(b.h.split(" ").length+b.p.replace(/<[^>]+>/g," ").split(/\s+/).length)*.3+4));
function legenda(b,atraso){const tok=++PC.tok,H=document.getElementById("vgH"),Pp=document.getElementById("vgP");
  H.classList.add("sai");Pp.classList.remove("on");
  setTimeout(()=>{if(tok!==PC.tok||!PC.on)return;H.classList.remove("sai");Pp.innerHTML="";
    H.innerHTML=b.h.split(" ").map((w,i)=>`<span class="w" style="transition-delay:${(i*.07).toFixed(2)}s">${esc(w)} </span>`).join("");
    requestAnimationFrame(()=>requestAnimationFrame(()=>H.querySelectorAll(".w").forEach(s=>s.classList.add("on"))));
    setTimeout(()=>{if(tok!==PC.tok)return;Pp.innerHTML=b.p;Pp.scrollTop=0;Pp.classList.add("on");},Math.min(1400,b.h.split(" ").length*70+450));
  },atraso==null?450:atraso);
  PC.autoAt=performance.now()+(atraso||450)+leitura(b)*1000;}
function pips(){const n=PC.bs.length;document.getElementById("vgPips").innerHTML=n>1?PC.bs.map((_,i)=>`<i class="${i===PC.beat?"on":""}"></i>`).join(""):"";}
let capT=null;
function legendasMed(c){const el=document.getElementById("pcLeg");clearInterval(capT);let k=0;if(!el)return;el.textContent=c.cap[0]||"";el.style.opacity=1;
  capT=setInterval(()=>{if(!PC.on){clearInterval(capT);return;}k=(k+1)%c.cap.length;el.style.opacity=0;setTimeout(()=>{el.textContent=c.cap[k];el.style.opacity=1;},380);},4200);}
function jan(on){const j=document.getElementById("pcJan");if(j)j.classList.toggle("vid",on);}
function video(f){const v=document.getElementById("pcV");if(!v)return;const u=VIDEO[f];if(!u||reduz){v.classList.remove("on");PC.vOn=null;jan(false);v.pause();v.removeAttribute("src");v.dataset.f="";return;}
  if(v.dataset.f!==f){v.dataset.f=f;v.classList.remove("on");PC.vOn=null;jan(false);v.src=u;v.oncanplay=()=>{if(v.dataset.f!==f)return;v.classList.add("on");PC.vOn=f;jan(true);v.play().catch(()=>{});};v.onerror=()=>{v.classList.remove("on");PC.vOn=null;jan(false);};}}
function paraEm(i,ime){const c=CENAS[i],e=ERA[c.era],f=fase(c.id);PC.i=i;PC.beat=0;PC.bs=batidas(c);S.c=c.id;
  P.vistas[c.id]=1;P.ultT=P.ultT||{};P.ultT[S.tr]=c.id;grava();
  document.documentElement.style.setProperty("--era",e.cor);
  if(f!==PC.f){PC.fa=ime?null:PC.f;PC.idA=PC.idAtual;PC.f=f;PC.t0=performance.now();}
  PC.idAtual=c.id;video(f);
  if(f==="dna"){const k=dnaIdx(i);PC.dnaAtual=k;PC.hyAlvo=k*DNA_PASSO;if(ime)PC.hy=PC.hyAlvo;}
  if(f==="terra"){const L=(window.LUGARES||{})[c.id],pts=Array.isArray(L)?L:[];if(pts.length){const lo=pts.reduce((s,p)=>s+p[1],0)/pts.length,la=pts.reduce((s,p)=>s+p[2],0)/pts.length,
      sp=Math.max(...pts.map(p=>Math.abs(p[1]-lo)),...pts.map(p=>Math.abs(p[2]-la)),2),b={lon:lo,lat:la,z:Math.max(.3,Math.min(3.2,9/sp))};
    if(ime)Object.assign(PC.ter,b);else PC.terA={a:{...PC.ter},b,t0:performance.now()};}}
  const ano=document.getElementById("vgAno"),loc=document.getElementById("vgLoc");ano.classList.add("troca");loc.style.opacity=0;
  setTimeout(()=>{if(!PC.on)return;ano.textContent=anoTxt(c.ano);ano.classList.remove("troca");loc.textContent=`${e.nome} · ${c.onde}`;loc.style.opacity=1;document.getElementById("pcAto").textContent=ATO[f];},380);
  const med=document.getElementById("pcMed"),sv=document.getElementById("pcPalco");med.classList.remove("on");sv.setAttribute("aria-label",c.titulo);
  setTimeout(()=>{if(!PC.on||PC.i!==i)return;try{PALCO.monta(sv,c.id);}catch(err){}legendasMed(c);med.classList.add("on");},ime?200:650);
  document.getElementById("vgN").textContent=`${i+1}/${CENAS.length}`;document.getElementById("vgAnt").disabled=i===0;
  document.getElementById("vgCur").style.left=(i/(CENAS.length-1)*100)+"%";document.getElementById("vgCur").style.background=e.cor;
  document.querySelectorAll("#vgTl .vg-tk").forEach(t=>t.classList.toggle("feito",!!P.vistas[CENAS[+t.dataset.i].id]));
  pips();legenda(PC.bs[0],ime?900:900);dica(i===0&&!PC.tocou?"toque para continuar":"");}
function avanca(){PC.tocou=true;dica("");if(PC.beat<PC.bs.length-1){PC.beat++;pips();legenda(PC.bs[PC.beat]);return;}
  if(PC.i<CENAS.length-1)paraEm(PC.i+1);else{PC.auto=false;const b=document.getElementById("vgAuto");b.textContent="▶";b.classList.remove("on");dica("fim do percurso");}}
function volta(){if(PC.beat>0){PC.beat--;pips();legenda(PC.bs[PC.beat]);return;}if(PC.i>0)paraEm(PC.i-1);}
function vai(i){i=Math.max(0,Math.min(CENAS.length-1,i));if(i!==PC.i)paraEm(i);}
function quadro(now){if(!PC.on)return;PC.raf=requestAnimationFrame(quadro);try{desenha(now);}catch(e){}
  if(PC.auto&&now>PC.autoAt&&now-PC.idle>4000)avanca();}
window.percurso=function(){
  const comeca=()=>{PCfecha();if(window.VGfecha)VGfecha();PC.on=true;PC.auto=false;PC.tocou=false;PC.idle=0;
    try{PC.fundo=localStorage.getItem(CH)==="1";}catch(e){PC.fundo=false;}
    prepara();monta();addEventListener("keydown",tecla);addEventListener("resize",tam);
    const i=S.c&&IDX[S.c]!=null?IDX[S.c]:0;PC.f=fase(CENAS[i].id);PC.fa=null;paraEm(i,true);PC.raf=requestAnimationFrame(quadro);};
  if(window.MUNDO||!window.precisaMundo)comeca();else precisaMundo(()=>comeca());};
})();
