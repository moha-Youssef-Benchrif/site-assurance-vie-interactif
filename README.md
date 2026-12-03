<p align="center">
  <img src="assets/banner.svg" alt="Assurance Vie Maroc — Cockpit de décision" width="100%">
</p>

# Assurance Vie Maroc — Cockpit de décision

Site interactif d'analyse du marché de l'assurance vie individuelle au Maroc (projet EMSI, Finance & Actuariat). Il remplace la présentation en diapositives par un tableau de bord, un simulateur d'épargne et un guide d'utilisation.

## Contenu

- **Tableau de bord** : KPI, chiffre d'affaires, jauge d'objectif 2030, canaux, carte thermique des écarts.
- **Marché, Benchmark, Produit, Feuille de route** : diagnostic et recommandations.
- **Simulateur** : projection de l'épargne avec 600 trajectoires Monte-Carlo (médiane, bande P5–P95).
- **Guide** : parcours en 4 étapes, lecture des graphiques, glossaire, visite guidée.
- **Export PDF** : via l'impression du navigateur (une section par page A4).

## Lancer le site

Ouvrir `app/index.html` dans Chrome ou Edge, ou servir le dossier :

```powershell
python -m http.server 8765 --directory app
```

puis aller sur <http://localhost:8765>.

## Structure

```
app/
├── index.html
├── css/   tokens · base · components · print
└── js/    data · ui · charts · simulator · router · tour · export · main
assurance_vie_maroc_presentation.html   # présentation d'origine
```

Les scripts sont des IIFE sur l'espace de noms `AV` (pas de modules ES), pour fonctionner aussi en `file://`. Chart.js 4.4.0 est chargé depuis cdnjs.

## Avertissement

Les chiffres de marché proviennent de la présentation d'origine et n'ont pas été vérifiés de façon indépendante. Le simulateur est un outil pédagogique, pas un conseil en investissement.
