# LYRØ — arquitetura e segurança

## Situação
A interface estática funciona e guarda o histórico no navegador. O modelo de IA ainda não está ativado.

## Backend preparado
`functions/api/chat.js` é um esqueleto de Cloudflare Pages Functions com Workers AI. Ele:
- fica desativado por padrão;
- valida formato e tamanho das mensagens;
- limita o contexto enviado ao modelo;
- não expõe credenciais no navegador;
- não guarda o conteúdo das conversas no servidor.

## Configuração futura
Para ativar, será necessário hospedar o projeto em Cloudflare Pages, habilitar a binding de Workers AI chamada `AI`, definir `LYRO_MODEL` com um modelo disponível na conta e definir `LYRO_ENABLE_AI=true`.

**Não ative o endpoint publicamente ainda.** Antes, configurar autenticação e limite de requisições para impedir uso indevido e consumo inesperado. A conta e o provedor devem cumprir os requisitos de idade; peça ajuda de um responsável se necessário.

## Limitações atuais
GitHub Pages hospeda apenas arquivos estáticos e não executa a função acima. O repositório está preparado para uma futura migração de hospedagem, mas o backend ainda não está online.
