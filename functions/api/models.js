// List available models from the configured FreeLLMAPI gateway.
export async function onRequestGet({ env }) {
  if (!env.FREELLMAPI_BASE_URL || !env.FREELLMAPI_API_KEY) {
    return Response.json({ error: "AI_PROVIDER_NOT_CONFIGURED", models: [] }, { status: 503 });
  }
  const base = env.FREELLMAPI_BASE_URL.replace(/\/+$/, "");
  const endpoint = base.endsWith("/v1") ? base + "/models" : base + "/v1/models";
  try {
    const upstream = await fetch(endpoint, {
      headers: { "Authorization": "Bearer " + env.FREELLMAPI_API_KEY },
      signal: AbortSignal.timeout(15000)
    });
    if (!upstream.ok) return Response.json({ error: "MODEL_LIST_UNAVAILABLE", models: [] }, { status: 502 });
    const data = await upstream.json();
    const models = Array.isArray(data.data) ? data.data.map(item => ({ id: item.id, name: item.name || item.id })).filter(item => typeof item.id === "string").slice(0, 100) : [];
    return Response.json({ models }, { headers: { "Cache-Control": "private, max-age=60" } });
  } catch {
    return Response.json({ error: "MODEL_LIST_UNAVAILABLE", models: [] }, { status: 502 });
  }
}
