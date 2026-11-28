(function() {
    const STORAGE_KEY = "DEMO_METODO_BSC_DB_V1";

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function loadDB() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const initial = clone(window.DEMO_SEED_DATA);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
                return initial;
            }
            return JSON.parse(raw);
        } catch (e) {
            return clone(window.DEMO_SEED_DATA);
        }
    }

    function saveDB(db) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    }

    function resetDB() {
        const fresh = clone(window.DEMO_SEED_DATA);
        saveDB(fresh);
        window.location.reload();
    }

    function getRootPrefix() {
        const path = window.location.pathname.replace(/\\/g, "/");
        if (path.includes("/pages/")) {
            return "../../";
        }
        return "./";
    }

    function formatBR(val) {
        if (val === null || val === undefined || isNaN(Number(val))) return "0,00";
        return Number(val).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function formatMoedaBR(val) {
        return "R$ " + formatBR(val);
    }

    function formatDateBR(isoStr) {
        if (!isoStr) return "N/I";
        const parts = isoStr.split("T")[0].split("-");
        if (parts.length !== 3) return isoStr;
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    function parseDecimalBR(str) {
        if (typeof str === "number") return str;
        if (!str) return 0;
        let s = String(str).trim();
        if (s.includes(",")) {
            s = s.replace(/\./g, "").replace(",", ".");
        }
        const n = parseFloat(s);
        return isNaN(n) ? 0 : n;
    }

    function calcularPlanoComputed(plano, db) {
        const etapas = (plano.etapas || []).slice().sort((a, b) => a.ordem - b.ordem);
        const hoje = new Date().toISOString().slice(0, 10);
        const datasIni = etapas.map(e => e.data_inicio).filter(Boolean).sort();
        const datasFim = etapas.map(e => e.data_fim).filter(Boolean).sort();
        const when_quando_inicio = datasIni.length ? datasIni[0] : null;
        const when_quando_fim = datasFim.length ? datasFim[datasFim.length - 1] : null;

        const total = etapas.length;
        const canceladas = etapas.filter(e => e.status === "Cancelada").length;
        const concluidas = etapas.filter(e => e.status === "Concluída").length;
        const pendentes = etapas.filter(e => e.status === "Pendente").length;
        const atrasadas = etapas.filter(e => e.status === "Pendente" && e.data_fim && e.data_fim < hoje).length;
        const finalizadas = canceladas + concluidas;

        let status = "Em Andamento";
        if (total === 0) status = "Não Iniciado";
        else if (canceladas === total) status = "Cancelado";
        else if (finalizadas === total) status = "Concluído";
        else if (atrasadas > 0) status = "Atrasado";
        else if (concluidas > 0) status = "Em Andamento";
        else if (when_quando_inicio && when_quando_inicio > hoje) status = "Não Iniciado";

        let duracao_total_dias = 0;
        etapas.forEach(e => {
            if (e.data_inicio && e.data_fim) {
                const d1 = new Date(e.data_inicio);
                const d2 = new Date(e.data_fim);
                const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
                duracao_total_dias += Math.max(diff, 1);
            }
        });

        const setor = db.setores.find(s => s.id === Number(plano.setor_responsavel_id));
        let gestor_responsavel = "Não atribuído";
        if (setor) {
            const usersSetor = db.usuarios.filter(u => u.ativo && (u.setores_ids || []).includes(setor.id));
            const gestores = usersSetor.filter(u => ["admin", "gestor"].includes(u.perfil));
            if (gestores.length) gestor_responsavel = gestores.map(g => g.nome).join(", ");
            else if (usersSetor.length) gestor_responsavel = usersSetor.map(u => u.nome).join(", ");
        }

        const indicadores_vinculados = (plano.indicadores_ids || [])
            .map(iid => db.indicadores.find(i => i.id === Number(iid)))
            .filter(Boolean);

        return {
            ...plano,
            codigo_pda: `PDA-${plano.id}`,
            setor_responsavel: setor || { id: 0, nome: "N/I" },
            gestor_responsavel,
            indicadores_vinculados,
            when_quando_inicio,
            when_quando_fim,
            status,
            total_etapas: total,
            etapas_concluidas: concluidas,
            etapas_canceladas: canceladas,
            etapas_pendentes: pendentes,
            etapas_atrasadas: atrasadas,
            percentual_execucao: total > 0 ? Number(((concluidas / total) * 100).toFixed(1)) : 0,
            duracao_total_dias
        };
    }

    function showToast(msg, type = "success") {
        const container = document.getElementById("flashContainer") || document.querySelector("main");
        if (!container) return;
        const colors = {
            success: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700",
            danger: "bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-700",
            warning: "bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-200 border-amber-300 dark:border-amber-700",
            info: "bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-200 border-sky-300 dark:border-sky-700"
        };
        const div = document.createElement("div");
        div.className = `p-4 mb-4 rounded-xl border text-sm font-medium flex items-center justify-between shadow-sm animate-fade-in ${colors[type] || colors.success}`;
        div.innerHTML = `<span><i class="fas fa-info-circle mr-2"></i>${msg}</span><button onclick="this.parentElement.remove()" class="ml-4 font-bold opacity-70 hover:opacity-100">&times;</button>`;
        container.prepend(div);
        setTimeout(() => { if (div.parentElement) div.remove(); }, 5000);
    }

    function injectDemoBannerAndLayout() {
        const db = loadDB();
        const prefix = getRootPrefix();
        const isLoginOrTroca = window.location.pathname.includes("/auth/login.html") || window.location.pathname.includes("/auth/forcar_troca.html");
        const isInicial = !window.location.pathname.includes("/pages/");

        // Banner superior fixo de Demonstração
        if (!document.getElementById("demoTopBanner")) {
            const banner = document.createElement("div");
            banner.id = "demoTopBanner";
            banner.className = "bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 px-4 py-1.5 text-xs font-bold flex flex-wrap items-center justify-between gap-2 z-50 shadow";
            banner.innerHTML = `
                <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 bg-slate-950 text-amber-400 rounded text-[10px] uppercase tracking-wider">MODO DEMONSTRAÇÃO</span>
                    <span>Ambiente 100% interativo sem backend • Dados fictícios editáveis no navegador</span>
                </div>
                <div class="flex items-center gap-2">
                    <label class="text-[11px] font-extrabold">Perfil Simulado:</label>
                    <select id="demoRoleSwitcher" class="bg-slate-900 text-white text-[11px] px-2 py-0.5 rounded border border-slate-700 focus:outline-none">
                        <option value="admin" ${db.sessaoAtual.usuario_perfil === 'admin' ? 'selected' : ''}>Administrador</option>
                        <option value="gestor" ${db.sessaoAtual.usuario_perfil === 'gestor' ? 'selected' : ''}>Gestor</option>
                        <option value="coordenador" ${db.sessaoAtual.usuario_perfil === 'coordenador' ? 'selected' : ''}>Coordenador</option>
                    </select>
                    <button type="button" onclick="DemoEngine.resetDB()" class="px-2.5 py-0.5 bg-slate-900 hover:bg-slate-800 text-amber-300 rounded text-[11px] transition" title="Restaurar dados originais da demonstração">
                        <i class="fas fa-undo-alt mr-1"></i> Resetar Demo
                    </button>
                </div>
            `;
            document.body.prepend(banner);

            const switcher = document.getElementById("demoRoleSwitcher");
            if (switcher) {
                switcher.addEventListener("change", function() {
                    const current = loadDB();
                    current.sessaoAtual.usuario_perfil = this.value;
                    if (this.value === "admin") current.sessaoAtual.usuario_nome = "Dra. Helena Vasconcelos (Admin)";
                    if (this.value === "gestor") current.sessaoAtual.usuario_nome = "Carlos Eduardo Mendes (Gestor)";
                    if (this.value === "coordenador") current.sessaoAtual.usuario_nome = "Rafael Nogueira (Coordenador)";
                    saveDB(current);
                    window.location.reload();
                });
            }
        }

        if (isLoginOrTroca || isInicial) return;

        // Atualiza nome e iniciais no cabeçalho
        const userNameEl = document.getElementById("headerUserName");
        const userInitialsEl = document.getElementById("headerUserInitials");
        const notifBadge = document.getElementById("headerNotifBadge");
        if (userNameEl) userNameEl.textContent = db.sessaoAtual.usuario_nome;
        if (userInitialsEl) userInitialsEl.textContent = (db.sessaoAtual.usuario_nome || "US").slice(0, 2).toUpperCase();

        const pendentesCount = db.apuracoes.filter(a => a.status_aprovacao === "pendente").length + db.solicitacoes_reset.filter(r => r.status === "pendente").length;
        if (notifBadge) {
            notifBadge.style.display = pendentesCount > 0 ? "flex" : "none";
        }

        // Oculta itens exclusivos de admin/gestor se perfil simulado for coordenador
        const isAdminOrGestor = ["admin", "gestor"].includes(db.sessaoAtual.usuario_perfil);
        document.querySelectorAll(".admin-only").forEach(el => {
            el.style.display = isAdminOrGestor ? "" : "none";
        });

        // Marca link ativo na sidebar
        const currentPath = window.location.pathname.replace(/\\/g, "/");
        document.querySelectorAll("#sidebar nav a").forEach(link => {
            const href = link.getAttribute("href") || "";
            const cleanHref = href.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
            if (cleanHref && currentPath.endsWith(cleanHref)) {
                link.classList.add("bg-metodobsc-navyLight", "text-metodobsc-gold", "font-bold", "border-l-2", "border-metodobsc-gold");
            }
        });
    }

    window.DemoEngine = {
        loadDB,
        saveDB,
        resetDB,
        getRootPrefix,
        formatBR,
        formatMoedaBR,
        formatDateBR,
        parseDecimalBR,
        calcularPlanoComputed,
        showToast,
        nextId(arr) {
            if (!arr || !arr.length) return 1;
            return Math.max(...arr.map(x => Number(x.id) || 0)) + 1;
        }
    };

    document.addEventListener("DOMContentLoaded", injectDemoBannerAndLayout);
})();
