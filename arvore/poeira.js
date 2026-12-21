/* Poeira de estrelas: formas feitas de pontos de luz que se juntam, se desfazem e mudam ao toque.
   Uso: PoeiraLuz.abrir({formas:[{img:"url", modo:"cor"|"mascara", cor:[r,g,b], nome:"..."}], titulo, legenda, botao})
        PoeiraLuz.sobre(elemento, {img, ...}) desenha dentro de um elemento (sem tela cheia).
   Canvas 2D, sem WebGL; quantidade de pontos ajustada ao aparelho. Elaborado por Thiago Cabral Rodrigues. */
(function(){
"use strict";
if(window.PoeiraLuz)return;
var REDUZ=false;try{REDUZ=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
function nPontos(){var w=Math.min(innerWidth,innerHeight),m=navigator.deviceMemory||4,c=navigator.hardwareConcurrency||4;
 var n=(w<600||m<4||c<4)?2100:3200;return REDUZ?Math.round(n*.7):n;}
var cacheImg={};
function carrega(url){if(cacheImg[url])return cacheImg[url];
 cacheImg[url]=new Promise(function(ok,erro){var i=new Image();i.onload=function(){ok(i);};i.onerror=erro;i.src=url;});return cacheImg[url];}

/* Amostra pontos de uma imagem.
   modo "mascara": silhueta clara sobre fundo escuro; os pontos ficam onde há luz.
   modo "cor": pintura; os pontos preferem contornos e o centro, e levam a cor da pintura. */
function amostra(img,n,modo,corFixa,masc,semRecorte){
 var W=160,H=Math.round(W*img.height/img.width),cv=document.createElement("canvas");cv.width=W;cv.height=H;
 var g=cv.getContext("2d",{willReadFrequently:true});g.drawImage(img,0,0,W,H);var d=g.getImageData(0,0,W,H).data,md=null;
 if(masc){g.clearRect(0,0,W,H);g.drawImage(masc,0,0,W,H);md=g.getImageData(0,0,W,H).data;g.drawImage(img,0,0,W,H);}
 var lum=new Float32Array(W*H),i,x,y;
 for(i=0;i<W*H;i++)lum[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
 var peso=new Float32Array(W*H),tot=0;
 if(modo==="mascara"){for(i=0;i<W*H;i++){var a=lum[i];peso[i]=a>.35?a*a:0;tot+=peso[i];}}
 else{
  /* cor média da borda, para separar o bicho do fundo */
  var br=0,bg=0,bb=0,bn=0;for(x=0;x<W;x++)for(y=0;y<H;y+=(x===0||x===W-1)?1:H-1){var k=(y*W+x)*4;br+=d[k];bg+=d[k+1];bb+=d[k+2];bn++;}
  br/=bn;bg/=bn;bb/=bn;
  for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){i=y*W+x;
   var gx=lum[i+1]-lum[i-1]+.5*(lum[i-W+1]-lum[i-W-1]+lum[i+W+1]-lum[i+W-1]),gy=lum[i+W]-lum[i-W]+.5*(lum[i+W-1]-lum[i-W-1]+lum[i+W+1]-lum[i-W+1]);
   var borda=Math.min(1,Math.sqrt(gx*gx+gy*gy)*2.2),k2=i*4;
   var dif=Math.min(1,(Math.abs(d[k2]-br)+Math.abs(d[k2+1]-bg)+Math.abs(d[k2+2]-bb))/220);
   var cx=(x/W-.5)*2,cy=(y/H-.52)*2,centro=Math.exp(-(cx*cx*1.1+cy*cy*.9)*1.4);
   peso[i]=md?(md[k2]>127?(.35+borda*.9):0):(borda*.75+dif*.6+.05)*(.25+centro);tot+=peso[i];}
 }
 var pts=[];if(!tot)return pts;
 /* amostragem por peso acumulado, com um pouco de jitter */
 var acum=new Float32Array(W*H),s=0;for(i=0;i<W*H;i++){s+=peso[i];acum[i]=s;}
 for(var j=0;j<n;j++){var r=Math.random()*s,lo=0,hi=W*H-1;while(lo<hi){var m=(lo+hi)>>1;if(acum[m]<r)lo=m+1;else hi=m;}
  x=lo%W;y=(lo/W)|0;var k3=lo*4,c;
  if(corFixa)c=[corFixa[0],corFixa[1],corFixa[2]];
  else{var l=lum[lo],f=1.45+(1-l)*.9;c=[Math.min(255,d[k3]*f+30),Math.min(255,d[k3+1]*f+24),Math.min(255,d[k3+2]*f+16)];}
  pts.push({x:(x+Math.random())/W,y:(y+Math.random())/H,c:c,a:modo==="mascara"?.7+lum[lo]*.3:.8});}
 pts.asp=W/H;
 if((modo==="mascara"||md)&&!semRecorte&&pts.length){/* recorta na forma, para ela ocupar a tela */
  var x0=1,y0=1,x1=0,y1=0;pts.forEach(function(p){if(p.x<x0)x0=p.x;if(p.y<y0)y0=p.y;if(p.x>x1)x1=p.x;if(p.y>y1)y1=p.y;});
  var bw=Math.max(.05,x1-x0),bh=Math.max(.05,y1-y0);pts.forEach(function(p){p.x=(p.x-x0)/bw;p.y=(p.y-y0)/bh;});pts.asp=(bw*W)/(bh*H);}
 return pts;
}

/* sprite de brilho, desenhado uma vez */
var SPR=null;function sprite(){if(SPR)return SPR;var c=document.createElement("canvas");c.width=c.height=32;var g=c.getContext("2d"),r=g.createRadialGradient(16,16,0,16,16,16);
 r.addColorStop(0,"rgba(255,248,225,1)");r.addColorStop(.25,"rgba(255,226,160,.55)");r.addColorStop(1,"rgba(255,210,120,0)");g.fillStyle=r;g.fillRect(0,0,32,32);SPR=c;return c;}

function Campo(canvas,opts){
 opts=opts||{};var self=this,g=canvas.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2),W=0,H=0,ps=[],alvo=null,ondas=[],raf=0,vivo=true,t0=performance.now(),estrelas=[];
 var N=opts.n||nPontos(),fundo=opts.fundo!==false;
 function tam(){var r=canvas.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);
  estrelas=[];for(var i=0;i<(fundo?90:0);i++)estrelas.push({x:Math.random()*W,y:Math.random()*H*.8,r:Math.random()*1.1+.2,f:Math.random()*6});}
 tam();
 for(var i=0;i<N;i++)ps.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,tx:W/2,ty:H/2,c:[255,230,170],a:0,aa:.6,s:Math.random()<.06,fase:Math.random()*6.28,livre:1});
 function caixa(asp){var m=opts.margem==null?.08:opts.margem,bw=W*(1-2*m),bh=H*(1-2*m)-(opts.base||0);var w=bw,h=w/asp;if(h>bh){h=bh;w=h*asp;}
  return {x:(W-w)/2,y:(H-(opts.base||0)-h)/2,w:w,h:h};}
 /* leva os pontos para uma forma */
 self.forma=function(pts,espalha){alvo=pts;if(!pts||!pts.length)return;var b=caixa(pts.asp||1);
  for(var i=0;i<ps.length;i++){var p=ps[i],q=pts[i%pts.length];p.tx=b.x+q.x*b.w;p.ty=b.y+q.y*b.h;p.c=q.c;p.aa=q.a;p.livre=0;
   if(espalha){p.x=W/2+(Math.random()-.5)*W*1.4;p.y=H+20+Math.random()*H*.4;p.vx=0;p.vy=-Math.random()*4;}}};
 /* desfaz em redemoinho e depois chama fim() */
 self.desfaz=function(dur,fim){var cx=W/2,cy=H/2;for(var i=0;i<ps.length;i++){var p=ps[i],ang=Math.atan2(p.y-cy,p.x-cx)+1.4,rr=Math.min(W,H)*(.18+Math.random()*.36);
  p.tx=cx+Math.cos(ang)*rr;p.ty=cy+Math.sin(ang)*rr*.8;p.livre=1;p.vx+=(Math.random()-.5)*3;p.vy+=(Math.random()-.5)*3;}
  if(fim)setTimeout(fim,dur||900);};
 self.onda=function(x,y){ondas.push({x:x,y:y,t:0});if(ondas.length>6)ondas.shift();};
 function quadro(now){if(!vivo)return;raf=requestAnimationFrame(quadro);if(document.hidden)return;
  var t=(now-t0)/1000;g.globalCompositeOperation="source-over";
  if(fundo){var gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#05041a");gr.addColorStop(.62,"#0b0a2a");gr.addColorStop(1,"#120d2e");g.fillStyle=gr;g.fillRect(0,0,W,H);
   for(var e=0;e<estrelas.length;e++){var es=estrelas[e];g.fillStyle="rgba(255,244,220,"+(.25+.35*Math.sin(t*1.3+es.f)*Math.sin(t*1.3+es.f))+")";g.fillRect(es.x,es.y,es.r,es.r);}
   /* brilho da lua na água, linhas que ondulam */
   var hz=H*.84;g.fillStyle="rgba(240,213,138,.05)";for(var l=0;l<14;l++){var yy=hz+l*(H-hz)/14,ww=W*(.12+l*.03)*(1+.15*Math.sin(t*.9+l));g.fillRect(W/2-ww/2+Math.sin(t*.7+l*1.7)*8,yy,ww,1);}
  }else g.clearRect(0,0,W,H);
  for(var o=ondas.length-1;o>=0;o--){var on=ondas[o];on.t+=1/60;if(on.t>1.6){ondas.splice(o,1);continue;}
   var R=on.t*Math.min(W,H)*.55;g.strokeStyle="rgba(240,213,138,"+(.35*(1-on.t/1.6))+")";g.lineWidth=1.2;g.beginPath();g.ellipse(on.x,on.y,R,R*.55,0,0,6.283);g.stroke();}
  g.globalCompositeOperation="lighter";var sp=sprite();
  for(var i=0;i<ps.length;i++){var p=ps[i];
   var ax=(p.tx-p.x)*(p.livre?.012:.045),ay=(p.ty-p.y)*(p.livre?.012:.045);
   ax+=Math.sin(t*.8+p.fase+p.y*.01)*.05;ay+=Math.cos(t*.7+p.fase+p.x*.01)*.05;
   for(var k=0;k<ondas.length;k++){var w=ondas[k],dx=p.x-w.x,dy=p.y-w.y,dd=Math.sqrt(dx*dx+dy*dy)||1,Rw=w.t*Math.min(W,H)*.55,band=Math.abs(dd-Rw);
    if(band<28){var f=(1-band/28)*2.2*(1-w.t/1.6);ax+=dx/dd*f;ay+=dy/dd*f;}}
   p.vx=(p.vx+ax)*.86;p.vy=(p.vy+ay)*.86;p.x+=p.vx;p.y+=p.vy;
   p.a+=(p.aa-p.a)*.04;var tw=.7+.3*Math.sin(t*2.2+p.fase),al=p.a*tw;
   if(p.s){g.globalAlpha=al;g.drawImage(sp,p.x-6,p.y-6,12,12);}
   else{g.globalAlpha=al;g.fillStyle="rgb("+(p.c[0]|0)+","+(p.c[1]|0)+","+(p.c[2]|0)+")";g.fillRect(p.x-1.1,p.y-1.1,2.2,2.2);}}
  g.globalAlpha=1;g.globalCompositeOperation="source-over";}
 raf=requestAnimationFrame(quadro);
 function toque(ev){var r=canvas.getBoundingClientRect();self.onda(ev.clientX-r.left,ev.clientY-r.top);if(opts.aoTocar)opts.aoTocar(ev);}
 canvas.addEventListener("pointerdown",toque);
 var ro=null;try{ro=new ResizeObserver(function(){var a=alvo;tam();if(a)self.forma(a);});ro.observe(canvas);}catch(e){addEventListener("resize",function(){tam();if(alvo)self.forma(alvo);});}
 self.fecha=function(){vivo=false;cancelAnimationFrame(raf);canvas.removeEventListener("pointerdown",toque);if(ro)ro.disconnect();};
}

