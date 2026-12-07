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

### Self-check del catalogo mucca
```
npm test
```

## Features
- Studio di composizione: scena 9:16 (360×640, scalata senza upscale) a sinistra,
  pannello di controllo a destra; sotto i 768px il pannello è un drawer aperto di
  default, chiudibile e riapribile col bottone flottante
- Fumetto parlato o pensato, modificato dal pannello e aggiornato in tempo reale;
  massimo 280 caratteri
- Titolo sopra la scena, modificabile; vuoto = nascosto, default il motto
- Mucca SVG a livelli (corpo, collo, testa, occhi), personalizzabile dal pannello:
  - testa: classica, originale, lingua fuori, corna da alce, cappellino da baseball, elmo
    vichingo, hawaiana (collana di fiori)
  - occhi con le frecce ◀ ▶: classici, sorpresi, assonnati, strabici, arrabbiati,
    a cuore
  - rotazione della testa da −180° a +180°
  - dimensione della mucca dal 20% al 100% (default 80%)
- Dimensione del testo del fumetto dal 50% al 200%
- Scenografia a quattro livelli componibili dalla sezione "Scena" del pannello:
  sfondo (giorno, notte, muro), piano intermedio (montagne, montagne innevate),
  terreno (prato, neve, parquet), oggetti (slitta, camino e calze, lampada);
  preset Classica, Notte di Natale, Natale in casa
- Nel fumetto ogni "cow"/"cows" è scritto in rosso
- Link condivisibile: stato in `?msg=…&style=thought&title=…&head=…&eyes=…&rot=…&size=…&textsize=…&far=…&mid=…&near=…&props=…`
  (in ingresso anche `?scene=<preset>`), copia con un bottone. Se l'URL ha almeno uno di questi param comanda solo l'URL (i param
  assenti prendono il default); senza param l'ultimo stato torna da localStorage
- Export PNG on-demand di titolo + scena, a risoluzione doppia (720 px di larghezza)

## Deploy
Il deploy su GitHub Pages è automatico: a ogni push su `master`, la workflow
`.github/workflows/deploy.yml` builda e pubblica `dist/`. Richiede Pages abilitato
con source "GitHub Actions" nelle impostazioni del repo.
