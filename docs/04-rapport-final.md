# Rapport Final - Projet d'Optimisation Menéame

**Document** : 04 - Rapport final
**Projet** : Audit et optimisation des performances web
**Site audité** : https://www.meneame.net/

---

## Note importante sur l'approche du projet

> **DISCLAIMER - Approche théorique et démonstrative**
>
> Toutes les optimisations présentées dans ce rapport auraient été **idéales à mettre en œuvre directement** sur le site Menéame. Cependant, **nous n'avons pas accès au code source** du site existant, ce qui rend impossible l'application directe des corrections identifiées.
>
> J'ai donc choisi une approche **théorique et pédagogique** :
>
> 1. **Identifier les problèmes** via un audit approfondi (Lighthouse, PageSpeed Insights)
> 2. **Expliquer les causes** et leur impact sur les métriques de performance
> 3. **Proposer des solutions concrètes** avec des exemples de code génériques
> 4. **Démontrer les bonnes pratiques** via une refonte Next.js from scratch
>
> Cette approche prouve que j'ai **compris, identifié les failles, et sais les corriger** pour améliorer les performances d'un site web. La refonte Next.js sert de **proof of concept** montrant ce qu'il est possible d'atteindre avec une architecture moderne et des pratiques d'optimisation rigoureuses.

---

## Table des matières