/* ---------- tela cheia com várias formas e botão de transformar ---------- */
var CSS='.pz-v{position:fixed;inset:0;z-index:9000;background:#05041a;touch-action:manipulation;opacity:0;transition:opacity .5s}.pz-v.on{opacity:1}'+
 '.pz-v canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
 '.pz-top{position:absolute;left:0;right:0;top:0;padding:16px 18px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;color:#f0d58a;font-family:Cinzel,Georgia,serif}'+
 '.pz-top b{font-weight:400;font-size:17px;letter-spacing:2px;text-shadow:0 0 14px rgba(217,180,90,.6)}.pz-top small{display:block;font-family:"EB Garamond",Georgia,serif;font-style:italic;font-size:15px;color:#d8cba8;letter-spacing:0;margin-top:4px;max-width:70vw}'+
 '.pz-fecha{pointer-events:auto;background:rgba(5,4,26,.5);border:1px solid rgba(217,180,90,.5);color:#f0d58a;border-radius:50%;width:40px;height:40px;font-size:20px;cursor:pointer}'+
 '.pz-base{position:absolute;left:0;right:0;bottom:22px;display:flex;flex-direction:column;align-items:center;gap:10px;pointer-events:none}'+
 '.pz-btn{pointer-events:auto;width:68px;height:68px;border-radius:50%;border:1px solid rgba(240,213,138,.75);background:radial-gradient(circle at 50% 40%,rgba(240,213,138,.32),rgba(20,14,40,.75));color:#f0d58a;font-size:24px;cursor:pointer;box-shadow:0 0 26px rgba(217,180,90,.45)}'+
 '.pz-leg{font-family:"EB Garamond",Georgia,serif;font-style:italic;color:#e9dcbc;font-size:16px;text-align:center;max-width:86vw;min-height:22px;text-shadow:0 1px 6px #000}';
