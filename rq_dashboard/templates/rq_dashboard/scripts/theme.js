(function () {
    const KEY = 'rq-dashboard-theme';
    const THEMES = ['auto', 'light', 'dark'];
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    function getPreference() {
        try {
            const value = localStorage.getItem(KEY);

            if (THEMES.includes(value)) { return value; }
        } catch {}

        return 'auto';
    }

    function apply(pref) {
        const resolved = pref === 'auto' ? (media.matches ? 'dark' : 'light') : pref;
        root.setAttribute('data-theme', resolved);
        root.setAttribute('data-theme-preference', pref);
    }

    function setPreference(pref) {
        try { localStorage.setItem(KEY, pref); } catch {}
        apply(pref);
    }

    media.addEventListener('change', function () {
        if (getPreference() === 'auto') { apply('auto'); }
    });

    apply(getPreference());

    function initSwitch() {
        const container = document.getElementById('theme-switch');

        if (!container) { return; }
        const buttons = container.querySelectorAll('[data-theme-value]');

        function markActive(pref) {
            buttons.forEach(function (button) {
                const isActive = button.getAttribute('data-theme-value') === pref;
                button.classList.toggle('active', isActive);
                button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        }

        markActive(getPreference());
        container.addEventListener('click', function (event) {
            const button = event.target.closest('[data-theme-value]');

            if (!button) { return; }
            const pref = button.getAttribute('data-theme-value');
            setPreference(pref);
            markActive(pref);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSwitch);
    } else {
        initSwitch();
    }
})();
