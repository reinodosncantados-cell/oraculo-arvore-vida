# Oráculo da Árvore da Vida — versão hospedada (Gemini)

Esta é a versão que roda em site próprio, sem login, com as leituras passando pela
API do Gemini. A sua chave do Gemini fica guardada no servidor, nunca na página, e
há um **código de acesso** para você liberar o oráculo só a quem quiser.

Tudo o que segue é gratuito na escala de um beta.

## O que você vai precisar

- Uma conta Google (para a chave gratuita do Gemini).
- Uma conta no GitHub (gratuita).
- Uma conta na Vercel (gratuita), que é onde o site fica hospedado.

## Passo 1 — Pegar a chave gratuita do Gemini

1. Entre em https://aistudio.google.com com a sua conta Google.
2. No menu, clique em **Get API key** e depois em **Create API key**.
3. Copie a chave e guarde. É gratuita e não pede cartão.

## Passo 2 — Colocar os arquivos no GitHub

1. Em https://github.com, crie um repositório novo (pode ser privado).
2. Envie para ele **todos os arquivos desta pasta**, mantendo a estrutura:
   - `index.html`
   - a pasta `bg/` com as onze imagens
   - a pasta `api/` com o `oraculo.js`
   - `package.json`
   - `README.md`
   (No GitHub dá para arrastar os arquivos pela opção "uploading an existing file".)

## Passo 3 — Publicar na Vercel

1. Entre em https://vercel.com com a sua conta GitHub.
2. Clique em **Add New → Project** e importe o repositório que você acabou de criar.
3. Antes de clicar em Deploy, abra **Environment Variables** e adicione:
   - `GEMINI_API_KEY` = a chave que você copiou no Passo 1
   - `ACCESS_CODE` = um código à sua escolha (por exemplo uma palavra). É o que
     os testadores vão digitar para usar o oráculo.
   - (opcional) `GEMINI_MODEL` = `gemini-2.5-flash` é o padrão. Para o mais barato,
     use `gemini-2.5-flash-lite`.
4. Clique em **Deploy**. Em um minuto a Vercel te dá um endereço, algo como
   `oraculo-arvore-da-vida.vercel.app`.

## Passo 4 — Compartilhar

Mande aos testadores **o endereço** e **o código de acesso**. Eles abrem o link,
digitam o código na tela inicial, e usam. Sem login, sem instalar nada.

## Ajustes depois

- **Trocar quem tem acesso:** mude `ACCESS_CODE` nas Environment Variables da Vercel
  e clique em Redeploy. O código antigo deixa de funcionar na hora.
- **Baratear ou melhorar a leitura:** troque `GEMINI_MODEL` entre
  `gemini-2.5-flash-lite` (mais barato) e `gemini-2.5-flash` (melhor).
- **Migrar para o Claude pago** mais adiante: é trocar o conteúdo do arquivo
  `api/oraculo.js` pela versão que fala com a API da Anthropic. Me avise que eu
  preparo esse arquivo.

## Observações honestas

- O Gemini gratuito tem limites de requisições por minuto e por dia. Para poucas
  pessoas em horários diferentes, não é problema. Se muita gente consultar ao mesmo
  tempo, pode aparecer um erro temporário ("oráculo concorrido"); basta tentar de novo.
- O site não coleta nem guarda dados de quem consulta. O texto da consulta passa
  pelo Gemini apenas para gerar a leitura.
