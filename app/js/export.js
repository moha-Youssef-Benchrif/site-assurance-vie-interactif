/* export.js — export PDF : toutes les vues sont affichées, puis impression
   du navigateur (« Enregistrer au format PDF »). La mise en page vient de print.css. */
AV.exporter = (() => {
  let busy = false;

  function pdf() {
    if (busy) return;
    busy = true;
    AV.router.showAll();
    document.querySelectorAll('details').forEach(d => { d.dataset.wasOpen = d.open; d.open = true; });
    // Laisse Chart.js se redimensionner avant d'ouvrir la boîte d'impression
    setTimeout(() => window.print(), 600);
  }

  addEventListener('afterprint', () => {
    if (!busy) return;
    busy = false;
    document.querySelectorAll('details').forEach(d => { d.open = d.dataset.wasOpen === 'true'; });
    AV.router.refresh();
  });

  return { pdf };
})();
