# Recommandations d'Optimisation - Menéame

**Document** : 02 - Recommandations techniques détaillées
**Basé sur** : Audit initial (01-audit-initial.md)

---

## Table des matières

1. [Images et médias](#1-images-et-médias)
2. [CSS et rendu](#2-css-et-rendu)
3. [JavaScript](#3-javascript)
4. [Fonts et typographie](#4-fonts-et-typographie)
5. [Scripts tiers](#5-scripts-tiers)
6. [Structure DOM](#6-structure-dom)
7. [Prévention CLS](#7-prévention-cls)
8. [Cache et headers](#8-cache-et-headers)
9. [SEO technique](#9-seo-technique)
10. [Sécurité et headers](#10-sécurité-et-headers)

---

## 1. Images et médias

### 1.1 Convertir le GIF LCP en vidéo

**Quoi** : Remplacer le GIF animé "El P programa" (~1,5 Mo) par une vidéo MP4/WebM.

**Pourquoi** : Les vidéos sont 80% plus légères que les GIF à qualité équivalente. Impact direct sur LCP.

**Comment** :

```bash
# Conversion avec FFmpeg
ffmpeg -i el-p-programa.gif -movflags faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" output.mp4

# Version WebM (encore plus légère)
ffmpeg -i el-p-programa.gif -c:v libvpx-vp9 -b:v 0 -crf 30 output.webm
```

**Exemple d'implémentation** :

```html
<!-- Avant (mauvais) -->
<img src="el-p-programa.gif" alt="Animation">

<!-- Après (optimal) -->
<video
  autoplay
  loop
  muted
  playsinline
  poster="el-p-programa-poster.jpg"
  width="800"
  height="450"
>
  <source src="el-p-programa.webm" type="video/webm">
  <source src="el-p-programa.mp4" type="video/mp4">
</video>
```

**Impact estimé** : LCP -80%, économie ~1,2 Mo

---

### 1.2 Formats d'images modernes (WebP/AVIF)

**Quoi** : Servir les images en WebP (fallback JPG/PNG) ou AVIF.

**Pourquoi** : WebP = -30% vs JPEG. AVIF = -50% vs JPEG.

**Comment** :

```html
<picture>
  <source srcset="image.avif" type="image/avif">
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description" width="400" height="300" loading="lazy">
</picture>
```

**Avec Next.js (automatique)** :

```jsx
import Image from 'next/image';

export function ArticleImage({ src, alt }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j..."
    />
  );
}
```

---

### 1.3 Lazy loading des images

**Quoi** : Charger les images hors écran uniquement quand elles approchent du viewport.

**Pourquoi** : Réduit le temps de chargement initial et la bande passante.

**Comment** :

```html
<!-- Natif (moderne) -->
<img src="image.jpg" alt="..." loading="lazy" decoding="async">

<!-- Avec Intersection Observer (plus de contrôle) -->
<img data-src="image.jpg" alt="..." class="lazy">
```

```javascript
// Script pour lazy loading custom
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      observer.unobserve(img);
    }
  });
}, { rootMargin: '50px' });

document.querySelectorAll('img.lazy').forEach(img => observer.observe(img));
```

---

### 1.4 Preload de l'image LCP

**Quoi** : Précharger l'image/média principal pour accélérer le LCP.

**Pourquoi** : Indique au navigateur de prioriser cette ressource.

**Comment** :

```html
<head>
  <!-- Preload de l'image LCP -->
  <link rel="preload" as="image" href="/hero-image.webp" fetchpriority="high">

  <!-- Pour une vidéo poster -->
  <link rel="preload" as="image" href="/video-poster.jpg">
</head>
```

**Avec Next.js** :

```jsx
// next/head ou metadata
export const metadata = {
  other: {
    'link': [
      { rel: 'preload', as: 'image', href: '/hero.webp' }
    ]
  }
};
```

---

## 2. CSS et rendu

### 2.1 CSS critique inline

**Quoi** : Injecter le CSS critique (above-the-fold) directement dans le `<head>`.

**Pourquoi** : Élimine le render-blocking CSS pour le contenu visible initial.

**Comment** :

```html
<head>
  <!-- CSS critique inline -->
  <style>
    /* Reset minimal */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    /* Layout principal visible immédiatement */
    body { font-family: system-ui, sans-serif; line-height: 1.6; }
    .header { display: flex; align-items: center; padding: 1rem; background: #1a1a2e; }
    .nav { display: flex; gap: 1rem; }
    .hero { padding: 2rem; }
    /* ... reste du CSS critique ... */
  </style>

  <!-- CSS non-critique en async -->
  <link rel="preload" href="/styles/main.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="/styles/main.css"></noscript>
</head>
```

**Outil pour extraire le CSS critique** :

```bash
npx critical index.html --base ./ --inline --minify > index-critical.html
```

---

### 2.2 Purger Bootstrap et Font Awesome

**Quoi** : Supprimer les classes CSS non utilisées de Bootstrap et Font Awesome.

**Pourquoi** : Bootstrap complet = ~150 KiB, utilisé à ~10%. Font Awesome complet = ~60 KiB, utilisé à ~5%.

**Comment avec PurgeCSS** :

```javascript
// purgecss.config.js
module.exports = {
  content: ['./src/**/*.html', './src/**/*.js', './src/**/*.jsx'],
  css: ['./src/css/*.css'],
  safelist: ['active', 'show', 'fade', /^modal-/],
  output: './dist/css/'
};
```

```bash
npx purgecss --config purgecss.config.js
```

**Alternative : utiliser uniquement ce dont on a besoin** :

```scss
// Bootstrap modulaire
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins";
@import "bootstrap/scss/grid"; // Seulement la grille
@import "bootstrap/scss/utilities/flex";
@import "bootstrap/scss/utilities/spacing";
// Pas de components inutiles
```

---

### 2.3 CSS Modules ou Tailwind (refonte)

**Quoi** : Pour la refonte, utiliser CSS Modules ou Tailwind CSS (tree-shakable).

**Pourquoi** : Génère uniquement le CSS utilisé. Scoping automatique.

**Exemple CSS Modules** :

```css
/* ArticleCard.module.css */
.card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #eee;
}

.title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1a1a2e;
}
```

```jsx
import styles from './ArticleCard.module.css';

export function ArticleCard({ title, excerpt }) {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p>{excerpt}</p>
    </article>
  );
}
```

**Exemple Tailwind** :

```jsx
export function ArticleCard({ title, excerpt }) {
  return (
    <article className="flex gap-4 p-4 border-b border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <p className="text-gray-600">{excerpt}</p>
    </article>
  );
}
```

---

## 3. JavaScript

### 3.1 Defer et async pour scripts non critiques

**Quoi** : Différer l'exécution des scripts non essentiels au rendu initial.

**Pourquoi** : Libère le main-thread pour le rendu. Réduit TBT.

**Comment** :

```html
<!-- Script critique (render-blocking) - ÉVITER -->
<script src="app.js"></script>

<!-- Script différé (exécuté après parsing HTML) - PRÉFÉRER -->
<script src="app.js" defer></script>

<!-- Script async (exécuté dès téléchargé) - Pour analytics/tiers -->
<script src="analytics.js" async></script>

<!-- Module ES (defer implicite) -->
<script type="module" src="app.js"></script>
```

**Ordre de priorité** :

1. **Critique** : Inline dans `<head>` (minimal)
2. **Important** : `defer` en fin de `<head>`
3. **Non critique** : `async` ou chargement dynamique

---

### 3.2 Code splitting et lazy loading

**Quoi** : Diviser le JavaScript en chunks chargés à la demande.

**Pourquoi** : Réduit le bundle initial. Charge uniquement ce qui est nécessaire.

**Comment avec Next.js (automatique)** :

```jsx
import dynamic from 'next/dynamic';

// Composant chargé uniquement quand nécessaire
const CommentSection = dynamic(() => import('./CommentSection'), {
  loading: () => <p>Chargement des commentaires...</p>,
  ssr: false // Pas de SSR pour ce composant interactif
});

// Import dynamique conditionnel
const loadChart = async () => {
  const { Chart } = await import('chart.js');
  return Chart;
};
```

**Import dynamique vanilla** :

```javascript
// Charger un module à la demande
button.addEventListener('click', async () => {
  const { showModal } = await import('./modal.js');
  showModal();
});
```

---

### 3.3 Supprimer les polyfills obsolètes

**Quoi** : Retirer les polyfills pour ES5/vieux navigateurs si non nécessaires.

**Pourquoi** : Polyfills = code mort pour 95%+ des utilisateurs modernes.

**Comment** :

```javascript
// browserslist dans package.json
{
  "browserslist": [
    "> 1%",
    "last 2 versions",
    "not dead",
    "not ie 11"
  ]
}

// Babel avec target moderne
// babel.config.js
module.exports = {
  presets: [
    ['@babel/preset-env', {
      targets: { esmodules: true },
      bugfixes: true,
      modules: false
    }]
  ]
};
```

**Chargement conditionnel (legacy fallback)** :

```html
<!-- Bundle moderne pour navigateurs ES6+ -->
<script type="module" src="app.modern.js"></script>

<!-- Fallback pour vieux navigateurs -->
<script nomodule src="app.legacy.js"></script>
```

---

### 3.4 Tree shaking et bundle analysis

**Quoi** : Éliminer le code JavaScript non utilisé du bundle final.

**Pourquoi** : Librairies souvent importées en entier alors que 10% est utilisé.

**Comment** :

```javascript
// MAUVAIS - importe tout lodash (~70 KiB)
import _ from 'lodash';
_.debounce(fn, 300);

// BON - importe seulement debounce (~1 KiB)
import debounce from 'lodash/debounce';
debounce(fn, 300);

// ENCORE MIEUX - version ES modules
import { debounce } from 'lodash-es';
```

**Analyser le bundle** :

```bash
# Next.js
ANALYZE=true npm run build

# Webpack
npx webpack-bundle-analyzer stats.json
```

---

## 4. Fonts et typographie

### 4.1 font-display: swap ou optional

**Quoi** : Contrôler le comportement de chargement des fonts.

**Pourquoi** : Évite le FOIT (Flash of Invisible Text) et réduit CLS.

**Comment** :

```css
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap; /* ou 'optional' pour perf max */
}
```

**Avec Google Fonts** :

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
```

---

### 4.2 Self-hosting avec fallback système

**Quoi** : Héberger les fonts localement avec fallback métriques.

**Pourquoi** : Élimine requête tiers. Contrôle total du cache.

**Comment avec Next.js** :

```jsx
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
```

```css
/* CSS avec fallback */
body {
  font-family: var(--font-inter), system-ui, -apple-system, sans-serif;
}
```

---

### 4.3 Preload des fonts critiques

**Quoi** : Précharger les fonts utilisées above-the-fold.

**Pourquoi** : Réduit le temps d'affichage du texte stylé.

**Comment** :

```html
<head>
  <link rel="preload" href="/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/inter-600.woff2" as="font" type="font/woff2" crossorigin>
</head>
```

---

## 5. Scripts tiers

### 5.1 Charger les ads après interaction

**Quoi** : Différer le chargement des publicités jusqu'à interaction utilisateur.

**Pourquoi** : Ads = 60%+ du temps main-thread actuellement.

**Comment** :

```javascript
// Charger les ads après scroll ou clic
let adsLoaded = false;

const loadAds = () => {
  if (adsLoaded) return;
  adsLoaded = true;

  // Injecter le script pub
  const script = document.createElement('script');
  script.src = 'https://ads.example.com/script.js';
  script.async = true;
  document.body.appendChild(script);
};

// Déclencher sur scroll
window.addEventListener('scroll', loadAds, { once: true, passive: true });

// Ou après un délai
setTimeout(loadAds, 5000);
```

---

### 5.2 Façade pour embeds lourds (YouTube, Twitter)

**Quoi** : Afficher une image placeholder, charger l'embed au clic.

**Pourquoi** : Un embed YouTube = ~1 Mo de JS. Façade = ~50 Ko.

**Exemple YouTube Facade** :

```jsx
'use client';
import { useState } from 'react';

export function YouTubeFacade({ videoId, title }) {
  const [loaded, setLoaded] = useState(false);
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  if (loaded) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
        allowFullScreen
        className="w-full aspect-video"
      />
    );
  }

  return (
    <button
      onClick={() => setLoaded(true)}
      className="relative w-full aspect-video bg-black group"
    >
      <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center">
        <svg className="w-16 h-16 text-white opacity-80 group-hover:opacity-100" viewBox="0 0 68 48">
          <path d="M66.5 7.7c-.8-2.9-2.5-5.4-5.4-6.2C55.8.1 34 0 34 0S12.2.1 6.9 1.5c-2.9.8-4.6 3.3-5.4 6.2C.1 13 0 24 0 24s.1 11 1.5 16.3c.8 2.9 2.5 5.4 5.4 6.2C12.2 47.9 34 48 34 48s21.8-.1 27.1-1.5c2.9-.8 4.6-3.3 5.4-6.2C67.9 35 68 24 68 24s-.1-11-1.5-16.3z" fill="red"/>
          <path d="M45 24L27 14v20" fill="white"/>
        </svg>
      </span>
    </button>
  );
}
```

---

### 5.3 Utiliser requestIdleCallback pour tiers

**Quoi** : Exécuter le code non critique pendant les périodes d'inactivité.

**Pourquoi** : Ne bloque pas les interactions utilisateur.

**Comment** :

```javascript
// Charger analytics quand le navigateur est idle
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    loadAnalytics();
  }, { timeout: 5000 });
} else {
  // Fallback pour Safari
  setTimeout(loadAnalytics, 5000);
}
```

---

## 6. Structure DOM

### 6.1 Réduire le nombre d'éléments

**Quoi** : Viser < 1500 éléments DOM (actuellement 2906).

**Pourquoi** : DOM large = style/layout/paint plus lents.

**Comment** :

```jsx
// MAUVAIS - wrapper inutiles
<div className="wrapper">
  <div className="container">
    <div className="row">
      <div className="col">
        <div className="card-wrapper">
          <article>...</article>
        </div>
      </div>
    </div>
  </div>
</div>

// BON - structure plate
<main>
  <article className="card">...</article>
</main>
```

---

### 6.2 Virtualisation des longues listes

**Quoi** : Afficher uniquement les éléments visibles + buffer.

**Pourquoi** : 100 articles = 100 DOM nodes. Virtualisé = ~10 DOM nodes.

**Avec react-window** :

```jsx
import { FixedSizeList as List } from 'react-window';

function ArticleList({ articles }) {
  return (
    <List
      height={600}
      itemCount={articles.length}
      itemSize={120}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          <ArticleCard article={articles[index]} />
        </div>
      )}
    </List>
  );
}
```

---

### 6.3 Pagination côté serveur

**Quoi** : Charger les articles par pages plutôt que tout d'un coup.

**Pourquoi** : Réduit le DOM initial et la charge serveur.

**Avec Next.js App Router** :

```jsx
// app/page.tsx
export default async function Home({ searchParams }) {
  const page = Number(searchParams.page) || 1;
  const articles = await getArticles({ page, limit: 20 });

  return (
    <main>
      <ArticleList articles={articles.data} />
      <Pagination
        currentPage={page}
        totalPages={articles.totalPages}
      />
    </main>
  );
}
```

---

## 7. Prévention CLS

### 7.1 Dimensions explicites pour tous les médias

**Quoi** : Toujours spécifier `width` et `height` sur images/vidéos.

**Pourquoi** : Le navigateur réserve l'espace avant chargement = pas de shift.

**Comment** :

```html
<!-- Toujours inclure width et height -->
<img src="photo.jpg" alt="..." width="800" height="600">

<!-- Ratio via CSS si responsive -->
<style>
  .aspect-video { aspect-ratio: 16/9; }
  .aspect-square { aspect-ratio: 1/1; }
</style>

<img src="photo.jpg" alt="..." class="aspect-video w-full">
```

---

### 7.2 Placeholder/skeleton pour contenu dynamique

**Quoi** : Afficher un squelette de la même taille que le contenu final.

**Pourquoi** : L'espace est réservé, pas de shift au chargement.

**Exemple skeleton** :

```jsx
function ArticleSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
      <div className="h-20 bg-gray-200 rounded"></div>
    </div>
  );
}

function ArticleList() {
  const { data, isLoading } = useArticles();

  if (isLoading) {
    return Array(5).fill(0).map((_, i) => <ArticleSkeleton key={i} />);
  }

  return data.map(article => <ArticleCard key={article.id} {...article} />);
}
```

---

### 7.3 Réserver l'espace pour les publicités

**Quoi** : Conteneur avec min-height fixe pour les emplacements pub.

**Pourquoi** : Les ads chargent après et causent des shifts majeurs.

**Comment** :

```css
.ad-slot {
  min-height: 250px; /* Hauteur minimale du format pub */
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ad-slot::before {
  content: 'Publicité';
  color: #999;
  font-size: 0.75rem;
}
```

```html
<div class="ad-slot" data-ad-unit="sidebar-300x250">
  <!-- Pub injectée ici -->
</div>
```

---

## 8. Cache et headers

### 8.1 Cache-Control pour assets statiques

**Quoi** : Définir des durées de cache longues pour les ressources immuables.

**Pourquoi** : Revisites instantanées. Moins de requêtes serveur.

**Headers recommandés** :

```nginx
# Nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff2)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# HTML (pas de cache long)
location ~* \.html$ {
    add_header Cache-Control "no-cache, must-revalidate";
}
```

**Next.js (automatique)** :

Next.js gère automatiquement le cache avec hashing des fichiers :
- `_next/static/*` : Cache immutable
- Pages : Revalidation selon config ISR

---

### 8.2 Stale-while-revalidate

**Quoi** : Servir du contenu stale pendant la revalidation en background.

**Pourquoi** : UX instantanée + fraîcheur garantie.

**Comment** :

```
Cache-Control: max-age=60, stale-while-revalidate=3600
```

**Next.js fetch** :

```jsx
// Revalidate toutes les 60 secondes
const data = await fetch('https://api.example.com/articles', {
  next: { revalidate: 60 }
});
```

---

## 9. SEO technique

### 9.1 Meta description

**Quoi** : Ajouter une meta description unique par page.

**Pourquoi** : Améliore le CTR dans les résultats de recherche.

**Comment avec Next.js** :

```jsx
// app/layout.tsx
export const metadata = {
  title: 'Menéame - Noticias votadas por la comunidad',
  description: 'Menéame es un sitio de noticias sociales donde los usuarios envían y votan las mejores historias de la web.',
  openGraph: {
    title: 'Menéame',
    description: 'Noticias votadas por la comunidad',
    images: ['/og-image.jpg'],
  },
};

// app/articulo/[id]/page.tsx
export async function generateMetadata({ params }) {
  const article = await getArticle(params.id);
  return {
    title: `${article.title} | Menéame`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}
```

---

### 9.2 Liens explorables

**Quoi** : S'assurer que tous les liens utilisent `<a href>` standard.

**Pourquoi** : Les crawlers ne suivent pas les navigations JS-only.

**Comment** :

```jsx
// MAUVAIS - non explorable
<div onClick={() => router.push('/article/123')}>Lire plus</div>

// BON - explorable
<Link href="/article/123">Lire plus</Link>
```

---

### 9.3 Sitemap et robots.txt

**Quoi** : Générer un sitemap XML et configurer robots.txt.

**Next.js** :

```jsx
// app/sitemap.ts
export default async function sitemap() {
  const articles = await getAllArticles();

  return [
    { url: 'https://meneame.net', lastModified: new Date() },
    { url: 'https://meneame.net/populares', lastModified: new Date() },
    ...articles.map(article => ({
      url: `https://meneame.net/articulo/${article.slug}`,
      lastModified: article.updatedAt,
    })),
  ];
}

// app/robots.ts
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://meneame.net/sitemap.xml',
  };
}
```

---

## 10. Sécurité et headers

### 10.1 Content Security Policy (CSP)

**Quoi** : Définir les sources autorisées pour scripts, styles, images.

**Pourquoi** : Protège contre XSS et injections.

**Exemple** :

```javascript
// next.config.js
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-inline' 'unsafe-eval';
      style-src 'self' 'unsafe-inline';
      img-src 'self' data: https:;
      font-src 'self';
      connect-src 'self' https://api.meneame.net;
    `.replace(/\n/g, '')
  }
];

module.exports = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  }
};
```

---

### 10.2 Autres headers de sécurité

**Headers essentiels** :

```javascript
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains'
  },
];
```

---

## Résumé des priorités

| Priorité | Action | Impact estimé |
|----------|--------|---------------|
| **P0** | Convertir GIF → vidéo | LCP -10s mobile |
| **P0** | Defer/async JS | TBT -50% |
| **P0** | CSS critique inline | FCP -1s |
| **P1** | Purger Bootstrap/FA | TBT -20% |
| **P1** | Lazy load images | LCP -30% |
| **P1** | width/height images | CLS -80% |
| **P1** | Self-host fonts | FCP -0.5s |
| **P2** | Virtualiser listes | DOM -60% |
| **P2** | Headers sécurité | Score BP +15 |
| **P2** | Meta descriptions | SEO +10 |

---

*Prochaine étape : Présentation (03-presentation.md)*
