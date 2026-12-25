/* Ensinamentos sistêmicos na espera: enquanto uma tela mostra ".loading" (ou ".carregando"),
   passa frases curtas da visão sistêmica, uma de cada vez, até a resposta chegar.
   As frases são paráfrases do app; o nome ao lado diz de quem é a ideia.
   Elaborado por Thiago Cabral Rodrigues. */
(function(){
"use strict";
if(window.__ensinamentos)return;window.__ensinamentos=1;
var E=[
 ["Todos os que pertencem a um sistema têm o mesmo direito de pertencer. Quando alguém é excluído, outro, mais tarde, tende a representá-lo.","Ordens do Amor, Bert Hellinger"],
 ["Quem veio antes tem precedência sobre quem veio depois. Os pais dão, os filhos tomam.","Ordens do Amor, Bert Hellinger"],
 ["Nos vínculos entre iguais, a relação vive do equilíbrio entre dar e receber.","Ordens do Amor, Bert Hellinger"],
 ["Um filho não pode carregar pelos pais o que é deles. O peso que não é seu pode ser devolvido com amor.","Ordens do Amor, Bert Hellinger"],
 ["Tomar os pais como eles são, sem querer outros, abre o fluxo da vida que chega por eles.","Bert Hellinger"],
 ["O amor que adoece é o amor cego, que segue alguém no sofrimento. O amor que cura vê e respeita.","Bert Hellinger"],
 ["Olhar para quem foi esquecido e dizer \"você também pertence\" costuma trazer alívio a todo o sistema.","Ordens do Amor, Bert Hellinger"],
 ["Os mortos pertencem à família. Reconhecê-los permite que descansem e que os vivos sigam.","Bert Hellinger"],
 ["A culpa e a inocência, no sistema, servem mais ao pertencimento do que à justiça.","Bert Hellinger, sobre a consciência"],
 ["Existe uma consciência pessoal, que nos mantém no grupo, e uma consciência do sistema, que zela por quem ficou de fora.","Bert Hellinger, sobre a consciência"],
 ["O primeiro casal tem precedência sobre o segundo; os filhos de uma relação anterior também pertencem.","Ordens do Amor, Bert Hellinger"],
 ["Na imagem do campo, distância, direção do olhar e altura falam antes das palavras.","leitura da constelação"],
 ["Uma figura de costas ou olhando para fora pode indicar recusa, perda ou alguém que falta na imagem.","leitura da constelação"],
 ["O movimento interrompido em direção à mãe ou ao pai pode ser retomado, mesmo muito tempo depois.","Bert Hellinger"],
 ["Concordar com o que foi, do jeito que foi, é a força que permite seguir adiante.","Bert Hellinger"],
 ["Nos Movimentos do Espírito, o facilitador observa o que quer acontecer por si, sem corrigir a imagem.","Bert Hellinger, fase tardia"],
 ["Uma constelação não é uma verdade sobre a família. É uma imagem que se testa e que mostra um próximo passo.","visão sistêmica"],
 ["Nas Constelações Estruturais, as figuras são posições de uma estrutura, e a pergunta é pela diferença que faz uma mudança mínima.","Matthias Varga von Kibéd e Insa Sparrer"],
 ["A solução costuma ser pequena e concreta: uma frase, um passo, uma mudança de lugar.","visão sistêmica"],
 ["O trauma divide a pessoa em partes feridas, partes que sobrevivem e uma parte saudável que busca contato.","Franz Ruppert"],
 ["Quem conduz não decide pelo cliente. Oferece a imagem e respeita o tempo de cada um.","visão sistêmica"],
 ["O que o sistema não olhou costuma se repetir nas gerações seguintes, até ser visto.","visão sistêmica"],
 ["Honrar os ancestrais não é repetir o destino deles, é tomar a força e deixar o peso.","visão sistêmica"],
 ["O destino de cada um pertence a ele. Respeitá-lo é diferente de abandoná-lo.","Bert Hellinger"],
 ["Antes de buscar a solução, nomeie com o cliente o que ele quer que mude na vida dele.","condução da sessão"],
 ["Em organizações, quem tem mais tempo de casa e quem assumiu maior responsabilidade também ocupa um lugar a ser reconhecido.","constelações organizacionais"],
 ["Gratidão aos pais não exige que tudo tenha sido bom. Exige reconhecer que a vida chegou por eles.","visão sistêmica"],
 ["Uma frase de solução só tem força se o representante sentir que ela é verdadeira naquele momento.","condução da sessão"],
 ["O excluído não precisa de defesa, precisa de um lugar.","visão sistêmica"],
 ["Às vezes o movimento mais forte é apenas olhar, sem dizer nada.","condução da sessão"]
];
var CSS=".ens{margin:14px auto 4px;max-width:440px;text-align:center;font-style:normal;transition:opacity .7s;opacity:0}"+
 ".ens.vis{opacity:1}.ens p{margin:0 0 6px;color:var(--ink,#e9e2d2);font-size:.98rem;line-height:1.55;font-family:Georgia,serif}"+
 ".ens small{display:block;color:var(--gold,#c9a86a);font-size:.74rem;letter-spacing:.06em;opacity:.85}"+
 ".ens .ens-k{display:block;font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:var(--gold,#c9a86a);opacity:.65;margin-bottom:6px}";
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
var ordem=E.map(function(_,i){return i;});for(var i=ordem.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=ordem[i];ordem[i]=ordem[j];ordem[j]=t;}
var pos=0;function proximo(){var e=E[ordem[pos%ordem.length]];pos++;return e;}
function liga(no){if(!no||no.__ens)return;no.__ens=1;
  var d=document.createElement("div");d.className="ens";d.setAttribute("aria-live","polite");
  function mostra(){var e=proximo();d.classList.remove("vis");setTimeout(function(){d.innerHTML='<span class="ens-k">enquanto o campo se organiza</span><p></p><small></small>';d.querySelector("p").textContent=e[0];d.querySelector("small").textContent=e[1];d.classList.add("vis");},d.innerHTML?450:30);}
  setTimeout(function(){if(!no.isConnected)return;no.appendChild(d);mostra();
    var tm=setInterval(function(){if(!no.isConnected){clearInterval(tm);return;}mostra();},7500);},900);}
function varre(raiz){if(!raiz||raiz.nodeType!==1)return;if(raiz.matches&&raiz.matches(".loading,.carregando"))liga(raiz);
  if(raiz.querySelectorAll)raiz.querySelectorAll(".loading,.carregando").forEach(liga);}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(varre);});}).observe(document.documentElement,{childList:true,subtree:true});
varre(document.body);
})();
