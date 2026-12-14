// Geometria Sagrada: telas próprias. Criar formas (construção guiada com compasso e régua), Numerologia (cálculo e leitura).
// Tudo roda no aparelho. Nada é enviado nem guardado, a não ser as formas já concluídas (só o nome delas).
(function(){
const REF=window.GEOMETRIA_REFS||{};
const css=`
.gs-palco{max-width:420px;margin:6px auto 4px;position:relative}
.gs-palco svg{width:100%;height:auto;display:block;border-radius:50%;background:radial-gradient(circle,rgba(20,14,40,.72),rgba(7,6,20,.82) 70%);border:1px solid rgba(217,180,90,.35);box-shadow:0 0 30px rgba(0,0,0,.5) inset;touch-action:none}
.gs-palco canvas{width:100%;height:auto;display:block;border-radius:50%;background:radial-gradient(circle,rgba(20,14,40,.72),rgba(7,6,20,.85) 70%);border:1px solid rgba(217,180,90,.35);touch-action:none}
.gs-traco{stroke-linecap:round;stroke-linejoin:round}
.gs-alvo{fill:rgba(240,213,138,.25);stroke:#f0d58a;stroke-width:2;animation:gsPulsa 1.3s ease-in-out infinite;cursor:pointer}
@keyframes gsPulsa{0%,100%{opacity:.45}50%{opacity:1}}
.gs-passo{max-width:520px;margin:10px auto;padding:13px 15px;border-radius:12px;background:rgba(8,6,22,.55);border:1px solid rgba(217,180,90,.3);font-size:15.5px;line-height:1.55}
.gs-passo b{color:var(--ouro);font-size:12px;letter-spacing:.08em;text-transform:uppercase;display:block;margin-bottom:4px}
.gs-acoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px auto}
.gs-bt{font-family:inherit;font-size:14px;padding:9px 15px;border-radius:999px;border:1px solid rgba(217,180,90,.5);background:rgba(10,8,14,.5);color:var(--pergaminho);cursor:pointer}
.gs-bt.pri{background:linear-gradient(180deg,var(--ouro-claro),var(--ouro));color:#1a1430;border-color:var(--ouro)}
.gs-bt:disabled{opacity:.4;cursor:default}
.gs-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px;max-width:520px;margin:0 auto}
.gs-cartao{cursor:pointer;border:1px solid rgba(217,180,90,.35);border-radius:12px;padding:12px;background:rgba(8,6,22,.55);text-align:left}
.gs-cartao:hover{border-color:var(--ouro)}
.gs-cartao .s{font-size:22px;color:var(--ouro-claro)}
.gs-cartao h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:14.5px;color:var(--ouro-claro);margin:4px 0 2px}
.gs-cartao p{font-size:13px;color:var(--pergaminho-fosco);line-height:1.4}
.gs-cartao.feito{border-color:#9a7ad9;box-shadow:0 0 0 1px rgba(154,122,217,.4)}
.gs-cartao.feito h3::after{content:" ✓";color:#c9b3f5}
.gs-ler{max-width:520px;margin:12px auto;padding:14px 16px;border-radius:12px;background:rgba(8,6,22,.6);border:1px solid rgba(217,180,90,.35)}
.gs-ler h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:16px;color:var(--ouro-claro);margin-bottom:6px}
.gs-ler p{font-size:15px;line-height:1.58;margin-bottom:8px}
.gs-ler .ref{font-size:12px;color:var(--ouro);opacity:.85;font-style:italic}
.gs-ler .le{font-size:14px;color:var(--pergaminho-fosco)}
.gs-ler .le b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.gs-cores{display:flex;gap:8px;justify-content:center;margin:6px 0}
.gs-cor{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.25);cursor:pointer}
.gs-cor.on{border-color:#fff;box-shadow:0 0 10px rgba(255,255,255,.5)}
.gs-campo{display:block;width:100%;box-sizing:border-box;padding:12px 14px;border-radius:10px;border:1px solid var(--ouro-fosco);background:rgba(10,8,14,.55);color:var(--pergaminho);font-family:inherit;font-size:16px;margin:6px 0}
.gs-rot{font-size:13px;color:var(--ouro);letter-spacing:.05em;margin-top:8px;display:block}
.gs-num{display:flex;gap:14px;align-items:flex-start;max-width:520px;margin:10px auto;padding:14px 15px;border-radius:12px;background:rgba(8,6,22,.58);border:1px solid rgba(217,180,90,.3);cursor:pointer}
.gs-num .n{flex:0 0 54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Cinzel',Georgia,serif;font-size:24px;color:#1a1430;background:radial-gradient(circle at 35% 30%,var(--ouro-claro),var(--ouro) 60%,var(--ouro-fosco))}
.gs-num .n.mestre{background:radial-gradient(circle at 35% 30%,#e7dbff,#9a7ad9 60%,#5a3f99);color:#fff}
.gs-num h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:15px;color:var(--ouro-claro);margin-bottom:2px}
.gs-num .q{font-size:12.5px;color:var(--ouro);font-style:italic;margin-bottom:4px}
.gs-num p{font-size:14.5px;line-height:1.5}
.gs-conta{font-size:13px;color:var(--pergaminho-fosco);margin-top:6px;word-break:break-word}
.gs-det{display:none;margin-top:8px}
.gs-num.aberto .gs-det{display:block}
.gs-det p{margin-bottom:6px}
.gs-det b{color:var(--ouro);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.gs-letras{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:520px;margin:8px auto}
.gs-letra{min-width:30px;padding:4px 5px;border-radius:7px;background:rgba(8,6,22,.55);border:1px solid rgba(217,180,90,.25);text-align:center;font-size:14px;line-height:1.15}
.gs-letra i{display:block;font-style:normal;font-size:11px;color:var(--ouro)}
.gs-letra.v{border-color:rgba(154,122,217,.7)}
.gs-letra.sp{background:none;border:none;min-width:10px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const assina=()=>`<div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
const barra=()=>`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;
function liga(){const v=document.getElementById("volta");if(v)v.onclick=()=>history.back();}
const CHAVE="geometriasagrada.formas.v1";
function feitos(){try{return JSON.parse(localStorage.getItem(CHAVE)||"{}")||{};}catch(e){return{};}}
function marca(id){const f=feitos();f[id]=1;try{localStorage.setItem(CHAVE,JSON.stringify(f));}catch(e){}}

// ---------- geometria ----------
const PI=Math.PI,cos=Math.cos,sin=Math.sin,sq3=Math.sqrt(3),FI=(1+Math.sqrt(5))/2;
const P=(r,gr)=>[r*cos(gr*PI/180),r*sin(gr*PI/180)];
const C=(x,y,r,o)=>Object.assign({k:"c",x,y,r},o||{});
const L=(a,b,o)=>Object.assign({k:"l",a,b},o||{});
const G=(pts,o)=>Object.assign({k:"g",pts},o||{});
const D=(x,y,o)=>Object.assign({k:"d",x,y},o||{});
const T=(x,y,s,o)=>Object.assign({k:"t",x,y,s},o||{});
const A=(d,o)=>Object.assign({k:"a",d},o||{});
const f1=n=>Math.round(n*100)/100;

function formaVesica(){const a=[-50,0],b=[50,0],c=[0,-50*sq3],d=[0,50*sq3];return[
 {t:"Marque dois pontos. Eles serão os centros. A distância entre eles será a abertura do compasso.",els:[D(...a),D(...b),L(a,b,{fino:1})]},
 {t:"Ponha a ponta do compasso no ponto da esquerda e abra até o da direita. Toque no ponto que pulsa para girar.",alvo:a,els:[C(...a,100)]},
 {t:"Agora com centro no ponto da direita, mesma abertura. Cada círculo passa pelo centro do outro.",alvo:b,els:[C(...b,100)]},
 {t:"O espaço comum aos dois é a vesica. Ligue os centros ao ponto de cima onde os círculos se cruzam: eis o triângulo equilátero de Euclides (Elementos I.1).",els:[G([a,b,c],{real:1}),D(...c)]},
 {t:"Ligue também ao ponto de baixo. Os dois triângulos formam um losango, e a altura da vesica é a raiz de 3 vezes o raio.",els:[G([a,b,d],{real:1}),D(...d),L(c,d,{fino:1})]}
];}
function formaSemente(r){r=r||55;const ps=[[0,0]];for(let k=0;k<6;k++)ps.push(P(r,-90+k*60));const out=[
 {t:"Trace um círculo. Ele é a unidade de onde tudo vai nascer.",alvo:[0,0],els:[D(0,0),C(0,0,r)]}];
 for(let k=1;k<=6;k++)out.push({t:k===1?"Ponha o compasso no ponto mais alto da borda, mesma abertura, e gire. É a vesica outra vez.":(k<6?"Ponha o compasso onde o último círculo cruza o primeiro, e gire.":"O sexto círculo fecha a roda. Você tem a Semente da Vida: sete círculos."),alvo:ps[k],els:[C(...ps[k],r)]});
 return out;}
function formaFlor(){const r=50,out=formaSemente(r).slice(0,1);out[0].t="Trace o círculo central. A Flor da Vida cresce de dentro para fora, sempre com a mesma abertura do compasso.";
 const anel1=[];for(let k=0;k<6;k++)anel1.push(C(...P(r,-90+k*60),r));
 out.push({t:"Os seis círculos em volta, cada um com centro na borda do central: a Semente da Vida.",els:anel1});
 const anel2=[];for(let k=0;k<6;k++){anel2.push(C(...P(r*sq3,-60+k*60),r));anel2.push(C(...P(2*r,-90+k*60),r));}
 out.push({t:"Mais doze círculos, com centro nos cruzamentos de fora. São 19 ao todo.",els:anel2});
 out.push({t:"Um círculo maior envolve tudo, com raio três vezes o primeiro. Esta é a Flor da Vida como aparece nos cadernos de Leonardo e no padrão do Osireion.",els:[C(0,0,3*r,{real:1}),C(0,0,3*r+4,{fino:1})]});
 return out;}
function centrosFruto(r){const ps=[[0,0]];for(let k=0;k<6;k++)ps.push(P(2*r,-90+k*60));for(let k=0;k<6;k++)ps.push(P(4*r,-90+k*60));return ps;}
function formaFruto(){const r=26,ps=centrosFruto(r);const anel=(i0)=>ps.slice(i0,i0+6).map(p=>C(...p,r));return[
 {t:"Um círculo no centro.",alvo:[0,0],els:[C(0,0,r)]},
 {t:"Seis círculos iguais em volta, encostados no central, sem se cruzar.",els:anel(1)},
 {t:"Mais seis, na mesma linha, encostados nos de dentro. São 13 círculos: o Fruto da Vida.",els:anel(7)}
];}
function formaMetatron(){const r=26,ps=centrosFruto(r);const out=formaFruto();out.push({t:"Marque o centro de cada um dos 13 círculos.",els:ps.map(p=>D(...p))});
 const ls=[];for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)ls.push(L(ps[i],ps[j],{fino:1,real:1}));
 out.push({t:"Ligue cada centro a todos os outros: 78 linhas. Eis o Cubo de Metatron. Procure nele o hexágono, a estrela de seis pontas e um cubo visto de quina.",els:ls,rapido:1});
 return out;}
function formaHexagono(){const R=120,ps=[];for(let k=0;k<6;k++)ps.push(P(R,-90+k*60));const out=[
 {t:"Trace um círculo. Sem fechar o compasso, você vai dividir a borda em seis partes iguais.",alvo:[0,0],els:[D(0,0),C(0,0,R)]}];
 for(let k=0;k<6;k++){const a=-90+k*60;out.push({t:k===0?"Ponha a ponta no alto da borda e risque um arco que cruze o círculo dos dois lados.":(k<5?"Ponha a ponta onde o último arco cruzou a borda e risque de novo.":"O sexto arco volta ao início. O raio cabe exatamente seis vezes na borda."),alvo:ps[k],els:[A(arco(ps[k],R,a+180-70,a+180+70),{fino:1}),D(...ps[(k+1)%6])]});}
 out.push({t:"Ligue os seis pontos: o hexágono, a forma dos favos de mel.",els:[G(ps,{real:1})]});
 out.push({t:"Ligue um ponto sim, um não: dois triângulos entrelaçados, a estrela de seis pontas, a que sobe e a que desce.",els:[G([ps[0],ps[2],ps[4]],{real:1,cor2:1}),G([ps[1],ps[3],ps[5]],{real:1,cor2:1})]});
 return out;}
function arco(c,R,g1,g2){const a=P(R,g1),b=P(R,g2);return `M${f1(c[0]+a[0])} ${f1(c[1]+a[1])} A${R} ${R} 0 0 1 ${f1(c[0]+b[0])} ${f1(c[1]+b[1])}`;}
function formaPentagrama(){const R=130,ps=[];for(let k=0;k<5;k++)ps.push(P(R,-90+k*72));const lado=Math.hypot(ps[1][0]-ps[0][0],ps[1][1]-ps[0][1]),diag=Math.hypot(ps[2][0]-ps[0][0],ps[2][1]-ps[0][1]);return[
 {t:"Trace um círculo. O pentágono pede cinco pontos a cada 72 graus da borda.",alvo:[0,0],els:[D(0,0),C(0,0,R,{fino:1})]},
 {t:"Marque os cinco pontos, a partir do alto.",els:ps.map(p=>D(...p))},
 {t:"Ligue os vizinhos: o pentágono.",els:[G(ps,{real:1})]},
 {t:"Agora as diagonais, de cada ponto ao segundo seguinte. Surge o pentagrama, que os pitagóricos chamavam Saúde, segundo Luciano.",els:[G([ps[0],ps[2],ps[4],ps[1],ps[3]],{real:1,cor2:1})]},
 {t:"Meça: a diagonal dividida pelo lado dá "+(diag/lado).toFixed(3).replace(".",",")+". É a razão áurea, demonstrada por Euclides em XIII.8. Dentro do pentagrama nasce outro pentágono, e a proporção se repete para dentro.",els:[T(0,R+34,"diagonal ÷ lado = "+(diag/lado).toFixed(3).replace(".",","))]}
];}
function formaEspiral(){const fib=[1,1,2,3,5,8,13],u=12;let x0=0,y0=0,x1=1,y1=1;const sq=[[0,0,1]];
 // direções: direita, baixo, esquerda, cima (y para baixo na tela)
 for(let i=1;i<fib.length;i++){const s=fib[i],d=i%4;let x,y;
  if(d===1){x=x1;y=y0;}else if(d===2){x=x1-s;y=y1;}else if(d===3){x=x0-s;y=y1-s;}else{x=x0;y=y0-s;}
  sq.push([x,y,s]);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+s);y1=Math.max(y1,y+s);}
 const cx=(x0+x1)/2,cy=(y0+y1)/2,M=(v,c)=>f1((v-c)*u);
 const quad=(q,i)=>{const[x,y,s]=q,d=i%4;let ax,ay,bx,by,ox,oy;
  // centro do arco no canto que toca o quadrado anterior
  if(d===0){ox=x+s;oy=y+s;ax=x;ay=y+s;bx=x+s;by=y;}
  if(d===1){ox=x;oy=y+s;ax=x;ay=y;bx=x+s;by=y+s;}
  if(d===2){ox=x;oy=y;ax=x+s;ay=y;bx=x;by=y+s;}
  if(d===3){ox=x+s;oy=y;ax=x+s;ay=y+s;bx=x;by=y;}
  return `M${M(ax,cx)} ${M(ay,cy)} A${s*u} ${s*u} 0 0 1 ${M(bx,cx)} ${M(by,cy)}`;};
 const out=[{t:"Desenhe um quadrado de lado 1. A espiral áurea nasce de quadrados que crescem pela sequência de Fibonacci: 1, 1, 2, 3, 5, 8, 13.",els:[G([[M(0,cx),M(0,cy)],[M(1,cx),M(0,cy)],[M(1,cx),M(1,cy)],[M(0,cx),M(1,cy)]],{real:1})]}];
 sq.slice(1).forEach((q,j)=>{const[x,y,s]=q;out.push({t:"Encoste um quadrado de lado "+s+" ("+fib[j]+" + "+(j>0?fib[j-1]:0)+(j===0?", o primeiro repetido":"")+"), girando sempre no mesmo sentido.",els:[G([[M(x,cx),M(y,cy)],[M(x+s,cx),M(y,cy)],[M(x+s,cx),M(y+s,cy)],[M(x,cx),M(y+s,cy)]],{real:1})]});});
 out.push({t:"Agora, em cada quadrado, um quarto de círculo de canto a canto. A curva que cresce sem mudar de forma é a espiral áurea. O retângulo final tem lados 21 e 13, quase na razão áurea; Kepler notou que essas razões se aproximam dela.",els:sq.map((q,i)=>A(quad(q,i),{real:1,cor2:1})),rapido:0});
 return out;}
function formaTetractys(){const h=60,ps=[];const rows=[];for(let r=0;r<4;r++){const row=[];for(let i=0;i<=r;i++)row.push([(i-r/2)*h*1.15,-100+r*h]);rows.push(row);}
 const nomes=["Um ponto: a mônada, a origem.","Dois pontos: a linha, a díade.","Três pontos: o plano, o triângulo, a tríade.","Quatro pontos: o sólido, o tetraedro."];
 const out=rows.map((row,r)=>({t:nomes[r]+" Fileira de "+(r+1)+".",els:row.map(p=>C(p[0],p[1],10,{real:1,cheio:1}))}));
 const bx=1.5*h*1.15+36,by=-100+3*h+24;out.push({t:"1 + 2 + 3 + 4 = 10, a década perfeita (Aristóteles, Metafísica I 5). As razões entre as fileiras, 2:1, 3:2 e 4:3, são a oitava, a quinta e a quarta musicais. Os pitagóricos juravam por esta figura.",els:[G([[0,-100-40],[bx,by],[-bx,by]],{fino:1})]});
 return out;}

const FORMAS=[
 {id:"circulo",n:"O ponto e o círculo",s:"☉",d:"A unidade que gira em volta de si.",passos:()=>[
  {t:"Marque um ponto. Ele não tem tamanho: é a imagem da origem.",els:[D(0,0)]},
  {t:"Ponha ali a ponta do compasso, abra, e gire. Toque no ponto que pulsa.",alvo:[0,0],els:[C(0,0,110,{real:1})]},
  {t:"Ponto e círculo juntos: o símbolo do Sol na astronomia antiga e do todo que nasce de um centro.",els:[C(0,0,6,{real:1,cheio:1})]}],
  ler:{tr:"Para Lawlor, a geometria sagrada começa aqui: o ponto, sem dimensão, desdobra-se no círculo, a forma em que cada ponto da borda está à mesma distância do centro.",ref:REF.lawlor,app:"O círculo não tem começo nem fim. Muitos o usam como figura do sagrado justamente por isso: é o todo inteiro de uma vez."}},
 {id:"vesica",n:"Vesica piscis",s:"◎",d:"Dois círculos, um triângulo. Euclides I.1.",passos:formaVesica,
  ler:{tr:"A primeira proposição dos Elementos usa exatamente esta figura para construir o triângulo equilátero. A tradição posterior deu-lhe o nome de vesica piscis e a viu como o ventre das formas.",ref:REF.eucI1,app:"Dois inteiros que se encontram e geram um terceiro espaço. É talvez a imagem mais simples de relação."}},
 {id:"hexagono",n:"Hexágono e estrela",s:"⬡",d:"O raio cabe seis vezes na borda.",passos:formaHexagono,
  ler:{tr:"Com a mesma abertura, o compasso divide o círculo em seis. Daí saem o hexágono e os dois triângulos entrelaçados, que muitas tradições leem como o que sobe e o que desce, o céu e a terra.",ref:REF.lawlor,app:"No Sri Yantra, triângulos para cima e para baixo representam Shiva e Shakti; na estrela de seis pontas, a mesma ideia de encontro aparece com dois triângulos."}},
 {id:"semente",n:"Semente da Vida",s:"❀",d:"Sete círculos com uma só abertura.",passos:()=>formaSemente(55),
  ler:{tr:"Sete círculos iguais, cada um passando pelo centro dos vizinhos. O padrão é antigo; o nome Semente da Vida é moderno.",ref:REF.flor,app:"Muitos leem os sete círculos como os sete dias da criação. É leitura simbólica, não está no padrão antigo."}},
 {id:"flor",n:"Flor da Vida",s:"✿",d:"Dezenove círculos numa rede de luz.",passos:formaFlor,
  ler:{tr:"Na forma mais comum, 19 círculos dentro de um maior. Aparece num marfim fenício de cerca de 900 a.C., no Osireion de Abidos e nos cadernos de Leonardo. Drunvalo Melchizedek a apresenta como padrão da criação.",ref:REF.flor,app:"A beleza da Flor está em que nada foi medido: tudo nasce da mesma abertura do compasso, repetida."}},
 {id:"fruto",n:"Fruto da Vida",s:"❂",d:"Treze círculos que se tocam.",passos:formaFruto,
  ler:{tr:"Treze círculos tirados da rede da Flor, encostados sem se cruzar.",ref:REF.flor,app:"Para a leitura de Drunvalo, é a ponte entre a Flor e os sólidos; para a matemática, é um empacotamento de círculos numa rede hexagonal."}},
 {id:"metatron",n:"Cubo de Metatron",s:"✳",d:"Os 13 centros ligados entre si.",passos:formaMetatron,
  ler:{tr:"Ligando os centros do Fruto da Vida, todos com todos, aparecem projeções de sólidos como o cubo. O nome Metatron vem do arcanjo da tradição judaica posterior; a ligação com a figura é moderna.",ref:REF.flor,app:"Olhe com calma: o mesmo desenho pode ser lido como plano ou como volume. É um bom exercício de mudar o ponto de vista."}},
 {id:"pentagrama",n:"Pentagrama e razão áurea",s:"☆",d:"A estrela em que fi se repete.",passos:formaPentagrama,
  ler:{tr:"As diagonais do pentágono se cortam em extrema e média razão, e a parte maior é o lado (Euclides XIII.8). Os pitagóricos usavam o pentagrama como sinal e o chamavam Saúde, segundo Luciano.",ref:REF.eucXIII8,app:"Na magia ritual moderna o pentagrama ganhou outros sentidos; isso entra no app de ocultismo, com as suas fontes."}},
 {id:"espiral",n:"Espiral áurea",s:"φ",d:"Quadrados de Fibonacci e a curva que cresce.",passos:formaEspiral,
  ler:{tr:"A sequência de Fibonacci (Liber abaci, 1202) gera quadrados cujos lados se aproximam da razão áurea. A espiral traçada neles cresce sem mudar de forma.",ref:REF.fibonacci,app:"Conchas e girassóis lembram espirais assim, mas nem toda espiral da natureza é áurea. Mario Livio mostra muitos exageros."}},
 {id:"tetractys",n:"Tetractys",s:"▵",d:"Os dez pontos do juramento pitagórico.",passos:formaTetractys,
  ler:{tr:"Os pitagóricos juravam pela tetractys, fonte que tem as raízes da natureza eterna, segundo Sexto Empírico. As fileiras são o ponto, a linha, o plano e o sólido.",ref:REF.sexto,app:"É a figura que une número, forma e música numa só imagem."}},
 {id:"solidos",n:"Sólidos de Platão",s:"◇",d:"Os cinco sólidos, para girar com o dedo.",tipo:"solidos"},
 {id:"mandala",n:"Mandala livre",s:"✺",d:"Desenhe com o dedo em simetria.",tipo:"mandala"}
];

// ---------- desenho em SVG ----------
const CORES={ouro:["#f0d58a","#d9b45a"],violeta:["#d9c8ff","#9a7ad9"],branco:["#ffffff","#cfd8ff"],rosa:["#ffd1e0","#e58fb2"]};
let cor=localStorage.getItem("geometriasagrada.cor")||"ouro";if(!CORES[cor])cor="ouro";
function svgEl(e){const c=CORES[cor],k=e.cor2?c[1]:c[0],w=e.fino?1.1:(e.real?2.2:1.6),op=e.fino?.55:.92;
 if(e.k==="c")return `<circle class="gs-traco" cx="${f1(e.x)}" cy="${f1(e.y)}" r="${f1(e.r)}" stroke="${k}" stroke-width="${w}" stroke-opacity="${op}" ${e.cheio?`fill="${k}" fill-opacity=".85"`:'fill="none"'}/>`;
 if(e.k==="l")return `<line class="gs-traco" x1="${f1(e.a[0])}" y1="${f1(e.a[1])}" x2="${f1(e.b[0])}" y2="${f1(e.b[1])}" stroke="${k}" stroke-width="${w}" stroke-opacity="${op}"/>`;
 if(e.k==="g")return `<polygon class="gs-traco" fill="none" points="${e.pts.map(p=>f1(p[0])+","+f1(p[1])).join(" ")}" stroke="${k}" stroke-width="${w}" stroke-opacity="${op}"/>`;
 if(e.k==="a")return `<path class="gs-traco" fill="none" d="${e.d}" stroke="${k}" stroke-width="${w}" stroke-opacity="${op}"/>`;
 if(e.k==="d")return `<circle cx="${f1(e.x)}" cy="${f1(e.y)}" r="3.6" fill="${c[0]}"/>`;
 if(e.k==="t")return `<text x="${f1(e.x)}" y="${f1(e.y)}" fill="${c[0]}" font-size="15" text-anchor="middle" font-family="EB Garamond,Georgia,serif">${esc(e.s)}</text>`;
 return "";}
function anima(g,rapido){const ns=g.querySelectorAll(".gs-traco");ns.forEach((n,i)=>{let len=0;try{len=n.getTotalLength();}catch(e){}if(!len)return;n.style.strokeDasharray=len;n.style.strokeDashoffset=len;const dur=rapido?.35:Math.min(1.4,.5+len/600),atraso=rapido?i*.012:i*.18;n.style.transition=`stroke-dashoffset ${dur}s ease ${atraso}s`;requestAnimationFrame(()=>requestAnimationFrame(()=>{n.style.strokeDashoffset=0;}));});}

function renderCriar(){
  setBg(ARTE);const f=feitos();
  app.innerHTML=cab("Criar formas")+barra()+`<p class="es-nota" style="text-align:center">Escolha uma forma e construa passo a passo, como com compasso e régua. Você marca o centro, o app gira o compasso.</p>
   <div class="gs-grade">${FORMAS.map(x=>`<div class="gs-cartao${f[x.id]?" feito":""}" data-f="${x.id}"><div class="s">${x.s}</div><h3>${esc(x.n)}</h3><p>${esc(x.d)}</p></div>`).join("")}</div>
   <p class="nota-rodape">As construções seguem a matemática de Euclides. As leituras simbólicas vêm com o seu autor, e o comentário do app vem marcado.</p>`+assina();
  liga();
  app.querySelector(".gs-grade").onclick=e=>{const c=e.target.closest(".gs-cartao");if(!c)return;S.tela="forma";S.forma=c.dataset.f;S.passo=0;render();};
}
function coresHTML(){return `<div class="gs-cores">${Object.keys(CORES).map(k=>`<span class="gs-cor${k===cor?" on":""}" data-c="${k}" title="${k}" style="background:${CORES[k][1]}"></span>`).join("")}</div>`;}
function ligaCores(fn){app.querySelectorAll(".gs-cor").forEach(b=>b.onclick=()=>{cor=b.dataset.c;try{localStorage.setItem("geometriasagrada.cor",cor);}catch(e){}fn();});}

function renderForma(){
  const F=FORMAS.find(x=>x.id===S.forma);if(!F){S.tela="criar";return renderCriar();}
  if(F.tipo==="solidos")return renderSolidos(F);
  if(F.tipo==="mandala")return renderMandala(F);
  setBg(ARTE);
  const passos=F.passos();const n=passos.length;S.passo=Math.max(0,Math.min(S.passo||0,n));
  const fim=S.passo>=n;
  app.innerHTML=cab(F.n)+barra()+`
   <div class="gs-palco"><svg id="gsvg" viewBox="-180 -180 360 360" xmlns="http://www.w3.org/2000/svg"><g id="gfeito"></g><g id="gnovo"></g><g id="galvo"></g></svg></div>
   ${coresHTML()}
   <div class="gs-passo" id="gpasso"></div>
   <div class="gs-acoes" id="gacoes"></div>
   <div id="gler"></div>`+assina();
  liga();ligaCores(()=>renderForma());
  const gf=document.getElementById("gfeito"),gn=document.getElementById("gnovo"),ga=document.getElementById("galvo");
  gf.innerHTML=passos.slice(0,Math.max(0,S.passo-1)).map(p=>p.els.map(svgEl).join("")).join("");
  if(S.passo>0){gn.innerHTML=passos[S.passo-1].els.map(svgEl).join("");if(S._anima){anima(gn,passos[S.passo-1].rapido);S._anima=false;}}
  const gp=document.getElementById("gpasso"),gac=document.getElementById("gacoes");
  if(!fim){
    const p=passos[S.passo];
    gp.innerHTML=`<b>Passo ${S.passo+1} de ${n}</b>${esc(p.t)}`;
    if(p.alvo){ga.innerHTML=`<circle class="gs-alvo" cx="${f1(p.alvo[0])}" cy="${f1(p.alvo[1])}" r="11"/>`;ga.querySelector("circle").onclick=avanca;}
    gac.innerHTML=`${S.passo>0?`<button class="gs-bt" id="gvolta">Desfazer</button>`:""}<button class="gs-bt pri" id="gvai">${p.alvo?"Girar o compasso":"Traçar"}</button>`;
  }else{
    gp.innerHTML=`<b>Forma concluída</b>Você construiu ${esc(F.n)}. Abaixo, o que as tradições dizem dela.`;
    gac.innerHTML=`<button class="gs-bt" id="gvolta">Desfazer</button><button class="gs-bt" id="grefaz">Refazer</button><button class="gs-bt pri" id="gsalva">Baixar imagem</button>`;
    marca(F.id);
    document.getElementById("gler").innerHTML=lerHTML(F);
    document.getElementById("grefaz").onclick=()=>{S.passo=0;renderForma();};
    document.getElementById("gsalva").onclick=()=>baixaSVG(document.getElementById("gsvg"),F.id);
  }
  const gv=document.getElementById("gvai");if(gv)gv.onclick=avanca;
  const gb=document.getElementById("gvolta");if(gb)gb.onclick=()=>{S.passo--;renderForma();};
  function avanca(){S.passo++;S._anima=true;renderForma();}
}
function lerHTML(F){const L=F.ler;return `<div class="gs-ler"><h3>O que dizem desta forma</h3><p>${esc(L.tr)}</p><div class="ref">${esc(L.ref||"")}</div><p class="le" style="margin-top:8px"><b>Leitura do app</b>${esc(L.app)}</p></div>`;}
function baixaPNG(cv,nome){try{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="geometria-"+nome+".png";document.body.appendChild(a);a.click();a.remove();}catch(e){alertaFalha();}}
function alertaFalha(){const p=document.getElementById("gpasso");if(p)p.innerHTML+=`<br><i>Não consegui gerar a imagem neste aparelho. Uma captura de tela funciona igual.</i>`;}
function baixaSVG(svg,nome){try{const s=new XMLSerializer().serializeToString(svg).replace(/class="gs-traco"/g,'stroke-linecap="round"').replace(/style="[^"]*"/g,"");
  const img=new Image();const url="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s.replace("<svg",'<svg width="1080" height="1080"'));
  img.onload=()=>{const cv=document.createElement("canvas");cv.width=cv.height=1080;const g=cv.getContext("2d");const gr=g.createRadialGradient(540,540,0,540,540,760);gr.addColorStop(0,"#1a1238");gr.addColorStop(1,"#07061a");g.fillStyle=gr;g.fillRect(0,0,1080,1080);g.drawImage(img,0,0,1080,1080);baixaPNG(cv,nome);};
  img.onerror=alertaFalha;img.src=url;}catch(e){alertaFalha();}}

// ---------- sólidos de Platão em 3D ----------
const SOL=(()=>{const t=FI,it=1/FI;
 const tet={v:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]]};
 const oct={v:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]};
 const cub={v:[]};for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])cub.v.push([x,y,z]);
 const ico={v:[]};for(const a of[-1,1])for(const b of[-1,1]){ico.v.push([0,a,b*t]);ico.v.push([a,b*t,0]);ico.v.push([b*t,0,a]);}
 const dod={v:cub.v.slice()};for(const a of[-1,1])for(const b of[-1,1]){dod.v.push([0,a*it,b*t]);dod.v.push([a*it,b*t,0]);dod.v.push([b*t,0,a*it]);}
 function arestas(s){const vs=s.v;let m=Infinity;for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++){const d=Math.hypot(vs[i][0]-vs[j][0],vs[i][1]-vs[j][1],vs[i][2]-vs[j][2]);if(d<m)m=d;}
  const e=[];for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++){const d=Math.hypot(vs[i][0]-vs[j][0],vs[i][1]-vs[j][1],vs[i][2]-vs[j][2]);if(Math.abs(d-m)<1e-6)e.push([i,j]);}
  const R=Math.max(...vs.map(v=>Math.hypot(...v)));s.v=vs.map(v=>v.map(c=>c/R));s.e=e;return s;}
 return[
  Object.assign(arestas(tet),{n:"Tetraedro",el:"Fogo",f:"4 triângulos, 4 vértices, 6 arestas",t:"O mais agudo e móvel. Para Platão, o fogo corta e penetra."}),
  Object.assign(arestas(oct),{n:"Octaedro",el:"Ar",f:"8 triângulos, 6 vértices, 12 arestas",t:"Intermediário entre fogo e água, segundo o Timeu."}),
  Object.assign(arestas(ico),{n:"Icosaedro",el:"Água",f:"20 triângulos, 12 vértices, 30 arestas",t:"O mais arredondado dos feitos de triângulos, que rola e flui."}),
  Object.assign(arestas(cub),{n:"Cubo",el:"Terra",f:"6 quadrados, 8 vértices, 12 arestas",t:"O mais estável, de bases quadradas. A terra não se transforma nos outros elementos."}),
  Object.assign(arestas(dod),{n:"Dodecaedro",el:"O todo",f:"12 pentágonos, 20 vértices, 30 arestas",t:"O deus o usou para o todo, diz o Timeu (55c). A ligação com o éter é posterior."})
 ];})();
function renderSolidos(F){
  setBg(ARTE);S.sol=S.sol||0;const s=SOL[S.sol];
  app.innerHTML=cab(F.n)+barra()+`<div class="tabs">${SOL.map((x,i)=>`<span class="tab${i===S.sol?" ativa":""}" data-i="${i}">${x.n}</span>`).join("")}</div>
   <div class="gs-palco"><svg id="gsvg" viewBox="-180 -180 360 360" xmlns="http://www.w3.org/2000/svg"><g id="gsol"></g></svg></div>
   ${coresHTML()}
   <div class="gs-passo"><b>${esc(s.n)} · ${esc(s.el)}</b>${esc(s.f)}. ${esc(s.t)} Arraste para girar.</div>
   <div class="gs-ler"><h3>O que dizem</h3><p>Euclides prova que só existem estes cinco sólidos regulares (Elementos XIII.18). Platão faz deles os elementos do mundo no Timeu, e Kepler os encaixou entre as órbitas dos planetas em 1596.</p><div class="ref">${esc(REF.timeu||"")}</div><div class="ref">${esc(REF.eucXIII18||"")}</div><p class="le" style="margin-top:8px"><b>Leitura do app</b>Gire devagar e observe: cada sólido tem todas as faces iguais e todos os vértices iguais. É a regularidade perfeita que só cinco formas alcançam.</p></div>`+assina();
  liga();ligaCores(()=>renderSolidos(F));marca(F.id);
  app.querySelector(".tabs").onclick=e=>{const t=e.target.closest(".tab");if(!t)return;S.sol=+t.dataset.i;render();};
  const g=document.getElementById("gsol"),svg=document.getElementById("gsvg");let ax=.5,ay=.6,vx=.004,vy=.006,arr=null,vivo=true;
  const c=CORES[cor];
  function desenha(){const R=140,cx=cos(ax),sx=sin(ax),cy=cos(ay),sy=sin(ay);
   const pr=s.v.map(([x,y,z])=>{let y1=y*cx-z*sx,z1=y*sx+z*cx;let x2=x*cy+z1*sy,z2=-x*sy+z1*cy;const k=3.2/(3.2-z2);return[x2*R*k,y1*R*k,z2];});
   g.innerHTML=s.e.map(([i,j])=>{const z=(pr[i][2]+pr[j][2])/2,o=.35+.6*(z+1)/2;return `<line x1="${f1(pr[i][0])}" y1="${f1(pr[i][1])}" x2="${f1(pr[j][0])}" y2="${f1(pr[j][1])}" stroke="${z>0?c[0]:c[1]}" stroke-width="${z>0?2.3:1.3}" stroke-opacity="${f1(o)}" stroke-linecap="round"/>`;}).join("")+pr.map(p=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${p[2]>0?3.4:2.2}" fill="${c[0]}" fill-opacity="${f1(.4+.5*(p[2]+1)/2)}"/>`).join("");}
  function laco(){if(!vivo||!document.body.contains(svg)){vivo=false;return;}if(!arr){ax+=vx;ay+=vy;}desenha();requestAnimationFrame(laco);}
  svg.addEventListener("pointerdown",e=>{arr=[e.clientX,e.clientY];try{svg.setPointerCapture(e.pointerId);}catch(_){}});
  svg.addEventListener("pointermove",e=>{if(!arr)return;const dx=e.clientX-arr[0],dy=e.clientY-arr[1];ay+=dx*.01;ax+=dy*.01;vx=dy*.0006;vy=dx*.0006;arr=[e.clientX,e.clientY];});
  const solta=()=>{arr=null;if(Math.abs(vx)<.002&&Math.abs(vy)<.002){vx=.003;vy=.005;}};
  svg.addEventListener("pointerup",solta);svg.addEventListener("pointercancel",solta);
  desenha();requestAnimationFrame(laco);
}

