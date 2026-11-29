document.addEventListener('DOMContentLoaded', function () {
    const table = document.getElementById('connectors-table');
    if (!table) return;

    const searchInput = document.getElementById('connector-search');
    const categoryButtons = document.querySelectorAll('#category-filters [data-category]');
    const presetButtons = document.querySelectorAll('#study-presets [data-preset]');
    const columnCheckboxes = document.querySelectorAll('#column-toggles .col-toggle');
    const rows = Array.from(table.querySelectorAll('tbody tr:not(#no-results-row)'));
    const noResultsRow = document.getElementById('no-results-row');
    const resultsCountEl = document.getElementById('results-count');

    let activeCategory = 'all';
    let searchQuery = '';

    // Filter rows by Category & Search
    function filterRows() {
        let visibleCount = 0;
        const normalizedQuery = searchQuery.trim().toLowerCase();

        rows.forEach(row => {
            const matchesCategory = activeCategory === 'all' || row.dataset.category === activeCategory;
            const rowText = row.textContent.toLowerCase();
            const matchesSearch = !normalizedQuery || rowText.includes(normalizedQuery);

            if (matchesCategory && matchesSearch) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });

        if (noResultsRow) {
            noResultsRow.style.display = visibleCount === 0 ? '' : 'none';
        }

        if (resultsCountEl) {
            const total = rows.length;
            resultsCountEl.textContent = `Showing ${visibleCount} of ${total} connectors`;
        }
    }

    // Category button handling
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.dataset.category;
            filterRows();
        });
    });

    // Real-time search handling
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        filterRows();
    });

    // Column visibility toggle
    function updateColumnVisibility() {
        columnCheckboxes.forEach(cb => {
            const col = cb.dataset.col;
            const isHidden = !cb.checked;
            table.classList.toggle('hide-' + col, isHidden);
        });
        updateStudyPresetState();
    }

    columnCheckboxes.forEach(cb => {
        cb.addEventListener('change', updateColumnVisibility);
    });

    // Study Presets handling
    function updateStudyPresetState() {
        const isFunction = document.querySelector('.col-toggle[data-col="function"]')?.checked;
        const isConnector = document.querySelector('.col-toggle[data-col="connector"]')?.checked;
        const isMeaning = document.querySelector('.col-toggle[data-col="meaning"]')?.checked;
        const isExample = document.querySelector('.col-toggle[data-col="example"]')?.checked;

        presetButtons.forEach(btn => {
            const preset = btn.dataset.preset;
            if (preset === 'all') {
                btn.classList.toggle('active', isFunction && isConnector && isMeaning && isExample);
            } else if (preset === 'hide-meanings') {
                btn.classList.toggle('active', isFunction && isConnector && !isMeaning && isExample);
            } else if (preset === 'hide-spanish') {
                btn.classList.toggle('active', isFunction && !isConnector && isMeaning && isExample);
            } else if (preset === 'hide-examples') {
                btn.classList.toggle('active', isFunction && isConnector && isMeaning && !isExample);
            }
        });
    }

    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.dataset.preset;

            if (preset === 'all') {
                columnCheckboxes.forEach(cb => cb.checked = true);
            } else if (preset === 'hide-meanings') {
                columnCheckboxes.forEach(cb => {
                    cb.checked = (cb.dataset.col !== 'meaning');
                });
            } else if (preset === 'hide-spanish') {
                columnCheckboxes.forEach(cb => {
                    cb.checked = (cb.dataset.col !== 'connector');
                });
            } else if (preset === 'hide-examples') {
                columnCheckboxes.forEach(cb => {
                    cb.checked = (cb.dataset.col !== 'example');
                });
            }

            updateColumnVisibility();
        });
    });

    // Initial setup
    updateColumnVisibility();
    filterRows();
});
