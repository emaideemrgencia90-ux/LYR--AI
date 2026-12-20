# LYRØ AI

Assistente pessoal com interface web/PWA e backend conectado a um gateway OpenAI-compatible (FreeLLMAPI).

## Funcionalidades
- Interface web responsiva e instalável como PWA.
- Histórico local, exportação e limpeza da conversa.
- Cache básico para abrir a interface offline após o primeiro carregamento.
- Endpoint `/api/chat` conectado ao FreeLLMAPI.
- Modelo padrão `auto`, com possibilidade de sobrescrever por mensagem.

## Configuração do backend
Configure estas variáveis de ambiente no provedor que hospeda as Pages Functions:

- `FREELLMAPI_BASE_URL`: URL pública do servidor FreeLLMAPI, por exemplo `https://seu-gateway.example` (sem segredo).
- `FREELLMAPI_API_KEY`: chave unificada do FreeLLMAPI. Mantenha como secret, nunca no frontend.
- `FREELLMAPI_MODEL`: opcional; padrão `auto`.

O endpoint usa `/v1/chat/completions` e autenticação Bearer. Se a URL já terminar em `/v1`, não adiciona outro `/v1`.

## Hospedagem
GitHub Pages serve apenas arquivos estáticos e não executa `functions/api/chat.js`. Para ter IA online, publique o projeto em uma plataforma compatível com Pages Functions e configure as variáveis secretas acima. O endereço do FreeLLMAPI precisa ser acessível publicamente pela hospedagem; `localhost` do celular não funciona como endereço remoto.

## Segurança
- Não coloque chaves de API no JavaScript, HTML, manifest ou repositório.
- Configure limites de uso e autenticação na camada de hospedagem antes de disponibilizar publicamente.
- O histórico atual fica no armazenamento local do navegador.
- Verifique os requisitos de idade do serviço e peça ajuda de um responsável para contas e chaves quando necessário.

Veja `ARCHITECTURE.md` para detalhes técnicos.
