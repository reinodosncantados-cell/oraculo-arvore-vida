/* Árvore da Vida: efeito de areia ao voltar.
   Quando se toca num "voltar" (← Árvore da Vida, ‹ voltar, ← início...), as letras e imagens
   da tela viram grãos de areia que o vento leva para a esquerda; depois a tela anterior aparece.
   Sem rede e sem dependências. Quem pede menos movimento no aparelho não vê o efeito. */
(function(){
"use strict";
if(window.__AREIA)return;window.__AREIA=1;

var calmo=false;
try{calmo=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var rodando=false,passa=null;

function ehVoltar(el){
 if(!el||el.nodeType!==1)return false;
 if(el.id==="fio-btn"||el.closest&&el.closest("#areia-tela"))return false;
 var tag=el.tagName;
 if(tag==="A"){
  var h=el.getAttribute("href")||"";
  if(/(^|\/)(hub|hub2d)\.html([?#]|$)/.test(h))return true;
 }
 var clicavel=tag==="A"||tag==="BUTTON"||el.getAttribute("role")==="button"||(el.classList&&el.classList.contains("voltar"));
 if(!clicavel)return false;
 if(el.classList&&el.classList.contains("voltar"))return true;
 var rot=(el.getAttribute("aria-label")||el.getAttribute("title")||"");
 if(/anterior/i.test(rot)||/^(b|p)?ant$/i.test(el.id||""))return false;
 if(/^voltar\b/i.test(rot))return true;
 var t=(el.textContent||"").replace(/\s+/g," ").trim();
 if(!t||t.length>48)return false;
 return /^(←|‹|«|⟵)/.test(t)||/^voltar\b/i.test(t);
}
function acha(alvo){
 for(var el=alvo,i=0;el&&i<5;el=el.parentElement,i++)if(ehVoltar(el))return el;
 return null;
}
function navega(el){
 if(el.tagName!=="A")return false;
 var h=el.getAttribute("href");if(!h||h.charAt(0)==="#"||/^javascript:/i.test(h))return false;
 if(el.target&&el.target!=="_self")return false;
 try{var u=new URL(el.href,location.href);return !(u.pathname===location.pathname&&u.search===location.search&&u.host===location.host);}catch(e){return false;}
}

/* ---------- colhe os grãos: o que está escrito e as imagens da tela ---------- */
function rgba(s){var m=/rgba?\(([^)]+)\)/.exec(s||"");if(!m)return null;var p=m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};}
function visivel(el,cs){
 if(el.checkVisibility){try{return el.checkVisibility({opacityProperty:true,visibilityProperty:true});}catch(e){}}
 return cs.visibility!=="hidden"&&cs.display!=="none"&&parseFloat(cs.opacity)>0;
}
function colhe(W,H){
 var cv=document.createElement("canvas");cv.width=W;cv.height=H;
 var g=cv.getContext("2d",{willReadFrequently:true});if(!g)return null;
 g.textBaseline="alphabetic";
 var andou=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;if(!p)return 2;
  var tg=p.tagName;if(tg==="SCRIPT"||tg==="STYLE"||tg==="NOSCRIPT"||tg==="TEXTAREA"||tg==="OPTION")return 2;
  if(p.closest("#areia-tela"))return 2;
  return /\S/.test(n.nodeValue)?1:2;
 }});
 var rg=document.createRange(),cache=new Map(),palavras=0,n,re=/\S+/g,mx;
 while((n=andou.nextNode())&&palavras<2600){
  var p=n.parentElement,info=cache.get(p);
  if(!info){
   var cs=getComputedStyle(p),c=rgba(cs.color);
   if(!c||c.a<0.05)c={r:240,g:213,b:138,a:1};
   info={ok:visivel(p,cs),font:cs.fontStyle+" "+cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily,
    cor:"rgba("+c.r+","+c.g+","+c.b+","+c.a+")",up:cs.textTransform==="uppercase",low:cs.textTransform==="lowercase",
    ls:cs.letterSpacing,fs:parseFloat(cs.fontSize)||16};
   cache.set(p,info);
  }
  if(!info.ok)continue;
  var v=n.nodeValue;re.lastIndex=0;
  while((mx=re.exec(v))&&palavras<2600){
   rg.setStart(n,mx.index);rg.setEnd(n,mx.index+mx[0].length);
   var r=rg.getClientRects()[0];
   if(!r||r.width<1||r.bottom<0||r.top>H||r.right<0||r.left>W)continue;
   var w=info.up?mx[0].toUpperCase():info.low?mx[0].toLowerCase():mx[0];
   g.font=info.font;g.fillStyle=info.cor;
   if("letterSpacing" in g)g.letterSpacing=(info.ls&&info.ls!=="normal")?info.ls:"0px";
   var m=g.measureText(w),as=m.fontBoundingBoxAscent||info.fs*.8,de=m.fontBoundingBoxDescent||info.fs*.22;
   g.fillText(w,r.left,r.top+(r.height-(as+de))/2+as);
   palavras++;
  }
 }
 if("letterSpacing" in g)g.letterSpacing="0px";
 /* imagens da própria casa (as de fora não podem ser lidas), numa folha à parte:
    as letras têm a sua cota de grãos e não se perdem no meio da figura */
 var cv2=document.createElement("canvas");cv2.width=W;cv2.height=H;
 var g2=cv2.getContext("2d",{willReadFrequently:true}),temImg=false,imgs=document.images;
 for(var i=0;g2&&i<imgs.length;i++){
  var im=imgs[i];if(!im.complete||!im.naturalWidth)continue;
  var src=im.currentSrc||im.src;
  if(!(src.indexOf(location.origin+"/")===0||/^data:/i.test(src)))continue;
  var b=im.getBoundingClientRect();if(b.width<6||b.height<6||b.bottom<0||b.top>H||b.right<0||b.left>W)continue;
  var ci=getComputedStyle(im);if(!visivel(im,ci))continue;
  try{g2.globalAlpha=Math.min(1,parseFloat(ci.opacity)||1);g2.drawImage(im,b.left,b.top,b.width,b.height);temImg=true;}catch(e){}
 }
 var grande=W*H>600000,out={n:0,x:[],y:[],c:[]};
 amostra(g,W,H,1,grande?15000:9000,out);
 if(temImg)amostra(g2,W,H,3,grande?9000:5000,out);
 return out.n?out:null;
}
function amostra(g,W,H,passo,MAX,out){
 var d;try{d=g.getImageData(0,0,W,H).data;}catch(e){return;}
 var xs=[],ys=[],cs=[];
 for(var y=0;y<H;y+=passo)for(var x=passo>1?(y/passo&1):0;x<W;x+=passo){
  var k=(y*W+x)*4,a=d[k+3];if(a<70)continue;
  xs.push(x);ys.push(y);cs.push((a<<24)|(d[k+2]<<16)|(d[k+1]<<8)|d[k]);
 }
 var tot=xs.length;
 /* sorteio sem repetir, até o teto */
 if(tot>MAX){for(var j=0;j<MAX;j++){var q=j+Math.floor(Math.random()*(tot-j));
  var t=xs[j];xs[j]=xs[q];xs[q]=t;t=ys[j];ys[j]=ys[q];ys[q]=t;t=cs[j];cs[j]=cs[q];cs[q]=t;}tot=MAX;}
 for(var i=0;i<tot;i++){out.x.push(xs[i]);out.y.push(ys[i]);out.c.push(cs[i]);}
 out.n+=tot;
}

/* ---------- o vento ---------- */
var css=null;
function estilo(){
 if(css)return;css=document.createElement("style");css.id="areia-css";
 css.textContent="#areia-tela{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483000;pointer-events:none;image-rendering:pixelated}"+
 "html.areia-vai body>*:not(#areia-tela){opacity:0!important;transition:opacity .16s ease!important}"+
 "html.areia-volta body>*:not(#areia-tela){transition:opacity .34s ease!important}";
 document.head.appendChild(css);
}
function sopra(depois,saindo){
 var W=Math.max(1,Math.round(window.innerWidth)),H=Math.max(1,Math.round(window.innerHeight));
 var gr=null;try{gr=colhe(W,H);}catch(e){gr=null;}
 if(!gr){setTimeout(depois,0);return;}
 rodando=true;estilo();
 var cv=document.createElement("canvas");cv.id="areia-tela";cv.width=W;cv.height=H;cv.setAttribute("aria-hidden","true");
 document.body.appendChild(cv);
 var g=cv.getContext("2d"),img=g.createImageData(W,H),b32=new Uint32Array(img.data.buffer);
 var N=gr.n,X=new Float32Array(N),Y=new Float32Array(N),VX=new Float32Array(N),VY=new Float32Array(N),
  DL=new Float32Array(N),FS=new Float32Array(N),C=new Uint32Array(N),A=new Uint8Array(N);
 var grosso=(window.devicePixelRatio||1)<1.5;
 for(var i=0;i<N;i++){
  X[i]=gr.x[i];Y[i]=gr.y[i];C[i]=gr.c[i]&0x00ffffff;A[i]=gr.c[i]>>>24;
  DL[i]=(gr.x[i]/W)*0.36+(gr.y[i]/H)*0.08+Math.random()*0.12;
  VX[i]=-(40+Math.random()*150);VY[i]=-(15+Math.random()*60);FS[i]=Math.random()*6.283;
 }
 document.documentElement.classList.add("areia-vai");
 var t0=performance.now(),ult=t0,VIDA=0.62,FIM=0.36+0.08+0.12+VIDA,chamou=false;
 function quadro(ag){
  var t=(ag-t0)/1000,dt=Math.min(0.05,(ag-ult)/1000);ult=ag;
  b32.fill(0);
  for(var i=0;i<N;i++){
   var s=t-DL[i];if(s>VIDA)continue;
   if(s>0){
    VX[i]-=260*dt;VY[i]+=(Math.sin(s*7+FS[i])*120-30)*dt;
    X[i]+=VX[i]*dt;Y[i]+=VY[i]*dt;
   }
   var x=X[i]|0,y=Y[i]|0;if(x<0||y<0||x>=W||y>=H)continue;
   var al=s>0?A[i]*(1-s/VIDA):A[i];
   var px=((al&255)<<24)|C[i],k=y*W+x;b32[k]=px;
   if(grosso&&x+1<W){b32[k+1]=px;if(y+1<H){b32[k+W]=px;b32[k+W+1]=px;}}
  }
  g.putImageData(img,0,0);
  if(!chamou&&t>(saindo?0.5:0.3)){chamou=true;depois();
   if(!saindo){var de=document.documentElement;de.classList.add("areia-volta");de.classList.remove("areia-vai");}}
  if(t<FIM)requestAnimationFrame(quadro);
  else if(!saindo)acaba();
 }
 requestAnimationFrame(quadro);
}
function acaba(){
 var cv=document.getElementById("areia-tela");if(cv)cv.remove();
 var de=document.documentElement;de.classList.remove("areia-vai");
 setTimeout(function(){de.classList.remove("areia-volta");},400);
 rodando=false;
}
/* De volta pela seta do navegador: a página guardada não pode ficar apagada. */
window.addEventListener("pageshow",function(e){if(e.persisted||document.getElementById("areia-tela"))acaba();});

window.addEventListener("click",function(e){
 if(calmo||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var el=acha(e.target);if(!el)return;
 if(passa===el){passa=null;return;}
 e.preventDefault();e.stopImmediatePropagation();
 if(rodando)return;
 var sai=navega(el);
 sopra(function(){
  if(sai){location.href=el.href;return;}
  passa=el;try{el.click();}finally{passa=null;}
 },sai);
},true);
window.ARVORE_AREIA={sopra:sopra};
})();
