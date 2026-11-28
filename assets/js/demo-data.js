window.DEMO_SEED_DATA = {
    version: "1.0.0-demo",
    sessaoAtual: {
        usuario_id: 1,
        usuario_nome: "Dra. Helena Vasconcelos (Demo)",
        usuario_email: "helena.gestao@metodobsc.com.br",
        usuario_cpf: "123.456.789-00",
        usuario_perfil: "admin",
        usuario_foto: null
    },
    setores: [
        { id: 1, nome: "Diretoria Executiva & Governança", descricao: "Alta administração, planejamento corporativo e controle estratégico.", ativo: true },
        { id: 2, nome: "Planejamento Financeiro & Orçamento", descricao: "Gestão orçamentária, controladoria, custos e sustentabilidade financeira.", ativo: true },
        { id: 3, nome: "Operações & Qualidade", descricao: "Eficiência operacional, SLA de entregas e melhoria contínua de processos.", ativo: true },
        { id: 4, nome: "Tecnologia & Transformação Digital", descricao: "Infraestrutura, sistemas corporativos, segurança da informação e automação.", ativo: true },
        { id: 5, nome: "Gestão de Pessoas & Cultura", descricao: "Desenvolvimento humano, capacitação técnica, clima e retenção de talentos.", ativo: true }
    ],
    usuarios: [
        { id: 1, nome: "Dra. Helena Vasconcelos", cpf: "123.456.789-00", email: "helena.gestao@metodobsc.com.br", perfil: "admin", ativo: true, setores_ids: [1, 2, 3, 4, 5] },
        { id: 2, nome: "Carlos Eduardo Mendes", cpf: "234.567.890-11", email: "carlos.financas@metodobsc.com.br", perfil: "gestor", ativo: true, setores_ids: [2] },
        { id: 3, nome: "Mariana Albuquerque", cpf: "345.678.901-22", email: "mariana.operacoes@metodobsc.com.br", perfil: "gestor", ativo: true, setores_ids: [3] },
        { id: 4, nome: "Rafael Nogueira", cpf: "456.789.012-33", email: "rafael.ti@metodobsc.com.br", perfil: "coordenador", ativo: true, setores_ids: [4] },
        { id: 5, nome: "Beatriz Monteiro", cpf: "567.890.123-44", email: "beatriz.rh@metodobsc.com.br", perfil: "coordenador", ativo: true, setores_ids: [5] },
        { id: 6, nome: "Gustavo Tavares", cpf: "678.901.234-55", email: "gustavo.auditoria@metodobsc.com.br", perfil: "coordenador", ativo: false, setores_ids: [1] }
    ],
    perspectivas: [
        { id: 1, ordem: 1, nome: "Financeira", descricao: "Assegurar sustentabilidade econômica, otimização de custos e crescimento da margem operacional.", ativo: true },
        { id: 2, ordem: 2, nome: "Clientes & Sociedade", descricao: "Elevar a satisfação, retenção e percepção de valor entregues aos clientes e stakeholders.", ativo: true },
        { id: 3, ordem: 3, nome: "Processos Internos", descricao: "Aumentar produtividade, padronização e agilidade nos fluxos críticos da organização.", ativo: true },
        { id: 4, ordem: 4, nome: "Aprendizado & Crescimento", descricao: "Capacitar equipes, modernizar ferramentas digitais e fortalecer a cultura de inovação.", ativo: true }
    ],
    objetivos: [
        {
            id: 1,
            perspectiva_id: 1,
            nome: "Ampliar Margem Operacional e Eficiência Orçamentária",
            descricao: "Maximizar o retorno sobre investimentos estratégicos com rigoroso controle de despesas.",
            smart_especifico: "Elevar a margem EBITDA institucional e reduzir desperdícios administrativos.",
            smart_mensuravel: "Atingir 24% de margem operacional e economia mínima de R$ 450 mil.",
            smart_atingivel: "Por meio de revisão trimestral de contratos e automação de rotinas.",
            smart_relevante: "Garante liquidez para reinvestimento em inovação e expansão.",
            smart_temporal: "Consolidado até dezembro do exercício vigente."
        },
        {
            id: 2,
            perspectiva_id: 2,
            nome: "Elevar Excelência no Atendimento e Satisfação (NPS)",
            descricao: "Consolidar experiência superior ao cliente em todos os canais de relacionamento.",
            smart_especifico: "Aumentar o índice de recomendação líquida (NPS) e reduzir reclamações recorrentes.",
            smart_mensuravel: "Alcançar NPS igual ou superior a 85 pontos.",
            smart_atingivel: "Com implantação de ouvidoria ativa e SLA de resposta em até 4h.",
            smart_relevante: "Fideliza contratos estratégicos e fortalece a reputação institucional.",
            smart_temporal: "Meta progressiva ao longo dos 4 trimestres."
        },
        {
            id: 3,
            perspectiva_id: 3,
            nome: "Otimizar Tempo de Ciclo dos Processos Críticos",
            descricao: "Eliminar gargalos operacionais e digitalizar tramitações internas.",
            smart_especifico: "Reduzir o tempo médio de atendimento e aprovação de demandas operacionais.",
            smart_mensuravel: "Reduzir SLA médio para no máximo 48 horas úteis.",
            smart_atingivel: "Mapeamento BPMN e integração de fluxos eletrônicos.",
            smart_relevante: "Aumenta capacidade produtiva sem ampliação de quadro.",
            smart_temporal: "Monitoramento mensal contínuo."
        },
        {
            id: 4,
            perspectiva_id: 4,
            nome: "Acelerar Maturidade Digital e Capacitação Técnica",
            descricao: "Promover cultura orientada a dados e treinamento contínuo das lideranças.",
            smart_especifico: "Capacitar 100% dos gestores e coordenadores em análise de indicadores e BI.",
            smart_mensuravel: "Mínimo de 40 horas de capacitação anual por colaborador.",
            smart_atingivel: "Trilhas internas na universidade corporativa e workshops práticos.",
            smart_relevante: "Sustenta a execução estratégica nos demais pilares do BSC.",
            smart_temporal: "Ciclo anual de desenvolvimento."
        }
    ],
    indicadores: [
        { id: 1, objetivo_id: 1, setor_id: 2, nome: "Margem Operacional Líquida", descricao: "Percentual de resultado operacional sobre receita líquida.", unidade_medida: "%", periodicidade: "Mensal", polaridade: "maior_melhor", meta_padrao: 24.0 },
        { id: 2, objetivo_id: 1, setor_id: 2, nome: "Execução Orçamentária de Projetos Estratégicos", descricao: "Volume financeiro aplicado em iniciativas prioritárias.", unidade_medida: "R$", periodicidade: "Mensal", polaridade: "maior_melhor", meta_padrao: 150000.0 },
        { id: 3, objetivo_id: 2, setor_id: 1, nome: "Índice de Satisfação Global (NPS)", descricao: "Net Promoter Score apurado junto aos clientes ativos.", unidade_medida: "%", periodicidade: "Mensal", polaridade: "maior_melhor", meta_padrao: 85.0 },
        { id: 4, objetivo_id: 3, setor_id: 3, nome: "Tempo Médio de Resolução de Demandas (SLA)", descricao: "Horas médias entre abertura e conclusão de solicitações.", unidade_medida: "Horas", periodicidade: "Mensal", polaridade: "menor_melhor", meta_padrao: 48.0 },
        { id: 5, objetivo_id: 3, setor_id: 3, nome: "Taxa de Conformidade de Entregas no Prazo", descricao: "Percentual de entregas realizadas dentro do cronograma acordado.", unidade_medida: "%", periodicidade: "Mensal", polaridade: "maior_melhor", meta_padrao: 95.0 },
        { id: 6, objetivo_id: 4, setor_id: 4, nome: "Disponibilidade de Sistemas Críticos (Uptime)", descricao: "Percentual de disponibilidade dos serviços em nuvem.", unidade_medida: "%", periodicidade: "Mensal", polaridade: "maior_melhor", meta_padrao: 99.5 },
        { id: 7, objetivo_id: 4, setor_id: 5, nome: "Horas de Capacitação Técnica por Colaborador", descricao: "Média acumulada de horas de treinamento concluídas.", unidade_medida: "Horas", periodicidade: "Trimestral", polaridade: "maior_melhor", meta_padrao: 40.0 }
    ],
    apuracoes: [
        { id: 1, indicador_id: 1, coordenador_id: 2, data_referencia: "2026-07-01", valor_realizado: 21.5, observacao: "Ajuste inicial de contratos", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 2, indicador_id: 1, coordenador_id: 2, data_referencia: "2026-08-01", valor_realizado: 22.8, observacao: "Redução de custos fixos", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 3, indicador_id: 1, coordenador_id: 2, data_referencia: "2026-09-01", valor_realizado: 23.9, observacao: "Crescimento de receitas recorrentes", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 4, indicador_id: 1, coordenador_id: 2, data_referencia: "2026-10-01", valor_realizado: 24.7, observacao: "Meta superada no fechamento mensal", status_aprovacao: "aprovado", justificativa_gestor: "" },

        { id: 5, indicador_id: 2, coordenador_id: 2, data_referencia: "2026-07-01", valor_realizado: 128000.0, observacao: "Empenho fase 1", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 6, indicador_id: 2, coordenador_id: 2, data_referencia: "2026-08-01", valor_realizado: 139500.0, observacao: "Liberação de parcela TI", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 7, indicador_id: 2, coordenador_id: 2, data_referencia: "2026-09-01", valor_realizado: 148000.0, observacao: "Execução regular", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 8, indicador_id: 2, coordenador_id: 2, data_referencia: "2026-10-01", valor_realizado: 156200.0, observacao: "Aceleração de entregas Q4", status_aprovacao: "aprovado", justificativa_gestor: "" },

        { id: 9, indicador_id: 3, coordenador_id: 1, data_referencia: "2026-07-01", valor_realizado: 79.0, observacao: "Pesquisa trimestral base", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 10, indicador_id: 3, coordenador_id: 1, data_referencia: "2026-08-01", valor_realizado: 82.0, observacao: "Melhoria pós-implantação portal", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 11, indicador_id: 3, coordenador_id: 1, data_referencia: "2026-09-01", valor_realizado: 84.5, observacao: "Queda no tempo de espera", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 12, indicador_id: 3, coordenador_id: 1, data_referencia: "2026-10-01", valor_realizado: 87.2, observacao: "Excelente avaliação dos clientes", status_aprovacao: "aprovado", justificativa_gestor: "" },

        { id: 13, indicador_id: 4, coordenador_id: 3, data_referencia: "2026-07-01", valor_realizado: 62.0, observacao: "Acúmulo de fila sazonal", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 14, indicador_id: 4, coordenador_id: 3, data_referencia: "2026-08-01", valor_realizado: 56.0, observacao: "Triagem automatizada", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 15, indicador_id: 4, coordenador_id: 3, data_referencia: "2026-09-01", valor_realizado: 51.0, observacao: "Redução consistente", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 16, indicador_id: 4, coordenador_id: 3, data_referencia: "2026-10-01", valor_realizado: 44.5, observacao: "Abaixo do teto de 48h", status_aprovacao: "aprovado", justificativa_gestor: "" },

        { id: 17, indicador_id: 5, coordenador_id: 3, data_referencia: "2026-07-01", valor_realizado: 81.0, observacao: "Gargalo logístico", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 18, indicador_id: 5, coordenador_id: 3, data_referencia: "2026-08-01", valor_realizado: 76.0, observacao: "Manutenção de frota", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 19, indicador_id: 5, coordenador_id: 3, data_referencia: "2026-09-01", valor_realizado: 71.5, observacao: "Atraso de fornecedor crítico", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 20, indicador_id: 5, coordenador_id: 3, data_referencia: "2026-10-01", valor_realizado: 88.0, observacao: "Plano de contingência em curso", status_aprovacao: "aprovado", justificativa_gestor: "" },

        { id: 21, indicador_id: 6, coordenador_id: 4, data_referencia: "2026-08-01", valor_realizado: 99.2, observacao: "Janela programada", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 22, indicador_id: 6, coordenador_id: 4, data_referencia: "2026-09-01", valor_realizado: 99.6, observacao: "Redundância ativa", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 23, indicador_id: 6, coordenador_id: 4, data_referencia: "2026-10-01", valor_realizado: 99.8, observacao: "Estabilidade plena", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 24, indicador_id: 6, coordenador_id: 4, data_referencia: "2026-11-01", valor_realizado: 99.9, observacao: "Apuração preliminar novembro", status_aprovacao: "pendente", justificativa_gestor: "" },

        { id: 25, indicador_id: 7, coordenador_id: 5, data_referencia: "2026-06-30", valor_realizado: 18.0, observacao: "1º semestre concluído", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 26, indicador_id: 7, coordenador_id: 5, data_referencia: "2026-09-30", valor_realizado: 32.0, observacao: "Trilha BI e Liderança", status_aprovacao: "aprovado", justificativa_gestor: "" },
        { id: 27, indicador_id: 7, coordenador_id: 5, data_referencia: "2026-11-15", valor_realizado: 42.0, observacao: "Workshops concluídos", status_aprovacao: "pendente", justificativa_gestor: "" }
    ],
    planos: [
        {
            id: 1,
            titulo: "Implantação do Portal de Autoatendimento e Ouvidoria Digital",
            setor_responsavel_id: 4,
            who_quem: "Rafael Nogueira & Squad Digital",
            how_much_quanto: 48500.0,
            indicadores_ids: [3, 4],
            etapas: [
                { id: 101, ordem: 1, descricao: "Levantamento de requisitos UX e fluxos de atendimento", data_inicio: "2026-08-01", data_fim: "2026-08-20", status: "Concluída", historicos: [] },
                { id: 102, ordem: 2, descricao: "Desenvolvimento do portal web e integração com CRM", data_inicio: "2026-08-21", data_fim: "2026-09-25", status: "Concluída", historicos: [] },
                { id: 103, ordem: 3, descricao: "Homologação assistida e lançamento institucional", data_inicio: "2026-09-26", data_fim: "2026-10-15", status: "Concluída", historicos: [] }
            ]
        },
        {
            id: 2,
            titulo: "Reengenharia do Fluxo de Compras e Contratos Estratégicos",
            setor_responsavel_id: 2,
            who_quem: "Carlos Eduardo Mendes & Controladoria",
            how_much_quanto: 22000.0,
            indicadores_ids: [1, 2],
            etapas: [
                { id: 201, ordem: 1, descricao: "Auditoria dos 30 maiores contratos recorrentes", data_inicio: "2026-09-10", data_fim: "2026-10-05", status: "Concluída", historicos: [] },
                { id: 202, ordem: 2, descricao: "Rodada de renegociação com fornecedores homologados", data_inicio: "2026-10-06", data_fim: "2026-12-10", status: "Pendente", historicos: [] },
                { id: 203, ordem: 3, descricao: "Publicação da nova matriz de alçadas orçamentárias", data_inicio: "2026-12-11", data_fim: "2026-12-22", status: "Pendente", historicos: [] }
            ]
        },
        {
            id: 3,
            titulo: "Plano de Contingência Logística e Nivelamento de SLA",
            setor_responsavel_id: 3,
            who_quem: "Mariana Albuquerque & Supervisão Operacional",
            how_much_quanto: 64000.0,
            indicadores_ids: [4, 5],
            etapas: [
                { id: 301, ordem: 1, descricao: "Mapeamento de gargalos na cadeia de suprimentos", data_inicio: "2026-09-15", data_fim: "2026-10-05", status: "Concluída", historicos: [] },
                {
                    id: 302, ordem: 2, descricao: "Credenciamento de fornecedores backup regionais",
                    data_inicio: "2026-10-06", data_fim: "2026-11-10", status: "Pendente",
                    historicos: [
                        { data_alteracao: "2026-10-28 14:30", data_inicio_anterior: "2026-10-06", data_fim_anterior: "2026-10-30", data_inicio_nova: "2026-10-06", data_fim_nova: "2026-11-10" }
                    ]
                },
                { id: 303, ordem: 3, descricao: "Implantação de painel de monitoramento diário de entregas", data_inicio: "2026-11-11", data_fim: "2026-12-15", status: "Pendente", historicos: [] }
            ]
        },
        {
            id: 4,
            titulo: "Programa Academia de Dados e Liderança Estratégica",
            setor_responsavel_id: 5,
            who_quem: "Beatriz Monteiro & Consultoria Educacional",
            how_much_quanto: 31500.0,
            indicadores_ids: [7],
            etapas: [
                { id: 401, ordem: 1, descricao: "Diagnóstico de competências analíticas das lideranças", data_inicio: "2026-12-05", data_fim: "2026-12-18", status: "Pendente", historicos: [] },
                { id: 402, ordem: 2, descricao: "Execução dos módulos presenciais e certificação", data_inicio: "2027-01-10", data_fim: "2027-02-28", status: "Pendente", historicos: [] }
            ]
        }
    ],
    solicitacoes_reset: [
        { id: 1, usuario_id: 6, status: "pendente", data_solicitacao: "28/11/2026 09:42", data_conclusao: null }
    ]
};
