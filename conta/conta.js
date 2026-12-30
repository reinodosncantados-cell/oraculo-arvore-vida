/* Conta única dos apps (Árvore da Vida, Atlas dos Mundos e demais).
   Login com Google ou e-mail e senha no Firebase (projeto arvore-da-vida-apps, plano gratuito).
   Tudo o que os apps guardam no navegador passa a ter uma cópia na conta da pessoa:
   contas/{uid}/dados/{chave} = {k, v, t}, e contas/{uid}.ts guarda a data de cada chave.
   Sem login, nada sai do aparelho: o script só anota quando cada chave mudou, para subir depois.
   No primeiro login de um aparelho, o que já estava nele é juntado ao que está na conta, sem perda. */
(function(){
"use strict";
if(window.Conta)return;

var CFG={
 apiKey:"AIzaSyDHNlhVTDTjVRJq9gqdgug5NSd4la5JPDI",
 authDomain:"arvore-da-vida-apps.firebaseapp.com",
 projectId:"arvore-da-vida-apps",
 storageBucket:"arvore-da-vida-apps.firebasestorage.app",
 messagingSenderId:"818434745374",
 appId:"1:818434745374:web:e682bf08cee6ed724fba0f"
};
var V="10.12.2";
var BASE="https://atlasdosmundos.vercel.app/index.html";
var META="nuvem_meta_v1";
var MAXV=800000;
/* Chaves que não sobem: as do próprio Firebase e desta camada, preferências do aparelho,
   códigos de acesso, e apps que têm nuvem própria (Lição do dia e Diário do casal). */
var FORA=[/^firebase:/,/^nuvem_/,/^arv-via-/,/^tuca-/,/^licao-/,/^casal-/,/^const_code$/,/^oraculo_code$/,/^arvore_vibra$/,/^__/];

var LS=null;try{LS=window.localStorage;}catch(e){}
if(!LS)return;
var P=Storage.prototype,oSet=P.setItem,oRem=P.removeItem,oClr=P.clear,oGet=P.getItem;
function lget(k){try{return oGet.call(LS,k);}catch(e){return null;}}
function lset(k,v){try{oSet.call(LS,k,v);return true;}catch(e){return false;}}
function lrem(k){try{oRem.call(LS,k);}catch(e){}}
function sobe(k){if(typeof k!=="string"||!k)return false;for(var i=0;i<FORA.length;i++)if(FORA[i].test(k))return false;return true;}
function chaves(){var r=[];try{for(var i=0;i<LS.length;i++){var k=LS.key(i);if(sobe(k))r.push(k);}}catch(e){}return r;}

var meta;
function lerMeta(){var m;try{m=JSON.parse(lget(META)||"{}")||{};}catch(e){m={};}m.ts=m.ts||{};m.sync=m.sync||{};return m;}
function gravaMeta(){lset(META,JSON.stringify(meta));}
meta=lerMeta();

/* nome da chave como id de documento no Firestore */
function enc(k){return encodeURIComponent(k).replace(/\./g,"%2E").replace(/^_/,"%5F");}
function dec(e){try{return decodeURIComponent(e);}catch(x){return e;}}

/* ---------- anota cada mudança feita pelos apps ---------- */
var fila={},tFila=null,ultimoEnvio=0;
function marca(k){meta=lerMeta();meta.ts[k]=Date.now();gravaMeta();fila[k]=1;agenda();}
P.setItem=function(k,v){
 if(this===LS&&sobe(k=String(k))){var antes=oGet.call(this,k);var r=oSet.call(this,k,v);if(antes!==String(v))marca(k);return r;}
 return oSet.apply(this,arguments);
};
P.removeItem=function(k){
 if(this===LS&&sobe(k=String(k))){var tinha=oGet.call(this,k)!==null;var r=oRem.call(this,k);if(tinha)marca(k);return r;}
 return oRem.apply(this,arguments);
};
P.clear=function(){
 if(this===LS){var ks=chaves(),m0=lerMeta();var r=oClr.call(this);meta=m0;/* clear apaga também a meta: regrava, com as chaves apagadas */
  var now=Date.now();ks.forEach(function(k){meta.ts[k]=now;fila[k]=1;});gravaMeta();agenda();return r;}
 return oClr.apply(this,arguments);
};
function agenda(){if(!usuario)return;clearTimeout(tFila);var espera=Math.max(4000,10000-(Date.now()-ultimoEnvio));tFila=setTimeout(envia,espera);}

/* ---------- Firebase, carregado só quando há conta ou a pessoa abre a janela ---------- */
var FB=null,usuario=null,ouvintes=[],estado="fora",ultimaSync=0,erroSync="";
function carrega(){
 if(FB)return FB;
 var u="https://www.gstatic.com/firebasejs/"+V+"/";
 FB=(window.__contaMock?Promise.resolve(window.__contaMock):Promise.all([import(u+"firebase-app.js"),import(u+"firebase-auth.js"),import(u+"firebase-firestore.js")])).then(function(m){
  var app=m[0].initializeApp(CFG,"conta"),A=m[1],F=m[2];
  var auth=A.getAuth(app);auth.languageCode="pt";
  var o={A:A,F:F,auth:auth,db:F.getFirestore(app)};
  A.getRedirectResult(auth).catch(function(){});
  A.onAuthStateChanged(auth,function(u){
   usuario=u?{uid:u.uid,nome:u.displayName||"",email:u.email||"",verificado:!!u.emailVerified,google:(u.providerData||[]).some(function(p){return p.providerId==="google.com";})}:null;
   meta=lerMeta();
   if(usuario){estado="sincronizando";avisa();sincroniza().catch(function(e){erroSync=traduz(e);estado="erro";avisa();});}
   else{if(meta.uid){meta.uid=null;gravaMeta();}estado="fora";avisa();}
  });
  return o;
 });
 FB.catch(function(){FB=null;});
 return FB;
}
function avisa(){var s=info();ouvintes.forEach(function(f){try{f(s);}catch(e){}});pinta();}
function info(){return {usuario:usuario,estado:estado,ultimaSync:ultimaSync,erro:erroSync};}

/* ---------- juntar duas versões sem perder nada ---------- */
function ehObj(x){return x&&typeof x==="object"&&!Array.isArray(x);}
function junta(a,b){ /* b é a versão mais nova */
 if(Array.isArray(a)&&Array.isArray(b)){var vistos={},r=[];a.concat(b).forEach(function(x){var s=JSON.stringify(x);if(!vistos[s]){vistos[s]=1;r.push(x);}});return r;}
 if(ehObj(a)&&ehObj(b)){var o={},k;for(k in a)o[k]=a[k];for(k in b)o[k]=(k in a)?junta(a[k],b[k]):b[k];return o;}
 if(typeof a==="number"&&typeof b==="number")return Math.max(a,b);
 return b===undefined?a:b;
}
function juntaTexto(remoto,local,localMaisNovo){
 var a,b;try{a=JSON.parse(remoto);b=JSON.parse(local);}catch(e){return localMaisNovo?local:remoto;}
 if(!(ehObj(a)&&ehObj(b))&&!(Array.isArray(a)&&Array.isArray(b)))return localMaisNovo?local:remoto;
 return JSON.stringify(localMaisNovo?junta(a,b):junta(b,a));
}

/* ---------- sincronização ---------- */
var mudouPagina=false;
function refs(o){var F=o.F,db=o.db,uid=usuario.uid;return {man:F.doc(db,"contas",uid),dado:function(k){return F.doc(db,"contas",uid,"dados",enc(k));}};}
function sincroniza(){
 return carrega().then(function(o){
  if(!usuario)return;
  var F=o.F,R=refs(o);
  return F.getDoc(R.man).then(function(s){
   var rts=(s.exists()&&s.data().ts)||{},remoto={},k;
   for(var e in rts)remoto[dec(e)]=rts[e];
   meta=lerMeta();
   var primeira=meta.uid!==usuario.uid;
   if(primeira){meta.uid=usuario.uid;meta.sync={};}
   var baixar=[],subir={};
   for(k in remoto){if(!sobe(k))continue;
    var rt=remoto[k],st=meta.sync[k]||0,lt=meta.ts[k]||0;
    if(rt<=st){if(lt>st)subir[k]=1;continue;}
    baixar.push(k);
   }
   chaves().forEach(function(k){
    if(k in remoto)return;
    if(primeira||(meta.ts[k]||0)>(meta.sync[k]||0))subir[k]=1;
   });
   for(k in meta.ts){if(!(k in remoto)&&lget(k)===null&&(meta.ts[k]||0)>(meta.sync[k]||0)&&sobe(k))subir[k]=1;}
   return Promise.all(baixar.map(function(k){return F.getDoc(R.dado(k)).then(function(d){return {k:k,d:d.exists()?d.data():null};});})).then(function(lista){
    lista.forEach(function(x){
     var k=x.k,rt=remoto[k],r=x.d,local=lget(k),st=meta.sync[k]||0,lt=meta.ts[k]||0;
     var rv=r?r.v:null;
     var mexeuAqui=primeira?local!==null:lt>st;
     if(mexeuAqui&&local!==null&&rv!==null&&local!==rv){
      var j=juntaTexto(rv,local,lt>rt);
      if(j!==local){lset(k,j);mudouPagina=true;}
      meta.sync[k]=rt;meta.ts[k]=Date.now();if(j!==rv)subir[k]=1;
     }else if(mexeuAqui&&local!==null&&rv===null&&lt>rt){
      subir[k]=1;meta.sync[k]=rt;
     }else{
      if(rv===null){if(local!==null){lrem(k);mudouPagina=true;}}
      else if(rv!==local){if(lset(k,rv))mudouPagina=true;}
      meta.sync[k]=rt;meta.ts[k]=rt;delete subir[k];
     }
    });
    gravaMeta();
    Object.keys(subir).forEach(function(k){fila[k]=1;});
    return envia(true);
   });
  });
 }).then(function(){
  ultimaSync=Date.now();erroSync="";estado="em dia";avisa();
  if(mudouPagina){mudouPagina=false;novidade();}
 });
}
function envia(agora){
 clearTimeout(tFila);
 var ks=Object.keys(fila);
 if(!usuario||!ks.length)return Promise.resolve();
 return carrega().then(function(o){
  if(!usuario)return;
  var F=o.F,R=refs(o);meta=lerMeta();
  ks=ks.slice(0,400);ks.forEach(function(k){delete fila[k];});
  var b=F.writeBatch(o.db),tsMan={},n=0;
  ks.forEach(function(k){
   var v=lget(k),t=meta.ts[k]||Date.now();
   if(v!==null&&v.length>MAXV)return;
   b.set(R.dado(k),{k:k,v:v,t:t});tsMan[enc(k)]=t;n++;
  });
  if(!n)return;
  var man={ts:tsMan,atualizada:Date.now()};
  if(!meta.criada){man.criada=Date.now();}
  b.set(R.man,man,{merge:true});
  ultimoEnvio=Date.now();
  return b.commit().then(function(){
   meta=lerMeta();ks.forEach(function(k){if(tsMan[enc(k)])meta.sync[k]=tsMan[enc(k)];});meta.criada=meta.criada||Date.now();gravaMeta();
   ultimaSync=Date.now();estado="em dia";erroSync="";avisa();
   if(Object.keys(fila).length)agenda();
  },function(e){ks.forEach(function(k){fila[k]=1;});erroSync=traduz(e);estado="erro";avisa();if(!agora)setTimeout(agenda,30000);throw e;});
 });
}
function despeja(){if(usuario&&Object.keys(fila).length)envia().catch(function(){});}
document.addEventListener("visibilitychange",function(){if(document.hidden)despeja();else if(usuario&&Date.now()-ultimaSync>60000)sincroniza().catch(function(){});});
window.addEventListener("pagehide",despeja);

/* ---------- aviso de novidade vinda da nuvem ---------- */
var aberta=Date.now();
function novidade(){
 try{if(typeof window.__contaNovidade==="function"&&window.__contaNovidade())return;}catch(e){}
 var foco=document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
 var ja=false;try{ja=sessionStorage.getItem("nuvem_recarregou")===location.pathname;}catch(e){}
 if(!foco&&!ja&&Date.now()-aberta<8000){try{sessionStorage.setItem("nuvem_recarregou",location.pathname);}catch(e){}location.reload();return;}
 toast("Seu caminho foi atualizado com a sua conta.","Atualizar",function(){location.reload();});
}

/* ---------- ações da conta ---------- */
function traduz(e){
 var c=(e&&e.code)||"",m={
  "auth/invalid-email":"Esse e-mail não parece válido.",
  "auth/missing-password":"Digite a senha.",
  "auth/weak-password":"A senha precisa ter pelo menos 6 caracteres.",
  "auth/email-already-in-use":"Já existe uma conta com esse e-mail. Use Entrar, ou Esqueci a senha.",
  "auth/invalid-credential":"E-mail ou senha não conferem.",
  "auth/wrong-password":"E-mail ou senha não conferem.",
  "auth/user-not-found":"Não há conta com esse e-mail. Use Criar conta.",
  "auth/too-many-requests":"Muitas tentativas. Espere alguns minutos e tente de novo.",
  "auth/popup-closed-by-user":"A janela do Google foi fechada antes de terminar.",
  "auth/cancelled-popup-request":"A janela do Google foi fechada antes de terminar.",
  "auth/network-request-failed":"Sem conexão com a internet agora.",
  "auth/requires-recent-login":"Por segurança, entre de novo e repita o pedido.",
  "auth/unauthorized-domain":"Este endereço ainda não está liberado para o login.",
  "auth/account-exists-with-different-credential":"Esse e-mail já entra de outro jeito. Use o mesmo modo da primeira vez.",
  "permission-denied":"A nuvem recusou o pedido. Tente sair e entrar de novo.",
  "unavailable":"A nuvem não respondeu. Tento de novo em seguida."
 };
 return m[c]||("Não deu certo agora"+(c?" ("+c+")":"")+".");
}
function google(){return carrega().then(function(o){var p=new o.A.GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});
 return o.A.signInWithPopup(o.auth,p).catch(function(e){if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"))return o.A.signInWithRedirect(o.auth,p);throw e;});});}
function entrar(email,senha){return carrega().then(function(o){return o.A.signInWithEmailAndPassword(o.auth,email,senha);});}
function criar(email,senha,nome){return carrega().then(function(o){return o.A.createUserWithEmailAndPassword(o.auth,email,senha).then(function(c){
 var ps=[];if(nome)ps.push(o.A.updateProfile(c.user,{displayName:nome}).then(function(){if(usuario)usuario.nome=nome;avisa();}));
 ps.push(o.A.sendEmailVerification(c.user).catch(function(){}));return Promise.all(ps);});});}
function esqueci(email){return carrega().then(function(o){return o.A.sendPasswordResetEmail(o.auth,email);});}
function sair(limpar){return (Object.keys(fila).length?envia().catch(function(){}):Promise.resolve()).then(carrega).then(function(o){return o.A.signOut(o.auth);}).then(function(){
 if(limpar){chaves().forEach(lrem);lrem(META);meta={ts:{},sync:{}};location.reload();}
 else{meta=lerMeta();meta.uid=null;meta.sync={};gravaMeta();}
});}
function apagarConta(){
 return carrega().then(function(o){
  if(!usuario)return;
  var F=o.F,uid=usuario.uid,u=o.auth.currentUser;
  return F.getDocs(F.collection(o.db,"contas",uid,"dados")).then(function(s){
   var docs=s.docs.slice(),ps=[];
   while(docs.length){var b=F.writeBatch(o.db);docs.splice(0,400).forEach(function(d){b.delete(d.ref);});ps.push(b.commit());}
   return Promise.all(ps);
  }).then(function(){return F.deleteDoc(F.doc(o.db,"contas",uid));})
  .then(function(){return o.A.deleteUser(u);})
  .then(function(){meta=lerMeta();meta.uid=null;meta.sync={};gravaMeta();});
 });
}

/* ---------- janela da conta ---------- */
var css=
"#conta-fundo{position:fixed;inset:0;z-index:2147483000;background:rgba(4,3,14,.72);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Georgia,'Times New Roman',serif}"+
"#conta-jan{width:100%;max-width:380px;max-height:92vh;overflow:auto;background:#0d0b24;color:#efe6cf;border:1px solid rgba(214,178,94,.45);border-radius:14px;padding:22px 20px 18px;box-shadow:0 12px 40px rgba(0,0,0,.5);position:relative}"+
"#conta-jan h2{margin:0 0 6px;font-size:21px;color:#e8c977;font-weight:normal;letter-spacing:.3px}"+
"#conta-jan p{margin:6px 0;font-size:14.5px;line-height:1.45;color:#d9cfb6}"+
"#conta-jan .x{position:absolute;top:8px;right:10px;background:none;border:0;color:#cbb98a;font-size:24px;cursor:pointer;line-height:1}"+
"#conta-jan button.b{display:block;width:100%;margin:8px 0;padding:11px 12px;border-radius:9px;border:1px solid rgba(214,178,94,.55);background:rgba(214,178,94,.12);color:#f3e7c4;font:15px Georgia,serif;cursor:pointer}"+
"#conta-jan button.b.p{background:#d6b25e;color:#1a1408;border-color:#d6b25e}"+
"#conta-jan button.b.g{background:#fff;color:#222;border-color:#ddd;display:flex;align-items:center;justify-content:center;gap:9px}"+
"#conta-jan button.b.d{border-color:rgba(230,120,110,.6);color:#f0b0a8;background:transparent}"+
"#conta-jan button:disabled{opacity:.55;cursor:wait}"+
"#conta-jan input{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:10px 11px;border-radius:8px;border:1px solid rgba(214,178,94,.4);background:#14112e;color:#f3e7c4;font:15px Georgia,serif}"+
"#conta-jan .ou{display:flex;align-items:center;gap:8px;margin:12px 0 4px;color:#9f957c;font-size:13px}#conta-jan .ou:before,#conta-jan .ou:after{content:'';flex:1;border-top:1px solid rgba(214,178,94,.25)}"+
"#conta-jan .lk{background:none;border:0;color:#e8c977;text-decoration:underline;cursor:pointer;font:13.5px Georgia,serif;padding:4px 0}"+
"#conta-jan .msg{min-height:18px;font-size:13.5px;color:#f0b0a8;margin:6px 0}#conta-jan .msg.ok{color:#a9d8a0}"+
"#conta-jan .peq{font-size:12.5px;color:#a89e84}#conta-jan .peq a{color:#e8c977}"+
"#conta-jan .linha{display:flex;gap:8px}#conta-jan .linha button{flex:1}"+
"#conta-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483001;background:#14112e;color:#efe6cf;border:1px solid rgba(214,178,94,.55);border-radius:10px;padding:10px 12px;font:14px Georgia,serif;display:flex;gap:10px;align-items:center;max-width:92vw;box-shadow:0 6px 24px rgba(0,0,0,.45)}"+
"#conta-toast button{background:#d6b25e;color:#1a1408;border:0;border-radius:7px;padding:6px 10px;font:14px Georgia,serif;cursor:pointer}";
function estilo(){if(document.getElementById("conta-css"))return;var s=document.createElement("style");s.id="conta-css";s.textContent=css;document.head.appendChild(s);}
function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstChild;}
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function toast(txt,bt,fn){estilo();var t=document.getElementById("conta-toast");if(t)t.remove();
 t=el('<div id="conta-toast"><span>'+esc(txt)+'</span>'+(bt?'<button>'+esc(bt)+'</button>':'')+'</div>');document.body.appendChild(t);
 if(bt)t.querySelector("button").onclick=function(){t.remove();fn&&fn();};setTimeout(function(){if(t.parentNode)t.remove();},bt?15000:5000);}
var GSVG='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.1 5.3-4.6 7l7.2 5.6c4.2-3.9 7.1-9.6 7.1-17z"/><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.2-5.6c-2.2 1.5-5 2.4-8.7 2.4-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
var jan=null,modo="entrar";
function quando(t){if(!t)return "";var s=Math.round((Date.now()-t)/1000);if(s<60)return "agora";if(s<3600)return "há "+Math.round(s/60)+" min";return new Date(t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});}
function abrir(m){estilo();modo=m||"entrar";
 if(!jan){jan=el('<div id="conta-fundo" role="dialog" aria-modal="true" aria-label="Sua conta"><div id="conta-jan"></div></div>');
  jan.addEventListener("click",function(e){if(e.target===jan)fechar();});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&jan&&jan.parentNode)fechar();});}
 document.body.appendChild(jan);pinta();carrega().then(function(){pinta();},function(){var j=document.getElementById("conta-jan");if(j)j.querySelector(".msg").textContent="Sem conexão com a internet agora.";});
}
function fechar(){if(jan&&jan.parentNode)jan.remove();}
function pinta(){
 var j=document.getElementById("conta-jan");if(!j||!jan||!jan.parentNode)return;
 var h='<button class="x" aria-label="Fechar">×</button>';
 if(usuario){
  var st=estado==="sincronizando"?"Juntando o que está neste aparelho com a sua conta…":estado==="erro"?"":"Tudo guardado na conta"+(ultimaSync?", "+quando(ultimaSync):"")+".";
  h+='<h2>Sua conta</h2><p><b>'+esc(usuario.nome||usuario.email)+'</b>'+(usuario.nome&&usuario.email?'<br><span class="peq">'+esc(usuario.email)+'</span>':'')+'</p>'+
   '<p>'+st+'</p>'+(!usuario.google&&!usuario.verificado?'<p class="peq">Confirme o e-mail pelo link que enviamos, para recuperar a senha se precisar.</p>':'')+
   '<p class="msg'+(erroSync?'':' ok')+'">'+esc(erroSync)+'</p>'+
   '<button class="b p" data-a="sync">Sincronizar agora</button>'+
   '<button class="b" data-a="sair">Sair</button>'+
   '<button class="b" data-a="sairlimpa">Sair e limpar este aparelho</button>'+
   '<button class="lk" data-a="apagar">Apagar minha conta e os dados da nuvem</button>'+
   '<p class="peq"><a href="'+BASE+'privacidade.html" target="_blank" rel="noopener">Termos e privacidade</a></p>';
 }else if(modo==="esqueci"){
  h+='<h2>Recuperar a senha</h2><p>Mandamos um link para o seu e-mail criar uma senha nova.</p>'+
   '<input type="email" id="conta-email" placeholder="seu e-mail" autocomplete="email">'+
   '<p class="msg"></p><button class="b p" data-a="enviar">Enviar o link</button><button class="lk" data-a="voltar">Voltar</button>';
 }else{
  var novo=modo==="criar";
  h+='<h2>'+(novo?'Criar sua conta':'Entrar')+'</h2><p>Com a conta, o seu caminho nos apps fica guardado na nuvem e abre em qualquer celular ou computador. O que já está neste aparelho vai junto.</p>'+
   '<button class="b g" data-a="google">'+GSVG+'<span>Continuar com o Google</span></button>'+
   '<div class="ou">ou com e-mail</div>'+
   (novo?'<input type="text" id="conta-nome" placeholder="seu nome" autocomplete="name">':'')+
   '<input type="email" id="conta-email" placeholder="seu e-mail" autocomplete="email">'+
   '<input type="password" id="conta-senha" placeholder="'+(novo?'crie uma senha (6 ou mais)':'sua senha')+'" autocomplete="'+(novo?'new-password':'current-password')+'">'+
   '<p class="msg"></p>'+
   '<button class="b p" data-a="'+(novo?'criar':'entrar')+'">'+(novo?'Criar conta':'Entrar')+'</button>'+
   '<div class="linha"><button class="lk" data-a="'+(novo?'irentrar':'ircriar')+'">'+(novo?'Já tenho conta':'Criar conta com e-mail')+'</button>'+(novo?'':'<button class="lk" data-a="iresqueci">Esqueci a senha</button>')+'</div>'+
   '<p class="peq">Ao entrar ou criar a conta, você aceita os <a href="'+BASE+'privacidade.html" target="_blank" rel="noopener">termos e a política de privacidade</a>.</p>';
 }
 j.innerHTML=h;
 j.querySelector(".x").onclick=fechar;
 [].forEach.call(j.querySelectorAll("[data-a]"),function(b){b.onclick=function(){acao(b.getAttribute("data-a"),b);};});
 var s=j.querySelector("#conta-senha");if(s)s.addEventListener("keydown",function(e){if(e.key==="Enter")acao(modo==="criar"?"criar":"entrar");});
}
function msg(t,ok){var m=document.querySelector("#conta-jan .msg");if(m){m.textContent=t||"";m.className="msg"+(ok?" ok":"");}}
function ocupa(b,f){var bs=document.querySelectorAll("#conta-jan button");[].forEach.call(bs,function(x){x.disabled=true;});
 return f().then(function(r){[].forEach.call(document.querySelectorAll("#conta-jan button"),function(x){x.disabled=false;});return r;},function(e){[].forEach.call(document.querySelectorAll("#conta-jan button"),function(x){x.disabled=false;});msg(traduz(e));});}
