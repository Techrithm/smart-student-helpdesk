/**
 * SmartHelpdesk — Dark Mode
 * Applies saved theme on load, injects toggle button into navbar.
 */

// Apply saved theme immediately to avoid flash of wrong theme
(function () {
    if (localStorage.getItem('smarthelpdesk-theme') === 'dark') {
        document.documentElement.classList.add('dark');
    }
})();

document.addEventListener('DOMContentLoaded', function () {

    // ── Inject toggle button into navbar ──────────────────────────
    const btn = document.createElement('button');
    btn.id = 'themeToggle';
    btn.className = 'theme-toggle';
    btn.setAttribute('aria-label', 'Toggle dark mode');
    setIcon(btn);

    // Prefer inserting inside .nav-links; fallback to .nav
    const target = document.querySelector('.nav-links') || document.querySelector('.nav');
    if (target) target.appendChild(btn);

    // ── Toggle handler ────────────────────────────────────────────
    btn.addEventListener('click', function () {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        localStorage.setItem('smarthelpdesk-theme', isDark ? 'dark' : 'light');
        setIcon(btn);
    });

    function setIcon(btn) {
        const isDark = document.documentElement.classList.contains('dark');
        btn.textContent = isDark ? '☀️' : '🌙';
        btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
});
