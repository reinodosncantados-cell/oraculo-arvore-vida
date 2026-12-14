/* Raízes que crescem: no hub, raízes de luz se espalham pela terra conforme os dias de caminho,
   e os frutos com o percurso concluído ganham uma coroa de folhas.
   Lê o caminho guardado pelo fio (arvore/fio.js), sem nada sair do aparelho. */
(function(){
"use strict";
var A=window.ARVORE,carta=document.getElementById("carta");
if(!A||!carta)return;
var NS="http://www.w3.org/2000/svg";
function el(n,at,pai){var e=document.createElementNS(NS,n);for(var k in at)e.setAttribute(k,at[k]);if(pai)pai.appendChild(e);return e;}
function rng(s){var a=s>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
var o=A.ler(),dias=A.totalDias(o);

var svg=el("svg",{viewBox:"0 0 1080 1920",preserveAspectRatio:"xMidYMid meet","class":"vida","aria-hidden":"true"});
var df=el("defs",{},svg);
var gr=el("linearGradient",{id:"vdRaiz",x1:0,y1:0,x2:0,y2:1},df);
el("stop",{offset:0,"stop-color":"#fff1b8"},gr);el("stop",{offset:.5,"stop-color":"#f0d58a"},gr);el("stop",{offset:1,"stop-color":"#c9963e","stop-opacity":.7},gr);
var fl=el("filter",{id:"vdBrilho",x:"-20%",y:"-20%",width:"140%",height:"140%"},df);el("feGaussianBlur",{stdDeviation:6},fl);

/* ---------- raízes ---------- */
var BX=540,BY=1500,N=16,r=rng(20261214),raizes=[];
for(var i=0;i<N;i++){
 var lado=i%2?1:-1,ord=Math.floor(i/2),abre=.12+ord/(N/2)*1.05,ang=Math.PI/2-lado*abre+(r()-.5)*.12;
 var x=BX+lado*(8+r()*38),y=BY+r()*14,pts=[[x,y]],comp=170+r()*130+ord*16;
 for(var k=1;k<=5;k++){var a=ang+(r()-.5)*.5+lado*k*.04,pa=comp/5;x+=Math.cos(a)*pa;y+=Math.sin(a)*pa*.62;
  x=Math.max(150,Math.min(930,x));y=Math.max(1525,Math.min(1770,y));pts.push([x,y]);}
 var d="M"+pts[0][0].toFixed(0)+" "+pts[0][1].toFixed(0);
 for(k=1;k<pts.length-1;k++){var mx=(pts[k][0]+pts[k+1][0])/2,my=(pts[k][1]+pts[k+1][1])/2;d+=" Q"+pts[k][0].toFixed(0)+" "+pts[k][1].toFixed(0)+" "+mx.toFixed(0)+" "+my.toFixed(0);}
 var ramos=[];for(var b=0;b<2;b++){var p=pts[2+b],ba=ang+lado*(.5+r()*.5)*(b?1:-1),bl=50+r()*60;
  ramos.push("M"+p[0].toFixed(0)+" "+p[1].toFixed(0)+" q"+(Math.cos(ba)*bl*.5).toFixed(0)+" "+(Math.sin(ba)*bl*.3+8).toFixed(0)+" "+(Math.cos(ba)*bl).toFixed(0)+" "+(Math.abs(Math.sin(ba))*bl*.55+10).toFixed(0));}
 raizes.push({d:d,ramos:ramos});
}
/* com 1 dia, duas raízes curtas; perto de 30 dias, todas inteiras e mais grossas */
var nVis=Math.min(N,dias>0?2+dias:0),frac=Math.min(1,.38+dias*.03),larg=2.4+Math.min(5,dias*.22);
var gRaiz=el("g",{"class":"vd-raizes",opacity:dias>0?1:0},svg),gBr=el("g",{filter:"url(#vdBrilho)",opacity:.75},gRaiz),gLi=el("g",{},gRaiz);
raizes.slice(0,nVis).forEach(function(rz,j){
 var atraso=(j*.09).toFixed(2)+"s",rest=(1-frac).toFixed(3);
 [gBr,gLi].forEach(function(g,q){
  el("path",{d:rz.d,fill:"none",stroke:"url(#vdRaiz)","stroke-width":(q?larg:larg*2.6).toFixed(1),"stroke-linecap":"round",pathLength:1,"class":"vd-traco",style:"--resto:"+rest+";animation-delay:"+atraso},g);
  if(frac>.6)rz.ramos.forEach(function(rd){el("path",{d:rd,fill:"none",stroke:"url(#vdRaiz)","stroke-width":(q?larg*.55:larg*1.6).toFixed(1),"stroke-linecap":"round",pathLength:1,"class":"vd-traco",style:"--resto:"+(frac>.85?0:.4)+";animation-delay:"+(j*.09+1).toFixed(2)+"s"},g);});
 });
});

/* ---------- folhas nos frutos concluídos ---------- */
var gF=el("g",{"class":"vd-folhas"},svg);
A.APPS.forEach(function(ap,j){
 var reg=o.apps[ap.id];if(!A.concluido(reg))return;
 var P=A.POS[ap.i],c=el("g",{transform:"translate("+P[0]+" "+P[1]+")"},gF),gira=el("g",{"class":"vd-coroa",style:"animation-delay:-"+(j*.7).toFixed(1)+"s"},c);
 for(var k=0;k<8;k++){var ang=k*45+(k%2?12:0)-90,cor=k%3===0?"#e8c867":(k%2?"#6fbf6a":"#4fa15c");
  var fo=el("g",{transform:"rotate("+ang+") translate(0 -47)"},gira);
  el("path",{d:"M0 0 C-9 -8 -8 -22 0 -30 C8 -22 9 -8 0 0Z",fill:cor,stroke:"#f0d58a","stroke-width":1.2,"class":"vd-folha",style:"animation-delay:"+(.4+k*.06).toFixed(2)+"s"},fo);
  el("line",{x1:0,y1:-2,x2:0,y2:-26,stroke:"rgba(255,246,210,.55)","stroke-width":1,"class":"vd-folha",style:"animation-delay:"+(.4+k*.06).toFixed(2)+"s"},fo);}
});

var st=document.createElement("style");st.textContent=
".carta>svg.vida{position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;pointer-events:none;mix-blend-mode:screen}"+
".vd-raizes{animation:vdRespira 5s ease-in-out infinite alternate}@keyframes vdRespira{from{opacity:.72}to{opacity:1}}"+
".vd-traco{stroke-dasharray:1;stroke-dashoffset:1;animation:vdCresce 2.4s cubic-bezier(.3,.6,.3,1) forwards}"+
"@keyframes vdCresce{to{stroke-dashoffset:var(--resto)}}"+
".vd-folha{transform-box:fill-box;transform-origin:50% 100%;transform:scale(0);animation:vdBrota .9s cubic-bezier(.3,1.5,.5,1) forwards}"+
"@keyframes vdBrota{to{transform:scale(1)}}"+
".vd-coroa{animation:vdBalanca 7s ease-in-out infinite alternate}@keyframes vdBalanca{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}"+
"@media (prefers-reduced-motion:reduce){.vd-traco{animation:none;stroke-dashoffset:var(--resto)}.vd-folha{animation:none;transform:none}.vd-coroa,.vd-raizes{animation:none}}";
document.head.appendChild(st);
var cv=carta.querySelector("canvas");
if(cv&&cv.nextSibling)carta.insertBefore(svg,cv.nextSibling);else carta.insertBefore(svg,carta.firstChild);
window.ARVORE.vida={dias:dias,raizes:nVis};
})();
