/* O fio da Árvore: liga os frutos que moram neste endereço.
   Guarda no aparelho as visitas, os dias de caminho, o progresso de cada app, os marcos,
   as anotações e o tema da semana. Também registra a versão instalável (manifesto e service worker).
   Nada sai do aparelho: o tutor só recebe o resumo quando a pessoa pergunta. */
(function(){
"use strict";
var BASE="https://oraculo-arvore-vida.vercel.app/";
var HOST_APP="oraculo-arvore-vida.vercel.app";
var KEY="arvore_perfil_v1";

/* Os frutos deste endereço, na ordem do hub (i = posição do fruto na pintura). */
var APPS=[
 {id:"jardim",i:0,f:"jardim.html",nome:"Plante sua Dor",sig:"❀",desc:"Deixe a dor florescer",
  sobre:"Jardim de 24 plantas: a pessoa escolhe a dor e a planta; tem o conto O jardim da Mestra Nada, ligado ao sexto raio."},
 {id:"oraculo",i:5,f:"",nome:"Oráculo da Árvore",sig:"☉",desc:"Tarô e Cabala, porta a porta",
  sobre:"Tarô e Cabala: uma pergunta percorre as portas da Árvore da Vida até o encerramento nos Quatro Mundos. Pede o código de acesso."},
 {id:"circulo",i:1,f:"ayahuasca.html",nome:"Círculo da Floresta",sig:"🜂",desc:"Ayahuasca, rito e integração",
  sobre:"Comunidade de quem trabalha com ayahuasca: agenda de trabalhos, experiências e relatos, rede de apoio e publicação. Pede entrada com a conta Google."},
 {id:"constelacao",i:2,f:"constelacao.html",nome:"Constelação Familiar",sig:"✶",desc:"O campo sistêmico da família",
  sobre:"Constelação guiada: a pessoa conta a questão, monta a imagem do campo e o facilitador lê o que a imagem mostra. Pede o código de acesso."},
 {id:"mesa",i:3,f:"mesa.html",nome:"Mesa para Constelador",sig:"◈",desc:"A mesa de trabalho do constelador",
  sobre:"Mesa de trabalho para quem conduz constelações: escolhe o sistema e monta o campo com os representantes. Pede o código de acesso."},
 {id:"ervas",i:4,f:"ervas.html",nome:"Ervas e Cristais",sig:"❧",desc:"Plantas, pedras e seus usos",
  sobre:"Guia de consulta de ervas e de pedras e cristais, com a montagem de um banho de ervas."},
 {id:"tapecaria",i:6,f:"tapecaria.html",nome:"Tapeçaria Divina",sig:"✦",desc:"As tradições entrelaçadas",
  sobre:"Uma só pergunta atravessa seis linhas do sagrado (Kardecismo, Umbanda, Xamanismo, Crística, Kabbalah e Contato estelar) até a travessia cumprida."},
 {id:"umbanda",i:7,f:"umbanda.html",nome:"Gira de Luz",sig:"☽",desc:"Umbanda: linhas, orixás e fundamentos",
  sobre:"Umbanda: doutrina e origem, história, as sete linhas, as entidades, práticas de terreiro, pontos, banhos e simpatias; curso, fontes, trilha, quiz e tutor."},
 {id:"espiritismo",i:8,f:"espiritismo.html",nome:"Luz da Razão",sig:"☼",desc:"O Espiritismo de Kardec",
  sobre:"O Espiritismo de Kardec: princípios, a Codificação, as leis morais, a mediunidade, figuras e obras; curso, fontes, trilha, quiz e tutor."},
 {id:"animais",i:9,f:"animais.html",nome:"Animais do Poder",sig:"✵",desc:"Os animais que guiam e protegem",
  sobre:"Animais de poder lidos em várias tradições, com o elemento de cada um e uma prática em que um animal se apresenta."},
 {id:"cartas",i:10,f:"cartas.html",nome:"Baralho Vivo",sig:"❖",desc:"Tarô e baralho cigano",
  sobre:"Tarô com 78 cartas ilustradas e baralho cigano completo de 36 cartas, com tiragens e diário de leituras."},
 {id:"sonhos",i:11,f:"sonhos.html",nome:"Diário de Sonhos e Sinais",sig:"☾",desc:"O registro dos seus sonhos e sinais",
  sobre:"Diário para registrar, buscar e filtrar sonhos e sinais."},
 {id:"mensagem",i:12,f:"mensagem.html",nome:"Mensagem do Dia",sig:"✧",desc:"Um arcano para hoje",
  sobre:"Um arcano por dia, o mesmo para todos no mesmo dia, com mensagem, caminho na Árvore e prática; em 22 dias passa pelos 22 caminhos."},
 {id:"caminho",i:13,f:"caminho.html",nome:"Caminho Espiritual",sig:"⟡",desc:"Trilhas guiadas pelos apps",
  sobre:"Cinco trilhas guiadas que atravessam vários apps, com estações, perguntas e anotações."},
 {id:"instrumentos",i:15,f:"instrumentos.html",nome:"Instrumentos do Poder",sig:"♪",desc:"Tambores, chocalhos e aulas de djembe",
  sobre:"Nove instrumentos (tambor, maraca, atabaque, tigela e outros), 47 lições, ritmos com fonte, metrônomo e prática com microfone."},
 {id:"filosofia",i:16,f:"filosofia.html",nome:"Filosofia e Espiritualidade",sig:"Φ",desc:"Perguntas, contrapontos e o mapa dos pensadores",
  sobre:"Os três tempos: perguntas em que dois filósofos se contrapõem, e o mapa de 13 pensadores com retrato e obras."},
 {id:"mitologia",i:17,f:"mitologia.html",nome:"Mitos e Linhas",sig:"⚚",desc:"Os arquétipos em sete mitologias e a jornada do herói",
  sobre:"Oito arquétipos em sete mitologias cruzados com linhas espirituais, a jornada do herói em sete etapas, os panteões e um jogo."},
 {id:"xamanismo",i:18,f:"xamanismo.html",nome:"Caminho do Xamã",sig:"✺",desc:"Origens, ramos, práticas e conhecimentos do xamanismo",
  sobre:"Origens, ramos, seres e vozes, o xamã e o aprendiz, práticas e conhecimentos do xamanismo; curso, fontes, quiz e tutor."},
 {id:"contato",i:19,f:"contato.html",nome:"Contato Estelar",sig:"✷",desc:"História do contato, seres estelares e ufologia",
  sobre:"História do contato, correntes, raças e autores (Jan Val Ellam e Rodrigo Romo, com panorama e ufologia), casos marcantes; curso, fontes, quiz e tutor."},
 {id:"geometria",i:20,f:"geometria.html",nome:"Geometria Sagrada",sig:"⬡",desc:"Construa formas e calcule os seus números",
  sobre:"Construção guiada com compasso e régua (vesica, Flor da Vida, Metatron, pentagrama), numerologia com a conta à vista, história e tradições; curso, fontes, quiz e tutor."},
 {id:"ocultismo",i:21,f:"ocultismo.html",nome:"Escolas de Mistério",sig:"☿",desc:"Hermetismo, Blavatsky, Golden Dawn e Crowley",
  sobre:"Hermetismo, Teosofia de Blavatsky, Golden Dawn e Crowley; as 22 correspondências entre letras, arcanos e astros e a Cruz Cabalística passo a passo; curso, fontes, quiz e tutor."},
 {id:"anjos",i:22,f:"anjos.html",nome:"Anjos e Arcanjos",sig:"✥",desc:"Anjos fora da matriz católica",
  sobre:"Anjos fora da matriz católica: Enoque, os 72 nomes do Êxodo, os arcanjos em onze listas, a história do nome Lúcifer em onze passos e Capela; curso, fontes, quiz e tutor."},
 {id:"fraternidade",i:23,f:"fraternidade.html",nome:"Fraternidade Branca",sig:"❈",desc:"Os Mestres e os sete raios",
  sobre:"Os Mestres e os sete raios em Blavatsky, Bailey, EU SOU, Summit e Saint Germain: o prisma dos raios, a linhagem dos Mestres e a chama do dia; curso, fontes, quiz e tutor."},
 {id:"gita",i:24,f:"gita.html",nome:"Bhagavad Gita e Hinduísmo",sig:"ॐ",desc:"A canção de Krishna e Arjuna",
  sobre:"A carruagem dos 18 capítulos da Gita, as três gunas do capítulo 14, os caminhos e o mapa das escolas da Índia; curso, fontes, quiz e tutor."},
 {id:"budismo",i:25,f:"budismo.html",nome:"Budismo",sig:"☸",desc:"O caminho do meio",
  sobre:"A roda do caminho óctuplo (MN 44), as quatro verdades em doze aspectos (SN 56.11), a respiração em dezesseis passos (MN 118) e a bondade amorosa (Sn 1.8); curso, fontes, quiz e tutor."},
 {id:"historia",i:26,f:"historia.html",nome:"História da Filosofia",sig:"Λ",desc:"De Tales a Habermas em cenas animadas",
  sobre:"53 cenas curtas e animadas em sete eras, no percurso do livro de Bertrand Russell: a ideia, um trecho do filósofo com a passagem, uma pergunta, a linha do tempo e o tutor."},
 {id:"cronicas",i:27,f:"cronicas.html",nome:"Crônicas da Terra",sig:"⊕",desc:"A história dos humanos segundo Sitchin",
  sobre:"30 cenas animadas em nove eras: o texto antigo, a leitura de Zecharia Sitchin e o que dizem os especialistas, com uma pergunta, a linha do tempo e o tutor."}
];
/* Frutos que abrem fora daqui: aparecem no mapa, mas não entram no fio. */
var FORA=[
 {i:14,nome:"Livros",href:"https://linktr.ee/thiagocrodrigues.livros"}
];
var POS=[[540,1610],[266,1104],[417,1027],[663,1026],[811,1104],[844,916],[647,892],[423,886],[235,915],[311,775],[362,646],[470,693],[609,705],[719,647],[770,777],[540,812],[540,606],[330,880],[752,878],[540,505],[372,530],[708,530],[185,770],[885,770],[250,640],[830,640],[172,1085],[908,1085]];

/* Temas da semana. Cada estação aponta para uma tela de um app; a pergunta vai para as anotações.
   O texto é convite do app, não doutrina: o conteúdo e as fontes estão dentro de cada app. */
var TEMAS=[
 {id:"protecao",sig:"✦",nome:"Proteção",intro:"Uma semana para cuidar do que você quer guardar: o corpo, a casa, o tempo.",est:[
  {app:"mensagem",t:"O arcano de hoje",faz:"Abra a Mensagem do Dia, toque a carta e leia a prática.",q:"O que o arcano de hoje pede que você proteja?"},
  {app:"fraternidade",ir:"chama",t:"A chama do dia",faz:"Faça a chama do dia: a cor do raio, a respiração guiada e a frase.",q:"Como o corpo ficou depois da respiração?"},
  {app:"anjos",ir:"arcanjos",t:"Um nome para a semana",faz:"Compare as onze listas de arcanjos e escolha um nome para acompanhar a semana.",q:"Que nome você escolheu, e em que listas ele aparece?"},
  {app:"instrumentos",ir:"aulas",t:"O pulso que sustenta",faz:"Faça uma lição de tambor e sustente o pulso com o metrônomo.",q:"Quanto tempo você sustentou o pulso, e o que mudou?"},
  {app:"umbanda",ir:"pontos",t:"Banhos e pontos",faz:"Na Gira de Luz, leia os pontos, banhos e simpatias de proteção, com a fonte de cada um.",q:"Que banho ou ponto você levaria para esta semana?"}]},
 {id:"cura",sig:"❀",nome:"Cura",intro:"Uma semana para olhar uma dor com calma e dar a ela um lugar.",est:[
  {app:"jardim",t:"Plantar a dor",faz:"Plante uma dor no jardim e leia a planta que nasceu.",q:"Que planta nasceu, e o que ela diz da sua dor?"},
  {app:"budismo",ir:"respirar",t:"Respirar",faz:"Siga os passos da respiração, um de cada vez, sem pressa.",q:"Em que passo a mente acalmou?"},
  {app:"xamanismo",ir:"praticas",t:"As práticas de cura",faz:"Leia as práticas do xamanismo e veja de que povo vem cada uma.",q:"Qual prática conversou com você, e de onde ela vem?"},
  {app:"gita",ir:"gunas",t:"As três gunas",faz:"Faça o exercício de observação das três gunas.",q:"Que guna pesou mais nos seus dias?"},
  {app:"ervas",t:"Um banho de ervas",faz:"No Ervas e Cristais, monte um banho de ervas e leia para que serve cada erva.",q:"Que ervas você escolheu, e para quê?"}]},
 {id:"proposito",sig:"➹",nome:"Propósito",intro:"Uma semana para perguntar o que é seu de fazer.",est:[
  {app:"gita",ir:"carruagem",t:"A carruagem",faz:"Escolha um capítulo da carruagem e leia o resumo e o verso.",q:"Que verso falou do seu dever, e por quê?"},
  {app:"mitologia",ir:"jornada",t:"A jornada do herói",faz:"Percorra as sete etapas da jornada do herói.",q:"Em que etapa da jornada você está agora?"},
  {app:"filosofia",ir:"mapa",t:"Um pensador para a semana",faz:"Abra o mapa dos pensadores e escolha um para ler.",q:"O que esse pensador diria da sua escolha?"},
  {app:"caminho",t:"Uma trilha",faz:"Escolha uma trilha do Caminho Espiritual e faça a primeira estação.",q:"Que questão você escolheu como fio da trilha?"},
  {app:"espiritismo",ir:"leis",t:"As leis morais",faz:"Na Luz da Razão, leia as leis morais e escolha uma para a semana.",q:"Que lei pede mais de você agora?"}]},
 {id:"silencio",sig:"◯",nome:"Silêncio e atenção",intro:"Uma semana de gestos lentos: respirar, traçar, ouvir até o fim.",est:[
  {app:"budismo",ir:"roda",t:"A roda do caminho",faz:"Percorra os oito fatores da roda do caminho.",q:"Que fator está mais fraco na sua semana?"},
  {app:"geometria",ir:"criar",t:"Traçar a Flor da Vida",faz:"Construa a Flor da Vida com compasso e régua, um círculo de cada vez.",q:"O que o traço lento fez com a sua atenção?"},
  {app:"instrumentos",ir:"aulas",t:"Ouvir até o fim",faz:"Faça uma lição de tigela: percutir, fazer cantar e ouvir até o som sumir.",q:"Por quanto tempo você conseguiu ouvir?"},
  {app:"ocultismo",ir:"cruz",t:"A Cruz Cabalística",faz:"Siga a Cruz Cabalística passo a passo, com as palavras.",q:"Que parte da prática ficou com você?"},
  {app:"sonhos",t:"O que veio no silêncio",faz:"Registre um sonho ou um sinal desta semana.",q:"O que apareceu quando você fez silêncio?"}]},
 {id:"ancestralidade",sig:"✺",nome:"Ancestralidade",intro:"Uma semana para olhar de onde você vem e quem veio antes.",est:[
  {app:"xamanismo",ir:"historia",t:"As origens",faz:"Leia as origens do xamanismo.",q:"Que origem você quer conhecer melhor?"},
  {app:"mitologia",ir:"panteoes",t:"Os panteões",faz:"Abra os panteões e escolha um povo para conhecer.",q:"Que povo você escolheu, e o que ele guarda?"},
  {app:"cartas",t:"O baralho cigano",faz:"Faça uma tiragem no baralho cigano e guarde no diário.",q:"Que carta falou da sua família?"},
  {app:"fraternidade",ir:"linhagem",t:"Uma linhagem",faz:"Siga a linhagem dos Mestres em catorze passos, com as críticas.",q:"O que você pensa de uma linhagem espiritual?"},
  {app:"sonhos",t:"Os que vieram antes",faz:"Registre um sonho ou uma lembrança de alguém da sua família.",q:"Quem apareceu, e o que trouxe?"}]},
 {id:"sombra",sig:"☆",nome:"Luz e sombra",intro:"Uma semana para olhar o que se esconde e o que se revela.",est:[
  {app:"anjos",ir:"lucifer",t:"A história de um nome",faz:"Leia a história do nome Lúcifer em onze passos.",q:"Que passo da história mais surpreendeu você?"},
  {app:"ocultismo",ir:"letras",t:"As correspondências",faz:"Explore as 22 correspondências e tire uma letra.",q:"Que letra saiu, e que arcano está com ela?"},
  {app:"mitologia",t:"O espelho dos arquétipos",faz:"No Mitos e Linhas, olhe os arquétipos e encontre o que mais incomoda você.",q:"Que arquétipo incomoda, e por quê?"},
  {app:"oraculo",t:"A pergunta à Árvore",faz:"Leve ao Oráculo uma pergunta sobre o que você evita olhar.",q:"Em que Sephirah a leitura tocou você?"},
  {app:"animais",t:"O animal que se apresenta",faz:"No Animais do Poder, faça a prática em que um animal se apresenta a você.",q:"Que animal veio, e o que ele mostra do que você evita?"}]},
 {id:"estrelas",sig:"✷",nome:"As estrelas",intro:"Uma semana olhando para cima: números, raios e o contato.",est:[
  {app:"contato",ir:"historia",t:"A história do contato",faz:"Leia a história do contato.",q:"Que momento da história você não conhecia?"},
  {app:"contato",ir:"entidades",t:"Raças e autores",faz:"Leia raças e autores, sempre com o nome de quem afirma.",q:"Que autor convence você mais, e por quê?"},
  {app:"geometria",ir:"numero",t:"O seu número",faz:"Calcule o seu caminho de vida na numerologia, com a conta à vista.",q:"Que número saiu, e você se reconhece nele?"},
  {app:"fraternidade",ir:"raios",t:"Os sete raios",faz:"Toque num raio do prisma e compare os dois sistemas.",q:"Que raio chamou você?"},
  {app:"sonhos",t:"Sonhos com o céu",faz:"Registre os sonhos e os sinais desta semana.",q:"Algo do céu apareceu nos seus sonhos?"}]},
 {id:"amor",sig:"♡",nome:"Amor e compaixão",intro:"Uma semana para treinar o olhar bondoso, começando por você.",est:[
  {app:"budismo",ir:"respirar",t:"A bondade amorosa",faz:"Na tela Respirar, siga até a bondade amorosa.",q:"Para quem foi mais difícil desejar o bem?"},
  {app:"gita",ir:"praticas",t:"As práticas da Gita",faz:"Leia as práticas e escolha uma para a semana.",q:"Que prática você escolheu?"},
  {app:"mitologia",t:"O arquétipo do amor",faz:"No Mitos e Linhas, abra o arquétipo do amor nas sete mitologias.",q:"Que figura do amor está mais perto de você?"},
  {app:"jardim",t:"Cuidar do jardim",faz:"Volte ao seu jardim e cuide do que você plantou.",q:"O que mudou desde o plantio?"},
  {app:"tapecaria",t:"Uma pergunta, seis linhas",faz:"Na Tapeçaria Divina, leve uma pergunta sobre o amor pelas seis linhas do sagrado.",q:"Que linha respondeu melhor à sua pergunta?"}]}
];

var MARCOS=[
 {id:"primeiro",sig:"✧",t:"O primeiro fruto",c:"Abrir o primeiro app."},
 {id:"cinco",sig:"✦",t:"Cinco frutos",c:"Abrir cinco apps diferentes."},
 {id:"todos",sig:"☉",t:"A árvore inteira",c:"Abrir os "+APPS.length+" apps deste endereço."},
 {id:"tres",sig:"☽",t:"Três dias seguidos",c:"Voltar à árvore três dias seguidos."},
 {id:"sete",sig:"✷",t:"Uma semana seguida",c:"Voltar à árvore sete dias seguidos."},
 {id:"trinta",sig:"❈",t:"Trinta dias de caminho",c:"Somar trinta dias com a árvore, seguidos ou não."},
 {id:"curso1",sig:"❖",t:"O primeiro curso",c:"Concluir o curso ou o percurso de um app."},
 {id:"curso5",sig:"✺",t:"Cinco percursos",c:"Concluir cinco cursos ou percursos."},
 {id:"tema",sig:"➹",t:"Um tema inteiro",c:"Fazer as cinco estações de um tema da semana."},
 {id:"nota",sig:"✎",t:"A primeira anotação",c:"Escrever uma anotação no seu caminho."}
];

/* ---------- datas ---------- */
function p2(n){return (n<10?"0":"")+n;}
function diaStr(d){d=d||new Date();return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());}
function diaNum(s){var a=s.split("-");return Math.round(Date.UTC(+a[0],+a[1]-1,+a[2])/86400000);}
function semanaNum(d){d=d||new Date();var n=Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);return Math.floor((n+3)/7);} /* semanas que começam na segunda */
function temaDaSemana(d){var w=semanaNum(d);return {sem:w,tema:TEMAS[((w%TEMAS.length)+TEMAS.length)%TEMAS.length]};}

