document.addEventListener('DOMContentLoaded', function() {
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlEl = document.documentElement;
    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'dark') {
        htmlEl.classList.add('dark');
        if (themeIcon) themeIcon.className = 'fas fa-sun text-metodobsc-gold';
    } else {
        htmlEl.classList.remove('dark');
        if (themeIcon) themeIcon.className = 'fas fa-moon text-slate-600';
    }
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            if (htmlEl.classList.contains('dark')) {
                htmlEl.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                if (themeIcon) themeIcon.className = 'fas fa-moon text-slate-600';
            } else {
                htmlEl.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                if (themeIcon) themeIcon.className = 'fas fa-sun text-metodobsc-gold';
            }
        });
    }

    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebarToggle');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('-translate-x-full');
        });
    }

    const cpfInputs = document.querySelectorAll('.mask-cpf');
    cpfInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let v = e.target.value.replace(/\D/g, '').slice(0, 11);
            if (v.length > 9) {
                e.target.value = `${v.slice(0,3)}.${v.slice(3,6)}.${v.slice(6,9)}-${v.slice(9)}`;
            } else if (v.length > 6) {
                e.target.value = `${v.slice(0,3)}.${v.slice(3,6)}.${v.slice(6)}`;
            } else if (v.length > 3) {
                e.target.value = `${v.slice(0,3)}.${v.slice(3)}`;
            } else {
                e.target.value = v;
            }
        });
    });

    initTableControls();
});

function initTableControls() {
    const tables = document.querySelectorAll('.datatable-auto');
    tables.forEach((table) => {
        if (table.dataset.dtInitialized === "1") return;
        const tbody = table.querySelector('tbody');
        if (!tbody) return;
        let rows = Array.from(tbody.querySelectorAll('tr'));
        if (rows.length === 0) return;
        table.dataset.dtInitialized = "1";

        const pageSize = 10;
        let currentPage = 1;
        let filteredRows = [...rows];
        let sortColumnIndex = -1;
        let sortAsc = true;

        const thead = table.querySelector('thead');
        if (thead) {
            const headers = Array.from(thead.querySelectorAll('th'));
            headers.forEach((th, idx) => {
                if (th.textContent.toLowerCase().includes('ação') || th.textContent.toLowerCase().includes('ações')) return;
                th.classList.add('cursor-pointer', 'select-none', 'hover:text-metodobsc-gold', 'transition');
                th.title = "Clique para ordenar por esta coluna";
                const sortIcon = document.createElement('i');
                sortIcon.className = "fas fa-sort ml-1.5 opacity-40 text-[10px]";
                th.appendChild(sortIcon);

                th.addEventListener('click', function() {
                    if (sortColumnIndex === idx) sortAsc = !sortAsc;
                    else { sortColumnIndex = idx; sortAsc = true; }

                    headers.forEach(h => {
                        const icon = h.querySelector('i.fa-sort, i.fa-sort-up, i.fa-sort-down');
                        if (icon) icon.className = "fas fa-sort ml-1.5 opacity-40 text-[10px]";
                    });
                    sortIcon.className = sortAsc ? "fas fa-sort-up ml-1.5 text-metodobsc-gold text-[11px]" : "fas fa-sort-down ml-1.5 text-metodobsc-gold text-[11px]";

                    filteredRows.sort((a, b) => {
                        const cellA = a.children[idx] ? a.children[idx].textContent.trim() : '';
                        const cellB = b.children[idx] ? b.children[idx].textContent.trim() : '';
                        const numA = parseFloat(cellA.replace('R$', '').replace('%', '').replace('dia(s)', '').replace(/\./g, '').replace(',', '.').trim());
                        const numB = parseFloat(cellB.replace('R$', '').replace('%', '').replace('dia(s)', '').replace(/\./g, '').replace(',', '.').trim());
                        if (!isNaN(numA) && !isNaN(numB)) return sortAsc ? numA - numB : numB - numA;
                        return sortAsc ? cellA.localeCompare(cellB) : cellB.localeCompare(cellA);
                    });
                    currentPage = 1;
                    renderPage();
                });
            });
        }

        const parent = table.parentElement;
        const controlsHeader = document.createElement('div');
        controlsHeader.className = "flex flex-col sm:flex-row items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 gap-3";
        controlsHeader.innerHTML = `
            <div class="relative w-full sm:w-72">
                <i class="fas fa-search absolute left-3 top-3 text-slate-400 text-xs"></i>
                <input type="text" placeholder="Buscar nesta lista..." class="table-search-input w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-metodobsc-gold">
            </div>
            <div class="text-xs text-slate-500 dark:text-slate-400 font-medium table-info-text">
                Exibindo 1-${Math.min(pageSize, rows.length)} de ${rows.length} registros
            </div>
        `;
        const controlsFooter = document.createElement('div');
        controlsFooter.className = "flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300";
        controlsFooter.innerHTML = `
            <button type="button" class="btn-prev-page px-3 py-1.5 rounded bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 disabled:opacity-50">Anterior</button>
            <span class="page-num-display">Página 1</span>
            <button type="button" class="btn-next-page px-3 py-1.5 rounded bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 disabled:opacity-50">Próxima</button>
        `;
        parent.insertBefore(controlsHeader, table);
        parent.appendChild(controlsFooter);

        const searchInput = controlsHeader.querySelector('.table-search-input');
        const infoText = controlsHeader.querySelector('.table-info-text');
        const prevBtn = controlsFooter.querySelector('.btn-prev-page');
        const nextBtn = controlsFooter.querySelector('.btn-next-page');
        const pageDisplay = controlsFooter.querySelector('.page-num-display');

        function renderPage() {
            const start = (currentPage - 1) * pageSize;
            const end = start + pageSize;
            rows.forEach(r => r.style.display = 'none');
            filteredRows.slice(start, end).forEach(r => {
                r.style.display = '';
                tbody.appendChild(r);
            });
            const totalPages = Math.ceil(filteredRows.length / pageSize) || 1;
            pageDisplay.textContent = `Página ${currentPage} de ${totalPages}`;
            infoText.textContent = `Exibindo ${filteredRows.length ? start + 1 : 0}-${Math.min(end, filteredRows.length)} de ${filteredRows.length} registros`;
            prevBtn.disabled = currentPage === 1;
            nextBtn.disabled = currentPage >= totalPages;
        }

        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            filteredRows = rows.filter(r => r.textContent.toLowerCase().includes(query));
            currentPage = 1;
            renderPage();
        });
        prevBtn.addEventListener('click', () => { if (currentPage > 1) { currentPage--; renderPage(); } });
        nextBtn.addEventListener('click', () => { const totalPages = Math.ceil(filteredRows.length / pageSize); if (currentPage < totalPages) { currentPage++; renderPage(); } });
        renderPage();
    });
}
