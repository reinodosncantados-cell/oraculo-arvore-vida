/* Partilhar como imagem: monta uma imagem 1080x1350 (retrato do Instagram) com a carta, a mensagem ou a leitura,
   e o endereço do Atlas dos Mundos no rodapé. Abre uma prévia com Partilhar e Baixar.
   Uso: PartilhaImagem.gerar({kicker, titulo, sub, img, texto, arquivo, data})
   Elaborado por Thiago Cabral Rodrigues. */
(function(){
"use strict";
if(window.PartilhaImagem)return;
var LINK="atlasdosmundos.vercel.app",W=1080,H=1350,OURO="#f0d58a",OURO2="#d9b45a",PERG="#ece0c8";
function fontes(){if(!document.fonts||!document.fonts.load)return Promise.resolve();
 return Promise.all(["400 60px Cinzel","400 40px 'EB Garamond'","italic 400 40px 'EB Garamond'"].map(function(f){return document.fonts.load(f).catch(function(){});})).then(function(){},function(){});}
function img(u){return new Promise(function(ok){if(!u)return ok(null);var i=new Image();i.onload=function(){ok(i);};i.onerror=function(){ok(null);};i.src=u;});}
function linhas(g,txt,larg){var out=[];String(txt||"").split(/\n/).forEach(function(par,pi){if(pi&&out.length)out.push("");var ws=par.split(/\s+/).filter(Boolean),l="";
 ws.forEach(function(w){var t=l?l+" "+w:w;if(g.measureText(t).width>larg&&l){out.push(l);l=w;}else l=t;});if(l)out.push(l);});return out;}
function cantos(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function desenha(o,im){
 var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
 var gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#06051a");gr.addColorStop(.55,"#0e0b2c");gr.addColorStop(1,"#1a1030");g.fillStyle=gr;g.fillRect(0,0,W,H);
 var rg=g.createRadialGradient(W/2,H*.3,40,W/2,H*.3,W*.7);rg.addColorStop(0,"rgba(217,180,90,.16)");rg.addColorStop(1,"rgba(217,180,90,0)");g.fillStyle=rg;g.fillRect(0,0,W,H);
 for(var i=0;i<140;i++){var x=(i*7919)%W,y=(i*104729)%H,a=.15+((i*31)%60)/100;g.fillStyle="rgba(255,244,220,"+a.toFixed(2)+")";var r=((i*13)%3)*.7+.6;g.fillRect(x,y,r,r);}
 g.strokeStyle="rgba(217,180,90,.55)";g.lineWidth=2;g.strokeRect(36,36,W-72,H-72);g.strokeStyle="rgba(217,180,90,.22)";g.lineWidth=1;g.strokeRect(50,50,W-100,H-100);
 g.textAlign="center";g.textBaseline="alphabetic";var y=128;
 if(o.kicker){g.fillStyle=OURO2;g.font="400 30px Cinzel, Georgia, serif";g.fillText(String(o.kicker).toUpperCase().split("").join(String.fromCharCode(8202)),W/2,y);y+=30;}
 if(o.data){g.fillStyle="rgba(236,224,200,.7)";g.font="italic 400 30px 'EB Garamond', Georgia, serif";g.fillText(o.data,W/2,y+16);y+=36;}
 y+=24;
 var temTexto=!!(o.texto&&String(o.texto).trim());
 if(im&&im.length){var n=im.length,gap=24,maxH=temTexto?430:600,cw=Math.min(300,(W-200-(n-1)*gap)/n),hs=im.map(function(q){return q?cw*q.height/q.width:cw*1.6;}),hh=Math.min(maxH,Math.max.apply(null,hs));
  if(Math.max.apply(null,hs)>maxH)cw=cw*maxH/Math.max.apply(null,hs);var tot=n*cw+(n-1)*gap,x1=(W-tot)/2;
  im.forEach(function(q,k){var xx=x1+k*(cw+gap),h=q?cw*q.height/q.width:cw*1.6;g.save();g.shadowColor="rgba(217,180,90,.4)";g.shadowBlur=28;cantos(g,xx,y,cw,h,14);g.fillStyle="#000";g.fill();g.restore();
   if(q){g.save();cantos(g,xx,y,cw,h,14);g.clip();g.drawImage(q,xx,y,cw,h);g.restore();}g.strokeStyle="rgba(240,213,138,.7)";g.lineWidth=2;cantos(g,xx,y,cw,h,14);g.stroke();
   if(o.rotulos&&o.rotulos[k]){g.fillStyle=OURO2;g.font="400 22px Cinzel, Georgia, serif";g.fillText(String(o.rotulos[k]).toUpperCase(),xx+cw/2,y+h+34);}});
  y+=hh+(o.rotulos?96:70);}
 else if(im){var maxH=temTexto?520:700,maxW=W-260,asp=im.width/im.height,h=maxH,w=h*asp;if(w>maxW){w=maxW;h=w/asp;}
  var x0=(W-w)/2;g.save();g.shadowColor="rgba(217,180,90,.45)";g.shadowBlur=40;cantos(g,x0,y,w,h,22);g.fillStyle="#000";g.fill();g.restore();
  g.save();cantos(g,x0,y,w,h,22);g.clip();g.drawImage(im,x0,y,w,h);g.restore();
  g.strokeStyle="rgba(240,213,138,.7)";g.lineWidth=2;cantos(g,x0,y,w,h,22);g.stroke();y+=h+70;}
 else y+=60;
 g.fillStyle=OURO;g.font="400 62px Cinzel, Georgia, serif";g.shadowColor="rgba(217,180,90,.5)";g.shadowBlur=18;
 linhas(g,o.titulo,W-200).slice(0,2).forEach(function(l){g.fillText(l,W/2,y);y+=70;});g.shadowBlur=0;
 if(o.sub){g.fillStyle="rgba(236,224,200,.88)";g.font="italic 400 36px 'EB Garamond', Georgia, serif";linhas(g,o.sub,W-220).slice(0,2).forEach(function(l){g.fillText(l,W/2,y);y+=44;});}
 if(temTexto){y+=18;g.fillStyle="rgba(217,180,90,.6)";g.fillRect(W/2-80,y-14,160,1.5);y+=34;
  g.fillStyle=PERG;var tam=36;g.font="400 "+tam+"px 'EB Garamond', Georgia, serif";var ls=linhas(g,o.texto,W-220),lim=Math.floor((H-170-y)/(tam*1.32));
  if(ls.length>lim){tam=31;g.font="400 "+tam+"px 'EB Garamond', Georgia, serif";ls=linhas(g,o.texto,W-210);lim=Math.floor((H-170-y)/(tam*1.32));}
  if(ls.length>lim){ls=ls.slice(0,lim);var u=ls[lim-1]||"";while(u&&g.measureText(u+"…").width>W-210)u=u.replace(/\s*\S+$/,"");ls[lim-1]=u+"…";}
  ls.forEach(function(l){if(!l){y+=tam*.55;return;}g.fillText(l,W/2,y);y+=tam*1.32;});}
 g.fillStyle="rgba(217,180,90,.85)";g.font="400 30px Cinzel, Georgia, serif";g.fillText(LINK,W/2,H-102);
 g.fillStyle="rgba(236,224,200,.55)";g.font="italic 400 24px 'EB Garamond', Georgia, serif";g.fillText("Thiago Cabral Rodrigues",W/2,H-68);
 return c;
}
var CSS='.pi-v{position:fixed;inset:0;z-index:9100;background:rgba(3,2,14,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;gap:14px}'+
 '.pi-v img{max-width:min(92vw,460px);max-height:68vh;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.6);border:1px solid rgba(217,180,90,.4)}'+
 '.pi-b{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.pi-b button,.pi-b a{font-family:Cinzel,Georgia,serif;font-size:14px;letter-spacing:1.5px;padding:11px 18px;border-radius:4px;cursor:pointer;text-decoration:none;border:1px solid #8a6d2f;background:none;color:#f0d58a}'+
 '.pi-b .p{background:linear-gradient(180deg,#f0d58a,#d9b45a 60%,#8a6d2f);color:#1a1430;border:none}.pi-v p{color:#d8cba8;font:italic 15px "EB Garamond",Georgia,serif;text-align:center;max-width:420px}';
function gerar(o){
 o=o||{};var nome=(o.arquivo||"atlas-dos-mundos").replace(/[^a-z0-9-]/gi,"-").toLowerCase()+".png";
 return fontes().then(function(){return o.imgs?Promise.all(o.imgs.map(img)):img(o.img);}).then(function(im){
  var c=desenha(o,im);
  return new Promise(function(ok){c.toBlob(function(b){ok({blob:b,url:c.toDataURL("image/png")});},"image/png");});
 }).then(function(r){
  if(!document.getElementById("pi-css")){var s=document.createElement("style");s.id="pi-css";s.textContent=CSS;document.head.appendChild(s);}
  var v=document.createElement("div");v.className="pi-v";v.setAttribute("role","dialog");v.setAttribute("aria-label","Imagem para partilhar");
  var arq=null;try{arq=new File([r.blob],nome,{type:"image/png"});}catch(e){}
  var podeShare=!!(arq&&navigator.canShare&&navigator.canShare({files:[arq]}));
  v.innerHTML='<img alt="Prévia da imagem para partilhar"><div class="pi-b">'+(podeShare?'<button class="p" data-s>Partilhar</button>':'')+
   '<a '+(podeShare?'':'class="p" ')+'data-d download="'+nome+'">Baixar imagem</a><button data-f>Fechar</button></div>'+
   '<p>Formato do feed do Instagram, com o endereço do Atlas dos Mundos.</p>';
  v.querySelector("img").src=r.url;var a=v.querySelector("[data-d]");var ou=URL.createObjectURL(r.blob);a.href=ou;
  function fecha(){v.remove();URL.revokeObjectURL(ou);removeEventListener("keydown",tk);}
  function tk(e){if(e.key==="Escape")fecha();}addEventListener("keydown",tk);
  v.querySelector("[data-f]").onclick=fecha;v.addEventListener("click",function(e){if(e.target===v)fecha();});
  var bs=v.querySelector("[data-s]");if(bs)bs.onclick=function(){navigator.share({files:[arq],text:(o.titulo||"")+" · https://"+LINK}).catch(function(){});};
  document.body.appendChild(v);return v;
 });
}
window.PartilhaImagem={gerar:gerar,desenha:desenha};
})();
