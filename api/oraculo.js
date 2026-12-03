// Backend do Oráculo da Árvore da Vida — chama a API do Gemini com a chave do servidor.
// A chave NUNCA vai para a página; fica só aqui, nas variáveis de ambiente.
//
// Variáveis de ambiente (configuradas no painel da hospedagem, nunca no código):
//   GEMINI_API_KEY     — a sua chave do Google AI Studio (obrigatória)
//   ACCESS_CODE        — o código de acesso que você entrega aos testadores (obrigatório)
//   GEMINI_MODEL       — opcional; padrão "gemini-3.5-flash-lite" (modelo de texto gratuito atual)
//   GEMINI_IMAGE_MODEL — opcional; padrão "gemini-2.5-flash-image" (Nano Banana, imagem gratuita com limite diário)
//
// A página manda { code, prompt } para texto, ou { code, prompt, kind:"image" } para gerar imagem.

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }

  const KEY = process.env.GEMINI_API_KEY || "";
  const ACCESS = process.env.ACCESS_CODE || "";
  const TEXT_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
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

  const prompt = (body.prompt || "").toString();
  if (!prompt) { res.status(400).json({ error: "no_prompt" }); return; }
  if (prompt.length > 20000) { res.status(413).json({ error: "too_long" }); return; }

  const wantImage = body.kind === "image";
  const MODEL = wantImage ? IMAGE_MODEL : TEXT_MODEL;
  const generationConfig = wantImage
    ? { responseModalities: ["TEXT", "IMAGE"] }
    : { temperature: 0.9, maxOutputTokens: 2048 };

  const url = "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(MODEL) + ":generateContent?key=" + encodeURIComponent(KEY);

  try {
    const gr = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig
      })
    });

    if (gr.status === 429) { res.status(429).json({ error: "rate_limited" }); return; }
    if (!gr.ok) {
      const t = await gr.text();
      res.status(502).json({ error: "upstream", detail: t.slice(0, 300) });
      return;
    }

    const gj = await gr.json();
    const cand = (gj.candidates || [])[0] || {};
    const parts = (cand.content && cand.content.parts) || [];

    if (wantImage) {
      const img = parts.find(p => p.inlineData && p.inlineData.data) ||
                  parts.find(p => p.inline_data && p.inline_data.data);
      const inline = img && (img.inlineData || img.inline_data);
      if (!inline || !inline.data) { res.status(502).json({ error: "no_image" }); return; }
      const mime = inline.mimeType || inline.mime_type || "image/png";
      res.status(200).json({ image: "data:" + mime + ";base64," + inline.data });
      return;
    }

    const text = parts.map(p => p.text || "").join("");
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ error: "server", detail: String(e).slice(0, 300) });
  }
};
