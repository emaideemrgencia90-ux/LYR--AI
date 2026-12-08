// Cloudflare Pages Function scaffold for LYRØ.
// Keep this endpoint disabled until access controls and rate limits are configured.
export async function onRequestPost({ request, env }) {
  if (env.LYRO_ENABLE_AI !== "true") {
    return Response.json({ error: "AI_BACKEND_DISABLED" }, { status: 503 });
  }
  if (!env.AI || !env.LYRO_MODEL) {
    return Response.json({ error: "AI_PROVIDER_NOT_CONFIGURED" }, { status: 503 });
  }

  const origin = request.headers.get("Origin");
  const requestUrl = new URL(request.url);
  if (origin && origin !== requestUrl.origin) {
    return Response.json({ error: "ORIGIN_NOT_ALLOWED" }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json({ error: "MESSAGES_REQUIRED" }, { status: 400 });
  }

  const messages = body.messages.slice(-12).map((message) => {
    if (!message || !["user", "assistant"].includes(message.role) || typeof message.content !== "string") {
      return null;
    }
    const content = message.content.trim();
    if (!content || content.length > 4000) return null;
    return { role: message.role, content };
  });

  if (messages.some((message) => message === null)) {
    return Response.json({ error: "INVALID_MESSAGE" }, { status: 400 });
  }

  const system = {
    role: "system",
    content: "Você é LYRØ, um assistente pessoal em português. Adapte o tom ao contexto, seja claro, honesto e útil. Nunca afirme que executou ações que não executou. Proteja a privacidade e peça confirmação antes de ações externas ou irreversíveis. Se não souber, diga isso."
  };

  try {
    const result = await env.AI.run(env.LYRO_MODEL, {
      messages: [system, ...messages],
      max_tokens: 700
    });
    const reply = result?.response || result?.output_text;
    if (typeof reply !== "string" || !reply.trim()) {
      return Response.json({ error: "EMPTY_MODEL_RESPONSE" }, { status: 502 });
    }
    return Response.json({ reply: reply.trim() }, {
      headers: { "Cache-Control": "no-store" }
    });
  } catch {
    return Response.json({ error: "MODEL_REQUEST_FAILED" }, { status: 502 });
  }
}
