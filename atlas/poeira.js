/* Atlas dos Mundos: poeira de estrelas.
   Cada mundo se forma com pontos de luz na prévia. Arrastar gira a figura, tocar faz uma onda,
   o botão redondo transforma a figura na próxima forma daquele mundo.
   Desenho próprio do Atlas, em canvas 2D, leve no celular. */
(function(){
"use strict";
var calmo=false;try{calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var FORMAS={
 historia:[["🏛️","o templo de Atenas"],["🦉","a coruja de Minerva"],["📜","o pergaminho"]],
 mitos:[["🏺","a ânfora grega"],["⚡","o raio de Zeus"],["🦉","a coruja de Atena"]],
 constelacao:[["👥","as pessoas do campo"],["🌳","a árvore dos ancestrais"],["🕊️","a paz entre todos"]],
 arvore:[["🌳","a Árvore da Vida"],["🍎","o fruto"],["🌟","Sírius"]],
 tradicoes:[["🕉️","o som primordial"],["☸️","a roda do Dharma"],["☯️","o equilíbrio"]],
 diario:[["💞","dois corações"],["🌹","a rosa"],["🕯️","a vela acesa"]],
 instrumentos:[["🥁","o tambor"],["🔔","o sino"],["🎶","o ritmo"]],
 persuasao:[["🗣️","a palavra"],["🧠","a mente"],["🗝️","a chave"]],
 circulo:[["🌿","a folha"],["🔥","a fogueira"],["🌙","a lua"]],
 animais:[["🐺","o lobo"],["🦅","a águia"],["🐆","a onça"]],
 licao:[["📚","os livros"],["✏️","o lápis"],["🎈","o balão"]],
 caderno:[["📓","o caderno"],["✒️","a pena"],["🔖","a fita marcadora"]]
};
var COR={historia:[255,226,170],mitos:[255,206,150],constelacao:[236,214,255],arvore:[214,232,255],tradicoes:[255,232,186],
 diario:[255,196,208],instrumentos:[255,214,160],persuasao:[224,220,255],circulo:[200,240,200],animais:[255,220,180],licao:[255,236,170],caderno:[244,228,200]};
var celular=Math.min(innerWidth,innerHeight)<700;
var N=celular?760:1300;
var cache={};

/* tira os pontos de uma forma desenhando-a escondida e lendo os pixels */
function amostra(glifo){
 var key=glifo;if(key in cache)return cache[key];
 var S=140,c=document.createElement("canvas");c.width=c.height=S;var g=c.getContext("2d",{willReadFrequently:true});
 g.textAlign="center";g.textBaseline="middle";
 g.font="112px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";g.fillStyle="#fff";g.fillText(glifo,S/2,S/2+6);
 var d=g.getImageData(0,0,S,S).data,borda=[],cheio=[];
 for(var y=1;y<S-1;y+=1)for(var x=1;x<S-1;x+=1){var i=(y*S+x)*4,a=d[i+3];if(a<120)continue;
  var lum=(d[i]*.3+d[i+1]*.55+d[i+2]*.15)/255;
  var vz=d[i+3-4]<120||d[i+3+4]<120||d[i+3-S*4]<120||d[i+3+S*4]<120;
  (vz?borda:cheio).push([x/S-.5,y/S-.5,lum]);}
 /* aparelho sem essa figura desenha um quadrado vazio: troca pelo sinal do mundo */
 var tot=borda.length+cheio.length,mx=1,Mx=0,my=1,My=0;
 borda.forEach(function(p){if(p[0]<mx)mx=p[0];if(p[0]>Mx)Mx=p[0];if(p[1]<my)my=p[1];if(p[1]>My)My=p[1];});
 var area=Math.max(1e-4,(Mx-mx)*(My-my))*S*S,cheia=tot/area;
 if(tot<60||cheia>.93||sinal(glifo,d))return (cache[key]=null);
 return (cache[key]={b:borda,c:cheio});
}
function alvos(s){
 var out=new Float32Array(N*3),tot=s?s.b.length+s.c.length:0;if(!s)s={b:[],c:[]};
 for(var k=0;k<N;k++){var p;
  if(!tot){var a=k/N*Math.PI*2*7;p=[Math.cos(a)*.3*(k/N),Math.sin(a)*.3*(k/N),.5];}
  else if(s.b.length&&(Math.random()<.42||!s.c.length))p=s.b[(Math.random()*s.b.length)|0];
  else p=s.c[(Math.random()*s.c.length)|0];
  out[k*3]=p[0]+(Math.random()-.5)*.008;out[k*3+1]=p[1]+(Math.random()-.5)*.008;
  out[k*3+2]=(p[2]-.5)*.32+(Math.random()-.5)*.05;}
 return out;
}

/* o desenho de um caractere que nenhum aparelho tem: se a figura sair igual, o aparelho não tem a figura */
var tofu=null;
function sinal(glifo,d){
 if(tofu===null){var S=140,c=document.createElement("canvas");c.width=c.height=S;var g=c.getContext("2d",{willReadFrequently:true});
  g.textAlign="center";g.textBaseline="middle";g.font="112px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";g.fillStyle="#fff";g.fillText("\uDB3F\uDFFD",S/2,S/2+6);
  tofu=g.getImageData(0,0,S,S).data;}
 var dif=0,n=0;for(var i=3;i<d.length;i+=16){var a=d[i]>120,b=tofu[i]>120;if(a||b){n++;if(a!==b)dif++;}}
 return n>0&&dif/n<.08;
}
var P=null;
function abre(box,id,sig){
 fecha();
 var formas=FORMAS[id]||[[sig||"✦",""]];
 var cv=document.createElement("canvas");cv.className="poeira-tela";cv.setAttribute("role","img");
 var cap=document.createElement("div");cap.className="poeira-rodape";
 var leg=document.createElement("span");leg.className="poeira-nome";
 var bt=document.createElement("button");bt.type="button";bt.className="poeira-muda";bt.setAttribute("aria-label","Transformar a figura");bt.innerHTML="<i>✧</i>";
 cap.appendChild(leg);cap.appendChild(bt);
 box.appendChild(cv);box.appendChild(cap);
 var dpr=Math.min(devicePixelRatio||1,celular?1.6:2),W=0,H=0;
 var g=cv.getContext("2d");
 function mede(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);}
 var pos=new Float32Array(N*3),vel=new Float32Array(N*3),tw=new Float32Array(N);
 for(var k=0;k<N;k++){var a=Math.random()*6.283,r=.55+Math.random()*.6;pos[k*3]=Math.cos(a)*r;pos[k*3+1]=Math.sin(a)*r;pos[k*3+2]=(Math.random()-.5)*.6;tw[k]=Math.random()*6.283;}
 var st={i:0,alvo:null,rot:0,vrot:calmo?0:.0035,arr:false,x0:0,r0:0,ondas:[],raf:0,vivo:true,t:0,cor:COR[id]||[255,230,180]};
 P={st:st,cv:cv,cap:cap};
 function forma(i){
  /* pula a figura que o aparelho não tiver; sem nenhuma, usa o sinal do mundo */
  var f=null,a=null;for(var k2=0;k2<formas.length;k2++){var j2=(i+k2+formas.length)%formas.length;a=amostra(formas[j2][0]);if(a){st.i=j2;f=formas[j2];break;}}
  if(!a){a=amostra(sig||"✦");f=[sig||"✦",""];st.i=(i+formas.length)%formas.length;}
  st.alvo=alvos(a);
  leg.textContent=(f[1]?f[1].charAt(0).toUpperCase()+f[1].slice(1)+" · ":"")+"toque em ✧ para mudar a figura";cv.setAttribute("aria-label","Pontos de luz formando "+(f[1]||"o mundo"));
  for(var k=0;k<N*3;k++)vel[k]+=(Math.random()-.5)*.03;}
 mede();forma(0);
 bt.addEventListener("click",function(){forma(st.i+1);bt.classList.remove("gira");void bt.offsetWidth;bt.classList.add("gira");});
 /* arrastar gira, tocar faz onda */
 cv.addEventListener("pointerdown",function(e){st.arr=true;st.x0=e.clientX;st.r0=st.rot;st.mov=0;try{cv.setPointerCapture(e.pointerId);}catch(x){}});
 cv.addEventListener("pointermove",function(e){if(!st.arr)return;var dx=e.clientX-st.x0;st.mov=Math.max(st.mov,Math.abs(dx));st.rot=st.r0+dx/W*3.2;st.vrot=0;});
 function solta(e){if(!st.arr)return;st.arr=false;var r=cv.getBoundingClientRect();
  if(st.mov<6)st.ondas.push({x:(e.clientX-r.left)/W,y:(e.clientY-r.top)/H,t:0});
  st.vrot=calmo?0:.0035;}
 cv.addEventListener("pointerup",solta);cv.addEventListener("pointercancel",function(){st.arr=false;});
 addEventListener("resize",mede);
 function quadro(){
  if(!st.vivo)return;
  st.t++;if(!st.arr&&!calmo){var alvoR=Math.sin(st.t*.009)*.55;st.rot+=(alvoR-st.rot)*.03;}
  var cs=Math.cos(st.rot),sn=Math.sin(st.rot),esc=Math.min(W,H)*.98,cx=W/2,cy=H/2,A=st.alvo,c=st.cor;
  g.globalCompositeOperation="source-over";g.clearRect(0,0,W,H);
  g.globalCompositeOperation="lighter";
  var mola=calmo?1:.045,atrito=.86;
  for(var o=st.ondas.length-1;o>=0;o--){st.ondas[o].t+=.022;if(st.ondas[o].t>1)st.ondas.splice(o,1);}
  for(var k=0;k<N;k++){var j=k*3;
   if(calmo){pos[j]=A[j];pos[j+1]=A[j+1];pos[j+2]=A[j+2];}
   else{
    vel[j]=(vel[j]+(A[j]-pos[j])*mola)*atrito;vel[j+1]=(vel[j+1]+(A[j+1]-pos[j+1])*mola)*atrito;vel[j+2]=(vel[j+2]+(A[j+2]-pos[j+2])*mola)*atrito;
    pos[j]+=vel[j];pos[j+1]+=vel[j+1];pos[j+2]+=vel[j+2];}
   var x=pos[j]*cs-pos[j+2]*sn,z=pos[j]*sn+pos[j+2]*cs,y=pos[j+1];
   var sx=cx+x*esc,sy=cy+y*esc;
   for(o=0;o<st.ondas.length;o++){var w=st.ondas[o],dx=sx/W-w.x,dy=sy/H-w.y,dd=Math.sqrt(dx*dx+dy*dy),fr=w.t*.9;
    var dif=dd-fr;if(Math.abs(dif)<.07){var f=(1-Math.abs(dif)/.07)*(1-w.t)*.035;vel[j]+=dx/(dd||1)*f;vel[j+1]+=dy/(dd||1)*f;}}
   var luz=.55+.22*Math.sin(st.t*.045+tw[k])+.35*(.5-z);
   if(luz<.08)continue;
   var tam=(celular?1.45:1.6)*(1+(.5-z)*.6);
   g.fillStyle="rgba("+c[0]+","+c[1]+","+c[2]+","+Math.min(1,luz).toFixed(2)+")";
   g.fillRect(sx-tam/2,sy-tam/2,tam,tam);
   if((k&15)===0){g.fillStyle="rgba("+c[0]+","+c[1]+","+c[2]+","+(luz*.16).toFixed(2)+")";g.fillRect(sx-tam*2,sy-tam*2,tam*4,tam*4);}
  }
  st.raf=requestAnimationFrame(quadro);
 }
 st.mede=mede;
 if(calmo){quadro();cancelAnimationFrame(st.raf);}else st.raf=requestAnimationFrame(quadro);
 document.addEventListener("visibilitychange",st.vis=function(){if(!P||P.st!==st)return;if(document.hidden)cancelAnimationFrame(st.raf);else if(!calmo&&st.vivo)st.raf=requestAnimationFrame(quadro);});
}
function fecha(){if(!P)return;var st=P.st;st.vivo=false;cancelAnimationFrame(st.raf);removeEventListener("resize",st.mede);document.removeEventListener("visibilitychange",st.vis);
 if(P.cv.parentNode)P.cv.parentNode.removeChild(P.cv);if(P.cap.parentNode)P.cap.parentNode.removeChild(P.cap);P=null;}
window.ATLAS_POEIRA={abre:abre,fecha:fecha};
})();
