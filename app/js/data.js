/* data.js — jeu de données unique (source : présentation d'origine) */
window.AV = window.AV || {};
AV.data = {
  ca: {
    years: ['2019', '2020', '2021', '2022', '2023'],
    values: [13.1, 13.8, 14.6, 16.4, 17.4],
    growth: [4.2, 5.3, 5.8, 12.3, 6.1]
  },
  canaux: { labels: ['Bancassurance', 'Agents généraux', 'Courtiers', 'Digital direct'], values: [61, 23, 11, 5] },
  produits: {
    labels: ['Épargne capitalisation', 'Mixte', 'Décès vie entière', 'UC / multisupport', 'Takaful'],
    values: [52, 22, 15, 8, 3]
  },
  penetration: {
    labels: ['Maroc', 'Arabie S.', 'Tunisie', 'Turquie', 'Pologne', 'France'],
    values: [3.1, 2.1, 1.8, 1.5, 3.4, 7.8]
  },
  // Indice /10 : Maroc, Arabie saoudite, France
  gaps: {
    cols: ['Maroc', 'Arabie S.', 'France'],
    rows: [
      ['Pénétration / PIB', [3.1, 2.1, 7.8]],
      ['Digitalisation', [1.5, 7.3, 8.2]],
      ['Offre UC', [2.0, 5.5, 9.0]],
      ['Culture financière', [2.8, 6.2, 7.5]],
      ['Incitation fiscale', [2.5, 5.0, 8.5]]
    ]
  },
  radar: {
    labels: ['Solidité bilan', 'Digitalisation', 'Gamme', 'Expérience client', 'Coût acquisition', 'Croissance'],
    wafa: [9, 4, 8, 6, 4, 5],
    digital: [5, 9, 5, 9, 9, 9]
  },
  // Hypothèses du simulateur
  sim: { euroRate: 0.032, ucScenarios: { pessimiste: 0.02, central: 0.06, optimiste: 0.09 }, entryFee: 0.025, mgmtFee: 0.0085, deathCover: 1.1 }
};
