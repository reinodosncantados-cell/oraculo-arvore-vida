// Ilustrações do Diário de um Relacionamento: cenas em SVG, sem imagens externas.
// Cada cena se anima só com CSS (classes a-*). Camadas p1 (fundo) e p3 (frente)
// acompanham o dedo ou o mouse; um toque na cena faz o casal pular e solta corações.
(function () {
  const defs = `
  <linearGradient id="g-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd9c4"/><stop offset=".6" stop-color="#f8e6d6"/><stop offset="1" stop-color="#f7efe8"/></linearGradient>
  <linearGradient id="g-noite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2f3a"/><stop offset="1" stop-color="#8a4f4f"/></linearGradient>
  <linearGradient id="g-salvia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5eee0"/><stop offset="1" stop-color="#f7efe8"/></linearGradient>
  <radialGradient id="g-sol"><stop offset="0" stop-color="#ffe6a8"/><stop offset=".55" stop-color="#f6b98a"/><stop offset="1" stop-color="#f6b98a" stop-opacity="0"/></radialGradient>
  <radialGradient id="g-luz"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>`;
  const COR = ["#c0614a", "#e8a99a", "#f2c46d", "#7f9a7a"];
  const cor = (id, x, y, s = 1, c = "#c0614a", cls = "") =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M0 6C-6 0-12-2-12-8a6 6 0 0 1 12-1 6 6 0 0 1 12 1c0 6-6 8-12 14z" fill="${c}"/></g>`;

  // Duas pessoas estilizadas, sem marca de gênero, com olhos que piscam e bochechas coradas.
  // a-pula: balanço leve; com um toque na cena, os dois dão um pulinho.
  const pessoa = (corpo, corCorpo, cabeca, hx, hy, r, olhar, cls, atraso) => `<g class="${cls}">
    <path d="${corpo}" fill="${corCorpo}"/><circle cx="${hx}" cy="${hy}" r="${r}" fill="${cabeca}"/>
    <g class="a-olho" style="animation-delay:${atraso}s"><circle cx="${hx - 3 + olhar}" cy="${hy - 1}" r="1.5" fill="#2b1f1f"/><circle cx="${hx + 4 + olhar}" cy="${hy - 1}" r="1.5" fill="#2b1f1f"/></g>
    <circle class="a-cora" cx="${hx - 5 + olhar}" cy="${hy + 4}" r="2.4" fill="#f0a08e"/><circle class="a-cora" cx="${hx + 6 + olhar}" cy="${hy + 4}" r="2.4" fill="#f0a08e"/>
    <path d="M${hx - 1 + olhar} ${hy + 5}q2 2 4 0" stroke="#2b1f1f" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`;
  const par = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="p3"><g class="a-pula">
    ${pessoa("M-30 40c0-22 8-34 20-34s20 12 20 34z", "#c0614a", "#7a4a3e", -10, -6, 11, 1.5, "a-inclina-e", 0)}
    ${pessoa("M-2 40c0-20 8-31 19-31s19 11 19 31z", "#7f9a7a", "#4f3a34", 17, -2, 10, -1.5, "a-inclina-d", .3)}
    <path d="M2 24c3 3 6 3 9 0" stroke="#3a2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="a-mao">${cor("", 6.5, 14, .35, "#f2c46d")}</g></g></g></g>`;
  const coracoesSobem = (n, x0, larg, y) => Array.from({ length: n }, (_, i) =>
    `<g class="a-sobe" style="animation-delay:${(i * 1.3).toFixed(1)}s">${cor("", x0 + (i * larg) / n, y, .7 + (i % 3) * .2, i % 2 ? "#e8a99a" : "#c0614a")}</g>`).join("");
  const brilhos = pts => pts.map(([x, y, d]) => `<g transform="translate(${x} ${y})"><path class="a-pisca" style="animation-delay:${d}s" d="M0-7L2-2 7 0 2 2 0 7-2 2-7 0-2-2z" fill="#f2c46d"/></g>`).join("");
  // Pássaros que cruzam o céu batendo asas.
  const aves = lista => lista.map(([y, d, dur, s]) => `<g class="a-voo" style="animation-delay:${d}s;animation-duration:${dur}s"><g transform="translate(0 ${y}) scale(${s})"><g class="a-asa">
    <path d="M-10 0q5-6 10 0q5-6 10 0" stroke="#7a6560" stroke-width="2" fill="none" stroke-linecap="round"/></g></g></g>`).join("");
  // Borboletas que passeiam pela cena.
  const borboletas = lista => lista.map(([x, y, c, d]) => `<g transform="translate(${x} ${y})"><g class="a-borboleta" style="animation-delay:${d}s"><g class="a-bater">
    <ellipse cx="-4" cy="-2" rx="5" ry="4" fill="${c}"/><ellipse cx="4" cy="-2" rx="5" ry="4" fill="${c}"/><ellipse cx="-3" cy="3" rx="3" ry="2.5" fill="${c}" opacity=".8"/><ellipse cx="3" cy="3" rx="3" ry="2.5" fill="${c}" opacity=".8"/></g>
    <rect x="-.7" y="-4" width="1.4" height="9" rx=".7" fill="#3a2b2b"/></g></g>`).join("");
  // Fileira de capim que balança na frente da cena.
  const capim = (y, cor1, cor2, x0 = 6, passo = 18) => `<g class="p3">${Array.from({ length: 22 }, (_, i) => {
    const x = x0 + i * passo + (i % 3) * 4, h = 10 + (i * 7) % 9;
    return `<path class="a-grama" style="animation-delay:${((i * .23) % 2).toFixed(2)}s" d="M${x} ${y}q${i % 2 ? 3 : -3} ${-h / 2} ${i % 2 ? 1 : -1} ${-h}q${i % 2 ? 2 : -2} ${h / 2} 3 ${h}z" fill="${i % 3 ? cor1 : cor2}"/>`;
  }).join("")}</g>`;
  // Vagalumes que vagueiam e acendem.
  const vagalumes = lista => lista.map(([x, y, d]) => `<g transform="translate(${x} ${y})"><g class="a-vagalume" style="animation-delay:${d}s">
    <circle r="6" fill="url(#g-luz)"/><circle r="1.8" fill="#ffe6a8"/></g></g>`).join("");

  const ARTE = {
    entrada: `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>${defs}</defs>
      <g class="p1"><circle cx="200" cy="100" r="96" fill="url(#g-sol)" class="a-respira"/>${aves([[40, 0, 16, .8], [58, 5, 19, .6], [30, 10, 22, .7]])}</g>
      <ellipse cx="200" cy="206" rx="170" ry="26" fill="#ecd2c1"/>
      <path d="M158 196V108" stroke="#7a4a3e" stroke-width="10" stroke-linecap="round"/>
      <path d="M158 150l-24-20M158 134l26-24" stroke="#7a4a3e" stroke-width="6" stroke-linecap="round"/>
      <g class="a-balanca"><circle cx="124" cy="104" r="30" fill="#8faa88"/><circle cx="194" cy="100" r="32" fill="#8faa88"/><circle cx="158" cy="80" r="44" fill="#7f9a7a"/>
      <g class="a-pulsa">${cor("", 146, 70, 1.1)}</g>${cor("", 182, 94, .9, "#e8a99a")}${cor("", 124, 100, .8, "#e8a99a")}<g class="a-pulsa" style="animation-delay:.6s">${cor("", 196, 64, .8)}</g></g>
      ${[0, 1, 2, 3, 4].map(i => `<g class="a-cai" style="animation-delay:${i * 1.3}s">${cor("", 112 + i * 24, 122, .7, i % 2 ? "#c0614a" : "#e8a99a")}</g>`).join("")}
      ${borboletas([[90, 150, "#e8a99a", 0], [320, 120, "#f2c46d", 2.4]])}
      ${par(246, 166, .95)}${coracoesSobem(3, 232, 40, 128)}${capim(212, "#c9b39f", "#b79c86", 52, 13.5)}</svg>`,

    hoje: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>
      <rect width="400" height="160" fill="url(#g-ceu)"/>
      <g class="p1"><g class="a-gira" style="transform-origin:300px 70px">${Array.from({ length: 12 }, (_, i) => `<rect x="298" y="18" width="4" height="16" rx="2" fill="#f6c89a" transform="rotate(${i * 30} 300 70)"/>`).join("")}</g>
      <circle cx="300" cy="70" r="40" fill="url(#g-sol)" class="a-respira"/><circle cx="300" cy="70" r="22" fill="#f7c27e"/>
      <g class="a-nuvem"><ellipse cx="80" cy="40" rx="30" ry="9" fill="#fff" opacity=".8"/><ellipse cx="96" cy="34" rx="18" ry="9" fill="#fff" opacity=".8"/></g>
      <g class="a-nuvem" style="animation-duration:26s;animation-delay:-9s"><ellipse cx="200" cy="24" rx="22" ry="7" fill="#fff" opacity=".7"/><ellipse cx="212" cy="19" rx="13" ry="7" fill="#fff" opacity=".7"/></g>
      ${aves([[30, 0, 13, .8], [46, 1.2, 13, .6], [22, 7, 17, .7]])}</g>
      <path d="M0 132c70-30 140-32 220-16s130 20 180 6v38H0z" fill="#e8bfa8"/>
      <path d="M0 146c90-20 190-20 260-8s100 10 140 4v18H0z" fill="#d9a58c"/>
      ${borboletas([[120, 104, "#c0614a", 0], [290, 112, "#7f9a7a", 3]])}
      ${par(196, 96, 1.05)}${coracoesSobem(3, 178, 50, 62)}${capim(160, "#c9917a", "#b97f68")}</svg>`,

    adois: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>
      <rect width="400" height="160" fill="url(#g-salvia)"/>
      <g class="p1"><g class="a-nuvem" style="animation-duration:22s"><ellipse cx="60" cy="26" rx="24" ry="7" fill="#fff" opacity=".8"/><ellipse cx="74" cy="21" rx="14" ry="7" fill="#fff" opacity=".8"/></g>
      ${aves([[18, 2, 15, .6]])}</g>
      <path d="M0 140h400v20H0z" fill="#c9d6c2"/>
      ${[0, 1, 2].map(i => `<circle class="a-fumaca" style="animation-delay:${i * 1.2}s" cx="246" cy="34" r="${6 + i}" fill="#fff" opacity=".7"/>`).join("")}
      <rect x="236" y="38" width="14" height="26" fill="#a94f3a"/>
      <path d="M150 80l70-46 70 46z" fill="#c0614a"/><rect x="160" y="78" width="120" height="64" rx="4" fill="#fffaf5"/>
      <rect x="174" y="92" width="26" height="22" rx="3" fill="#ffd98a" class="a-luz"/><rect x="240" y="92" width="26" height="22" rx="3" fill="#ffd98a" class="a-luz" style="animation-delay:1.4s"/>
      <path d="M187 92v22M174 103h26M253 92v22M240 103h26" stroke="#fffaf5" stroke-width="2"/>
      <rect x="208" y="104" width="24" height="38" rx="3" fill="#7a4a3e"/><circle cx="227" cy="124" r="1.6" fill="#f2c46d"/>
      <g class="a-pulsa">${cor("", 220, 86, .8)}</g>
      <path d="M20 66q70 18 120 0" stroke="#7a6560" stroke-width="1.5" fill="none"/>
      <g class="a-balanca-l" style="transform-origin:52px 72px"><path d="M42 72h20v18H42z" fill="#e8a99a"/><path d="M42 72l-6 6M62 72l6 6" stroke="#e8a99a" stroke-width="6" stroke-linecap="round"/></g>
      <g class="a-balanca-l" style="transform-origin:104px 72px;animation-delay:.8s"><path d="M94 72h20v18H94z" fill="#7f9a7a"/><path d="M94 72l-6 6M114 72l6 6" stroke="#7f9a7a" stroke-width="6" stroke-linecap="round"/></g>
      <g transform="translate(76 70)"><g class="a-saltita"><ellipse cx="0" cy="-5" rx="6" ry="5" fill="#a94f3a"/><circle cx="4" cy="-9" r="3.5" fill="#a94f3a"/><path d="M7-9l3 1-3 1z" fill="#f2c46d"/><circle cx="5" cy="-10" r=".9" fill="#fff"/></g></g>
      <g transform="translate(318 96)"><rect width="56" height="44" rx="6" fill="#fffaf5" stroke="#ead9cc"/>
      <path class="a-check" d="M10 14l5 5 9-10" stroke="#7f9a7a" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="24" stroke-dashoffset="24"/>
      <path class="a-check" style="animation-delay:1s" d="M10 32l5 5 9-10" stroke="#7f9a7a" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="24" stroke-dashoffset="24"/>
      <path d="M30 15h18M30 33h14" stroke="#ead9cc" stroke-width="3" stroke-linecap="round"/></g>
      ${[[150, 140], [292, 140], [140, 140], [302, 140]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="a-grama" style="animation-delay:${i * .4}s"><path d="M0 0V-12" stroke="#7f9a7a" stroke-width="2"/><circle cy="-14" r="4" fill="${COR[i % 3]}"/></g></g>`).join("")}</svg>`,

    presente: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>
      <rect width="400" height="160" fill="url(#g-ceu)"/>
      <g class="p1">${brilhos([[150, 40, 0], [260, 30, .7], [290, 80, 1.4], [120, 90, 2.1], [330, 50, 1], [40, 40, 1.8]])}
      <g transform="translate(46 120)"><g class="a-balao"><path d="M0 0q-4 20 2 40" stroke="#7a6560" stroke-width="1" fill="none"/><ellipse cx="0" cy="-10" rx="12" ry="14" fill="#e8a99a"/><path d="M-2 3h4l-2 3z" fill="#e8a99a"/><ellipse cx="-4" cy="-15" rx="3" ry="4" fill="#fff" opacity=".5"/></g></g></g>
      ${Array.from({ length: 10 }, (_, i) => `<rect class="a-confete" style="--dx:${(i - 4.5) * 14}px;--dy:${-50 - (i % 4) * 14}px;--r:${i % 2 ? 260 : -220}deg" x="200" y="74" width="5" height="8" rx="1" fill="${COR[i % 4]}"/>`).join("")}
      <rect x="166" y="84" width="76" height="58" rx="6" fill="#c0614a"/><rect x="198" y="84" width="12" height="58" fill="#f2c46d"/>
      <g class="a-tampa" style="transform-origin:204px 84px"><rect x="160" y="70" width="88" height="18" rx="5" fill="#a94f3a"/><rect x="198" y="70" width="12" height="18" fill="#f2c46d"/>
      <path d="M204 70c-14-20-34-12-24-2 6 6 24 2 24 2zM204 70c14-20 34-12 24-2-6 6-24 2-24 2z" fill="#f2c46d"/></g>
      <g transform="translate(84 70)"><g class="a-balanca"><path d="M0 70L-6 10M0 70L6 12M0 70L-16 20M0 70L14 24" stroke="#7f9a7a" stroke-width="3"/>
      <circle cx="-6" cy="10" r="9" fill="#e8a99a" class="a-respira"/><circle cx="6" cy="10" r="8" fill="#c0614a"/><circle cx="-16" cy="20" r="8" fill="#f2c46d" class="a-respira" style="animation-delay:1s"/><circle cx="14" cy="22" r="8" fill="#e8a99a"/>
      <path d="M-12 50h24l-6 24h-12z" fill="#fffaf5" stroke="#ead9cc"/></g></g>
      <g transform="translate(316 86)"><g class="a-flutua"><rect x="-26" y="-18" width="52" height="36" rx="4" fill="#fffaf5" stroke="#e8a99a"/><path d="M-26-18L0 4l26-22" stroke="#e8a99a" fill="none" stroke-width="2"/><g class="a-pulsa">${cor("", 0, 2, .7)}</g></g></g>
      ${coracoesSobem(3, 300, 36, 66)}
      <path d="M0 146h400v14H0z" fill="#e8bfa8"/></svg>`,

    diario: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>
      <rect width="400" height="160" fill="url(#g-salvia)"/>
      <circle cx="322" cy="56" r="44" fill="url(#g-luz)" class="a-respira"/>
      ${[0, 1, 2, 3].map(i => `<g class="a-sobe" style="animation-delay:${i * 1.1}s"><circle cx="${312 + i * 7}" cy="54" r="1.6" fill="#f2c46d"/></g>`).join("")}
      <path d="M316 82c-6-10 6-16 6-28 6 10 10 18 4 28z" fill="#f2a65a" class="a-chama"/><rect x="310" y="82" width="22" height="46" rx="3" fill="#fffaf5" stroke="#ead9cc"/>
      <path d="M100 136l100-12 100 12V66l-100-12-100 12z" fill="#fffaf5" stroke="#ead9cc" stroke-width="2"/><path d="M200 54v70" stroke="#ead9cc" stroke-width="2"/>
      ${[0, 1, 2, 3].map(i => `<path d="M116 ${78 + i * 12}q36-4 70-2" stroke="#c9b6aa" stroke-width="2" fill="none"/>`).join("")}
      <path class="a-escreve" d="M214 78q36-4 70 2M214 90q30-3 60 1M214 102q36-4 66 2" stroke="#a94f3a" stroke-width="2" fill="none" stroke-dasharray="200" stroke-dashoffset="200"/>
      <g class="a-pulsa" style="animation-delay:2s">${cor("", 262, 118, .55, "#e8a99a")}</g>
      <path class="a-pagina" d="M200 54l100 12v70l-100-12z" fill="#fffaf5" stroke="#ead9cc" stroke-width="2"/>
      <g class="a-caneta"><path d="M268 112l34-40 6 5-34 40-8 3z" fill="#7a4a3e"/></g>
      <g transform="translate(70 92)"><path class="a-cadeado" d="M-8 0v-7a8 8 0 0 1 16 0v7" stroke="#7f9a7a" stroke-width="4" fill="none"/><rect x="-14" y="0" width="28" height="22" rx="4" fill="#7f9a7a"/><circle cy="10" r="3" fill="#fffaf5"/></g>
      ${borboletas([[36, 128, "#e8a99a", 1]])}</svg>`,

    escola: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>
      <rect width="400" height="160" fill="url(#g-ceu)"/>
      <g class="p1">${brilhos([[60, 30, .2], [340, 36, 1.1], [300, 110, 2], [90, 120, 1.6]])}</g>
      <g transform="translate(130 80)"><g class="a-gira-l"><circle r="42" fill="#fffaf5" stroke="#e8a99a" stroke-width="3"/>
      <path d="M0-36L7 0 0 36-7 0z" fill="#c0614a"/><path d="M-36 0L0-7 36 0 0 7z" fill="#e8a99a"/></g><circle r="5" fill="#3a2b2b"/></g>
      <g transform="translate(220 92)"><g class="a-livro"><rect width="110" height="16" rx="3" fill="#7f9a7a"/><path d="M12 4h70" stroke="#fffaf5" stroke-width="2"/></g>
      <g class="a-livro" style="animation-delay:.15s"><rect x="6" y="-16" width="100" height="16" rx="3" fill="#c0614a"/><path d="M18-12h60" stroke="#fffaf5" stroke-width="2"/></g>
      <g class="a-livro" style="animation-delay:.3s"><rect x="-2" y="-32" width="104" height="16" rx="3" fill="#e8a99a"/><path d="M10-28h70" stroke="#fffaf5" stroke-width="2"/></g></g>
      <g transform="translate(206 46)"><g class="a-fala"><rect x="-22" y="-14" width="44" height="24" rx="10" fill="#fffaf5" stroke="#e8a99a"/><path d="M-6 10l-4 8 10-8z" fill="#fffaf5" stroke="#e8a99a"/>
      <circle class="a-pisca" cx="-9" cy="-2" r="2.4" fill="#c0614a"/><circle class="a-pisca" style="animation-delay:.3s" cx="0" cy="-2" r="2.4" fill="#c0614a"/><circle class="a-pisca" style="animation-delay:.6s" cx="9" cy="-2" r="2.4" fill="#c0614a"/></g></g>
      <g transform="translate(306 42)"><g class="a-fala" style="animation-delay:3s"><rect x="-20" y="-14" width="40" height="24" rx="10" fill="#fffaf5" stroke="#7f9a7a"/><path d="M6 10l4 8-10-8z" fill="#fffaf5" stroke="#7f9a7a"/>${cor("", 0, -4, .55)}</g></g>
      <g class="a-flutua" style="animation-delay:.6s">${cor("", 364, 100, .9)}</g>
      <path d="M0 140h400v20H0z" fill="#e8bfa8"/>${capim(160, "#c9917a", "#b97f68")}</svg>`,

    apimentar: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>
      <rect width="400" height="160" fill="url(#g-noite)"/>
      <g class="p1">${Array.from({ length: 16 }, (_, i) => `<circle class="a-pisca" style="animation-delay:${(i * .37) % 3}s" cx="${(i * 53) % 400}" cy="${12 + (i * 29) % 70}" r="${1 + (i % 3) * .6}" fill="#ffe6c8"/>`).join("")}
      <g class="a-cadente"><path d="M120 18l-26 12" stroke="#ffe6c8" stroke-width="2" stroke-linecap="round"/><circle cx="120" cy="18" r="2" fill="#fff"/></g>
      <g class="a-cadente" style="animation-delay:4s"><path d="M260 30l-22 10" stroke="#ffe6c8" stroke-width="1.6" stroke-linecap="round"/><circle cx="260" cy="30" r="1.6" fill="#fff"/></g>
      <circle cx="330" cy="40" r="20" fill="#ffe6c8"/><circle cx="340" cy="34" r="18" fill="url(#g-noite)"/></g>
      ${[[150, 84], [250, 94]].map(([x, y], i) => `<circle cx="${x}" cy="${y - 20}" r="38" fill="url(#g-luz)" class="a-respira" style="animation-delay:${i}s"/>
      <path class="a-chama" style="animation-delay:${i * .5}s" d="M${x} ${y}c-8-10 0-18 0-30 8 10 10 20 0 30z" fill="#f2a65a"/>
      <rect x="${x - 10}" y="${y}" width="20" height="${150 - y}" rx="3" fill="#fffaf5"/>`).join("")}
      ${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${60 + i * 58} 0)"><ellipse class="a-petala" style="animation-delay:${(i * 1.1).toFixed(1)}s" cx="0" cy="10" rx="4" ry="2.6" fill="${i % 2 ? "#e8a99a" : "#c0614a"}"/></g>`).join("")}
      ${cor("", 200, 112, 1.4, "#e8a99a", "a-pulsa")}
      <path d="M0 150h400v10H0z" fill="#3a2b2b" opacity=".4"/></svg>`,

    guia: `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>
      <rect width="400" height="160" fill="url(#g-salvia)"/>
      <circle cx="200" cy="70" r="70" fill="url(#g-luz)" opacity=".6" class="a-respira"/>
      <g class="a-balanca">
      <path d="M200 120V54" stroke="#5f7a5a" stroke-width="4"/>
      <path d="M200 96c-30-4-44-22-40-36 18 2 36 14 40 36z" fill="#7f9a7a"/><path d="M200 84c28-4 42-22 38-36-18 2-34 14-38 36z" fill="#8faa88"/>
      <path d="M200 62c-18-6-24-20-18-30 12 4 20 14 18 30z" fill="#9db795"/><path d="M200 58c14-8 18-22 12-30-10 6-14 16-12 30z" fill="#7f9a7a"/>
      <g class="a-pulsa"><circle cx="200" cy="40" r="7" fill="#e8a99a"/><circle cx="200" cy="40" r="2.6" fill="#f2c46d"/></g></g>
      <path d="M170 118h60l-8 32h-44z" fill="#c0614a"/><rect x="166" y="114" width="68" height="8" rx="3" fill="#a94f3a"/>
      <g transform="translate(286 62)"><g class="a-regador"><rect width="30" height="22" rx="4" fill="#7f9a7a"/><path d="M0 6l-26-10" stroke="#7f9a7a" stroke-width="5" stroke-linecap="round"/><path d="M30 4q12 8 0 16" stroke="#5f7a5a" stroke-width="3" fill="none"/></g></g>
      ${[0, 1, 2].map(i => `<circle class="a-gota" style="animation-delay:${(1.5 + i * .25).toFixed(2)}s" cx="${258 + i * 5}" cy="56" r="2" fill="#9cc3d5"/>`).join("")}
      ${vagalumes([[150, 50, 0], [250, 40, 1.5], [120, 100, 3], [300, 110, 2.2]])}
      ${borboletas([[106, 112, "#e8a99a", .5]])}
      <path d="M0 150h400v10H0z" fill="#c9d6c2"/></svg>`
  };

  // Jardim do casal: cresce com o que os dois fazem juntos (tarefas, mural, presentes, práticas).
  function jardim(n) {
    const fase = n >= 30 ? 5 : n >= 18 ? 4 : n >= 10 ? 3 : n >= 5 ? 2 : n >= 2 ? 1 : 0;
    const flores = [[-30, 74], [28, 66], [-8, 46], [40, 92], [-44, 98], [12, 30]].slice(0, Math.max(0, fase - 1) + (fase >= 4 ? 2 : 0));
    const altura = [8, 34, 58, 78, 92, 100][fase];
    const y0 = Math.max(0, 70 - altura);
    return { fase, svg: `<svg viewBox="-80 ${y0} 160 ${150 - y0}" class="jardim-svg" aria-hidden="true">
      <ellipse cx="0" cy="136" rx="62" ry="8" fill="#e8d3c3"/>
      <g class="a-balanca">
      ${fase === 0 ? `<ellipse cx="0" cy="128" rx="7" ry="5" fill="#a07a5a"/><path d="M0 126c-2-8-10-12-16-10 2 8 10 12 16 10zM0 126c2-8 10-12 16-10-2 8-10 12-16 10z" fill="#8faa88"/>` : `<path d="M0 130V${130 - altura}" stroke="#5f7a5a" stroke-width="4" stroke-linecap="round"/>`}
      ${fase >= 1 ? `<path d="M0 ${130 - altura * .4}c-20-2-30-14-28-24 14 2 26 10 28 24z" fill="#7f9a7a"/><path d="M0 ${130 - altura * .55}c20-2 30-14 28-24-14 2-26 10-28 24z" fill="#8faa88"/>` : ""}
      ${fase >= 2 ? `<path d="M0 ${130 - altura * .75}c-18 0-26-12-24-20 12 0 22 8 24 20z" fill="#9db795"/><path d="M0 ${130 - altura * .85}c16-2 24-12 22-20-12 2-20 8-22 20z" fill="#7f9a7a"/>` : ""}
      ${flores.map(([x, y], i) => `<g class="a-surge" style="animation-delay:${i * .15}s"><path d="M0 ${130 - altura * .6}L${x} ${y}" stroke="#5f7a5a" stroke-width="2"/><g class="a-respira" style="animation-delay:${i * .5}s"><circle cx="${x}" cy="${y}" r="9" fill="${i % 2 ? "#e8a99a" : "#c0614a"}"/><circle cx="${x}" cy="${y}" r="3.5" fill="#f2c46d"/></g></g>`).join("")}
      ${fase >= 3 ? `<g transform="translate(0 ${126 - altura}) scale(1.1)"><path d="M0 6C-6 0-12-2-12-8a6 6 0 0 1 12-1 6 6 0 0 1 12 1c0 6-6 8-12 14z" fill="#c0614a" class="a-pulsa"/></g>` : ""}
      </g>
      ${fase >= 2 ? borboletas([[-50, 40 + y0, "#e8a99a", 0]]) : ""}
      ${fase >= 4 ? borboletas([[46, 50 + y0, "#f2c46d", 2]]) : ""}
      <path d="M-34 130h68l-8 18h-52z" fill="#c0614a"/></svg>` };
  }

  const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Corações que sobem da tela quando algo bom acontece.
  function festa(x, y) {
    if (calmo()) return;
    const cx = x ?? innerWidth / 2, cy = y ?? innerHeight * .6;
    for (let i = 0; i < 12; i++) {
      const s = document.createElement("span");
      s.className = "festa"; s.textContent = ["❤", "♥", "✦", "❀"][i % 4];
      s.style.left = cx + "px"; s.style.top = cy + "px";
      s.style.setProperty("--dx", (Math.random() * 160 - 80).toFixed(0) + "px");
      s.style.setProperty("--dy", (-120 - Math.random() * 120).toFixed(0) + "px");
      s.style.color = COR[i % 4];
      s.style.animationDelay = (i * 40) + "ms";
      document.body.appendChild(s); setTimeout(() => s.remove(), 1700);
    }
  }

  // Profundidade: as camadas seguem o dedo ou o mouse sobre a cena.
  const CENA = ".heroi, .logo.cena";
  document.addEventListener("pointermove", e => {
    if (calmo()) return;
    const el = e.target.closest && e.target.closest(CENA); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5).toFixed(3));
    el.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5).toFixed(3));
  }, { passive: true });
  document.addEventListener("pointerout", e => {
    const el = e.target.closest && e.target.closest(CENA);
    if (el && !el.contains(e.relatedTarget)) { el.style.setProperty("--px", 0); el.style.setProperty("--py", 0); }
  });
  // Toque na cena: o casal pula e sobem corações de onde o dedo tocou.
  document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest(CENA); if (!el || calmo()) return;
    el.classList.remove("toque"); void el.offsetWidth; el.classList.add("toque");
    setTimeout(() => el.classList.remove("toque"), 900);
    festa(e.clientX, e.clientY);
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (_) {}
  });

  window.ARTE = ARTE; window.JARDIM = jardim; window.FESTA = festa;
})();
