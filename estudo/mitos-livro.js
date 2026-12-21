// Mitos e Linhas: o livro. Percorre O livro de ouro da mitologia, de Thomas Bulfinch,
// capítulo por capítulo, em resumos e aprofundamentos escritos pelo app (paráfrase, não transcrição).
// Referência: BULFINCH, Thomas. O livro de ouro da mitologia: histórias de deuses e heróis.
// Tradução de David Jardim. Rio de Janeiro: Ediouro, 2006 (original: The age of fable, 1855).
(function(){
const L=window.LIVRO={
 ref:"BULFINCH, Thomas. O livro de ouro da mitologia: histórias de deuses e heróis. Tradução de David Jardim. Rio de Janeiro: Ediouro, 2006. Original inglês: The age of fable, 1855.",
 nota:"Os resumos e os aprofundamentos são escritos pelo app, em paráfrase, seguindo a ordem e o recorte de Bulfinch. Para as palavras do autor e os poemas que ele cita, leia o capítulo indicado no livro.",
 partes:[
  {id:"deuses",t:"Os deuses e o mundo",d:"Como os gregos imaginavam o universo, quem eram os deuses e de onde vêm os mitos.",caps:[1,2,14,22,35]},
  {id:"amores",t:"Amores e metamorfoses",d:"Deuses que amam mortais, ciúmes de Juno e gente que vira flor, árvore, estrela ou pássaro.",caps:[3,4,5,6,7,8,9,10,11,12,13,21,26]},
  {id:"herois",t:"Os heróis",d:"Perseu, Jasão, Hércules, Teseu e os monstros que eles enfrentam.",caps:[15,16,17,18,19,20,23]},
  {id:"poetas",t:"Poetas e músicos",d:"Orfeu, Árion, Safo e os que encantaram deuses e feras com a voz e a lira.",caps:[24,25]},
  {id:"troia",t:"Troia e os regressos",d:"A guerra, a queda da cidade e a longa volta de Ulisses.",caps:[27,28,29,30]},
  {id:"eneias",t:"Eneias",d:"O troiano que fugiu da cidade em chamas, desceu aos infernos e fundou o povo de Roma.",caps:[31,32,33]},
  {id:"outros",t:"Outros povos, para comparar",d:"Fora da Grécia: Egito, Pérsia, Índia, os nórdicos, os druidas e Beowulf, como Bulfinch os apresenta.",caps:[34,36,37,38,39,40,41,42]}
 ],
 caps:{}
};
const C=L.caps;
function cap(n,t,hist){C[n]={n,t,hist};}
L._cap=cap;

cap(1,"Introdução",[
 {t:"O mundo dos gregos",res:[
  "Bulfinch abre o livro lembrando que ninguém mais cultua os deuses do Olimpo, mas que eles continuam vivos na poesia, na pintura e na escultura. Para entender a arte e a literatura, diz ele, é preciso conhecer essas histórias.",
  "Os gregos imaginavam a Terra como um disco chato, com a Grécia no meio e o monte Olimpo ou Delfos no centro. O Mediterrâneo cortava o disco ao meio, e em volta de tudo corria o rio Oceano, de onde nasciam todos os mares e rios.",
  "Nas bordas viviam povos felizes: os hiperbóreos ao norte, além das montanhas do vento, e os etíopes ao sul, tão amados pelos deuses que estes desciam para comer com eles. A oeste ficavam os Campos Elíseos, a ilha dos bem-aventurados."],
 mais:["A Aurora, o Sol e a Lua nasciam do Oceano a leste e cruzavam o céu. À noite, o Sol voltava pelo norte num barco alado, para nascer de novo.","Leitura do app: esse mapa explica por que tantos mitos põem monstros e feiticeiras no ocidente desconhecido, onde Ulisses e Hércules vão se perder."],
 quem:[["Hiperbóreos","povo feliz do extremo norte"],["Etíopes","povo virtuoso do sul, amado pelos deuses"],["Oceano","rio que cerca a Terra"]]},
 {t:"Os deuses do Olimpo",res:[
  "Os deuses moravam no alto do Olimpo, atrás de uma porta de nuvens guardada pelas Horas, as Estações. Ali comiam ambrosia e bebiam néctar, servidos por Hebe, enquanto Apolo tocava a lira e as Musas cantavam.",
  "Júpiter (Zeus), o pai dos deuses e dos homens, reinava com Juno (Hera), sua esposa. Netuno (Posêidon) governava o mar e Plutão (Hades) o mundo dos mortos. Ao lado deles estavam Minerva (Atena), Apolo, Diana (Ártemis), Vênus (Afrodite), Marte (Ares), Vulcano (Hefesto), Mercúrio (Hermes), Ceres (Deméter), Vesta (Héstia) e Baco (Dioniso)."],
 mais:["Bulfinch dá os nomes latinos, porque eram os usados na poesia inglesa do seu tempo, e indica os gregos. O app faz o mesmo.","Antes de Júpiter reinou Saturno (Cronos), que engolia os filhos. Júpiter escapou, cresceu escondido e venceu o pai e os Titãs. Os romanos tinham ainda deuses próprios, como Jano, de duas faces, guardião das portas e dos começos."],
 quem:[["Júpiter","Zeus, rei dos deuses e senhor do raio"],["Juno","Hera, rainha, protetora do casamento"],["Netuno","Posêidon, senhor do mar"],["Plutão","Hades, senhor dos mortos"],["Saturno","Cronos, o pai destronado"],["Jano","deus romano das portas e dos começos"]],arq:"raio"}
]);

cap(2,"Prometeu e Pandora",[
 {t:"A criação do mundo e do homem",res:[
  "Antes de tudo havia o Caos, uma massa sem forma. Um deus separou a terra do céu e as águas da terra, e o mundo ganhou ordem. Faltava um ser mais nobre, e Prometeu, um titã, modelou o homem com barro e água, à imagem dos deuses, e o fez andar de pé, olhando para o céu.",
  "Seu irmão Epimeteu tinha distribuído aos animais todos os dons, garras, asas, pelos, e não sobrou nada para o homem. Prometeu então subiu ao céu, acendeu uma tocha no carro do Sol e trouxe o fogo para os humanos."],
 mais:["Com o fogo, o homem pôde fazer armas, ferramentas, aquecer a casa e trabalhar os metais. Por isso Prometeu é lembrado como amigo da humanidade.","Júpiter o castigou: acorrentado a uma rocha no Cáucaso, tinha o fígado comido por um abutre todos os dias, e todos os dias o fígado crescia de novo."],
 quem:[["Prometeu","o titã que fez o homem e roubou o fogo"],["Epimeteu","o irmão que pensa depois"]],arq:"trapaceiro"},
 {t:"Pandora",res:[
  "Para castigar os homens, Júpiter mandou fazer a primeira mulher, Pandora, a quem cada deus deu um presente. Ela foi entregue a Epimeteu, que a aceitou apesar de ter sido avisado pelo irmão.",
  "Na casa havia um jarro que não podia ser aberto. Pandora, curiosa, levantou a tampa, e dele escaparam todos os males: doenças, inveja, vingança. Quando conseguiu fechar, só a esperança tinha ficado dentro."],
 mais:["Bulfinch registra outra versão, mais branda: o jarro era um presente de Júpiter cheio de bênçãos, que se perderam quando foi aberto; só restou a esperança. Em qualquer das versões, é ela que fica com os humanos."]},
 {t:"As idades e o dilúvio",res:[
  "Veio primeiro a idade de ouro, sem leis e sem guerra, com primavera eterna. Depois a de prata, quando surgiram as estações e as casas; a de bronze, mais violenta; e por fim a de ferro, de crimes, ganância e guerras.",
  "Júpiter decidiu destruir a humanidade com um dilúvio. Só se salvaram Deucalião, filho de Prometeu, e sua mulher Pirra, que chegaram de barco ao monte Parnaso. O oráculo mandou que jogassem para trás os ossos da mãe: entenderam que eram as pedras da Terra, e delas nasceram homens e mulheres."],
 mais:["Bulfinch segue aqui as Metamorfoses de Ovídio, livro I. As pedras lançadas por Deucalião viraram homens; as de Pirra, mulheres.","Compare com o dilúvio de Gilgamesh e o de Noé em As mitologias lado a lado."],
 quem:[["Deucalião","filho de Prometeu, sobrevivente do dilúvio"],["Pirra","sua mulher, filha de Epimeteu"]],arq:"morte"}
]);

cap(14,"Minerva, Níobe",[
 {t:"Minerva e Aracne",res:[
  "Minerva (Atena) nasceu da cabeça de Júpiter, já armada. Era a deusa da sabedoria, das artes úteis e da guerra justa, e protegia Atenas, que ganhou dela a oliveira numa disputa com Netuno.",
  "Aracne, uma jovem tecelã, dizia tecer melhor que a deusa. Minerva a desafiou. Aracne bordou os amores e as trapaças dos deuses; Minerva bordou os deuses em glória. O trabalho da moça não tinha falhas, e a deusa, irritada, o rasgou. Aracne se enforcou, e Minerva a transformou em aranha, para tecer para sempre."],
 mais:["Na disputa por Atenas, Netuno fez brotar um cavalo ou uma fonte, e Minerva a oliveira, julgada mais útil. A cidade tomou o nome dela.","Leitura do app: o mito castiga o orgulho diante dos deuses, mas deixa claro que a arte de Aracne era perfeita."],
 quem:[["Minerva","Atena, deusa da sabedoria e das artes"],["Aracne","a tecelã que virou aranha"]]},
 {t:"Níobe",res:[
  "Níobe, rainha de Tebas, tinha sete filhos e sete filhas e se gabava de ser mais digna de culto que Latona, mãe de apenas dois, Apolo e Diana.",
  "Ofendida, Latona pediu vingança aos filhos. Apolo matou os rapazes com flechas, e Diana as moças. Níobe, imóvel de dor, virou pedra, e dessa pedra ainda escorrem lágrimas."],
 mais:["A imagem de Níobe chorando tornou-se, na arte, o símbolo da mãe desesperada. Bulfinch lembra o grupo de estátuas de Níobe e seus filhos em Florença."],
 quem:[["Níobe","rainha orgulhosa de Tebas"],["Latona","mãe de Apolo e Diana"]],arq:"mae"}
]);

cap(22,"As divindades rurais, aquáticas e os ventos",[
 {t:"Pã e as divindades do campo",res:[
  "Pã era o deus dos rebanhos e dos pastores, metade homem e metade bode, que tocava a flauta de caniços. Seu grito repentino nas florestas causava o medo sem razão, o pânico.",
  "Com ele viviam os sátiros, as dríades das árvores e as náiades das fontes. Silvano e Fauno eram seus equivalentes romanos."],
 mais:["Bulfinch lembra a lenda de que, quando Cristo nasceu, uma voz anunciou no mar que o grande Pã estava morto, como se os deuses antigos se recolhessem."],
 quem:[["Pã","deus dos pastores"],["Dríades","ninfas das árvores"],["Náiades","ninfas das fontes"]],arq:"cacador"},
 {t:"Erisíchton e Reco",res:[
  "Erisíchton cortou um carvalho sagrado de Ceres, de onde corria sangue. A deusa o castigou com uma fome sem fim: ele comeu tudo o que tinha, vendeu a filha e por fim devorou a si mesmo.",
  "Reco, ao contrário, salvou um carvalho que ia cair. A dríade que morava nele lhe prometeu o que quisesse, e ele pediu o seu amor. Mas faltou ao encontro marcado, e uma abelha mensageira o picou; a ninfa o deixou cego."],
 mais:["Os dois mitos mostram o respeito devido às árvores, moradas das ninfas."]},
 {t:"O mar, as Camenas e os ventos",res:[
  "Abaixo de Netuno viviam Oceano e Tétis, Nereu e as cinquenta nereidas, Tritão com sua concha e Proteu, que mudava de forma para não ter de revelar o futuro.",
  "As Camenas eram as ninfas proféticas de Roma, entre elas Egéria, conselheira do rei Numa. Os ventos tinham seus nomes: Bóreas, o do norte; Zéfiro, o do oeste; Noto, o do sul; Euro, o do leste."],
 mais:["Bóreas raptou Orítia, princesa de Atenas. Zéfiro era o vento suave da primavera, amado por Flora."],
 quem:[["Proteu","velho do mar que muda de forma"],["Egéria","ninfa conselheira de Numa"],["Bóreas","o vento norte"]]}
]);

cap(35,"Origem da mitologia",[
 {t:"De onde vêm os mitos",res:[
  "Bulfinch resume quatro explicações correntes no seu tempo. A teoria bíblica via nos mitos lembranças deformadas das histórias da Bíblia. A teoria histórica dizia que os deuses tinham sido homens famosos, depois divinizados.",
  "A teoria alegórica lia os mitos como imagens de verdades morais ou da natureza: Saturno que devora os filhos seria o tempo que consome tudo. A teoria física via neles forças da natureza personificadas, como o sol, o mar e os ventos."],
 mais:["Bulfinch não escolhe uma só: cada uma explica uma parte. Leitura do app: no século XX surgiram outras leituras, como as de Eliade, Lévi-Strauss e Jung, que estão no curso deste app."]},
 {t:"As estátuas e os poetas",res:[
  "O capítulo descreve as estátuas mais famosas dos deuses, como o Júpiter de Fídias em Olímpia, a Minerva do Partenon, a Vênus de Médici e o Apolo do Belvedere, que fixaram a imagem dos deuses na arte.",
  "Depois apresenta os poetas de onde vêm as histórias: Homero, Hesíodo, os trágicos, Ovídio e Virgílio, entre outros."],
 mais:["As Metamorfoses de Ovídio são a fonte principal de Bulfinch para as transformações; a Eneida de Virgílio, para Eneias; a Ilíada e a Odisseia de Homero, para Troia e Ulisses."]}
]);
})();