/* ---------- perfil ---------- */
function ler(){var o;try{o=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){o={};}
 o.v=1;o.ini=o.ini||Date.now();o.dias=o.dias||{};o.apps=o.apps||{};o.marcos=o.marcos||{};o.notas=o.notas||[];o.temas=o.temas||{};o.chat=o.chat||[];return o;}
function grava(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
function seq(o){var hoje=diaNum(diaStr()),n=0,d=o.dias[diaStr()]?hoje:hoje-1;
 var set={};for(var k in o.dias)set[diaNum(k)]=1;while(set[d]){n++;d--;}return n;}
function totalDias(o){return Object.keys(o.dias).length;}
function concluido(a){return !!(a&&a.prog&&a.prog.t&&a.prog.f>=a.prog.t);}
function nConcluidos(o){var n=0;for(var k in o.apps)if(concluido(o.apps[k]))n++;return n;}
function nVisitados(o){var n=0;APPS.forEach(function(a){if(o.apps[a.id]&&o.apps[a.id].n)n++;});return n;}
function temasFeitos(o){var n=0;for(var k in o.temas){var r=o.temas[k];if(r&&r.f&&Object.keys(r.f).length>=5)n++;}return n;}
function avaliaMarcos(o){var v=nVisitados(o),s=seq(o),c=nConcluidos(o),now=Date.now(),novos=[];
 var ok={primeiro:v>=1,cinco:v>=5,todos:v>=APPS.length,tres:s>=3,sete:s>=7,trinta:totalDias(o)>=30,curso1:c>=1,curso5:c>=5,tema:temasFeitos(o)>=1,nota:o.notas.length>=1};
 MARCOS.forEach(function(m){if(ok[m.id]&&!o.marcos[m.id]){o.marcos[m.id]=now;novos.push(m);}});return novos;}

/* ---------- qual app é esta página ---------- */
function appDaPagina(){var p=location.pathname.replace(/^\/+/,"");if(p===""||p==="index.html")return "oraculo";
 for(var i=0;i<APPS.length;i++)if(APPS[i].f===p)return APPS[i].id;return null;}

/* ---------- progresso de cada app, lido na própria página ---------- */
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function progresso(id){
 try{
  if(window.ESTUDO&&window.ESTUDO.curso){var E=window.ESTUDO,o=J(E.chave,{})||{},fe=o.feitos||{};
   return {f:E.curso.filter(function(m){return fe[m.id];}).length,t:E.curso.length,r:"módulos do curso"};}
  if(id==="instrumentos"&&typeof todasAulas==="function"){var fa=J("instrumentos_aulas_v1",[]),ta=todasAulas();
   return {f:ta.filter(function(a){return fa.indexOf(a.id)>=0;}).length,t:ta.length,r:"lições"};}
  if(id==="mitologia"&&typeof ETAPAS!=="undefined"){var jo=(J("mitos_v1",{})||{}).jor||{};
   return {f:ETAPAS.filter(function(e){return jo[e.id]&&jo[e.id].op!=null;}).length,t:ETAPAS.length,r:"etapas da jornada"};}
  if(id==="filosofia"&&typeof PORTAIS!=="undefined"){var rr=(J("filosofia_v1",{})||{}).r||{};
   return {f:PORTAIS.filter(function(q){return rr[q.id];}).length,t:PORTAIS.length,r:"perguntas respondidas"};}
  if(id==="historia"&&typeof CENAS!=="undefined"){var hv=(J("historia_filo_v1",{})||{}).vistas||{};
   return {f:CENAS.filter(function(c){return hv[c.id];}).length,t:CENAS.length,r:"cenas vistas"};}
  if(id==="cronicas"&&typeof CRONICAS!=="undefined"){var cv=(J("cronicas_terra_v1",{})||{}).vistas||{};
   return {f:CRONICAS.filter(function(c){return cv[c.id];}).length,t:CRONICAS.length,r:"cenas vistas"};}
  if(id==="caminho"){var db=J("caminho_espiritual_v1",{})||{},f=0;
   for(var tk in db){var fe=db[tk]&&db[tk].feitas;if(fe)for(var ek in fe)if(fe[ek])f++;}
   return {f:f,t:29,r:"estações das trilhas"};} /* as cinco trilhas somam 29 estações */
  if(id==="mensagem"){var h=J("mensagem_do_dia_v1",{})||{},vs={};for(var k in h)vs[h[k]]=1;return {f:Object.keys(vs).length,t:22,r:"caminhos da Árvore vistos"};}
  if(id==="jardim")return {f:(J("jardim_dor_v1",[])||[]).length,t:0,r:"dores plantadas"};
  if(id==="sonhos")return {f:(J("diario_sonhos",[])||[]).length,t:0,r:"registros no diário"};
  if(id==="cartas")return {f:(J("baralhovivo_diario",[])||[]).length,t:0,r:"leituras no diário"};
 }catch(e){}
 return null;
}

function registraVisita(id){var o=ler(),now=Date.now(),a=o.apps[id]||(o.apps[id]={p:now,u:0,n:0});
 if(!a.u||now-a.u>30*60000)a.n=(a.n||0)+1;a.u=now;o.dias[diaStr()]=1;
 avaliaMarcos(o);grava(o);}
function registraDia(){var o=ler();o.dias[diaStr()]=1;avaliaMarcos(o);grava(o);}
/* vibração curta: ao abrir um fruto e ao concluir uma lição. Desliga em Meu caminho. */
function vibra(ms){try{if(localStorage.getItem("arvore_vibra")==="0")return false;if(navigator.vibrate)return navigator.vibrate(ms||20);}catch(e){}return false;}
function retrata(id){var pr=progresso(id);if(!pr)return;var o=ler(),a=o.apps[id];if(!a)return;
 var antes=JSON.stringify(a.prog||null),fAntes=a.prog?a.prog.f:null;a.prog=pr;
 if(JSON.stringify(pr)!==antes){avaliaMarcos(o);grava(o);if(fAntes!=null&&pr.t&&pr.f>fAntes&&!document.hidden)vibra(pr.f>=pr.t?[30,60,30]:25);}}

/* ---------- abrir uma tela pelo endereço: pagina.html#ir=tela ---------- */
function irPara(tela){
 try{
  if(typeof S!=="undefined"&&S&&("tela" in S)&&typeof render==="function"){S.tela=tela;render();return true;}
  if(tela==="mapa"&&typeof mapa==="function"){mapa();return true;}
  if(tela==="jornada"&&typeof jornada==="function"){jornada();return true;}
  if(tela==="panteoes"&&typeof panteoes==="function"){panteoes();return true;}
  if((tela==="aulas"||tela==="prat"||tela==="inst")&&typeof mostraAba==="function"){mostraAba(tela);return true;}
 }catch(e){}
 return false;
}
function linkApp(id,tela){var a=null;for(var i=0;i<APPS.length;i++)if(APPS[i].id===id)a=APPS[i];if(!a)return "#";
 return (location.host===HOST_APP?"/":BASE)+a.f+(tela?"#ir="+encodeURIComponent(tela):"");}

/* ---------- versão instalável ---------- */
function instalavel(){
 var h=location.hostname,local=(h==="localhost"||h==="127.0.0.1");
 if(location.host!==HOST_APP&&!local)return;
 var head=document.head||document.getElementsByTagName("head")[0];
 if(!document.querySelector('link[rel="manifest"]')){var l=document.createElement("link");l.rel="manifest";l.href="/manifest.json";head.appendChild(l);}
 if(!document.querySelector('meta[name="theme-color"]')){var m=document.createElement("meta");m.name="theme-color";m.content="#07061a";head.appendChild(m);}
 if(!document.querySelector('link[rel="apple-touch-icon"]')){var ic=document.createElement("link");ic.rel="apple-touch-icon";ic.href="/arvore/icone-180.png";head.appendChild(ic);}
 if(!document.querySelector('meta[name="apple-mobile-web-app-capable"]')){var am=document.createElement("meta");am.name="apple-mobile-web-app-capable";am.content="yes";head.appendChild(am);}
 if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js").catch(function(){});});}
}

/* ---------- o botão discreto que leva ao seu caminho ---------- */
function botao(){
 if(document.getElementById("fio-btn"))return;
 var st=document.createElement("style");
 st.textContent="#fio-btn{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9000;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;"+
 "background:rgba(10,8,26,.78);border:1px solid rgba(217,180,90,.55);color:#f0d58a;font:20px/1 Georgia,serif;text-decoration:none;box-shadow:0 0 14px rgba(217,180,90,.25);"+
 "transition:opacity .3s,transform .3s;opacity:.82}#fio-btn:hover{opacity:1}#fio-btn.some{opacity:0;transform:translateY(70px);pointer-events:none}"+
 "@media print{#fio-btn{display:none}}";
 document.head.appendChild(st);
 var a=document.createElement("a");a.id="fio-btn";a.href=(location.host===HOST_APP?"/":BASE)+"perfil.html";
 a.setAttribute("aria-label","Meu caminho na Árvore");a.title="Meu caminho na Árvore";a.textContent="⟡";
 document.body.appendChild(a);
 var y0=window.scrollY||0,foco=false;
 function upd(){var y=window.scrollY||0,desce=y>y0+4,sobe=y<y0-4;
  if(foco||desce)a.classList.add("some");else if(sobe||y<60)a.classList.remove("some");y0=y;}
 window.addEventListener("scroll",upd,{passive:true});
 document.addEventListener("focusin",function(e){var t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT"){foco=true;a.classList.add("some");}});
 document.addEventListener("focusout",function(){foco=false;setTimeout(upd,200);});
}

/* ---------- o mesmo cabeçalho em todos os frutos ----------
   Barra igual no topo (volta à árvore e o nome do app), título no mesmo tamanho e fonte,
   "voltar" igual e o texto corrido em 18px. */
function padrao(id){
 var ap=null;for(var i=0;i<APPS.length;i++)if(APPS[i].id===id)ap=APPS[i];if(!ap||!document.body)return;
 if(!document.querySelector('link[href*="cinzel"],link[href*="Cinzel"]')){var lf=document.createElement("link");lf.rel="stylesheet";lf.href="https://cdn.jsdelivr.net/npm/@fontsource/cinzel@5.0.8/index.css";document.head.appendChild(lf);}
 var st=document.createElement("style");st.id="arv-padrao";st.textContent=
 ".arv-barra{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:920px;margin:0 auto;box-sizing:border-box;padding:calc(8px + env(safe-area-inset-top,0px)) 24px 2px;text-shadow:0 1px 6px rgba(0,0,0,.9),0 0 2px rgba(0,0,0,.9);"+
 "font-family:'Cinzel','Trajan Pro',Georgia,serif;font-size:13px;letter-spacing:1.2px;line-height:1.2;position:relative;z-index:50}"+
 ".arv-barra a{color:#f0d58a;text-decoration:none;opacity:.9;padding:10px 0;white-space:nowrap}.arv-barra a:hover{opacity:1}"+
 ".arv-barra span{color:rgba(240,213,138,.72);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
 ".arv-oculto{display:none!important}.topbar:has(>.arv-oculto){justify-content:flex-end}"+
 "body.arv-padrao h1:not([style]){font-family:'Cinzel','Trajan Pro',Georgia,serif!important;font-size:clamp(28px,7vw,42px)!important;font-weight:400!important;letter-spacing:2px!important;line-height:1.15!important;color:#f0d58a!important;text-shadow:0 2px 10px rgba(0,0,0,.85),0 0 24px rgba(0,0,0,.55)!important}"+
 "body.arv-padrao .voltar{font-family:'Cinzel','Trajan Pro',Georgia,serif;font-size:14px!important;letter-spacing:1.2px;color:#f0d58a!important;opacity:.9;cursor:pointer;display:inline-block;padding:10px 0}"+
 "body.arv-padrao .arv-18{font-size:18px!important;line-height:1.55}";
 document.head.appendChild(st);document.body.classList.add("arv-padrao");
 var nav=document.createElement("nav");nav.className="arv-barra";nav.setAttribute("aria-label","Árvore da Vida");
 var a=document.createElement("a");a.href=(location.host===HOST_APP?"/":BASE)+"hub.html";a.textContent="← Árvore da Vida";
 var nm=document.createElement("span");nm.textContent=ap.sig+" "+ap.nome;nav.appendChild(a);nav.appendChild(nm);
 document.body.insertBefore(nav,document.body.firstChild);
 function ajusta(raiz){
  var ls=(raiz||document).querySelectorAll("a");
  for(var k=0;k<ls.length;k++){var t=(ls[k].textContent||"").trim();if(t==="← Árvore da Vida"&&!nav.contains(ls[k]))ls[k].classList.add("arv-oculto");}
  var ps=(raiz||document.body).querySelectorAll("p,li");
  for(k=0;k<ps.length;k++){var e=ps[k];if(e.dataset.arv)continue;e.dataset.arv="1";if(nav.contains(e))continue;
   var fs=parseFloat(getComputedStyle(e).fontSize);if(fs>=15&&fs<17.5)e.classList.add("arv-18");}
 }
 ajusta();var tm=null;
 try{new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(function(){ajusta();},80);}).observe(document.body,{childList:true,subtree:true});}catch(e){}
}
window.ARVORE={APPS:APPS,FORA:FORA,POS:POS,TEMAS:TEMAS,MARCOS:MARCOS,KEY:KEY,BASE:BASE,
 ler:ler,grava:grava,seq:seq,totalDias:totalDias,concluido:concluido,nConcluidos:nConcluidos,nVisitados:nVisitados,
 avaliaMarcos:avaliaMarcos,temaDaSemana:temaDaSemana,vibra:vibra,progresso:progresso,semanaNum:semanaNum,diaStr:diaStr,linkApp:linkApp,registraDia:registraDia};

/* Efeito de areia ao voltar: vale em todas as páginas, também nos endereços antigos. */
(function(){try{var me=document.currentScript,src=me&&me.src?me.src.replace(/fio\.js(\?.*)?$/,"areia.js"):"/arvore/areia.js";if(!window.__AREIA){var sc=document.createElement("script");sc.src=src;sc.async=true;document.head.appendChild(sc);}}catch(e){}})();
instalavel();
var id=appDaPagina();
var pagina=(document.currentScript&&document.currentScript.getAttribute("data-pagina"))||"";
/* Nos endereços antigos (gira-de-luz, luz-da-razao e outros) o app abre como antes, sem o fio: o caminho mora só no endereço principal. */
var hn=location.hostname,casa=(location.host===HOST_APP||hn==="localhost"||hn==="127.0.0.1");
/* O link que a Mesa gera para o cliente abre a mesma página: na tela do cliente não há fio. */
if(id==="mesa"&&(/[?&]s=/.test(location.search)||location.hash==="#cliente"))casa=false;
if(!casa){}
else if(id&&!pagina){
 registraVisita(id);
 var m=/[#&]ir=([a-z0-9]+)/.exec(location.hash||"");
 function inicia(){
  try{padrao(id);}catch(e){}
  if(m){irPara(decodeURIComponent(m[1]));try{history.replaceState(history.state,"",location.pathname+location.search);}catch(e){}}
  botao();
  setTimeout(function(){retrata(id);},1200);
  setInterval(function(){if(!document.hidden)retrata(id);},20000);
  var tq=null;document.addEventListener("click",function(){clearTimeout(tq);tq=setTimeout(function(){retrata(id);},600);},true);
  document.addEventListener("visibilitychange",function(){if(document.hidden)retrata(id);});
  window.addEventListener("pagehide",function(){retrata(id);});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inicia);else inicia();
}else{
 registraDia();
}
})();
