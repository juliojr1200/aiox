# PRD - DevTask Flow

## 1. Visão Geral
O DevTask Flow é uma aplicação voltada para organizar tarefas de desenvolvimento, funcionando como um "mini Trello". O objetivo é facilitar o gerenciamento de tarefas de forma visual e intuitiva, mantendo todos os dados armazenados localmente no navegador (localStorage).

## 2. Requisitos Funcionais
- **RF01:** O sistema deve permitir o cadastro de novas tarefas com os seguintes campos: Nome, Descrição, Prioridade (Baixa, Média, Alta), Status (Pendente, Em andamento, Concluída), Prazo e Categoria (Frontend, Backend, Bug, Melhoria, Deploy, Documentação).
- **RF02:** O sistema deve exibir as tarefas em um painel visual no formato Kanban, dividido por colunas de status.
- **RF03:** O sistema deve ter filtros combinados para exibir tarefas por Prioridade, Categoria e Status.
- **RF04:** O sistema deve exibir um resumo estatístico em tempo real: Total, Pendentes, Em andamento, Concluídas e Urgentes.
- **RF05:** Todas as interações devem ser salvas instantaneamente no `localStorage`.

## 3. Requisitos Não Funcionais
- **RNF01:** Interface responsiva, com visual moderno e fluído.
- **RNF02:** Desenvolvido puramente no Frontend (Vite + Vanilla JS).
- **RNF03:** Sem dependência de banco de dados externo ou backend.

## 4. Casos de Uso Principais
- Desenvolvedor adiciona um novo "Bug" na coluna "Pendente".
- Desenvolvedor move a tarefa para "Em andamento". (Como é um MVP simplificado, pode ser através da edição ou de um botão no card).
- Desenvolvedor visualiza quantas tarefas urgentes ele tem para a semana.
