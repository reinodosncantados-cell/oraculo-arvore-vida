/* História da Filosofia em cenas: as animações.
   Cada cena desenha no palco (SVG 360 x 220) com o ajudante A. Nada de imagens externas. */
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

var CENA_ANIM={
/* ---------- Era 1 ---------- */
tales:function(A){
 var mar=A.e("path",{fill:"rgba(143,196,240,.35)"}),borda=A.e("path",{fill:"none",stroke:A.c.azul,"stroke-width":1.5});
 var gota=A.e("circle",{r:5,fill:A.c.azul});
 var an=[];for(var i=0;i<3;i++)an.push(A.e("ellipse",{cx:180,cy:150,rx:1,ry:1,fill:"none",stroke:A.c.azul,"stroke-width":1.2,opacity:0}));
 var nomes=["nuvem","rio","planta","peixe","ar úmido","semente"],tx=nomes.map(function(n,i){return A.t(60+i*48,150,n,{fill:A.c.perg,fs:12,opacity:0});});
 A.loop(function(t){var d="M0 150 ";for(var x=0;x<=360;x+=12)d+="L"+x+" "+(150+3*Math.sin(x/20+t*2));borda.setAttribute("d",d);d+=" L360 220 L0 220Z";mar.setAttribute("d",d);
  var k=A.ciclo(t,7);var yg=k<.2?A.lerp(20,148,A.ease(k/.2)):-20;A.set(gota,{cx:180,cy:yg});
  an.forEach(function(e,i){var q=(k-.2-i*.06)/.4;if(q>0&&q<1){A.set(e,{rx:10+q*140,ry:3+q*14,opacity:1-q});}else A.set(e,{opacity:0});});
  tx.forEach(function(e,i){var q=(k-.35-i*.06)/.35;var y=150-Math.max(0,Math.min(1,q))*90+(i%2)*14;A.set(e,{y:y,opacity:q>0?Math.min(1,q*2)*(k<.92?1:(1-k)/.08):0});});});
 A.t(180,206,"ἀρχή: o princípio",{fill:A.c.ouro,fs:12});
},
anaximandro:function(A){
 var c=A.e("circle",{cx:180,cy:110,r:26,fill:"rgba(185,164,240,.25)",stroke:A.c.vio});A.t(180,114,"ápeiron",{fill:A.c.vio,fs:11});
 var ps=[];for(var i=0;i<22;i++)ps.push({el:A.e("circle",{r:4,fill:i%2?A.c.verm:A.c.azul}),a:i/22*6.283,q:i%2});
 A.t(70,30,"quente",{fill:A.c.verm,fs:12});A.t(290,30,"frio",{fill:A.c.azul,fs:12});
 A.loop(function(t){var k=A.ciclo(t,8),s=Math.sin(k*Math.PI);ps.forEach(function(p,i){var r=30+s*80*(0.6+0.4*((i*7)%5)/5);var a=p.a+t*.4*(p.q?1:-1);
  var bias=s*45*(p.q?-1:1);A.set(p.el,{cx:180+Math.cos(a)*r*.9+bias,cy:110+Math.sin(a)*r*.55});});
  A.set(c,{r:22+6*(1-s)});});
},
pitagoras:function(A){
 var cordas=[{r:1,n:"1:1",f:220},{r:.5,n:"2:1 oitava",f:440},{r:2/3,n:"3:2 quinta",f:330},{r:.75,n:"4:3 quarta",f:293.33}],vib=[0,0,0,0],ls=[];
 cordas.forEach(function(c,i){var y=40+i*40,x0=40,x1=40+260*c.r;A.e("line",{x1:x0,y1:y,x2:300,y2:y,stroke:"rgba(240,213,138,.15)"});
  A.e("circle",{cx:x0,cy:y,r:3,fill:A.c.ouro2});A.e("circle",{cx:x1,cy:y,r:3,fill:A.c.ouro2});
  var p=A.e("path",{stroke:A.c.ouro,"stroke-width":2,fill:"none"});ls.push({p:p,x0:x0,x1:x1,y:y});A.t(330,y+4,c.n.split(" ")[0],{fill:A.c.perg,fs:11});
  var hit=A.e("rect",{x:30,y:y-16,width:300,height:32,fill:"transparent"});A.on(hit,function(){vib[i]=1;A.som(c.f,1.6);A.vib();});});
 var tet=[];[[0],[1,2],[3,4,5],[6,7,8,9]].forEach(function(l,r){l.forEach(function(n,k){tet.push(A.e("circle",{cx:330-r*6+k*12-(l.length-1)*0,cy:182+r*0,r:0,fill:A.c.vio}));});});
 A.t(180,210,"toque nas cordas",{fill:A.c.cinza,fs:11});
 var auto=0;A.loop(function(t,dt){if(t>.8&&auto<4&&t>1+auto*1.6){vib[auto]=1;A.som(cordas[auto].f,1.4);auto++;}
  ls.forEach(function(l,i){vib[i]=Math.max(0,vib[i]-dt*.6);var d="M"+l.x0+" "+l.y;var n=24;for(var k=1;k<=n;k++){var x=l.x0+(l.x1-l.x0)*k/n;d+=" L"+x+" "+(l.y+Math.sin(k/n*Math.PI)*Math.sin(t*60/(cordas[i].r*3))*8*vib[i]);}l.p.setAttribute("d",d);});});
},
heraclito:function(A){
 A.e("path",{d:"M0 120 Q180 100 360 125 L360 190 Q180 170 0 190Z",fill:"rgba(143,196,240,.18)"});
 var ps=[];for(var i=0;i<46;i++)ps.push({el:A.e("circle",{r:1.8,fill:A.c.azul}),x:Math.random()*360,y:128+Math.random()*52,v:30+Math.random()*40});
 A.pessoa(180,170,A.c.ouro);var cont=A.t(180,206,"",{fill:A.c.perg,fs:12});
 var fogo=A.e("path",{fill:A.c.verm,opacity:.8});A.t(180,86,"πάντα ῥεῖ",{fill:A.c.ouro,fs:12});
 var n=0;A.loop(function(t,dt){ps.forEach(function(p){p.x+=p.v*dt;if(p.x>360){p.x=0;if(Math.abs(p.y-160)<30)n++;}A.set(p.el,{cx:p.x,cy:p.y+2*Math.sin(t*3+p.x/30)});});
  cont.textContent="águas novas que passaram por você: "+n;
  var h=18+6*Math.sin(t*7)+4*Math.sin(t*11);fogo.setAttribute("d","M170 60 Q180 "+(60-h*2)+" 190 60 Q180 66 170 60Z");});
},
parmenides:function(A){
 var ps=[];for(var i=0;i<30;i++)ps.push({el:A.e("circle",{r:3,fill:i%3?A.c.perg:A.c.azul}),x:Math.random()*360,y:Math.random()*200,vx:(Math.random()-.5)*80,vy:(Math.random()-.5)*60});
 var esf=A.e("circle",{cx:180,cy:110,r:0,fill:"url(#gp)"});var df=A.e("defs",{});var rg=A.e("radialGradient",{id:"gp",cx:"35%",cy:"35%"},df);
 A.e("stop",{offset:"0",  "stop-color":"#fff6d6"},rg);A.e("stop",{offset:"1","stop-color":A.c.ouro2},rg);
 var l1=A.t(90,30,"o que é",{fill:A.c.ouro,fs:13}),l2=A.t(270,30,"o que não é",{fill:A.c.cinza,fs:13});
 A.loop(function(t,dt){var k=A.ciclo(t,9);var calma=k<.3?0:Math.min(1,(k-.3)/.35);
  ps.forEach(function(p){p.x+=p.vx*dt*(1-calma);p.y+=p.vy*dt*(1-calma);if(p.x<0||p.x>360)p.vx*=-1;if(p.y<0||p.y>220)p.vy*=-1;
   var x=A.lerp(p.x,180,A.ease(calma)),y=A.lerp(p.y,110,A.ease(calma));A.set(p.el,{cx:x,cy:y,opacity:1-calma});});
  A.set(esf,{r:A.ease(calma)*48});A.set(l2,{opacity:1-.85*calma});});
},
zenao:function(A){
 A.e("line",{x1:20,y1:140,x2:340,y2:140,stroke:"rgba(236,224,200,.3)"});
 var aq=A.pessoa(30,138,A.c.ouro),tar=A.e("g",{});A.e("ellipse",{cx:0,cy:-6,rx:11,ry:7,fill:A.c.verde},tar);A.e("circle",{cx:12,cy:-6,r:3,fill:A.c.verde},tar);
 var st={a:30,b:180,passo:0,soma:0,anim:null},info=A.t(180,40,"Aquiles sai do 0; a tartaruga, do meio da pista.",{fill:A.c.perg,fs:12}),serie=A.t(180,62,"",{fill:A.c.ouro,fs:12});
 var marca=A.e("g",{});
 function passo(){if(st.anim)return;st.passo++;var alvo=st.b,novoB=st.b+(st.b-st.a)/2;st.anim={a0:st.a,a1:alvo,b0:st.b,b1:novoB,t:0};A.vib();
  A.e("line",{x1:alvo,y1:146,x2:alvo,y2:152,stroke:A.c.vio},marca);
  st.soma=0;for(var i=0;i<st.passo;i++)st.soma+=Math.pow(.5,i);var termos=[];for(i=0;i<Math.min(st.passo,5);i++)termos.push(i?("1/"+Math.pow(2,i)):"1");
  serie.textContent=termos.join(" + ")+(st.passo>5?" + …":"")+" = "+st.soma.toFixed(st.passo>6?4:3).replace(".",",")+"  (nunca passa de 2)";
  info.textContent="Passo "+st.passo+": ele chega aonde ela estava; ela andou mais um pouco.";}
 A.btn(120,190,"passo",passo);A.btn(240,190,"recomeçar",function(){st.a=30;st.b=180;st.passo=0;st.anim=null;while(marca.firstChild)marca.removeChild(marca.firstChild);serie.textContent="";info.textContent="Aquiles sai do 0; a tartaruga, do meio da pista.";});
 A.loop(function(t,dt){if(st.anim){st.anim.t+=dt*1.6;var k=A.ease(st.anim.t);st.a=A.lerp(st.anim.a0,st.anim.a1,k);st.b=A.lerp(st.anim.b0,st.anim.b1,k);if(st.anim.t>=1)st.anim=null;}
  if(st.b>340){st.b=340;}A.set(aq,{transform:"translate("+st.a+",138)"});A.set(tar,{transform:"translate("+st.b+",140)"});});
},
empedocles:function(A){
 var nomes=[["terra",A.c.ouro2],["água",A.c.azul],["ar",A.c.perg],["fogo",A.c.verm]],ps=[];
 nomes.forEach(function(n,g){A.t(45+g*90,26,n[0],{fill:n[1],fs:12});for(var i=0;i<9;i++)ps.push({el:A.e("circle",{r:5,fill:n[1],opacity:.9}),g:g,i:i,r:Math.random()});});
 var rot=A.t(180,206,"",{fill:A.c.ouro,fs:13});
 A.loop(function(t){var k=(Math.sin(t*.7)+1)/2;rot.textContent=k>.5?"Amor: tudo se mistura":"Ódio: cada raiz no seu lugar";
  ps.forEach(function(p){var a=p.i/9*6.283+t*.5+p.g;var sx=45+p.g*90+Math.cos(a)*18,sy=110+Math.sin(a)*18;
   var ang=(p.g*9+p.i)/36*6.283+t*.3,mx=180+Math.cos(ang)*(30+p.r*45),my=110+Math.sin(ang)*(25+p.r*40);
   var e=A.ease(k);A.set(p.el,{cx:A.lerp(sx,mx,e),cy:A.lerp(sy,my,e)});});});
},
democrito:function(A){
 A.e("rect",{x:20,y:20,width:320,height:170,rx:10,fill:"none",stroke:"rgba(240,213,138,.3)"});A.t(330,206,"vazio",{fill:A.c.cinza,fs:11,anchor:"end"});
 var formas=["circle","rect","path"],ps=[];
 function novo(x,y){var tipo=ps.length%3,cor=[A.c.ouro,A.c.azul,A.c.verm][tipo],el;
  if(tipo===0)el=A.e("circle",{r:5,fill:cor});else if(tipo===1)el=A.e("rect",{width:9,height:9,fill:cor});else el=A.e("path",{d:"M0 -6 L6 5 L-6 5Z",fill:cor});
  ps.push({el:el,x:x||40+Math.random()*280,y:y||40+Math.random()*130,vx:(Math.random()-.5)*120,vy:(Math.random()-.5)*120,tipo:tipo});}
 for(var i=0;i<18;i++)novo();
 var bg=A.e("rect",{x:20,y:20,width:320,height:170,fill:"transparent"});A.on(bg,function(ev){var r=bg.getBoundingClientRect();novo(20+(ev.clientX-r.left)/r.width*320,20+(ev.clientY-r.top)/r.height*170);A.vib();});
 A.t(30,206,"toque para lançar átomos",{fill:A.c.cinza,fs:11,anchor:"start"});
 A.loop(function(t,dt){ps.forEach(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<28||p.x>332)p.vx*=-1;if(p.y<28||p.y>182)p.vy*=-1;p.x=Math.max(28,Math.min(332,p.x));p.y=Math.max(28,Math.min(182,p.y));
   if(p.tipo===0)A.set(p.el,{cx:p.x,cy:p.y});else if(p.tipo===1)A.set(p.el,{x:p.x-4.5,y:p.y-4.5});else A.set(p.el,{transform:"translate("+p.x+","+p.y+") rotate("+(t*90%360)+")"});});
  for(var i=0;i<ps.length;i++)for(var j=i+1;j<ps.length;j++){var a=ps[i],b=ps[j],dx=a.x-b.x,dy=a.y-b.y;if(dx*dx+dy*dy<100){var vx=a.vx;a.vx=b.vx;b.vx=vx;var vy=a.vy;a.vy=b.vy;b.vy=vy;}}});
},
protagoras:function(A){
 var p1=A.pessoa(110,170,A.c.azul),p2=A.pessoa(250,170,A.c.verm);
 A.t(110,195,"“está frio”",{fill:A.c.azul,fs:12});A.t(250,195,"“está bom”",{fill:A.c.verm,fs:12});
 var vs=[];for(var i=0;i<10;i++)vs.push(A.e("path",{stroke:"rgba(236,224,200,.6)","stroke-width":1.4,fill:"none"}));
 A.t(180,30,"o mesmo vento",{fill:A.c.ouro,fs:13});
 A.loop(function(t){vs.forEach(function(v,i){var x=((t*90+i*40)%420)-60,y=60+(i%5)*20;v.setAttribute("d","M"+x+" "+y+" q15 -6 30 0 t30 0");});
  A.set(p1,{transform:"translate("+(110+Math.sin(t*40)*1.4)+",170)"});});
},
/* ---------- Era 2 ---------- */
socrates:function(A){
 var falas=[["Sócrates","O que é a coragem?"],["Laques","Ficar no posto e não fugir."],["Sócrates","E quem recua para vencer?"],["Laques","…também é corajoso."],["Sócrates","Então não sabemos o que é."]];
 A.pessoa(50,170,A.c.ouro);A.pessoa(310,170,A.c.azul);A.t(50,196,"Sócrates",{fill:A.c.ouro,fs:11});A.t(310,196,"Laques",{fill:A.c.azul,fs:11});
 var b=A.e("g",{}),r=A.e("rect",{rx:10,fill:"rgba(20,14,48,.9)",stroke:A.c.ouro2},b),tx=A.t(0,0,"",{fs:13},b);
 A.t(180,22,"certeza de saber",{fill:A.c.cinza,fs:10});A.e("rect",{x:110,y:28,width:140,height:6,rx:3,fill:"rgba(255,255,255,.1)"});var bar=A.e("rect",{x:110,y:28,height:6,rx:3,fill:A.c.verm});
 A.loop(function(t){var i=Math.floor(t/2.6)%(falas.length+1);if(i===falas.length){A.set(b,{opacity:0});A.set(bar,{width:0});return;}
  var f=falas[i],esq=f[0]==="Sócrates";tx.textContent=f[1];var w=Math.max(120,f[1].length*6.4);A.set(b,{opacity:1,transform:"translate("+(esq?40+w/2:320-w/2)+","+(70+(i%2)*28)+")"});
  A.set(r,{x:-w/2,y:-15,width:w,height:26});A.set(tx,{y:3});A.set(bar,{width:140*(1-i/(falas.length-1))});});
},
platao_caverna:function(A){
 var parede=A.e("rect",{x:0,y:0,width:120,height:220,fill:"rgba(60,40,30,.5)"});
 var fogo=A.e("path",{fill:"#f0a050"});var luzF=A.e("circle",{cx:290,cy:150,r:40,fill:"rgba(240,160,80,.15)"});
 A.e("line",{x1:180,y1:150,x2:270,y2:150,stroke:"rgba(236,224,200,.3)","stroke-width":2});
 var objs=[],sombras=[];for(var i=0;i<3;i++){objs.push(A.e("path",{d:i===1?"M-6 0 L0 -18 L6 0Z":"M-7 0 L-7 -12 L7 -12 L7 0Z",fill:A.c.perg}));sombras.push(A.e("path",{d:i===1?"M-12 0 L0 -36 L12 0Z":"M-14 0 L-14 -24 L14 -24 L14 0Z",fill:"rgba(0,0,0,.65)"}));}
 var pres=[];for(i=0;i<3;i++){pres.push(A.pessoa(150+i*14,200,A.c.cinza,null,.8));}
 var sol=A.e("circle",{cx:330,cy:30,r:0,fill:"#fff3c0"});var raio=A.e("path",{fill:"rgba(255,243,192,.0)"});
 var livre=0,liv=A.pessoa(178,200,A.c.ouro,null,.8);var rot=A.t(240,30,"",{fill:A.c.ouro,fs:12});
 var bt=A.btn(300,205,"soltar",function(){livre=livre?0:.001;bt._t.textContent=livre?"voltar":"soltar";A.vib();});
 A.loop(function(t,dt){var h=10+4*Math.sin(t*9);fogo.setAttribute("d","M282 160 Q290 "+(160-h*2)+" 298 160Z");A.set(luzF,{r:36+3*Math.sin(t*7)});
  objs.forEach(function(o,i){var x=180+((t*22+i*30)%90);A.set(o,{transform:"translate("+x+",146)"});var sx=110-(x-180)*.6;A.set(sombras[i],{transform:"translate(108,"+(80+(x-180)*.4)+") scale("+(1+(x-180)/200)+")",opacity:.4+.3*Math.sin(t*9)});});
  if(livre){livre=Math.min(1,livre+dt*.35);}var e=A.ease(livre);A.set(liv,{transform:"translate("+A.lerp(178,320,e)+","+A.lerp(200,70,e)+") scale(.8)"});
  A.set(sol,{r:e*22});A.set(parede,{opacity:1-.5*e});rot.textContent=e>.9?"a Ideia do Bem":(e>0?"subindo…":"");});
},
platao_cidade:function(A){
 var cam=[["razão","governantes",A.c.ouro,50],["ânimo","guardiões",A.c.verm,105],["apetite","produtores",A.c.verde,160]];
 A.t(90,24,"alma",{fill:A.c.cinza,fs:12});A.t(270,24,"cidade",{fill:A.c.cinza,fs:12});
 var bs=cam.map(function(c){var g=A.e("g",{});A.e("rect",{x:30,y:c[3]-20,width:120,height:40,rx:8,fill:"rgba(20,14,48,.8)",stroke:c[2]},g);A.t(90,c[3]+5,c[0],{fill:c[2],fs:14},g);
  A.e("rect",{x:210,y:c[3]-20,width:120,height:40,rx:8,fill:"rgba(20,14,48,.8)",stroke:c[2]},g);A.t(270,c[3]+5,c[1],{fill:c[2],fs:14},g);
  var l=A.e("line",{x1:150,y1:c[3],x2:210,y2:c[3],stroke:c[2],"stroke-dasharray":"4 4"},g);return {g:g,l:l};});
 var just=A.t(180,206,"justiça: cada parte faz o que é seu",{fill:A.c.ouro,fs:13,opacity:0});
 A.loop(function(t){var k=A.ciclo(t,8);bs.forEach(function(b,i){var q=(k-i*.12)/.15;var ok=q>1;A.set(b.g,{transform:"translate("+(ok?0:(i%2?14:-14)*Math.sin(t*5))+",0)",opacity:.4+.6*Math.min(1,Math.max(0,q))});A.set(b.l,{"stroke-dashoffset":-t*20});});
  A.set(just,{opacity:k>.5?1:0});});
},
aristoteles_causas:function(A){
 var est=A.e("path",{d:"M150 190 L150 120 Q150 70 180 60 Q210 70 210 120 L210 190Z",fill:"#b08040",stroke:A.c.ouro2});
 var forma=A.e("path",{d:"M165 190 L168 120 Q170 96 180 92 Q190 96 192 120 L195 190 M180 92 m-12 -12 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0",fill:"none",stroke:A.c.ouro,"stroke-width":2,opacity:0});
 var mart=A.e("g",{opacity:0});A.e("rect",{x:-3,y:-24,width:6,height:28,fill:A.c.perg},mart);A.e("rect",{x:-10,y:-30,width:20,height:9,rx:2,fill:A.c.cinza},mart);
 var alvo=A.e("g",{opacity:0,transform:"translate(300,60)"});[18,12,6].forEach(function(r,i){A.e("circle",{r:r,fill:"none",stroke:i===2?A.c.ouro:A.c.verm},alvo);});
 var nomes=[["matéria",A.c.ouro2],["forma",A.c.ouro],["eficiente",A.c.perg],["final",A.c.verm]],tx=nomes.map(function(n,i){return A.t(50,60+i*32,n[0],{fill:n[1],fs:14,opacity:.25});});
 A.loop(function(t){var k=A.ciclo(t,10),fase=Math.floor(k*5);tx.forEach(function(e,i){A.set(e,{opacity:i===fase?1:(i<fase?.55:.2)});});
  A.set(forma,{opacity:fase>=1?1:0});A.set(mart,{opacity:fase===2?1:0,transform:"translate(240,"+(110+8*Math.sin(t*14))+") rotate("+(-30+25*Math.sin(t*14))+")"});
  A.set(alvo,{opacity:fase>=3?1:0});A.set(est,{fill:fase>=1?"#c49450":"#8a6030"});});
},
aristoteles_logica:function(A){
 var c1=A.e("circle",{cx:180,cy:110,r:88,fill:"rgba(185,164,240,.12)",stroke:A.c.vio}),l1=A.t(180,36,"mortais",{fill:A.c.vio,fs:12});
 var c2=A.e("circle",{cx:180,cy:120,r:0,fill:"rgba(240,213,138,.15)",stroke:A.c.ouro}),l2=A.t(180,82,"homens",{fill:A.c.ouro,fs:12,opacity:0});
 var s=A.e("circle",{r:6,fill:A.c.verm}),ls=A.t(0,0,"Sócrates",{fill:A.c.verm,fs:11});
 var cn=A.t(180,212,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,9);A.set(c2,{r:A.ease(k/.25)*46});A.set(l2,{opacity:k>.2?1:0});
  var q=A.ease((k-.35)/.3),x=A.lerp(330,180,q),y=A.lerp(30,128,q);A.set(s,{cx:x,cy:y});A.set(ls,{x:x,y:y-10});
  cn.textContent=k<.25?"todo homem é mortal":k<.65?"Sócrates é homem":"logo, Sócrates é mortal";});
},
aristoteles_etica:function(A){
 var x=180,arr=false;A.e("rect",{x:40,y:106,width:280,height:8,rx:4,fill:"rgba(255,255,255,.1)"});
 var grad=A.e("defs",{});var lg=A.e("linearGradient",{id:"ge"},grad);A.e("stop",{offset:0,"stop-color":A.c.azul},lg);A.e("stop",{offset:.5,"stop-color":A.c.ouro},lg);A.e("stop",{offset:1,"stop-color":A.c.verm},lg);
 A.e("rect",{x:40,y:106,width:280,height:8,rx:4,fill:"url(#ge)",opacity:.7});
 A.t(40,140,"covardia",{fill:A.c.azul,fs:12,anchor:"start"});A.t(320,140,"temeridade",{fill:A.c.verm,fs:12,anchor:"end"});
 var bola=A.e("circle",{cy:110,r:12,fill:A.c.ouro,stroke:"#fff","stroke-width":1.5}),nome=A.t(180,70,"",{fs:18,fill:A.c.ouro});
 var area=A.e("rect",{x:20,y:80,width:320,height:60,fill:"transparent"});area.style.touchAction="none";area.style.cursor="grab";
 function mv(ev){var r=area.getBoundingClientRect();x=Math.max(40,Math.min(320,20+(ev.clientX-r.left)/r.width*320));arr=true;}
 area.addEventListener("pointerdown",function(e){area.setPointerCapture(e.pointerId);mv(e);});area.addEventListener("pointermove",function(e){if(e.buttons)mv(e);});
 A.t(180,190,"arraste o marcador",{fill:A.c.cinza,fs:11});
 A.loop(function(t){if(!arr)x=180+120*Math.sin(t*.8);A.set(bola,{cx:x});var d=(x-180)/140;
  nome.textContent=Math.abs(d)<.18?"coragem":(d<0?"covardia":"temeridade");A.set(nome,{fill:Math.abs(d)<.18?A.c.ouro:(d<0?A.c.azul:A.c.verm)});});
},
/* ---------- Era 3 ---------- */
cinicos:function(A){
 var sol=A.e("circle",{cx:300,cy:40,r:20,fill:"#fff3c0"});
 var lant=A.e("g",{});A.e("line",{x1:0,y1:-30,x2:0,y2:-12,stroke:A.c.perg},lant);A.e("rect",{x:-7,y:-12,width:14,height:18,rx:3,fill:"rgba(240,213,138,.4)",stroke:A.c.ouro},lant);var chama=A.e("circle",{cx:0,cy:-3,r:3,fill:"#ffcf60"},lant);
 var dio=A.pessoa(150,180,A.c.ouro);var ale=A.pessoa(300,180,A.c.vio);var sombra=A.e("rect",{x:120,y:182,width:60,height:6,fill:"rgba(0,0,0,.4)"});
 var fala=A.t(180,206,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,10);A.set(lant,{transform:"translate("+(150+16+6*Math.sin(t*2))+",150) rotate("+(10*Math.sin(t*2))+")"});A.set(chama,{r:2.5+Math.sin(t*12)});
  var ax=k<.45?300:(k<.7?A.lerp(300,190,(k-.45)/.25):A.lerp(190,300,Math.min(1,(k-.7)/.2)));A.set(ale,{transform:"translate("+ax+",180)"});
  A.set(sol,{cx:k>.5&&k<.75?190:300});
  fala.textContent=k<.4?"“Procuro um homem.”":k<.7?"Alexandre: “Pede o que quiseres.”":"“Sai da frente do meu sol.”";});
},
ceticos:function(A){
 var g=A.e("g",{transform:"translate(180,70)"});A.e("line",{x1:0,y1:0,x2:0,y2:110,stroke:A.c.perg,"stroke-width":2},g);A.e("path",{d:"M-30 116 L30 116 L0 106Z",fill:A.c.perg},g);
 var braco=A.e("g",{},g);A.e("line",{x1:-110,y1:0,x2:110,y2:0,stroke:A.c.ouro,"stroke-width":3},braco);
 var pe=A.e("g",{},braco),pd=A.e("g",{},braco);
 [[pe,-100,"a favor",A.c.azul],[pd,100,"contra",A.c.verm]].forEach(function(p){A.e("line",{x1:p[1],y1:0,x2:p[1],y2:40,stroke:"rgba(236,224,200,.4)"},p[0]);A.e("path",{d:"M"+(p[1]-26)+" 40 L"+(p[1]+26)+" 40 L"+(p[1]+18)+" 50 L"+(p[1]-18)+" 50Z",fill:p[3]},p[0]);A.t(p[1],66,p[2],{fill:p[3],fs:12},p[0]);});
 var paz=A.t(180,26,"",{fill:A.c.ouro,fs:14});
 A.loop(function(t){var k=A.ciclo(t,9),amp=k<.6?18*(1-k/.6):0;var a=amp*Math.sin(t*3);A.set(braco,{transform:"rotate("+a+")"});
  [pe,pd].forEach(function(p,i){var ang=a*Math.PI/180,x=(i?100:-100);p.setAttribute("transform","rotate("+(-a)+" "+x+" 0)");});
  paz.textContent=k<.6?"razões de mesmo peso…":(k<.8?"epoché: suspendo o juízo":"ataraxia: tranquilidade");});
},
epicuro:function(A){
 var ps=[];for(var i=0;i<12;i++)ps.push({el:A.e("circle",{r:4,fill:A.c.ouro}),x:30+i*27,y:-Math.random()*200,d:i===5?1:0});
 var cl=A.t(180,206,"",{fill:A.c.ouro,fs:12});
 A.loop(function(t,dt){ps.forEach(function(p){p.y+=60*dt;var x=p.x;if(p.d&&p.y>80){x=p.x+Math.min(30,(p.y-80)*.35);}
  if(p.y>230){p.y=-10;}A.set(p.el,{cx:x,cy:p.y,fill:p.d?A.c.verm:A.c.ouro});});
  cl.textContent=Math.floor(t/4)%2?"a morte nada é para nós":"um pequeno desvio: o clinamen";});
},
estoicos:function(A){
 var itens=[["meu juízo",1],["o clima",0],["meu desejo",1],["o que pensam de mim",0],["minha aversão",1],["meu corpo adoecer",0],["meu impulso de agir",1],["meu cargo",0]];
 A.e("rect",{x:14,y:110,width:156,height:70,rx:10,fill:"rgba(143,212,154,.1)",stroke:A.c.verde});A.t(92,198,"depende de mim",{fill:A.c.verde,fs:12});
 A.e("rect",{x:190,y:110,width:156,height:70,rx:10,fill:"rgba(240,154,138,.1)",stroke:A.c.verm});A.t(268,198,"não depende",{fill:A.c.verm,fs:12});
 var i=0,acertos=0,card=A.e("g",{transform:"translate(180,50)"}),cr=A.e("rect",{x:-90,y:-18,width:180,height:36,rx:10,fill:"rgba(20,14,48,.95)",stroke:A.c.ouro},card),ct=A.t(0,5,"",{fill:A.c.perg,fs:14},card);
 var placar=A.t(180,94,"toque na caixa certa",{fill:A.c.cinza,fs:11}),pos={e:[],d:[]};
 function mostra(){if(i>=itens.length){ct.textContent="pronto: "+acertos+" de "+itens.length;return;}ct.textContent=itens[i][0];}
 function escolhe(lado){if(i>=itens.length){i=0;acertos=0;pos={e:[],d:[]};limpa();mostra();return;}var certo=itens[i][1]===lado;if(certo)acertos++;A.vib();
  var alvo=itens[i][1]?"e":"d",n=pos[alvo].length;var tx=A.t((alvo==="e"?40:216)+(n%2)*66,130+Math.floor(n/2)*14,itens[i][0],{fill:certo?A.c.perg:A.c.verm,fs:10,anchor:"start"},caixa);pos[alvo].push(tx);
  placar.textContent=certo?"isso":"para Epicteto, "+(itens[i][1]?"depende de nós":"não depende de nós");i++;mostra();}
 var caixa=A.e("g",{});function limpa(){while(caixa.firstChild)caixa.removeChild(caixa.firstChild);}
 var he=A.e("rect",{x:14,y:110,width:156,height:70,fill:"transparent"}),hd=A.e("rect",{x:190,y:110,width:156,height:70,fill:"transparent"});
 A.on(he,function(){escolhe(1);});A.on(hd,function(){escolhe(0);});mostra();
 A.loop(function(t){A.set(card,{transform:"translate(180,"+(50+2*Math.sin(t*2))+")"});});
},
plotino:function(A){
 var nomes=[["Uno",A.c.ouro,0],["Intelecto",A.c.perg,38],["Alma",A.c.vio,70],["mundo sensível",A.c.cinza,98]];
 var an=nomes.map(function(n,i){var c=A.e("circle",{cx:180,cy:110,r:Math.max(14,n[2]),fill:i?"none":"#fff3c0",stroke:n[1],"stroke-width":i?1.5:0,opacity:0});var tx=A.t(180,110-n[2]-6+(i?0:4),i?n[0]:"",{fill:n[1],fs:12,opacity:0});return {c:c,tx:tx};});
 A.t(180,114,"Uno",{fill:"#4a3a10",fs:12});
 var alma=A.e("circle",{r:4,fill:A.c.vio});
 A.loop(function(t){var k=A.ciclo(t,10);an.forEach(function(a,i){var q=Math.min(1,Math.max(0,(k-i*.1)/.12));A.set(a.c,{opacity:q*(1-i*.15)});A.set(a.tx,{opacity:q});});
  A.set(an[0].c,{r:14+2*Math.sin(t*3)});var vq=Math.max(0,(k-.55)/.4),r=A.lerp(98,8,A.ease(vq));A.set(alma,{cx:180+r*Math.cos(t),cy:110+r*Math.sin(t),opacity:k>.55?1:0});});
},
/* ---------- Era 4 ---------- */
agostinho:function(A){
 var versos=["Feliz o homem","que não anda","no conselho","dos ímpios"];
 A.t(60,40,"memória",{fill:A.c.vio,fs:12});A.t(180,40,"atenção",{fill:A.c.ouro,fs:12});A.t(300,40,"expectativa",{fill:A.c.azul,fs:12});
 var bm=A.e("rect",{x:20,y:60,height:24,rx:6,fill:"rgba(185,164,240,.5)"}),be=A.e("rect",{y:60,height:24,rx:6,fill:"rgba(143,196,240,.5)"});
 var at=A.e("rect",{y:56,width:6,height:32,fill:A.c.ouro});var vtx=A.t(180,130,"",{fill:A.c.perg,fs:18});
 A.t(180,170,"recitar um salmo:",{fill:A.c.cinza,fs:11});A.t(180,186,"a expectativa diminui, a memória aumenta",{fill:A.c.cinza,fs:11});
 A.loop(function(t){var k=A.ciclo(t,10),x=20+320*Math.min(1,k/.9);A.set(bm,{width:x-20});A.set(be,{x:x,width:Math.max(0,340-x)});A.set(at,{x:x-3});
  var vi=Math.min(versos.length-1,Math.floor(k/.9*versos.length));vtx.textContent=k<.9?versos[vi]:"…";});
},
boecio:function(A){
 var roda=A.e("g",{});A.e("circle",{cx:0,cy:0,r:70,fill:"none",stroke:A.c.ouro2,"stroke-width":3},roda);
 for(var i=0;i<8;i++){A.e("line",{x1:0,y1:0,x2:70*Math.cos(i*Math.PI/4),y2:70*Math.sin(i*Math.PI/4),stroke:A.c.ouro2},roda);}
 var figs=[];for(i=0;i<4;i++)figs.push(A.pessoa(0,0,[A.c.ouro,A.c.azul,A.c.verm,A.c.verde][i],null,.6));
 A.t(180,206,"sobe, cai, sobe: é a regra do jogo",{fill:A.c.perg,fs:12});
 A.loop(function(t){var a=t*.5;A.set(roda,{transform:"translate(180,105) rotate("+(a*57.3)+")"});
  figs.forEach(function(f,i){var b=a+i*Math.PI/2;A.set(f,{transform:"translate("+(180+78*Math.cos(b))+","+(105+78*Math.sin(b)+10)+") scale(.6)"});});});
},
isla:function(A){
 var pts=[["Atenas",95,85],["Alexandria",120,150],["Bagdá",290,95],["Córdoba",25,90],["Toledo",45,62],["Paris",75,30]];
 var rota=[0,2,3,4,5],linhas=[];pts.forEach(function(p){A.e("circle",{cx:p[1],cy:p[2],r:4,fill:A.c.ouro2});A.t(p[1],p[2]-8,p[0],{fill:A.c.perg,fs:11});});
 for(var i=0;i<rota.length-1;i++){var a=pts[rota[i]],b=pts[rota[i+1]];linhas.push(A.e("path",{d:"M"+a[1]+" "+a[2]+" Q"+((a[1]+b[1])/2)+" "+(Math.min(a[2],b[2])-30)+" "+b[1]+" "+b[2],fill:"none",stroke:A.c.vio,"stroke-width":2,"stroke-dasharray":"400","stroke-dashoffset":400}));}
 var livro=A.e("rect",{width:10,height:12,rx:1,fill:A.c.ouro});var leg=A.t(180,196,"",{fill:A.c.ouro,fs:12});
 var homem=A.pessoa(240,180,A.c.vio,null,.7);
 A.loop(function(t){var k=A.ciclo(t,12);var seg=Math.min(linhas.length-1,Math.floor(k*linhas.length/.85));
  linhas.forEach(function(l,i){var q=Math.min(1,Math.max(0,(k*linhas.length/.85)-i));l.setAttribute("stroke-dashoffset",400*(1-q));});
  var p=pts[rota[Math.min(rota.length-1,seg+1)]];A.set(livro,{x:p[1]-5,y:p[2]-20});
  leg.textContent=["grego → árabe (séc. IX)","comentários em Córdoba (séc. XII)","árabe → latim em Toledo","Aristóteles em Paris (séc. XIII)"][seg];
  A.set(homem,{transform:"translate(260,"+(170+5*Math.sin(t*1.5))+") scale(.7)"});});
 A.t(290,212,"homem suspenso: “sei que sou”",{fill:A.c.vio,fs:10});
},
anselmo:function(A){
 A.e("rect",{x:20,y:40,width:150,height:120,rx:12,fill:"rgba(185,164,240,.1)",stroke:A.c.vio});A.t(95,32,"no pensamento",{fill:A.c.vio,fs:12});
 A.e("rect",{x:190,y:40,width:150,height:120,rx:12,fill:"rgba(240,213,138,.08)",stroke:A.c.ouro});A.t(265,32,"na realidade",{fill:A.c.ouro,fs:12});
 var est=A.e("circle",{r:14,fill:A.c.ouro}),est2=A.e("circle",{r:20,fill:"none",stroke:A.c.verm,"stroke-dasharray":"3 3"});var tx=A.t(180,196,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,10);if(k<.35){A.set(est,{cx:95,cy:100,opacity:1});A.set(est2,{opacity:0});tx.textContent="o maior que se pode pensar, só no pensamento?";}
  else if(k<.65){A.set(est,{cx:95,cy:100});A.set(est2,{cx:180,cy:100,r:24+4*Math.sin(t*4),opacity:1});tx.textContent="então algo maior poderia ser pensado: existir também na realidade";}
  else{var q=A.ease((k-.65)/.2);A.set(est,{cx:A.lerp(95,180,q),cy:100,r:14+q*8});A.set(est2,{opacity:0});tx.textContent="Anselmo: logo, existe também na realidade";}});
},
tomas:function(A){
 var gs=[];for(var i=0;i<5;i++){var g=A.e("g",{});var r=24-i*1.5;var d="";for(var k=0;k<12;k++){var a=k/12*6.283;d+=(k?"L":"M")+(Math.cos(a)*(r+5))+" "+(Math.sin(a)*(r+5))+" L"+(Math.cos(a+.26)*(r+5))+" "+(Math.sin(a+.26)*(r+5))+" L"+(Math.cos(a+.26)*r)+" "+(Math.sin(a+.26)*r)+" L"+(Math.cos(a+.52)*r)+" "+(Math.sin(a+.52)*r);}
  A.e("path",{d:d+"Z",fill:i===0?"rgba(240,213,138,.35)":"rgba(185,164,240,.2)",stroke:i===0?A.c.ouro:A.c.vio},g);A.e("circle",{r:4,fill:A.c.perg},g);gs.push({g:g,x:60+i*60,y:100+(i%2)*18,r:r});}
 var luz=A.e("circle",{cx:60,cy:100,r:40,fill:"rgba(255,243,192,.08)"});A.t(60,150,"primeiro motor",{fill:A.c.ouro,fs:11});
 var leg=A.t(180,200,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){gs.forEach(function(g,i){A.set(g.g,{transform:"translate("+g.x+","+g.y+") rotate("+((i%2?-1:1)*t*40*(24/g.r))+")"});});
  A.set(luz,{r:36+5*Math.sin(t*2)});leg.textContent=Math.floor(t/4)%2?"a série não pode ir ao infinito":"cada roda é movida pela anterior";});
},
ockham:function(A){
 var ents=[["explicação",180,110,1],["forma oculta",80,60,0],["essência à parte",280,60,0],["universal real",80,160,0],["qualidade extra",280,160,0]];
 var es=ents.map(function(e){var g=A.e("g",{});A.e("circle",{cx:e[1],cy:e[2],r:e[3]?28:22,fill:e[3]?"rgba(240,213,138,.2)":"rgba(185,164,240,.15)",stroke:e[3]?A.c.ouro:A.c.vio},g);A.t(e[1],e[2]+4,e[0],{fill:e[3]?A.c.ouro:A.c.vio,fs:10},g);return g;});
 var nav=A.e("line",{stroke:"#dfe8ff","stroke-width":3});
 A.loop(function(t){var k=A.ciclo(t,8),x=A.lerp(-40,400,A.ease(k/.6));A.set(nav,{x1:x-30,y1:20,x2:x+30,y2:200,opacity:k<.6?1:0});
  es.forEach(function(g,i){if(!ents[i][3]){var cort=x>ents[i][1];A.set(g,{opacity:cort&&k<.95?.12:1,transform:cort&&k<.95?"translate(0,10)":""});}});});
},
/* ---------- Era 5 ---------- */
maquiavel:function(A){
 var rap=A.e("g",{transform:"translate(100,110)"});A.e("path",{d:"M-30 10 L0 -20 L30 10 L0 25Z",fill:"#d07a3a"},rap);A.e("path",{d:"M-22 -4 L-14 -34 L-6 -12Z M22 -4 L14 -34 L6 -12Z",fill:"#d07a3a"},rap);A.e("circle",{cx:-8,cy:0,r:2.5,fill:"#111"},rap);A.e("circle",{cx:8,cy:0,r:2.5,fill:"#111"},rap);
 var leao=A.e("g",{transform:"translate(260,110)"});var juba=A.e("g",{},leao);for(var i=0;i<16;i++){var a=i/16*6.283;A.e("line",{x1:0,y1:0,x2:Math.cos(a)*40,y2:Math.sin(a)*40,stroke:"#c9902a","stroke-width":6,"stroke-linecap":"round"},juba);}
 A.e("circle",{r:24,fill:"#e0b050"},leao);A.e("circle",{cx:-8,cy:-4,r:2.5,fill:"#111"},leao);A.e("circle",{cx:8,cy:-4,r:2.5,fill:"#111"},leao);
 var rede=A.e("path",{d:"M60 170 L140 170 M70 160 L130 180 M70 180 L130 160",stroke:A.c.cinza,fill:"none"});var lobos=A.t(260,190,"lobos",{fill:A.c.cinza,fs:12});A.t(100,195,"armadilhas",{fill:A.c.cinza,fs:12});
 var leg=A.t(180,30,"",{fill:A.c.ouro,fs:13});
 A.loop(function(t){var k=A.ciclo(t,8);var r=k<.5;A.set(rap,{opacity:r?1:.35,transform:"translate(100,"+(110+(r?3*Math.sin(t*6):0))+")"});A.set(leao,{opacity:r?.35:1,transform:"translate(260,110) scale("+(r?1:1+.06*Math.sin(t*10))+")"});
  leg.textContent=r?"a raposa reconhece as armadilhas":"o leão espanta os lobos";A.set(juba,{transform:"rotate("+(t*10)+")"});});
},
ciencia:function(A){
 var helio=0,mod=A.t(180,206,"",{fill:A.c.perg,fs:12});
 var sol=A.e("circle",{r:16,fill:"#ffd070"}),terra=A.e("circle",{r:7,fill:A.c.azul}),lua=A.e("circle",{r:3,fill:A.c.perg});
 var jup=A.e("circle",{r:10,fill:"#d9a070"}),luas=[0,1,2,3].map(function(){return A.e("circle",{r:2,fill:"#fff"});});
 var orb=A.e("circle",{cx:180,cy:105,r:60,fill:"none",stroke:"rgba(236,224,200,.15)"});var orbJ=A.e("circle",{cx:180,cy:105,r:92,fill:"none",stroke:"rgba(236,224,200,.1)"});
 var bt=A.btn(310,24,"trocar",function(){helio=1-helio;A.vib();},70);var tr=0;
 A.loop(function(t,dt){tr+=(helio-tr)*Math.min(1,dt*2);var e=A.ease(tr);
  var cx=180,cy=105;var ts=t*.6,tj=t*.25;
  var sx=A.lerp(cx+60*Math.cos(ts),cx,e),sy=A.lerp(cy+60*Math.sin(ts)*.8,cy,e),tx=A.lerp(cx,cx+60*Math.cos(ts),e),ty=A.lerp(cy,cy+60*Math.sin(ts)*.8,e);
  A.set(sol,{cx:sx,cy:sy});A.set(terra,{cx:tx,cy:ty});A.set(lua,{cx:tx+14*Math.cos(t*3),cy:ty+14*Math.sin(t*3)});
  var jx=A.lerp(cx+92*Math.cos(tj),cx+92*Math.cos(tj),1),jy=cy+92*Math.sin(tj)*.8;A.set(jup,{cx:jx,cy:jy});luas.forEach(function(l,i){A.set(l,{cx:jx+(14+i*4)*Math.cos(t*(2.4-i*.4)+i),cy:jy+(3)*Math.sin(t*(2.4-i*.4)+i)});});
  A.set(orb,{cx:A.lerp(tx,cx,e)===cx?cx:cx,cy:cy,opacity:1});mod.textContent=e>.5?"o Sol no centro (Copérnico, 1543)":"a Terra no centro (Ptolomeu)";});
},
bacon:function(A){
 var nat=A.e("g",{});A.e("path",{d:"M60 170 Q120 100 180 150 T300 130 L300 190 L60 190Z",fill:"rgba(143,212,154,.3)"},nat);A.e("circle",{cx:280,cy:60,r:16,fill:"#ffd070"},nat);
 for(var i=0;i<5;i++)A.e("path",{d:"M"+(90+i*45)+" 175 l0 -26 m-8 8 l8 -8 l8 8",stroke:A.c.verde,fill:"none","stroke-width":2},nat);
 var nomes=["tribo","caverna","foro","teatro"],nv=nomes.map(function(n,i){var g=A.e("g",{});A.e("ellipse",{cx:0,cy:0,rx:52,ry:30,fill:"rgba(138,132,168,.75)"},g);A.t(0,4,"ídolos d"+(i===2?"o ":"a ")+n,{fill:"#fff",fs:11},g);
  var o={g:g,on:1,x:70+i*75,y:110};A.on(g,function(){o.on=0;A.vib();});return o;});
 var leg=A.t(180,24,"toque nas névoas",{fill:A.c.cinza,fs:11});
 A.loop(function(t){var lim=0;nv.forEach(function(n,i){if(!n.on)lim++;A.set(n.g,{transform:"translate("+(n.x+6*Math.sin(t+i))+","+(n.y+4*Math.cos(t*1.3+i))+")",opacity:n.on?1:0});n.g.style.pointerEvents=n.on?"auto":"none";});
  A.set(nat,{opacity:.25+.75*lim/4});if(lim===4)leg.textContent="a natureza aparece";});
},
hobbes:function(A){
 var forma=[];for(var y=0;y<10;y++)for(var x=0;x<7;x++){var px=180+(x-3)*10,py=50+y*13;var w=y<2?2:(y<4?3:(y<8?3:2));if(Math.abs(x-3)<=w)forma.push([px,py]);}
 var ps=forma.map(function(f){return {el:A.pessoa(0,0,A.c.perg,null,.25),x:Math.random()*360,y:Math.random()*220,f:f};});
 var coroa=A.e("path",{d:"M168 40 L172 28 L180 36 L188 28 L192 40Z",fill:A.c.ouro,opacity:0});var esp=A.e("line",{x1:225,y1:70,x2:250,y2:20,stroke:A.c.perg,"stroke-width":2,opacity:0});
 var leg=A.t(180,210,"",{fill:A.c.ouro,fs:12});
 A.loop(function(t){var k=A.ciclo(t,10),q=A.ease((k-.3)/.4);ps.forEach(function(p,i){var wx=p.x+8*Math.sin(t*2+i),wy=p.y+8*Math.cos(t*1.7+i);
  A.set(p.el,{transform:"translate("+A.lerp(wx,p.f[0],q)+","+A.lerp(wy,p.f[1]+8,q)+") scale(.25)"});});A.set(coroa,{opacity:q});A.set(esp,{opacity:q});
  leg.textContent=k<.3?"cada um por si: medo":(k<.7?"o pacto":"o Leviatã: um deus mortal");});
},
descartes:function(A){
 var coisas=[["os sentidos",70,60],["o corpo",290,60],["o céu",60,150],["2 + 3 = 5",300,150],["o mundo",180,40]];
 var cs=coisas.map(function(c){return A.t(c[1],c[2],c[0],{fill:A.c.perg,fs:14});});var x=A.t(180,118,"",{fill:A.c.ouro,fs:22});
 var gen=A.t(180,200,"",{fill:A.c.vio,fs:12});
 A.loop(function(t){var k=A.ciclo(t,12);cs.forEach(function(c,i){var q=(k-.08-i*.1)/.1;A.set(c,{opacity:q>0?Math.max(0,1-q):1,"text-decoration":q>0?"line-through":"none"});});
  x.textContent=k>.62?(k>.8?"penso, logo existo":"penso…"):"";A.set(x,{opacity:k>.62?Math.min(1,(k-.62)*8):0});gen.textContent=k<.62?"duvido de tudo o que pode ser posto em dúvida":"nem o gênio maligno derruba isto";});
},
espinosa:function(A){
 var ond=[];for(var i=0;i<5;i++)ond.push(A.e("path",{fill:"none",stroke:i===2?A.c.ouro:A.c.azul,"stroke-width":i===2?2.5:1.5,opacity:.4+i*.12}));
 var marcas=[];for(i=0;i<4;i++)marcas.push(A.t(0,0,"modo",{fill:A.c.ouro,fs:10}));A.t(180,30,"Deus, ou seja, a Natureza",{fill:A.c.ouro,fs:14});A.t(180,206,"uma só substância",{fill:A.c.perg,fs:12});
 A.loop(function(t){ond.forEach(function(o,j){var d="",y0=90+j*16;for(var x=0;x<=360;x+=6){var y=y0+8*Math.sin(x/30+t*1.5+j)+4*Math.sin(x/13-t+j);d+=(x?"L":"M")+x+" "+y;}o.setAttribute("d",d);});
  marcas.forEach(function(m,i){var x=(i*90+t*30)%360;var y=122+8*Math.sin(x/30+t*1.5+2)+4*Math.sin(x/13-t+2)-12;A.set(m,{x:x,y:y});});});
},
leibniz:function(A){
 var mon=[[80,70],[180,50],[280,70],[110,160],[250,160]],ps=[];
 mon.forEach(function(m,i){A.e("circle",{cx:m[0],cy:m[1],r:30,fill:"rgba(185,164,240,.12)",stroke:A.c.vio});var mini=A.e("g",{});
  mon.forEach(function(n,j){A.e("circle",{cx:m[0]+(n[0]-180)*.14,cy:m[1]+(n[1]-110)*.14,r:j===i?3:1.8,fill:j===i?A.c.ouro:A.c.perg},mini);});
  var p=A.e("line",{x1:m[0],y1:m[1],stroke:A.c.ouro,"stroke-width":1.5});ps.push({p:p,m:m});});
 A.t(180,206,"sem janelas, em harmonia preestabelecida",{fill:A.c.ouro,fs:12});
 A.loop(function(t){ps.forEach(function(o){var a=t*1.2-Math.PI/2;A.set(o.p,{x2:o.m[0]+22*Math.cos(a),y2:o.m[1]+22*Math.sin(a)});});});
},
locke:function(A){
 A.e("rect",{x:110,y:30,width:140,height:160,rx:4,fill:"#f6efe0"});var gs=A.e("g",{});
 var tipos=[["vermelho","sens"],["som","sens"],["redondo","sens"],["doce","sens"],["lembrar","refl"],["duvidar","refl"],["querer","refl"],["frio","sens"]];
 var leg=A.t(180,210,"",{fill:A.c.perg,fs:12});var n=0,ult=0;
 A.loop(function(t){var k=Math.floor(t/1.1)%(tipos.length+3);if(k!==ult){ult=k;if(k===0){while(gs.firstChild)gs.removeChild(gs.firstChild);}
   else if(k<=tipos.length){var tp=tipos[k-1];var ent=tp[1]==="sens";A.t(130+((k-1)%2)*60+20,60+Math.floor((k-1)/2)*30,tp[0],{fill:ent?"#7a3020":"#4a3a90",fs:13,anchor:"middle"},gs);}}
  leg.textContent=k===0?"papel em branco":(k<=4?"sensação: o mundo de fora":"reflexão: a mente sobre si");});
 A.t(60,110,"→",{fill:A.c.verm,fs:26});A.t(300,110,"↺",{fill:A.c.vio,fs:26});
},
berkeley:function(A){
 var olho=A.e("g",{transform:"translate(60,110)"});var palp=A.e("ellipse",{rx:26,ry:16,fill:"#f6efe0",stroke:A.c.ouro},olho);var iris=A.e("circle",{r:8,fill:"#4a6aa0"},olho);
 var arv=A.e("g",{transform:"translate(250,150)"});A.e("rect",{x:-6,y:-40,width:12,height:40,fill:"#7a5030"},arv);A.e("circle",{cy:-60,r:32,fill:A.c.verde},arv);
 var aberto=1;A.on(olho,function(){aberto=1-aberto;A.vib();});A.t(60,150,"toque no olho",{fill:A.c.cinza,fs:11});
 var deus=A.t(250,40,"",{fill:A.c.ouro,fs:12});var op=1;
 A.loop(function(t,dt){A.set(palp,{ry:aberto?16:2});A.set(iris,{opacity:aberto?1:0,cx:4*Math.sin(t)});var alvo=aberto?1:.18;op+=(alvo-op)*Math.min(1,dt*3);A.set(arv,{opacity:op});
  deus.textContent=aberto?"percebida, a árvore é":"ninguém vê? Berkeley: Deus percebe";});
},
hume:function(A){
 A.e("rect",{x:20,y:60,width:320,height:110,rx:14,fill:"rgba(60,120,80,.35)",stroke:"#6a4a2a","stroke-width":6});
 var b1=A.e("circle",{r:10,fill:"#fff"}),b2=A.e("circle",{r:10,fill:A.c.verm});var st={t:-1};
 var l1=A.t(180,40,"",{fill:A.c.perg,fs:12}),l2=A.t(180,200,"",{fill:A.c.vio,fs:12});var vezes=0;
 function lanca(){st.t=0;vezes++;A.vib();}A.on(A.e("rect",{x:20,y:60,width:320,height:110,fill:"transparent"}),lanca);
 A.loop(function(t,dt){if(st.t<0&&t>1)lanca();if(st.t>=0)st.t+=dt;var k=st.t;var x1=k<0?60:(k<1?A.lerp(60,170,k):170),x2=k<1?190:A.lerp(190,310,Math.min(1,(k-1)*1.2));
  A.set(b1,{cx:x1,cy:115});A.set(b2,{cx:x2,cy:115});l1.textContent=k>1?"vemos: um choque, depois um movimento":"";
  l2.textContent=vezes>1?"repetido "+vezes+" vezes: o hábito espera o mesmo":(k>1.6?"não vemos a conexão necessária":"toque na mesa para lançar");});
},
/* ---------- Era 6 ---------- */
rousseau:function(A){
 var p=A.pessoa(70,150,A.c.ouro);var cad=A.e("path",{d:"M55 140 q8 6 15 0 q8 6 15 0",stroke:A.c.cinza,fill:"none","stroke-width":3,opacity:0});
 var cerca=A.e("path",{d:"",stroke:"#a07040","stroke-width":2,fill:"none"});var isto=A.t(220,60,"",{fill:A.c.verm,fs:12});
 var roda=A.e("g",{opacity:0});for(var i=0;i<8;i++){var a=i/8*6.283;A.pessoa(260+38*Math.cos(a),130+28*Math.sin(a)+10,A.c.perg,roda,.45);}A.e("circle",{cx:260,cy:135,r:10,fill:A.c.ouro},roda);
 var leg=A.t(180,205,"",{fill:A.c.ouro,fs:12});
 A.loop(function(t){var k=A.ciclo(t,12);A.set(cad,{opacity:k>.25&&k<.62?1:0});
  var q=Math.min(1,Math.max(0,(k-.15)/.2));var d="";for(var j=0;j<=Math.floor(q*8);j++){d+="M"+(180+j*16)+" 70 l0 40 ";}d+=q>0?"M180 80 L"+(180+q*128)+" 80 M180 100 L"+(180+q*128)+" 100":"";cerca.setAttribute("d",d);
  A.set(cerca,{opacity:k<.65?1:0});isto.textContent=k>.2&&k<.62?"“isto é meu”":"";A.set(roda,{opacity:k>.65?1:0,transform:"rotate("+(t*6)+" 260 135)"});
  leg.textContent=k<.15?"o homem nasce livre":(k<.62?"e por toda parte está acorrentado":"vontade geral: obedecer à lei que se faz");});
},
kant_razao:function(A){
 var nevoa=A.e("ellipse",{cx:40,cy:110,rx:40,ry:70,fill:"rgba(138,132,168,.35)"});A.t(40,196,"coisa em si",{fill:A.c.cinza,fs:11});
 var l1=A.e("rect",{x:130,y:40,width:10,height:140,rx:5,fill:"rgba(143,196,240,.6)"}),l2=A.e("rect",{x:220,y:40,width:10,height:140,rx:5,fill:"rgba(185,164,240,.6)"});
 A.t(135,30,"espaço e tempo",{fill:A.c.azul,fs:11});A.t(225,30,"categorias",{fill:A.c.vio,fs:11});A.t(310,196,"fenômeno",{fill:A.c.ouro,fs:11});
 var ps=[];for(var i=0;i<14;i++)ps.push({el:A.e("circle",{r:3}),y0:50+Math.random()*120,o:i*.7,gy:60+(i%5)*24,gx:285+Math.floor(i/5)*16});
 A.loop(function(t){ps.forEach(function(p){var k=((t+p.o)%10)/10*1.25,x=40+k*300;var y;if(x<135)y=p.y0+10*Math.sin(t*3+p.o);else if(x<225)y=A.lerp(p.y0,p.gy,(x-135)/90);else y=p.gy;
  if(x>p.gx)x=p.gx;A.set(p.el,{cx:x,cy:y,fill:x<135?A.c.cinza:(x<225?A.c.azul:A.c.ouro),r:x<225?3:4});});});
},
kant_moral:function(A){
 var maximas=[{n:"prometer em falso para obter dinheiro",ok:0,exp:"se todos fizessem, ninguém creria em promessas: a máxima se destrói"},{n:"ajudar quem precisa",ok:1,exp:"pode ser querida como lei universal"},{n:"não cultivar talento algum",ok:0,exp:"Kant: não se pode querer isso como lei universal"}];
 var i=0,fase=0,tf=0;var tit=A.t(180,40,"",{fill:A.c.perg,fs:13}),res=A.t(180,190,"",{fill:A.c.ouro,fs:12});var pessoas=[];for(var k=0;k<9;k++)pessoas.push(A.pessoa(60+k*30,140,A.c.perg,null,.5));
 var b1=A.btn(110,74,"outra máxima",function(){i=(i+1)%maximas.length;fase=0;res.textContent="";},104),b2=A.btn(250,74,"universalizar",function(){fase=1;tf=0;A.vib();},104);
 A.loop(function(t,dt){var m=maximas[i];tit.textContent="“"+m.n+"”";if(fase)tf+=dt;
  pessoas.forEach(function(p,j){var on=fase&&tf>j*.12;A.set(p,{transform:"translate("+(60+j*30)+","+(140+(on&&!m.ok&&tf>1.6?Math.min(30,(tf-1.6)*40):0))+") scale(.5)",opacity:on&&!m.ok&&tf>1.6?.3:1});
   p.firstChild.setAttribute("stroke",on?(m.ok?A.c.verde:A.c.verm):A.c.perg);p.lastChild.setAttribute("stroke",on?(m.ok?A.c.verde:A.c.verm):A.c.perg);});
  if(fase&&tf>1.4)res.textContent=m.exp;});
},
hegel:function(A){
 var caule=A.e("path",{d:"M180 200 Q176 160 180 120",stroke:A.c.verde,"stroke-width":4,fill:"none"});
 var botao=A.e("ellipse",{cx:180,cy:110,rx:8,ry:14,fill:"#7aa060"});var pet=[];for(var i=0;i<6;i++)pet.push(A.e("ellipse",{cx:180,cy:110,rx:9,ry:22,fill:"#e090b0",opacity:0}));
 var fruto=A.e("circle",{cx:180,cy:115,r:0,fill:A.c.verm});var leg=A.t(180,40,"",{fill:A.c.ouro,fs:14});
 var esp=A.e("path",{fill:"none",stroke:"rgba(240,213,138,.3)"});var d="";for(var a=0;a<18;a+=.2){var r=4+a*4;d+=(a?"L":"M")+(300+r*Math.cos(a)*.5)+" "+(110+r*Math.sin(a)*.5);}esp.setAttribute("d",d);
 A.loop(function(t){var k=A.ciclo(t,12);var f1=A.ease(k/.25),f2=A.ease((k-.3)/.25),f3=A.ease((k-.62)/.25);
  A.set(botao,{ry:14*(1-f2),opacity:1-f2});pet.forEach(function(p,i){A.set(p,{opacity:f2*(1-f3),transform:"rotate("+(i*60+f2*10)+" 180 110) translate(0,"+(-16*f2)+")"});});
  A.set(fruto,{r:16*f3});leg.textContent=k<.3?"o botão":(k<.62?"a flor nega o botão":"o fruto nega a flor: o verdadeiro é o todo");});
},
schopenhauer:function(A){
 A.e("line",{x1:180,y1:20,x2:180,y2:24,stroke:A.c.perg});var g=A.e("g",{});A.e("line",{x1:0,y1:0,x2:0,y2:130,stroke:A.c.perg,"stroke-width":2},g);A.e("circle",{cy:140,r:14,fill:A.c.vio},g);
 A.t(60,190,"dor",{fill:A.c.verm,fs:16});A.t(300,190,"tédio",{fill:A.c.azul,fs:16});var leg=A.t(180,212,"",{fill:A.c.perg,fs:11});
 A.loop(function(t){var a=38*Math.sin(t*1.3);A.set(g,{transform:"translate(180,22) rotate("+a+")"});leg.textContent=a>15?"desejo: a falta dói":(a<-15?"satisfeito, o desejo vira tédio":"");});
},
utilitaristas:function(A){
 var ops=[{n:"opção A",v:[3,2,-1,2,1]},{n:"opção B",v:[5,-3,-3,1,-2]},{n:"opção C",v:[2,2,2,1,2]}];
 var cols=ops.map(function(o,j){var g=A.e("g",{transform:"translate("+(70+j*110)+",0)"});A.t(0,30,o.n,{fill:A.c.perg,fs:12},g);
  var bars=o.v.map(function(v,i){return A.e("rect",{x:-30+i*12,width:9,fill:v>0?A.c.verde:A.c.verm},g);});A.e("line",{x1:-36,y1:110,x2:36,y2:110,stroke:A.c.cinza},g);
  var s=A.t(0,180,"",{fill:A.c.ouro,fs:13},g);return {bars:bars,s:s,o:o};});
 A.t(180,206,"cada pessoa conta como uma",{fill:A.c.cinza,fs:11});
 A.loop(function(t){var k=Math.min(1,A.ciclo(t,9)/.5);var best=-1,bi=0;cols.forEach(function(c,j){var soma=0;c.bars.forEach(function(b,i){var v=c.o.v[i]*k;soma+=c.o.v[i];A.set(b,{y:v>0?110-v*12:110,height:Math.abs(v)*12});});
  if(soma>best){best=soma;bi=j;}c.s.textContent=A.ciclo(t,9)>.55?"soma "+soma:"";});
  cols.forEach(function(c,j){A.set(c.s,{fill:j===bi?A.c.ouro:A.c.cinza});});});
},
marx:function(A){
 var base=A.e("rect",{x:60,y:160,width:240,height:34,rx:4,fill:"#7a5030"});A.t(180,182,"base: forças e relações de produção",{fill:"#fff",fs:11});
 var andares=[["direito",A.c.vio],["Estado",A.c.azul],["religião, arte, filosofia",A.c.ouro]].map(function(a,i){var g=A.e("g",{});A.e("rect",{x:90,y:118-i*40,width:180,height:34,rx:4,fill:"rgba(20,14,48,.85)",stroke:a[1]},g);A.t(180,140-i*40,a[0],{fill:a[1],fs:12},g);return g;});
 var eng=A.e("g",{});for(var i=0;i<8;i++)A.e("rect",{x:-3,y:-14,width:6,height:28,fill:A.c.cinza,transform:"rotate("+(i*22.5)+")"},eng);A.e("circle",{r:9,fill:"#7a5030"},eng);
 A.loop(function(t){var k=A.ciclo(t,10);var trem=k>.7?Math.sin(t*30)*3*(1-(k-.7)/.3):0;andares.forEach(function(g,i){var q=A.ease((k-i*.12)/.15);A.set(g,{opacity:q,transform:"translate("+(trem*(i+1)*.6)+","+(10*(1-q))+")"});});
  A.set(eng,{transform:"translate(36,177) rotate("+(t*60)+")"});A.set(base,{transform:"translate("+trem*.3+",0)"});});
},
nietzsche:function(A){
 A.e("circle",{cx:180,cy:36,r:18,fill:"#fff3c0"});var lan=A.e("g",{});A.e("rect",{x:-7,y:-10,width:14,height:18,rx:3,fill:"rgba(240,213,138,.4)",stroke:A.c.ouro},lan);A.e("circle",{cx:0,cy:-1,r:3,fill:"#ffcf60"},lan);
 var louco=A.pessoa(180,170,A.c.ouro);var mult=[];for(var i=0;i<6;i++)mult.push(A.pessoa(40+i*56+(i>2?60:0),180,A.c.cinza,null,.7));
 var fala=A.t(180,96,"",{fill:A.c.ouro,fs:14});var anel=A.e("circle",{cx:180,cy:120,r:60,fill:"none",stroke:A.c.vio,"stroke-dasharray":"6 8",opacity:0});
 A.loop(function(t){var k=A.ciclo(t,12);A.set(lan,{transform:"translate("+(196+5*Math.sin(t*2))+",140)"});
  mult.forEach(function(m,i){A.set(m,{transform:"translate("+(40+i*56+(i>2?60:0))+","+(180-(k>.3&&k<.6?Math.abs(Math.sin(t*12+i))*4:0))+") scale(.7)"});});
  fala.textContent=k<.3?"“Procuro Deus!”":(k<.6?"“Deus está morto. Nós o matamos.”":"e se esta vida voltasse infinitas vezes?");
  A.set(anel,{opacity:k>.6?1:0,"stroke-dashoffset":-t*30});});
},
pragmatismo:function(A){
 var nos=[["ideia",180,40,A.c.ouro],["ação",290,140,A.c.azul],["consequências",70,140,A.c.verde]];
 nos.forEach(function(n){A.e("circle",{cx:n[1],cy:n[2],r:30,fill:"rgba(20,14,48,.8)",stroke:n[3]});A.t(n[1],n[2]+4,n[0],{fill:n[3],fs:12});});
 var bola=A.e("circle",{r:6,fill:A.c.ouro});var leg=A.t(180,206,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,6),s=Math.floor(k*3),q=k*3-s;var a=nos[s],b=nos[(s+1)%3];A.set(bola,{cx:A.lerp(a[1],b[1],q),cy:A.lerp(a[2],b[2],q)});
  leg.textContent=Math.floor(t/6)%2?"a verdade acontece a uma ideia":"a ideia é posta à prova";});
},
bergson:function(A){
 A.t(30,60,"relógio",{fill:A.c.cinza,fs:12,anchor:"start"});A.t(30,140,"duração",{fill:A.c.ouro,fs:12,anchor:"start"});
 var ticks=[];for(var i=0;i<12;i++)ticks.push(A.e("rect",{x:100+i*20,y:62,width:10,height:10,fill:A.c.cinza,opacity:.2}));
 var mel=A.e("path",{fill:"none",stroke:A.c.ouro,"stroke-width":3,"stroke-linecap":"round"});var notas=[0,4,7,12,7,4,0,5,9,12];
 A.loop(function(t){var k=Math.floor(t*2)%12;ticks.forEach(function(e,i){A.set(e,{opacity:i<=k?.85:.15});});
  var d="",tt=(t*40)%300;for(var x=0;x<=tt;x+=3){var n=notas[Math.floor(x/30)%notas.length],n2=notas[(Math.floor(x/30)+1)%notas.length],f=(x%30)/30;var y=150-A.lerp(n,n2,A.ease(f))*3;d+=(x?"L":"M")+(100+x*.8)+" "+y;}mel.setAttribute("d",d);});
 A.t(180,206,"cada nota contém as anteriores",{fill:A.c.perg,fs:12});
},
/* ---------- Era 7 ---------- */
russell:function(A){
 var fr=A.t(180,50,"“O atual rei da França é calvo.”",{fill:A.c.perg,fs:15});
 var ps=[["∃x Rx",A.c.azul,"existe um x que é rei da França"],["∀y (Ry → y = x)",A.c.vio,"só um"],["Cx",A.c.verm,"e x é calvo"]];
 var es=ps.map(function(p,i){var g=A.e("g",{});A.t(70+i*110,110,p[0],{fill:p[1],fs:15,serif:false},g);A.t(70+i*110,132,p[2],{fill:A.c.perg,fs:10},g);return g;});
 var x=A.e("path",{d:"M40 92 L100 140 M100 92 L40 140",stroke:A.c.verm,"stroke-width":3,opacity:0});var leg=A.t(180,190,"",{fill:A.c.ouro,fs:13});
 A.loop(function(t){var k=A.ciclo(t,11);es.forEach(function(e,i){A.set(e,{opacity:A.ease((k-.15-i*.12)/.1)});});A.set(x,{opacity:k>.62?1:0});
  leg.textContent=k<.6?"a análise revela a forma lógica":"não existe rei da França: a frase é falsa";});
},
wittgenstein:function(A){
 var a=A.pessoa(70,170,A.c.ouro),b=A.pessoa(260,170,A.c.azul);var laje=A.e("rect",{width:34,height:12,fill:"#a8a090"});var fala=A.t(70,110,"",{fill:A.c.ouro,fs:15});
 var pilha=[0,1,2].map(function(i){return A.e("rect",{x:300,y:176-i*13,width:34,height:12,fill:"#a8a090"});});
 A.loop(function(t){var k=A.ciclo(t,7);fala.textContent=k<.4?"“Laje!”":"";var q=A.ease((k-.3)/.5);var bx=A.lerp(260,110,q<.5?q*2:2-q*2);
  A.set(b,{transform:"translate("+(q<1?A.lerp(260,110,Math.min(1,q*1.2)):110)+",170)"});A.set(laje,{x:(q<1?A.lerp(260,110,Math.min(1,q*1.2)):110)-17+(k<.3?40:0),y:k<.3?176:130,opacity:k>.25?1:0});});
 A.t(180,206,"o significado de “laje” é o seu uso no jogo",{fill:A.c.perg,fs:12});
},
heidegger:function(A){
 var mao=A.e("g",{});A.e("line",{x1:0,y1:0,x2:0,y2:60,stroke:"#a07040","stroke-width":5},mao);var cab=A.e("rect",{x:-16,y:-8,width:32,height:14,rx:2,fill:A.c.cinza},mao);
 var prego=A.e("line",{x1:200,y1:150,x2:200,y2:170,stroke:A.c.perg,"stroke-width":2});A.e("rect",{x:120,y:170,width:160,height:20,fill:"#7a5030"});
 var leg=A.t(180,40,"",{fill:A.c.perg,fs:13});var aura=A.e("circle",{r:0,fill:"none",stroke:A.c.ouro,"stroke-width":2});
 A.loop(function(t){var k=A.ciclo(t,10),quebra=k>.6;var a=quebra?20:-30+40*Math.abs(Math.sin(t*4));A.set(mao,{transform:"translate("+(quebra?150:206)+","+(quebra?120:110)+") rotate("+a+")",opacity:quebra?1:.45});
  A.set(cab,{transform:quebra?"translate(10,40) rotate(50)":""});A.set(aura,{cx:160,cy:150,r:quebra?36+3*Math.sin(t*4):0});
  leg.textContent=quebra?"quebrado, o martelo aparece como coisa":"à mão: martelando, ninguém o nota";});
},
frankfurt:function(A){
 var luz=A.e("circle",{cx:60,cy:80,r:0,fill:"rgba(255,243,192,.25)"});var mitos=[0,1,2,3].map(function(i){return A.t(40+i*30,60+i*20,"mito",{fill:A.c.vio,fs:11});});
 A.e("rect",{x:150,y:150,width:200,height:10,rx:5,fill:A.c.cinza});var itens=[];for(var i=0;i<7;i++){var g=A.e("g",{});A.e("rect",{x:-10,y:-20,width:20,height:20,rx:3,fill:A.c.ouro2},g);A.e("circle",{cy:-10,r:4,fill:"#1a1230"},g);itens.push(g);}
 var leg=A.t(180,206,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,12);A.set(luz,{r:A.ease(k/.3)*70});mitos.forEach(function(m,i){A.set(m,{opacity:Math.max(0,1-k*4+i*.2)});});
  itens.forEach(function(g,i){var x=150+((t*40+i*30)%200);A.set(g,{transform:"translate("+x+",150)",opacity:k>.35?1:0});});
  leg.textContent=k<.35?"a razão afasta os mitos":"…e vira produção em série: o mesmo, com cara de novo";});
},
arendt:function(A){
 var cic=A.e("circle",{cx:70,cy:100,r:34,fill:"none",stroke:A.c.verde,"stroke-width":2,"stroke-dasharray":"8 6"});A.t(70,160,"trabalho",{fill:A.c.verde,fs:12});
 var blocos=[];for(var i=0;i<6;i++)blocos.push(A.e("rect",{x:160+(i%3)*14,y:120-Math.floor(i/3)*14,width:12,height:12,fill:A.c.ouro2,opacity:0}));A.t(180,160,"obra",{fill:A.c.ouro,fs:12});
 var pes=[];for(i=0;i<5;i++)pes.push(A.pessoa(0,0,A.c.vio,null,.4));var nova=A.e("circle",{r:4,fill:A.c.ouro});A.t(290,160,"ação",{fill:A.c.vio,fs:12});
 A.loop(function(t){A.set(cic,{"stroke-dashoffset":-t*30});var k=A.ciclo(t,8);blocos.forEach(function(b,i){A.set(b,{opacity:k*6>i?1:0});});
  pes.forEach(function(p,i){var a=i/5*6.283;A.set(p,{transform:"translate("+(290+32*Math.cos(a))+","+(100+24*Math.sin(a)+8)+") scale(.4)"});});
  A.set(nova,{cx:290+20*Math.sin(t*1.7)*Math.cos(t*.9),cy:100+14*Math.sin(t*2.3)});});
 A.t(180,200,"pensar o que estamos fazendo",{fill:A.c.perg,fs:12});
},
rawls:function(A){
 var socs=[{n:"A",v:[9,5,1]},{n:"B",v:[6,5,4]},{n:"C",v:[12,4,0.5]}];var esc=-1,sorte=-1,tv=0;
 var gs=socs.map(function(s,j){var g=A.e("g",{transform:"translate("+(70+j*110)+",0)"});A.t(0,28,"sociedade "+s.n,{fill:A.c.perg,fs:12},g);
  var rs=s.v.map(function(v,i){return A.e("rect",{x:-36+i*25,y:130-v*7,width:20,height:v*7,fill:[A.c.ouro,A.c.azul,A.c.verm][i]},g);});A.t(0,148,"topo · meio · base",{fill:A.c.cinza,fs:9},g);
  var hit=A.e("rect",{x:-48,y:20,width:96,height:135,fill:"transparent"},g);A.on(hit,function(){if(esc<0){esc=j;tv=0;sorte=Math.floor(Math.random()*3);A.vib();}});
  var mark=A.e("rect",{x:-48,y:20,width:96,height:135,rx:8,fill:"none",stroke:A.c.ouro,opacity:0},g);return {g:g,rs:rs,mark:mark};});
 var veu=A.e("rect",{x:0,y:40,width:360,height:0,fill:"rgba(30,24,60,.0)"});var leg=A.t(180,180,"toque numa sociedade, sem saber o seu lugar",{fill:A.c.ouro,fs:12});
 A.btn(180,204,"de novo",function(){esc=-1;sorte=-1;leg.textContent="toque numa sociedade, sem saber o seu lugar";});
 A.loop(function(t,dt){gs.forEach(function(g,j){A.set(g.mark,{opacity:j===esc?1:0});g.rs.forEach(function(r,i){A.set(r,{opacity:esc<0?1:(j===esc&&i===sorte&&tv>1?1:.35)});});});
  if(esc>=0){tv+=dt;if(tv>1){var v=socs[esc].v[sorte];leg.textContent="o véu cai: você está "+["no topo","no meio","na base"][sorte]+" de "+socs[esc].n+(v<2?". Na base, B protege mais.":".");}else leg.textContent="sorteando o seu lugar…";}});
},
habermas:function(A){
 var n=6,ps=[];for(var i=0;i<n;i++){var a=i/n*6.283-Math.PI/2;var x=180+110*Math.cos(a),y=105+70*Math.sin(a);A.pessoa(x,y+16,[A.c.ouro,A.c.azul,A.c.vio,A.c.verde,A.c.verm,A.c.perg][i],null,.5);ps.push([x,y]);}
 var setas=ps.map(function(){return A.e("circle",{r:4,fill:A.c.ouro});});var centro=A.e("circle",{cx:180,cy:105,r:0,fill:"rgba(240,213,138,.25)",stroke:A.c.ouro});
 var cl=["verdade","correção","sinceridade"],tag=A.t(180,108,"",{fill:A.c.ouro,fs:12});var leg=A.t(180,206,"",{fill:A.c.perg,fs:12});
 A.loop(function(t){var k=A.ciclo(t,10);setas.forEach(function(s,i){var q=A.ciclo(t*.8+i*.17,1.2);var p=ps[i];A.set(s,{cx:A.lerp(p[0],180,q),cy:A.lerp(p[1],105,q),opacity:k<.7?1:0});});
  A.set(centro,{r:k>.6?A.ease((k-.6)/.2)*34:0});tag.textContent=k>.75?"norma válida":cl[Math.floor(t)%3];
  leg.textContent=k<.6?"pretensões de validade postas à prova":"o que todos os afetados poderiam aceitar";});
}
};
