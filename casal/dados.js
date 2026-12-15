// Diário de um Relacionamento: conteúdo (dicas, práticas, escola, apimentar, fontes).
// Toda afirmação traz o autor ou a obra. Nada aqui é dado de usuário.
window.CASAL = (function () {

const FONTES = {
  gottman7: { ref: "John Gottman e Nan Silver, Os sete princípios para o bom funcionamento do casamento (The Seven Principles for Making Marriage Work, 1999; ed. revista 2015)" },
  gottmanLast: { ref: "John Gottman e Nan Silver, What Makes Love Last? (2012)" },
  gottmanCure: { ref: "John Gottman e Joan DeClaire, The Relationship Cure (2001)" },
  gottmanWhy: { ref: "John Gottman, Why Marriages Succeed or Fail (1994)" },
  gottman1998: { ref: "Gottman, Coan, Carrère e Swanson, Predicting marital happiness and stability from newlywed interactions, Journal of Marriage and the Family 60(1), 1998", url: "https://www.washington.edu/news/1998/02/20/husbands-willingness-to-be-influenced-by-wife-share-power-are-key-predictors-of-newlywed-happiness-stability-uw-study-shows/" },
  horsemen: { ref: "Gottman Institute, The Four Horsemen", url: "https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/" },
  johnson: { ref: "Sue Johnson, Abrace-me apertado (Hold Me Tight: Seven Conversations for a Lifetime of Love, 2008)" },
  rosenberg: { ref: "Marshall Rosenberg, Comunicação Não-Violenta (Nonviolent Communication, 2ª ed., 2003)" },
  chapman: { ref: "Gary Chapman, As cinco linguagens do amor (The Five Love Languages, 1992)" },
  impett: { ref: "Impett, Park e Muise, Popularity, Pathology, and Promise of the Five Love Languages, Current Directions in Psychological Science, 2024", url: "https://doi.org/10.1177/09637214231217663" },
  perel: { ref: "Esther Perel, Sexo no cativeiro (Mating in Captivity, 2006)" },
  nagoski: { ref: "Emily Nagoski, Come as You Are (2015; ed. revista 2021)" },
  nagoskiCT: { ref: "Emily Nagoski, Come Together (2024)" },
  dualcontrol: { ref: "Bancroft e Janssen, The dual control model of male sexual response, Neuroscience & Biobehavioral Reviews 24(5), 2000", url: "https://doi.org/10.1016/S0149-7634(00)00024-5" },
  basson: { ref: "Rosemary Basson, The female sexual response: a different model, Journal of Sex & Marital Therapy 26(1), 2000", url: "https://doi.org/10.1080/009262300278641" },
  masters: { ref: "William Masters e Virginia Johnson, Human Sexual Inadequacy (1970), foco sensorial (sensate focus)" },
  rodsky: { ref: "Eve Rodsky, Fair Play (2019)" },
  ibge: { ref: "IBGE, PNAD Contínua, Outras formas de trabalho 2022 (agosto de 2023)", url: "https://agenciagov.ebc.com.br/noticias/202308/em-2022-mulheres-dedicaram-9-6-horas-por-semana-a-mais-do-que-os-homens-aos-afazeres-domesticos-ou-ao-cuidado-de-pessoas" },
  hyde: { ref: "Janet Hyde, The Gender Similarities Hypothesis, American Psychologist 60(6), 2005", url: "https://doi.org/10.1037/0003-066X.60.6.581" },
  aron97: { ref: "Aron, Melinat, Aron, Vallone e Bator, The Experimental Generation of Interpersonal Closeness, Personality and Social Psychology Bulletin 23(4), 1997", url: "https://doi.org/10.1177/0146167297234003" },
  aron00: { ref: "Aron, Norman, Aron, McKenna e Heyman, Couples' shared participation in novel and arousing activities and experienced relationship quality, Journal of Personality and Social Psychology 78(2), 2000", url: "https://doi.org/10.1037/0022-3514.78.2.273" },
  gable: { ref: "Gable, Reis, Impett e Asher, What do you do when things go right?, Journal of Personality and Social Psychology 87(2), 2004", url: "https://doi.org/10.1037/0022-3514.87.2.228" },
  mariadapenha: { ref: "Lei 11.340/2006 (Lei Maria da Penha), art. 7º: formas de violência doméstica", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm" },
  cvv: { ref: "CVV, Centro de Valorização da Vida: ligue 188, 24 horas, ou converse pelo site", url: "https://cvv.org.br" }
};

// Temas que o app reconhece nos relatos. As palavras servem só para sugerir o tema;
// a pessoa confirma ou troca antes de salvar.
const TEMAS = {
  comunicacao: { nome: "Conversa", ic: "💬", palavras: ["não me escuta","nao me escuta","não ouve","nao ouve","não conversa","nao conversa","conversar","fala comigo","falar","silêncio","silencio","ignora","grita","gritou","tom de voz","interromp"] },
  conflito: { nome: "Brigas", ic: "⚡", palavras: ["briga","brigamos","discuss","discutimos","bate boca","irritad","raiva","grosso","grossa","ofend","critic","desprez","defensiv"] },
  tempo: { nome: "Tempo juntos", ic: "⏳", palavras: ["tempo","sozinho","sozinha","distante","longe","celular","rotina","tédio","tedio","não saímos","nao saimos","sem tempo","trabalha demais"] },
  tarefas: { nome: "Casa e carga", ic: "🧺", palavras: ["louça","louca","casa","limpeza","lavar","roupa","tarefa","ajuda","sobrecarreg","cansad","carga","mercado","filhos","escola","cozinh","bagunça","bagunca"] },
  intimidade: { nome: "Intimidade", ic: "🔥", palavras: ["sexo","transar","desejo","tesão","tesao","carinho","beijo","toque","intimidade","libido","vontade","cama","rejeit"] },
  afeto: { nome: "Carinho e valor", ic: "🌷", palavras: ["elogio","valoriza","reconhec","agradec","carinho","abraço","abraco","atenção","atencao","esquec","importa","frio","fria"] },
  confianca: { nome: "Confiança", ic: "🔒", palavras: ["ciúme","ciume","ciumes","ciúmes","mentiu","mentira","traiu","traição","traicao","esconde","desconfi","senha","conversa com"] },
  dinheiro: { nome: "Dinheiro", ic: "💰", palavras: ["dinheiro","conta","contas","gasto","gastou","dívida","divida","salário","salario","compra","cartão","cartao","pagar"] },
  familia: { nome: "Família", ic: "🏡", palavras: ["sogra","sogro","mãe dele","mae dele","mãe dela","mae dela","família","familia","parentes","filho","filha","cunhad","visita"] },
  estresse: { nome: "Cansaço e estresse", ic: "🌧️", palavras: ["estress","ansios","trabalho","chefe","cansaço","cansaco","exaust","dormir","sono","doente","preocupad"] }
};

// Sinais de perigo: quando aparecem, o app não tenta "melhorar a relação".
const PERIGO = ["bateu","me bate","agrediu","agressão","agressao","empurrou","soco","um tapa","me deu um tapa","chutou","enforc","esganou","ameaç","ameac","me matar","vai me matar","te matar","matar você","matar voce","uma arma","arma de fogo","revólver","revolver","com uma faca","pegou uma faca","tenho medo dele","tenho medo dela","medo de apanhar","me forçou","me forcou","me força","me forca","me obrigou","obriga a transar","estupr","sem eu querer","sem consentimento","não me deixa sair","nao me deixa sair","me tranca","me prende","controla meu celular","pega meu dinheiro","quebrou minhas","suicid","me matar","não quero mais viver","nao quero mais viver","tirar minha vida","acabar com tudo","me cortar","me machucar","sumir do mundo"];

const AJUDA = [
  { n: "190", t: "Polícia Militar, em perigo agora" },
  { n: "180", t: "Central de Atendimento à Mulher, 24 horas, gratuita, também orienta" },
  { n: "188", t: "CVV, apoio emocional e prevenção do suicídio, 24 horas" },
  { n: "192", t: "SAMU" },
  { n: "100", t: "Disque Direitos Humanos" }
];

// Práticas a dois, ligadas aos temas. A "prática da semana" sai daqui.
const PRATICAS = [
  { id: "p-conversa20", tema: "estresse", t: "Conversa de descompressão", tempo: "20 min por dia", passos: ["Cada um fala do próprio dia, do que pesou fora da relação.", "Quem escuta fica do lado de quem fala: nada de dar razão ao chefe ou resolver na hora.", "Pergunte \"e o que você sentiu?\" antes de qualquer conselho.", "Termine com uma frase de apoio: \"faz sentido você estar cansado(a)\"."], f: "gottman7" },
  { id: "p-inicio", tema: "conflito", t: "Começo suave", tempo: "antes de reclamar", passos: ["Comece pelo que você sente: \"eu fico...\".", "Descreva a situação, sem adjetivo para o outro.", "Diga do que precisa, em positivo: \"eu gostaria que...\".", "Gottman observou que, na maioria das vezes, a conversa termina do jeito que começou nos primeiros minutos."], f: "gottman7" },
  { id: "p-reparo", tema: "conflito", t: "Combinem frases de reparo", tempo: "10 min, uma vez", passos: ["Escolham juntos 3 frases que valem como bandeira branca: \"calma, vamos de novo\", \"eu exagerei\", \"pode repetir?\".", "Escrevam no mural de vocês.", "Quando uma delas aparecer na briga, o outro aceita a tentativa, mesmo meio irritado.", "Para Gottman, o sucesso das tentativas de reparo pesa mais do que a falta de brigas."], f: "gottman7" },
  { id: "p-pausa", tema: "conflito", t: "Pausa de 20 minutos", tempo: "na hora da briga", passos: ["Se o coração disparar, peçam pausa com a frase combinada.", "Fiquem pelo menos 20 minutos em atividade que acalme, sem ensaiar a resposta.", "Voltem à conversa no horário marcado. Pausa não é fuga.", "Gottman descreve a inundação fisiológica: com o corpo em alerta, ninguém escuta."], f: "gottman7" },
  { id: "p-cnv", tema: "comunicacao", t: "Pedido em quatro partes", tempo: "15 min", passos: ["Observação: o que aconteceu, como uma câmera veria.", "Sentimento: o que você sentiu.", "Necessidade: o que estava faltando para você.", "Pedido: uma ação concreta e possível. Depois troquem de papel."], f: "rosenberg" },
  { id: "p-espelho", tema: "comunicacao", t: "Escuta em espelho", tempo: "15 min", passos: ["Quem fala tem 3 minutos sobre um assunto pequeno.", "Quem escuta resume: \"o que eu entendi foi...\" e pergunta se acertou.", "Só depois responde. Troquem.", "O objetivo é o outro sentir que foi entendido, não concordar."], f: "rosenberg" },
  { id: "p-mapa", tema: "tempo", t: "Mapa do amor", tempo: "15 min", passos: ["Cada um responde a 5 perguntas sobre o mundo do outro: maior preocupação agora, um sonho, um amigo próximo, um medo, o que está ansioso(a) para fazer.", "Confiram as respostas.", "Errou? Ótimo: agora sabe.", "Gottman chama de mapa do amor esse conhecimento detalhado do mundo do outro."], f: "gottman7" },
  { id: "p-36", tema: "tempo", t: "Perguntas que aproximam", tempo: "40 min", passos: ["Separem um tempo sem celular.", "Revezem perguntas que vão ficando mais pessoais: o que seria um dia perfeito, o que você mais agradece na vida, qual lembrança você mais guarda.", "Quem responde fala; quem pergunta só escuta e agradece.", "Inspirado nas 36 perguntas do estudo de Arthur Aron e colegas (1997)."], f: "aron97" },
  { id: "p-novo", tema: "tempo", t: "Encontro de novidade", tempo: "uma noite", passos: ["Escolham algo que nenhum dos dois fez: uma aula, uma trilha nova, um prato de outro país.", "Combinem quem organiza; na próxima, troca.", "Aron e colegas (2000) encontraram mais satisfação em casais que fizeram juntos atividades novas e animadas do que em casais que fizeram coisas só agradáveis."], f: "aron00" },
  { id: "p-celular", tema: "tempo", t: "Hora sem tela", tempo: "1 hora, 3 vezes na semana", passos: ["Escolham o horário juntos (jantar, antes de dormir).", "Celulares em outro cômodo.", "Façam qualquer coisa a dois: cozinhar, caminhar, jogar.", "Quando um quebrar o combinado, o outro lembra com humor, sem sermão."], f: "gottmanCure" },
  { id: "p-fairplay", tema: "tarefas", t: "Dono da tarefa inteira", tempo: "30 min, uma vez", passos: ["Listem as tarefas da casa no check-list de vocês.", "Para cada uma, decidam um dono que cuida das três etapas: lembrar, planejar e fazer.", "Ninguém \"ajuda\": quem é dono não precisa ser lembrado.", "Revejam a divisão no fim do mês. Método de Eve Rodsky."], f: "rodsky" },
  { id: "p-carga", tema: "tarefas", t: "Inventário da carga invisível", tempo: "20 min", passos: ["Cada um escreve o que guarda na cabeça: vacina, presente de aniversário, conta que vence, falta de papel higiênico.", "Comparem as listas.", "Passem pelo menos dois itens inteiros para quem tem a lista menor.", "Eve Rodsky chama isso de carga mental: o trabalho de lembrar e planejar."], f: "rodsky" },
  { id: "p-beijo", tema: "intimidade", t: "Beijo de seis segundos", tempo: "todo dia", passos: ["Na saída e na chegada, um beijo que dure pelo menos seis segundos.", "Sem pressa, sem objetivo além dele.", "Sugestão de John Gottman para criar um momento de conexão na rotina."], f: "gottmanLast" },
  { id: "p-foco", tema: "intimidade", t: "Toque sem destino", tempo: "20 min", passos: ["Combinem antes: hoje não haverá sexo, só toque.", "Um toca o outro (mãos, costas, rosto) e quem recebe só presta atenção ao que sente.", "Troquem.", "Base do foco sensorial de Masters e Johnson: tirar a pressão do resultado."], f: "masters" },
  { id: "p-acel", tema: "intimidade", t: "Aceleradores e freios", tempo: "30 min", passos: ["Cada um escreve, em separado, o que acende o desejo (acelerador) e o que apaga (freio): cansaço, louça na pia, um cheiro, um elogio.", "Compartilhem só o que quiserem.", "Escolham um freio para tirar e um acelerador para pôr nesta semana.", "Modelo do controle duplo (Bancroft e Janssen), divulgado por Emily Nagoski."], f: "nagoski" },
  { id: "p-elogio", tema: "afeto", t: "Três agradecimentos por dia", tempo: "2 min por dia", passos: ["Todo dia, diga ou escreva no mural algo concreto que o outro fez.", "Concreto: \"obrigado por ter buscado o remédio\", não \"você é ótimo(a)\".", "Gottman chama de cultura de apreciação o antídoto do desprezo."], f: "gottman7" },
  { id: "p-boa", tema: "afeto", t: "Comemore as boas notícias", tempo: "na hora", passos: ["Quando o outro contar algo bom, pare o que está fazendo.", "Pergunte detalhes: \"como foi? o que disseram?\".", "Mostre alegria de verdade.", "Shelly Gable e colegas (2004) ligaram essa resposta ativa e construtiva a relações mais satisfeitas."], f: "gable" },
  { id: "p-chamado", tema: "afeto", t: "Responder aos chamados", tempo: "a semana toda", passos: ["Repare nos pequenos chamados do outro: \"olha isso\", um suspiro, uma pergunta solta.", "Vire-se para o seu par: tire o olho da tela, responda, pergunte.", "No fim do dia, cada um conta um chamado que percebeu.", "Gottman e DeClaire mostram que esses pequenos gestos sustentam a relação."], f: "gottmanCure" },
  { id: "p-ciume", tema: "confianca", t: "Conversa sobre segurança", tempo: "30 min", passos: ["Cada um completa: \"eu me sinto seguro(a) com você quando...\" e \"eu fico inseguro(a) quando...\".", "Quem escuta não se defende; só pergunta e resume.", "Combinem um gesto que dê segurança (avisar quando atrasar, apresentar amigos).", "Sue Johnson descreve a pergunta por trás do ciúme: você está aí para mim?"], f: "johnson" },
  { id: "p-acessivel", tema: "confianca", t: "Você está aí para mim?", tempo: "30 min", passos: ["Revezem as três perguntas de Sue Johnson: eu consigo te alcançar? você me responde quando eu preciso? você se envolve comigo?", "Cada um conta um momento em que sentiu que sim.", "E um em que sentiu falta.", "Terminem com um pedido pequeno e concreto."], f: "johnson" },
  { id: "p-dinheiro", tema: "dinheiro", t: "Encontro do dinheiro", tempo: "40 min por mês", passos: ["Cada um conta o que o dinheiro significava na casa em que cresceu.", "Depois, números do mês: entrou, saiu, o que sobra.", "Combinem um valor que cada um gasta sem precisar avisar.", "Terminem com um sonho a dois e quanto guardar para ele."], f: "gottman7" },
  { id: "p-sonho", tema: "dinheiro", t: "O sonho por trás da briga", tempo: "45 min", passos: ["Escolham uma briga que sempre volta.", "Cada um conta qual história, valor ou sonho está por trás da posição dele.", "Quem escuta não tenta convencer.", "Gottman estima que a maior parte dos problemas de um casal é permanente; o caminho é dialogar com eles, não resolver de vez."], f: "gottman7" },
  { id: "p-familia", tema: "familia", t: "Nós primeiro", tempo: "30 min", passos: ["Listem as situações com família que geram atrito.", "Para cada uma, combinem como o casal responde junto.", "Cada um cuida da conversa com a própria família.", "Gottman descreve o casal que se protege como equipe diante de terceiros."], f: "gottman7" },
  { id: "p-estado", tema: "comunicacao", t: "Reunião do estado da união", tempo: "1 hora por semana", passos: ["Comecem com cinco coisas que gostaram na semana.", "Cada um traz no máximo um ponto de atrito, com começo suave.", "Quem escuta resume antes de responder.", "Terminem perguntando: \"o que posso fazer para você se sentir amado(a) na semana que vem?\"."], f: "gottmanLast" },
  { id: "p-estresse", tema: "estresse", t: "Plano para semana pesada", tempo: "15 min", passos: ["Cada um diz o que vai pesar na semana.", "Escolham o que sai da agenda e quem assume o quê.", "Combinem um sinal para \"hoje eu não estou bem\" que não precise de explicação.", "Cuidar do estresse de fora protege a relação de dentro (Gottman, conversa de descompressão)."], f: "gottman7" },
  { id: "p-valor", tema: "afeto", t: "Lista do que admiro", tempo: "20 min", passos: ["Cada um escreve três qualidades do outro e um momento em que ela apareceu.", "Leiam em voz alta, um de cada vez.", "Guardem a lista no mural.", "Exercício de cultivar carinho e admiração, segundo princípio de Gottman."], f: "gottman7" }
];

// Dicas do dia (uma por dia, sorteada pela data).
const DICAS = [
  { t: "Em conflito, Gottman observou nos casais estáveis cerca de cinco interações positivas para cada negativa.", f: "gottmanWhy" },
  { t: "Crítica ataca a pessoa; queixa fala do fato. Troque \"você é egoísta\" por \"fiquei chateado(a) que você não avisou\".", f: "horsemen" },
  { t: "Desprezo (deboche, olhar para cima, sarcasmo) foi o sinal que Gottman mais associou à separação. O antídoto é a apreciação.", f: "horsemen" },
  { t: "Na defensiva? Procure a parte da reclamação que é verdade e assuma só essa parte.", f: "horsemen" },
  { t: "Se você se fecha e para de responder, peça uma pausa em vez de sumir. Volte na hora combinada.", f: "horsemen" },
  { t: "Antes de resolver, valide. \"Faz sentido você ter ficado assim\" não é concordar, é mostrar que entendeu.", f: "rosenberg" },
  { t: "Pedidos funcionam melhor quando são concretos e possíveis: \"me liga quando sair do trabalho\" em vez de \"seja mais presente\".", f: "rosenberg" },
  { t: "Linguagens do amor viraram moda, mas a pesquisa de Impett, Park e Muise (2024) achou pouca evidência de que elas existam como tipos fixos. Vale mais oferecer várias formas de carinho.", f: "impett" },
  { t: "Desejo nem sempre surge do nada. Para muita gente ele aparece depois que o carinho começa: é o desejo responsivo descrito por Basson e Nagoski.", f: "basson" },
  { t: "Perel escreve que o desejo gosta de algum espaço: ver o outro fazendo o que gosta, longe de você, pode reacender a atração.", f: "perel" },
  { t: "Quem lembra da conta, da vacina e do presente também trabalha. Pergunte ao outro o que ele carrega na cabeça.", f: "rodsky" },
  { t: "Atividades novas a dois aproximam mais do que repetir as que já dão certo (Aron e colegas, 2000).", f: "aron00" },
  { t: "Quando o outro contar algo bom, pergunte detalhes. A forma de comemorar pesa tanto quanto a forma de apoiar.", f: "gable" },
  { t: "Briga que sempre volta pode ser problema permanente. Em vez de vencer, procurem entender o sonho de cada um por trás dela.", f: "gottman7" },
  { t: "Os primeiros três minutos de uma discussão costumam definir o resto, segundo Gottman. Comece devagar.", f: "gottman7" },
  { t: "Diferenças entre homens e mulheres são, na maioria das medidas, pequenas, segundo a revisão de Janet Hyde (2005). Pergunte ao seu par em vez de supor pelo gênero.", f: "hyde" },
  { t: "Sue Johnson vê muitas brigas como protesto contra a distância. Por trás do \"você nunca\" costuma estar \"eu sinto sua falta\".", f: "johnson" },
  { t: "Um beijo de seis segundos na saída e na chegada cria um pequeno ritual diário de conexão (Gottman).", f: "gottmanLast" },
  { t: "Conhecer o mundo do outro protege nas fases difíceis. Pergunte hoje qual é a maior preocupação dele(a) nesta semana.", f: "gottman7" },
  { t: "Aceitar influência é considerar de verdade o ponto do outro antes de decidir. Gottman ligou isso à estabilidade do casamento.", f: "gottman1998" },
  { t: "Pausa não é abandono: diga quando volta. \"Preciso de 20 minutos, aí a gente continua\".", f: "gottman7" },
  { t: "Agradeça o que é rotina. O que vira hábito deixa de ser visto, e quem faz sente.", f: "gottman7" },
  { t: "Sexo combinado não é menos romântico. Marcar um horário tira o peso de adivinhar se o outro quer.", f: "nagoski" },
  { t: "Consentimento vale o tempo todo: qualquer um pode mudar de ideia no meio, sem precisar explicar.", f: "nagoskiCT" },
  { t: "Dinheiro raramente é só número. Pergunte o que o dinheiro significava na casa em que o outro cresceu.", f: "gottman7" },
  { t: "Ciúme costuma perguntar \"eu sou importante para você?\". Responder a essa pergunta acalma mais do que provar inocência.", f: "johnson" },
  { t: "Reclamar do mesmo jeito várias vezes treina o outro a não ouvir. Mude a forma, não o volume.", f: "rosenberg" },
  { t: "Os pequenos chamados do dia (\"olha isso\") são oportunidades. Responder a eles conta mais do que grandes gestos (Gottman e DeClaire).", f: "gottmanCure" },
  { t: "Uma reunião semanal curta evita que pequenas mágoas virem uma grande.", f: "gottmanLast" },
  { t: "Quem está cansado tem menos paciência. Antes de uma conversa difícil, confira se os dois comeram e dormiram.", f: "gottman7" }
];

// Lembretes do dia, conforme a escolha de cada um no perfil.
const LEMBRETES = {
  todos: [
    { t: "Hoje, pergunte antes de aconselhar: \"você quer que eu escute ou que eu ajude a resolver?\"", f: "gottman7" },
    { t: "Escolha uma tarefa da casa e assuma inteira hoje: lembrar, planejar e fazer.", f: "rodsky" },
    { t: "Escreva um agradecimento concreto no mural.", f: "gottman7" },
    { t: "Quando o outro chamar sua atenção hoje, vire-se para o seu par.", f: "gottmanCure" },
    { t: "Se surgir atrito, comece pelo que você sente, não pelo que o outro fez.", f: "rosenberg" },
    { t: "Pergunte algo do mundo do outro que você não sabe.", f: "gottman7" },
    { t: "Um toque sem segunda intenção: mão no ombro, abraço demorado.", f: "nagoski" }
  ],
  homem: [
    { t: "Na pesquisa de Gottman com recém-casados, maridos que aceitavam a influência da esposa tinham casamentos mais estáveis. Hoje, antes de decidir algo, pergunte a opinião dela e mude algo por causa dela.", f: "gottman1998" },
    { t: "O IBGE mediu em 2022 que mulheres dedicaram 9,6 horas por semana a mais que homens a tarefas domésticas e cuidados. Veja hoje se a divisão de vocês segue essa média.", f: "ibge" },
    { t: "Ouvir sem resolver também é ajudar. Se ela contar um problema, pergunte o que ela precisa antes de dar solução.", f: "gottman7" },
    { t: "Se você costuma se fechar na briga, avise que precisa de pausa e diga quando volta. Silêncio sem aviso soa como desprezo.", f: "horsemen" },
    { t: "Faça uma tarefa sem ser lembrado. Quem precisa lembrar continua carregando a tarefa.", f: "rodsky" },
    { t: "Para muita gente, o desejo vem depois do carinho, não antes. Carinho sem cobrança hoje.", f: "basson" },
    { t: "Pergunte como ela está e espere a resposta inteira, sem celular na mão.", f: "gottmanCure" }
  ],
  mulher: [
    { t: "Gottman observou que conversas que começam com crítica tendem a terminar mal. Hoje, se trouxer uma queixa, comece pelo que você sente e peça algo concreto.", f: "gottman7" },
    { t: "Se ele se fecha na briga, pode estar inundado. Proponha uma pausa com hora para voltar.", f: "gottman7" },
    { t: "Reconheça hoje um esforço dele, mesmo que pequeno ou imperfeito.", f: "gottman7" },
    { t: "Se você carrega a maior parte da carga mental, passe uma tarefa inteira para ele, com as três etapas, e deixe que ele faça do jeito dele.", f: "rodsky" },
    { t: "Diga com clareza o que você quer. Indireta exige adivinhar, e adivinhar costuma dar errado.", f: "rosenberg" },
    { t: "Desejo tem aceleradores e freios. Conte para ele um acelerador seu.", f: "nagoski" },
    { t: "Quando ele contar algo bom, comemore com perguntas.", f: "gable" }
  ]
};

// Sugestões para o check-list do casal (o casal escolhe quais adicionar).
const TAREFAS = [
  { t: "Beijo de seis segundos na saída e na chegada", cat: "conexao", r: "dia" },
  { t: "Conversa de descompressão (20 min)", cat: "conexao", r: "dia" },
  { t: "Um agradecimento concreto no mural", cat: "conexao", r: "dia" },
  { t: "Encontro a dois (sem filhos e sem tela)", cat: "conexao", r: "semana" },
  { t: "Reunião do estado da união", cat: "conexao", r: "semana" },
  { t: "Uma pergunta do mapa do amor", cat: "conexao", r: "semana" },
  { t: "Lavar a louça", cat: "casa", r: "dia" },
  { t: "Fazer a comida", cat: "casa", r: "dia" },
  { t: "Tirar o lixo", cat: "casa", r: "dia" },
  { t: "Lavar e estender a roupa", cat: "casa", r: "semana" },
  { t: "Limpar o banheiro", cat: "casa", r: "semana" },
  { t: "Lista e compras do mercado", cat: "casa", r: "semana" },
  { t: "Cuidar das plantas e dos bichos", cat: "casa", r: "semana" },
  { t: "Pagar as contas do mês", cat: "plano", r: "mes" },
  { t: "Olhar a agenda da semana juntos", cat: "plano", r: "semana" },
  { t: "Lembrar aniversários e presentes", cat: "plano", r: "mes" },
  { t: "Marcar consultas e vacinas", cat: "plano", r: "mes" },
  { t: "Encontro do dinheiro", cat: "plano", r: "mes" }
];
const CATS = { conexao: "Conexão", casa: "Casa", plano: "Planejamento", outro: "Outros" };

// Escola: trilhas de lições. Cada lição: texto em parágrafos, "na prática" e fonte.
const ESCOLA = [
  { id: "base", nome: "Os fundamentos", ic: "🏛️", licoes: [
    { id: "cavaleiros", t: "Os quatro cavaleiros", p: ["John Gottman passou décadas observando casais em laboratório. Quatro padrões de conversa apareciam antes das separações: crítica, desprezo, defensiva e fechamento (stonewalling).", "Crítica ataca o caráter do outro. Desprezo é falar de cima: deboche, sarcasmo, olhar para cima. Defensiva é se fazer de vítima ou devolver a acusação. Fechamento é parar de responder.", "Para cada um, Gottman propõe um antídoto: começo suave, cultura de apreciação, assumir a sua parte e acalmar o corpo antes de continuar."], pr: "Nesta semana, repare qual dos quatro aparece mais em você. Só em você.", f: "horsemen" },
    { id: "mapa", t: "Mapa do amor", p: ["Gottman chama de mapa do amor o conhecimento que cada um tem do mundo interno do outro: medos, sonhos, amigos, preocupações do momento.", "Casais com mapas detalhados atravessam melhor fases difíceis, como a chegada de um filho, porque continuam se conhecendo enquanto a vida muda.", "O mapa desatualiza. Por isso ele é uma prática, não um conhecimento que se tem de uma vez."], pr: "Faça três perguntas sobre a semana do outro e anote o que aprendeu.", f: "gottman7" },
    { id: "chamados", t: "Os pequenos chamados", p: ["Gottman e DeClaire chamam de chamados (bids) os pequenos pedidos de atenção do dia: \"olha esse passarinho\", um comentário sobre o trabalho, um toque.", "A resposta pode ser virar-se para o chamado, virar-se contra ele (irritação) ou ignorar. Segundo o Gottman Institute, casais que continuaram juntos se voltavam para esses chamados com muito mais frequência do que os que se separaram.", "Grandes gestos ajudam pouco se os pequenos chamados ficam sem resposta."], pr: "Hoje, a cada chamado que perceber, tire os olhos do que está fazendo por alguns segundos.", f: "gottmanCure" },
    { id: "permanentes", t: "Problemas permanentes", p: ["Gottman estima que a maior parte dos conflitos de um casal é permanente: diferenças de temperamento e valores que voltam de tempos em tempos.", "O objetivo, nesses casos, não é resolver de vez, mas conversar sobre o problema com humor e carinho, sem travar.", "Quando uma briga trava, costuma haver um sonho escondido por trás de cada posição: segurança, liberdade, ser respeitado na própria família."], pr: "Escolham uma briga repetida e façam a prática \"O sonho por trás da briga\".", f: "gottman7" }
  ]},
  { id: "conversa", nome: "Conversar sem brigar", ic: "💬", licoes: [
    { id: "cnv", t: "Comunicação Não-Violenta", p: ["Marshall Rosenberg propõe quatro passos: observação sem julgamento, sentimento, necessidade e pedido.", "\"Você nunca me ajuda\" vira: \"Hoje lavei a louça sozinho(a) de novo (observação), fiquei cansado(a) e chateado(a) (sentimento), preciso sentir que somos equipe (necessidade). Você pode lavar amanhã? (pedido)\".", "O pedido é diferente de exigência: o outro pode dizer não, e aí a conversa continua."], pr: "Reescreva sua última reclamação nesses quatro passos antes de dizê-la.", f: "rosenberg" },
    { id: "inicio", t: "O começo da conversa", p: ["Segundo Gottman, a forma como uma conversa difícil começa prevê, na maioria das vezes, como ela termina.", "Começo duro: acusação, generalização (\"sempre\", \"nunca\"), sarcasmo. Começo suave: falar de si, descrever o fato, pedir algo positivo.", "Começar suave não é esconder a queixa; é entregá-la de um jeito que o outro consiga ouvir."], pr: "Antes de trazer um assunto, escreva a primeira frase aqui no diário e reveja.", f: "gottman7" },
    { id: "reparo", t: "Tentativas de reparo", p: ["Tentativa de reparo é qualquer gesto que tenta baixar a temperatura: uma piada, \"desculpa, exagerei\", um toque.", "Gottman considera que o sucesso dessas tentativas é um dos melhores sinais de saúde do casal.", "Quem recebe a tentativa tem metade do trabalho: aceitar, mesmo que ainda esteja irritado."], pr: "Combinem três frases de reparo e escrevam no mural.", f: "gottman7" },
    { id: "inundacao", t: "Quando o corpo inunda", p: ["Em brigas intensas o coração acelera e o corpo entra em alerta. Gottman chama isso de inundação.", "Nesse estado a escuta piora muito. Continuar a conversa costuma piorar a briga.", "A saída é a pausa combinada: pelo menos 20 minutos fazendo algo que acalme, e voltar na hora marcada."], pr: "Combinem a frase de pausa e onde cada um vai esperar.", f: "gottman7" }
  ]},
  { id: "apego", nome: "Apego e segurança", ic: "🫂", licoes: [
    { id: "pergunta", t: "A pergunta por trás das brigas", p: ["Para Sue Johnson, criadora da Terapia Focada nas Emoções, muitas brigas de casal são protestos contra a desconexão.", "Por trás de \"você nunca está em casa\" pode estar a pergunta: \"eu sou importante para você? você está aí para mim?\".", "Ela resume o que um vínculo seguro precisa em três palavras: acessível, responsivo e envolvido."], pr: "Na próxima briga, pergunte-se: qual é a pergunta de apego que está por trás disso?", f: "johnson" },
    { id: "dialogos", t: "Os diálogos do demônio", p: ["Johnson descreve três ciclos comuns: procurar o culpado (os dois atacam), a polca do protesto (um cobra, o outro se afasta, e quanto mais um cobra mais o outro se afasta) e congelar e fugir (os dois se afastam).", "O inimigo é o ciclo, não a pessoa. Dar nome ao ciclo já ajuda o casal a sair dele junto.", "Na polca do protesto, quem cobra costuma sentir abandono e quem se afasta costuma sentir que nunca está bom o bastante."], pr: "Deem um nome engraçado ao ciclo de vocês. Quando ele aparecer, digam o nome.", f: "johnson" }
  ]},
  { id: "outro", nome: "Entender o outro", ic: "🧭", licoes: [
    { id: "genero", t: "Gênero explica menos do que parece", p: ["Livros populares costumam dizer que homens e mulheres vêm de planetas diferentes. A revisão de Janet Hyde (2005), que reuniu dezenas de meta-análises, encontrou diferenças pequenas ou quase nulas na maioria das características medidas.", "Isso não quer dizer que não existam diferenças entre você e seu par. Quer dizer que elas são mais da pessoa do que do gênero.", "Quando uma explicação começa com \"homem é assim\" ou \"mulher é assim\", vale perguntar ao seu par se isso vale para ele."], pr: "Pergunte ao seu par uma coisa que você supõe sobre ele e confira.", f: "hyde" },
    { id: "influencia", t: "Aceitar influência", p: ["Gottman e colegas acompanharam recém-casados heterossexuais (1998). Os casamentos em que o marido aceitava a influência da esposa, isto é, considerava a opinião dela e cedia em parte, foram os mais estáveis.", "A pesquisa olhou para maridos, mas o princípio vale para qualquer casal: decisões tomadas a dois, em que os dois cedem algo, protegem a relação.", "Aceitar influência não é concordar com tudo. É procurar o que há de razoável na posição do outro."], pr: "Na próxima decisão, mude algo no seu plano por causa da opinião do outro e diga isso.", f: "gottman1998" },
    { id: "carga", t: "A carga mental", p: ["O IBGE mediu que, em 2022, mulheres dedicaram 9,6 horas semanais a mais do que homens a afazeres domésticos e cuidado de pessoas.", "Eve Rodsky separa cada tarefa em três etapas: conceber (lembrar que precisa), planejar e executar. Quem só executa quando é lembrado deixa a parte mais cansativa com o outro.", "A proposta dela é que cada tarefa tenha um dono que cuida das três etapas."], pr: "Usem o check-list do casal para dar um dono a cada tarefa.", f: "rodsky" },
    { id: "linguagens", t: "Linguagens do amor, com cuidado", p: ["Gary Chapman propôs cinco linguagens: palavras de afirmação, tempo de qualidade, presentes, atos de serviço e toque físico.", "A revisão de Impett, Park e Muise (2024) encontrou pouca evidência de que as pessoas tenham uma linguagem principal fixa ou de que casais que falam a mesma linguagem sejam mais felizes.", "As cinco formas continuam boas ideias de carinho. As autoras sugerem oferecer várias delas e prestar atenção ao que o outro precisa em cada momento."], pr: "Nesta semana, ofereça ao outro três formas diferentes de carinho.", f: "impett" }
  ]},
  { id: "desejo", nome: "Desejo e intimidade", ic: "🔥", adulto: true, licoes: [
    { id: "controle", t: "Acelerador e freio", p: ["O modelo do controle duplo, de Bancroft e Janssen, diz que a excitação depende de dois sistemas: um que acelera (o que a pessoa acha excitante) e outro que freia (estresse, medo de ser julgado, preocupação).", "Emily Nagoski mostra que muitas vezes o problema não é falta de acelerador, mas freio demais: cansaço, louça na pia, cobrança, insegurança com o corpo.", "Cada pessoa tem sensibilidades diferentes nos dois sistemas."], pr: "Faça a prática \"Aceleradores e freios\" e escolha um freio para tirar.", f: "dualcontrol" },
    { id: "responsivo", t: "Desejo espontâneo e responsivo", p: ["Rosemary Basson descreveu um ciclo em que o desejo pode surgir depois da intimidade começar, não antes. Emily Nagoski chama isso de desejo responsivo.", "Quem tem desejo mais responsivo não está com defeito; muitas vezes precisa de contexto, carinho e tempo para o desejo aparecer.", "Isso muda a pergunta de \"você está com vontade?\" para \"quer ver se a vontade aparece?\", sempre com liberdade de parar."], pr: "Conversem sobre como o desejo costuma aparecer para cada um.", f: "basson" },
    { id: "perel", t: "Segurança e mistério", p: ["Esther Perel descreve uma tensão: o amor busca segurança e proximidade, o desejo gosta de novidade e de alguma distância.", "Ela observa que muita gente sente desejo ao ver o par sendo admirado, confiante, envolvido em algo próprio.", "Cuidar da vida própria de cada um também alimenta o desejo do casal."], pr: "Cada um faz algo só seu nesta semana e conta ao outro depois.", f: "perel" },
    { id: "consentimento", t: "Consentimento é contínuo", p: ["Sim precisa ser livre, informado e pode ser retirado a qualquer momento, inclusive no meio.", "Talvez é não por enquanto. Silêncio não é sim. Ninguém deve nada ao outro na cama, nem depois de uma briga resolvida, nem em data especial.", "Nagoski insiste que prazer e segurança andam juntos: quem se sente livre para dizer não também se sente mais livre para dizer sim."], pr: "Combinem uma palavra para parar na hora, sem precisar explicar.", f: "nagoskiCT" }
  ]}
];

// Sim, talvez, não. O "não" nunca sai do aparelho de quem marcou.
const DESEJOS = [
  { id: "d01", t: "Massagem demorada com óleo" },
  { id: "d02", t: "Banho a dois" },
  { id: "d03", t: "Encontro surpresa planejado por um de nós" },
  { id: "d04", t: "Mensagens provocantes durante o dia" },
  { id: "d05", t: "Manhã sem pressa e sem despertador" },
  { id: "d06", t: "Toque sem objetivo, só pelo prazer de tocar" },
  { id: "d07", t: "Contar uma fantasia, sem compromisso de realizar" },
  { id: "d08", t: "Roupa especial para a noite" },
  { id: "d09", t: "Vendar os olhos" },
  { id: "d10", t: "Experimentar um brinquedo erótico" },
  { id: "d11", t: "Lugar diferente da casa" },
  { id: "d12", t: "Viagem curta só nós dois" },
  { id: "d13", t: "Dançar juntos em casa" },
  { id: "d14", t: "Dizer em voz alta o que está gostando" },
  { id: "d15", t: "Beijos longos, sem pressa de passar adiante" },
  { id: "d16", t: "Um de nós conduz, o outro só recebe" },
  { id: "d17", t: "Ler juntos um conto erótico" },
  { id: "d18", t: "Sexo marcado na agenda" },
  { id: "d19", t: "Luz acesa" },
  { id: "d20", t: "Banho de banheira ou ofurô" },
  { id: "d21", t: "Jogo de perguntas íntimas" },
  { id: "d22", t: "Fazer amor de manhã" },
  { id: "d23", t: "Fotografia sensual só para nós (e só se os dois quiserem guardar)" },
  { id: "d24", t: "Interpretar personagens combinados" }
];

// Ideias para apimentar, sempre combinadas e com saída livre.
const IDEIAS = [
  { t: "Noite do toque", passos: ["Uma hora reservada, celular fora do quarto.", "Primeiros 20 minutos só de toque, sem área genital (foco sensorial).", "Depois decidem juntos se querem seguir."], f: "masters" },
  { t: "Inventário do desejo", passos: ["Cada um lista três aceleradores e três freios.", "Mostrem só o que quiserem.", "Escolham um freio para tirar nesta semana."], f: "nagoski" },
  { t: "Encontro de novidade", passos: ["Saiam para algo que nenhum dos dois fez.", "Novidade e um pouco de adrenalina aproximam (Aron e colegas, 2000).", "O resto da noite fica em aberto."], f: "aron00" },
  { t: "Ver o outro de longe", passos: ["Vá ver o seu par fazendo algo em que ele é bom: trabalho, esporte, música.", "Diga depois o que viu e admirou.", "Perel descreve esse olhar de fora como combustível do desejo."], f: "perel" },
  { t: "Carta do que gosto", passos: ["Cada um escreve, em separado, três coisas que gosta e uma que gostaria de experimentar.", "Troquem as cartas e leiam em silêncio.", "Conversem só sobre o que os dois toparam."], f: "nagoskiCT" },
  { t: "Sexo marcado", passos: ["Escolham um dia e um horário na semana.", "Durante o dia, pequenos gestos de antecipação.", "Na hora, nada é obrigatório: o compromisso é com o encontro, não com um ato."], f: "nagoski" }
];


// Formas de carinho (inspiradas nas cinco linguagens de Chapman, usadas como preferência e não como rótulo).
const LINGUAGENS = {
  palavras: { nome: "Palavras", ic: "💬", d: "elogios, bilhetes, ouvir o que o outro sente por você" },
  tempo: { nome: "Tempo junto", ic: "⏳", d: "atenção inteira, conversa, programas a dois" },
  presentes: { nome: "Presentes", ic: "🎁", d: "lembranças, mimos, sinais de que o outro lembrou de você" },
  servico: { nome: "Gestos de cuidado", ic: "🧺", d: "o outro aliviar seu dia, resolver, cuidar" },
  toque: { nome: "Toque", ic: "🤗", d: "abraço, mão dada, cafuné, carinho físico" }
};
const TESTE = [
  ["palavras", "Ouvir \"tenho orgulho de você\"", "tempo", "Uma tarde inteira juntos, sem celular"],
  ["palavras", "Um bilhete carinhoso escondido na bolsa ou mochila", "presentes", "Uma lembrancinha trazida de uma viagem"],
  ["palavras", "Um elogio sincero na frente dos amigos", "servico", "Chegar em casa e ver a louça lavada"],
  ["palavras", "Ouvir \"eu te amo\" sem motivo", "toque", "Um abraço demorado na chegada"],
  ["tempo", "Uma caminhada só nós dois", "presentes", "Receber flores sem data especial"],
  ["tempo", "Uma conversa longa no jantar", "servico", "O outro resolver aquela pendência que eu vivia adiando"],
  ["tempo", "Fazer juntos uma coisa nova", "toque", "Ficar abraçados no sofá"],
  ["presentes", "Um presente que mostra que lembrou de algo que eu disse", "servico", "Cuidar de tudo num dia em que estou doente"],
  ["presentes", "Um mimo surpresa", "toque", "Um cafuné ou massagem nos ombros"],
  ["servico", "Preparar meu café da manhã", "toque", "Andar de mãos dadas"],
  ["palavras", "Uma mensagem carinhosa no meio do expediente", "presentes", "Meu doce preferido deixado na mesa"],
  ["tempo", "Uma noite planejada só para nós", "toque", "Dormir abraçados"]
];
// Presentes que vivem dentro do app (nada é comprado nem enviado por fora).
const PRESENTES = [
  { id: "buque", ic: "💐", t: "Buquê de flores", l: "presentes" },
  { id: "rosa", ic: "🌹", t: "Uma rosa", l: "presentes" },
  { id: "girassol", ic: "🌻", t: "Girassóis", l: "presentes" },
  { id: "chocolate", ic: "🍫", t: "Vale um chocolate", l: "presentes", vale: true },
  { id: "elogio", ic: "✨", t: "Elogio", l: "palavras" },
  { id: "carta", ic: "💌", t: "Carta", l: "palavras" },
  { id: "musica", ic: "🎵", t: "Uma música para você", l: "palavras" },
  { id: "encontro", ic: "🎟️", t: "Vale um encontro planejado por mim", l: "tempo", vale: true },
  { id: "caminhada", ic: "🚶", t: "Vale uma caminhada sem celular", l: "tempo", vale: true },
  { id: "cafe", ic: "☕", t: "Vale um café da manhã na cama", l: "servico", vale: true },
  { id: "louca", ic: "🧽", t: "Vale uma semana sem lavar louça", l: "servico", vale: true },
  { id: "folga", ic: "🛋️", t: "Vale uma tarde de folga, eu cuido de tudo", l: "servico", vale: true },
  { id: "massagem", ic: "💆", t: "Vale uma massagem", l: "toque", vale: true },
  { id: "abraco", ic: "🤗", t: "Vale um abraço de 20 segundos", l: "toque", vale: true },
  { id: "cafune", ic: "🫶", t: "Vale um cafuné sem hora para acabar", l: "toque", vale: true }
];
const ELOGIOS = [
  "Admiro o jeito como você cuida das pessoas.",
  "Hoje eu lembrei de você e sorri sozinho(a).",
  "Obrigado(a) por estar comigo nos dias difíceis.",
  "Você fica lindo(a) quando fala do que gosta.",
  "Tenho orgulho do quanto você se dedica.",
  "Com você a casa fica mais leve.",
  "Adoro sua risada.",
  "Eu escolheria você de novo.",
  "Você me faz querer ser uma pessoa melhor.",
  "Obrigado(a) por aquilo que você fez e que eu nem agradeci na hora."
];

return { LINGUAGENS, TESTE, PRESENTES, ELOGIOS, FONTES, TEMAS, PERIGO, AJUDA, PRATICAS, DICAS, LEMBRETES, TAREFAS, CATS, ESCOLA, DESEJOS, IDEIAS };
})();
