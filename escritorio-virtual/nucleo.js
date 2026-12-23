/* Núcleo sem interface do Escritório Virtual: prazos, citações, tribunais, JSON.
   Funciona no navegador (window.N) e no Node (module.exports), para os testes. */
(function(raiz){
const N={};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dt=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)};
N.iso=iso;N.dt=dt;

/* Páscoa (algoritmo de Meeus/Jones/Butcher) */
N.pascoa=function(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mes=Math.floor((h+l-7*m+114)/31),dia=((h+l-7*m+114)%31)+1;return new Date(y,mes-1,dia)};

/* Feriados nacionais e pontos sem expediente forense comuns (Lei 662/1949, Lei 6.802/1980, Lei 14.759/2023, Lei 5.010/1966 art. 62) */
N.feriados=function(y,extras){
 const s=new Set(['01-01','04-21','05-01','09-07','10-12','11-02','11-15','11-20','12-25'].map(x=>y+'-'+x));
 const p=N.pascoa(y),add=n=>{const d=new Date(p);d.setDate(d.getDate()+n);s.add(iso(d))};
 add(-48);add(-47);add(-2);add(60); // carnaval (seg, ter), sexta santa, Corpus Christi; quinta santa e feriados locais vão em extras
 (extras||[]).forEach(x=>{x=String(x).trim();let m;
  if((m=x.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))&&+m[3]===y)s.add(y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'));
  else if((m=x.match(/^(\d{1,2})\/(\d{1,2})$/)))s.add(y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'));});
 return s;
};
/* Recesso: prazos suspensos de 20/12 a 20/01 (CPC, art. 220) */
N.noRecesso=d=>{const m=d.getMonth()+1,dia=d.getDate();return (m===12&&dia>=20)||(m===1&&dia<=20)};
N.diaUtil=function(d,extras){const w=d.getDay();if(w===0||w===6)return false;if(N.noRecesso(d))return false;return !N.feriados(d.getFullYear(),extras).has(iso(d))};
/* Prazo em dias úteis (CPC, arts. 219 e 224): exclui o dia do começo, começa no primeiro dia útil seguinte */
N.prazoUteis=function(inicioISO,dias,extras){
 const d=dt(inicioISO);let n=0;
 while(n<dias){d.setDate(d.getDate()+1);if(N.diaUtil(d,extras))n++}
 return iso(d);
};

/* Número CNJ (Res. CNJ 65/2008): NNNNNNN-DD.AAAA.J.TR.OOOO */
const UF=['','ac','al','ap','am','ba','ce','dft','es','go','ma','mt','ms','mg','pa','pb','pr','pe','pi','rj','rn','rs','ro','rr','sc','se','sp','to'];
N.cnj=function(t){const m=String(t||'').match(/(\d{7})-?(\d{2})\.?(\d{4})\.?(\d)\.?(\d{2})\.?(\d{4})/);if(!m)return null;
 const digitos=m.slice(1).join(''),j=+m[4],tr=+m[5];let alias=null;
 if(j===8&&UF[tr])alias='tj'+UF[tr];else if(j===4&&tr>=1&&tr<=6)alias='trf'+tr;else if(j===5&&tr>=1&&tr<=24)alias='trt'+tr;else if(j===3)alias='stj';else if(j===6&&UF[tr])alias='tre-'+UF[tr];
 return{formatado:`${m[1]}-${m[2]}.${m[3]}.${m[4]}.${m[5]}.${m[6]}`,digitos,alias};
};

/* Citações de precedentes e os links de pesquisa oficial de cada tribunal */
const q=encodeURIComponent;
const STJ=s=>'https://scon.stj.jus.br/SCON/pesquisar.jsp?livre='+q(s);
const STF=s=>'https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&queryString='+q(s);
N.citacoes=function(txt){
 const out=[],vistos=new Set(),push=c=>{const k=c.rotulo.toLowerCase().replace(/\s+/g,' ');if(!vistos.has(k)){vistos.add(k);out.push(c)}};
 const t=String(txt||'');let m;
 const reSTJ=/\b((?:Ag(?:Int|Rg)\s+no\s+|EDcl\s+no\s+)?(?:REsp|AREsp|EREsp|RMS|RHC|HC|CC|EAREsp))\s*(?:n[º°o.]*\s*)?(\d{1,3}(?:\.\d{3})+|\d{4,7})(?:\s*\/\s*([A-Z]{2}))?/g;
 while((m=reSTJ.exec(t)))push({rotulo:m[0].replace(/\s+/g,' ').trim(),tribunal:'STJ',url:STJ(m[1].replace(/.*\s/,'')+' '+m[2].replace(/\./g,'')),pos:m.index});
 const reSTF=/\b((?:Ag\.?\s*Reg\.?\s+no\s+)?(?:RE|ARE|ADI|ADC|ADPF|Rcl|MS))\s*(?:n[º°o.]*\s*)?(\d{1,3}(?:\.\d{3})+|\d{3,7})\b/g;
 while((m=reSTF.exec(t))){if(/^MS$/.test(m[1])&&+m[2].replace(/\./g,'')<1000)continue;push({rotulo:m[0].replace(/\s+/g,' ').trim(),tribunal:'STF',url:STF(m[1].replace(/.*\s/,'')+' '+m[2].replace(/\./g,'')),pos:m.index})}
 const reSum=/S[úu]mula\s+(Vinculante\s+)?(?:n[º°o.]*\s*)?(\d{1,4})(?:\s+d[oa]\s+(STJ|STF|TST|TJ[A-Z]{2}|TRF\d))?/gi;
 while((m=reSum.exec(t))){const trib=m[1]?'STF':(m[3]||'').toUpperCase();
  const url=trib==='STJ'?STJ('súmula '+m[2]):trib==='STF'?STF((m[1]?'súmula vinculante ':'súmula ')+m[2]):'https://www.google.com/search?q='+q(m[0]);
  push({rotulo:m[0].replace(/\s+/g,' ').trim(),tribunal:trib||'?',url,pos:m.index})}
 const reTema=/Tema\s+(?:n[º°o.]*\s*)?(\d{1,4})(?:\s*(?:\/|d[oa])\s*(STJ|STF|TST))?/gi;
 while((m=reTema.exec(t))){const n=m[1],trib=(m[2]||'').toUpperCase();
  const url=trib==='STF'?'https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num='+n:'https://processo.stj.jus.br/repetitivos/temas_repetitivos/pesquisa.jsp?novaConsulta=true&tipo_pesquisa=T&cod_tema_inicial='+n+'&cod_tema_final='+n;
  push({rotulo:m[0].replace(/\s+/g,' ').trim(),tribunal:trib||'STJ ou STF',url,pos:m.index})}
 const reCNJ=/\b(?:Apela[çc][ãa]o(?:\s+C[íi]vel)?|AC|Agravo de Instrumento|AI|Recurso Inominado|RI)\s*(?:n[º°o.]*\s*)?(\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4})/g;
 while((m=reCNJ.exec(t))){const c=N.cnj(m[1]);push({rotulo:m[0].replace(/\s+/g,' ').trim(),tribunal:(c&&c.alias||'?').toUpperCase(),url:'https://www.google.com/search?q='+q('"'+m[1]+'"'),pos:m.index})}
 return out.sort((a,b)=>a.pos-b.pos);
};
/* Marca [conferir] logo depois de cada citação não conferida que ainda não tenha a marca */
N.marcarConferir=function(txt,naoConferidas){
 let t=String(txt||'');
 naoConferidas.forEach(r=>{const esc=r.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+');
  t=t.replace(new RegExp(esc+'(?!\\S*\\s*\\[conferir\\])','g'),s=>s+' [conferir]')});
 return t;
};
N.pendencias=t=>(String(t||'').match(/\[(conferir|completar)[^\]]*\]/gi)||[]).length;
N.extrairJSON=function(t){t=String(t||'');const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw new Error('A IA não devolveu o resultado no formato esperado. Tente de novo.');return JSON.parse(t.slice(a,b+1))};
N.marcadores=function(txt,m){return String(txt||'').replace(/\{\{\s*([a-z.]+)\s*\}\}/g,(s,k)=>m[k]||s)};

/* ---------- Google Ads: relatórios exportados em CSV ---------- */
N.numBR=function(v){if(v==null)return 0;let s=String(v).replace(/[R$\s%"]/g,'').replace(/ /g,'');if(!s||s==='--')return 0;
 if(/,\d{1,2}$/.test(s)||(/\./.test(s)&&/,/.test(s)&&s.lastIndexOf(',')>s.lastIndexOf('.')))s=s.replace(/\./g,'').replace(',','.');else s=s.replace(/,/g,'');const n=parseFloat(s);return isNaN(n)?0:n};
N.lerCSV=function(txt){
 txt=String(txt||'').replace(/^﻿/,'');const linhas=txt.split(/\r?\n/).filter(l=>l.trim());if(!linhas.length)return [];
 const sep=[';','\t',','].map(c=>[c,(linhas.slice(0,5).join('\n').match(new RegExp(c==='\t'?'\t':'\\'+c,'g'))||[]).length]).sort((a,b)=>b[1]-a[1])[0][0];
 const quebra=l=>{const o=[];let cur='',q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(ch==='"'){if(q&&l[i+1]==='"'){cur+='"';i++}else q=!q}else if(ch===sep&&!q){o.push(cur);cur=''}else cur+=ch}o.push(cur);return o.map(x=>x.trim())};
 const rows=linhas.map(quebra);
 // o Google Ads põe título e intervalo de datas antes do cabeçalho: o cabeçalho é a primeira linha com 3 ou mais colunas
 const hi=rows.findIndex(r=>r.filter(Boolean).length>=3);if(hi<0)return [];
 const cab=rows[hi];return rows.slice(hi+1).filter(r=>r.length>=cab.length-1&&!/^total/i.test(r[0])).map(r=>Object.fromEntries(cab.map((c,i)=>[c,r[i]??''])));
};
const COLS={campanha:[/^campanha$/i,/^campaign$/i],termo:[/termo de pesquisa/i,/search term/i,/^palavra-chave$/i,/^keyword$/i,/^palavra-chave de pesquisa/i],custo:[/^custo$/i,/^cost$/i],cliques:[/^cliques$/i,/^clicks$/i],impr:[/^impr/i],conv:[/^convers[õo]es$/i,/^conversions$/i],
 buscas:[/m[ée]dia de pesquisas mensais/i,/avg\.? monthly searches/i],concorrencia:[/^concorr[êe]ncia$/i,/^competition$/i],lanceMin:[/lance.*(baixo|m[íi]n)/i,/top of page bid \(low/i],lanceMax:[/lance.*(alto|m[áa]x)/i,/top of page bid \(high/i]};
N.coluna=function(row,k){const c=Object.keys(row).find(h=>COLS[k].some(re=>re.test(h.trim())));return c?row[c]:undefined};
N.adsResumo=function(rows){
 const tem=k=>rows.length&&N.coluna(rows[0],k)!==undefined;
 const por=tem('termo')?'termo':'campanha';const g={};
 rows.forEach(r=>{const k=N.coluna(r,por)||'(sem nome)';const a=g[k]||(g[k]={nome:k,custo:0,cliques:0,impr:0,conv:0});a.custo+=N.numBR(N.coluna(r,'custo'));a.cliques+=N.numBR(N.coluna(r,'cliques'));a.impr+=N.numBR(N.coluna(r,'impr'));a.conv+=N.numBR(N.coluna(r,'conv'))});
 const itens=Object.values(g).map(a=>({...a,cpa:a.conv?a.custo/a.conv:null,ctr:a.impr?a.cliques/a.impr:null}));
 const tot=itens.reduce((t,a)=>({custo:t.custo+a.custo,cliques:t.cliques+a.cliques,impr:t.impr+a.impr,conv:t.conv+a.conv}),{custo:0,cliques:0,impr:0,conv:0});
 tot.cpa=tot.conv?tot.custo/tot.conv:null;
 const trazem=itens.filter(a=>a.conv>0).sort((a,b)=>a.cpa-b.cpa);
 const medio=tot.conv?tot.custo/tot.conv:(tot.cliques?tot.custo/tot.cliques*10:0);
 const gastam=itens.filter(a=>!a.conv&&a.custo>0&&a.custo>=Math.max(medio*0.5,1)).sort((a,b)=>b.custo-a.custo);
 return {por,itens:itens.sort((a,b)=>b.custo-a.custo),tot,trazem,gastam};
};
N.planejador=function(rows){return rows.map(r=>({termo:N.coluna(r,'termo')||'',buscas:N.numBR(N.coluna(r,'buscas')),concorrencia:N.coluna(r,'concorrencia')||'',lanceMin:N.numBR(N.coluna(r,'lanceMin')),lanceMax:N.numBR(N.coluna(r,'lanceMax'))})).filter(x=>x.termo)};

/* ---------- Publicidade da advocacia: checagem de anúncio (Provimento CFOAB 205/2021 e Código de Ética) ---------- */
const VEDADOS=[
 [/\b(garant\w*|100\s*%|certeza de (vit[óo]ria|ganho)|ganhe a causa|causa ganha|vit[óo]ria certa|sucesso garantido)\b/i,'Promessa de resultado'],
 [/(R\$|\bhonor[áa]rios\b|\bgr[áa]tis\b|\bgratuit\w*\b|\bsem custo\b|\bpre[çc]o\b|\bbarato\b|\bparcel\w*\b|\bs[óo] paga se ganhar\b|\bsem entrada\b)/i,'Menção a valores, gratuidade ou forma de pagamento'],
 [/\b(promo[çc][ãa]o|desconto|oferta|imperd[íi]vel|[úu]ltimas vagas|aproveite|black friday)\b/i,'Linguagem de comércio ou mercantilização'],
 [/\b(o melhor|os melhores|a melhor|n[úu]mero 1|n[ºo°]\s*1|l[íi]der|mais experiente|imbat[íi]vel|top\s*\d*)\b/i,'Autoengrandecimento ou comparação com colegas'],
 [/\b(ligue j[áa]|n[ãa]o perca|corra|urgente|s[óo] hoje)\b/i,'Apelo de urgência para captar cliente'],
 [/\b(especialista)\b/i,'"Especialista" só com título que o comprove'],
 [/\b(processe (j[áa]|agora)|indeniza[çc][ãa]o de at[ée]|receba at[ée])\b/i,'Incentivo ao litígio ou valor de condenação']
];
const B=re=>new RegExp(re.source.replace(/\\b/g,'(?:(?<![\\wÀ-ÿ])(?=[\\wÀ-ÿ])|(?<=[\\wÀ-ÿ])(?![\\wÀ-ÿ]))'),'i');
VEDADOS.forEach(v=>v[0]=B(v[0]));
N.checarAnuncio=function(txt){const t=String(txt||'');return VEDADOS.filter(([re])=>re.test(t)).map(([re,m])=>({motivo:m,trecho:(t.match(re)||[''])[0]}))};
N.limitesAds=function(a){const p=[];(a.titulos||[]).forEach((x,i)=>{if(String(x).length>30)p.push('Título '+(i+1)+' tem '+String(x).length+' caracteres (máximo 30)')});(a.descricoes||[]).forEach((x,i)=>{if(String(x).length>90)p.push('Descrição '+(i+1)+' tem '+String(x).length+' caracteres (máximo 90)')});return p};


/* Planilha de gastos: célula aceita número em formato brasileiro ou fórmula simples (=1500*2, =(800+200)/2). */
N.calc=function(v){const s=String(v==null?'':v).trim();if(!s)return 0;const br=x=>/^-?\d{1,3}(\.\d{3})+$/.test(x)?+x.replace(/\./g,''):N.numBR(x);if(s[0]!=='=')return br(s.replace(/[R$\s]/g,''));
 const t=s.slice(1).replace(/\s/g,'').match(/\d+(?:[.,]\d+)*|[-+*/()]/g)||[];if(t.join('')!==s.slice(1).replace(/\s/g,''))return NaN;let i=0;
 const num=x=>br(x);
 const at=()=>{const x=t[i++];if(x==='(' ){const v=ex();if(t[i++]!==')')throw 0;return v}if(x==='-')return -at();if(x==='+')return at();if(x==null||/[*/)]/.test(x))throw 0;return num(x)};
 const te=()=>{let v=at();while(t[i]==='*'||t[i]==='/'){const o=t[i++],b=at();v=o==='*'?v*b:v/b}return v};
 const ex=()=>{let v=te();while(t[i]==='+'||t[i]==='-'){const o=t[i++],b=te();v=o==='+'?v+b:v-b}return v};
 try{const v=ex();return i===t.length&&isFinite(v)?v:NaN}catch(_){return NaN}};
N.FIN_LINHAS=[{k:'contratuais',n:'Honorários contratuais',g:'r'},{k:'exito',n:'Êxito e sucumbência',g:'r'},{k:'consultas',n:'Consultas e pareceres',g:'r'},{k:'outrasr',n:'Outras receitas',g:'r'},
 {k:'aluguel',n:'Aluguel e condomínio',g:'c'},{k:'equipe',n:'Equipe e estagiários',g:'c'},{k:'sistemas',n:'Sistemas e assinaturas',g:'c'},{k:'anuncios',n:'Anúncios',g:'c'},{k:'custas',n:'Custas adiantadas',g:'c'},{k:'impostos',n:'Impostos e OAB',g:'c'},{k:'outrosc',n:'Outros custos',g:'c'}];
N.finTotais=function(tab){const L=N.FIN_LINHAS,z=()=>Array(12).fill(0),r=z(),c=z(),err=[];
 L.forEach(l=>(tab[l.k]||[]).forEach((v,m)=>{const x=N.calc(v);if(isNaN(x)){err.push(l.k+':'+m);return}(l.g==='r'?r:c)[m]+=x}));
 const res=r.map((x,m)=>x-c[m]),soma=a=>a.reduce((x,y)=>x+y,0);return{r,c,res,ano:{r:soma(r),c:soma(c),res:soma(res)},err}};

/* Perfil do escritório: todos recebem tudo; as respostas só mudam a ordem do destaque. */
N.perfilEscritorio=function(r){r=r||{};const pts={pecas:5,decisoes:4,prazos:4,contratos:3,protocolo:3,audiencias:2,andamento:2,painel:1,tarefas:1,financeiro:1,captacao:1,revisor:1,jurisprudencia:1,estilo:1,conferencia:1,notificacao:1};
 const R=r.rotina||[],soma=(k,v)=>pts[k]=(pts[k]||0)+v;
 if(R.includes('prazos')){soma('prazos',4);soma('decisoes',4);soma('andamento',3);soma('protocolo',2)}
 if(R.includes('pecas')){soma('pecas',4);soma('revisor',3);soma('jurisprudencia',2);soma('estilo',2)}
 if(R.includes('audiencias'))soma('audiencias',7);
 if(R.includes('docs')){soma('contratos',6);soma('notificacao',3)}
 if(R.includes('captar')){soma('captacao',7);soma('contratos',2)}
 if(R.includes('financeiro'))soma('financeiro',7);
 if(R.includes('equipe')){soma('tarefas',7);soma('conferencia',3)}
 if(r.tipo==='escritorio'){soma('tarefas',4);soma('conferencia',2)}
 const A=r.areas||[];if(A.some(a=>/Trabalhista|Família|Criminal/.test(a)))soma('audiencias',2);if(A.some(a=>/Consumidor|Bancário|Previdenciário/.test(a)))soma('pecas',1);
 const ordem=Object.keys(pts).sort((a,b)=>pts[b]-pts[a]||a.localeCompare(b));return{destaques:ordem,pontos:pts}};
if(typeof module!=='undefined'&&module.exports)module.exports=N;else raiz.N=N;
})(typeof window!=='undefined'?window:globalThis);
