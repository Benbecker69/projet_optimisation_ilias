---
marp: true
theme: default
paginate: true
backgroundColor: #fff
color: #1a1a2e
header: '**Audit Performance Menéame**'
footer: 'Janvier 2026'
style: |
  section {
    font-family: system-ui, -apple-system, sans-serif;
  }
  h1 {
    color: #E35614;
  }
  h2 {
    color: #1a1a2e;
    border-bottom: 2px solid #E35614;
    padding-bottom: 0.5rem;
  }
  .columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  .score-bad { color: #ff4e42; font-size: 3rem; font-weight: bold; }
  .score-good { color: #0cce6b; font-size: 3rem; font-weight: bold; }
  .highlight { background: #fff3e0; padding: 0.5rem 1rem; border-radius: 8px; }
  table { font-size: 0.9rem; }
  code { background: #f5f5f5; padding: 0.2rem 0.4rem; border-radius: 4px; }
---

# Audit Performance
## Menéame.net

**Projet d'optimisation web**

![bg right:40%](../public/brand/logo-white.svg)

---

# Contexte

## Le site audité

- **Menéame** : Agrégateur de news communautaire (type Reddit espagnol)
- Site historique avec **dette technique importante**
- Contenu essentiellement textuel
- Enjeu : **expérience utilisateur dégradée**

## Objectifs du projet

- Audit complet des performances
- Refonte Next.js ultra-optimisée
- Objectif : **Lighthouse ≥ 95 desktop / ≥ 90 mobile**

---

# Scores Lighthouse Actuels

<div class="columns">
<div>

## Desktop
<span class="score-bad">49</span>/100

| Métrique | Valeur |
|----------|--------|
| FCP | 0.7s |
| LCP | 2.2s |
| TBT | **3,710ms** |
| CLS | 0.056 |

</div>
<div>

## Mobile
<span class="score-bad">14</span>/100

| Métrique | Valeur |
|----------|--------|
| FCP | 4.8s |
| LCP | **17.2s** |
| TBT | **2,760ms** |
| CLS | **0.257** |

</div>
</div>

---

# Le paradoxe Field vs Lab

## Données réelles (CrUX) : ✅ OK

| Métrique | Desktop | Mobile |
|----------|---------|--------|
| LCP | 0.8s | 0.8s |
| INP | 46ms | 124ms |
| CLS | 0.1 | 0.01 |

## Données Lab (simulation) : ❌ Critique

- Utilisateurs réguliers = cache + connexions rapides
- **Nouveaux visiteurs = expérience dégradée**
- Lab Data révèle les vrais problèmes

---

# Problème #1 : GIF Massif

## L'élément LCP est un GIF de 1,5 Mo

<div class="highlight">

**Économie potentielle : 1,248 KiB (80%)**

</div>

### Impact
- LCP mobile : **17,2 secondes**
- Bande passante gaspillée
- Batterie mobile drainée

### Solution
```
GIF (1,5 Mo) → MP4/WebM (~300 Ko)
```

---

# Problème #2 : JavaScript bloquant

## Main-thread surchargé

| Catégorie | Durée |
|-----------|-------|
| Script Evaluation | 13,0s |
| Parse/Compile | 2,6s |
| Garbage Collection | 2,4s |
| **TOTAL** | **20,5s** |

### Conséquence
- **TBT > 3700ms** (seuil = 200ms)
- Interactions bloquées
- Sensation de "freeze"

---

# Problème #3 : Scripts tiers

## Publicités = 60%+ du temps de chargement

| Tiers | Transfert | Main-thread |
|-------|-----------|-------------|
| Google/Doubleclick Ads | ~800 KiB | ~8s |
| Criteo | ~200 KiB | ~3s |
| CMP Consent | ~150 KiB | ~2s |

<div class="highlight">

**Chaîne critique maximale : 16,468ms**

</div>

---

# Problème #4 : CSS/JS inutilisés

## Bootstrap chargé en entier

- **~150 KiB** chargés
- **~10%** réellement utilisés
- **Font Awesome** : même problème

## JavaScript mort

- Polyfills ES5 obsolètes
- Code jamais exécuté
- **Économie estimée : > 500 KiB**

---

# Problème #5 : DOM volumineux

## 2,906 éléments HTML

(Recommandé : < 1,500)

### Impact
- Calculs de style plus lents
- Layout/paint coûteux
- Scroll janky sur mobile

### Cause
- Pas de pagination
- Structure HTML verbeuse
- Wrappers inutiles

---

# Problème #6 : CLS sur mobile

## Score : 0.257 (seuil = 0.1)

### Sources identifiées

| Source | Impact CLS |
|--------|------------|
| Images sans dimensions | 0.05-0.10 |
| Publicités sticky | 0.10-0.15 |
| Chargement fonts | 0.01-0.03 |

### Solution : réserver l'espace
- `width` + `height` sur toutes les images
- Placeholders pour ads
- `font-display: swap`

---

# Plan d'actions : Quick Wins

## Actions à impact immédiat (effort faible)

| # | Action | Impact |
|---|--------|--------|
| 1 | Ajouter `width`/`height` aux images | ↓ CLS 50% |
| 2 | `font-display: swap` | ↓ CLS, FCP |
| 3 | Attributs `defer`/`async` sur scripts | ↓ FCP |
| 4 | `loading="lazy"` sur images below-fold | ↓ LCP |
| 5 | Preload de l'image LCP | ↓ LCP |

<div class="highlight">

**Gain estimé sans refonte : +15-20 points Lighthouse**

</div>

---

# Plan d'actions : Corrections structurelles

## Refonte nécessaire (effort moyen/long)

| # | Action | Impact |
|---|--------|--------|
| 1 | Convertir GIF → vidéo | ↓↓↓ LCP |
| 2 | Purger Bootstrap/FA | ↓↓ TBT |
| 3 | Lazy-load publicités | ↓↓↓ TBT |
| 4 | CSS critique inline | ↓↓ FCP |
| 5 | Self-host fonts | ↓ FCP, CLS |
| 6 | Virtualiser listes | ↓ DOM 60% |
| 7 | Refonte Next.js SSR/ISR | ↓↓↓ ALL |

---

# Architecture cible : Next.js

## Stack recommandée

- **Next.js 14+** (App Router)
- **TypeScript** (robustesse)
- **CSS Modules** ou **Tailwind** (purge auto)
- **next/image** (optimisation auto)
- **next/font** (self-host)

## Stratégie de rendu

- **SSR** pour les pages dynamiques
- **ISR** (revalidate) pour le feed
- **Static** pour pages fixes

---

# Objectifs post-refonte

<div class="columns">
<div>

## Cibles

| Métrique | Cible |
|----------|-------|
| Performance Desktop | **≥ 95** |
| Performance Mobile | **≥ 90** |
| LCP | **< 2.5s** |
| TBT | **< 200ms** |
| CLS | **< 0.1** |

</div>
<div>

## Améliorations design

- UI moderne et épurée
- Hiérarchie visuelle claire
- Navigation intuitive
- Mobile-first responsive
- Accessibilité WCAG

</div>
</div>

---

# Impact attendu

## Comparaison avant/après

```
                    AVANT           APRÈS (cible)
─────────────────────────────────────────────────
Perf Desktop        49    →        95+  (+46)
Perf Mobile         14    →        90+  (+76)
LCP Mobile          17.2s →        <2.5s (-85%)
TBT                 3710ms →       <200ms (-95%)
Taille page         ~3 Mo →        <500 Ko (-85%)
```

<div class="highlight">

**Résultat : Expérience utilisateur transformée**

</div>

---

# Livrables du projet

## Phase 1 : Audit ✅

- `01-audit-initial.md` - Analyse complète
- `02-recommandations.md` - Guide technique
- `03-presentation.md` - Ce document
- Rapports Lighthouse (HTML + JSON)

## Phase 2 : Refonte (à venir)

- Nouveau site Next.js
- Tests Lighthouse post-refonte
- `04-rapport-final.md` - Comparatif

---

# Conclusion

## Diagnostic

Le site Menéame souffre de problèmes **structurels** :
- Architecture legacy non optimisée
- Dépendance excessive aux scripts tiers
- Absence de stratégie d'images/fonts
- Design vieillot nuisant à l'UX

## Recommandation

<div class="highlight">

**Une refonte complète est nécessaire**
pour atteindre les objectifs de performance.

</div>

---

# Questions ?

<div style="text-align: center; margin-top: 3rem;">

## Merci de votre attention

**Projet Optimisation Menéame**

*Janvier 2026*

![width:200px](../public/brand/logo-white.svg)

</div>

---

# Annexe : Métriques expliquées

| Métrique | Description | Seuil bon |
|----------|-------------|-----------|
| **LCP** | Affichage du plus grand élément | ≤ 2.5s |
| **FCP** | Premier affichage de contenu | ≤ 1.8s |
| **TBT** | Temps de blocage main-thread | ≤ 200ms |
| **CLS** | Décalages visuels cumulés | ≤ 0.1 |
| **INP** | Latence des interactions | ≤ 200ms |
| **SI** | Vitesse de remplissage visuel | ≤ 3.4s |
| **TTFB** | Temps de réponse serveur | ≤ 0.8s |
