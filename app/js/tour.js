/* tour.js — visite guidée : projecteur (spotlight) + bulle explicative */
AV.tour = (() => {
  const steps = [
    { route: 'dashboard', sel: '[data-tour="nav"]', title: 'Navigation', text: 'Sept sections suivent le fil de l\'analyse. Les touches 1 à 7 ouvrent chacune d\'elles.' },
    { route: 'dashboard', sel: '[data-tour="kpis"]', title: 'Indicateurs clés', text: 'Quatre chiffres résument le marché. Le petit tracé sous le premier montre la tendance sur 5 ans.' },
    { route: 'dashboard', sel: '[data-tour="gauge"]', title: 'Jauge d\'objectif', text: 'La part dorée est la pénétration actuelle. Le vide restant est l\'écart à combler d\'ici 2030.' },
    { route: 'dashboard', sel: '[data-tour="heatmap"]', title: 'Carte thermique', text: 'Chaque case note un pays sur une dimension. Rouge : en retard. Vert : en avance. Survolez une case pour le détail.' },
    { route: 'simulateur', sel: '[data-tour="sim-controls"]', title: 'Curseurs du simulateur', text: 'Changez la prime, la durée ou la part d\'UC. Tout se recalcule en direct.' },
    { route: 'simulateur', sel: '[data-tour="sim-chart"]', title: 'Éventail des résultats', text: 'La bande contient 90 % des trajectoires simulées. La ligne dorée est la médiane, la ligne pointillée ce que vous avez versé.' }
  ];
  let i = 0, spot, pop, active = false;

  function build() {
    spot = document.createElement('div'); spot.className = 'tour-spot';
    pop = document.createElement('div'); pop.className = 'tour-pop glass';
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-live', 'polite'); pop.setAttribute('aria-label', 'Visite guidée');
    pop.innerHTML = '<h3></h3><p></p><div class="tour-actions"><span class="count"></span><span><button class="btn ghost" data-a="prev" type="button">Préc.</button> <button class="btn" data-a="next" type="button">Suivant</button></span></div>';
    pop.addEventListener('click', e => {
      const a = e.target.dataset.a;
      if (a === 'prev') show(i - 1); else if (a === 'next') (i === steps.length - 1 ? stop() : show(i + 1));
    });
    document.body.append(spot, pop);
  }

  function place() {
    const s = steps[i], el = document.querySelector(`#view-${s.route} ${s.sel}`) || document.querySelector(s.sel);
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'instant' in window ? 'instant' : 'auto' });
    requestAnimationFrame(() => {
      const r = el.getBoundingClientRect(), pad = 8;
      Object.assign(spot.style, { top: r.top - pad + 'px', left: r.left - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
      const ph = pop.offsetHeight, pw = pop.offsetWidth;
      let top = r.bottom + 16;
      if (top + ph > innerHeight - 12) top = Math.max(12, r.top - ph - 16);
      let left = Math.min(Math.max(12, r.left), innerWidth - pw - 12);
      if (top < 12 || (r.height > innerHeight * 0.7)) top = Math.max(12, innerHeight - ph - 20);
      Object.assign(pop.style, { top: top + 'px', left: left + 'px' });
    });
  }

  function show(n) {
    if (n < 0 || n >= steps.length) return;
    i = n;
    const s = steps[i];
    pop.querySelector('h3').textContent = s.title;
    pop.querySelector('p').textContent = s.text;
    pop.querySelector('.count').textContent = `${i + 1} / ${steps.length}`;
    pop.querySelector('[data-a="prev"]').disabled = i === 0;
    pop.querySelector('[data-a="next"]').textContent = i === steps.length - 1 ? 'Terminer' : 'Suivant';
    if (location.hash.slice(1) !== s.route) { location.hash = s.route; setTimeout(place, 600); } else place();
    pop.querySelector('[data-a="next"]').focus({ preventScroll: true });
  }

  function start() { if (active) return; active = true; if (!spot) build(); spot.hidden = pop.hidden = false; show(0); }
  function stop() { active = false; if (spot) spot.hidden = pop.hidden = true; AV.router.goTo('guide'); }

  addEventListener('keydown', e => {
    if (!active) return;
    if (e.key === 'Escape') stop();
    if (e.key === 'ArrowRight') (i === steps.length - 1 ? stop() : show(i + 1));
    if (e.key === 'ArrowLeft') show(i - 1);
  });
  addEventListener('resize', () => active && place());

  return { start, stop, isActive: () => active };
})();
