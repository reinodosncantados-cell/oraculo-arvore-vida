/* Jardim vivo: cada dor plantada vira uma planta desenhada no canteiro.
   A mais nova cai como semente, brota e floresce; as outras balançam de leve.
   Tudo em SVG desenhado no código, sem imagens. */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
/* forma e cor de cada uma das 24 plantas, na ordem de PLANTAS do jardim */
var F=[
 {t:"lotus",c:"#f3a6c8",m:"#ffe7a3"},{t:"flor",c:"#d8324a",m:"#7a1424",p:9,r:13},{t:"flor",c:"#f6c531",m:"#6b3f12",p:16,r:16},
 {t:"espiga",c:"#9b7be0"},{t:"flor",c:"#c447b8",m:"#ffe3f6",p:5,r:13},{t:"flor",c:"#ef7fa3",m:"#ffd6e2",p:8,r:13},
 {t:"flor",c:"#6a6ee8",m:"#f4d56a",p:6,r:12},{t:"flor",c:"#fbf6ea",m:"#f2d784",p:5,r:9},{t:"cacho",c:"#7fa8f0"},
 {t:"pompom",c:"#f5f1e6"},{t:"flor",c:"#f7c9d8",m:"#e88aa8",p:5,r:10},{t:"flor",c:"#ffffff",m:"#f2c230",p:14,r:12},
 {t:"samambaia",c:"#58b06a"},{t:"bambu",c:"#8cc06a"},{t:"roseta",c:"#7fc7a4"},{t:"hera",c:"#3f9a55"},
 {t:"babosa",c:"#78b48a"},{t:"arbusto",c:"#4f9d5c"},{t:"arvore",c:"#9fb58a",k:"#7a6a4a",a:.85},{t:"arvore",c:"#3f8f4a",k:"#6b4a2b",a:1},
 {t:"arvore",c:"#f4c930",k:"#6b4a2b",a:.95},{t:"baoba",c:"#5f9a52",k:"#8a6a44"},{t:"salgueiro",c:"#8fcf7a",k:"#6b4a2b"},{t:"arvore",c:"#2f7a40",k:"#5a3d22",a:1.1}
];
function rng(seed){var a=(seed>>>0)||1;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function el(n,at,pai){var e=document.createElementNS(NS,n);for(var k in at)e.setAttribute(k,at[k]);if(pai)pai.appendChild(e);return e;}
function folha(g,x,y,ang,tam,cor){el("ellipse",{cx:0,cy:-tam/2,rx:tam*.32,ry:tam/2,fill:cor,transform:"translate("+x+" "+y+") rotate("+ang+")",opacity:.95},g);}
var VERDE="#4f9a58";

/* cada desenho tem a base em (0,0) e cresce para cima; devolve {haste, copa} */
function desenha(g,f,r){
 var haste=el("g",{"class":"jv-haste"},g),copa=el("g",{"class":"jv-copa"},g),h,dx,i,a;
 function caule(h,dx,larg,cor){var p=el("path",{d:"M0 0 Q"+(dx*.2)+" "+(-h*.55)+" "+dx+" "+(-h),fill:"none",stroke:cor||VERDE,"stroke-width":larg||2.2,"stroke-linecap":"round",pathLength:1,"class":"jv-traco"},haste);return p;}
 switch(f.t){
 case "flor":case "lotus":
  h=46+r()*30;dx=(r()-.5)*14;caule(h,dx);
  folha(haste,dx*.25,-h*.35,-48,14,VERDE);folha(haste,dx*.35,-h*.5,52,12,VERDE);
  var cab=el("g",{transform:"translate("+dx+" "+(-h)+")"},copa),pt=el("g",{"class":"jv-cab"},cab);
  if(f.t==="lotus"){for(i=-3;i<=3;i++)el("ellipse",{cx:0,cy:-9,rx:4.6,ry:10,fill:f.c,stroke:"#fff3f8","stroke-width":.5,transform:"rotate("+(i*24)+")"},pt);
   el("circle",{cx:0,cy:-2,r:3,fill:f.m},pt);}
  else{var p=f.p,R=f.r;for(i=0;i<p;i++)el("ellipse",{cx:0,cy:-R*.5,rx:Math.max(2.2,R*3/p*.9),ry:R*.55,fill:f.c,stroke:"rgba(0,0,0,.18)","stroke-width":.4,transform:"rotate("+(i*360/p)+")"},pt);
   el("circle",{cx:0,cy:0,r:R*.3,fill:f.m},pt);}
  break;
 case "espiga":
  for(var s=0;s<3;s++){var hx=(s-1)*5,hh=50+r()*22;el("path",{d:"M0 0 Q"+hx*.4+" "+(-hh*.5)+" "+hx+" "+(-hh),fill:"none",stroke:VERDE,"stroke-width":1.8,pathLength:1,"class":"jv-traco"},haste);
   var es=el("g",{"class":"jv-cab"},el("g",{transform:"translate("+hx+" "+(-hh)+")"},copa));for(i=0;i<7;i++)el("ellipse",{cx:(i%2?1.6:-1.6),cy:i*3.4,rx:2.2,ry:2.8,fill:f.c},es);}
  break;
 case "cacho":
  h=40+r()*16;caule(h,0,2.4);folha(haste,0,-h*.3,-60,16,VERDE);folha(haste,0,-h*.3,60,16,VERDE);
  var cc=el("g",{"class":"jv-cab"},el("g",{transform:"translate(0 "+(-h)+")"},copa));
  for(i=0;i<16;i++){a=r()*Math.PI*2;var d=r()*10;el("circle",{cx:Math.cos(a)*d,cy:Math.sin(a)*d*.8,r:3.4,fill:i%3?f.c:"#a9c4f7",stroke:"rgba(255,255,255,.35)","stroke-width":.4},cc);}
  break;
 case "pompom":
  h=48+r()*20;caule(h,(r()-.5)*8,1.6);
  var pp=el("g",{"class":"jv-cab"},el("g",{transform:"translate(0 "+(-h)+")"},copa));
  for(i=0;i<22;i++){a=i/22*Math.PI*2;el("line",{x1:0,y1:0,x2:Math.cos(a)*10,y2:Math.sin(a)*10,stroke:f.c,"stroke-width":.7,opacity:.9},pp);el("circle",{cx:Math.cos(a)*10,cy:Math.sin(a)*10,r:1.1,fill:"#fff"},pp);}
  el("circle",{cx:0,cy:0,r:2,fill:"#e8dcc0"},pp);
  break;
 case "samambaia":
  for(s=-1;s<=1;s++){var sh=44+r()*18,sx=s*16;caule(sh,sx,1.6,f.c);
   var fr=el("g",{"class":"jv-cab"},copa);for(i=1;i<8;i++){var tt=i/8,px=sx*tt*tt,py=-sh*tt;folha(fr,px,py,s*20-70,9-i*.6,f.c);folha(fr,px,py,s*20+70,9-i*.6,f.c);}}
  break;
 case "bambu":
  for(s=0;s<3;s++){var bx=(s-1)*7,bh=70+r()*35;el("line",{x1:bx,y1:0,x2:bx,y2:-bh,stroke:f.c,"stroke-width":4,"stroke-linecap":"round",pathLength:1,"class":"jv-traco"},haste);
   var bf=el("g",{"class":"jv-cab"},copa);for(i=1;i<5;i++){el("line",{x1:bx-2.2,y1:-bh*i/5,x2:bx+2.2,y2:-bh*i/5,stroke:"#4d7a3a","stroke-width":1},bf);}
   folha(bf,bx,-bh*.85,s===1?40:-40,16,"#79b257");folha(bf,bx,-bh*.6,s===0?-55:55,14,"#79b257");}
  break;
 case "roseta":
  var ro=el("g",{"class":"jv-cab"},copa);for(var cam=0;cam<3;cam++)for(i=0;i<8;i++)folha(ro,0,-2,i*45+cam*22-180,20-cam*5,cam===2?"#a6e0c0":f.c);
  break;
 case "babosa":
  var ba=el("g",{"class":"jv-cab"},copa);for(i=0;i<9;i++){a=-75+i*150/8;el("path",{d:"M-3 0 Q0 -30 0 -"+(38+r()*12)+" Q2 -30 3 0Z",fill:f.c,stroke:"#4c7a5a","stroke-width":.6,transform:"rotate("+a+")"},ba);}
  break;
 case "arbusto":
  var ar=el("g",{"class":"jv-cab"},copa);for(i=0;i<26;i++){a=Math.PI+r()*Math.PI;d=6+r()*16;el("circle",{cx:Math.cos(a)*d*1.3,cy:Math.sin(a)*d-4,r:3+r()*2,fill:i%4?f.c:"#6dbf72"},ar);}
  break;
 case "hera":
  el("line",{x1:0,y1:0,x2:0,y2:-58,stroke:"#7a5a36","stroke-width":2,pathLength:1,"class":"jv-traco"},haste);
  el("path",{d:"M0 0 C10 -12 -10 -24 4 -36 C14 -46 -8 -50 2 -60",fill:"none",stroke:f.c,"stroke-width":1.6,pathLength:1,"class":"jv-traco"},haste);
  var he=el("g",{"class":"jv-cab"},copa);for(i=1;i<9;i++)el("path",{d:"M0 0 C-4 -3 -5 -8 0 -6 C5 -8 4 -3 0 0Z",fill:f.c,transform:"translate("+((i%2?6:-6)+r()*3)+" "+(-i*7)+") rotate("+(i%2?60:-60)+") scale(1.3)"},he);
  break;
 case "arvore":case "baoba":case "salgueiro":
  var th=(f.t==="baoba"?70:95+r()*30)*(f.a||1),tl=f.t==="baoba"?16:7;
  el("path",{d:"M"+(-tl/2)+" 0 Q"+(-tl/3)+" "+(-th*.5)+" -2 "+(-th)+" L2 "+(-th)+" Q"+(tl/3)+" "+(-th*.5)+" "+(tl/2)+" 0Z",fill:f.k,"class":"jv-tronco"},haste);
  var co=el("g",{"class":"jv-cab"},el("g",{transform:"translate(0 "+(-th)+")"},copa));
  if(f.t==="salgueiro"){for(i=0;i<16;i++){var ox=(i-7.5)*4.4;el("path",{d:"M0 0 Q"+ox+" -10 "+(ox*1.4)+" "+(10+r()*34),fill:"none",stroke:f.c,"stroke-width":2,"stroke-linecap":"round",opacity:.9},co);}}
  else if(f.t==="baoba"){for(i=0;i<9;i++){a=Math.PI+(i/8)*Math.PI;el("line",{x1:0,y1:0,x2:Math.cos(a)*24,y2:Math.sin(a)*14,stroke:f.k,"stroke-width":2.4},co);el("circle",{cx:Math.cos(a)*24,cy:Math.sin(a)*14-3,r:6,fill:f.c},co);}}
  else{for(i=0;i<20;i++){a=r()*Math.PI*2;d=r()*20;el("circle",{cx:Math.cos(a)*d*1.2,cy:Math.sin(a)*d*.85-6,r:9+r()*5,fill:i%4?f.c:"rgba(255,255,255,.18)",opacity:.92},co);}}
  break;
 }
}

/* desenha o canteiro inteiro em `alvo` */
function jardim(alvo,lista,idNovo,aoTocar,nomes){
 alvo.innerHTML="";
 var W=600,H=270,CH=205,n=lista.length;
 var svg=el("svg",{viewBox:"0 0 "+W+" "+H,"class":"jv",role:"img","aria-label":n?(n===1?"Seu jardim com uma planta":"Seu jardim com "+n+" plantas"):"Seu jardim, ainda vazio"},alvo);
 var df=el("defs",{},svg);
 var lg=el("linearGradient",{id:"jvTerra",x1:0,y1:0,x2:0,y2:1},df);el("stop",{offset:0,"stop-color":"#3b2a1c"},lg);el("stop",{offset:1,"stop-color":"#120c08"},lg);
 var lc=el("radialGradient",{id:"jvLuz",cx:.5,cy:1,r:.8},df);el("stop",{offset:0,"stop-color":"rgba(240,213,138,"+Math.min(.28,.06+n*.012)+")"},lc);el("stop",{offset:1,"stop-color":"rgba(240,213,138,0)"},lc);
 el("rect",{x:0,y:0,width:W,height:H,fill:"url(#jvLuz)"},svg);
 /* vagalumes: aumentam com o jardim */
 var r0=rng(7),vg=el("g",{"class":"jv-vaga"},svg);
 for(var i=0;i<Math.min(22,2+n*2);i++)el("circle",{cx:20+r0()*560,cy:30+r0()*150,r:1+r0()*1.4,fill:"#f6e3a0",style:"animation-delay:"+(r0()*4).toFixed(2)+"s"},vg);
 el("path",{d:"M0 "+(CH+6)+" Q150 "+(CH-8)+" 300 "+(CH+2)+" T600 "+(CH)+" L600 "+H+" L0 "+H+"Z",fill:"url(#jvTerra)"},svg);
 /* capim: cresce com o número de plantas */
 var cap=el("g",{"class":"jv-capim"},svg),rc=rng(11);
 for(i=0;i<Math.min(170,24+n*9);i++){var x=rc()*W,y=CH+4+rc()*8,hh=4+rc()*9,inc=(rc()-.5)*6;el("path",{d:"M"+x.toFixed(1)+" "+y.toFixed(1)+" q"+(inc/2).toFixed(1)+" "+(-hh/2).toFixed(1)+" "+inc.toFixed(1)+" "+(-hh).toFixed(1),stroke:i%3?"#3f7d46":"#5ca465","stroke-width":1.1,fill:"none","stroke-linecap":"round"},cap);}
 /* posições: a mais antiga primeiro, espalhadas pela razão áurea */
 var ord=lista.slice().sort(function(a,b){return a.id-b.id;}),pl=[];
 ord.forEach(function(reg,k){var r=rng(reg.id%2147483647),f=F[reg.planta]||F[0],arv=/arvore|baoba|salgueiro|bambu/.test(f.t);
  var x=34+((k*.6180339+.13)%1)*532,y=arv?CH+2+r()*12:CH+10+r()*48,esc=(.62+(y-CH)/58*.55)*1.38;pl.push({reg:reg,f:f,x:x,y:y,esc:esc,r:r,k:k});});
 pl.sort(function(a,b){return a.y-b.y;});
 var novo=null;
 pl.forEach(function(p){
  var nv=(p.reg.id===idNovo),g=el("g",{transform:"translate("+p.x.toFixed(1)+" "+p.y.toFixed(1)+") scale("+p.esc.toFixed(3)+")","class":"jv-planta"+(nv?" jv-nova":""),tabindex:0,role:"button","aria-label":(nomes&&nomes[p.reg.planta])||"planta"},svg);
  var tt=el("title",{},g);tt.textContent=(nomes&&nomes[p.reg.planta])||"";
  var bal=el("g",{"class":"jv-bal",style:"animation-duration:"+(5+p.r()*4).toFixed(1)+"s;animation-delay:-"+(p.r()*5).toFixed(1)+"s"},g);
  var cr=el("g",{"class":"jv-cresce",style:nv?"":"animation-delay:"+Math.min(1.2,p.k*.05).toFixed(2)+"s"},bal);
  el("ellipse",{cx:0,cy:1,rx:12,ry:2.6,fill:"rgba(0,0,0,.35)"},cr);
  desenha(cr,p.f,p.r);
  el("rect",{x:-22,y:-120,width:44,height:122,fill:"transparent"},g);/* área de toque */
  if(nv){var se=el("circle",{cx:0,cy:0,r:3.2,fill:"#f0d58a","class":"jv-semente",style:"--cai:"+(-(p.y+20)/p.esc).toFixed(0)+"px"},g);novo=g;}
  function abre(){if(aoTocar)aoTocar(p.reg.id);}
  g.addEventListener("click",abre);g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();abre();}});
 });
 if(novo&&window.ARVORE&&ARVORE.vibra)setTimeout(function(){ARVORE.vibra(28);},2600);
 return svg;
}

