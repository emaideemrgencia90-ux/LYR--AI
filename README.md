# LYRØ

Assistente pessoal com personalidade adaptável ao contexto.

## O que já existe
- Interface web responsiva em `index.html`.
- Histórico local, exportação e limpeza da conversa.
- Manifesto PWA, ícone e cache básico para uso offline após o primeiro carregamento.
- Interface preparada para conversar com o endpoint `/api/chat`.
- Esqueleto de backend em `functions/api/chat.js`, desativado por padrão.

## Estado real
**A IA ainda não está online.** GitHub Pages hospeda arquivos estáticos e não executa Cloudflare Pages Functions. O backend foi preparado para uma futura hospedagem compatível, mas ainda exige configuração de provedor, controle de acesso e limite de requisições.

## Segurança
- Nunca coloque chaves de API no JavaScript do navegador ou em arquivos públicos.
- Não ative o endpoint publicamente sem autenticação e proteção contra abuso.
- Verifique os requisitos de idade do serviço escolhido e peça ajuda de um responsável quando necessário.
- O histórico atual fica no armazenamento local do navegador; limpar os dados do site pode apagá-lo.

Veja `ARCHITECTURE.md` para detalhes técnicos.
