/* Conto do Dia: os textos de Thiago C Rodrigues, um por dia.
   inicio: o dia (AAAA-MM-DD, hora de Brasília) em que o primeiro texto da lista aparece; cada dia seguinte mostra o próximo.
   Quando a lista acaba, recomeça do primeiro.
   Cada texto: id (curto, sem espaço), titulo, livro (chave de LIVROS, ou vazio para texto fora dos livros),
   paragrafos (lista de parágrafos) e, se quiser, chamada (a frase que convida a continuar no livro),
   imagem (caminho da ilustração do conto) e video (clipe curto sem som, que só roda no dia do texto). */
window.CONTOS={
 inicio:"2026-12-25",
 livros:{
  "jardim-alma":{titulo:"No Jardim da Alma",url:"https://www.amazon.com.br/dp/B0F7HW4SPH"},
  "jardim-historia":{titulo:"No Jardim da História",url:"https://www.amazon.com.br/dp/B0FH5BBN74"},
  "jardim-filosofia":{titulo:"No Jardim da Filosofia",url:"https://www.amazon.com.br/dp/B0FR6HPW4N"},
  "efesto":{titulo:"Efesto: A Jornada do Caveira",url:"https://www.amazon.com.br/dp/B0HQF6G5LJ"},
  "guerra":{titulo:"A Guerra Invisível",url:"https://www.amazon.com.br/dp/B0FR6K6GX4"},
  "meditacoes":{titulo:"Meditações e Reflexões Espirituais",url:"https://www.amazon.com.br/dp/B0FXNFVYS2"}
 },
 textos:[
 {
  "id": "tempo-e-morte",
  "imagem": "/contos/arte/tempo-e-morte.jpg",
  "titulo": "O Tempo e a Morte",
  "livro": "jardim-alma",
  "paragrafos": [
   "O Tempo, depois de assistir por muitos e muitos anos à morte das pessoas, percebeu que, cada vez que alguém morria sem motivo, sem razão, ou até mesmo \"fora do tempo\", o seu valor diminuía de alguma forma. Naquele instante, numa ideia nada criativa para alguém como o Tempo, ele concluiu que, se as pessoas não podiam medir quanto tempo tinham, ele não podia ser calculado como um valor concreto. E, na incerteza de quanto tempo ainda restava, a tendência seria sempre apostar alto. Claro, sempre haveria quem vivesse como se não houvesse amanhã, sem considerar o tempo como uma variável. Mas a maioria teria esperança no amanhã, e no depois de amanhã, e assim por diante.",
   "Então ele resolveu propor um acordo à Morte. Se a Morte deixasse com ele as fatalidades da vida, se o Tempo fosse o único responsável por levar as pessoas desta vida, ele daria à Morte, em troca, o poder de viajar no tempo. Desde que ela não interferisse no curso natural das coisas. Assim, as pessoas viveriam contando com uma expectativa média de vida.",
   "Entusiasmada com a ideia de poder apreciar a vida em todo o seu esplendor, em vez da morte, a Morte aceitou o acordo. Ficou estabelecido: só o Tempo decidiria quando uma pessoa poderia partir.",
   "Muitos anos se passaram até o Tempo perceber o erro que tinha cometido. Agora, sem a Morte, em vez de valorizar o tempo que lhes restava, as pessoas deixaram de aproveitar a companhia umas das outras. Afinal, se a morte já não era um problema, haveria tempo de sobra para aproveitar o Tempo.",
   "Mais uma vez, o Tempo se viu obrigado a propor um acordo à Morte. Chamou-a e propôs que tudo voltasse a ser como antes."
  ],
  "chamada": "O que a Morte respondeu ao Tempo, você lê no livro."
 },
 {
  "id": "caverna-de-platao",
  "imagem": "/contos/arte/caverna-de-platao.jpg",
  "titulo": "A Caverna de Platão",
  "livro": "jardim-filosofia",
  "paragrafos": [
   "No século IV antes de Cristo, em Atenas, um homem caminhava entre pedras e pergaminhos, interrogando jovens, políticos e artesãos. Seu nome era Platão, discípulo de Sócrates e mestre de Aristóteles. Em A República, ele deixou para a humanidade uma das imagens mais poderosas da filosofia: o mito da caverna.",
   "Platão nos convida a imaginar prisioneiros acorrentados desde a infância numa caverna escura. De costas para a entrada, só conseguem ver a parede à sua frente. Atrás deles arde um fogo, e diante do fogo outros homens passam carregando objetos, cujas sombras se projetam nas pedras frias. Para aqueles prisioneiros, a realidade é feita de sombras, porque nunca viram a luz diretamente.",
   "Se um deles fosse libertado e levado para fora, seus olhos, ofuscados pela claridade, a princípio rejeitariam o brilho. Com o tempo, porém, passaria a ver as coisas como realmente são: primeiro as sombras, depois os reflexos na água e, por fim, as próprias estrelas e o sol. Se voltasse à caverna para contar aos outros o que viu, seria ridicularizado, talvez até condenado, porque os demais continuavam presos à ilusão.",
   "Para Platão, essa narrativa é uma metáfora do conhecimento. Os sentidos enganam, o mundo visível é só aparência, e apenas o intelecto voltado para o mundo das ideias pode alcançar a verdade. O filósofo seria aquele que ousa sair da caverna, contemplar a luz e voltar para libertar seus irmãos.",
   "É nesse ponto que a metáfora nos alcança."
  ],
  "chamada": "A reflexão continua no livro."
 },
 {
  "id": "diocleciano",
  "imagem": "/contos/arte/diocleciano.jpg",
  "titulo": "Diocleciano e a renúncia",
  "livro": "jardim-historia",
  "paragrafos": [
   "Numa época em que o Império Romano parecia desmoronar sob o peso das próprias glórias, surgiu Diocleciano, um soldado de origem modesta que, com astúcia e pulso firme, chegou ao trono do mundo. Seu governo foi marcado por reformas profundas: dividiu o império numa tetrarquia para administrá-lo melhor, reorganizou a moeda, perseguiu os cristãos, consolidou as fronteiras. Foi, em muitos sentidos, o último imperador a ter controle efetivo sobre o todo.",
   "O gesto mais surpreendente de Diocleciano, porém, não foi de conquista, e sim de recuo. Em 305 d.C., depois de duas décadas no poder, abdicou do trono por vontade própria. Recolheu-se a uma vila na Dalmácia, onde, segundo consta, passou os últimos anos cultivando repolhos em seus jardins.",
   "A cena parece quase absurda para a mentalidade de hoje: um homem que teve o mundo aos pés trocando o ouro dos salões do poder pela terra úmida dos canteiros. Um imperador que preferiu o silêncio do campo à eternidade do trono. Quando, anos depois, tentaram convencê-lo a voltar ao governo diante do caos que se instalava, ele teria respondido, com ironia e serenidade:",
   "\"Se vissem os repolhos que plantei com minhas próprias mãos, jamais me fariam essa proposta.\""
  ],
  "chamada": "A história continua no livro."
 },
 {
  "id": "efesto-pedra-sobre-pedra",
  "imagem": "/contos/arte/efesto-pedra-sobre-pedra.jpg",
  "titulo": "Pedra Sobre Pedra",
  "livro": "efesto",
  "paragrafos": [
   "A nossa história remonta à época da construção das pirâmides de Gizé, de Quéops a Quéfren, por volta de 2.560 a.C., com o nascimento do nosso personagem principal.",
   "Apesar das terras férteis às margens do Nilo, a região da vila, à beira do deserto, nunca teve o que se poderia chamar de solo fértil. O ar era seco, os dias quentes e as noites frias. O simples fato de nascer com vida já era considerado uma dádiva. Não foi diferente com o nosso personagem. Em meio ao tumulto e à miséria que marcavam aquele tempo e aquela região, Efesto nasceu.",
   "Naquele instante, a sua mãe mal conseguia distinguir uma contração forte de um mal-estar qualquer. As dificuldades terrenas a impediam de sentir, fosse a dor, fosse a alegria pelo nascimento do filho. O pai de Efesto não estava em casa. A mãe estava faminta; a sua pele já não se lembrava da sensação da água escorrendo pelo corpo. Mesmo assim, fez o que julgou necessário para receber o filho: pegou o pedaço de pano mais limpo que encontrou e se limpou minutos antes de dar à luz. O parto foi normal, com o auxílio de uma vizinha que já havia feito outros partos.",
   "O silêncio, como um apito agudo causado pela dor do parto, logo foi rompido pelo choro do filho. Efesto dava o seu primeiro suspiro em meio ao próprio choro. Como todos os que chegam à Terra, ainda não tinha consciência; agia só por instinto, e a fome já tomava conta do seu ser. Só no contato com o peito da mãe o choro encontrava paz."
  ],
  "chamada": "A jornada de Efesto continua no livro."
 },
 {
  "id": "icaro",
  "imagem": "/contos/arte/icaro.jpg",
  "titulo": "Ícaro e o Pertencimento",
  "livro": "jardim-alma",
  "paragrafos": [
   "As asas de cera vibraram, impulsionadas por uma força desconhecida, uma ânsia por algo mais. Ícaro, jovem e audaz, subiu acima do labirinto, acima das paredes que o aprisionavam, acima da familiaridade da terra firme. O vento açoitava seu rosto, o sol banhava sua pele, e uma sensação inebriante de liberdade percorreu todo o seu ser. Ele era um pássaro, um deus, um ser livre das amarras do mundo.",
   "A cada metro de subida, porém, outra sensação, sutil e insidiosa, começou a aparecer. O labirinto, antes símbolo de confinamento, agora parecia um lar distante. As vozes familiares, antes tão presentes, eram só ecos fracos perdidos na imensidão do céu. Os ritmos da vida cotidiana, os ciclos ancestrais que o ligavam à sua história, se desfaziam na distância.",
   "A liberdade, antes tão desejada, agora tinha o gosto amargo da solidão. Ícaro, numa busca inconsciente por pertencimento, se via isolado, um ponto solitário no azul infinito. O céu, antes símbolo de possibilidades ilimitadas, agora era um vácuo, um espaço sem raízes, sem laços, sem o calor da comunidade.",
   "O sol, antes um farol que o guiava para cima, agora derretia suas asas e corroía a ilusão de uma liberdade absoluta. A altura, antes um triunfo, virou ameaça. O medo, não da queda em si, mas da desconexão, de não pertencer, apertava o seu peito."
  ],
  "chamada": "Para onde a queda leva Ícaro, você descobre no livro."
 },
 {
  "id": "rio-de-heraclito",
  "imagem": "/contos/arte/rio-de-heraclito.jpg",
  "titulo": "O Rio de Heráclito",
  "livro": "jardim-filosofia",
  "paragrafos": [
   "Antes de Platão, por volta do século VI a.C., viveu em Éfeso um filósofo enigmático chamado Heráclito. Dele restaram fragmentos, frases curtas como labaredas que iluminam e queimam ao mesmo tempo. Uma delas atravessou os milênios: \"Ninguém entra duas vezes no mesmo rio, pois novas águas correm sobre ti.\"",
   "O rio é a metáfora da vida. Nada é fixo, tudo é fluxo. Heráclito via o mundo como movimento incessante, em que a mudança é a única coisa permanente. Quem busca uma estabilidade absoluta se engana, porque a essência da realidade é a transformação. Não há porto definitivo nem margem segura que dure para sempre: tudo o que existe é levado pelo curso das águas.",
   "Mas há algo ainda mais profundo nesse pensamento. A cada instante somos novos, e mesmo quando acreditamos ser os mesmos, já não somos. O rio que corre não é o mesmo, e nós também não. O futuro, tão temido ou tão esperado, não passa de uma projeção do presente, como uma imagem refletida na superfície instável da correnteza. É no agora, nesse ponto de encontro entre o que passou e o que ainda não chegou, que se decide o curso das águas. E o agora é sempre fugidio, sempre em mutação."
  ],
  "chamada": "A reflexão continua no livro."
 },
 {
  "id": "cavalo-de-nietzsche",
  "imagem": "/contos/arte/cavalo-de-nietzsche.jpg",
  "titulo": "O cavalo de Nietzsche",
  "livro": "jardim-historia",
  "paragrafos": [
   "Turim, 1889. Uma manhã fria. Friedrich Nietzsche, o filósofo das forças, da vontade e do além-do-homem, caminhava por uma rua qualquer da cidade. À sua frente, um cocheiro espancava um cavalo teimoso que se recusava a puxar a carruagem. O filósofo que por anos defendera enfrentar a vida com dentes e garras, que zombara da piedade e das fraquezas humanas, se lança de repente ao pescoço do animal. Abraça-o. Chora. Cai.",
   "A cena ficou gravada na história como o colapso de Nietzsche. Depois daquele gesto, ele silencia. Nunca mais voltaria a escrever. Os anos seguintes seriam vividos sob o manto da loucura.",
   "Muito se escreveu sobre aquele momento. Uns dizem que o cavalo foi apenas um pretexto, a gota num cálice havia muito cheio. Outros veem ali a revelação de uma sensibilidade radical, escondida sob camadas de retórica feroz. Mas talvez a imagem mais poderosa da história esteja no que ela não diz abertamente: o rompimento de um limite.",
   "Nietzsche, que por décadas tensionou a própria mente até as fronteiras da lucidez, que mergulhou nas sombras do niilismo e tentou reencontrar a luz por conta própria, sucumbe. Não a um argumento, nem a uma ideia, mas a um gesto. Um ato de violência contra um ser indefeso. Um instante de excesso que espelhou todos os excessos que ele mesmo suportou por anos."
  ],
  "chamada": "O que aquela cena revela está no livro."
 },
 {
  "id": "guerra-corpo-sem-alma",
  "imagem": "/contos/arte/guerra-corpo-sem-alma.jpg",
  "titulo": "O Corpo sem Alma",
  "livro": "guerra",
  "paragrafos": [
   "O primeiro chamado chegou pouco depois das três da manhã.",
   "A cidade dormia sob um silêncio espesso, como se o próprio ar evitasse se mover. Era um bairro esquecido, longe do centro, onde as casas de tijolo aparente e os muros descascados lembravam um tempo em que a vida corria devagar. Ali, nada parecia urgente. Mas naquela noite algo tinha interrompido o ritmo antigo do lugar.",
   "A viatura já estava parada diante da casa, os faróis lançando manchas de luz sobre a calçada irregular. Um pequeno grupo de curiosos se juntava a certa distância, enrolado em cobertores, cochichando sem saber direito por que tinha sido acordado. Para eles, seria só mais uma morte inesperada numa cidade que já vira tantas.",
   "Para a Ordem do Véu, nada era comum.",
   "A investigadora passou por baixo da fita amarela que isolava a cena. Os passos eram firmes, mas os olhos já sondavam o lugar com uma atenção que ia além do visível. Ao subir os dois degraus da varanda, sentiu um arrepio na pele: a atmosfera estava estranha, rarefeita, como se o ambiente tivesse perdido densidade.",
   "O policial de guarda à porta só acenou, aliviado.",
   "\"Está tudo pronto lá dentro\", disse. A voz denunciava o desconforto. Ele já tinha visto corpos antes, mas não como aquele."
  ],
  "chamada": "A guerra invisível continua no livro."
 }
]
};
