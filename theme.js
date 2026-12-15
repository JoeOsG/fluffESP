(function () {
    const STORAGE_KEY = 'fluffesp-theme';
    const root = document.documentElement;

    function getPreferredTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'dark' || saved === 'light') {
                return saved;
            }
        } catch (e) {
            // Ignore storage access errors
        }
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        const toggleBtn = document.getElementById('theme-toggle');
        if (toggleBtn) {
            const isDark = theme === 'dark';
            toggleBtn.setAttribute('aria-pressed', String(isDark));
            toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');

            const iconSpan = document.createElement('span');
            iconSpan.className = 'theme-icon';
            iconSpan.setAttribute('aria-hidden', 'true');
            iconSpan.textContent = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';

            const labelSpan = document.createElement('span');
            labelSpan.textContent = isDark ? 'Light' : 'Dark';

            toggleBtn.replaceChildren(iconSpan, labelSpan);
        }
    }

    // Apply immediately in <head> to prevent theme flash on load/navigation
    applyTheme(getPreferredTheme());

    document.addEventListener('DOMContentLoaded', function () {
        applyTheme(root.getAttribute('data-theme') || getPreferredTheme());

        const toggleBtn = document.getElementById('theme-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
                const next = current === 'dark' ? 'light' : 'dark';
                try {
                    localStorage.setItem(STORAGE_KEY, next);
                } catch (e) {
                    // Ignore storage access errors
                }
                applyTheme(next);
            });
        }

        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            const handleSystemChange = function (e) {
                try {
                    if (localStorage.getItem(STORAGE_KEY)) return;
                } catch (err) {
                    // Ignore storage access errors
                }
                applyTheme(e.matches ? 'dark' : 'light');
            };
            if (mediaQuery.addEventListener) {
                mediaQuery.addEventListener('change', handleSystemChange);
            } else if (mediaQuery.addListener) {
                mediaQuery.addListener(handleSystemChange);
            }
        }
    });
})();
