/* Crônicas da Terra: as animações.
   Cada cena desenha no palco (SVG 360 x 220) com o ajudante A. Nada de imagens externas. Motor igual ao da História da Filosofia. */
var PALCO=(function(){
"use strict";
var NS="http://www.w3.org/2000/svg",W=360,H=220;
var OURO="#f0d58a",OURO2="#d9b45a",PERG="#ece0c8",VIO="#b9a4f0",AZUL="#8fc4f0",VERM="#f09a8a",VERDE="#8fd49a",CINZA="#8a84a8";
var raf=0,fns=[],t0=0,tAnt=0,svg=null,actx=null;
function A_(root){
 var A={W:W,H:H,c:{ouro:OURO,ouro2:OURO2,perg:PERG,vio:VIO,azul:AZUL,verm:VERM,verde:VERDE,cinza:CINZA}};
 A.e=function(tag,at,pai){var el=document.createElementNS(NS,tag);for(var k in at)if(at[k]!=null)el.setAttribute(k,at[k]);(pai||root).appendChild(el);return el;};
 A.t=function(x,y,txt,at,pai){at=at||{};var o={x:x,y:y,fill:at.fill||PERG,"font-size":at.fs||12,"text-anchor":at.anchor||"middle","font-family":at.serif===false?"sans-serif":"'EB Garamond',Georgia,serif"};
  for(var k in at)if(["fill","fs","anchor","serif"].indexOf(k)<0)o[k]=at[k];var el=A.e("text",o,pai);el.textContent=txt;return el;};
 A.set=function(el,at){for(var k in at)el.setAttribute(k,at[k]);return el;};
 A.loop=function(fn){fns.push(fn);};
 A.on=function(el,fn){el.style.cursor="pointer";el.addEventListener("click",function(ev){ev.stopPropagation();fn(ev);});return el;};
 A.btn=function(x,y,label,fn,larg){var g=A.e("g",{transform:"translate("+x+","+y+")"});var w=larg||Math.max(54,label.length*7+18);
  A.e("rect",{x:-w/2,y:-12,width:w,height:24,rx:12,fill:"rgba(20,14,48,.9)",stroke:OURO2,"stroke-width":1},g);
  var tx=A.t(0,4,label,{fill:OURO,fs:11,serif:false,"letter-spacing":".5"},g);A.on(g,fn);g._t=tx;return g;};
 A.som=function(f,d,tipo){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();var o=actx.createOscillator(),g=actx.createGain();
  o.type=tipo||"triangle";o.frequency.value=f;g.gain.setValueAtTime(0.0001,actx.currentTime);g.gain.exponentialRampToValueAtTime(0.25,actx.currentTime+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+(d||1.2));o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+(d||1.2)+0.05);}catch(e){}};
 A.lerp=function(a,b,k){return a+(b-a)*k;};
 A.ease=function(k){k=Math.max(0,Math.min(1,k));return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;};
 A.ciclo=function(t,per){return (t%per)/per;};
 A.vib=function(){try{if(window.ARVORE&&ARVORE.vibra)ARVORE.vibra(15);}catch(e){}};
 /* figura humana simples */
 A.pessoa=function(x,y,cor,pai,esc){esc=esc||1;var g=A.e("g",{transform:"translate("+x+","+y+") scale("+esc+")"},pai);
  A.e("circle",{cx:0,cy:-30,r:6,fill:"none",stroke:cor||PERG,"stroke-width":2},g);
  A.e("path",{d:"M0 -24 L0 -6 M0 -6 L-7 8 M0 -6 L7 8 M-9 -18 L9 -18",stroke:cor||PERG,"stroke-width":2,fill:"none","stroke-linecap":"round"},g);return g;};
 return A;
}
function estrelas(A){for(var i=0;i<26;i++){var s=A.e("circle",{cx:(i*137.5)%W,cy:(i*71.3)%H,r:i%3?0.7:1.1,fill:"#fff",opacity:.25});(function(s,i){A.loop(function(t){s.setAttribute("opacity",.15+.2*Math.abs(Math.sin(t*.6+i)));});})(s,i);}}
function monta(el,id){para();svg=el;while(svg.firstChild)svg.removeChild(svg.firstChild);
 var root=document.createElementNS(NS,"g");svg.appendChild(root);var A=A_(root);estrelas(A);
 var f=CENA_ANIM[id];if(f){try{f(A);}catch(e){A.t(W/2,H/2,"…",{});if(window.console)console.error(e);}}
 t0=performance.now();tAnt=t0;
 function fr(now){var t=(now-t0)/1000,dt=Math.min(.05,(now-tAnt)/1000);tAnt=now;for(var i=0;i<fns.length;i++){try{fns[i](t,dt);}catch(e){}}raf=requestAnimationFrame(fr);}
 raf=requestAnimationFrame(fr);}
function para(){if(raf)cancelAnimationFrame(raf);raf=0;fns=[];}
return {monta:monta,para:para,W:W,H:H};
})();