// ---------- mandala livre ----------
function renderMandala(F){
  setBg(ARTE);S.raios=S.raios||8;
  app.innerHTML=cab(F.n)+barra()+`<div class="tabs">${[6,8,12,16].map(k=>`<span class="tab${k===S.raios?" ativa":""}" data-k="${k}">${k} raios</span>`).join("")}</div>
   <div class="gs-palco"><canvas id="gcv" width="900" height="900"></canvas></div>
   ${coresHTML()}
   <div class="gs-passo"><b>Mandala livre</b>Desenhe com o dedo. Cada traço se repete ${S.raios} vezes em volta do centro, com espelho. Respire devagar enquanto traça.</div>
   <div class="gs-acoes"><button class="gs-bt" id="glimpa">Limpar</button><button class="gs-bt pri" id="gsalva">Baixar imagem</button></div>
   <div class="gs-ler"><h3>A mandala</h3><p>No Sri Yantra e nas mandalas da Índia e do Tibete, o desenho em volta de um centro é suporte de meditação: o olhar vai da borda ao ponto central.</p><div class="ref">${esc(REF.yantra||"")}</div><p class="le" style="margin-top:8px"><b>Leitura do app</b>Aqui não há regra: só a simetria. Desenhar devagar, sem objetivo, já é uma prática de atenção.</p></div>`+assina();
  liga();ligaCores(()=>{guarda();renderMandala(F);});
  app.querySelector(".tabs").onclick=e=>{const t=e.target.closest(".tab");if(!t)return;guarda();S.raios=+t.dataset.k;render();};
  const cv=document.getElementById("gcv"),g=cv.getContext("2d"),N=S.raios,W=900,c=CORES[cor];
  function guia(){g.save();g.translate(W/2,W/2);g.strokeStyle="rgba(217,180,90,.12)";g.lineWidth=1;for(let k=0;k<N;k++){g.beginPath();g.moveTo(0,0);const a=k*2*PI/N;g.lineTo(cos(a)*440,sin(a)*440);g.stroke();}
   [110,220,330,440].forEach(r=>{g.beginPath();g.arc(0,0,r,0,2*PI);g.stroke();});g.restore();}
  g.clearRect(0,0,W,W);guia();
  if(window._gsMandala){const im=new Image();im.onload=()=>g.drawImage(im,0,0);im.src=window._gsMandala;}
  let ult=null;
  function pt(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width-W/2,(e.clientY-r.top)*W/r.height-W/2];}
  function traco(a,b){g.save();g.translate(W/2,W/2);g.lineCap="round";g.lineWidth=4;g.strokeStyle=c[0];g.shadowColor=c[1];g.shadowBlur=10;
   for(let k=0;k<N;k++){const ang=k*2*PI/N;for(const m of[1,-1]){g.save();g.rotate(ang);g.scale(1,m);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore();}}g.restore();}
  cv.addEventListener("pointerdown",e=>{ult=pt(e);try{cv.setPointerCapture(e.pointerId);}catch(_){}marca(F.id);});
  cv.addEventListener("pointermove",e=>{if(!ult)return;const p=pt(e);traco(ult,p);ult=p;});
  const fim=()=>{ult=null;guarda();};cv.addEventListener("pointerup",fim);cv.addEventListener("pointercancel",fim);
  function guarda(){try{window._gsMandala=cv.toDataURL("image/png");}catch(e){}}
  document.getElementById("glimpa").onclick=()=>{window._gsMandala=null;g.clearRect(0,0,W,W);guia();};
  document.getElementById("gsalva").onclick=()=>{const o=document.createElement("canvas");o.width=o.height=W;const q=o.getContext("2d");const gr=q.createRadialGradient(W/2,W/2,0,W/2,W/2,640);gr.addColorStop(0,"#1a1238");gr.addColorStop(1,"#07061a");q.fillStyle=gr;q.fillRect(0,0,W,W);q.drawImage(cv,0,0);baixaPNG(o,"mandala");};
}

