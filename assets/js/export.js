function downloadChart(chartId, filename) {
    const canvas = document.getElementById(chartId);
    if (!canvas) {
        console.error('Canvas não encontrado para exportação:', chartId);
        return;
    }
    const image = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    link.download = (filename || 'grafico_metodobsc') + '.png';
    link.href = image;
    link.click();
}

function copyToWhatsApp(dadosRelatorio) {
    const maturidade = (dadosRelatorio && dadosRelatorio.maturidade !== undefined) ? dadosRelatorio.maturidade : '0,00';
    const tempoMedio = (dadosRelatorio && dadosRelatorio.tempo_medio !== undefined) ? dadosRelatorio.tempo_medio : '0';
    const totalPlanos = (dadosRelatorio && dadosRelatorio.total_planos !== undefined) ? dadosRelatorio.total_planos : '0';
    const concluidos = (dadosRelatorio && dadosRelatorio.concluidos !== undefined) ? dadosRelatorio.concluidos : '0';
    const atrasados = (dadosRelatorio && dadosRelatorio.atrasados !== undefined) ? dadosRelatorio.atrasados : '0';
    const textoFormatado = `📊 *Relatório Estratégico MÉTODO BSC (Demo)*\n\n` +
                           `📅 *Data de Emissão:* ${new Date().toLocaleDateString('pt-BR')}\n` +
                           `✅ *Desempenho Geral:* ${maturidade}%\n` +
                           `⏱️ *Tempo Médio Planos:* ${tempoMedio} dias\n` +
                           `📌 *Total de Planos (PDA):* ${totalPlanos}\n` +
                           `✔️ *Concluídos:* ${concluidos}\n` +
                           `⚠️ *Em Atraso:* ${atrasados}\n\n` +
                           `_Gerado automaticamente pelo Sistema MÉTODO BSC_`;
    navigator.clipboard.writeText(textoFormatado).then(() => {
        if (window.DemoEngine) {
            DemoEngine.showToast("Resumo executivo copiado para a área de transferência! Cole no WhatsApp.", "success");
        } else {
            alert("Resumo executivo copiado com sucesso!");
        }
    }).catch(() => {
        alert("Falha ao copiar automaticamente. Verifique as permissões do navegador.");
    });
}

function abrirModalApresentacaoPdf() {
    const modal = document.getElementById('modalExportarApresentacao');
    if (!modal) return;
    const inputDataIniDashboard = document.querySelector('input[name="data_inicio"]');
    const inputDataFimDashboard = document.querySelector('input[name="data_fim"]');
    const modalDtIni = document.getElementById('modal_pdf_dt_ini');
    const modalDtFim = document.getElementById('modal_pdf_dt_fim');
    if (inputDataIniDashboard && modalDtIni && inputDataIniDashboard.value) {
        modalDtIni.value = inputDataIniDashboard.value;
    }
    if (inputDataFimDashboard && modalDtFim && inputDataFimDashboard.value) {
        modalDtFim.value = inputDataFimDashboard.value;
    }
    modal.classList.remove('hidden');
}

function fecharModalApresentacaoPdf() {
    const modal = document.getElementById('modalExportarApresentacao');
    if (modal) modal.classList.add('hidden');
}

function alternarModoTudoTodos(marcado) {
    const blocoGranular = document.getElementById('bloco_filtros_granulares');
    if (!blocoGranular) return;
    const inputs = blocoGranular.querySelectorAll('input, select');
    inputs.forEach(el => { el.disabled = marcado; });
    if (marcado) {
        blocoGranular.classList.add('opacity-40', 'pointer-events-none');
    } else {
        blocoGranular.classList.remove('opacity-40', 'pointer-events-none');
    }
}

function exportarBaseExcelDemo() {
    if (!window.DemoEngine) return;
    const db = DemoEngine.loadDB();
    const linhas = db.indicadores.map(ind => {
        const setor = db.setores.find(s => s.id === ind.setor_id);
        const obj = db.objetivos.find(o => o.id === ind.objetivo_id);
        return {
            "ID": ind.id,
            "Setor": setor ? setor.nome : "N/I",
            "Objetivo Estratégico": obj ? obj.nome : "N/I",
            "Indicador": ind.nome,
            "Polaridade": ind.polaridade === "menor_melhor" ? "Quanto Menor, Melhor" : "Quanto Maior, Melhor",
            "Meta Padrão": Number(ind.meta_padrao || 0),
            "Periodicidade": ind.periodicidade,
            "Unidade": ind.unidade_medida
        };
    });

    if (typeof XLSX !== "undefined") {
        const ws = XLSX.utils.json_to_sheet(linhas);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Base de Indicadores");
        XLSX.writeFile(wb, `Base_Estrategica_METODO_BSC_${new Date().toISOString().slice(0,10)}.xlsx`);
        DemoEngine.showToast("Planilha Excel (.xlsx) exportada com sucesso!", "success");
    } else {
        const headers = Object.keys(linhas[0] || {});
        const csv = [headers.join(";")].concat(linhas.map(r => headers.map(h => `"${r[h]}"`).join(";"))).join("\n");
        const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `Base_Estrategica_METODO_BSC_${new Date().toISOString().slice(0,10)}.csv`;
        link.click();
    }
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') fecharModalApresentacaoPdf();
});

document.addEventListener('click', function(e) {
    const modal = document.getElementById('modalExportarApresentacao');
    if (modal && !modal.classList.contains('hidden') && e.target === modal) {
        fecharModalApresentacaoPdf();
    }
});
