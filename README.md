# Método BSC — Demonstração Interativa (Frontend-Only)

Demonstração completa e interativa do sistema de gestão estratégica **Método BSC** (Balanced Scorecard & Planos de Ação 5W2H / PDA), executada 100% no navegador via `localStorage`, sem necessidade de servidor backend ou autenticação por senha.

## Funcionalidades da Demonstração
- **Acesso Direto (Sem Senha):** Entrada imediata com alternância de perfil (`Administrador`, `Gestor`, `Coordenador`) e botão de reset de dados fictícios a qualquer momento.
- **Painel Estratégico (Dashboard):** KPIs executivos, maturidade BSC, filtros encadeados (Setor → Perspectiva → Objetivo → Indicador), série temporal, radar BSC, status de planos e mini-gráficos individuais.
- **Mapa Estratégico & Fichas Técnicas:** Visualização em cascata das 4 perspectivas BSC, objetivos SMART e fichas técnicas imprimíveis.
- **Gestão Operacional Completa:** CRUD interativo em `localStorage` para Perspectivas, Objetivos SMART, Indicadores, Matriz de Lançamentos, Calibração de Metas, Planos de Ação 5W2H com etapas cronológicas, Setores, Usuários, Permissões e Central de Aprovações.
- **Exportações no Navegador:** Exportação de planilhas XLSX (via SheetJS), resumo executivo para WhatsApp, download de gráficos PNG e impressão executiva em PDF.
