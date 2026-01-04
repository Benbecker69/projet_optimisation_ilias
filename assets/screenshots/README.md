# Screenshots - Audit Performance Menéame

Ce dossier contient les captures d'écran de l'audit de performance.

## Structure

```
screenshots/
├── baseline/
│   ├── homepage-desktop.png
│   ├── homepage-mobile.png
│   ├── lighthouse-desktop.png
│   └── lighthouse-mobile.png
├── issues/
│   ├── gif-lcp-issue.png
│   ├── cls-mobile.png
│   ├── dom-size.png
│   └── third-party-impact.png
└── final/
    ├── homepage-desktop-after.png
    ├── homepage-mobile-after.png
    ├── lighthouse-desktop-after.png
    └── lighthouse-mobile-after.png
```

## Comment générer les captures

### Lighthouse Desktop

```bash
# Via Chrome DevTools
1. Ouvrir https://www.meneame.net/
2. F12 (DevTools) → Lighthouse tab
3. Preset: Desktop
4. Run audit
5. Screenshot du rapport
```

### Lighthouse Mobile

```bash
# Via CLI
npx lighthouse https://www.meneame.net/ --view
# Le rapport s'ouvre dans le navigateur, faire une capture
```

### PageSpeed Insights

1. Aller sur https://pagespeed.web.dev/
2. Entrer l'URL https://www.meneame.net/
3. Capturer les résultats Desktop et Mobile

## Nommage

- `baseline-*` : Captures avant optimisation
- `final-*` : Captures après optimisation (refonte Next.js)
- `issue-*` : Captures illustrant un problème spécifique

---

*Note : Les captures seront ajoutées lors de l'exécution manuelle des audits Lighthouse.*
