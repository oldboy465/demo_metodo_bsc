function formatarNumeroBR(valor) {
    if (valor === null || valor === undefined) return '0,00';
    return Number(valor).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function inicializarGraficosDashboard(config) {
    if (!config) return;
    const ctxSerieTemporal = document.getElementById('chartSerieTemporalMetaRealizado');
    if (ctxSerieTemporal && config.serieTemporal) {
        const chartExistente = Chart.getChart(ctxSerieTemporal);
        if (chartExistente) chartExistente.destroy();
        const temDados = config.serieTemporal.labels && config.serieTemporal.labels.length > 0;
        const labelsExibir = temDados ? config.serieTemporal.labels : ['Sem Dados'];
        const realizadosExibir = temDados ? config.serieTemporal.realizados : [0];
        const metasExibir = temDados ? config.serieTemporal.metas : [100];
        new Chart(ctxSerieTemporal, {
            type: 'line',
            data: {
                labels: labelsExibir,
                datasets: [
                    {
                        label: 'Meta Ideal (100%)',
                        data: metasExibir,
                        borderColor: '#EF4444',
                        backgroundColor: 'transparent',
                        borderDash: [6, 6],
                        borderWidth: 2,
                        pointRadius: 4,
                        pointBackgroundColor: '#EF4444',
                        tension: 0.2
                    },
                    {
                        label: 'Execução Média (%)',
                        data: realizadosExibir,
                        borderColor: '#3B82F6',
                        backgroundColor: 'rgba(59, 130, 246, 0.15)',
                        fill: true,
                        borderWidth: 3,
                        pointRadius: 5,
                        pointBackgroundColor: '#D4AF37',
                        tension: 0.3
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top', labels: { font: { family: 'Outfit', size: 12 } } },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const valorAtual = context.raw;
                                if (context.dataset.label === 'Execução Média (%)') {
                                    return `Desempenho Geral: ${formatarNumeroBR(valorAtual)}%`;
                                }
                                return `Meta Referência: ${formatarNumeroBR(valorAtual)}%`;
                            }
                        }
                    }
                },
                scales: {
                    x: { title: { display: true, text: 'Competência (Mês/Ano)', font: { family: 'Outfit', weight: 'bold' } }, grid: { display: false } },
                    y: { beginAtZero: true, ticks: { callback: function (val) { return formatarNumeroBR(val) + '%'; } } }
                }
            }
        });
    }

    const ctxRadar = document.getElementById('chartRadarBSC');
    if (ctxRadar && config.radar) {
        const chartExistenteRadar = Chart.getChart(ctxRadar);
        if (chartExistenteRadar) chartExistenteRadar.destroy();
        new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: config.radar.labels || [],
                datasets: [{
                    label: 'Desempenho Médio (%)',
                    data: config.radar.data || [],
                    backgroundColor: 'rgba(212, 175, 55, 0.25)',
                    borderColor: '#D4AF37',
                    pointBackgroundColor: '#0A192F',
                    pointBorderColor: '#FFF',
                    pointHoverBackgroundColor: '#FFF',
                    pointHoverBorderColor: '#D4AF37'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { display: true },
                        suggestedMin: 0,
                        suggestedMax: 100,
                        ticks: { callback: function(value) { return value + '%'; } }
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) { return `Maturidade: ${context.raw}%`; }
                        }
                    }
                }
            }
        });
    }

    const ctxStatus = document.getElementById('chartStatusPlanos');
    if (ctxStatus && config.statusPlanos) {
        const chartExistenteStatus = Chart.getChart(ctxStatus);
        if (chartExistenteStatus) chartExistenteStatus.destroy();
        new Chart(ctxStatus, {
            type: 'doughnut',
            data: {
                labels: config.statusPlanos.labels || [],
                datasets: [{
                    data: config.statusPlanos.data || [],
                    backgroundColor: ['#94A3B8', '#1E40AF', '#10B981', '#EF4444', '#64748B'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const val = context.raw;
                                const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
                                return `${context.label}: ${val} ações (${pct}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    if (config.listaIndicadores && Array.isArray(config.listaIndicadores)) {
        config.listaIndicadores.forEach(ind => {
            const canvasId = `chartInd_${ind.id}`;
            const ctxInd = document.getElementById(canvasId);
            if (!ctxInd) return;
            const chartExistenteInd = Chart.getChart(ctxInd);
            if (chartExistenteInd) chartExistenteInd.destroy();
            const temPontos = ind.labels && ind.labels.length > 0;
            const labelsExibir = temPontos ? ind.labels : ['Sem Apuração'];
            const realizadosExibir = temPontos ? ind.realizados : [0];
            const metasExibir = temPontos ? ind.metas : [ind.meta_val];
            new Chart(ctxInd, {
                type: 'line',
                data: {
                    labels: labelsExibir,
                    datasets: [
                        {
                            label: 'Meta',
                            data: metasExibir,
                            borderColor: '#EF4444',
                            borderDash: [4, 4],
                            borderWidth: 1.5,
                            pointRadius: 0,
                            fill: false
                        },
                        {
                            label: 'Realizado',
                            data: realizadosExibir,
                            borderColor: '#3B82F6',
                            backgroundColor: 'rgba(212, 175, 55, 0.2)',
                            borderWidth: 2,
                            pointRadius: 3,
                            pointBackgroundColor: '#D4AF37',
                            fill: true,
                            tension: 0.2
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: function(context) { return `${context.dataset.label}: ${formatarNumeroBR(context.raw)}`; }
                            }
                        }
                    },
                    scales: {
                        x: { display: true, ticks: { font: { size: 9 } }, grid: { display: false } },
                        y: { display: true, ticks: { font: { size: 9 } }, beginAtZero: true }
                    }
                }
            });
        });
    }
}