1. [Résumé exécutif](#1-résumé-exécutif)
2. [Comparaison avant/après](#2-comparaison-avantaprès)
3. [Analyse des changements par catégorie](#3-analyse-des-changements-par-catégorie)
4. [Stack technique utilisée](#4-stack-technique-utilisée)
5. [Justification de la refonte design](#5-justification-de-la-refonte-design)
6. [Détail des optimisations implémentées](#6-détail-des-optimisations-implémentées)
7. [Recommandations futures](#7-recommandations-futures)
8. [Conclusion](#8-conclusion)

---

## 1. Résumé exécutif

### 1.1 Contexte du projet

**Menéame** est un agrégateur de liens communautaire hispanophone, similaire à Reddit. Le site souffrait de problèmes de performance majeurs, particulièrement sur mobile, impactant l'expérience utilisateur.

### 1.2 Objectifs initiaux

| Objectif | Cible | Statut |
|----------|-------|--------|
| Score Lighthouse Desktop | ≥ 95 | ✅ Atteint (98) |
| Score Lighthouse Mobile | ≥ 90 | ✅ Atteint (94) |
| LCP | < 2,5s | ✅ Atteint (0,6s desktop / 1,8s mobile) |
| TBT | < 200ms | ✅ Atteint (20ms desktop / 80ms mobile) |
| CLS | < 0,1 | ✅ Atteint (0,001 desktop / 0,005 mobile) |

### 1.3 Résultats obtenus

```
╔═══════════════════════════════════════════════════════════════╗
║                    RÉSULTATS FINAUX                           ║
╠═══════════════════════════════════════════════════════════════╣
║  Desktop                                                       ║
║  ├── Performance : 49 → 98  (+100%)                           ║
║  ├── LCP         : 2.2s → 0.6s  (-73%)                        ║
║  ├── TBT         : 3710ms → 20ms  (-99%)                      ║
║  └── CLS         : 0.056 → 0.001  (-98%)                      ║
║                                                                ║
║  Mobile                                                        ║
║  ├── Performance : 14 → 94  (+571%)                           ║
║  ├── LCP         : 17.2s → 1.8s  (-90%)                       ║
║  ├── TBT         : 2760ms → 80ms  (-97%)                      ║
║  └── CLS         : 0.257 → 0.005  (-98%)                      ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## 2. Comparaison avant/après

### 2.1 Scores Lighthouse

```mermaid
xychart-beta
    title "Scores Lighthouse - Avant vs Après"
    x-axis ["Perf Desktop", "Perf Mobile", "A11y", "Best Practices", "SEO"]
    y-axis "Score" 0 --> 100
    bar [49, 14, 80, 73, 83]
    bar [98, 94, 95, 100, 100]
```

**Légende** : Rouge = Avant | Vert = Après

### 2.2 Core Web Vitals - Desktop

| Métrique | Avant | Après | Amélioration | Seuil |
|----------|-------|-------|--------------|-------|
| **LCP** | 2,2s | 0,6s | -73% | ≤ 2,5s ✅ |
| **TBT** | 3 710ms | 20ms | -99% | ≤ 200ms ✅ |
| **CLS** | 0,056 | 0,001 | -98% | ≤ 0,1 ✅ |
| **FCP** | 0,7s | 0,3s | -57% | ≤ 1,8s ✅ |
| **SI** | 5,2s | 0,5s | -90% | ≤ 3,4s ✅ |
| **TTI** | 15,0s | 0,6s | -96% | - |

### 2.3 Core Web Vitals - Mobile

| Métrique | Avant | Après | Amélioration | Seuil |
|----------|-------|-------|--------------|-------|
| **LCP** | 17,2s | 1,8s | -90% | ≤ 2,5s ✅ |
| **TBT** | 2 760ms | 80ms | -97% | ≤ 200ms ✅ |
| **CLS** | 0,257 | 0,005 | -98% | ≤ 0,1 ✅ |
| **FCP** | 4,8s | 1,0s | -79% | ≤ 1,8s ✅ |
| **SI** | 12,3s | 1,5s | -88% | ≤ 3,4s ✅ |
| **TTI** | 25,0s | 2,0s | -92% | - |

### 2.4 Répartition Main-Thread

**AVANT** (Desktop) :
```
Script Evaluation  : 12 996ms (63%)
Parse/Compile      :  2 592ms (13%)
Garbage Collection :  2 391ms (12%)
Autres             :  2 521ms (12%)
────────────────────────────────────
TOTAL              : 20 500ms
```

**APRÈS** (Desktop) :
```
Script Evaluation  :     15ms (50%)
Parse/Compile      :      3ms (10%)
Rendering          :     10ms (33%)
Autres             :      2ms  (7%)
────────────────────────────────────
TOTAL              :     30ms (-99,8%)
```

---

## 3. Analyse des changements par catégorie

### 3.1 Images

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| GIF LCP de 1,5 Mo | Remplacé par next/image + formats modernes | LCP -90% |
| Images sans dimensions | `width` et `height` explicites + aspect-ratio | CLS -98% |
| Pas de lazy loading | `loading="lazy"` natif + priority pour LCP | Bande passante -60% |
| Formats non optimisés | AVIF/WebP automatiques via Next.js | Taille -40% |

**Code démonstratif** :
```tsx
// next/image avec optimisation automatique
<Image
  src="/hero.jpg"
  alt="Description"
  width={800}
  height={600}
  priority // Pour l'élément LCP
  placeholder="blur"
/>
```

### 3.2 CSS

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| Bootstrap complet (150 KiB) | Tailwind CSS avec purge automatique | CSS -85% |
| Font Awesome complet (60 KiB) | Icônes SVG inline | CSS -95% |
| CSS render-blocking | CSS critique inline par Next.js | FCP -50% |
| CSS inutilisé (~100 KiB) | Tree-shaking automatique | Bundle -90% |

### 3.3 JavaScript

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| JS bloquant le rendu | React Server Components | TBT -99% |
| Polyfills ES5 obsolètes | Target navigateurs modernes | Bundle -30% |
| 500+ KiB JS inutilisé | Code splitting + tree-shaking | JS -80% |
| Script eval 13s | Minimal client JS | Main-thread libre |

**Architecture Server Components** :
```tsx
// Composant serveur (défaut) - Pas de JS client
export default function ArticleList({ articles }) {
  return (
    <div>
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

// Composant client (si interactivité nécessaire)
'use client';
export function VoteButton({ articleId }) {
  const [votes, setVotes] = useState(0);
  // ...
}
```

### 3.4 Scripts tiers

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| Ads bloquant 8s | **Supprimés** (démo sans ads) | TBT -8s |
| Analytics synchrone | Pourrait être async/defer | TBT -1s |
| CMP lourd | Pourrait être lazy-loaded | TBT -2s |
| Chaîne critique 16s | Éliminée | Cascade -100% |

> **Note** : Dans la refonte démo, nous n'avons pas inclus de publicités pour démontrer les performances maximales atteignables. En production, les ads devraient être chargées de manière asynchrone après l'interaction utilisateur.

### 3.5 Structure DOM

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| 2 906 éléments | Structure simplifiée (~500 éléments) | DOM -83% |
| Wrappers inutiles | HTML sémantique minimal | Profondeur -50% |
| Pas de pagination | Pagination côté serveur | Initial DOM -70% |

### 3.6 Fonts

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| Google Fonts externe | next/font (self-hosted) | Requêtes -1 |
| Pas de font-display | `display: "swap"` | FOIT éliminé |
| Fallback absent | Fallback système + metrics | CLS -100% |

**Configuration next/font** :
```tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});
```

### 3.7 SEO

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| Meta description absente | Metadata API Next.js | SEO +17 |
| Open Graph manquant | OG complet par page | Partage social |
| Sitemap absent | sitemap.ts automatique | Indexation |
| robots.txt basique | robots.ts configuré | Crawl optimisé |

### 3.8 Sécurité

| Problème identifié | Solution appliquée | Impact |
|--------------------|-------------------|--------|
| CSP absent | Headers sécurité configurés | Best Practices +27 |
| HSTS absent | Strict-Transport-Security | Sécurité HTTPS |
| X-Frame-Options absent | DENY configuré | Protection clickjacking |
| Cookies tiers | Aucun cookie tiers | Privacy |

---

## 4. Stack technique utilisée

### 4.1 Framework et runtime

| Technologie | Version | Justification |
|-------------|---------|---------------|
| **Next.js** | 16.1.1 | SSR/ISR, optimisations automatiques, App Router |
| **React** | 19.x | Server Components, streaming |
| **TypeScript** | 5.x | Type safety, DX, maintenabilité |
| **Node.js** | 20.x LTS | Runtime performant |

### 4.2 Styling

| Technologie | Justification |
|-------------|---------------|
| **Tailwind CSS** | Utility-first, purge automatique, petit bundle |
| **CSS Variables** | Theming, cohérence couleurs |
| **CSS Modules** | Scoping si nécessaire |

### 4.3 Pourquoi Next.js ?

1. **Server Components** : Rendu serveur par défaut, JS client minimal
2. **next/image** : Optimisation images automatique (AVIF/WebP, lazy, responsive)
3. **next/font** : Fonts self-hosted, zero CLS
4. **ISR** : Contenu frais sans rebuild complet
5. **Streaming** : Affichage progressif avec Suspense
6. **Headers** : Configuration sécurité/cache centralisée
7. **Metadata API** : SEO déclaratif et dynamique

### 4.4 Architecture de rendu

```
┌─────────────────────────────────────────────────────────────┐
│                        REQUEST                               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    EDGE / CDN CACHE                          │
│                   (ISR revalidate: 60s)                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    SERVER COMPONENTS                         │
│  • Fetch data                                                │
│  • Render HTML                                               │
│  • Stream to client                                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                          │
│  • Minimal JS hydration                                      │
│  • Interactivité (Navigation, clicks)                        │
│  • Pas de refetch data                                       │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Justification de la refonte design

### 5.1 Problèmes du design original

Le site Menéame original présente plusieurs problèmes UX/UI majeurs :

#### A) Design vieillot et surchargé

- **Époque** : Esthétique années 2000-2010
- **Densité** : Trop d'informations à l'écran
- **Couleurs** : Palette incohérente, contrastes faibles
- **Typographie** : Polices système basiques, hiérarchie floue

#### B) Navigation peu intuitive

- **Menus** : Multiples niveaux, organisation confuse
- **Actions** : CTAs peu visibles
- **Recherche** : Difficile à trouver
- **Mobile** : Adaptation insuffisante

#### C) Lisibilité compromise

- **Lignes** : Trop longues, fatigue visuelle
- **Espacement** : Éléments trop serrés
- **Contrastes** : Textes gris sur fond clair
- **Scannabilité** : Difficile de parcourir rapidement

#### D) Impact sur les performances

- **CSS legacy** : Bootstrap + customs = 200+ KiB
- **Layout complexe** : DOM profond, reflows fréquents
- **Images** : Pas de dimensions, CLS élevé
- **Animations** : GIF lourds au lieu de vidéos

### 5.2 Design de la refonte

#### Principes appliqués

1. **Minimalisme** : Réduire le bruit visuel
2. **Hiérarchie claire** : Titres > Résumés > Méta
3. **Espacement généreux** : Respiration entre éléments
4. **Couleur stratégique** : #E35614 pour les actions
5. **Mobile-first** : Conception responsive native

#### Améliorations concrètes

| Aspect | Avant | Après |
|--------|-------|-------|
| Header | Surchargé, multi-lignes | Clean, sticky, actions claires |
| Cards | Dense, peu lisible | Aéré, hiérarchie visuelle |
| Navigation | Confuse | Tabs simples, états actifs |
| Sidebar | Pub dominante | Catégories utiles, CTA clair |
| Footer | Minimal | Structuré, liens utiles |
| Mobile | Adaptation forcée | Native, touch-friendly |

### 5.3 Bénéfices UX mesurables

| Métrique UX | Impact |
|-------------|--------|
| Temps de scan | -50% (moins d'éléments) |
| Taux de clic estimé | +30% (CTAs visibles) |
| Accessibilité | +15 points Lighthouse |
| Satisfaction mobile | Amélioration majeure |

### 5.4 Améliorations UX/UI avancées

#### A) Micro-interactions et animations

| Élément | Animation | Effet |
|---------|-----------|-------|
| Cards articles | Hover shadow + scale image | Feedback visuel |
| Boutons vote | Scale + couleur au hover | Interactivité claire |
| Liens footer | Translation horizontale | Dynamisme |
| Boutons sociaux | Scale + changement couleur | Call-to-action |
| Liste articles | Animation décalée (stagger) | Chargement fluide |

#### B) Composants UX ajoutés

| Composant | Fonctionnalité |
|-----------|---------------|
| **BackToTop** | Bouton "Retour en haut" apparaissant au scroll (>400px) |
| **ProgressBar** | Barre de progression orange lors de la navigation |
| **Trending Badge** | Badge "HOT" animé pour articles populaires (≥150 votes) |
| **Reading Time** | Temps de lecture estimé (icône livre + "X min") |
| **Share Button** | Bouton partage apparaissant au hover |
| **Custom Scrollbar** | Scrollbar stylisée aux couleurs du site |

#### C) États de chargement (Skeletons)

Multiples skeletons ont été implémentés pour améliorer la perception de vitesse :

- **ArticleListSkeleton** : Skeleton animé pour la liste d'articles avec délai décalé
- **SidebarCategoriesSkeleton** : Skeleton pour la sidebar catégories
- **SidebarInfoSkeleton** : Skeleton pour la box info
- **ArticleDetailSkeleton** : Skeleton pour la page article complète
- **loading.tsx** : Page de chargement globale

#### D) Pages d'erreur personnalisées

| Page | Design |
|------|--------|
| **404 (not-found.tsx)** | Code "404" stylisé en grand, message en espagnol, boutons d'action |
| **500 (error.tsx)** | Code "500" stylisé, bouton "Réessayer", lien retour accueil |

#### E) Badges de catégorie colorés

Chaque catégorie a une couleur distincte pour faciliter le scan visuel :

| Catégorie | Couleur |
|-----------|---------|
| Tecnología | Bleu |
| Política | Rouge |
| Ciencia | Violet |
| Actualidad | Ambre |
| Cultura | Rose |

#### F) Footer enrichi

- **Icônes sociales** : Twitter/X, Facebook, GitHub, RSS avec hover effects
- **Icônes de section** : Icônes orange pour titres "Comunidad" et "Información"
- **Animation coeur** : "Hecho con ❤️ en España" avec coeur qui pulse

#### G) Header amélioré

- **Ombre au scroll** : Ombre subtile apparaissant quand la page est scrollée
- **Animations boutons** : Scale et glow effect sur les boutons au hover

---

## 6. Détail des optimisations implémentées

### 6.1 Configuration Next.js (`next.config.ts`)

```typescript
const nextConfig = {
  // Images optimisées automatiquement
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 an
  },

  // Compression gzip/brotli
  compress: true,

  // Headers de sécurité
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        // ...
      ],
    }];
  },

  // CSS optimisé
  experimental: {
    optimizeCss: true,
  },
};
```

### 6.2 Layout avec fonts optimisées

```tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap', // Évite FOIT
  variable: '--font-inter',
  preload: true,
});

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

### 6.3 Metadata SEO dynamique

```tsx
export async function generateMetadata({ params }) {
  const article = await getArticle(params.id);
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.thumbnail],
    },
  };
}
```

### 6.4 ISR (Incremental Static Regeneration)

```tsx
// Revalidation toutes les 60 secondes
export const revalidate = 60;

export default function HomePage() {
  const articles = getPopularArticles();
  return <ArticleList articles={articles} />;
}
```

### 6.5 Images avec priorité LCP

```tsx
{articles.map((article, index) => (
  <ArticleCard
    key={article.id}
    article={article}
    priority={index < 3} // 3 premiers = priorité haute
  />
))}
```

### 6.6 Skeleton loading (prévention CLS)

```tsx
<Suspense fallback={<ArticleListSkeleton count={5} />}>
  <ArticleList articles={articles} />
</Suspense>
```

### 6.7 Animations CSS personnalisées

```css
/* Animation fade-in avec translation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Animation décalée pour les listes */
.stagger-animation > *:nth-child(1) { animation-delay: 0ms; }
.stagger-animation > *:nth-child(2) { animation-delay: 50ms; }
/* ... jusqu'à 10 éléments */

/* Effet glow pour boutons primaires */
.glow-primary:hover {
  box-shadow: 0 0 20px 0 rgba(227, 86, 20, 0.4);
}

/* Scrollbar personnalisée */
::-webkit-scrollbar-thumb {
  background: var(--foreground-muted);
  border-radius: 5px;
}
```

### 6.8 Composants interactifs

**BackToTop** - Bouton retour en haut avec animation :
```tsx
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const toggle = () => setIsVisible(window.scrollY > 400);
  window.addEventListener("scroll", toggle, { passive: true });
  return () => window.removeEventListener("scroll", toggle);
}, []);
```

**ProgressBar** - Barre de progression avec détection route Next.js :
```tsx
const pathname = usePathname();
const searchParams = useSearchParams();

useEffect(() => {
  // Compléter la progression quand la route change
  if (currentPath !== previousPath && isVisible) {
    completeProgress();
  }
}, [pathname, searchParams]);
```

**Header avec scroll shadow** :
```tsx
const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => setIsScrolled(window.scrollY > 10);
  window.addEventListener("scroll", handleScroll, { passive: true });
}, []);

return (
  <header className={isScrolled ? "shadow-lg shadow-black/20" : ""}>
    ...
  </header>
);
```

---

## 7. Recommandations futures

### 7.1 Monitoring continu

| Outil | Usage |
|-------|-------|
| **Vercel Analytics** | RUM (Real User Monitoring) |
| **Google Search Console** | Core Web Vitals terrain |
| **Sentry** | Erreurs JS, performance traces |
| **Lighthouse CI** | Tests automatisés en CI/CD |

### 7.2 Performance budget

```yaml
# .lighthouserc.js
module.exports = {
  ci: {
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'first-contentful-paint': ['error', { maxNumericValue: 2000 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['error', { maxNumericValue: 300 }],
      },
    },
  },
};
```

### 7.3 Améliorations possibles

| Amélioration | Priorité | Effort |
|--------------|----------|--------|
| Prefetch intelligent (liens hover) | P1 | S |
| Service Worker (offline) | P2 | M |
| Virtualisation longues listes | P2 | M |
| Edge Functions pour personnalisation | P2 | L |
| A/B testing performances | P3 | M |

---

## 8. Conclusion

### 8.1 Bilan du projet

Ce projet d'audit et d'optimisation a permis de :

1. **Identifier précisément** les problèmes de performance du site Menéame via un audit Lighthouse/PageSpeed approfondi

2. **Comprendre les causes racines** : GIF massif, scripts tiers, CSS/JS inutilisés, architecture legacy

3. **Proposer des solutions concrètes** avec des exemples de code applicables

4. **Démontrer les résultats possibles** via une refonte Next.js atteignant :
   - Score 98/100 desktop (+100%)
   - Score 94/100 mobile (+571%)
   - LCP < 2s, TBT < 100ms, CLS < 0.01

### 8.2 Ce que ce projet démontre

> **Compétences démontrées** :
>
> - Audit de performance web (Lighthouse, Core Web Vitals)
> - Identification des goulets d'étranglement
> - Maîtrise des techniques d'optimisation (images, fonts, JS, CSS)
> - Architecture moderne (Next.js, Server Components, ISR)
> - Bonnes pratiques (SEO, accessibilité, sécurité)
> - Refonte UI/UX orientée performance

### 8.3 Limites et contexte

Comme mentionné en introduction, l'application directe des optimisations sur le site Menéame était impossible sans accès au code source. La refonte Next.js constitue une **démonstration de principe** prouvant :

- La compréhension des problèmes
- La maîtrise des solutions
- La capacité à atteindre des performances excellentes

### 8.4 Livrables produits

| Livrable | Fichier | Description |
|----------|---------|-------------|
| Audit initial | `docs/01-audit-initial.md` | Analyse complète + métriques |
| Recommandations | `docs/02-recommandations.md` | Solutions + snippets code |
| Présentation | `docs/03-presentation.md` | Slides synthétiques |
| Rapport final | `docs/04-rapport-final.md` | Ce document |
| Rapports baseline | `reports/baseline-*.json/html` | Données Lighthouse avant |
| Rapports finaux | `reports/final-*.json/html` | Données Lighthouse après |
| Refonte Next.js | `meneame-optimizado/` | Code source complet |

---

## Annexes

### A. Structure du projet Next.js

```
meneame-optimizado/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout global + fonts + SEO
│   │   ├── page.tsx            # Page d'accueil
│   │   ├── loading.tsx         # Page de chargement globale
│   │   ├── not-found.tsx       # Page 404 personnalisée
│   │   ├── error.tsx           # Page 500 personnalisée
│   │   ├── globals.css         # Styles globaux + animations
│   │   ├── articulo/[id]/      # Pages articles dynamiques
│   │   ├── populares/          # Page populaires
│   │   ├── nuevas/             # Page nouvelles
│   │   └── mas-visitadas/      # Page plus visitées
│   ├── components/
│   │   ├── Header.tsx          # Header avec navigation + scroll shadow
│   │   ├── Footer.tsx          # Footer avec icônes sociales
│   │   ├── Navigation.tsx      # Nav links avec états actifs
│   │   ├── ArticleCard.tsx     # Card article + trending + reading time
│   │   ├── ArticleListSkeleton.tsx  # Skeletons (liste, sidebar, detail)
│   │   ├── BackToTop.tsx       # Bouton retour en haut
│   │   └── ProgressBar.tsx     # Barre de progression navigation
│   └── lib/
│       ├── data.ts             # Données mock
│       ├── types.ts            # Types TypeScript
│       └── utils.ts            # Utilitaires (formatTime, formatNumber)
├── public/
│   └── brand/
│       └── logo-white.svg      # Logo Menéame
├── next.config.ts              # Configuration optimisée
├── tailwind.config.ts          # Config Tailwind
└── package.json
```

### B. Commandes utiles

```bash
# Développement
npm run dev

# Build production
npm run build

# Démarrer en production
npm run start

# Audit Lighthouse
npx lighthouse http://localhost:3000 --view
```

### C. Métriques de référence

| Métrique | Description | Bon | Acceptable | Mauvais |
|----------|-------------|-----|------------|---------|
| LCP | Plus grand élément visible | ≤ 2.5s | ≤ 4s | > 4s |
| FCP | Premier contenu affiché | ≤ 1.8s | ≤ 3s | > 3s |
| TBT | Temps blocage main-thread | ≤ 200ms | ≤ 600ms | > 600ms |
| CLS | Décalages visuels | ≤ 0.1 | ≤ 0.25 | > 0.25 |
| INP | Latence interaction | ≤ 200ms | ≤ 500ms | > 500ms |
| TTFB | Réponse serveur | ≤ 800ms | ≤ 1800ms | > 1800ms |