function val(id){var i=document.getElementById(id);return i?i.value.trim():"";}
function acao(a,b){
 if(a==="ircriar"){modo="criar";pinta();return;}
 if(a==="irentrar"||a==="voltar"){modo="entrar";pinta();return;}
 if(a==="iresqueci"){var e0=val("conta-email");modo="esqueci";pinta();var ie=document.getElementById("conta-email");if(ie)ie.value=e0;return;}
 if(a==="google")return ocupa(b,google);
 if(a==="entrar")return ocupa(b,function(){return entrar(val("conta-email"),(document.getElementById("conta-senha")||{}).value||"");});
 if(a==="criar")return ocupa(b,function(){return criar(val("conta-email"),(document.getElementById("conta-senha")||{}).value||"",val("conta-nome"));});
 if(a==="enviar")return ocupa(b,function(){var e=val("conta-email");return esqueci(e).then(function(){msg("Se houver conta com "+e+", o link chega em instantes. Veja também o spam.",true);});});
 if(a==="sync")return ocupa(b,function(){return envia(true).then(sincroniza);});
 if(a==="sair")return ocupa(b,function(){return sair(false).then(function(){modo="entrar";pinta();msg("Você saiu. O que está neste aparelho continua aqui.",true);});});
 if(a==="sairlimpa"){if(!confirm("Sair e apagar deste aparelho o que os apps guardaram? Na sua conta, tudo continua guardado."))return;return ocupa(b,function(){return sair(true);});}
 if(a==="apagar"){if(!confirm("Apagar a sua conta e tudo o que ela guardou na nuvem? Isso não tem volta. O que está neste aparelho continua nele."))return;
  return ocupa(b,function(){return apagarConta().then(function(){modo="entrar";pinta();msg("Conta e dados da nuvem apagados.",true);});});}
}

/* ---------- início ---------- */
window.Conta={abrir:abrir,fechar:fechar,info:info,sincroniza:function(){return sincroniza();},
 aoMudar:function(f){ouvintes.push(f);try{f(info());}catch(e){}return function(){ouvintes=ouvintes.filter(function(x){return x!==f;});};},
 _junta:junta};
/* Links "minha conta" em qualquer página: <a data-conta>. */
document.addEventListener("click",function(e){var t=e.target&&e.target.closest&&e.target.closest("[data-conta]");if(t){e.preventDefault();abrir();}},true);
if(meta.uid||location.hash==="#conta"){carrega();if(location.hash==="#conta"){var ab=function(){abrir();};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ab);else ab();}}
})();
