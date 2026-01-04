# Audit de Performance Initial - Menéame

**Site audité** : https://www.meneame.net/
**Outils utilisés** : PageSpeed Insights, Lighthouse 13.0.1, Chrome DevTools

---

## Table des matières

1. [Contexte et objectifs](#1-contexte-et-objectifs)
2. [Résumé exécutif](#2-résumé-exécutif)
3. [Métriques baseline - Desktop](#3-métriques-baseline---desktop)
4. [Métriques baseline - Mobile](#4-métriques-baseline---mobile)
5. [Analyse des problèmes par catégorie](#5-analyse-des-problèmes-par-catégorie)
6. [Graphiques et visualisations](#6-graphiques-et-visualisations)
7. [Plan d'actions priorisées](#7-plan-dactions-priorisées)
8. [Conclusion](#8-conclusion)

---

## 1. Contexte et objectifs

### 1.1 Description du site

**Menéame** est un agrégateur de liens et plateforme communautaire hispanophone, inspiré de Reddit/Digg. Les utilisateurs soumettent des liens vers des articles d'actualité qui sont ensuite votés par la communauté.

### 1.2 Problématique

Le site présente des **performances dégradées** malgré un contenu essentiellement textuel. Les scores Lighthouse révèlent :
- **Score Performance Desktop** : 49/100 (insuffisant)
- **Score Performance Mobile** : 14/100 (critique)

### 1.3 Objectifs de l'audit

| Objectif | Cible |
|----------|-------|
| Score Lighthouse Desktop | ≥ 95 |
| Score Lighthouse Mobile | ≥ 90 |
| LCP (Largest Contentful Paint) | < 2,5s |
| TBT (Total Blocking Time) | < 200ms |
| CLS (Cumulative Layout Shift) | < 0,1 |

---

## 2. Résumé exécutif

### Verdict global

| Critère | Desktop | Mobile | Verdict |
|---------|---------|--------|---------|
| Performance | 49 | 14 | **CRITIQUE** |
| Accessibilité | 80 | 81 | Acceptable |
| Bonnes pratiques | 73 | 73 | À améliorer |
| SEO | 83 | 92 | Acceptable |

### Points critiques identifiés

1. **GIF massif en LCP** (~1,5 Mo) - Impact majeur sur le temps de chargement
2. **JavaScript bloquant** - TBT > 3700ms desktop, 2760ms mobile
3. **Scripts tiers excessifs** - Ads, analytics, CMP représentent >80% du travail main-thread
4. **DOM surdimensionné** - ~2906 éléments HTML
5. **CSS/JS inutilisés** - Bootstrap complet chargé pour peu de fonctionnalités
6. **CLS élevé sur mobile** - 0,257 (seuil = 0,1)

### Paradoxe Field Data vs Lab Data

Les données réelles (CrUX) montrent de bonnes performances car les utilisateurs réguliers ont des connexions rapides et du cache. Les données Lab (simulation) révèlent les vrais problèmes pour les nouveaux visiteurs.

---

## 3. Métriques baseline - Desktop

### 3.1 Field Data (Chrome User Experience Report)

| Métrique | Valeur | Seuil bon | Statut |
|----------|--------|-----------|--------|
| LCP | 0,8s | ≤ 2,5s | ✅ Bon |
| INP | 46ms | ≤ 200ms | ✅ Bon |
| CLS | 0,1 | ≤ 0,1 | ⚠️ Limite |
| FCP | 0,5s | ≤ 1,8s | ✅ Bon |
| TTFB | 0,2s | ≤ 0,8s | ✅ Bon |

**Core Web Vitals** : ✅ Réussite (basé sur utilisateurs existants)

### 3.2 Lab Data (Lighthouse 13.0.1)

| Métrique | Valeur | Seuil bon | Seuil acceptable | Statut |
|----------|--------|-----------|------------------|--------|
| FCP | 0,7s | ≤ 1,8s | ≤ 3,0s | ✅ |
| LCP | 2,2s | ≤ 2,5s | ≤ 4,0s | ⚠️ |
| TBT | **3710ms** | ≤ 200ms | ≤ 600ms | ❌ CRITIQUE |
| CLS | 0,056 | ≤ 0,1 | ≤ 0,25 | ✅ |
| Speed Index | 5,2s | ≤ 3,4s | ≤ 5,8s | ⚠️ |

**Score Performance** : **49/100**

### 3.3 Détails Lighthouse Desktop

```
┌─────────────────────────────────────────────────────────┐
│  LIGHTHOUSE DESKTOP - SCORES                            │
├─────────────────────────────────────────────────────────┤
│  Performance      ████████░░░░░░░░░░░░  49              │
│  Accessibilité    ████████████████░░░░  80              │
│  Bonnes pratiques ██████████████░░░░░░  73              │
│  SEO              ████████████████░░░░  83              │
└─────────────────────────────────────────────────────────┘
```

---

## 4. Métriques baseline - Mobile

### 4.1 Field Data (Chrome User Experience Report)

| Métrique | Valeur | Seuil bon | Statut |
|----------|--------|-----------|--------|
| LCP | 0,8s | ≤ 2,5s | ✅ Bon |
| INP | 124ms | ≤ 200ms | ✅ Bon |
| CLS | 0,01 | ≤ 0,1 | ✅ Bon |
| FCP | 0,6s | ≤ 1,8s | ✅ Bon |
| TTFB | 0,3s | ≤ 0,8s | ✅ Bon |

**Core Web Vitals** : ✅ Réussite

### 4.2 Lab Data (Lighthouse 13.0.1 - Simulation 4G lente)

| Métrique | Valeur | Seuil bon | Seuil acceptable | Statut |
|----------|--------|-----------|------------------|--------|
| FCP | **4,8s** | ≤ 1,8s | ≤ 3,0s | ❌ CRITIQUE |
| LCP | **17,2s** | ≤ 2,5s | ≤ 4,0s | ❌ CRITIQUE |
| TBT | **2760ms** | ≤ 200ms | ≤ 600ms | ❌ CRITIQUE |
| CLS | **0,257** | ≤ 0,1 | ≤ 0,25 | ❌ CRITIQUE |
| Speed Index | **12,3s** | ≤ 3,4s | ≤ 5,8s | ❌ CRITIQUE |

**Score Performance** : **14/100** (CRITIQUE)

### 4.3 Détails Lighthouse Mobile

```
┌─────────────────────────────────────────────────────────┐
│  LIGHTHOUSE MOBILE - SCORES                             │
├─────────────────────────────────────────────────────────┤
│  Performance      ██░░░░░░░░░░░░░░░░░░  14              │
│  Accessibilité    ████████████████░░░░  81              │
│  Bonnes pratiques ██████████████░░░░░░  73              │
│  SEO              ██████████████████░░  92              │
└─────────────────────────────────────────────────────────┘
```

---

## 5. Analyse des problèmes par catégorie

### 5.1 Images (CRITIQUE)

| Problème | Impact | Métrique affectée | Gravité | Effort |
|----------|--------|-------------------|---------|--------|
| GIF LCP "El P programa" ~1560 KiB | Économie ~1248 KiB possible | LCP, SI | **P0** | M |
| Images sans dimensions explicites | Layout shifts | CLS | P1 | S |
| Formats non optimisés | Bande passante | LCP, SI | P1 | M |

**Détails du GIF problématique** :
- Fichier : Animation promotionnelle en page d'accueil
- Taille actuelle : ~1,5 Mo (1560 KiB)
- Taille cible : ~312 KiB (-80%)
- Solution : Convertir en vidéo MP4/WebM avec poster statique

**Preuve** : PageSpeed identifie ce GIF comme élément LCP principal

### 5.2 CSS (MAJEUR)

| Problème | Impact | Métrique affectée | Gravité | Effort |
|----------|--------|-------------------|---------|--------|
| CSS render-blocking (meneame.css) | Bloque le rendu | FCP, LCP | **P0** | M |
| Bootstrap complet (~150 KiB) | CSS inutilisé ~90% | FCP, TBT | P1 | L |
| Font Awesome complet | CSS inutilisé ~95% | FCP, TBT | P1 | M |
| Google Fonts sans font-display | Flash de texte invisible | CLS, FCP | P1 | S |

**CSS inutilisé estimé** : > 100 KiB sur ~180 KiB total

### 5.3 JavaScript (CRITIQUE)

| Problème | Impact | Métrique affectée | Gravité | Effort |
|----------|--------|-------------------|---------|--------|
| JS bloquant le rendu | Retarde FCP | FCP, TBT | **P0** | M |
| Polyfills obsolètes | Code inutile | TBT | P1 | S |
| JS inutilisé (estimé >500 KiB) | Parse/compile lent | TBT | **P0** | L |
| Évaluation script ~13s main-thread | Bloque interactions | TBT, INP | **P0** | L |

**Répartition Main-Thread** (Desktop) :
- Script Evaluation : 12 996 ms (63%)
- Parse/Compile : 2 592 ms (13%)
- Garbage Collection : 2 391 ms (12%)
- Autres : 2 521 ms (12%)
- **TOTAL** : ~20,5 secondes

### 5.4 Scripts Tiers (CRITIQUE)

| Tiers | Transfert | Main-thread | Impact | Gravité |
|-------|-----------|-------------|--------|---------|
| Google/Doubleclick Ads | ~800 KiB | ~8s | LCP, TBT | **P0** |
| Criteo | ~200 KiB | ~3s | TBT | P1 |
| CMP (Consentement) | ~150 KiB | ~2s | TBT, FCP | P1 |
| Google Analytics | ~50 KiB | ~1s | TBT | P2 |

**Chaîne critique maximale** : 16 468 ms (principalement ads/tiers)

### 5.5 DOM et Structure (MAJEUR)

| Problème | Valeur actuelle | Seuil recommandé | Gravité | Effort |
|----------|-----------------|------------------|---------|--------|
| Éléments DOM | 2906 | < 1500 | P1 | L |
| Profondeur maximale | Élevée | < 32 | P2 | M |
| Enfants par nœud | Élevé | < 60 | P2 | M |

**Impact** : DOM volumineux ralentit les opérations de style, layout, paint et JS.

### 5.6 Layout Shifts / CLS (CRITIQUE sur mobile)

| Source de CLS | Impact | Gravité | Effort |
|---------------|--------|---------|--------|
| Images sans width/height | 0,05-0,1 | P1 | S |
| Publicités sticky | 0,1-0,15 | **P0** | M |
| Header/Login dynamique | 0,02-0,05 | P2 | S |
| Fonts sans fallback metrics | 0,01-0,03 | P2 | S |

**CLS Desktop** : 0,056 (acceptable)
**CLS Mobile** : 0,257 (critique, seuil = 0,1)

### 5.7 Cache et Headers (MODÉRÉ)

| Problème | Ressources | Gravité | Effort |
|----------|------------|---------|--------|
| TTL faible scripts tiers | Ads, CMP, Analytics | P2 | N/A (tiers) |
| Cache statique mal configuré | CSS/JS propres | P2 | S |

### 5.8 Sécurité et Bonnes Pratiques (MODÉRÉ)

| Problème | Impact | Gravité | Effort |
|----------|--------|---------|--------|
| Absence CSP | Sécurité | P2 | M |
| Absence HSTS | Sécurité | P2 | S |
| Cookies tiers | Privacy, perf | P2 | M |
| Erreurs console JS | Debug, stabilité | P3 | S |
| Absence X-Frame-Options | Sécurité | P2 | S |

### 5.9 SEO (MODÉRÉ)

| Problème | Impact | Gravité | Effort |
|----------|--------|---------|--------|
| Meta description manquante | CTR recherche | P1 | S |
| Liens non explorables | Indexation | P2 | M |

---

## 6. Graphiques et visualisations

### 6.1 Radar des scores Lighthouse (Avant)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#E35614'}}}%%
pie showData
    title Scores Lighthouse Desktop (sur 100)
    "Performance (49)" : 49
    "Non atteint" : 51
```

```mermaid
pie showData
    title Scores Lighthouse Mobile (sur 100)
    "Performance (14)" : 14
    "Non atteint" : 86
```

### 6.2 Comparaison Desktop vs Mobile - Métriques clés

```mermaid
%%{init: {'theme': 'base'}}%%
xychart-beta
    title "Métriques Lab Data - Desktop vs Mobile"
    x-axis ["FCP (s)", "LCP (s)", "TBT (s)", "CLS (x100)", "SI (s)"]
    y-axis "Valeur" 0 --> 20
    bar [0.7, 2.2, 3.7, 5.6, 5.2]
    bar [4.8, 17.2, 2.76, 25.7, 12.3]
```

**Légende** : Bleu = Desktop | Rouge = Mobile

### 6.3 Distribution du temps Main-Thread (Desktop)

```mermaid
pie showData
    title Répartition Main-Thread (~20.5s)
    "Script Eval (13s)" : 63
    "Parse/Compile (2.6s)" : 13
    "Garbage Collection (2.4s)" : 12
    "Autres (2.5s)" : 12
```

### 6.4 Répartition des ressources par type

```mermaid
pie showData
    title Répartition taille des ressources
    "JavaScript (~60%)" : 60
    "Images (~20%)" : 20
    "CSS (~10%)" : 10
    "Fonts (~5%)" : 5
    "HTML (~5%)" : 5
```

### 6.5 Cascade des problèmes (Waterfall simplifié)

```mermaid
gantt
    title Cascade critique simplifiée
    dateFormat X
    axisFormat %s

    section HTML
    Parse HTML           :0, 200

    section CSS (Blocking)
    meneame.css          :200, 800
    bootstrap.css        :200, 1000
    font-awesome.css     :200, 900
    google-fonts         :200, 1200

    section JS (Blocking)
    main.js              :1200, 3000
    ads-scripts          :1200, 8000

    section Images
    GIF LCP              :1200, 5000

    section Tiers
    Criteo chain         :3000, 16468
```

---

## 7. Plan d'actions priorisées

### 7.1 Top 10 Quick Wins (Impact rapide, effort faible)

| # | Action | Impact | Effort | Métriques |
|---|--------|--------|--------|-----------|
| 1 | Ajouter `width` et `height` à toutes les images | ↓ CLS 50% | S | CLS |
| 2 | Ajouter `font-display: swap` aux fonts | ↓ CLS, ↓ FCP | S | CLS, FCP |
| 3 | Ajouter meta description | SEO | S | SEO |
| 4 | Différer JS non critique (`defer`/`async`) | ↓ FCP | S | FCP, TBT |
| 5 | Précharger le GIF/image LCP (`preload`) | ↓ LCP | S | LCP |
| 6 | Supprimer CSS/JS inline critique des `<head>` | ↓ FCP | S | FCP |
| 7 | Ajouter headers sécurité (HSTS, X-Frame) | Sécurité | S | BP |
| 8 | Corriger erreurs console JS | Stabilité | S | BP |
| 9 | Lazy-load images below-fold | ↓ LCP | S | LCP, SI |
| 10 | Utiliser `loading="lazy"` sur iframes pubs | ↓ TBT | S | TBT |

### 7.2 Top 10 Corrections structurelles (Impact fort, effort moyen/long)

| # | Action | Impact | Effort | Métriques |
|---|--------|--------|--------|-----------|
| 1 | **Convertir GIF → MP4/WebM** avec poster | ↓↓↓ LCP | M | LCP, SI |
| 2 | **Purger Bootstrap** (utiliser seulement le nécessaire) | ↓↓ TBT | L | TBT, FCP |
| 3 | **Purger Font Awesome** (subset ou icônes SVG) | ↓↓ TBT | M | TBT, FCP |
| 4 | **Charger Ads en async/lazy** après interaction | ↓↓↓ TBT | L | TBT, INP |
| 5 | **Réduire le DOM** (pagination, virtualisation) | ↓ TBT, Layout | L | TBT |
| 6 | **CSS critique inline + reste async** | ↓↓ FCP | M | FCP, LCP |
| 7 | **Tree-shake JS** (supprimer code mort) | ↓↓ TBT | M | TBT |
| 8 | **Self-host fonts** avec fallback système | ↓ CLS, ↓ FCP | M | CLS, FCP |
| 9 | **Implémenter CSP** stricte | Sécurité | M | BP |
| 10 | **Refonte architecturale** (SSR/SSG moderne) | ↓↓↓ Tout | XL | ALL |

### 7.3 Matrice Priorité/Effort

```
           │ Effort Faible (S)    │ Effort Moyen (M)     │ Effort Long (L)
───────────┼──────────────────────┼──────────────────────┼────────────────────
Impact     │ ✅ FAIRE MAINTENANT │ ✅ PLANIFIER         │ ⏳ BACKLOG
Fort       │ • width/height imgs  │ • GIF → Video        │ • Purger Bootstrap
(P0)       │ • defer JS           │ • CSS critical       │ • Refonte archi
           │ • font-display       │ • Tree-shake JS      │ • Lazy-load ads
───────────┼──────────────────────┼──────────────────────┼────────────────────
Impact     │ ✅ FAIRE RAPIDEMENT │ ⏳ SI TEMPS          │ ⏳ OPTIONNEL
Moyen      │ • meta description   │ • Self-host fonts    │ • Réduire DOM
(P1)       │ • lazy-load images   │ • Purger FA          │
           │ • preload LCP        │ • CSP                │
───────────┼──────────────────────┼──────────────────────┼────────────────────
Impact     │ ✅ NICE TO HAVE     │ ⏳ OPTIONNEL         │ ❌ NE PAS FAIRE
Faible     │ • Headers sécurité   │                      │
(P2)       │ • Fix console errors │                      │
```

---

## 8. Conclusion

### 8.1 Diagnostic

Le site **Menéame** souffre de problèmes de performance **structurels** :

1. **Architecture legacy** : Pas de bundling moderne, CSS/JS monolithiques
2. **Dépendance aux tiers** : Publicités représentent >60% du temps de chargement
3. **Optimisation images nulle** : GIF de 1,5 Mo en élément principal
4. **Mobile négligé** : Score 14/100 inacceptable en 2026

### 8.2 Recommandation principale

**Une refonte complète est nécessaire** pour atteindre les objectifs (Perf ≥85 desktop, ≥80 mobile).

Les quick wins ne suffiront pas : le site nécessite :
- Migration vers framework moderne (Next.js recommandé)
- Suppression/optimisation des scripts tiers
- Design system repensé (moins de dépendances)
- Stratégie d'images moderne (next/image, formats WebP/AVIF)

### 8.3 Prochaines étapes

1. ✅ Audit initial (ce document)
2. ⏳ Recommandations détaillées (doc suivant)
3. ⏳ Présentation synthétique
4. ⏳ Refonte Next.js
5. ⏳ Tests post-refonte
6. ⏳ Rapport final comparatif

---

## Annexes

### A. Commandes Lighthouse utilisées

```bash
# Desktop
lighthouse https://www.meneame.net/ \
  --preset=desktop \
  --output=html \
  --output=json \
  --output-path=./reports/baseline-desktop

# Mobile (par défaut)
lighthouse https://www.meneame.net/ \
  --output=html \
  --output=json \
  --output-path=./reports/baseline-mobile
```

### B. Sources des données

- PageSpeed Insights : https://pagespeed.web.dev/
- Chrome UX Report (CrUX) : données réelles utilisateurs
- Lighthouse 13.0.1 : données lab simulées

### C. Définitions des métriques

| Métrique | Description |
|----------|-------------|
| **LCP** | Largest Contentful Paint - Temps d'affichage du plus grand élément visible |
| **FCP** | First Contentful Paint - Premier affichage de contenu |
| **TBT** | Total Blocking Time - Temps où le main-thread est bloqué |
| **CLS** | Cumulative Layout Shift - Décalages visuels cumulés |
| **SI** | Speed Index - Vitesse de remplissage visuel de la page |
| **INP** | Interaction to Next Paint - Latence des interactions |
| **TTFB** | Time to First Byte - Temps de réponse serveur |