function estilo(){if(document.getElementById("pz-css"))return;var s=document.createElement("style");s.id="pz-css";s.textContent=CSS;document.head.appendChild(s);}

function abrir(o){
 estilo();var v=document.createElement("div");v.className="pz-v";v.setAttribute("role","dialog");v.setAttribute("aria-label",o.titulo||"Poeira de estrelas");
 v.innerHTML='<canvas aria-hidden="true"></canvas><div class="pz-top"><div><b></b><small></small></div><button class="pz-fecha" aria-label="Fechar">×</button></div>'+
  '<div class="pz-base"><div class="pz-leg" aria-live="polite"></div>'+(o.formas.length>1?'<button class="pz-btn" aria-label="Transformar">✦</button>':'')+'</div>';
 document.body.appendChild(v);var cv=v.querySelector("canvas");v.querySelector(".pz-top b").textContent=o.titulo||"";v.querySelector(".pz-top small").textContent=o.sub||"";
 var leg=v.querySelector(".pz-leg"),bt=v.querySelector(".pz-btn"),cur=0,pts=[],campo=null,ocupado=false;
 var antes=document.body.style.overflow;document.body.style.overflow="hidden";
 requestAnimationFrame(function(){v.classList.add("on");});
 campo=new Campo(cv,{base:o.formas.length>1?110:60,margem:.07});
 var N=nPontos();
 Promise.all(o.formas.map(function(f){return Promise.all([carrega(f.img),f.masc?carrega(f.masc).catch(function(){return null;}):null]).then(function(r){return amostra(r[0],N,f.modo||"mascara",f.cor,r[1]);}).catch(function(){return null;});})).then(function(lista){
  pts=lista;var p0=pts[0];if(!p0){leg.textContent="Não foi possível carregar a forma.";return;}
  campo.forma(p0,true);leg.textContent=o.formas[0].leg||"";
 });
 function prox(){if(ocupado||!pts.length)return;ocupado=true;var n=(cur+1)%o.formas.length;
  campo.desfaz(1000,function(){cur=n;if(pts[cur])campo.forma(pts[cur]);leg.textContent=o.formas[cur].leg||"";ocupado=false;if(window.ARVORE&&ARVORE.vibra)ARVORE.vibra(20);});}
 if(bt)bt.onclick=prox;
 function fecha(){v.classList.remove("on");setTimeout(function(){campo.fecha();v.remove();document.body.style.overflow=antes;},450);removeEventListener("keydown",tecla);if(o.aoFechar)o.aoFechar();}
 function tecla(e){if(e.key==="Escape")fecha();}addEventListener("keydown",tecla);
 v.querySelector(".pz-fecha").onclick=fecha;
 return {fecha:fecha,prox:prox};
}