var CENA_ANIM=(function(){
function fade(el,k){el.setAttribute("opacity",Math.max(0,Math.min(1,k)));}
function fruto(A,x,y,r,cor,pai){return A.e("circle",{cx:x,cy:y,r:r,fill:cor},pai);}
function rio(A,d,pai){return A.e("path",{d:d,fill:"none",stroke:A.c.azul,"stroke-width":3,opacity:.55,"stroke-linecap":"round"},pai);}
function zigurate(A,x,y,s,cor,pai){var g=A.e("g",{transform:"translate("+x+","+y+") scale("+s+")"},pai);
 [[-30,0,60],[-21,-12,42],[-12,-24,24]].forEach(function(r){A.e("rect",{x:r[0],y:r[1]-12,width:r[2],height:12,fill:"none",stroke:cor||A.c.ouro,"stroke-width":1.5},g);});
 A.e("path",{d:"M0 0 L0 -12",stroke:cor||A.c.ouro},g);return g;}
function nave(A,pai){var g=A.e("g",{},pai);A.e("path",{d:"M0 -7 L4 4 L0 2 L-4 4Z",fill:A.c.ouro},g);A.e("path",{d:"M-2 4 L0 10 L2 4",fill:A.c.verm,opacity:.8},g);return g;}
function texto(A,x,y,t,cor,fs){return A.t(x,y,t,{fill:cor||A.c.perg,fs:fs||12});}
var C={};

/* ---------- Era 1 ---------- */
C.sumeria=function(A){
 rio(A,"M40 10 C80 80 120 120 170 210");rio(A,"M140 10 C170 70 210 130 250 210");
 texto(A,58,30,"Tigre",A.c.azul,11);texto(A,178,30,"Eufrates",A.c.azul,11);
 var itens=[];
 itens.push(zigurate(A,265,120,1,A.c.ouro));
 var roda=A.e("g",{transform:"translate(300,170)"});A.e("circle",{r:14,fill:"none",stroke:A.c.ouro,"stroke-width":2},roda);for(var i=0;i<6;i++)A.e("line",{x1:0,y1:0,x2:14*Math.cos(i*1.047),y2:14*Math.sin(i*1.047),stroke:A.c.ouro},roda);itens.push(roda);
 var cunha=A.e("g",{transform:"translate(300,60)"});[[0,0],[10,4],[20,-2],[6,14],[18,14]].forEach(function(p){A.e("path",{d:"M"+p[0]+" "+p[1]+" l8 0 l-4 7z",fill:A.c.perg},cunha);});itens.push(cunha);
 var estr=A.e("g",{transform:"translate(220,40)"});A.e("path",{d:"M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3Z",fill:A.c.vio},estr);itens.push(estr);
 var nomes=[texto(A,265,146,"cidade e templo",A.c.ouro,11),texto(A,300,198,"a roda",A.c.ouro,11),texto(A,312,92,"a escrita",A.c.perg,11),texto(A,220,64,"os astros",A.c.vio,11)];
 A.loop(function(t){var k=A.ciclo(t,9);itens.forEach(function(e,i){var q=(k-.12-i*.13)/.1;fade(e,q);fade(nomes[i],q);});
  roda.setAttribute("transform","translate(300,170) rotate("+(t*40)+")");});
};
C.tabuas=function(A){
 var tab=A.e("rect",{x:110,y:40,width:140,height:110,rx:16,fill:"#8a6a48",stroke:"#c9a27a","stroke-width":2});
 var marcas=[];for(var l=0;l<5;l++)for(var c=0;c<7;c++)marcas.push(A.e("path",{d:"M"+(124+c*17)+" "+(58+l*19)+" l9 0 l-4.5 8z",fill:"#3a2a1a",opacity:0}));
 var modo=0,leit=texto(A,180,178,"",A.c.ouro,14);
 var b=A.btn(180,204,"trocar a leitura",function(){modo=1-modo;A.vib();},120);
 A.on(tab,function(){modo=1-modo;A.vib();});
 A.loop(function(t){var k=A.ciclo(t,6);marcas.forEach(function(m,i){fade(m,(k*1.4-i/marcas.length)*5);});
  leit.textContent=modo?"Sitchin: um relato de fatos":"A tradição: um mito";leit.setAttribute("fill",modo?A.c.verm:A.c.vio);
  tab.setAttribute("stroke",modo?A.c.verm:"#c9a27a");});
};
C.panteao=function(A){
 var nos=[{n:"Anu",v:60,x:180,y:40,c:A.c.ouro},{n:"Enlil",v:50,x:100,y:120,c:A.c.azul},{n:"Enki",v:40,x:260,y:120,c:A.c.verde},{n:"Ninharsag",v:5,x:180,y:185,c:A.c.vio}];
 A.e("line",{x1:180,y1:52,x2:100,y2:106,stroke:A.c.cinza});A.e("line",{x1:180,y1:52,x2:260,y2:106,stroke:A.c.cinza});
 A.e("line",{x1:100,y1:134,x2:180,y2:172,stroke:A.c.cinza,"stroke-dasharray":"3 3"});A.e("line",{x1:260,y1:134,x2:180,y2:172,stroke:A.c.cinza,"stroke-dasharray":"3 3"});
 var riv=A.e("path",{fill:"none",stroke:A.c.verm,"stroke-width":2});
 var nums=nos.map(function(o){A.e("circle",{cx:o.x,cy:o.y,r:14,fill:"rgba(10,8,28,.9)",stroke:o.c,"stroke-width":2});texto(A,o.x+(o.x<180?-38:o.x>180?38:0),o.y+(o.x===180?(o.y<100?-18:22):4),o.n,o.c,13);return texto(A,o.x,o.y+4,"0",A.c.perg,11);});
 texto(A,180,214,"números de posto em base 60",A.c.ouro,11);
 A.loop(function(t){var k=Math.min(1,t/3);nums.forEach(function(e,i){e.textContent=nos[i].v===5?"":Math.round(nos[i].v*k);});
  var d="M116 120 ";for(var x=116;x<=244;x+=4)d+="L"+x+" "+(120+5*Math.sin(x/6+t*6)*Math.abs(Math.sin(t*.8)));riv.setAttribute("d",d);});
};
/* ---------- Era 2 ---------- */
C.selo=function(A){
 var modo=0,g=A.e("g",{transform:"translate(150,105)"});
 var centro=A.e("path",{d:"M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5Z",fill:A.c.ouro},g);
 var orb=[],ps=[];for(var i=0;i<11;i++){var r=28+i*6;orb.push(A.e("circle",{r:r,fill:"none",stroke:"rgba(240,213,138,.15)"},g));ps.push(A.e("circle",{r:i===4?5:3,fill:i===4?A.c.verm:A.c.perg},g));}
 var leg=texto(A,300,60,"",A.c.ouro,12),leg2=texto(A,300,78,"",A.c.perg,11);
 A.btn(300,190,"trocar a leitura",function(){modo=1-modo;A.vib();},120);
 A.loop(function(t){ps.forEach(function(p,i){var a,r;if(modo){a=i/11*6.283+t*.4/(1+i*.3);r=28+i*6;}else{a=i/11*6.283;r=40;}
   var cur=+p.getAttribute("data-r")||r;cur+=(r-cur)*.08;p.setAttribute("data-r",cur);A.set(p,{cx:Math.cos(a)*cur,cy:Math.sin(a)*cur});});
  orb.forEach(function(o){fade(o,modo?1:0);});
  centro.setAttribute("d",modo?"M0 -14 A14 14 0 1 1 0 14 A14 14 0 1 1 0 -14Z":"M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5Z");
  leg.textContent=modo?"Sitchin: o Sol":"Heiser: uma estrela";leg2.textContent=modo?"e 11 corpos em órbita":"e 11 estrelas ao redor";});
};
C.enuma=function(A){
 var tia=A.e("circle",{cx:180,cy:110,r:22,fill:"rgba(143,196,240,.55)",stroke:A.c.azul}),tiaN=texto(A,180,146,"Tiamat",A.c.azul,11);
 var nib=A.e("circle",{r:12,fill:A.c.verm}),luas=[0,1,2].map(function(){return A.e("circle",{r:3,fill:"#f6b0a0"});});
 var terra=A.e("path",{fill:"rgba(143,196,240,.7)",stroke:A.c.azul}),lua=A.e("circle",{r:4,fill:A.c.perg});
 var ped=[];for(var i=0;i<26;i++)ped.push(A.e("circle",{r:1.6,fill:A.c.cinza,opacity:0}));
 var leg=texto(A,180,206,"",A.c.ouro,12);
 A.loop(function(t){var k=A.ciclo(t,11);
  var nx=A.lerp(-20,380,k/.5),ny=60+Math.sin(k*6)*20;A.set(nib,{cx:nx,cy:k<.5?ny:-40});
  luas.forEach(function(l,i){var a=t*3+i*2.1;A.set(l,{cx:nx+Math.cos(a)*20,cy:(k<.5?ny:-40)+Math.sin(a)*12});});
  var hit=k>.24;fade(tia,hit?0:1);fade(tiaN,hit?0:1);
  var q=A.ease((k-.24)/.4);
  if(hit){var ex=A.lerp(180,90,q),ey=A.lerp(110,150,q);A.set(terra,{d:"M"+(ex-16)+" "+ey+" A16 16 0 0 1 "+(ex+16)+" "+ey+" A16 10 0 0 1 "+(ex-16)+" "+ey+"Z",opacity:1});
   A.set(lua,{cx:ex+Math.cos(t*2)*28,cy:ey+Math.sin(t*2)*14,opacity:1});
   ped.forEach(function(p,i){var a=i/26*6.283+t*.15,r=A.lerp(4,70,q);A.set(p,{cx:220+Math.cos(a)*r,cy:80+Math.sin(a)*r*.35,opacity:1});});
   leg.textContent=q>.6?"uma metade vira a Terra; a outra, o cinturão":"o choque";}
  else{A.set(terra,{opacity:0});A.set(lua,{opacity:0});ped.forEach(function(p){fade(p,0);});leg.textContent=k<.1?"Tiamat, o mundo das águas":"Marduk chega com os seus ventos";}});
};
C.nibiru=function(A){
 var cx=250,cy=110;A.e("circle",{cx:cx,cy:cy,r:8,fill:A.c.ouro});
 [16,24,32,46,62].forEach(function(r){A.e("circle",{cx:cx,cy:cy,r:r,fill:"none",stroke:"rgba(236,224,200,.18)"});});
 var a=150,b=60,f=Math.sqrt(a*a-b*b);A.e("ellipse",{cx:cx-f,cy:cy,rx:a,ry:b,fill:"none",stroke:"rgba(240,154,138,.4)","stroke-dasharray":"4 4"});
 var p=A.e("circle",{r:6,fill:A.c.verm}),ano=texto(A,90,206,"",A.c.ouro,13),nm=texto(A,0,0,"Nibiru",A.c.verm,11);
 var M=0;A.loop(function(t,dt){var E=M;for(var i=0;i<6;i++)E=M+.93*Math.sin(E);var x=cx-f+a*Math.cos(E),y=cy+b*Math.sin(E);
  A.set(p,{cx:x,cy:y});A.set(nm,{x:x,y:y-10});M+=dt*.9;if(M>6.283)M-=6.283;
  ano.textContent="ano terrestre "+Math.round(M/6.283*3600)+" de 3.600";});
 texto(A,250,90,"Sol",A.c.ouro,10);
};
/* ---------- Era 3 ---------- */
C.chegada=function(A){
 var mar=A.e("path",{fill:"rgba(143,196,240,.3)"});var luz=nave(A),an=A.e("ellipse",{cx:180,cy:160,rx:1,ry:1,fill:"none",stroke:A.c.azul,opacity:0});
 var casa=zigurate(A,250,175,.7,A.c.ouro);var nome=texto(A,250,205,"Eridu",A.c.ouro,12);
 var gente=[];for(var i=0;i<10;i++)gente.push(A.e("circle",{r:2,fill:A.c.perg,opacity:0}));
 A.loop(function(t){var d="M0 160 ";for(var x=0;x<=360;x+=10)d+="L"+x+" "+(160+2.5*Math.sin(x/18+t*2));mar.setAttribute("d",d+" L360 220 L0 220Z");
  var k=A.ciclo(t,9),q=A.ease(k/.3);luz.setAttribute("transform","translate("+A.lerp(120,180,q)+","+A.lerp(-10,156,q)+") rotate(180)");fade(luz,k<.32?1:0);
  var r=(k-.3)/.2;if(r>0&&r<1)A.set(an,{rx:10+r*60,ry:2+r*8,opacity:1-r});else fade(an,0);
  var c=(k-.45)/.15;fade(casa,c);fade(nome,c);
  gente.forEach(function(g,i){var s=(k-.5-i*.02)/.3;A.set(g,{cx:A.lerp(180,230+i*4,A.ease(s)),cy:A.lerp(160,186,A.ease(s)),opacity:s>0?1:0});});});
};
C.ouro=function(A){
 var terra=A.e("circle",{cx:80,cy:120,r:34,fill:"rgba(143,196,240,.4)",stroke:A.c.azul});texto(A,80,170,"Terra: o Abzu",A.c.azul,11);
 A.e("path",{d:"M76 104 C90 108 94 124 88 140 C82 146 78 136 74 124Z",fill:"rgba(143,212,154,.6)"});
 var nb=A.e("circle",{cx:290,cy:80,r:24,fill:A.c.verm}),halo=A.e("circle",{cx:290,cy:80,r:34,fill:"none",stroke:A.c.ouro,"stroke-width":3,opacity:.1});texto(A,290,124,"Nibiru",A.c.verm,11);
 var ps=[];for(var i=0;i<22;i++)ps.push({el:A.e("circle",{r:2.2,fill:A.c.ouro}),o:i/22});
 A.loop(function(t){var k=A.ciclo(t,10);halo.setAttribute("opacity",.1+.8*A.ease(k));
  ps.forEach(function(p){var s=(A.ciclo(t*.25+p.o,1));if(s<.7){var q=s/.7;A.set(p.el,{cx:A.lerp(88,290,q),cy:A.lerp(130,80,q)-Math.sin(q*Math.PI)*60,opacity:1});}
   else{var a=p.o*6.283+t;A.set(p.el,{cx:290+Math.cos(a)*34,cy:80+Math.sin(a)*34,opacity:(1-s)*3});}});});
 texto(A,180,206,"o ouro, escudo da atmosfera, na leitura de Sitchin",A.c.ouro,11);
};
C.cidades=function(A){
 rio(A,"M30 20 C80 70 140 120 200 210");rio(A,"M120 10 C150 70 210 120 300 200");
 var cs=[["Sippar",110,40],["Larak",150,95],["Nippur",170,110],["Shuruppak",190,135],["Bad-tibira",215,160],["Eridu",250,190]];
 var pts=cs.map(function(c){A.e("circle",{cx:c[1],cy:c[2],r:4,fill:c[0]==="Nippur"?A.c.vio:A.c.ouro});texto(A,c[1]+(c[0]==="Sippar"?-28:34),c[2]+4,c[0],c[0]==="Nippur"?A.c.vio:A.c.perg,10);return c;});
 var anel=A.e("circle",{cx:170,cy:110,r:8,fill:"none",stroke:A.c.vio});
 var rota=A.e("path",{d:"M330 215 L110 40",stroke:A.c.verm,"stroke-width":2,fill:"none","stroke-dasharray":"300","stroke-dashoffset":300});
 var nv=nave(A);texto(A,300,40,"rota de pouso?",A.c.verm,11);
 A.loop(function(t){var k=A.ciclo(t,7);rota.setAttribute("stroke-dashoffset",300*(1-A.ease(k/.6)));
  var q=A.ease((k-.2)/.6);nv.setAttribute("transform","translate("+A.lerp(330,112,q)+","+A.lerp(215,42,q)+") rotate(-51)");fade(nv,k>.2&&k<.85?1:0);
  A.set(anel,{r:8+10*A.ciclo(t,1.6),opacity:1-A.ciclo(t,1.6)});});
};
C.reis=function(A){
 var rs=[["Alulim",28800],["Alalgar",36000],["Enmenluana",43200],["Enmengalana",28800],["Dumuzi",36000],["Ensipadzidana",28800],["Enmendurana",21000],["Ubartutu",18600]];
 var bars=rs.map(function(r,i){var x=30+i*40;texto(A,x+12,212,r[0].slice(0,7),A.c.perg,9);return {el:A.e("rect",{x:x,y:190,width:24,height:0,fill:i%2?A.c.ouro2:A.c.ouro,opacity:.85}),h:r[1]/43200*120,v:r[1],x:x};});
 var lab=bars.map(function(b){return texto(A,b.x+12,0,"",A.c.ouro,9);});
 var tot=texto(A,180,30,"",A.c.ouro,15),nota=texto(A,180,48,"",A.c.vio,11);
 A.loop(function(t){var k=A.ciclo(t,10),s=0;bars.forEach(function(b,i){var q=A.ease((k-i*.07)/.12),h=b.h*q;A.set(b.el,{y:190-h,height:h});lab[i].setAttribute("y",184-h);lab[i].textContent=q>.9?(b.v/1000).toLocaleString("pt-BR")+" mil":"";s+=b.v*q;});
  tot.textContent="8 reis: "+Math.round(s).toLocaleString("pt-BR")+" anos";nota.textContent=k>.7?"Beroso: 10 reis, 120 sars = 432.000 anos":"";});
};
C.motim=function(A){
 var ps=[];for(var i=0;i<5;i++){var g=A.pessoa(40+i*34,170,A.c.perg);var cesto=A.e("rect",{x:-6,y:-44,width:12,height:7,fill:A.c.ouro2},g);ps.push({g:g,c:cesto,x0:40+i*34});}
 var casa=A.e("g",{transform:"translate(300,160)"});A.e("path",{d:"M-26 10 L-26 -14 L0 -32 L26 -14 L26 10Z",fill:"none",stroke:A.c.ouro,"stroke-width":2},casa);texto(A,300,186,"casa de Enlil",A.c.ouro,11);
 var fogo=[];for(var j=0;j<5;j++)fogo.push(A.e("path",{d:"M0 0 C-5 -6 -2 -12 0 -16 C2 -12 5 -6 0 0Z",fill:A.c.verm,opacity:0}));
 var leg=texto(A,180,30,"",A.c.ouro,13);
 A.loop(function(t){var k=A.ciclo(t,10);
  ps.forEach(function(p,i){var x=p.x0,y=170;if(k<.4){y=170-Math.abs(Math.sin(t*3+i))*4;fade(p.c,1);}else if(k<.55){fade(p.c,0);}else{x=A.lerp(p.x0,230+i*8,A.ease((k-.55)/.3));}
   p.g.setAttribute("transform","translate("+x+","+y+")");});
  fogo.forEach(function(f,i){f.setAttribute("transform","translate("+(40+i*34)+",185) scale("+(1+.2*Math.sin(t*8+i))+")");fade(f,k>.4&&k<.75?1:0);});
  leg.textContent=k<.4?"os deuses cavam e carregam":k<.55?"queimam as ferramentas":"e cercam a casa de Enlil";});
};
/* ---------- Era 4 ---------- */
C.adamu=function(A){
 A.pessoa(60,150,A.c.verde,null,1.3);texto(A,60,180,"Enki",A.c.verde,11);A.pessoa(300,150,A.c.vio,null,1.3);texto(A,300,180,"Ninti",A.c.vio,11);
 var barro=A.e("ellipse",{cx:180,cy:150,rx:34,ry:14,fill:"#8a6a48"}),gota=A.e("circle",{r:4,fill:A.c.verm});
 var fs=[];for(var i=0;i<14;i++)fs.push(A.pessoa(110+(i%7)*23,i<7?110:72,i<7?A.c.ouro:A.c.perg,null,.5));
 var leg=texto(A,180,206,"",A.c.ouro,12);
 A.loop(function(t){var k=A.ciclo(t,10);var g=k<.3?A.lerp(20,146,A.ease(k/.3)):-30;A.set(gota,{cx:180,cy:g});
  barro.setAttribute("fill",k<.3?"#8a6a48":"#9a5a48");A.set(barro,{rx:34*(1-A.ease((k-.4)/.2)*.6)});
  fs.forEach(function(f,i){fade(f,((k-.45)*10-i*.35));});
  leg.textContent=k<.3?"o sangue de um deus cai no barro":k<.45?"Nintu mistura":"sete homens e sete mulheres";});
};
C.eden=function(A){
 A.e("path",{d:"M180 200 L180 110",stroke:"#7a5a3a","stroke-width":8});A.e("circle",{cx:180,cy:80,r:46,fill:"rgba(143,212,154,.35)"});
 var fruto_=fruto(A,196,90,6,A.c.verm),cobra=A.e("path",{fill:"none",stroke:A.c.verde,"stroke-width":3,"stroke-linecap":"round"});
 var h1=A.pessoa(120,190,A.c.perg),h2=A.pessoa(240,190,A.c.perg);
 var leg=texto(A,180,214,"",A.c.ouro,11);
 A.loop(function(t){var k=A.ciclo(t,10),top=A.lerp(200,95,A.ease(k/.4)),d="";
  for(var y=200;y>=top;y-=3)d+=(d?"L":"M")+(180+8*Math.sin(y/6+t*2))+" "+y;cobra.setAttribute("d",d);
  fruto_.setAttribute("r",6+3*Math.sin(t*4)*(k>.4&&k<.7?1:0));
  var s=A.ease((k-.7)/.25);h1.setAttribute("transform","translate("+A.lerp(120,30,s)+",190)");h2.setAttribute("transform","translate("+A.lerp(240,60,s)+",190)");
  leg.textContent=k<.4?"Enki, como serpente":k<.7?"o fruto: o poder de ter filhos, para Sitchin":"Enlil expulsa os humanos do E.DIN";});
};
C.nefilim=function(A){
 var cs=[];for(var i=0;i<4;i++)cs.push(A.e("g",{}));cs.forEach(function(g){A.pessoa(0,0,A.c.ouro,g,1.1);A.e("circle",{cx:0,cy:-20,r:16,fill:"rgba(240,213,138,.12)"},g);});
 var hs=[];for(var j=0;j<4;j++)hs.push(A.pessoa(70+j*74,196,A.c.perg,null,.9));
 var filhos=[];for(var m=0;m<4;m++)filhos.push(A.pessoa(104+m*60,196,A.c.verm,null,1.25));
 var leg=texto(A,180,24,"",A.c.ouro,12);
 A.loop(function(t){var k=A.ciclo(t,10);cs.forEach(function(g,i){var q=A.ease((k-i*.05)/.45);g.setAttribute("transform","translate("+(70+i*74+18*q)+","+A.lerp(20,196,q)+")");});
  filhos.forEach(function(f,i){fade(f,(k-.6-i*.04)*8);});
  leg.textContent=k<.5?"os filhos de Deus descem":k<.6?"e se unem às filhas dos homens":"os heróis de outrora";});
};
/* ---------- Era 5 ---------- */
C.diluvio=function(A){
 var en=A.pessoa(180,62,A.c.azul,null,1.2);texto(A,215,40,"Enlil",A.c.azul,11);
 var gente=[];for(var i=0;i<24;i++)gente.push(A.e("circle",{cx:40+i*12,cy:196-(i%3)*5,r:2.5,fill:A.c.perg}));
 var ondas=[];for(var j=0;j<4;j++)ondas.push(A.e("path",{fill:"none",stroke:A.c.verm,"stroke-width":1.2}));
 var nuv=A.e("g",{});[[-20,0,16],[0,-6,20],[22,0,15]].forEach(function(c){A.e("circle",{cx:c[0],cy:c[1],r:c[2],fill:"#4a4868"},nuv);});
 var deuses=[];for(var m=0;m<6;m++)deuses.push(A.e("circle",{r:3,fill:A.c.ouro}));texto(A,320,30,"o céu de Anu",A.c.ouro,10);
 A.loop(function(t){var k=A.ciclo(t,10);
  ondas.forEach(function(o,i){var q=A.ciclo(t*.6+i/4,1),r=20+q*120;o.setAttribute("d","M"+(180-r)+" 196 Q180 "+(196-r*1.1)+" "+(180+r)+" 196");fade(o,k<.5?(1-q)*.8:0);});
  var q2=A.ease((k-.45)/.3);nuv.setAttribute("transform","translate(180,"+A.lerp(-30,110,q2)+") scale("+(1+q2*2)+")");fade(nuv,k>.45?1:0);
  gente.forEach(function(g){fade(g,k>.8?1-(k-.8)*5:1);});
  deuses.forEach(function(d,i){var a=i/6*6.283+t*.5;A.set(d,{cx:320+Math.cos(a)*16,cy:56+Math.sin(a)*8,opacity:k>.5?1:0});});});
};
C.barco=function(A){
 var par=A.e("g",{});for(var i=0;i<9;i++)A.e("line",{x1:170+i*4,y1:60,x2:170+i*4,y2:170,stroke:"#b9a070","stroke-width":2},par);
 A.pessoa(90,170,A.c.verde,null,1.2);texto(A,90,196,"Ea",A.c.verde,11);var hm=A.pessoa(270,170,A.c.perg,null,1.2);texto(A,270,196,"o homem",A.c.perg,11);
 var voz=[];for(var j=0;j<3;j++)voz.push(A.e("path",{fill:"none",stroke:A.c.ouro,"stroke-width":1.5}));
 var agua=A.e("rect",{x:0,y:220,width:360,height:0,fill:"rgba(143,196,240,.35)"}),barco=A.e("path",{d:"M-34 0 L34 0 L26 14 L-26 14Z",fill:"#7a5a3a",stroke:A.c.ouro});
 var falar=0;A.on(par,function(){falar=1;A.vib();A.som(196,1.4,"sine");});
 A.loop(function(t,dt){var k=A.ciclo(t,12);
  voz.forEach(function(v,i){var q=A.ciclo(t*.8+i/3,1),r=10+q*80;v.setAttribute("d","M"+(110+q*150)+" "+(110-r*.3)+" q10 "+(r*.3)+" 0 "+(r*.6));fade(v,k<.45?1-q:0);});
  var h=A.ease((k-.5)/.4)*90;A.set(agua,{y:220-h,height:h});fade(hm,k<.5?1:0);
  barco.setAttribute("transform","translate(270,"+(k<.5?166:206-h+Math.sin(t*2)*2)+")");fade(barco,k>.4?1:0);});
 texto(A,180,40,"toque na parede de caniço",A.c.cinza,10);
};
C.gelo=function(A){
 var mar=A.e("path",{fill:"rgba(143,196,240,.35)"}),gelo=A.e("path",{fill:"#e8eef8",stroke:"#fff"});texto(A,300,96,"Antártida",A.c.perg,11);
 var nb=A.e("circle",{r:7,fill:A.c.verm}),onda=A.e("path",{fill:"rgba(143,196,240,.6)"});
 A.e("path",{d:"M240 180 L360 120 L360 220 L240 220Z",fill:"#4a3a2a"});
 A.loop(function(t){var k=A.ciclo(t,10);A.set(nb,{cx:A.lerp(-20,380,k/.5),cy:30+10*Math.sin(k*9),opacity:k<.5?1:0});
  var s=A.ease((k-.3)/.25)*70;gelo.setAttribute("d","M"+(250-s)+" "+(176+s*.3)+" L"+(360-s*.4)+" "+(114+s*.4)+" L"+(360-s*.4)+" "+(130+s*.4)+" L"+(258-s)+" "+(186+s*.3)+"Z");
  var d="M0 170 ";for(var x=0;x<=250;x+=10)d+="L"+x+" "+(170+2*Math.sin(x/15+t*2));mar.setAttribute("d",d+" L250 220 L0 220Z");
  var w=(k-.5)/.4;if(w>0&&w<1){var wx=A.lerp(240,-40,w);onda.setAttribute("d","M"+(wx-40)+" 172 Q"+wx+" "+(110-20*(1-w))+" "+(wx+40)+" 172Z");fade(onda,1);}else fade(onda,0);});
 texto(A,120,40,"Nibiru passa",A.c.verm,11);
};
C.tres=function(A){
 A.e("line",{x1:30,y1:150,x2:330,y2:150,stroke:A.c.ouro2});
 var et=[["c. 11.000 a.C.","agricultura",60],["c. 7.400 a.C.","barro e metal",180],["c. 3.800 a.C.","cidade e realeza",300]];
 var icos=[];
 var trigo=A.e("g",{transform:"translate(60,110)"});for(var i=-2;i<=2;i++){A.e("line",{x1:0,y1:20,x2:i*6,y2:-14,stroke:A.c.ouro,"stroke-width":1.5},trigo);A.e("ellipse",{cx:i*6,cy:-16,rx:2.5,ry:5,fill:A.c.ouro},trigo);}icos.push(trigo);
 var pote=A.e("path",{d:"M168 96 C160 110 162 128 180 132 C198 128 200 110 192 96Z",fill:"#9a5a48",stroke:A.c.ouro});icos.push(pote);
 icos.push(zigurate(A,300,130,.8,A.c.ouro));
 var tx=et.map(function(e){return [texto(A,e[2],172,e[0],A.c.perg,11),texto(A,e[2],188,e[1],A.c.ouro,11)];});
 var nb=A.e("circle",{r:6,fill:A.c.verm});
 A.loop(function(t){var k=A.ciclo(t,10),x=A.lerp(20,340,k);A.set(nb,{cx:x,cy:50+12*Math.sin(t*3)});
  icos.forEach(function(e,i){var q=(x-et[i][2]+10)/30;fade(e,q);fade(tx[i][0],q);fade(tx[i][1],q);});});
 texto(A,180,24,"uma dádiva a cada passagem de Nibiru",A.c.verm,11);
};
/* ---------- Era 6 ---------- */
C.gilgamesh=function(A){
 for(var i=0;i<5;i++)A.e("path",{d:"M"+(70+i*16)+" 160 l-9 0 l9 -34 l9 34z",fill:"rgba(143,212,154,.55)"});
 A.e("path",{d:"M190 170 Q240 160 290 170 L290 220 L190 220Z",fill:"rgba(143,196,240,.3)"});
 var pl=A.e("g",{});A.e("path",{d:"M0 0 L0 -14 M0 -8 L-6 -14 M0 -10 L6 -16",stroke:A.c.verde,"stroke-width":2},pl);
 var gil=A.pessoa(20,170,A.c.ouro,null,1.1),cob=A.e("path",{fill:"none",stroke:A.c.verde,"stroke-width":3,"stroke-linecap":"round"});
 var leg=texto(A,180,30,"",A.c.ouro,12);texto(A,94,184,"os cedros",A.c.verde,10);texto(A,240,200,"o mar",A.c.azul,10);
 A.loop(function(t){var k=A.ciclo(t,12),x=A.lerp(20,320,A.ease(k/.6));gil.setAttribute("transform","translate("+x+",170)");
  var temPl=k>.45&&k<.75;pl.setAttribute("transform",temPl?"translate("+(x+10)+",150)":"translate(330,170)");fade(pl,k<.75||k>.97?1:0);
  if(k>.62){var q=A.ease((k-.62)/.2),cx=A.lerp(360,x+10,q);var d="";for(var j=0;j<40;j+=2)d+=(d?"L":"M")+(cx+j)+" "+(182+3*Math.sin(j/3+t*8));cob.setAttribute("d",d);fade(cob,k<.95?1:0);}else fade(cob,0);
  leg.textContent=k<.3?"pela floresta dos cedros":k<.6?"até o fim do mundo, atrás da vida":k<.75?"a planta da juventude":"a serpente a leva";});
};
C.sinai=function(A){
 var p={Ararat:[290,30],"Gizé":[60,150],Sinai:[170,170],"Jerusalém":[200,110],Baalbek:[230,70]};
 var cor=A.e("path",{d:"M290 30 L60 150 L170 170Z",fill:"rgba(240,213,138,.08)",stroke:A.c.ouro2,"stroke-dasharray":"4 4"});
 for(var n in p){A.e("circle",{cx:p[n][0],cy:p[n][1],r:4,fill:n==="Sinai"?A.c.verm:A.c.ouro});texto(A,p[n][0]+(n==="Gizé"?0:0),p[n][1]-9,n,A.c.perg,11);}
 var nv=nave(A),fl=A.e("circle",{cx:170,cy:170,r:5,fill:"none",stroke:A.c.verm});
 A.loop(function(t){var k=A.ciclo(t,7),q=A.ease(k/.7);nv.setAttribute("transform","translate("+A.lerp(330,172,q)+","+A.lerp(0,166,q)+") rotate(225)");fade(nv,k<.72?1:0);
  A.set(fl,{r:5+A.ciclo(t,1.2)*20,opacity:1-A.ciclo(t,1.2)});});
 texto(A,180,206,"um corredor de pouso, no traçado de Sitchin",A.c.ouro,11);
};
C.piramides=function(A){
 A.e("path",{d:"M40 180 L110 100 L180 180Z",fill:"rgba(240,213,138,.18)",stroke:A.c.ouro});A.e("path",{d:"M150 180 L210 112 L270 180Z",fill:"rgba(240,213,138,.14)",stroke:A.c.ouro2});A.e("path",{d:"M260 180 L290 146 L320 180Z",fill:"rgba(240,213,138,.1)",stroke:A.c.ouro2});
 var cam=A.e("rect",{x:98,y:126,width:24,height:12,fill:"#2a2040",stroke:A.c.perg}),car=A.e("g",{opacity:0});
 A.e("rect",{x:200,y:40,width:110,height:44,rx:22,fill:"rgba(20,14,48,.9)",stroke:A.c.verm},car);A.t(255,67,"cartucho: Khufu",{fill:A.c.verm,fs:12},car);
 var lin=A.e("line",{x1:122,y1:132,x2:200,y2:62,stroke:A.c.verm,opacity:0});
 var modo=0,leg=texto(A,180,206,"",A.c.ouro,12);
 A.btn(70,30,"abrir a câmara",function(){modo=1-modo;A.vib();},110);
 A.loop(function(t){var a=modo?1:0;car.setAttribute("opacity",a);lin.setAttribute("opacity",a);cam.setAttribute("fill",modo?"#5a4030":"#2a2040");
  leg.textContent=modo?(A.ciclo(t,8)<.5?"Sitchin: marca pintada por Vyse em 1837":"Egiptólogos: marcas de pedreira, e o diário de Merer"):"três pirâmides, balizas da rota para Sitchin";});
};
/* ---------- Era 7 ---------- */
C.guerras=function(A){
 A.e("path",{d:"M110 180 L180 90 L250 180Z",fill:"rgba(240,213,138,.15)",stroke:A.c.ouro});
 var fl=[];for(var i=0;i<6;i++)fl.push(A.e("path",{d:"M0 0 L14 0 M10 -3 L14 0 L10 3",stroke:A.c.azul,"stroke-width":1.5,fill:"none"}));
 var ped=[];for(var j=0;j<10;j++)ped.push({el:A.e("path",{d:"M-4 -4 L4 -4 L5 3 L-3 5Z",fill:j%2?A.c.ouro:A.c.cinza}),boa:j%2});
 var leg=texto(A,180,30,"",A.c.ouro,12);
 A.loop(function(t){var k=A.ciclo(t,10);
  fl.forEach(function(f,i){var q=A.ciclo(t*.7+i/6,1);f.setAttribute("transform","translate("+A.lerp(10,120,q)+","+(120+i*10)+")");fade(f,k<.45?1:0);});
  ped.forEach(function(p,i){var q=A.ease((k-.45)/.35),x0=160+(i%5)*10,y0=150-Math.floor(i/5)*14;
   var x=p.boa?A.lerp(x0,290+(i%3)*12,q):A.lerp(x0,40+(i%3)*12,q),y=p.boa?A.lerp(y0,70+i*4,q):A.lerp(y0,196,q);p.el.setAttribute("transform","translate("+x+","+y+")");});
  leg.textContent=k<.45?"Ninurta sitia a montanha de pedra":"e julga as pedras: umas no alto, outras pisadas";});
};
C.babel=function(A){
 var nv=[];for(var i=0;i<7;i++)nv.push(A.e("rect",{x:150+i*5,y:190-(i+1)*18,width:60-i*10,height:18,fill:"rgba(240,213,138,"+(.25+i*.06)+")",stroke:A.c.ouro2}));
 var g=[];var cores=[A.c.ouro,A.c.azul,A.c.verde,A.c.verm,A.c.vio,A.c.perg];for(var j=0;j<18;j++)g.push({el:A.e("circle",{r:2.6,fill:A.c.perg}),c:cores[j%6],a:j/18*6.283});
 var shem=texto(A,180,30,"",A.c.ouro,13),modo=0;A.btn(300,30,"shem = ?",function(){modo=1-modo;A.vib();},80);
 A.loop(function(t){var k=A.ciclo(t,11);nv.forEach(function(r,i){var q=(k*8-i*.5);fade(r,k<.7?q:1-(k-.7)*4);});
  g.forEach(function(p,i){var s=A.ease((k-.72)/.25),r=20+s*150;A.set(p.el,{cx:180+Math.cos(p.a)*r*(k>.72?1:0)+(k>.72?0:(i-9)*6),cy:200-(k>.72?Math.sin(p.a)*r*.3:0),fill:k>.72?p.c:A.c.perg});});
  shem.textContent=modo?"Sitchin: “façamos uma nave”":"Gênesis 11:4: “façamos um nome”";});
};
C.vento=function(A){
 var cid=[["Ur",300,170],["Uruk",290,130],["Nippur",270,90],["Lagash",320,110]].map(function(c){var e=A.e("circle",{cx:c[1],cy:c[2],r:5,fill:A.c.ouro});texto(A,c[1],c[2]-9,c[0],A.c.perg,10);return {e:e,x:c[1]};});
 texto(A,60,200,"Sinai",A.c.perg,11);var fl=A.e("circle",{cx:60,cy:180,r:0,fill:"#fff"});
 var nuvem=[];for(var i=0;i<14;i++)nuvem.push(A.e("circle",{r:8+(i%4)*3,fill:"rgba(120,110,140,.45)"}));
 A.loop(function(t){var k=A.ciclo(t,10);var f=k<.12?k/.12:0;A.set(fl,{r:f*40,opacity:1-f});
  var cx=A.lerp(60,360,A.ease((k-.1)/.75));nuvem.forEach(function(n,i){A.set(n,{cx:cx+Math.cos(i*1.7+t)*24,cy:140+Math.sin(i*2.3+t*.7)*30,opacity:k>.1&&k<.95?1:0});});
  cid.forEach(function(c){c.e.setAttribute("fill",cx>c.x?A.c.cinza:A.c.ouro);});});
 texto(A,190,24,"o vento maligno sopra para o leste",A.c.verm,12);
};
/* ---------- Era 8 ---------- */
C.americas=function(A){
 A.e("path",{d:"M30 40 C50 60 60 90 70 120 C80 150 70 190 90 215",fill:"none",stroke:A.c.verde,"stroke-width":3,opacity:.6});texto(A,40,30,"Américas",A.c.verde,11);
 A.e("path",{d:"M320 40 C300 80 310 120 330 160",fill:"none",stroke:A.c.ouro2,"stroke-width":3,opacity:.6});texto(A,320,30,"Velho Mundo",A.c.ouro2,11);
 var serp=A.e("path",{fill:"none",stroke:A.c.verde,"stroke-width":4,"stroke-linecap":"round"}),pen=[];for(var i=0;i<5;i++)pen.push(A.e("path",{d:"M0 0 l-6 -8 l12 0z",fill:A.c.ouro}));
 var porta=A.e("g",{transform:"translate(95,150)",opacity:0});A.e("rect",{x:-22,y:-30,width:44,height:32,fill:"none",stroke:A.c.ouro,"stroke-width":2},porta);A.e("rect",{x:-8,y:-20,width:16,height:22,fill:"#1a1430"},porta);A.t(0,18,"Tiahuanaco",{fill:A.c.ouro,fs:10},porta);
 A.loop(function(t){var k=A.ciclo(t,10),hx=A.lerp(310,110,A.ease(k/.6)),d="";for(var j=0;j<60;j+=3)d+=(d?"L":"M")+(hx+j)+" "+(110+8*Math.sin(j/8-t*4));serp.setAttribute("d",d);
  pen.forEach(function(p,i){p.setAttribute("transform","translate("+(hx+i*12)+","+(102+8*Math.sin(i*12/8-t*4))+")");});
  porta.setAttribute("opacity",A.ease((k-.55)/.2));});
};
C.tempo=function(A){
 var sg=["Áries","Touro","Gêmeos","Câncer","Leão","Virgem","Libra","Escorpião","Sagitário","Capricórnio","Aquário","Peixes"],roda=A.e("g",{});
 A.e("circle",{cx:0,cy:0,r:80,fill:"none",stroke:A.c.ouro2},roda);A.e("circle",{cx:0,cy:0,r:56,fill:"none",stroke:A.c.ouro2},roda);
 var tx=sg.map(function(s,i){var a=(i+.5)/12*6.283;A.e("line",{x1:56*Math.cos(i/12*6.283),y1:56*Math.sin(i/12*6.283),x2:80*Math.cos(i/12*6.283),y2:80*Math.sin(i/12*6.283),stroke:A.c.ouro2},roda);
  return A.t(68*Math.cos(a),68*Math.sin(a)+3,s.slice(0,4),{fill:A.c.perg,fs:8},roda);});
 A.e("path",{d:"M180 22 l-6 -10 l12 0z",fill:A.c.ouro});texto(A,250,18,"o Sol no equinócio",A.c.ouro,10);
 var ano=texto(A,60,206,"",A.c.ouro,12),dono=texto(A,290,206,"",A.c.vio,12);
 A.loop(function(t){var k=A.ciclo(t,12),anoV=Math.round(A.lerp(-4400,-2000,k));var ang=-90-(1.5)*30-((anoV+4400)/2160)*30; /* Touro no topo em 4400 a.C., Áries por volta de 2160 a.C. */
  roda.setAttribute("transform","translate(180,112) rotate("+ang+")");
  ano.textContent=(-anoV).toLocaleString("pt-BR")+" a.C.";dono.textContent=anoV<-2160?"era de Touro: Enlil":"era de Áries: Marduk";
  tx.forEach(function(e,i){var a=(i+.5)/12*360+ang;e.setAttribute("transform","rotate("+(-ang)+" "+e.getAttribute("x")+" "+e.getAttribute("y")+")");});});
};
C.codigo=function(A){
 A.e("line",{x1:180,y1:24,x2:180,y2:200,stroke:A.c.ouro,"stroke-width":3});
 var s1=A.e("path",{fill:"none",stroke:A.c.verde,"stroke-width":3}),s2=A.e("path",{fill:"none",stroke:A.c.azul,"stroke-width":3});
 var deg=[];for(var i=0;i<12;i++)deg.push(A.e("line",{stroke:A.c.perg,"stroke-width":1.2}));
 var leg=texto(A,300,110,"",A.c.ouro,12);
 A.loop(function(t){var k=A.ciclo(t,10),m=A.ease((k-.4)/.3)*(k<.9?1:0);var d1="",d2="";
  for(var y=30;y<=196;y+=4){var a=y/14+t*2;d1+=(d1?"L":"M")+(180+26*Math.sin(a))+" "+y;d2+=(d2?"L":"M")+(180-26*Math.sin(a))+" "+y;}
  s1.setAttribute("d",d1);s2.setAttribute("d",d2);
  deg.forEach(function(l,i){var y=40+i*13,a=y/14+t*2;A.set(l,{x1:180+26*Math.sin(a),y1:y,x2:180-26*Math.sin(a),y2:y,opacity:m});});
  leg.textContent=m>.5?"dupla hélice?":"serpentes de Ningishzidda";});
};
/* ---------- Era 9 ---------- */
C.fim=function(A){
 var cx=300,cy=110;A.e("circle",{cx:cx,cy:cy,r:8,fill:A.c.ouro});texto(A,cx,cy+22,"Sol",A.c.ouro,10);
 var a=170,b=50,f=Math.sqrt(a*a-b*b);A.e("ellipse",{cx:cx-f,cy:cy,rx:a,ry:b,fill:"none",stroke:"rgba(240,154,138,.4)","stroke-dasharray":"4 4"});
 var p=A.e("circle",{r:6,fill:A.c.verm}),ano=texto(A,140,206,"",A.c.ouro,14);
 var M=0;A.loop(function(t,dt){var E=M;for(var i=0;i<6;i++)E=M+.95*Math.sin(E);A.set(p,{cx:cx-f+a*Math.cos(E),cy:cy+b*Math.sin(E)});M+=dt*.8;if(M>6.283)M=0;
  var y=Math.round(-556+M/6.283*3600);ano.textContent=y<0?(-y)+" a.C.":y+" d.C.";});
 texto(A,140,30,"de 556 a.C. a c. 2900 d.C.",A.c.verm,12);
};
C.enki=function(A){
 var ts=[];for(var i=0;i<9;i++)ts.push({el:A.e("rect",{width:26,height:20,rx:4,fill:"#8a6a48",stroke:"#c9a27a"}),x:20+(i*73)%320,y:20+(i*47)%150,r:(i*37)%60-30});
 var livro=A.e("g",{transform:"translate(180,120)"});A.e("rect",{x:-40,y:-30,width:80,height:60,rx:4,fill:"rgba(20,14,48,.9)",stroke:A.c.ouro},livro);A.e("line",{x1:0,y1:-30,x2:0,y2:30,stroke:A.c.ouro},livro);
 var linhas=[];for(var j=0;j<6;j++)linhas.push(A.e("line",{x1:(j<3?-34:6),x2:(j<3?-6:34),y1:-18+(j%3)*14,y2:-18+(j%3)*14,stroke:A.c.perg,opacity:0},livro));
 var leg=texto(A,180,206,"",A.c.ouro,12);
 A.loop(function(t){var k=A.ciclo(t,10),q=A.ease((k-.15)/.4);ts.forEach(function(o){o.el.setAttribute("transform","translate("+A.lerp(o.x,167,q)+","+A.lerp(o.y,110,q)+") rotate("+A.lerp(o.r,0,q)+")");fade(o.el,k<.55?1:0);});
  fade(livro,k>.5?1:0);linhas.forEach(function(l,i){fade(l,(k-.6)*10-i*.5);});
  leg.textContent=k<.55?"tábuas de muitos mitos":"uma narrativa só, na voz de Enki";});
};
C.gigantes=function(A){
 var r=A.pessoa(110,190,A.c.perg,null,2);var cou=A.e("g",{transform:"translate(110,122)"});for(var i=-4;i<=4;i++)A.e("ellipse",{cx:i*5,cy:-6-Math.cos(i/3)*6,rx:3,ry:6,fill:A.c.ouro,transform:"rotate("+(i*12)+" "+(i*5)+" "+(-6-Math.cos(i/3)*6)+")"},cou);
 texto(A,110,212,"Puabi, Ur, c. 2600 a.C.",A.c.ouro,10);
 var s1=A.e("path",{fill:"none",stroke:A.c.verde,"stroke-width":2}),s2=A.e("path",{fill:"none",stroke:A.c.azul,"stroke-width":2}),scan=A.e("rect",{x:220,width:100,height:3,fill:A.c.verm,opacity:.8});
 var leg=texto(A,270,30,"a proposta: ler o DNA",A.c.ouro,12);
 A.loop(function(t){var d1="",d2="";for(var y=50;y<=190;y+=4){var a=y/12+t;d1+=(d1?"L":"M")+(270+20*Math.sin(a))+" "+y;d2+=(d2?"L":"M")+(270-20*Math.sin(a))+" "+y;}s1.setAttribute("d",d1);s2.setAttribute("d",d2);
  scan.setAttribute("y",50+A.ciclo(t,3)*140);});
};
return C;
})();
