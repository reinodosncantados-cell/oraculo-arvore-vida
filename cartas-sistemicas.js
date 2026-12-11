/* Baralho de Cartas Sistêmicas — módulo compartilhado (constelação + mesa).
   Conteúdo original, inspirado nos princípios da constelação familiar (ordens do amor).
   Uso: abrirCartas(elementoHost, {titulo, subtitulo, onSair}). */
(function(){
  const DATA = {
    cats:[
      {id:"pertencimento",nome:"Pertencimento"},
      {id:"ordem",nome:"Ordem e hierarquia"},
      {id:"troca",nome:"Dar e receber"},
      {id:"heranca",nome:"Peso herdado"},
      {id:"exclusao",nome:"Exclusão e lugar"},
      {id:"movimento",nome:"Movimento e assentimento"}
    ],
    cartas:[
      // PERTENCIMENTO
      {cat:"pertencimento",f:"Também tenho direito a um lugar aqui.",i:"Afirmar o pertencimento de quem foi posto de lado, inclusive de si.",q:"Quando a pessoa se sente fora, invisível ou sobrando no sistema.",c:"Ler a frase devagar e observar onde o corpo resiste ou relaxa.",p:"Quem, no seu sistema, perdeu o lugar antes de você?",a:"Pertencer não é concordar; não use a carta para forçar aproximação."},
      {cat:"pertencimento",f:"Quem foi excluído pesa até ser olhado.",i:"Trazer à consciência que o excluído age de dentro do silêncio.",q:"Repetições e lealdades que a pessoa não consegue explicar.",c:"Nomear o lugar vazio sem precisar nomear a pessoa certa.",p:"De quem quase não se fala na sua família?",a:"O excluído é hipótese a confirmar, nunca um fato a decretar."},
      {cat:"pertencimento",f:"Olho para quem veio antes sem carregar o que é deles.",i:"Reconhecer os anteriores sem assumir o fardo deles.",q:"Culpa ou missão herdada que não nasceu na pessoa.",c:"Honrar primeiro, só depois devolver o que não cabe.",p:"O que você faz que parece cumprir a vida de outro?",a:"Honrar não é obedecer; devolver não é romper."},
      {cat:"pertencimento",f:"Pertenço mesmo quando saio de perto.",i:"Separar distância física de exclusão do vínculo.",q:"Afastamentos vividos como traição ou abandono.",c:"Distinguir o passo de individuação da ruptura do laço.",p:"Você precisou sair para poder respirar?",a:"Não use a carta para justificar cortar vínculos por impulso."},
      {cat:"pertencimento",f:"Há um lugar para os que partiram cedo.",i:"Dar lugar a mortos, perdas precoces e aos que não nasceram.",q:"Lutos não ditos, abortos, natimortos, irmãos que morreram.",c:"Abrir espaço no campo para a ausência sem apressar o sentido.",p:"Quem faltou e nunca foi chorado por completo?",a:"Tema sensível; respeite o tempo e nunca force a nomeação."},
      {cat:"pertencimento",f:"Ao incluir o outro, deixo de representá-lo sozinho.",i:"Mostrar que incluir reparte o peso que um só carregava.",q:"Pessoa sobrecarregada que parece levar o sistema nas costas.",c:"Observar o alívio quando outro lugar é reconhecido.",p:"Se mais alguém entrasse na cena, o que ficaria mais leve?",a:"Incluir é no plano interno; não implica confrontar ninguém."},
      // ORDEM E HIERARQUIA
      {cat:"ordem",f:"Quem chega antes vem antes de mim.",i:"Reconhecer a precedência das gerações e dos anteriores.",q:"Pessoa que se põe acima dos pais ou à frente dos mais velhos.",c:"Experimentar a frase e sentir se o peso desce para o lugar certo.",p:"Onde você ocupou um lugar grande demais para a sua idade?",a:"Precedência é ordem, não valor; não é submissão."},
      {cat:"ordem",f:"Cuido sem precisar ser a origem de tudo.",i:"Devolver ao cuidado o seu tamanho, sem onipotência.",q:"Filho que se tornou pai dos próprios pais.",c:"Reposicionar a pessoa como filho, não como fonte.",p:"Quando você começou a sustentar quem deveria te sustentar?",a:"Não sugira abandono do cuidado real, apenas do lugar trocado."},
      {cat:"ordem",f:"Liderar nem sempre é o meu lugar.",i:"Abrir a possibilidade de ceder o comando quando ele não cabe.",q:"Cansaço de quem assume a frente em todo sistema.",c:"Notar o que relaxa ao imaginar outro conduzindo.",p:"Que comando você pegou sem ninguém ter entregado?",a:"Ceder lugar não é desistir de si nem anular competência."},
      {cat:"ordem",f:"Reconhecer o meu lugar lhe dá força.",i:"Firmar a pessoa no próprio lugar, nem acima nem abaixo.",q:"Sensação de instabilidade, de não saber onde se pôr.",c:"Marcar o lugar no campo e sentir a base.",p:"Qual é o seu lugar quando ninguém precisa ser corrigido?",a:"Reconhecer o lugar não é fixá-lo para sempre."},
      {cat:"ordem",f:"Entre pais e filhos, a vida corre num só sentido.",i:"Lembrar que os pais dão e os filhos passam adiante.",q:"Tentativas de devolver aos pais o que só se dá aos filhos.",c:"Redirecionar o fluxo para a geração seguinte.",p:"O que você insiste em devolver para cima?",a:"Não use para encerrar contas afetivas de forma fria."},
      {cat:"ordem",f:"Com a hierarquia no lugar, respiro melhor.",i:"Associar ordem interna a alívio, não a rigidez.",q:"Tensão difusa em relações sem lugar claro.",c:"Observar a respiração ao arrumar as posições.",p:"O que, em ordem, deixaria de pesar em você?",a:"Ordem serve ao vínculo; não a transforme em controle."},
      // DAR E RECEBER
      {cat:"troca",f:"Recebo o que me foi dado sem pagar com a vida.",i:"Permitir receber dos pais sem dívida impagável.",q:"Culpa por existir, dificuldade de aceitar o que vem dos pais.",c:"Ler a frase e observar se surge gratidão ou dívida.",p:"O que você acha que deve por ter nascido?",a:"Receber não obriga a concordar com quem deu."},
      {cat:"troca",f:"Dou na medida e também sei receber.",i:"Reequilibrar quem só dá e não deixa chegar.",q:"Pessoa que se esgota cuidando e recusa ajuda.",c:"Experimentar a cena de receber algo pequeno.",p:"O que te impede de deixar alguém te dar?",a:"Não force reciprocidade onde há abuso; ali vale o limite."},
      {cat:"troca",f:"O que recebi demais, passo adiante.",i:"Escoar o excesso para frente, não devolver para trás.",q:"Sentir-se em dívida por ter sido muito ajudado.",c:"Direcionar o gesto a quem vem depois.",p:"A quem você poderia entregar o que recebeu?",a:"Passar adiante não apaga o reconhecimento de quem deu."},
      {cat:"troca",f:"Nas trocas entre iguais, busco o equilíbrio.",i:"Distinguir a troca entre pares da relação pais-filhos.",q:"Relações de casal ou amizade em desequilíbrio crônico.",c:"Nomear o que entra e o que sai da relação.",p:"Onde a balança dessa relação está pendendo?",a:"Equilíbrio não é contabilidade rígida de cada gesto."},
      {cat:"troca",f:"Do destino difícil, recebo o que ele ensina.",i:"Acolher o que a perda deixou sem romantizar a dor.",q:"Pessoa presa à revolta contra o que aconteceu.",c:"Separar o fato duro do aprendizado possível.",p:"O que esse peso te deu que você ainda não quis ver?",a:"Nunca sugira que o sofrimento foi merecido ou necessário."},
      {cat:"troca",f:"Quando dou além da conta, empobreço quem recebe.",i:"Mostrar que o dar excessivo rebaixa o outro.",q:"Relações em que um salva e o outro nunca cresce.",c:"Observar o que muda ao dar um passo atrás.",p:"Quem você mantém pequeno ao dar demais?",a:"Recuar no excesso não é negar ajuda necessária."},
      // PESO HERDADO
      {cat:"heranca",f:"Nem tudo o que carrego nasceu comigo.",i:"Abrir a hipótese de transmissão sem fixar explicação.",q:"Afetos intensos com origem pouco clara.",c:"Ler a frase e observar o que ela alivia ou assusta.",p:"O que em você parece mais antigo do que a cena atual?",a:"Não transformar a carta em diagnóstico transgeracional."},
      {cat:"heranca",f:"Devolvo com respeito o que não é meu para carregar.",i:"Restituir aos anteriores o fardo assumido por lealdade.",q:"Culpa, medo ou luto que a pessoa herdou sem viver.",c:"Fazer o gesto interno de entregar a quem pertence.",p:"Se isso tivesse dono, de quem seria?",a:"Devolver é reconhecimento, não acusação dos antepassados."},
      {cat:"heranca",f:"Honro o destino dos meus sem repeti-lo.",i:"Permitir olhar o destino pesado sem precisar imitá-lo.",q:"Repetições de fracasso, doença ou ruptura entre gerações.",c:"Distinguir honrar de carregar o mesmo fim.",p:"Que história da família parece querer se repetir em você?",a:"Repetição é padrão a examinar, não sina a decretar."},
      {cat:"heranca",f:"O que foi silenciado pede apenas ser olhado.",i:"Dar lugar ao segredo sem precisar expô-lo.",q:"Clima de não-dito, assuntos proibidos na família.",c:"Reconhecer que há algo, antes de saber o quê.",p:"Que porta da sua família ficou fechada por tempo demais?",a:"Não incentive confronto ou revelação forçada de segredos."},
      {cat:"heranca",f:"Levo adiante a força dos meus, não as feridas.",i:"Separar o legado que fortalece do que adoece.",q:"Pessoa que rejeita a família inteira junto com a dor.",c:"Escolher conscientemente o que recebe da linhagem.",p:"Que força dos seus você ainda não reivindicou?",a:"Não oponha força e ferida como se fossem pessoas distintas."},
      {cat:"heranca",f:"O passado descansa quando recebe o seu lugar.",i:"Permitir que o antigo descanse ao ser reconhecido.",q:"Ruminância do que já passou, impossível de fechar.",c:"Dar à cena antiga um lugar e uma data.",p:"O que ainda não teve permissão de terminar?",a:"Encerrar simbólico não substitui ajuda profissional no luto."},
      // EXCLUSÃO E LUGAR
      {cat:"exclusao",f:"Há um lugar até para quem me feriu.",i:"Dar lugar sistêmico ao agressor sem reconciliação forçada.",q:"Dinâmicas presas em torno de quem causou dano.",c:"Separar reconhecer que existe de perdoar ou aproximar.",p:"Que lugar essa pessoa ocupa quando você não a expulsa nem a convida?",a:"Em abuso, só limite e responsabilidade de quem feriu; nunca honrar o ato."},
      {cat:"exclusao",f:"Olhar o excluído me devolve a energia presa nele.",i:"Mostrar que incluir no olhar libera a força travada.",q:"Cansaço difuso, sensação de faltar uma peça.",c:"Imaginar o lugar vazio ocupado e sentir o campo.",p:"O que volta para você quando o ausente é olhado?",a:"Olhar é interno; não exige contato com a pessoa real."},
      {cat:"exclusao",f:"Não preciso repetir a vida de quem foi esquecido.",i:"Romper a lealdade cega ao excluído pelo reconhecimento.",q:"Escolhas ou sintomas que ecoam alguém apagado da história.",c:"Dar nome e lugar antes de pedir que o padrão cesse.",p:"Com quem apagado você se parece sem querer?",a:"Semelhança é pista, não prova de emaranhamento."},
      {cat:"exclusao",f:"Quem se afastou ainda faz parte.",i:"Incluir no sistema quem rompeu ou sumiu.",q:"Brigas, cortes de relação, membros dados como perdidos.",c:"Reconhecer o pertencimento sem reatar o contato.",p:"Quem você riscou da família por inteiro?",a:"Incluir no campo não obriga a retomar a convivência."},
      {cat:"exclusao",f:"O que a família não olhou, o corpo às vezes lembra.",i:"Ligar sintoma e exclusão como hipótese a testar.",q:"Mal-estares sem causa clara ligados a temas de família.",c:"Oferecer a hipótese e observar a ressonância.",p:"Que assunto da família seu corpo parece guardar?",a:"Nunca atribua doença física a dinâmica familiar como causa."},
      {cat:"exclusao",f:"Dou lugar aos que vieram antes do meu lugar existir.",i:"Reconhecer parceiros e vínculos anteriores dos pais e avós.",q:"Segundas famílias, ex-cônjuges, uniões rompidas antes da pessoa.",c:"Nomear que aquele lugar existiu e sustenta o atual.",p:"Quem amou antes para que você pudesse chegar?",a:"Reconhecer o anterior não desvaloriza o vínculo presente."},
      // MOVIMENTO E ASSENTIMENTO
      {cat:"movimento",f:"Assinto ao que é, antes de querer mudar.",i:"Começar pelo reconhecimento do real, não pela correção.",q:"Pressa de resolver, resistência ao que já aconteceu.",c:"Deixar a frase antes de qualquer frase de solução.",p:"A que você ainda não disse: sim, foi assim?",a:"Assentir ao fato não é concordar com a injustiça."},
      {cat:"movimento",f:"Deixo o movimento acontecer sem forçar o sentido.",i:"Abrir espaço para o que quer se mover por si.",q:"Campo travado por excesso de interpretação.",c:"Observar para onde as figuras ou o corpo pedem ir.",p:"Se nada fosse corrigido, para onde isso iria?",a:"Não prescreva o movimento; acompanhe-o."},
      {cat:"movimento",f:"Dou um passo mínimo em direção à vida.",i:"Converter a imagem em um gesto pequeno e possível.",q:"Pessoa paralisada diante da dimensão do tema.",c:"Buscar o menor passo que já alivia.",p:"Qual é o próximo passo pequeno o bastante para ser dado?",a:"Passo simbólico não substitui decisões concretas da vida."},
      {cat:"movimento",f:"Volto o rosto para a vida, não só para a perda.",i:"Reorientar o olhar do passado para os vivos.",q:"Fidelidade à dor que impede seguir.",c:"Girar a figura da pessoa em direção ao que segue vivo.",p:"Para onde você olharia se a perda já tivesse lugar?",a:"Virar-se para a vida não apaga nem trai quem partiu."},
      {cat:"movimento",f:"O que reconheço para de me puxar por trás.",i:"Mostrar que o reconhecido deixa de agir às escuras.",q:"Sensação de ser movido por algo que não se vê.",c:"Nomear o que estava atrás antes de seguir em frente.",p:"O que, ao ser olhado de frente, soltaria as suas costas?",a:"Reconhecer é um início, não o fim do trabalho."},
      {cat:"movimento",f:"Entre o que quero e o que me move, vejo primeiro.",i:"Priorizar a percepção antes da vontade de controlar.",q:"Planos que ignoram a dinâmica de fundo.",c:"Pausar a estratégia e descrever o que se vê no campo.",p:"O que o campo mostra que o seu plano não considerou?",a:"Ver primeiro não é adiar indefinidamente a ação."}
    ]
  };
  window.CARTAS_SISTEMICAS = DATA;

  const CSS = `
  .cs-root{--cs-gold:#c9a86a;--cs-gold2:#e7cf9a;--cs-ink:#ece3cf;--cs-mut:#a89b7e;--cs-line:rgba(201,168,106,.28);color:var(--cs-ink);font-family:'EB Garamond',Georgia,serif}
  .cs-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
  .cs-title{font-family:'Cinzel',Georgia,serif;color:var(--cs-gold2);letter-spacing:.04em;font-size:1.05rem;text-align:center;flex:1}
  .cs-sair,.cs-back{background:none;border:none;color:var(--cs-gold2);cursor:pointer;font-size:.86rem;letter-spacing:.04em;opacity:.9;font-family:inherit}
  .cs-count{color:var(--cs-mut);font-size:.8rem;min-width:40px;text-align:right}
  .cs-sub{color:var(--cs-mut);font-size:.92rem;text-align:center;margin:0 0 16px;line-height:1.5}
  .cs-cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
  .cs-cat{display:flex;flex-direction:column;gap:5px;align-items:flex-start;text-align:left;cursor:pointer;
    background:linear-gradient(160deg,rgba(201,168,106,.10),rgba(8,9,13,.25));border:1px solid var(--cs-line);border-radius:14px;padding:16px 15px;transition:transform .15s,border-color .15s}
  .cs-cat:hover{transform:translateY(-2px);border-color:var(--cs-gold)}
  .cs-cat-nome{font-family:'Cinzel',Georgia,serif;color:var(--cs-gold2);font-size:1rem;letter-spacing:.02em}
  .cs-cat-n{color:var(--cs-mut);font-size:.78rem}
  .cs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
  .cs-mini{display:flex;flex-direction:column;gap:10px;cursor:pointer;min-height:150px;text-align:left;
    background:linear-gradient(170deg,rgba(236,227,207,.07),rgba(8,9,13,.30));border:1px solid var(--cs-line);border-radius:14px;padding:14px;transition:transform .15s,border-color .15s}
  .cs-mini:hover{transform:translateY(-2px);border-color:var(--cs-gold)}
  .cs-tag{align-self:flex-start;font-family:'Cinzel',Georgia,serif;font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:#17150f;background:linear-gradient(var(--cs-gold2),var(--cs-gold));padding:3px 9px;border-radius:20px}
  .cs-frase{font-size:1.02rem;line-height:1.35;color:var(--cs-ink)}
  .cs-carta{position:relative;border:1px solid var(--cs-line);border-radius:16px;padding:30px 22px;margin-bottom:16px;text-align:center;
    background:radial-gradient(120% 90% at 50% 0%,rgba(201,168,106,.14),rgba(8,9,13,.30) 70%)}
  .cs-carta .cs-tag{display:inline-block}
  .cs-frase-g{font-family:'EB Garamond',Georgia,serif;font-size:1.5rem;line-height:1.35;color:#fff;margin-top:16px;text-shadow:0 1px 10px rgba(0,0,0,.5)}
  .cs-verso{border:1px solid var(--cs-line);border-radius:16px;padding:6px 18px;background:rgba(8,9,13,.28)}
  .cs-campo{padding:13px 0;border-bottom:1px solid rgba(201,168,106,.14)}
  .cs-campo:last-child{border-bottom:none}
  .cs-label{font-family:'Cinzel',Georgia,serif;font-size:.64rem;letter-spacing:.16em;text-transform:uppercase;color:var(--cs-gold);margin-bottom:3px}
  .cs-val{font-size:1rem;line-height:1.5;color:var(--cs-ink)}
  .cs-nav{display:flex;justify-content:space-between;gap:10px;margin-top:16px}
  .cs-nav button{flex:1;background:none;border:1px solid var(--cs-line);color:var(--cs-gold2);border-radius:10px;padding:11px;cursor:pointer;font-family:inherit;font-size:.9rem;letter-spacing:.03em}
  .cs-nav button:hover:not([disabled]){border-color:var(--cs-gold)}
  .cs-nav button[disabled]{opacity:.3;cursor:default}
  `;
  function ensureCSS(){ if(!document.getElementById('cs-styles')){ const s=document.createElement('style'); s.id='cs-styles'; s.textContent=CSS; document.head.appendChild(s); } }
  function esc(t){ return (t||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }

  window.abrirCartas = function(host, opts){
    opts = opts || {};
    ensureCSS();
    let cat=null, idx=null;
    const catNome = id => { const c=DATA.cats.find(x=>x.id===id); return c?c.nome:''; };
    const cartasDe = id => DATA.cartas.filter(c=>c.cat===id);
    const wrap = inner => { host.innerHTML = '<div class="cs-root">'+inner+'</div>'; };
    const campo = (l,v) => `<div class="cs-campo"><div class="cs-label">${esc(l)}</div><div class="cs-val">${esc(v)}</div></div>`;

    function home(){
      wrap(`
        <div class="cs-top"><button class="cs-sair">‹ voltar</button><div class="cs-title">${esc(opts.titulo||'Cartas sistêmicas')}</div><span style="min-width:40px"></span></div>
        ${opts.subtitulo?`<p class="cs-sub">${esc(opts.subtitulo)}</p>`:''}
        <div class="cs-cats">
          ${DATA.cats.map(c=>`<button class="cs-cat" data-c="${c.id}"><span class="cs-cat-nome">${esc(c.nome)}</span><span class="cs-cat-n">${cartasDe(c.id).length} cartas</span></button>`).join('')}
        </div>`);
      const sair=host.querySelector('.cs-sair'); if(sair) sair.onclick=()=>opts.onSair&&opts.onSair();
      host.querySelectorAll('.cs-cat').forEach(b=>b.onclick=()=>{cat=b.dataset.c;idx=null;render();});
    }
    function lista(){
      const cs=cartasDe(cat);
      wrap(`
        <div class="cs-top"><button class="cs-back">‹ categorias</button><div class="cs-title">${esc(catNome(cat))}</div><span style="min-width:40px"></span></div>
        <div class="cs-grid">
          ${cs.map((c,i)=>`<button class="cs-mini" data-i="${i}"><span class="cs-tag">${esc(catNome(cat))}</span><span class="cs-frase">${esc(c.f)}</span></button>`).join('')}
        </div>`);
      host.querySelector('.cs-back').onclick=()=>{cat=null;render();};
      host.querySelectorAll('.cs-mini').forEach(b=>b.onclick=()=>{idx=+b.dataset.i;render();});
    }
    function detalhe(){
      const cs=cartasDe(cat), c=cs[idx];
      wrap(`
        <div class="cs-top"><button class="cs-back">‹ ${esc(catNome(cat))}</button><div class="cs-title"></div><span class="cs-count">${idx+1}/${cs.length}</span></div>
        <div class="cs-carta"><span class="cs-tag">${esc(catNome(cat))}</span><div class="cs-frase-g">${esc(c.f)}</div></div>
        <div class="cs-verso">
          ${campo('Intenção',c.i)}
          ${campo('Quando usar',c.q)}
          ${campo('Como conduzir',c.c)}
          ${campo('Pergunta de aprofundamento',c.p)}
          ${campo('Alerta',c.a)}
        </div>
        <div class="cs-nav">
          <button class="cs-prev"${idx===0?' disabled':''}>‹ anterior</button>
          <button class="cs-next"${idx===cs.length-1?' disabled':''}>próxima ›</button>
        </div>`);
      host.querySelector('.cs-back').onclick=()=>{idx=null;render();};
      const pv=host.querySelector('.cs-prev'), nx=host.querySelector('.cs-next');
      if(pv) pv.onclick=()=>{ if(idx>0){idx--;render();} };
      if(nx) nx.onclick=()=>{ if(idx<cs.length-1){idx++;render();} };
    }
    function render(){ if(cat && idx!=null) return detalhe(); if(cat) return lista(); return home(); }
    render();
  };
})();
