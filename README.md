<p align="center">
  <img src="assets/banner.svg" alt="Assurance Vie Maroc — Cockpit de décision" width="100%">
</p>

<p align="center">
  <a href="https://yussefnegotiumx-stack.github.io/site-assurance-vie-interactif/"><img alt="Démo en ligne" src="https://img.shields.io/badge/d%C3%A9mo-en%20ligne-1A1A1A?style=flat-square"></a>
  <a href="https://github.com/yussefnegotiumx-stack/site-assurance-vie-interactif/actions/workflows/pages/pages-build-deployment"><img alt="Déploiement GitHub Pages" src="https://github.com/yussefnegotiumx-stack/site-assurance-vie-interactif/actions/workflows/pages/pages-build-deployment/badge.svg"></a>
  <img alt="Version 1.0" src="https://img.shields.io/badge/version-1.0-666666?style=flat-square">
  <a href="LICENSE"><img alt="Licence MIT" src="https://img.shields.io/badge/licence-MIT-1A1A1A?style=flat-square"></a>
  <img alt="Stack" src="https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS%20%C2%B7%20Chart.js-666666?style=flat-square">
</p>

# Assurance Vie Maroc — Cockpit de décision

> **Un tableau de bord, un simulateur et un guide pour comprendre l'épargne longue au Maroc, sans installer quoi que ce soit.**

Projet EMSI (Finance & Actuariat). Il transforme un diagnostic sectoriel de l'assurance vie individuelle en application web : indicateurs clés, benchmark, simulation Monte-Carlo du capital constitué et visite guidée.

