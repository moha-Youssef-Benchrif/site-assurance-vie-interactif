/* main.js — point d'entrée : déclare les routes et branche les modules */
(() => {
  AV.charts.applyTheme();

  const routes = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '▦' },
    { id: 'marche', label: 'Marché', icon: '◔' },
    { id: 'benchmark', label: 'Benchmark', icon: '⚖' },
    { id: 'simulateur', label: 'Simulateur', icon: '∿' },
    { id: 'produit', label: 'Produit', icon: '◆' },
    { id: 'roadmap', label: 'Feuille de route', icon: '➤' },
    { id: 'guide', label: 'Guide', icon: '?' }
  ];

  // Chaque vue n'est montée qu'à sa première visite (canvas visible => bonne taille)
  AV.router.init(routes, {
    dashboard: AV.charts.builders.dashboard,
    marche: AV.charts.builders.marche,
    benchmark: AV.charts.builders.benchmark,
    simulateur: AV.sim.init
  });

  AV.theme.init();
  document.querySelectorAll('.js-pdf').forEach(b => b.addEventListener('click', AV.exporter.pdf));
  document.getElementById('btn-tour').addEventListener('click', AV.tour.start);

  addEventListener('keydown', e => {
    if (AV.tour.isActive() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= routes.length) AV.router.goTo(routes[n - 1].id);
    else if (e.key === '?') AV.router.goTo('guide');
    else if (e.key.toLowerCase() === 't') AV.tour.start();
    else if (e.key.toLowerCase() === 'l') AV.theme.toggle();
  });
})();
