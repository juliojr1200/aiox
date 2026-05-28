# Guia de UX / UI - DevTask Flow

## 1. Look & Feel
- **Tema:** Dark mode by default, com forte inspiração em dashboards modernos.
- **Paleta de Cores:**
  - Background Base: `#0f172a` (Slate 900)
  - Superfícies/Cards: `#1e293b` (Slate 800)
  - Primária (Botões): `#3b82f6` (Blue 500)
  - Sucesso (Concluído): `#10b981` (Emerald 500)
  - Alerta/Andamento: `#f59e0b` (Amber 500)
  - Urgente/Erro: `#ef4444` (Red 500)
  - Textos: `#f8fafc` (Slate 50), `#cbd5e1` (Slate 300)
- **Tipografia:** Google Font 'Inter' (sans-serif)
- **Estética:** Glassmorphism suave (bordas levemente transparentes), sombras (drop-shadows) para separar camadas, e cantos arredondados (border-radius: 8px ou 12px).

## 2. Estrutura da Página
1. **Header (Dashboard):** 
   - Logo/Título à esquerda.
   - Resumo visual à direita (badges com contadores).
2. **Action Bar:**
   - Formulário de entrada compactado no topo ou em um aside/lateral.
   - Filtros de visão rápida (dropdowns ou botões).
3. **Board (Kanban):**
   - 3 colunas fluídas e de mesma largura.
   - Scroll vertical interno em cada coluna.

## 3. Comportamentos de Micro-interação
- Cards ganham um efeito de `transform: translateY(-2px)` e shadow ao passar o mouse.
- Botões de status nos cards com transição suave `transition: all 0.2s`.
