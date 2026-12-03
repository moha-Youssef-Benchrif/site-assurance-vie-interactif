/* router.js — navigation par hash, montage paresseux des vues, liens "suivant" */
AV.router = (() => {
  let routes = [], mounts = {}, current = null;
  const mounted = new Set();

  function init(r, m) {
    routes = r; mounts = m;
    document.getElementById('nav').innerHTML = routes.map((x, i) =>
      `<a href="#${x.id}" data-route="${x.id}"><span class="nav-ico" aria-hidden="true">${x.icon}</span><span class="nav-label">${x.label}</span><kbd>${i + 1}</kbd></a>`).join('');

    // Pied de vue : précédent / suivant (le parcours se termine par le guide)
    routes.forEach((x, i) => {
      const prev = routes[i - 1], next = routes[i + 1];
      const f = document.createElement('footer');
      f.className = 'next';
      f.innerHTML = (prev ? `<a href="#${prev.id}"><small>← Précédent</small>${prev.label}</a>` : '<span></span>') +
        (next ? `<a href="#${next.id}"><small>Suivant →</small>${next.label}</a>` : `<a href="#dashboard"><small>Fin du parcours</small>Retour au tableau de bord</a>`);
      document.getElementById('view-' + x.id).appendChild(f);
    });

    addEventListener('hashchange', go);
    go();
  }

  function go() {
    const id = location.hash.slice(1);
    const r = routes.find(x => x.id === id) || routes[0];
    routes.forEach(x => { document.getElementById('view-' + x.id).hidden = x.id !== r.id; });
    document.querySelectorAll('#nav a').forEach(a => {
      if (a.dataset.route === r.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    current = r.id;
    document.title = r.label + ' — Assurance Vie Maroc';
    if (!mounted.has(r.id)) { mounted.add(r.id); if (mounts[r.id]) mounts[r.id](); }
    else AV.charts.resizeAll();
    scrollTo(0, 0);
    const h = document.querySelector('#view-' + r.id + ' h1');
    if (h) h.focus({ preventScroll: true });
  }

  const goTo = id => { location.hash = id; };
  const list = () => routes;

  // Export : affiche toutes les vues (montées, donc avec leurs graphiques)
  function showAll() {
    routes.forEach(x => {
      document.getElementById('view-' + x.id).hidden = false;
      if (!mounted.has(x.id)) { mounted.add(x.id); if (mounts[x.id]) mounts[x.id](); }
    });
    AV.charts.resizeAll();
  }
  // Changement de thème : reconstruit la vue visible, les autres le seront à leur prochaine visite
  function remount() {
    mounted.clear();
    if (current) { mounted.add(current); if (mounts[current]) mounts[current](); }
  }
  return { init, goTo, list, showAll, refresh: go, remount };
})();
