// Backend do Oráculo da Árvore da Vida e do Campo — chama a API do Gemini com a chave do servidor.
// A chave NUNCA vai para a página; fica só aqui, nas variáveis de ambiente.
//
// Variáveis de ambiente (configuradas no painel da hospedagem, nunca no código):
//   GEMINI_API_KEY     — a sua chave do Google AI Studio (obrigatória)
//   ACCESS_CODE        — o código de acesso que você entrega aos testadores (obrigatório)
//   GEMINI_MODEL       — opcional; padrão "gemini-3.5-flash-lite" (modelo de texto gratuito atual)
//   GEMINI_MODEL_DEEP  — opcional; modelo de texto mais forte usado só nas chamadas pesadas
//                        (elenco, leitura, devolutiva). Exige cobrança ativa na conta Gemini.
//                        Se não for definido, ou se a chamada falhar, cai para GEMINI_MODEL.
//   GEMINI_IMAGE_MODEL — opcional; padrão "gemini-2.5-flash-image" (Nano Banana, imagem com limite)
//
// A página manda { code, prompt } para texto gratuito; { code, prompt, model:"deep" } para texto
// com o modelo forte; ou { code, prompt, kind:"image" } para gerar imagem.

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }

  const KEY = process.env.GEMINI_API_KEY || "";
  const ACCESS = process.env.ACCESS_CODE || "";
  const TEXT_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const DEEP_MODEL = process.env.GEMINI_MODEL_DEEP || "";
  const IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  body = body || {};

  if (!KEY) { res.status(500).json({ error: "missing_key" }); return; }

  // Porta de acesso: só passa quem tem o código.
  if (ACCESS && body.code !== ACCESS) {
    res.status(401).json({ error: "bad_code" });
    return;
  }

  // Validação leve do código (usada pela tela de entrada), sem chamar o modelo.
  if (body.check) { res.status(200).json({ ok: true }); return; }

  const prompt = (body.prompt || "").toString();
  if (!prompt) { res.status(400).json({ error: "no_prompt" }); return; }
  if (prompt.length > 20000) { res.status(413).json({ error: "too_long" }); return; }
  if (body.image && String(body.image).length > 8000000) { res.status(413).json({ error: "image_too_big" }); return; }

  const wantImage = body.kind === "image";
  // Imagem de ENTRADA (visão): quando a página manda body.image, usamos o modelo forte (multimodal).
  const hasInputImage = !!body.image && !wantImage;
  const wantDeep = body.model === "deep" || hasInputImage;

  // Monta as partes da mensagem: texto e, quando houver, a imagem de entrada para leitura.
  function buildParts() {
    const parts = [{ text: prompt }];
    if (hasInputImage) {
      let data = String(body.image), mime = body.mime || "image/jpeg";
      const m = /^data:([^;]+);base64,(.*)$/.exec(data);
      if (m) { mime = m[1]; data = m[2]; }
      parts.push({ inlineData: { mimeType: mime, data } });
    }
    return parts;
  }

  async function callModel(modelName, generationConfig) {
    const url = "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(modelName) + ":generateContent?key=" + encodeURIComponent(KEY);
    const gr = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: buildParts() }],
        generationConfig
      })
    });
    return gr;
  }

  // ---- Imagem ----
  if (wantImage) {
    try {
      const gr = await callModel(IMAGE_MODEL, { responseModalities: ["TEXT", "IMAGE"] });
      if (gr.status === 429) { res.status(429).json({ error: "rate_limited" }); return; }
      if (!gr.ok) { const t = await gr.text(); res.status(502).json({ error: "upstream", detail: t.slice(0, 300) }); return; }
      const gj = await gr.json();
      const parts = (((gj.candidates || [])[0] || {}).content || {}).parts || [];
      const img = parts.find(p => (p.inlineData && p.inlineData.data) || (p.inline_data && p.inline_data.data));
      const inline = img && (img.inlineData || img.inline_data);
      if (!inline || !inline.data) { res.status(502).json({ error: "no_image" }); return; }
      const mime = inline.mimeType || inline.mime_type || "image/png";
      res.status(200).json({ image: "data:" + mime + ";base64," + inline.data });
    } catch (e) {
      res.status(500).json({ error: "server", detail: String(e).slice(0, 300) });
    }
    return;
  }

  // ---- Texto ----
  const genDeep = { temperature: 0.75, maxOutputTokens: 4096 };
  const genBase = { temperature: 0.9, maxOutputTokens: 2048 };

  async function readText(gr) {
    const gj = await gr.json();
    const parts = (((gj.candidates || [])[0] || {}).content || {}).parts || [];
    return parts.map(p => p.text || "").join("");
  }

  try {
    // Chamada pesada: tenta o modelo forte; se não houver ou falhar, cai para o gratuito.
    if (wantDeep) {
      const deepName = DEEP_MODEL || "gemini-3.5-flash";
      try {
        const gr = await callModel(deepName, genDeep);
        if (gr.ok) { res.status(200).json({ text: await readText(gr), model: deepName }); return; }
      } catch (e) { /* cai para o modelo base abaixo */ }
    }
    const gr = await callModel(TEXT_MODEL, wantDeep ? genDeep : genBase);
    if (gr.status === 429) { res.status(429).json({ error: "rate_limited" }); return; }
    if (!gr.ok) { const t = await gr.text(); res.status(502).json({ error: "upstream", detail: t.slice(0, 300) }); return; }
    res.status(200).json({ text: await readText(gr), model: "base" });
  } catch (e) {
    res.status(500).json({ error: "server", detail: String(e).slice(0, 300) });
  }
};
