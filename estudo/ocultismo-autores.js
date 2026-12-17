// Ocultismo: os quinze autores. Só pontos pacíficos e ensinamentos gerais, cada um atribuído à obra ou ao autor.
// Para cada um: quem foi, o que ensinou (nas palavras da própria obra, em paráfrase), o que se diz e o que se documenta, e as fontes.
(function(){
const F={
 copenhaver:"COPENHAVER, Brian P. (trad.). Hermetica: the Greek Corpus Hermeticum and the Latin Asclepius. Cambridge: Cambridge University Press, 1992.",
 ficino:"FICINO, Marsilio (trad.). Pimander, tradução latina do Corpus Hermeticum, concluída em 1463.",
 casaubon:"CASAUBON, Isaac. De rebus sacris et ecclesiasticis exercitationes XVI. Londres, 1614.",
 agrippa:"AGRIPPA, Heinrich Cornelius. De occulta philosophia libri tres. Colônia, 1533 (livro I, mundo elemental; II, celeste; III, intelectual).",
 vanitate:"AGRIPPA, Heinrich Cornelius. De incertitudine et vanitate scientiarum. Antuérpia, 1530.",
 weyer:"WEYER, Johann. De praestigiis daemonum. Basileia, 1563 (Weyer, aluno de Agrippa, conta que o cão do mestre era só um cão).",
 sudhoff:"PARACELSUS. Sämtliche Werke, I. Abteilung: medizinische, naturwissenschaftliche und philosophische Schriften. Ed. Karl Sudhoff. Munique e Berlim, 1922 a 1933. 14 v.",
 defensiones:"PARACELSUS. Septem Defensiones, 1538, terceira defesa (a dose faz o veneno). Em Sämtliche Werke, ed. Sudhoff, v. 11.",
 nymphis:"PARACELSUS. Liber de nymphis, sylphis, pygmaeis et salamandris et de caeteris spiritibus. Publicado postumamente em 1566.",
 webster:"WEBSTER, Charles. Paracelsus: medicine, magic and mission at the end of time. New Haven: Yale University Press, 2008.",
 monas:"DEE, John. Monas Hieroglyphica. Antuérpia: Willem Silvius, 1564 (24 teoremas sobre um único sinal).",
 preface:"DEE, John. Mathematicall Praeface, em EUCLIDES, The Elements of Geometrie, trad. Henry Billingsley. Londres: John Daye, 1570.",
 relation:"CASAUBON, Meric (ed.). A True & Faithful Relation of What passed for many Yeers between Dr. John Dee and some Spirits. Londres, 1659.",
 laycock:"LAYCOCK, Donald C. The Complete Enochian Dictionary. Londres: Askin, 1978.",
 levi:"LÉVI, Éliphas. Dogme et rituel de la haute magie. Paris, 1854 (Dogme) e 1856 (Rituel); trad. A. E. Waite, Transcendental Magic, 1896.",
 sd:"BLAVATSKY, H. P. The Secret Doctrine. Londres: The Theosophical Publishing Company, 1888. 2 v. Proêmio, v. 1, p. 14 a 17 (as três proposições).",
 sociedade:"SOCIEDADE TEOSÓFICA. Fundada em Nova York, 17 nov. 1875; sede em Adyar, Índia, a partir de c. 1880. Os três objetivos, no texto em uso pela sociedade.",
 hodgson:"HODGSON, Richard et al. Report of the Committee appointed to investigate phenomena connected with the Theosophical Society. Proceedings of the Society for Psychical Research, v. 3, p. 201 a 400, 1885.",
 harrison:"HARRISON, Vernon. H. P. Blavatsky and the SPR: an examination of the Hodgson Report of 1885. Pasadena: Theosophical University Press, 1997.",
 unveiled:"MATHERS, S. L. MacGregor (trad.). The Kabbalah Unveiled. Londres: George Redway, 1887 (partes da Kabbala Denudata de Knorr von Rosenroth).",
 abramelin:"MATHERS, S. L. MacGregor (trad.). The Book of the Sacred Magic of Abramelin the Mage. Londres: John M. Watkins, 1898.",
 gd:"Hermetic Order of the Golden Dawn: templo Isis-Urania, Londres, 1888; fundadores W. R. Woodman, W. W. Westcott e S. L. MacGregor Mathers. Ver REGARDIE, The Golden Dawn, 1937 a 1940.",
 papus:"PAPUS (Gérard Encausse). Le Tarot des Bohémiens. Paris: Georges Carré, 1889.",
 traite:"PAPUS (Gérard Encausse). Traité méthodique de science occulte. Paris: Georges Carré, 1891.",
 dummett:"DUMMETT, Michael. The Game of Tarot: from Ferrara to Salt Lake City. Londres: Duckworth, 1980.",
 waite:"WAITE, A. E.; SMITH, Pamela Colman. Baralho Rider. Londres: William Rider & Son, 1909; WAITE, A. E. The Pictorial Key to the Tarot. Londres: Rider, 1911.",
 al:"CROWLEY, Aleister. Liber AL vel Legis (O Livro da Lei). Cairo, 8 a 10 de abril de 1904 (I:3; I:40).",
 magick:"CROWLEY, Aleister. Magick in Theory and Practice. Paris: Lecram Press, 1929, Introdução (definição de magick).",
 mq:"FORTUNE, Dion. The Mystical Qabalah. Londres: Williams and Norgate, 1935.",
 psd:"FORTUNE, Dion. Psychic Self-Defence. Londres: Rider, 1930.",
 pleasure:"SPARE, Austin Osman. The Book of Pleasure (Self-Love): the psychology of ecstasy. Londres: edição do autor, 1913 (capítulo sobre os sigilos).",
 carroll:"CARROLL, Peter J. Liber Null. Edição do autor, 1978 (a magia do caos toma Spare como referência).",
 regardie:"REGARDIE, Israel. The Golden Dawn: an account of the teachings, rites and ceremonies of the Order of the Golden Dawn. Chicago: Aries Press, 1937 a 1940. 4 v.",
 pilar:"REGARDIE, Israel. The Middle Pillar. Chicago: Aries Press, 1938.",
 hall:"HALL, Manly P. The Secret Teachings of All Ages: an encyclopedic outline of Masonic, Hermetic, Qabbalistic and Rosicrucian symbolical philosophy. San Francisco: H. S. Crocker, 1928.",
 prs:"PHILOSOPHICAL RESEARCH SOCIETY. Fundada por Manly P. Hall em Los Angeles, 1934.",
 gardner:"GARDNER, Gerald B. Witchcraft Today. Londres: Rider, 1954 (introdução de Margaret Murray).",
 murray:"MURRAY, Margaret A. The Witch-Cult in Western Europe. Oxford: Clarendon Press, 1921.",
 hutton:"HUTTON, Ronald. The Triumph of the Moon: a history of modern pagan witchcraft. Oxford: Oxford University Press, 1999."
};
const AUT=[
 {id:"hermes",n:"Hermes Trismegisto",d:"figura lendária",nasc:null,morte:null,era:0,sig:"☿",
  quem:"O três vezes grande: nome dado à fusão do deus grego Hermes com o egípcio Thoth. Não é uma pessoa documentada. A ele se atribuíram os tratados gregos do Corpus Hermeticum e a Tábua de Esmeralda.",
  obra:"Corpus Hermeticum (tratados gregos) e Asclépio (latim); Tábua de Esmeralda, conhecida primeiro em árabe e depois em latim.",
  ens:[["Poimandres, tratado I do Corpus Hermeticum","A mente divina mostra a criação do cosmo e o caminho da alma de volta à sua origem."],
   ["Tábua de Esmeralda","O que está embaixo é como o que está em cima: o mundo de baixo e o de cima se correspondem."],
   ["Corpus Hermeticum, no conjunto","Conhecer a si mesmo e conhecer Deus andam juntos: a gnose, o conhecimento que transforma quem conhece."]],
  mito:["Um sábio egípcio do tempo de Moisés escreveu esses livros.","Em 1614, Casaubon mostrou pela língua grega que os tratados são da época helenística, depois de Platão. A datação aceita hoje fica entre os séculos I e III da nossa era."],
  ref:["copenhaver","ficino","casaubon"]},
 {id:"agrippa",n:"Heinrich Cornelius Agrippa",d:"1486 a 1535",nasc:1486,morte:1535,era:0,sig:"✶",
  quem:"Médico, jurista e soldado nascido em Colônia, morto em Grenoble. Escreveu ainda jovem, por volta de 1510, a primeira redação do livro que organizou a magia do Renascimento.",
  obra:"De occulta philosophia libri tres, Colônia, 1533.",
  ens:[["De occulta philosophia","O cosmo tem três mundos: o elemental (pedras, plantas, animais), o celeste (os astros) e o intelectual (os nomes divinos, os anjos, a cabala)."],
   ["De occulta philosophia, livro I","Cada coisa tem virtudes ocultas que descem do mundo de cima; a magia natural estuda essas ligações."],
   ["De incertitudine et vanitate scientiarum (1530)","O mesmo Agrippa escreveu um livro cético que critica todas as ciências do seu tempo, a magia inclusive."]],
  mito:["Agrippa andava com um demônio em forma de cão preto.","Johann Weyer, seu aluno, escreveu em 1563 que o cão, chamado Monsieur, era só um cão de estimação."],
  ref:["agrippa","vanitate","weyer"]},
 {id:"paracelso",n:"Paracelso",d:"1493 a 1541",nasc:1493,morte:1541,era:0,sig:"🜍",
  quem:"Theophrastus von Hohenheim, médico suíço nascido em Einsiedeln e morto em Salzburgo. Ensinou em Basileia em 1527, escreveu em alemão e não só em latim, e levou a química para dentro da medicina.",
  obra:"Escritos reunidos em Sämtliche Werke, ed. Karl Sudhoff, 14 v., 1922 a 1933.",
  ens:[["Escritos de Paracelso","Toda matéria tem três princípios, a tria prima: o enxofre (o que arde), o mercúrio (o que se volatiliza) e o sal (o que fica)."],
   ["Septem Defensiones (1538), terceira defesa","Tudo é veneno e nada é sem veneno; só a dose faz com que uma coisa não seja veneno."],
   ["Liber de nymphis (publicado em 1566)","Há seres próprios de cada elemento: ninfas na água, silfos no ar, pigmeus na terra e salamandras no fogo."]],
  mito:["Paracelso guardava um demônio no punho da espada.","Webster (2008) mostra um médico e reformador religioso do seu tempo; a lenda da espada é posterior e não tem documento dele."],
  ref:["sudhoff","defensiones","nymphis","webster"]},
 {id:"dee",n:"John Dee",d:"1527 a 1608 ou 1609",nasc:1527,morte:1609,era:0,sig:"⚳",
  quem:"Matemático, astrólogo e conselheiro da corte de Elizabeth I, nascido em Londres. Montou em Mortlake uma das maiores bibliotecas da Inglaterra. De 1582 em diante, registrou sessões com Edward Kelley, que via espíritos numa pedra.",
  obra:"Monas Hieroglyphica, Antuérpia, 1564; Mathematicall Praeface, Londres, 1570.",
  ens:[["Monas Hieroglyphica (1564)","Um único sinal, feito da Lua, do Sol, da cruz dos elementos e do fogo, resume a unidade do cosmo em 24 teoremas."],
   ["Mathematicall Praeface (1570)","O número e a medida são a base das outras artes, da navegação à arquitetura."],
   ["Diários publicados em 1659","Nas sessões com Kelley, Dee registrou uma língua que chamou de angélica, a enoquiana, depois usada pela Golden Dawn."]],
  mito:["O enoquiano é a língua dos anjos, sem nada de humano.","O linguista Donald Laycock (1978) estudou o vocabulário e mostrou uma gramática muito próxima do inglês."],
  ref:["monas","preface","relation","laycock"]},
 {id:"levi",n:"Éliphas Lévi",d:"1810 a 1875",nasc:1810,morte:1875,era:1,sig:"✡",
  quem:"Alphonse-Louis Constant, nascido e morto em Paris. Foi seminarista e escritor socialista antes de adotar o nome hebraizado com que assinou os livros de magia.",
  obra:"Dogme et rituel de la haute magie, Paris, 1854 e 1856.",
  ens:[["Dogme et rituel","Existe uma luz astral, um grande agente que liga todas as coisas e que a vontade treinada pode dirigir."],
   ["Dogme et rituel","A lei do equilíbrio: a força nasce da harmonia dos contrários."],
   ["Dogme et rituel","Os 22 arcanos maiores do tarô correspondem às 22 letras hebraicas; cada volume tem 22 capítulos em paralelo com eles."]],
  mito:["O Baphomet desenhado por Lévi é um demônio que ele adorava.","No Rituel (1856), Lévi apresenta a figura como símbolo do equilíbrio dos opostos: os braços trazem escritos solve e coagula."],
  ref:["levi"]},
 {id:"blavatsky",n:"Helena Blavatsky",d:"1831 a 1891",nasc:1831,morte:1891,era:1,sig:"✺",
  quem:"Nascida em Ekaterinoslav, no Império Russo, morta em Londres. Fundou com Henry Steel Olcott e William Quan Judge a Sociedade Teosófica, em Nova York, em 1875.",
  obra:"Isis Unveiled, 1877; The Secret Doctrine, Londres, 1888.",
  ens:[["Sociedade Teosófica, primeiro objetivo","Formar um núcleo de fraternidade universal, sem distinção de raça, credo, sexo, casta ou cor."],
   ["The Secret Doctrine, Proêmio","Há um princípio único, eterno e sem limites, do qual tudo procede."],
   ["The Secret Doctrine, Proêmio","O universo segue uma lei de ciclos, e todas as almas são uma só com a Alma Universal."]],
  mito:["Já se provou que Blavatsky era uma fraude.","O relatório Hodgson (1885) concluiu por fraude nos fenômenos; em 1997, Vernon Harrison, da mesma sociedade, apontou falhas graves nesse relatório. A obra escrita é outra questão e se estuda pelo que diz."],
  ref:["sociedade","sd","hodgson","harrison"]},
 {id:"mathers",n:"S. L. MacGregor Mathers",d:"1854 a 1918",nasc:1854,morte:1918,era:1,sig:"⚜",
  quem:"Samuel Liddell Mathers, nascido em Londres e morto em Paris. Um dos três fundadores da Golden Dawn, em 1888, e quem escreveu a maior parte dos seus rituais. Acrescentou ao nome o MacGregor, dizendo ter ascendência escocesa.",
  obra:"The Kabbalah Unveiled, Londres, 1887; The Sacred Magic of Abramelin the Mage, Londres, 1898.",
  ens:[["Rituais da Golden Dawn","Os graus da ordem sobem pela Árvore da Vida, de Malkuth a Tiphareth, unindo cabala, tarô, astrologia e magia cerimonial num só sistema."],
   ["The Kabbalah Unveiled (1887)","Traduziu para o inglês partes do Zohar a partir do latim da Kabbala Denudata, e tornou a cabala acessível a quem não lia hebraico."],
   ["Abramelin (1898)","A meta do trabalho mágico é o conhecimento e a conversação do Santo Anjo Guardião."]],
  mito:["Mathers recebia ordens de Chefes Secretos sobre-humanos.","É o que ele afirmava. O que se documenta é a crise de 1900, quando os membros de Londres romperam com ele."],
  ref:["gd","unveiled","abramelin"]},
 {id:"papus",n:"Papus",d:"1865 a 1916",nasc:1865,morte:1916,era:1,sig:"✚",
  quem:"Gérard Encausse, nascido na Corunha, na Espanha, e morto em Paris. Médico, grande divulgador do ocultismo francês e fundador, com Augustin Chaboseau, da Ordem Martinista, em 1891.",
  obra:"Le Tarot des Bohémiens, Paris, 1889; Traité méthodique de science occulte, Paris, 1891.",
  ens:[["Le Tarot des Bohémiens (1889)","O tarô inteiro se organiza pelo nome divino de quatro letras, Yod He Vau He, que se repete em ciclos pelas cartas."],
   ["tratados de Papus","O ocultismo é uma ciência da analogia: o ser humano e o universo se explicam um pelo outro."],
   ["Ordem Martinista","O caminho interior pela reintegração do ser humano, na linha de Martinès de Pasqually e de Louis-Claude de Saint-Martin."]],
  mito:["O tarô veio do Egito pelas mãos dos ciganos, os boêmios do título.","Os baralhos mais antigos que restam são da Itália do século XV. Michael Dummett (1980) reconstituiu essa história a partir das cartas e dos documentos de jogo."],
  ref:["papus","traite","dummett"]},
 {id:"waite",n:"Arthur Edward Waite",d:"1857 a 1942",nasc:1857,morte:1942,era:1,sig:"☩",
  quem:"Nascido em Brooklyn, criado em Londres. Membro da Golden Dawn, historiador das ordens secretas e tradutor de Lévi para o inglês (1896).",
  obra:"Baralho Rider, 1909, com Pamela Colman Smith; The Pictorial Key to the Tarot, 1911.",
  ens:[["The Pictorial Key to the Tarot","O tarô verdadeiro é simbolismo: as cartas falam pela imagem, e todas as 78 receberam cenas, também os arcanos menores."],
   ["Baralho Rider (1909)","A Força passa a ser o 8 e a Justiça o 11, para seguir as correspondências de Leão e Libra."],
   ["Obra de Waite","O caminho que ele defende é místico: a união com o divino vale mais que os poderes mágicos."]],
  mito:["O baralho Rider-Waite foi desenhado por Waite.","As 78 cartas foram desenhadas por Pamela Colman Smith, a partir das indicações dele; por isso muitos dizem hoje Smith-Waite."],
  ref:["waite","levi"]},
 {id:"crowley",n:"Aleister Crowley",d:"1875 a 1947",nasc:1875,morte:1947,era:2,sig:"☉",
  quem:"Nascido em Leamington, morto em Hastings. Passou pela Golden Dawn, rompeu com ela e criou Thelema a partir do Livro da Lei, que disse ter recebido de um ser chamado Aiwass, no Cairo, em 1904.",
  obra:"Liber AL vel Legis, 1904; Magick in Theory and Practice, Paris, 1929.",
  ens:[["Liber AL, I:3","Todo homem e toda mulher é uma estrela."],
   ["Liber AL, I:40","Faze o que tu queres há de ser tudo da Lei: cada pessoa deve achar e seguir a sua vontade verdadeira, que não é capricho."],
   ["Magick in Theory and Practice (1929)","Magick é a ciência e a arte de causar mudança de acordo com a vontade."]],
  mito:["Crowley era satanista e o homem mais perverso do mundo.","O apelido veio da imprensa sensacionalista britânica dos anos 1920. Thelema não cultua Satanás; os textos de Crowley falam de vontade, de Nuit e de Hadit."],
  ref:["al","magick"]},
 {id:"fortune",n:"Dion Fortune",d:"1890 a 1946",nasc:1890,morte:1946,era:2,sig:"☾",
  quem:"Violet Mary Firth, nascida em Llandudno, no País de Gales, e morta em Londres. Iniciada em 1919 numa herdeira da Golden Dawn, fundou nos anos 1920 a Fraternidade da Luz Interior. Escreveu também romances de ocultismo.",
  obra:"Psychic Self-Defence, 1930; The Mystical Qabalah, Londres, 1935.",
  ens:[["The Mystical Qabalah (1935)","A Árvore da Vida é um mapa da consciência para meditar: cada esfera é um estado que se pode conhecer por dentro."],
   ["The Mystical Qabalah","A cabala ocidental é viva e prática, não só tema de erudição."]],
  mito:["Dion Fortune é um nome mágico secreto.","É um pseudônimo tirado do lema da família Firth, Deo, non fortuna: por Deus, não pela sorte."],
  ref:["mq","psd"]},
 {id:"spare",n:"Austin Osman Spare",d:"1886 a 1956",nasc:1886,morte:1956,era:2,sig:"✳",
  quem:"Pintor e desenhista nascido e morto em Londres. Esteve por pouco tempo na ordem de Crowley e seguiu caminho próprio, sem ordem e sem graus.",
  obra:"The Book of Pleasure (Self-Love), Londres, 1913.",
  ens:[["The Book of Pleasure (1913)","O sigilo: escreva o desejo numa frase, tire as letras repetidas, junte o resto num desenho e depois esqueça o que ele quer dizer."],
   ["The Book of Pleasure","O desejo age melhor quando sai da mente consciente; por isso o sigilo é esquecido de propósito."]],
  mito:["Spare inventou a magia do caos.","A magia do caos surgiu na Inglaterra nos anos 1970, com autores como Peter Carroll (Liber Null, 1978), que tomaram Spare por referência."],
  ref:["pleasure","carroll"]},
 {id:"regardie",n:"Israel Regardie",d:"1907 a 1985",nasc:1907,morte:1985,era:2,sig:"⚕",
  quem:"Nascido em Londres, criado nos Estados Unidos, morto em Sedona. Foi secretário de Crowley a partir de 1928 e, mais tarde, terapeuta.",
  obra:"The Golden Dawn, Chicago, 1937 a 1940, 4 v.; The Middle Pillar, 1938.",
  ens:[["The Golden Dawn (1937 a 1940)","Publicou os rituais e as lições da ordem para que não se perdessem."],
   ["The Middle Pillar (1938)","O exercício do Pilar do Meio: visualizar e entoar os nomes das esferas centrais da Árvore, do alto da cabeça aos pés."],
   ["The Middle Pillar","A magia e a psicologia se iluminam uma à outra; a prática pede equilíbrio emocional."]],
  mito:["Regardie traiu um segredo sagrado.","Na introdução, ele explica que publicou porque a ordem estava se desfazendo e o material corria o risco de sumir."],
  ref:["regardie","pilar"]},
 {id:"hall",n:"Manly P. Hall",d:"1901 a 1990",nasc:1901,morte:1990,era:2,sig:"◈",
  quem:"Nascido em Peterborough, no Canadá, morto em Los Angeles. Publicou aos 27 anos a enciclopédia ilustrada que o tornou conhecido e fundou em 1934 a Philosophical Research Society.",
  obra:"The Secret Teachings of All Ages, San Francisco, 1928.",
  ens:[["The Secret Teachings of All Ages","As tradições antigas guardam, sob símbolos diferentes, uma mesma sabedoria filosófica."],
   ["The Secret Teachings of All Ages","Os símbolos são uma linguagem; estudá-los é ler a filosofia escondida nos mitos, na maçonaria, na cabala e na alquimia."],
   ["Philosophical Research Society (1934)","Uma escola e biblioteca para estudar filosofia, religião comparada e psicologia sem filiação a credo."]],
  mito:["Hall escreveu o livro como alto grau da maçonaria.","Ele só foi iniciado na maçonaria em 1954, mais de 25 anos depois do livro."],
  ref:["hall","prs"]},
 {id:"gardner",n:"Gerald Gardner",d:"1884 a 1964",nasc:1884,morte:1964,era:2,sig:"☽",
  quem:"Funcionário colonial inglês na Ásia, nascido em Blundellsands e morto no mar, na volta de uma viagem ao Líbano. Tornou pública a Wicca, que chamou de bruxaria.",
  obra:"Witchcraft Today, Londres, 1954, com introdução de Margaret Murray.",
  ens:[["Witchcraft Today (1954)","A bruxaria é uma religião da natureza, com uma Deusa e um Deus, celebrada em pequenos grupos, os covens."],
   ["Witchcraft Today","O culto se organiza pelo ciclo do ano: as estações, a Lua e as festas."],
   ["Witchcraft Today","Gardner diz ter sido iniciado em 1939 num coven da New Forest, na Inglaterra."]],
  mito:["A Wicca é a religião contínua das bruxas desde a Antiguidade.","A ideia vem de Margaret Murray (1921). Ronald Hutton (1999) mostra que a Wicca se formou no século XX, reunindo folclore, rituais da Golden Dawn e textos de Crowley."],
  ref:["gardner","murray","hutton"]}
];
AUT.sort((x,y)=>(x.nasc||0)-(y.nasc||0));
const ERAS=["Antiguidade e Renascimento","Século XIX","Século XX"];
const css=`
.au-eras{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px auto 10px}
.au-eras button{cursor:pointer;font:inherit;font-size:13.5px;color:var(--ouro-claro);background:rgba(8,6,22,.55);border:1px solid rgba(217,180,90,.4);border-radius:16px;padding:6px 12px}
.au-eras button.on{background:rgba(217,180,90,.25);border-color:var(--ouro)}
.au-linha{position:relative;width:100%;box-sizing:border-box;max-width:560px;margin:6px auto 14px;padding:10px 12px 6px;border-radius:12px;background:rgba(8,6,22,.62);border:1px solid rgba(217,180,90,.25)}
.au-intro{width:100%;box-sizing:border-box;max-width:560px;margin:0 auto 10px;padding:10px 13px;border-radius:12px;background:rgba(8,6,22,.6);font-size:14.5px;line-height:1.5;color:var(--pergaminho);text-align:center}
.au-linha .eixo{display:flex;justify-content:space-between;font-size:11px;color:var(--pergaminho-fosco);margin-top:4px}
.au-faixa{position:relative;height:13px;margin:3px 0;cursor:pointer}
.au-faixa i{position:absolute;top:2px;height:9px;border-radius:5px;background:linear-gradient(90deg,rgba(217,180,90,.5),rgba(240,213,138,.85));box-shadow:0 0 8px rgba(240,213,138,.3)}
.au-faixa span{position:absolute;top:-1px;font-size:10.5px;white-space:nowrap;color:var(--pergaminho);opacity:.85}
.au-faixa.on i{background:#fff6dc;box-shadow:0 0 12px rgba(255,246,220,.7)}
.au-lista{width:100%;box-sizing:border-box;max-width:560px;margin:0 auto;display:grid;gap:8px}
.au-card{cursor:pointer;display:flex;gap:12px;align-items:center;padding:11px 13px;border-radius:13px;background:rgba(8,6,22,.6);border:1px solid rgba(217,180,90,.32);transition:border-color .15s,transform .15s}
.au-card:hover{border-color:var(--ouro);transform:translateY(-1px)}
.au-card .sg{flex:0 0 38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;color:var(--ouro-claro);border:1px solid rgba(217,180,90,.5)}
.au-card h3{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:15.5px;color:var(--ouro-claro);margin:0}
.au-card .dd{font-size:12.5px;color:var(--pergaminho-fosco)}
.au-card.visto{border-color:rgba(205,170,255,.6)}
.au-det{width:100%;box-sizing:border-box;max-width:560px;margin:0 auto;padding:14px 15px;border-radius:14px;background:rgba(8,6,22,.66);border:1px solid rgba(217,180,90,.4);animation:auSurge .35s ease}
@keyframes auSurge{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.au-det h2{font-family:'Cinzel',Georgia,serif;font-weight:400;font-size:20px;color:var(--ouro-claro);margin:0 0 2px}
.au-det .dd{font-size:13px;color:var(--pergaminho-fosco);margin-bottom:10px}
.au-det h4{font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--ouro);margin:14px 0 6px}
.au-det p{font-size:15px;line-height:1.55;margin:0 0 6px}
.au-ens{border-left:2px solid rgba(217,180,90,.45);padding:2px 0 2px 10px;margin:0 0 9px}
.au-ens .de{font-size:12px;color:var(--ouro);opacity:.9;font-style:italic}
.au-mito{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.au-mito div{padding:9px 10px;border-radius:10px;font-size:14px;line-height:1.45}
.au-mito .diz{background:rgba(154,122,217,.14);border:1px dashed rgba(205,170,255,.5)}
.au-mito .doc{background:rgba(217,180,90,.12);border:1px solid rgba(217,180,90,.45)}
.au-mito b{display:block;font-size:11px;letter-spacing:.07em;text-transform:uppercase;margin-bottom:3px;color:var(--ouro-claro)}
.au-mito .doc{display:none}.au-mito.aberto .doc{display:block}
.au-revela{cursor:pointer;font:inherit;font-size:13px;color:var(--ouro-claro);background:none;border:1px solid rgba(217,180,90,.45);border-radius:14px;padding:5px 12px;margin-top:6px}
.au-refs{font-size:12px;color:var(--pergaminho-fosco);line-height:1.45;margin:0;padding-left:16px}
.au-nav{display:flex;justify-content:space-between;width:100%;max-width:560px;margin:12px auto 0}
.au-nav button{cursor:pointer;font:inherit;font-size:14px;color:var(--ouro-claro);background:rgba(8,6,22,.55);border:1px solid rgba(217,180,90,.4);border-radius:16px;padding:7px 14px}
.au-nav button:disabled{opacity:.3;cursor:default}
@media (max-width:520px){.au-mito{grid-template-columns:1fr}}
`;
let cssPosto=false;
function poeCss(){if(cssPosto)return;cssPosto=true;const s=document.createElement("style");s.textContent=css;document.head.appendChild(s);}
const KV="ocultismo.autores.v1";
function vistos(){try{return JSON.parse(localStorage.getItem(KV)||"{}")||{};}catch(e){return {};}}
function marca(id){const v=vistos();v[id]=1;try{localStorage.setItem(KV,JSON.stringify(v));}catch(e){}}
const A0=1450,A1=2000;
function linha(sel){
 const com=AUT.filter(a=>a.nasc&&(S.auEra==null||a.era===S.auEra));
 return `<div class="au-linha" aria-label="Linha do tempo dos autores">${com.map(a=>{const l=(a.nasc-A0)/(A1-A0)*100,w=(a.morte-a.nasc)/(A1-A0)*100,esq=l>60;
  return `<div class="au-faixa${sel===a.id?" on":""}" data-id="${a.id}" title="${esc(a.n)}"><i style="left:${l}%;width:${w}%"></i><span style="${esq?"right:"+(100-l+1)+"%":"left:"+(l+w+1)+"%"}">${esc(a.n.split(" ").slice(-1)[0])}</span></div>`;}).join("")}
  <div class="eixo"><span>1450</span><span>1600</span><span>1750</span><span>1900</span><span>2000</span></div></div>`;
}
function renderAutores(){
 poeCss();setBg(ARTE);
 const i=S.autor==null?-1:AUT.findIndex(a=>a.id===S.autor);
 const top=`<div class="topbar"><span class="voltar" id="volta">‹ voltar</span><span></span></div>`;
 if(i<0){
  const v=vistos(),lista=AUT.filter(a=>S.auEra==null||a.era===S.auEra);
  app.innerHTML=cab("Os quinze autores")+top+
  `<p class="au-intro">De Hermes a Gardner, só o que é ponto pacífico: quem foi, o que ensinou segundo a própria obra, e o que é lenda e o que se documenta. ${Object.keys(v).length} de ${AUT.length} vistos.</p>
   <div class="au-eras"><button data-e="" class="${S.auEra==null?"on":""}">Todos</button>${ERAS.map((e,k)=>`<button data-e="${k}" class="${S.auEra===k?"on":""}">${e}</button>`).join("")}</div>
   ${linha(null)}
   <div class="au-lista">${lista.map(a=>`<div class="au-card${v[a.id]?" visto":""}" data-id="${a.id}" role="button" tabindex="0"><div class="sg">${a.sig}</div><div><h3>${esc(a.n)}</h3><div class="dd">${esc(a.d)} · ${esc(ERAS[a.era])}</div></div></div>`).join("")}</div>
   <div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
  document.getElementById("volta").onclick=()=>history.back();
  app.querySelectorAll(".au-eras button").forEach(b=>b.onclick=()=>{S.auEra=b.dataset.e===""?null:+b.dataset.e;renderAutores();});
  app.querySelectorAll("[data-id]").forEach(c=>{const abre=()=>{S.autor=c.dataset.id;render();};c.onclick=abre;c.onkeydown=e=>{if(e.key==="Enter")abre();};});
  return;
 }
 const a=AUT[i];marca(a.id);
 app.innerHTML=cab("Os quinze autores")+top+linha(a.id)+
 `<div class="au-det"><h2>${a.sig} ${esc(a.n)}</h2><div class="dd">${esc(a.d)} · ${esc(ERAS[a.era])} · ${i+1} de ${AUT.length}</div>
  <h4>Quem foi</h4><p>${esc(a.quem)}</p>
  <h4>Obra principal</h4><p>${esc(a.obra)}</p>
  <h4>O que ensinou</h4>${a.ens.map(e=>`<div class="au-ens"><p>${esc(e[1])}</p><div class="de">segundo ${esc(e[0])}</div></div>`).join("")}
  <h4>Lenda e documento</h4><div class="au-mito" id="auMito"><div class="diz"><b>O que se diz</b>${esc(a.mito[0])}</div><div class="doc"><b>O que se documenta</b>${esc(a.mito[1])}</div></div>
  <button class="au-revela" id="auRevela">ver o que se documenta</button>
  <h4>Fontes</h4><ol class="au-refs">${a.ref.map(r=>`<li>${esc(F[r])}</li>`).join("")}</ol></div>
  <div class="au-nav"><button id="aAnt" aria-label="autor anterior" ${i===0?"disabled":""}>‹ anterior</button><button id="aSeg" ${i===AUT.length-1?"disabled":""}>próximo ›</button></div>
  <div class="marca-autor">Elaborado por Thiago Cabral Rodrigues</div>`;
 document.getElementById("volta").onclick=()=>history.back();
 document.getElementById("auRevela").onclick=e=>{const m=document.getElementById("auMito");m.classList.add("aberto");e.target.remove();};
 const vai=k=>{S.autor=AUT[k].id;try{history.replaceState({...S},"");}catch(e){}renderAutores();window.scrollTo(0,0);};
 document.getElementById("aAnt").onclick=()=>{if(i>0)vai(i-1);};
 document.getElementById("aSeg").onclick=()=>{if(i<AUT.length-1)vai(i+1);};
 app.querySelectorAll(".au-faixa").forEach(f=>f.onclick=()=>vai(AUT.findIndex(x=>x.id===f.dataset.id)));
}
window.OCULTISMO_AUTORES=AUT;window.OCULTISMO_AUTORES_REFS=F;
window.ESTUDO_TELAS=Object.assign(window.ESTUDO_TELAS||{},{autores:renderAutores});
window.ESTUDO_MENU=[["autores","✶","Os quinze autores","De Hermes a Gardner: quem foi cada um, o que ensinou e o que é lenda."]].concat(window.ESTUDO_MENU||[]);
})();