**[Voir la démo en ligne](https://yussefnegotiumx-stack.github.io/site-assurance-vie-interactif/)**

---

## Table des matières

1. [Problématique et solution](#problématique-et-solution)
2. [Fonctionnalités](#fonctionnalités)
3. [Processus de conception](#processus-de-conception)
4. [Flux de données](#flux-de-données)
5. [Stack technologique et visualisations](#stack-technologique-et-visualisations)
6. [Tableau récapitulatif des méthodes](#tableau-récapitulatif-des-méthodes)
7. [Démarrage rapide](#démarrage-rapide)
8. [Structure du dépôt](#structure-du-dépôt)
9. [Limites et avertissements](#limites-et-avertissements)
10. [Licence](#licence)

---

## Problématique et solution

**Le problème.** Le diagnostic de départ était un diaporama de 10 slides. Les chiffres y sont figés : on ne peut ni les explorer, ni tester une hypothèse, ni comprendre d'où vient un écart. Un décideur doit croire les conclusions sur parole.

**La solution.** Le même contenu devient un cockpit que l'on manipule :

| Avant (diaporama) | Après (cockpit) |
| --- | --- |
| Chiffres statiques | KPI, jauge d'objectif et carte thermique des écarts |
| Un scénario « central » écrit à la main | 600 trajectoires simulées, bande P5–P95 |
| Navigation slide par slide | 7 sections, raccourcis clavier, parcours guidé |
| Aucune aide à la lecture | Guide en fin de parcours et visite guidée |
| Export impossible | Export PDF d'un rapport complet |

---

## Fonctionnalités

- [x] **Tableau de bord** : 4 KPI, chiffre d'affaires et croissance, jauge de pénétration, canaux, carte thermique
- [x] **Marché, Benchmark, Produit, Feuille de route** : diagnostic et recommandations
- [x] **Simulateur** : prime, durée, part d'unités de compte et volatilité réglables en direct
- [x] **Guide** : parcours en 4 étapes, lecture des graphiques, glossaire, raccourcis
- [x] **Visite guidée** : projecteur sur 6 éléments clés de l'interface
- [x] **Export PDF** : une section par page A4
- [x] **Accessibilité** : navigation clavier, `aria-label` sur les graphiques, respect de `prefers-reduced-motion`
- [x] **Mode clair et sombre** : bouton ☀/☾ ou touche `L`, choix mémorisé, sinon préférence du système
- [ ] Données chargées depuis une source externe vérifiée

---

## Processus de conception

```mermaid
flowchart TD
    A["1. Recherche<br/>analyse de la présentation source"] --> B["2. Wireframing<br/>7 vues, une idée par vue"]
    B --> C["3. Architecture de l'information<br/>du constat à la décision"]
    C --> D["4. Prototypage<br/>thème sombre, verre dépoli"]
    D --> E["5. Intégration dataviz<br/>Chart.js, heatmap, simulateur"]
    E --> F["6. Tests<br/>navigateur, console, rendu PDF"]
    F -. "retours" .-> B

    classDef step fill:#F5F5F0,stroke:#1A1A1A,color:#1A1A1A,stroke-width:1.5px;
    classDef key fill:#1A1A1A,stroke:#1A1A1A,color:#F5F5F0;
    class A,B,C,D,F step;
    class E key;
```

> [!NOTE]
> L'étape « Recherche » est ici une analyse du contenu de la présentation d'origine, pas une étude auprès d'utilisateurs. Aucun test utilisateur n'a été mené à ce stade.

**Les choix qui ont structuré le projet :**

1. **Le fil narratif d'abord.** Les sections suivent le raisonnement : constater, comprendre, simuler, décider, puis un guide pour relire le tout.
2. **Le verre sert la lisibilité, pas la décoration.** Le flou n'a d'effet que s'il y a de la matière derrière : des halos de couleur sont posés sous les cartes.
3. **Pas de build.** Les scripts sont des IIFE sur un espace de noms `AV`, sans modules ES, pour que `index.html` marche aussi en double-clic.
4. **Montage paresseux des vues.** Un graphique dans une section masquée n'a pas de taille : chaque vue est montée à sa première visite.

---

## Flux de données

```mermaid
flowchart TD
    subgraph SRC["Données brutes"]
        D1["data.js<br/>CA, canaux, produits, indices"]
        D2["Curseurs du simulateur<br/>prime, durée, UC, volatilité"]
    end

    D1 --> V["ui.js / charts.js<br/>formats, thème, couleurs"]
    D2 --> S["simulator.js<br/>600 trajectoires Monte-Carlo"]
    S --> P["Percentiles annuels<br/>P5, médiane, P95"]
    V --> C["Chart.js<br/>canvas responsive"]
    P --> C
    D1 --> H["Carte thermique<br/>DOM, teinte selon l'indice"]
    C --> U(["Interface interactive"])
    H --> U
    U --> X["export.js + print.css<br/>PDF A4"]

    classDef raw fill:#E6E6E0,stroke:#666666,color:#1A1A1A;
    classDef proc fill:#F5F5F0,stroke:#1A1A1A,color:#1A1A1A,stroke-width:1.5px;
    classDef out fill:#1A1A1A,stroke:#1A1A1A,color:#F5F5F0;
    class D1,D2 raw;
    class V,S,P,C,H proc;
    class U,X out;
```

> [!TIP]
> Le générateur aléatoire du simulateur est initialisé avec une graine fixe : mêmes curseurs, même graphique. Le résultat est reproductible et comparable d'une session à l'autre.

---

## Stack technologique et visualisations

| Technologie | Rôle dans le projet | Pourquoi ce choix |
| --- | --- | --- |
| **HTML, CSS, JavaScript natifs** | Interface, routeur, simulateur | Aucun outil de build, déploiement immédiat, code lisible |
| **[Chart.js 4.4](https://www.chartjs.org/)** | Barres, courbes, jauge, anneaux, radar, éventail | Rendu canvas rapide, bonne accessibilité, thème centralisé |
| **SVG natif** | Bannière, mini-tracé de tendance | Net à toute taille, quelques octets, aucune dépendance |
| **DOM + CSS** | Carte thermique | Plus accessible qu'un canvas : chaque case a son `aria-label` |
| **Mermaid.js** | Diagrammes de ce README | Rendu natif sur GitHub, versionné avec le code |
| **GitHub Pages** | Hébergement | Gratuit, HTTPS, déploiement à chaque push |

**Outils étudiés, non retenus pour l'instant :**

- **D3.js** : très puissant, mais le besoin ne justifie pas son coût d'apprentissage et de poids. À reconsidérer pour des cartes ou des diagrammes sur mesure.
- **ECharts** : riche (cartes, heatmaps natives), mais plus lourd que nécessaire ici.
- **Recharts** et **Tailwind CSS** : liés à React et à une chaîne de build, ce que le projet évite volontairement.

---

## Tableau récapitulatif des méthodes

| Étape / Méthode | Objectif UI/UX | Outil / Technologie | Résultat attendu |
| --- | --- | --- | --- |
| Analyse de la source | Identifier les messages clés et les données | Lecture de la présentation d'origine | 7 sections thématiques |
| Tokens de design | Cohérence visuelle et maintenance | Variables CSS (`tokens.css`) | Un seul endroit pour couleurs et typographie |
| Glassmorphism | Hiérarchie par la profondeur, lisibilité | `backdrop-filter`, bordures fines | Cartes lisibles sur fond animé |
| Échelle typographique | Lecture fluide du H1 au H4 | `clamp()`, Playfair Display, DM Sans | Titres clairs, textes contrastés |
| KPI et jauge | Lecture en un coup d'œil | Compteurs animés, Chart.js | Les chiffres clés repérés d'un regard |
| Carte thermique | Repérer les écarts sans lire un tableau | DOM, teinte selon l'indice sur 10 | Retards visibles par la couleur |
| Simulation Monte-Carlo | Montrer l'incertitude, pas un seul chiffre | Mouvement brownien géométrique, 600 trajectoires | Bande P5–P95 et médiane |
| Routeur par hash | Navigation sans rechargement, liens partageables | `hashchange`, montage paresseux | Transitions fluides, URL par section |
| Onboarding | Autonomie de l'utilisateur | Guide final, visite guidée à projecteur | Prise en main sans explication orale |
| Export PDF | Partager un rapport hors ligne | `print.css`, impression navigateur | Rapport A4, une section par page |

---

## Démarrage rapide

**Prérequis :** un navigateur récent (Chrome, Edge, Firefox, Safari). Python n'est nécessaire que pour servir les fichiers en local.

```bash
# 1. Cloner le dépôt
git clone https://github.com/yussefnegotiumx-stack/site-assurance-vie-interactif.git
cd site-assurance-vie-interactif

# 2. Servir le dossier app/
python -m http.server 8765 --directory app
```

Puis ouvrir <http://localhost:8765>. Ouvrir directement `app/index.html` fonctionne aussi.

**Raccourcis clavier :**

| Touche | Action |
| --- | --- |
| `1` à `7` | Aller à une section |
| `T` | Lancer la visite guidée |
| `L` | Basculer thème clair / sombre |
| `?` | Ouvrir le guide |
| `Échap` | Fermer la visite |

> [!TIP]
> Pour l'export PDF, cliquez sur **Exporter en PDF**, choisissez « Enregistrer au format PDF » comme imprimante et cochez « Graphiques d'arrière-plan » pour conserver le fond sombre.

---

## Structure du dépôt

```text
.
├── index.html                  # redirige vers app/ (GitHub Pages)
├── app/
│   ├── index.html              # les 7 vues
│   ├── css/                    # tokens · base · components · print
│   └── js/                     # data · ui · charts · simulator · router · theme · tour · export · main
├── assets/banner.svg           # bannière du README
├── assurance_vie_maroc_presentation.html   # présentation d'origine
└── LICENSE
```

---

## Limites et avertissements

> [!WARNING]
> Les chiffres de marché proviennent de la présentation d'origine et n'ont **pas été vérifiés de façon indépendante**. Ils doivent être confirmés auprès de l'ACAPS avant toute diffusion.

> [!IMPORTANT]
> Le simulateur est un outil **pédagogique**, pas un conseil en investissement. Il suppose des rendements moyens constants, une volatilité unique, et ne tient compte ni de l'impôt ni des rachats.

---

## Licence

Distribué sous licence **MIT**. Voir [LICENSE](LICENSE).

<p align="center"><sub>Projet EMSI — Finance &amp; Actuariat · v1.0</sub></p>
