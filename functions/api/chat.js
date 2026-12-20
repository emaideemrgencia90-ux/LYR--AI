// LYRØ AI — OpenAI-compatible FreeLLMAPI gateway.
export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  const requestUrl = new URL(request.url);
  if (origin && origin !== requestUrl.origin) {
    return Response.json({ error: "ORIGIN_NOT_ALLOWED" }, { status: 403 });
  }

  if (!env.FREELLMAPI_BASE_URL || !env.FREELLMAPI_API_KEY) {
    return Response.json({ error: "AI_PROVIDER_NOT_CONFIGURED" }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 30) {
    return Response.json({ error: "MESSAGES_REQUIRED" }, { status: 400 });
  }

  const messages = body.messages.slice(-20).map((message) => {
    if (!message || !["user", "assistant"].includes(message.role) || typeof message.content !== "string") {
      return null;
    }
    const content = message.content.trim();
    if (!content || content.length > 6000) return null;
    return { role: message.role, content };
  });

  if (messages.some((message) => message === null)) {
    return Response.json({ error: "INVALID_MESSAGE" }, { status: 400 });
  }

  const model = typeof body.model === "string" && /^[a-zA-Z0-9._:-]{1,100}$/.test(body.model)
    ? body.model
    : (env.FREELLMAPI_MODEL || "auto");

  const base = env.FREELLMAPI_BASE_URL.replace(/\/+$/, "");
  const endpoint = base.endsWith("/v1") ? base + "/chat/completions" : base + "/v1/chat/completions";

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + env.FREELLMAPI_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: "Você é LYRØ, um assistente pessoal em português. Seja claro, honesto, útil e adaptável. Nunca afirme que executou ações que não executou. Proteja a privacidade e peça confirmação antes de ações externas ou irreversíveis."
          },
          ...messages
        ],
        stream: false
      }),
      signal: AbortSignal.timeout(60000)
    });

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return Response.json({
        error: "MODEL_REQUEST_FAILED",
        upstream_status: upstream.status
      }, { status: 502, headers: { "Cache-Control": "no-store" } });
    }

    const reply = result?.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || !reply.trim()) {
      return Response.json({ error: "EMPTY_MODEL_RESPONSE" }, { status: 502 });
    }

    return Response.json({
      reply: reply.trim(),
      model: result?.model || model
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "MODEL_REQUEST_FAILED" }, { status: 502 });
  }
}
