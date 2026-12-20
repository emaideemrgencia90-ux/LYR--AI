# TITAN AI — arquitetura

## Camadas
- **Frontend:** `index.html`, sem framework ou dependências de build.
- **PWA:** `manifest.webmanifest`, `service-worker.js` e `icon.svg`.
- **Backend:** Cloudflare Pages Functions em `functions/api`.
- **Motor de IA:** FreeLLMAPI via API compatível com OpenAI. LYRØ define a identidade e a camada de experiência do assistente.

## Rotas
- `GET /api/health`: status da função e presença de configuração (não revela valores).
- `GET /api/models`: lista modelos disponíveis no gateway.
- `POST /api/chat`: envia contexto limitado ao modelo e retorna a resposta.

## Estado local
Conversas são armazenadas no `localStorage` do dispositivo. Não existe sincronização nem memória persistente do lado do servidor.

## Segurança
- Chaves apenas em variáveis secretas do host.
- Validação de mensagens, limites de tamanho e timeout de upstream.
- Verificação de Origin como defesa adicional, não substitui autenticação.
- Antes de publicar para outras pessoas, adicionar autenticação e rate limiting no host (ex.: Turnstile + Durable Object/KV ou camada equivalente).
- Não registrar conteúdo das conversas nem credenciais.
