# becows

There's no why, only beCows. Generatore di meme con mucca e fumetto, SPA Vue 3 + Vite.

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run dev
```

### Compiles and minifies for production
```
npm run build
```

### Preview the production build
```
npm run preview
```

### Lints files
```
npm run lint
```

## Features
- Fumetto parlato o pensato, testo modificabile
- Tre varianti di mucca (Classica, Bruna, Rosa)
- Link condivisibile: stato in `?msg=…&style=thought&cow=…`, copia con un bottone;
  senza link, l'ultimo stato torna da localStorage
- Export PNG della scena

## Deploy
Il deploy su GitHub Pages è automatico: a ogni push su `master`, la workflow
`.github/workflows/deploy.yml` builda e pubblica `dist/`. Richiede Pages abilitato
con source "GitHub Actions" nelle impostazioni del repo.
