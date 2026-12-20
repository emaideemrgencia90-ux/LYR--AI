# TITAN AI

Aplicativo web/PWA de assistente inteligente. O LYRØ é o motor/base de conversação; TITAN é a experiência principal.

## Recursos
- Interface responsiva para celular e desktop.
- Conversas múltiplas com títulos automáticos.
- Histórico local por conversa, exportação e exclusão.
- Modos de roteamento FreeLLMAPI: auto, smart, fast, reliable, balanced e cheap.
- Backend server-side com chave fora do navegador.
- Endpoint de status e endpoint de catálogo de modelos.
- PWA com cache da interface para acesso offline.

## Integração FreeLLMAPI
Configure secrets/variáveis no host que executa Cloudflare Pages Functions:
- `FREELLMAPI_BASE_URL`: URL pública do gateway, sem chave e sem barra final.
- `FREELLMAPI_API_KEY`: chave unificada, como secret.
- `FREELLMAPI_MODEL`: opcional, padrão `auto`.

A função de chat chama `/v1/chat/completions` com Bearer auth. A função de modelos chama `/v1/models`.

## Publicação
GitHub Pages não executa as funções de backend. Para ativar a IA, publique o repositório em Cloudflare Pages ou outro host compatível com Pages Functions, e configure os secrets no painel do host. O gateway precisa ter URL acessível pela internet; `localhost` não funciona como URL de um servidor remoto.

## Segurança e limites
- A chave nunca deve ser incluída no frontend nem no Git.
- Configure proteção contra abuso, autenticação e limites de requisições no host antes de expor o endpoint publicamente.
- O histórico fica no armazenamento local do navegador e não é sincronizado entre dispositivos.
- Serviços e contas devem respeitar os requisitos de idade; envolva um responsável quando necessário.
- A IA pode errar; confira decisões e informações importantes.

## Desenvolvimento
O projeto é estático no frontend e usa Cloudflare Pages Functions em `functions/api/`. Não há etapa de build obrigatória para a interface.