// ---------- numerologia ----------
const SIG={
 1:{k:"Início, iniciativa, independência",luz:"Coragem de começar e de seguir o próprio caminho.",des:"Isolar-se ou querer fazer tudo sozinho.",pit:"Na tradição pitagórica, a mônada não é bem um número, mas a origem de todos (Theology of Arithmetic)."},
 2:{k:"Parceria, escuta, delicadeza",luz:"Talento para unir, mediar e perceber o outro.",des:"Depender da aprovação alheia ou se anular.",pit:"A díade é a primeira separação, a alteridade; o par abre o mundo dos opostos (Aristóteles, Metafísica I 5)."},
 3:{k:"Expressão, criatividade, alegria",luz:"Comunicar, criar, dar forma ao que se sente.",des:"Dispersar a energia em muitas frentes.",pit:"O três tem começo, meio e fim: é o número do todo, dizem os pitagóricos segundo Aristóteles (Do céu I 1)."},
 4:{k:"Estrutura, trabalho, constância",luz:"Construir com paciência e dar base às coisas.",des:"Rigidez, medo de mudar.",pit:"Na tetractys, a quarta fileira é o sólido: o que ganha corpo e estabilidade."},
 5:{k:"Liberdade, mudança, movimento",luz:"Curiosidade, adaptação, gosto pela experiência.",des:"Inquietação, dificuldade de assentar.",pit:"No pentágono e no pentagrama mora a razão áurea (Euclides XIII.8); os pitagóricos chamavam o pentagrama de Saúde."},
 6:{k:"Cuidado, família, harmonia",luz:"Acolher, embelezar, assumir responsabilidades com amor.",des:"Carregar o mundo nas costas, controlar por cuidado.",pit:"O hexágono nasce do raio que cabe seis vezes na borda: a forma do equilíbrio e dos favos de mel."},
 7:{k:"Estudo, introspecção, busca",luz:"Profundidade, silêncio, vida interior.",des:"Distanciamento, desconfiança.",pit:"A Semente da Vida tem sete círculos; muitos a leem como os sete dias da criação (leitura simbólica moderna)."},
 8:{k:"Realização, força, gestão",luz:"Organizar recursos e concretizar com justiça.",des:"Medir tudo por resultado e poder.",pit:"O octaedro, de oito faces, é o ar no Timeu de Platão; o oito é também o primeiro cubo (2 x 2 x 2)."},
 9:{k:"Compaixão, conclusão, visão ampla",luz:"Servir, perdoar, fechar ciclos com generosidade.",des:"Sacrificar-se demais, apegar-se ao que acabou.",pit:"Último dos dígitos antes da década, que fecha e recomeça. O Sri Yantra tem nove triângulos entrelaçados."},
 11:{k:"Número mestre: intuição e inspiração",luz:"Sensibilidade aguda, inspiração para os outros.",des:"Ansiedade, nervosismo, sentir demais.",pit:"Os números mestres são criação da numerologia moderna; não aparecem nas fontes antigas."},
 22:{k:"Número mestre: o construtor",luz:"Transformar visões amplas em obra concreta.",des:"Peso da própria exigência.",pit:"Os números mestres são criação da numerologia moderna; não aparecem nas fontes antigas."},
 33:{k:"Número mestre: o serviço amoroso",luz:"Ensinar e cuidar em grande escala.",des:"Esquecer de si ao cuidar de todos.",pit:"Os números mestres são criação da numerologia moderna; não aparecem nas fontes antigas."}
};
const VAL=c=>{const i="ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(c);return i<0?0:(i%9)+1;};
const VOG="AEIOU";
function normal(s){return (s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().replace(/Ç/g,"C");}
function soma(n){return String(n).split("").reduce((a,b)=>a+(+b),0);}
function reduz(n,trilha){trilha=trilha||[n];while(n>9&&n!==11&&n!==22&&n!==33){n=soma(n);trilha.push(n);}return{n,trilha};}
function caminho(dt){const[a,m,d]=dt.split("-").map(Number);const rd=reduz(d),rm=reduz(m),ra=reduz(a);const tot=rd.n+rm.n+ra.n;const r=reduz(tot);
 return{n:r.n,conta:`dia ${d} → ${rd.trilha.join(" → ")}; mês ${m} → ${rm.trilha.join(" → ")}; ano ${a} → ${ra.trilha.join(" → ")}; soma ${rd.n} + ${rm.n} + ${ra.n} = ${r.trilha.join(" → ")}`};}
function porLetras(nome,filtro){const L=normal(nome).replace(/[^A-Z]/g,"").split("").filter(filtro);const tot=L.reduce((a,c)=>a+VAL(c),0);if(!tot)return null;const r=reduz(tot);return{n:r.n,conta:`${L.map(c=>c+"="+VAL(c)).join(" + ")} = ${r.trilha.join(" → ")}`};}
function anoPessoal(dt){const[,m,d]=dt.split("-").map(Number);const ano=new Date().getFullYear();const t=reduz(d).n+reduz(m).n+reduz(ano).n;const r=reduz(t);const n=r.n>9?soma(r.n):r.n;return{n:n||r.n,ano,conta:`dia ${d} + mês ${m} + ano ${ano} → ${reduz(d).n} + ${reduz(m).n} + ${reduz(ano).n} = ${t}${t>9?" → "+n:""}`};}
function cartaNum(tit,q,R){if(!R)return"";const s=SIG[R.n]||SIG[soma(R.n)];const mestre=R.n===11||R.n===22||R.n===33;
 return `<div class="gs-num"><div class="n${mestre?" mestre":""}">${R.n}</div><div><h3>${esc(tit)}</h3><div class="q">${esc(q)}</div><p>${esc(s.k)}</p>
  <div class="gs-det"><p><b>Luz</b>${esc(s.luz)}</p><p><b>Desafio</b>${esc(s.des)}</p><p><b>Na geometria</b>${esc(s.pit)}</p><div class="gs-conta">Como calculei: ${esc(R.conta)}</div></div></div></div>`;}
function renderNumero(){
  setBg(ARTE);
  app.innerHTML=cab("Numerologia")+barra()+`
   <div class="gs-passo"><b>Como funciona</b>A numerologia moderna, criada por L. Dow Balliett em 1904, dá a cada letra um valor de 1 a 9 e reduz as somas, guardando os números mestres 11, 22 e 33. É tradição divinatória, não ciência: leia os números como espelho para pensar, não como destino. Nada do que você digitar sai do aparelho nem fica guardado.</div>
   <label class="gs-rot" for="gnome">Nome completo de nascimento</label><input class="gs-campo" id="gnome" autocomplete="off" placeholder="como está na certidão" value="${esc(S.nnome||"")}">
   <label class="gs-rot" for="gdata">Data de nascimento</label><input class="gs-campo" id="gdata" type="date" value="${esc(S.ndata||"")}">
   <div class="gs-acoes"><button class="gs-bt pri" id="gcalc">Calcular</button></div>
   <div id="gres"></div>
   <div class="gs-ler"><h3>A tabela</h3><p>A=1 B=2 C=3 D=4 E=5 F=6 G=7 H=8 I=9; J=1 K=2 L=3 M=4 N=5 O=6 P=7 Q=8 R=9; S=1 T=2 U=3 V=4 W=5 X=6 Y=7 Z=8. Acentos e cedilha não mudam o valor da letra. Aqui o Y conta como consoante.</p><div class="ref">${esc(REF.balliett||"")}</div><p class="le" style="margin-top:8px"><b>Leitura do app</b>O nome de Pitágoras na numerologia é homenagem, não descendência. O que os pitagóricos de fato diziam dos números está na aba Na geometria de cada resultado, com a fonte.</p></div>`+assina();
  liga();
  const go=()=>{const nome=document.getElementById("gnome").value.trim(),dt=document.getElementById("gdata").value;S.nnome=nome;S.ndata=dt;const out=[];
   if(!nome&&!dt){document.getElementById("gres").innerHTML=`<p class="es-nota" style="text-align:center">Preencha o nome, a data ou os dois.</p>`;return;}
   if(dt){out.push(cartaNum("Caminho de vida","pela data de nascimento: o rumo",caminho(dt)));
    const d=+dt.split("-")[2];out.push(cartaNum("Dia de nascimento","o talento que vem junto",Object.assign(reduz(d),{conta:`dia ${d} → ${reduz(d).trilha.join(" → ")}`})));
    const ap=anoPessoal(dt);out.push(cartaNum("Ano pessoal de "+ap.ano,"o tom deste ano",ap));}
   if(nome){out.push(cartaNum("Expressão","por todas as letras do nome: como você age",porLetras(nome,()=>true)));
    out.push(cartaNum("Alma","pelas vogais: o que você deseja",porLetras(nome,c=>VOG.includes(c))));
    out.push(cartaNum("Personalidade","pelas consoantes: como os outros veem você",porLetras(nome,c=>!VOG.includes(c))));}
   const letras=nome?normal(nome).split("").map(c=>c===" "?`<span class="gs-letra sp"></span>`:(VAL(c)?`<span class="gs-letra${VOG.includes(c)?" v":""}">${c}<i>${VAL(c)}</i></span>`:"")).join(""):"";
   document.getElementById("gres").innerHTML=(letras?`<div class="gs-letras">${letras}</div>`:"")+`<p class="es-nota" style="text-align:center">Toque num número para ver a luz, o desafio, o que ele é na geometria e a conta.</p>`+out.join("");
   document.getElementById("gres").onclick=e=>{const c=e.target.closest(".gs-num");if(c)c.classList.toggle("aberto");};};
  document.getElementById("gcalc").onclick=go;
  if(S.nnome||S.ndata)go();
}

window.ESTUDO_TELAS=Object.assign(window.ESTUDO_TELAS||{},{criar:renderCriar,forma:renderForma,numero:renderNumero});
window.ESTUDO_MENU=[
 ["criar","✎","Criar formas","Construa com compasso e régua: vesica, Flor da Vida, Metatron, pentagrama, espiral, sólidos e mandala."],
 ["numero","✶","Numerologia","Caminho de vida, expressão, alma e personalidade, com a conta à vista."]
].concat(window.ESTUDO_MENU||[]);
})();
