/* charts.js — thème Chart.js et fabriques de graphiques */
AV.charts = (() => {
  const reg = {};
  const c = n => AV.ui.css(n);

  function applyTheme() {
    const D = Chart.defaults;
    D.color = c('--text-2');
    D.font.family = "'DM Sans', system-ui, sans-serif";
    D.font.size = 12;
    D.borderColor = c('--grid');
    D.maintainAspectRatio = false;
    D.plugins.legend.labels.boxWidth = 10;
    D.plugins.legend.labels.usePointStyle = true;
    Object.assign(D.plugins.tooltip, {
      backgroundColor: c('--tooltip-bg'), borderColor: c('--tooltip-border'), borderWidth: 1,
      padding: 10, titleColor: c('--text'), bodyColor: c('--text-2'), cornerRadius: 8
    });
  }

  function make(id, cfg) {
    if (reg[id]) reg[id].destroy();
    reg[id] = new Chart(document.getElementById(id), cfg);
    return reg[id];
  }

  // Lu à l'appel (pas au chargement) : suit le thème courant
  const grid = () => ({ color: c('--grid') });

  const builders = {
    dashboard() {
      const d = AV.data;
      make('ch-ca', {
        type: 'bar',
        data: {
          labels: d.ca.years,
          datasets: [
            { label: 'Primes Vie (Md MAD)', data: d.ca.values, backgroundColor: c('--gold'), borderRadius: 6, order: 2 },
            { label: 'Croissance (%)', data: d.ca.growth, type: 'line', yAxisID: 'y1', borderColor: c('--teal'), pointBackgroundColor: c('--teal'), tension: 0.35, order: 1 }
          ]
        },
        options: { scales: { x: { grid: { display: false } }, y: { grid: grid(), title: { display: true, text: 'Md MAD' } }, y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: c('--teal') }, title: { display: true, text: '%' } } } }
      });
      make('ch-gauge', {
        type: 'doughnut',
        data: { datasets: [{ data: [3.1, 1.4], backgroundColor: [c('--gold'), c('--track')], borderWidth: 0 }] },
        options: { rotation: 270, circumference: 180, cutout: '78%', plugins: { tooltip: { enabled: false }, legend: { display: false } } }
      });
      make('ch-canaux', {
        type: 'doughnut',
        data: { labels: d.canaux.labels, datasets: [{ data: d.canaux.values, backgroundColor: [c('--gold'), c('--teal'), c('--green'), c('--rose')], borderWidth: 0, hoverOffset: 6 }] },
        options: { cutout: '62%', plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: x => ` ${x.label} : ${x.parsed} %` } } } }
      });
      AV.ui.heatmap(document.getElementById('heatmap'), d.gaps);
      document.querySelectorAll('[data-count]').forEach(AV.ui.countUp);
      const sp = document.querySelector('[data-spark="ca"]');
      if (sp) AV.ui.spark(sp, d.ca.values);
    },

    marche() {
      const d = AV.data.produits;
      make('ch-prod', {
        type: 'doughnut',
        data: { labels: d.labels, datasets: [{ data: d.values, backgroundColor: [c('--gold'), c('--teal'), c('--gold-dim'), c('--green'), c('--rose')], borderWidth: 0, hoverOffset: 8 }] },
        options: { cutout: '55%', plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: x => ` ${x.label} : ${x.parsed} %` } } } }
      });
    },

    benchmark() {
      const r = AV.data.radar, p = AV.data.penetration;
      make('ch-radar', {
        type: 'radar',
        data: { labels: r.labels, datasets: [
          { label: 'Wafa Assurance', data: r.wafa, borderColor: c('--gold'), backgroundColor: 'rgba(212,175,90,0.18)', pointBackgroundColor: c('--gold') },
          { label: 'Challenger digital', data: r.digital, borderColor: c('--teal'), backgroundColor: 'rgba(52,209,207,0.15)', pointBackgroundColor: c('--teal') }
        ] },
        options: { scales: { r: { min: 0, max: 10, ticks: { backdropColor: 'transparent', stepSize: 2 }, grid: grid(), angleLines: grid(), pointLabels: { color: c('--text-2') } } } }
      });
      make('ch-bench', {
        type: 'bar',
        data: { labels: p.labels, datasets: [{ data: p.values, borderRadius: 6, backgroundColor: p.labels.map(l => l === 'Maroc' ? c('--gold') : l === 'France' ? c('--green') : l === 'Arabie S.' ? c('--teal') : c('--neutral-bar')) }] },
        options: { plugins: { legend: { display: false }, tooltip: { callbacks: { label: x => ` ${x.parsed.y} % du PIB` } } }, scales: { x: { grid: { display: false } }, y: { grid: grid(), max: 9, ticks: { callback: v => v + ' %' } } } }
      });
    }
  };

  function resizeAll() { Object.values(reg).forEach(ch => ch.resize()); }

  return { applyTheme, make, builders, resizeAll };
})();
