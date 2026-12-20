export async function onRequestGet({ env }) {
  return Response.json({
    ok: true,
    service: "titan-ai",
    engine: "lyro",
    gateway: Boolean(env.FREELLMAPI_BASE_URL && env.FREELLMAPI_API_KEY)
  }, { headers: { "Cache-Control": "no-store" } });
}
