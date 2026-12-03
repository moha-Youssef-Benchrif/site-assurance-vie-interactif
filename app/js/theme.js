/* theme.js — thème clair / sombre. Choix mémorisé ; sinon préférence du système.
   (L'attribut data-theme est posé très tôt par le script inline de index.html,
   pour éviter un flash de mauvais thème au chargement.) */
AV.theme = (() => {
  const KEY = 'av-theme';
  const root = document.documentElement;
  const get = () => (root.dataset.theme === 'light' ? 'light' : 'dark');

  function syncButton() {
    const btn = document.getElementById('btn-theme');
    if (!btn) return;
    const light = get() === 'light';
    btn.textContent = light ? '☾' : '☀';
    btn.setAttribute('aria-label', light ? 'Passer en mode sombre' : 'Passer en mode clair');
    btn.title = btn.getAttribute('aria-label') + ' (touche L)';
  }

  function apply(mode, persist) {
    root.dataset.theme = mode;
    if (persist) { try { localStorage.setItem(KEY, mode); } catch (e) { /* stockage indisponible */ } }
    syncButton();
    AV.charts.applyTheme();   // couleurs par défaut de Chart.js
    AV.router.remount();      // reconstruit les graphiques de la vue visible
  }

  const toggle = () => apply(get() === 'light' ? 'dark' : 'light', true);

  function init() {
    syncButton();
    document.getElementById('btn-theme').addEventListener('click', toggle);
    // Suit le système tant que l'utilisateur n'a rien choisi
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
      let saved = null;
      try { saved = localStorage.getItem(KEY); } catch (err) { /* ignoré */ }
      if (!saved) apply(e.matches ? 'light' : 'dark', false);
    });
  }

  return { init, toggle, get };
})();
