/* simulator.js — projection déterministe + Monte-Carlo (600 trajectoires) */
AV.sim = (() => {
  const H = AV.data.sim;
  const PATHS = 600;

  // PRNG reproductible : mêmes curseurs => même graphique
  function mulberry32(a) {
    return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(rnd) { return Math.sqrt(-2 * Math.log(rnd() || 1e-12)) * Math.cos(2 * Math.PI * rnd()); }

  const monthly = r => Math.pow(1 + r, 1 / 12) - 1;

  // Capital annuel (valeur à chaque fin d'année) pour un rendement UC constant
  function deterministic({ prime, years, uc }, ucRate) {
    const net = (1 - uc) * H.euroRate + uc * ucRate - H.mgmtFee;
    const rm = monthly(net);
    let v = 0; const out = [0];
    for (let m = 1; m <= years * 12; m++) {
      v = (v + prime * (1 - H.entryFee)) * (1 + rm);
      if (m % 12 === 0) out.push(v);
    }
    return out;
  }

  // Monte-Carlo : UC en mouvement brownien géométrique, rééquilibrage mensuel
  function monteCarlo({ prime, years, uc, vol }) {
    const rnd = mulberry32(42);
    const mu = H.ucScenarios.central, euroM = monthly(H.euroRate), feeM = Math.pow(1 - H.mgmtFee, 1 / 12);
    const drift = (Math.log(1 + mu) - 0.5 * vol * vol) / 12, sd = vol / Math.sqrt(12);
    const byYear = Array.from({ length: years + 1 }, () => []);
    for (let p = 0; p < PATHS; p++) {
      let v = 0; byYear[0].push(0);
      for (let m = 1; m <= years * 12; m++) {
        const ucM = Math.exp(drift + sd * gauss(rnd)) - 1;
        v = (v + prime * (1 - H.entryFee)) * (1 + (1 - uc) * euroM + uc * ucM) * feeM;
        if (m % 12 === 0) byYear[m / 12].push(v);
      }
    }
    const q = (arr, k) => { const s = arr.slice().sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(k * s.length))]; };
    return {
      p5: byYear.map(a => q(a, 0.05)), p50: byYear.map(a => q(a, 0.5)), p95: byYear.map(a => q(a, 0.95)),
      paid: Array.from({ length: years + 1 }, (_, y) => prime * 12 * y)
    };
  }

  function read() {
    return {
      prime: +document.getElementById('in-prime').value,
      years: +document.getElementById('in-years').value,
      uc: +document.getElementById('in-uc').value / 100,
      vol: +document.getElementById('in-vol').value / 100
    };
  }

  function render() {
    const p = read(), $ = id => document.getElementById(id), { mad, nf } = AV.ui;
    $('out-prime').textContent = mad(p.prime);
    $('out-years').textContent = p.years + ' ans';
    $('out-uc').textContent = Math.round(p.uc * 100) + ' %';
    $('out-vol').textContent = Math.round(p.vol * 100) + ' %';

    const mc = monteCarlo(p), end = p.years;
    $('k-med').textContent = mad(mc.p50[end]);
    $('k-p5').textContent = mad(mc.p5[end]);
    $('k-p95').textContent = mad(mc.p95[end]);
    const gain = mc.p50[end] - mc.paid[end];
    $('k-gain').textContent = `Gain médian ${gain >= 0 ? '+' : ''}${mad(gain)} sur ${mad(mc.paid[end])} versés`;
    $('sim-death').textContent = `Capital décès garanti (110 % de l'épargne médiane) : ${mad(mc.p50[end] * H.deathCover)}.`;

    const scen = [['Pessimiste', 'pessimiste', '--rose'], ['Central', 'central', '--gold'], ['Optimiste', 'optimiste', '--green']];
    $('sim-scen').innerHTML = scen.map(([label, key, col]) => {
      const rate = H.ucScenarios[key], v = deterministic(p, rate).pop();
      return `<div class="scen" style="--c:var(${col})"><span>${label} · UC à ${nf(1).format(rate * 100)} %</span><b>${mad(v)}</b></div>`;
    }).join('');

    const labels = mc.p50.map((_, i) => i === 0 ? 'Départ' : 'An ' + i);
    AV.charts.make('ch-sim', {
      type: 'line',
      data: { labels, datasets: [
        { label: 'P95', data: mc.p95, borderColor: 'rgba(88,199,149,0.6)', borderWidth: 1, pointRadius: 0, fill: '+1', backgroundColor: 'rgba(212,175,90,0.16)' },
        { label: 'Médiane', data: mc.p50, borderColor: AV.ui.css('--gold-2'), borderWidth: 2.5, pointRadius: 0, fill: false },
        { label: 'P5', data: mc.p5, borderColor: 'rgba(239,127,127,0.6)', borderWidth: 1, pointRadius: 0, fill: false },
        { label: 'Versements cumulés', data: mc.paid, borderColor: AV.ui.css('--text-3'), borderDash: [5, 5], borderWidth: 1.5, pointRadius: 0, fill: false }
      ] },
      options: {
        interaction: { mode: 'index', intersect: false }, animation: { duration: 350 },
        scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 8 } }, y: { grid: { color: AV.ui.css('--grid') }, ticks: { callback: v => nf(0).format(v / 1000) + ' k' }, title: { display: true, text: 'MAD' } } },
        plugins: { tooltip: { callbacks: { label: x => ` ${x.dataset.label} : ${mad(x.parsed.y)}` } } }
      }
    });
  }

  let bound = false;
  function init() {
    if (!bound) { // idempotent : init() est aussi rappelé au changement de thème
      bound = true;
      let t;
      document.getElementById('sim-form').addEventListener('input', () => { clearTimeout(t); t = setTimeout(render, 60); });
    }
    render();
  }

  return { init, render, deterministic, monteCarlo };
})();
