# Documento de Arquitetura - DevTask Flow

## 1. Stack Tecnológica
- **Linguagem:** JavaScript (ES6+), HTML5
- **Estilização:** Vanilla CSS (com variáveis CSS e Flexbox/Grid)
- **Tooling:** Vite (Para bundling local, hot reload e build otimizado)
- **Hospedagem:** Vercel (Configurado para rodar a pasta de build)
- **Armazenamento:** `window.localStorage` (Sem necessidade de banco ou server-side)

## 2. Estrutura de Diretórios
```text
/
├── index.html
├── style.css
├── main.js
├── package.json
├── vite.config.js
├── AIOX-LOG.md
└── docs/
    ├── PRD.md
    ├── ARCHITECTURE.md
    ├── UI.md
    └── stories/
        └── story-01-board.md
```

## 3. Padrões de Projeto (Codebase)
- **Modularização de JS:** Toda a lógica principal viverá no `main.js` para simplificar, utilizando funções puras para gerar o DOM.
- **Gerenciamento de Estado:** Um array `tasks` global no JS será a fonte da verdade, sincronizado com o `localStorage` sempre que sofrer mutação.
- **Renderização Dinâmica:** Sempre que o estado atualizar, as colunas do board e o dashboard serão re-renderizados limpando o DOM e recriando os elementos.