/* estilos, uma vez */
if(!document.getElementById("jv-estilo")){var st=document.createElement("style");st.id="jv-estilo";st.textContent=
".jv{display:block;width:100%;height:auto;margin:10px 0 4px;border-radius:12px;background:linear-gradient(#0b0920,#120f2c 60%,#1a1430);border:1px solid rgba(217,180,90,.25)}"+
".jv-planta{cursor:pointer;outline:none}.jv-planta:focus-visible .jv-cab{filter:drop-shadow(0 0 4px #f0d58a)}"+
".jv-bal{transform-box:fill-box;transform-origin:50% 100%;animation:jvBal 6s ease-in-out infinite alternate}"+
"@keyframes jvBal{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}"+
".jv-cresce{transform-box:fill-box;transform-origin:50% 100%;animation:jvSobe .9s cubic-bezier(.2,.8,.3,1) both}"+
"@keyframes jvSobe{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}"+
".jv-nova .jv-cresce{animation:none}"+
".jv-nova .jv-traco{stroke-dasharray:1;stroke-dashoffset:1;animation:jvTraca 1.1s ease-out 1s forwards}"+
".jv-nova .jv-tronco{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);animation:jvTronco 1.1s ease-out 1s forwards}"+
".jv-nova .jv-cab{transform-box:fill-box;transform-origin:50% 100%;transform:scale(0);animation:jvAbre 1s cubic-bezier(.3,1.5,.5,1) 2s forwards}"+
".jv-nova>.jv-bal>.jv-cresce>ellipse{opacity:0;animation:jvSombra .4s ease 1s forwards}"+
"@keyframes jvTraca{to{stroke-dashoffset:0}}@keyframes jvTronco{to{transform:scaleY(1)}}@keyframes jvAbre{to{transform:scale(1)}}@keyframes jvSombra{to{opacity:1}}"+
".jv-semente{transform:translateY(var(--cai));animation:jvCai 1s cubic-bezier(.5,0,.7,1) forwards,jvSome .5s ease 1.1s forwards;filter:drop-shadow(0 0 4px #f0d58a)}"+
"@keyframes jvCai{to{transform:translateY(0)}}@keyframes jvSome{to{opacity:0}}"+
".jv-vaga circle{animation:jvPisca 3.6s ease-in-out infinite alternate;opacity:.2}@keyframes jvPisca{to{opacity:.95}}"+
"@media (prefers-reduced-motion:reduce){.jv-bal,.jv-cresce,.jv-vaga circle,.jv-nova .jv-traco,.jv-nova .jv-tronco,.jv-nova .jv-cab{animation:none!important}.jv-nova .jv-cab,.jv-nova .jv-tronco{transform:none}.jv-nova .jv-traco{stroke-dashoffset:0}.jv-semente{display:none}}";
document.head.appendChild(st);}
window.JARDIM_VIVO={desenha:jardim};
})();
