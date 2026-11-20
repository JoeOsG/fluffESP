document.addEventListener('DOMContentLoaded', function () {
    const COLUMNS = ['pronoun', 'present', 'preterite', 'imperfect', 'conditional', 'future'];
    const table = document.getElementById('conjugation-table');
    const checkboxes = document.querySelectorAll('.col-toggle');
    const presetButtons = document.querySelectorAll('[data-preset]');
    const noColsRow = document.getElementById('no-columns-row');

    function updateVisibility() {
        let visibleCount = 0;
        checkboxes.forEach(cb => {
            const col = cb.dataset.col;
            const isHidden = !cb.checked;
            table.classList.toggle('hide-' + col, isHidden);
            if (cb.checked) {
                visibleCount++;
            }
        });

        if (noColsRow) {
            noColsRow.style.display = visibleCount === 0 ? '' : 'none';
        }

        updateActivePreset();
    }

    function updateActivePreset() {
        const checked = Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.dataset.col);

        presetButtons.forEach(btn => {
            const preset = btn.dataset.preset;
            if (preset === 'all') {
                btn.classList.toggle('active', checked.length === COLUMNS.length);
            } else if (preset) {
                // Matches if the preset tense is checked and other tenses are unchecked (pronoun may be checked or not)
                const tensesChecked = checked.filter(col => col !== 'pronoun');
                const isSingleTenseMatch = tensesChecked.length === 1 && tensesChecked[0] === preset;
                btn.classList.toggle('active', isSingleTenseMatch);
            }
        });
    }

    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateVisibility);
    });

    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.dataset.preset;
            if (preset === 'all') {
                checkboxes.forEach(cb => cb.checked = true);
            } else {
                checkboxes.forEach(cb => {
                    if (cb.dataset.col === 'pronoun' || cb.dataset.col === preset) {
                        cb.checked = true;
                    } else {
                        cb.checked = false;
                    }
                });
            }
            updateVisibility();
        });
    });

    // Initial sync
    updateVisibility();
});
