/* História do Sapiens em cenas: as animações (mesmo palco 360 x 220 da trilha de filosofia). */
(function(){
var X={
sap_animal:function(A){
 var esp=[{n:"erectus",c:A.c.azul,fim:.55},{n:"neandertal",c:A.c.verm,fim:.78},{n:"floresiensis",c:A.c.verde,fim:.72,e:.7},{n:"denisovano",c:A.c.vio,fim:.75},{n:"sapiens",c:A.c.ouro,fim:2}];
 var gs=esp.map(function(s,i){var g=A.pessoa(52+i*64,150,s.c,null,s.e||1);var t=A.t(52+i*64,176,s.n,{fill:s.c,fs:11});return {g:g,t:t,s:s};});
 var fogo=A.e("path",{fill:A.c.verm,opacity:0});var rot=A.t(180,40,"",{fill:A.c.ouro,fs:13});
 A.loop(function(t){var k=A.ciclo(t,10);
  gs.forEach(function(o,i){var op=k<o.s.fim?1:Math.max(0,1-(k-o.s.fim)/.06);o.g.setAttribute("opacity",op);o.t.setAttribute("opacity",op);});
  var f=k>.15&&k<.5?1:0;var h=10+4*Math.sin(t*12);fogo.setAttribute("d","M172 200 Q180 "+(200-h-8)+" 188 200 Z");fogo.setAttribute("opacity",f*.9);
  rot.textContent=k<.15?"várias espécies humanas":k<.5?"o fogo: cozinhar é digerir fora do corpo":k<.82?"uma a uma, as outras somem":"resta só uma";});
},
sap_conhecimento:function(A){
 var N=40,ps=[],mito=false,cont=A.t(180,26,"",{fill:A.c.ouro,fs:13});
 for(var i=0;i<N;i++){ps.push({el:A.e("circle",{r:4,fill:A.c.perg}),x:30+Math.random()*300,y:50+Math.random()*130,vx:0,vy:0,on:i<10});}
 var anel=A.e("circle",{cx:180,cy:115,r:0,fill:"none",stroke:A.c.ouro,"stroke-width":1.5,opacity:.6});
 var n=10;
 var b1=A.btn(110,205,"+ gente",function(){if(n<N){n=Math.min(N,n+8);A.vib();}},80);
 var b2=A.btn(250,205,"contar um mito",function(){mito=!mito;b2._t.textContent=mito?"esquecer o mito":"contar um mito";A.som(mito?330:196,.8);A.vib();},120);
 A.loop(function(t,dt){var grande=n>18;
  ps.forEach(function(p,i){var ativo=i<n;var cx,cy,r;
   if(!ativo){A.set(p.el,{opacity:0});return;}
   if(mito||!grande){cx=180;cy=115;r=mito?14+n*1.6:20+n*1.5;var a=i/n*6.283+t*.2;var tx=cx+Math.cos(a)*r*(.5+.5*((i*7)%5)/5),ty=cy+Math.sin(a)*r*.6;p.x+=(tx-p.x)*dt*2;p.y+=(ty-p.y)*dt*2;}
   else{var gidx=i%3,gx=[70,180,290][gidx],a2=i*2.3+t*.3;p.x+=(gx+Math.cos(a2)*24-p.x)*dt*1.5;p.y+=(115+Math.sin(a2)*30-p.y)*dt*1.5;}
   A.set(p.el,{cx:p.x,cy:p.y,opacity:1,fill:mito?A.c.ouro:A.c.perg});});
  A.set(anel,{r:mito?40+n*1.8+3*Math.sin(t*2):0});
  cont.textContent=n+" pessoas · "+(mito?"um mito comum: todos cooperam":grande?"só fofoca: o grupo se parte":"a fofoca basta");});
},
sap_adao_eva:function(A){
 var modo=0,itens=[];var nomes=["frutas","raízes","peixe","caça","nozes","mel","cogumelos","ovos"];
 nomes.forEach(function(n,i){itens.push(A.t(70+(i%4)*75,60+Math.floor(i/4)*28,n,{fill:A.c.verde,fs:12}));});
 var trigo=A.t(180,74,"trigo, trigo, trigo",{fill:A.c.ouro,fs:14,opacity:0});
 var barraC=A.e("rect",{x:60,y:132,height:14,rx:3,fill:A.c.verde}),barraA=A.e("rect",{x:60,y:160,height:14,rx:3,fill:A.c.ouro});
 A.t(56,143,"coletor",{fill:A.c.perg,fs:11,anchor:"end"});A.t(56,171,"camponês",{fill:A.c.perg,fs:11,anchor:"end"});
 var legH=A.t(300,122,"horas de trabalho",{fill:A.c.cinza,fs:10});
 var b=A.btn(180,204,"ver o camponês",function(){modo=1-modo;b._t.textContent=modo?"ver o coletor":"ver o camponês";A.vib();},130);
 var w1=0,w2=0;A.loop(function(t,dt){w1+=((modo?140:100)-w1)*dt*3;w2+=((modo?230:140)-w2)*dt*3;
  A.set(barraC,{width:w1,opacity:modo?.4:1});A.set(barraA,{width:w2,opacity:modo?1:.4});
  itens.forEach(function(e,i){e.setAttribute("opacity",modo?.12:.6+.4*Math.sin(t*2+i));});trigo.setAttribute("opacity",modo?1:0);});
},
sap_diluvio:function(A){
 var conts=[{n:"Austrália",x:300,y:150,anos:"45 mil anos atrás",bichos:["diprotodonte","leão marsupial","canguru gigante"]},
  {n:"Américas",x:70,y:90,anos:"há mais de 15 mil anos",bichos:["mamute","preguiça gigante","tigre-dentes-de-sabre"]}];
 var origem=A.e("circle",{cx:190,cy:110,r:8,fill:A.c.ouro});A.t(190,96,"Afro-Ásia",{fill:A.c.ouro,fs:11});
 var et=0,info=A.t(180,26,"Toque num continente",{fill:A.c.perg,fs:12});
 conts.forEach(function(c){var g=A.e("g",{});A.e("ellipse",{cx:c.x,cy:c.y,rx:46,ry:30,fill:"rgba(143,212,154,.12)",stroke:A.c.verde},g);A.t(c.x,c.y+44,c.n,{fill:A.c.verde,fs:12},g);
  c.bt=c.bichos.map(function(b,i){return A.t(c.x,c.y-12+i*14,b,{fill:A.c.perg,fs:10},g);});
  c.p=A.e("circle",{r:4,fill:A.c.ouro,opacity:0});c.k=-1;
  A.on(g,function(){if(c.k<0){c.k=0;info.textContent=c.n+", "+c.anos;A.som(220,1);A.vib();}});});
 A.loop(function(t,dt){conts.forEach(function(c,ci){if(c.k<0){if(t>2+ci*6&&t<2.1+ci*6){c.k=0;info.textContent=c.n+", "+c.anos;}return;}
  c.k=Math.min(1,c.k+dt*.25);var q=Math.min(1,c.k*2);A.set(c.p,{cx:A.lerp(190,c.x,q),cy:A.lerp(110,c.y,q),opacity:1});
  c.bt.forEach(function(b,i){var s=(c.k-.5-i*.12)/.15;b.setAttribute("opacity",s>0?Math.max(0,1-s):1);b.setAttribute("text-decoration",s>0?"line-through":"");});});});
},
sap_fraude:function(A){
 var anos=0;var g=A.e("g",{});
 var pop=A.t(70,40,"",{fill:A.c.perg,fs:12}),com=A.t(180,40,"",{fill:A.c.perg,fs:12}),trab=A.t(290,40,"",{fill:A.c.perg,fs:12});
 var bP=A.e("rect",{x:50,width:40,fill:A.c.vio}),bC=A.e("rect",{x:160,width:40,fill:A.c.verde}),bT=A.e("rect",{x:270,width:40,fill:A.c.verm});
 A.t(70,178,"pessoas",{fill:A.c.vio,fs:11});A.t(180,178,"comida por pessoa",{fill:A.c.verde,fs:11});A.t(290,178,"horas de trabalho",{fill:A.c.verm,fs:11});
 var trigos=[];for(var i=0;i<14;i++)trigos.push(A.t(20+i*24,198,"ψ",{fill:A.c.ouro,fs:14,opacity:0}));
 var aAt=0;var bt=A.btn(180,16,"plantar mais um século",function(){anos=Math.min(12,Math.max(anos,Math.floor(aAt))+1);A.som(196+anos*12,.5);A.vib();},170);
 var vP=20,vC=90,vT=40;A.loop(function(t,dt){var a=anos+(t>3&&anos===0?Math.min(4,(t-3)*.8):0);aAt=a;
  var P=20+a*9,C=90-a*4.2,T=40+a*6;vP+=(P-vP)*dt*3;vC+=(C-vC)*dt*3;vT+=(T-vT)*dt*3;
  A.set(bP,{y:165-vP,height:vP});A.set(bC,{y:165-vC,height:vC});A.set(bT,{y:165-vT,height:vT});
  pop.textContent="";com.textContent="";trab.textContent="";
  trigos.forEach(function(e,i){e.setAttribute("opacity",i<a*1.2?.9:0);});});
},
sap_piramides:function(A){
 var lado=0;var esq=A.e("g",{}),dir=A.e("g",{opacity:0});
 A.t(180,26,"",{});var tit=A.t(180,30,"Babilônia, 1776 a.C.",{fill:A.c.ouro,fs:14});
 [["superiores",A.c.ouro,40],["plebeus",A.c.perg,80],["escravos",A.c.cinza,120]].forEach(function(r,i){A.e("rect",{x:180-r[2]/2*1.2,y:60+i*38,width:r[2]*1.2,height:30,rx:4,fill:"rgba(240,213,138,.1)",stroke:r[1]},esq);A.t(180,80+i*38,r[0],{fill:r[1],fs:12},esq);});
 for(var i=0;i<7;i++)A.pessoa(60+i*40,150,A.c.azul,dir);A.e("line",{x1:40,y1:160,x2:320,y2:160,stroke:A.c.azul},dir);A.t(180,90,"todos criados iguais",{fill:A.c.azul,fs:14},dir);
 var b=A.btn(180,204,"ir para 1776 d.C.",function(){lado=1-lado;b._t.textContent=lado?"voltar a 1776 a.C.":"ir para 1776 d.C.";tit.textContent=lado?"Filadélfia, 1776 d.C.":"Babilônia, 1776 a.C.";A.vib();},150);
 var o=0;A.loop(function(t,dt){var alvo=lado;if(t>5&&t<5.05&&lado===0){}o+=(alvo-o)*dt*4;esq.setAttribute("opacity",1-o);dir.setAttribute("opacity",o);});
},
sap_memoria:function(A){
 A.e("rect",{x:110,y:40,width:140,height:120,rx:14,fill:"rgba(224,168,90,.25)",stroke:A.c.ouro2});
 var marcas=[];for(var i=0;i<12;i++){marcas.push(A.e("path",{d:"M"+(130+(i%6)*20)+" "+(60+Math.floor(i/6)*30)+" l6 14 l6 -14",stroke:A.c.ouro,"stroke-width":2.5,fill:"none",opacity:0}));}
 var nome=A.t(180,140,"Kushim",{fill:A.c.ouro,fs:15,opacity:0});
 var conta=A.t(180,186,"toque na tabuleta para registrar",{fill:A.c.cinza,fs:11});var n=0;
 A.on(A.e("rect",{x:110,y:40,width:140,height:120,fill:"transparent"}),function(){n=Math.min(13,n+1);A.som(260+n*15,.3,"square");A.vib();});
 A.loop(function(t){var k=Math.max(n,Math.min(13,Math.floor(t/.7)));marcas.forEach(function(m,i){m.setAttribute("opacity",i<k?1:0);});nome.setAttribute("opacity",k>=13?1:0);
  conta.textContent=k>=13?"29.086 medidas de cevada · 37 meses":k?"registrando… "+k+" sinais":"toque na tabuleta para registrar";});
},
sap_justica:function(A){
 var et=["acaso histórico","exclusão","pobreza","preconceito"],cx=180,cy=110,R=62;
 et.forEach(function(e,i){var a=-Math.PI/2+i*Math.PI/2;A.t(cx+Math.cos(a)*(R+28),cy+Math.sin(a)*(R+14)+4,e,{fill:i?A.c.perg:A.c.ouro,fs:12});});
 A.e("circle",{cx:cx,cy:cy,r:R,fill:"none",stroke:"rgba(240,154,138,.35)","stroke-width":2,"stroke-dasharray":"6 6"});
 var bola=A.e("circle",{r:7,fill:A.c.verm});var tx=A.t(cx,cy+4,"",{fill:A.c.verm,fs:12});
 A.loop(function(t){var a=-Math.PI/2+t*.9;A.set(bola,{cx:cx+Math.cos(a)*R,cy:cy+Math.sin(a)*R});tx.textContent="volta "+(1+Math.floor((t*.9)/6.283));});
},
sap_seta:function(A){
 var N=48,ps=[];for(var i=0;i<N;i++)ps.push({el:A.e("circle",{r:3.5,fill:A.c.vio}),x:20+Math.random()*320,y:40+Math.random()*140,g:i});
 var lab=A.t(180,206,"",{fill:A.c.ouro,fs:13});var fase=0;
 var b=A.btn(300,20,"avançar",function(){fase=(fase+1)%4;A.vib();A.som(220+fase*55,.5);},80);
 var centros=[null,[[70,70],[180,70],[290,70],[70,160],[180,160],[290,160]],[[110,110],[250,110]],[[180,110]]];
 var nomes=["10.000 a.C.: milhares de mundos","2000 a.C.: centenas","1450: poucos grandes mundos","hoje: um só mundo"];
 A.loop(function(t,dt){var f=Math.max(fase,Math.min(3,Math.floor(t/4)));lab.textContent=nomes[f];
  ps.forEach(function(p,i){var c=centros[f];if(!c){p.tx=p.tx||p.x;p.ty=p.ty||p.y;var tx=p.tx,ty=p.ty;p.x+=(tx-p.x)*dt*2;p.y+=(ty-p.y)*dt*2;}
   else{var cc=c[i%c.length],a=i*2.4+t*.3,r=8+((i*13)%28);p.x+=(cc[0]+Math.cos(a)*r-p.x)*dt*1.5;p.y+=(cc[1]+Math.sin(a)*r*.7-p.y)*dt*1.5;}
   A.set(p.el,{cx:p.x,cy:p.y});});});
},
sap_dinheiro:function(A){
 var gente=[{n:"sapateiro",tem:"sapatos",quer:"maçãs",x:70},{n:"pomareiro",tem:"maçãs",quer:"peixe",x:180},{n:"pescador",tem:"peixe",quer:"sapatos",x:290}];
 gente.forEach(function(g){A.pessoa(g.x,120,A.c.perg);A.t(g.x,140,g.n,{fill:A.c.perg,fs:11});A.t(g.x,62,"tem "+g.tem,{fill:A.c.verde,fs:10});A.t(g.x,74,"quer "+g.quer,{fill:A.c.verm,fs:10});});
 var moeda=false,msg=A.t(180,32,"Escambo: ninguém quer o que o outro tem",{fill:A.c.verm,fs:12});
 var ms=gente.map(function(){return A.e("circle",{r:6,fill:A.c.ouro,stroke:A.c.ouro2,opacity:0});});
 var b=A.btn(180,204,"inventar o dinheiro",function(){moeda=!moeda;b._t.textContent=moeda?"voltar ao escambo":"inventar o dinheiro";msg.textContent=moeda?"Com dinheiro, todos trocam":"Escambo: ninguém quer o que o outro tem";msg.setAttribute("fill",moeda?A.c.ouro:A.c.verm);A.som(moeda?523:220,.5);A.vib();},150);
 A.loop(function(t){ms.forEach(function(m,i){if(!moeda){m.setAttribute("opacity",0);return;}var k=A.ciclo(t+i*.66,2),a=gente[i].x,bx=gente[(i+1)%3].x;A.set(m,{cx:A.lerp(a,bx,A.ease(k)),cy:100-Math.sin(k*Math.PI)*30,opacity:1});});});
},
sap_imperios:function(A){
 var povos=[];for(var i=0;i<14;i++){var a=i/14*6.283;povos.push({x:180+Math.cos(a)*(60+(i%3)*22),y:115+Math.sin(a)*(45+(i%3)*14),c:[A.c.azul,A.c.verde,A.c.verm,A.c.vio,A.c.perg][i%5]});}
 povos.forEach(function(p){p.el=A.e("circle",{cx:p.x,cy:p.y,r:7,fill:p.c,opacity:.8});});
 var front=A.e("circle",{cx:180,cy:115,r:20,fill:"rgba(240,213,138,.1)",stroke:A.c.ouro,"stroke-width":2});A.t(180,119,"♛",{fill:A.c.ouro,fs:14});
 var lab=A.t(180,210,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,9),r=20+A.ease(Math.min(1,k/.8))*110;A.set(front,{r:r});var n=0;
  povos.forEach(function(p){var d=Math.hypot(p.x-180,(p.y-115)*1.3);if(d<r){n++;p.el.setAttribute("fill",A.lerp(0,1,1)?A.c.ouro:p.c);p.el.setAttribute("opacity",.95);}else{p.el.setAttribute("fill",p.c);p.el.setAttribute("opacity",.8);}});
  lab.textContent=n+" povos sob a mesma coroa";});
},
sap_religiao:function(A){
 var etapas=[["animismo","espíritos em tudo"],["politeísmo","muitos deuses"],["monoteísmo","um Deus para todos"],["lei natural","budismo e ideologias"]];
 var tit=A.t(180,40,"",{fill:A.c.ouro,fs:16}),sub=A.t(180,60,"",{fill:A.c.perg,fs:12});var pts=[];
 for(var i=0;i<24;i++)pts.push(A.e("circle",{r:3,fill:A.c.vio}));
 var f=0;var b=A.btn(180,204,"próxima etapa",function(){f=(f+1)%4;A.vib();A.som(262+f*60,.7);},120);
 A.loop(function(t,dt){var ff=Math.max(f,Math.min(3,Math.floor(t/5)));tit.textContent=etapas[ff][0];sub.textContent=etapas[ff][1];
  pts.forEach(function(p,i){var x,y;if(ff===0){x=30+(i%8)*43;y=100+Math.floor(i/8)*30+4*Math.sin(t*2+i);}
   else if(ff===1){var g=i%5;x=60+g*60+10*Math.cos(t+i);y=130+10*Math.sin(t+i);}
   else if(ff===2){var a=i/24*6.283+t*.3;x=180+Math.cos(a)*50;y=130+Math.sin(a)*30;}
   else{x=180+(i-12)*12;y=130+3*Math.sin(t*1.5+i*.5);}
   var cx=+p.getAttribute("cx")||x,cy=+p.getAttribute("cy")||y;A.set(p,{cx:cx+(x-cx)*dt*3,cy:cy+(y-cy)*dt*3,fill:ff===2&&i===0?A.c.ouro:A.c.vio});});});
},
sap_sucesso:function(A){
 var cam=[{n:"cristianismo",y:60,ganha:true},{n:"maniqueísmo",y:100},{n:"culto de Mitra",y:140},{n:"religiões antigas",y:180}];
 A.t(30,24,"306",{fill:A.c.ouro,fs:13});A.t(330,24,"1500",{fill:A.c.ouro,fs:13});
 cam.forEach(function(c){c.p=A.e("path",{d:"M40 120 Q120 "+c.y+" 200 "+c.y+" L320 "+c.y,stroke:c.ganha?A.c.ouro:A.c.vio,"stroke-width":2,fill:"none"});c.t=A.t(250,c.y-5,c.n,{fill:c.ganha?A.c.ouro:A.c.perg,fs:11});});
 var lab=A.t(180,210,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,9);cam.forEach(function(c){var op=c.ganha?1:(k<.5?1:Math.max(.08,1-(k-.5)*3));c.p.setAttribute("opacity",op);c.t.setAttribute("opacity",op);});
  lab.textContent=k<.5?"no ano 306, muitos futuros possíveis":"depois, só um parece ter existido";});
},
sap_ignorancia:function(A){
 A.e("rect",{x:40,y:40,width:280,height:140,rx:6,fill:"rgba(236,224,200,.06)",stroke:A.c.perg});
 A.e("path",{d:"M220 60 q40 10 60 40 q-10 40 -40 60 q-30 -20 -20 -60 z",fill:"rgba(143,212,154,.3)",stroke:A.c.verde});A.t(250,110,"Europa e África",{fill:A.c.verde,fs:10});
 var branco=[];for(var i=0;i<4;i++){var r=A.e("rect",{x:60+i*36,y:60+(i%2)*40,width:34,height:38,fill:"rgba(255,255,255,.75)",stroke:A.c.cinza,"stroke-dasharray":"3 3"});branco.push(r);
  (function(r,i){A.on(r,function(){r._f=1;A.som(330+i*40,.6);A.vib();});})(r,i);}
 var lab=A.t(180,204,"toque nos espaços em branco",{fill:A.c.cinza,fs:11});var amer=A.t(110,120,"América",{fill:A.c.azul,fs:13,opacity:0});
 A.loop(function(t,dt){var n=0;branco.forEach(function(r,i){if(t>2+i*1.5)r._f=r._f||.001;if(r._f){r._f=Math.min(1,r._f+dt);n++;}r.setAttribute("fill","rgba("+(r._f?"143,196,240,":"255,255,255,")+(r._f?.3*r._f:.75)+")");});
  amer.setAttribute("opacity",n>=4?1:0);if(n>=4)lab.textContent="1507: o branco ganha um nome";});
},
sap_imperio_ciencia:function(A){
 A.e("path",{d:"M0 160 Q180 150 360 160 L360 220 L0 220Z",fill:"rgba(143,196,240,.2)"});
 var sol=A.e("circle",{cx:180,cy:60,r:24,fill:"rgba(240,213,138,.25)",stroke:A.c.ouro});var ven=A.e("circle",{r:3,fill:"#222"});
 var navio=A.e("path",{d:"M-18 0 L18 0 L12 8 L-12 8Z M0 0 L0 -22 L14 -6 Z",fill:A.c.perg});
 var itens=["mapa","plantas","Vênus","colônia"],tx=itens.map(function(s,i){return A.t(60+i*80,196,s,{fill:A.c.ouro,fs:11,opacity:0});});
 A.loop(function(t){var k=A.ciclo(t,10);A.set(navio,{transform:"translate("+(20+k*320)+","+(156+2*Math.sin(t*3))+")"});
  var v=(k-.3)/.3;A.set(ven,{cx:A.lerp(156,204,Math.max(0,Math.min(1,v))),cy:62,opacity:v>0&&v<1?1:0});
  tx.forEach(function(e,i){e.setAttribute("opacity",k>.2+i*.18?1:0);});});
},
sap_credo:function(A){
 var dep=1000,linhas=[],tot=A.t(180,30,"",{fill:A.c.ouro,fs:13});var n=0;
 var bolo=A.e("circle",{cx:280,cy:120,r:20,fill:"rgba(240,213,138,.25)",stroke:A.c.ouro});A.t(280,190,"a economia",{fill:A.c.ouro,fs:11});
 var b=A.btn(110,204,"emprestar de novo",function(){if(n<6){n++;A.som(262+n*40,.4);A.vib();}},140);
 A.loop(function(t){var nn=Math.max(n,Math.min(6,Math.floor(t/1.8)));while(linhas.length<nn){var i=linhas.length,v=Math.round(dep*Math.pow(.9,i));
   var r=A.e("rect",{x:30,y:52+i*22,width:0,height:16,rx:3,fill:i%2?A.c.verde:A.c.azul});var tt=A.t(36,64+i*22,(i?"empréstimo ":"depósito ")+v,{fill:"#0a0820",fs:10,anchor:"start"});linhas.push({r:r,v:v});}
  var soma=0;linhas.forEach(function(l){soma+=l.v;var w=+l.r.getAttribute("width");l.r.setAttribute("width",w+(l.v/6-w)*.1);});
  tot.textContent="dinheiro em circulação: "+soma;A.set(bolo,{r:20+soma/120});});
},
sap_industria:function(A){
 var fogo=A.e("path",{fill:A.c.verm});A.e("rect",{x:60,y:110,width:70,height:50,rx:10,fill:"rgba(143,196,240,.25)",stroke:A.c.azul});A.t(95,176,"caldeira",{fill:A.c.azul,fs:11});
 A.e("rect",{x:170,y:70,width:30,height:90,fill:"none",stroke:A.c.perg});var pist=A.e("rect",{x:172,width:26,height:16,fill:A.c.perg});
 var haste=A.e("line",{stroke:A.c.perg,"stroke-width":3});var roda=A.e("circle",{cx:280,cy:100,r:34,fill:"none",stroke:A.c.ouro,"stroke-width":3});var raio=A.e("line",{stroke:A.c.ouro,"stroke-width":2});
 var vap=[];for(var i=0;i<6;i++)vap.push(A.e("circle",{r:4,fill:"#fff",opacity:0}));
 A.e("path",{d:"M130 125 L170 125",stroke:A.c.azul,"stroke-width":3});
 A.loop(function(t){var h=12+5*Math.sin(t*14);fogo.setAttribute("d","M70 180 Q95 "+(180-h-10)+" 120 180Z");
  var a=t*3,py=110+Math.sin(a)*28;A.set(pist,{y:py});var rx=280+Math.cos(a)*34,ry=100+Math.sin(a)*34;A.set(raio,{x1:280,y1:100,x2:rx,y2:ry});A.set(haste,{x1:185,y1:py,x2:rx,y2:ry});
  vap.forEach(function(v,i){var k=A.ciclo(t+i*.3,1.8);A.set(v,{cx:185+Math.sin(i+t)*6,cy:70-k*50,opacity:.5*(1-k),r:3+k*8});});});
},
sap_permanente:function(A){
 var eu=A.pessoa(180,130,A.c.ouro);var fam=[],inst=[];
 for(var i=0;i<6;i++){var a=i/6*6.283;fam.push({el:A.pessoa(180+Math.cos(a)*70,130+Math.sin(a)*40,A.c.verde,null,.8),l:A.e("line",{stroke:A.c.verde,opacity:.5})});}
 [["Estado",60,50],["mercado",300,50]].forEach(function(s){var g=A.e("rect",{x:s[1]-36,y:s[2]-14,width:72,height:28,rx:6,fill:"rgba(143,196,240,.15)",stroke:A.c.azul,opacity:0});var tt=A.t(s[1],s[2]+5,s[0],{fill:A.c.azul,fs:12,opacity:0});
  inst.push({g:g,t:tt,l:A.e("line",{x1:s[1],y1:s[2]+14,x2:180,y2:100,stroke:A.c.azul,opacity:0}),x:s[1],y:s[2]});});
 var lab=A.t(180,210,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,10),s=A.ease(Math.max(0,Math.min(1,(k-.3)/.4)));
  fam.forEach(function(f,i){var a=i/6*6.283,r=70+s*90;var x=180+Math.cos(a)*r,y=130+Math.sin(a)*40*(1+s);f.el.setAttribute("transform","translate("+x+","+y+") scale(.8)");f.el.setAttribute("opacity",1-s*.8);A.set(f.l,{x1:180,y1:115,x2:x,y2:y-15,opacity:.5*(1-s)});});
  inst.forEach(function(o){o.g.setAttribute("opacity",s);o.t.setAttribute("opacity",s);o.l.setAttribute("opacity",s*.7);});
  lab.textContent=k<.3?"a família e a aldeia cuidam de tudo":"o indivíduo, o Estado e o mercado";});
},
sap_felizes:function(A){
 A.e("line",{x1:30,y1:110,x2:330,y2:110,stroke:A.c.cinza,"stroke-dasharray":"4 4"});A.t(334,114,"patamar",{fill:A.c.cinza,fs:10,anchor:"start"});
 var pts=[],caminho=A.e("path",{fill:"none",stroke:A.c.ouro,"stroke-width":2.5});var v=0,alvo=0;
 var b1=A.btn(110,204,"ganhar na loteria",function(){v=-70;A.som(660,.6);A.vib();},130),b2=A.btn(250,204,"sofrer um acidente",function(){v=70;A.som(130,.8);A.vib();},140);
 var hist=[];A.loop(function(t,dt){if(t>1.5&&t<1.55&&v===0)v=-60;v+=(alvo-v)*dt*.35;hist.push(110+v);if(hist.length>150)hist.shift();
  var d="";hist.forEach(function(y,i){d+=(i?"L":"M")+(30+i*2)+" "+y;});caminho.setAttribute("d",d);});
},
sap_fim:function(A){
 var cam=[{n:"biológica",c:A.c.verde,x:70},{n:"ciborgue",c:A.c.azul,x:180},{n:"inorgânica",c:A.c.vio,x:290}];var sel=-1;
 var base=A.pessoa(180,190,A.c.ouro);A.t(180,212,"Homo sapiens",{fill:A.c.ouro,fs:11});
 cam.forEach(function(c,i){c.l=A.e("path",{d:"M180 150 Q180 110 "+c.x+" 80",stroke:c.c,"stroke-width":2,fill:"none",opacity:.4});
  var g=A.e("g",{});c.ci=A.e("circle",{cx:c.x,cy:60,r:22,fill:"rgba(20,14,48,.9)",stroke:c.c,"stroke-width":2},g);A.t(c.x,64,c.n,{fill:c.c,fs:10},g);
  A.on(g,function(){sel=i;A.som(330+i*110,.7);A.vib();});});
 var s1=A.e("circle",{cx:70,cy:60,r:10,fill:A.c.verde,opacity:0});var s2=A.e("rect",{x:170,y:50,width:20,height:20,fill:"none",stroke:A.c.azul,opacity:0});
 var s3=[];for(var i=0;i<8;i++)s3.push(A.e("rect",{width:3,height:3,fill:A.c.vio,opacity:0}));
 A.loop(function(t){var s=sel<0?Math.floor(t/3.5)%3:sel;cam.forEach(function(c,i){c.l.setAttribute("opacity",i===s?1:.25);c.ci.setAttribute("stroke-width",i===s?3.5:1.5);});
  s1.setAttribute("opacity",s===0?.4+.4*Math.sin(t*4):0);s2.setAttribute("opacity",s===1?1:0);s2.setAttribute("transform","rotate("+(t*60)+" 180 60)");
  s3.forEach(function(q,i){A.set(q,{x:280+((i*37+t*40)%24),y:50+((i*11+t*25)%20),opacity:s===2?1:0});});});
},
sap_deus:function(A){
 var g=A.pessoa(180,170,A.c.ouro);var halo=A.e("circle",{cx:180,cy:110,r:10,fill:"none",stroke:A.c.ouro,"stroke-width":1.5,opacity:0});
 var terra=A.e("circle",{cx:180,cy:110,r:0,fill:"rgba(143,196,240,.15)",stroke:A.c.azul});var q=A.t(180,36,"",{fill:A.c.ouro,fs:13});
 A.loop(function(t){var k=A.ciclo(t,10),s=A.ease(Math.min(1,k/.6));g.setAttribute("transform","translate(180,"+(170-s*30)+") scale("+(1+s*1.4)+")");
  A.set(halo,{r:18+s*30,opacity:s});A.set(terra,{r:s*70});q.textContent=k<.6?"de animal insignificante…":"…a deus. Para querer o quê?";});
}
};
for(var k in X)CENA_ANIM[k]=X[k];
})();