/* ---------- dentro de um elemento: a imagem surge em poeira e depois aparece inteira ---------- */
function sobre(el,o){
 estilo();var cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");
 cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;z-index:2;transition:opacity 1.2s";
 if(getComputedStyle(el).position==="static")el.style.position="relative";el.appendChild(cv);
 var img=el.querySelector("img");if(img&&o.revela!==false){img.style.transition="opacity 1.4s";img.style.opacity="0";}
 var campo=new Campo(cv,{fundo:false,margem:0,n:Math.round(nPontos()*.9)});
 Promise.all([carrega(o.img),o.masc?carrega(o.masc).catch(function(){return null;}):null]).then(function(r){var im=r[0],pts=amostra(im,nPontos(),"cor",null,r[1],true);campo.forma(pts,true);
  if(REDUZ){if(img)img.style.opacity="1";cv.style.opacity="0";setTimeout(function(){campo.fecha();cv.remove();},1300);return;}
  setTimeout(function(){if(o.revela===false)return;if(img)img.style.opacity="1";cv.style.opacity=".35";},o.tempo||3200);
  setTimeout(function(){if(o.revela===false)return;cv.style.opacity="0";},(o.tempo||3200)+1600);
  setTimeout(function(){if(o.revela===false)return;campo.fecha();cv.remove();if(o.fim)o.fim();},(o.tempo||3200)+2900);
 }).catch(function(){if(img)img.style.opacity="1";campo.fecha();cv.remove();});
 return {campo:campo,fecha:function(){campo.fecha();cv.remove();if(img)img.style.opacity="1";}};
}

window.PoeiraLuz={abrir:abrir,sobre:sobre,amostra:amostra,Campo:Campo,carrega:carrega};
})();
