# Story 01: MVP DevTask Flow Kanban

## Descrição
Como desenvolvedor, eu quero um sistema visual de cards no qual eu possa criar tarefas, categorizá-las e acompanhar o status, para melhorar a organização do meu fluxo de trabalho diário.

## Critérios de Aceite (DoD)
1. Deve existir um formulário para adicionar tarefas (Nome, Descrição, Prioridade, Status, Prazo, Categoria).
2. As tarefas cadastradas devem aparecer imediatamente em um formato Kanban dividido em "Pendentes", "Em andamento" e "Concluídas".
3. O topo da página deve exibir métricas corretas (Total, qtd por status e qtd de urgentes).
4. O usuário deve conseguir alterar o status de um card para que ele mude de coluna.
5. Os dados devem ser salvos no `localStorage` e persistir ao recarregar a página.

## Checklist (Quality Gates)
- [x] Rodar linter (se houver).
- [x] Não haver erros no console da aplicação.
- [x] Validar persistência.
- [x] Atualizar log do AIOX.
