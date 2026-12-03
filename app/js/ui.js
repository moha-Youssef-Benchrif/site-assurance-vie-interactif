/* ui.js — utilitaires d'interface (formats, compteurs, sparkline, heatmap) */
AV.ui = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nf = (d = 0) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const mad = v => nf(0).format(Math.round(v)) + ' MAD';
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  function countUp(el) {
    const to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, f = nf(dec);
    // Pas d'animation au rappel (changement de thème) ni si l'utilisateur la réduit
    if (reduce || el.dataset.done) { el.textContent = f.format(to); return; }
    el.dataset.done = '1';
    const t0 = performance.now(), dur = 900;
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = f.format(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  function spark(svg, values) {
    const min = Math.min(...values), max = Math.max(...values);
    const pts = values.map((v, i) => [(i / (values.length - 1)) * 100, 26 - ((v - min) / (max - min || 1)) * 24]);
    const d = pts.map(p => p.join(',')).join(' ');
    const last = pts[pts.length - 1];
    svg.innerHTML = `<polyline points="${d}" fill="none" stroke="${css('--gold')}" stroke-width="2" vector-effect="non-scaling-stroke"/>
      <circle cx="${last[0]}" cy="${last[1]}" r="2.5" fill="${css('--gold-2')}"/>`;
  }

  // Couleur d'une case : teinte 0 (rouge) → 140 (vert) selon l'indice /10
  // Thème clair : cases plus claires et opaques pour garder un texte noir lisible
  const heatColor = v => {
    const h = Math.round((v / 10) * 140);
    return document.documentElement.dataset.theme === 'light' ? `hsl(${h} 62% 60% / 0.85)` : `hsl(${h} 55% 42% / 0.6)`;
  };

  function heatmap(el, { cols, rows }) {
    let h = '<div></div>' + cols.map(c => `<div class="hm-head" role="columnheader">${c}</div>`).join('');
    rows.forEach(([label, vals]) => {
      h += `<div class="hm-row-label" role="rowheader">${label}</div>`;
      vals.forEach((v, i) => {
        h += `<div class="hm-cell" role="cell" style="background:${heatColor(v)}" title="${label} — ${cols[i]} : ${v}/10" aria-label="${label}, ${cols[i]} : ${v} sur 10">${nf(1).format(v)}</div>`;
      });
    });
    el.innerHTML = h;
  }

  return { nf, mad, css, countUp, spark, heatmap };
})();
