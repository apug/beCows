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
  pannello di controllo a destra, diviso in tre schede a icone (testo, mucca,
  scenografia) con copia link ed export sempre visibili; su telefono in verticale il pannello sta
  sotto la scena e si riduce alla barra delle schede col bottone ⌄; in orizzontale
  scena e pannello sono affiancati
- Balloon parlato, pensato o urlato (scelto con le frecce), modificato dal pannello e aggiornato in tempo reale;
  massimo 280 caratteri
- Titolo sopra la scena, modificabile; vuoto = nascosto, default il motto
- Mucca SVG a livelli (corpo, collo, testa, occhi), personalizzabile dal pannello:
  - corpo: classico, scheletro, zombie, pirata (gamba di legno)
  - testa: classica, originale, lingua fuori, corna da alce, cappellino da baseball, elmo
    vichingo, hawaiana (collana di fiori), cyborg (pelle strappata sul metallo), criniera da leone,
    teschio, zombie, pirata (tricorno)
  - occhi con le frecce ◀ ▶: classici, sorpresi, assonnati, strabici, arrabbiati,
    a cuore, occhiali da sole stile Matrix, cyborg (un occhio a luce rossa), occhiali da
    sole neri, aviatore a specchio, occhialini da vampiro, orbite vuote, zombie, benda da pirata
  - rotazione della testa da −180° a +180°
  - dimensione della mucca dal 20% al 100% (default 80%)
  - alone: spessore (auto = solo sugli sfondi scuri), colore e sfocatura
- Dimensione del testo del fumetto dal 50% al 200%
- Sfondo con le frecce ◀ ▶: prato, notte stellata, spiaggia tropicale, surf (onde alte e tavola), tramonto
  in montagna, Matrix, sott'acqua, baita con caminetto
- Nel fumetto ogni "cow"/"cows" è scritto in rosso
- Link condivisibile: stato in `?msg=…&style=thought&title=…&head=…&eyes=…&rot=…&size=…&textsize=…&bg=…`,
  copia con un bottone. Se l'URL ha almeno uno di questi param comanda solo l'URL (i param
  assenti prendono il default); senza param l'ultimo stato torna da localStorage
- Export PNG on-demand di titolo + scena, a risoluzione doppia (720 px di larghezza)

## Deploy
Il deploy su GitHub Pages è automatico: a ogni push su `master`, la workflow
`.github/workflows/deploy.yml` builda e pubblica `dist/`. Richiede Pages abilitato
con source "GitHub Actions" nelle impostazioni del repo.
