## Why

Gli sfondi servono per variare i meme: mancano scenari urbani e di campagna. E un
naso da clown come oggetto permette di comporlo a mano sulla mucca o dove si vuole.

## What Changes

- Due nuovi **sfondi**: **città** (palazzi ai lati con finestre e strada al centro,
  la mucca resta al centro) e **villaggio di campagna** (colline, casette col tetto
  rosso, chiesa con campanile, albero e recinto).
- Nuovo oggetto dell'archivio **naso da clown** (palla rossa con riflesso), come
  oggetto normale della scena: si aggiunge e si posiziona a mano (trascina, ruota,
  ridimensiona) come gli altri.

## Capabilities

### New Capabilities

(nesuna)

### Modified Capabilities

- `scene-objects`: nuovo requirement "Sfondi selezionabili con frecce" che descrive
  il catalogo degli sfondi, compresi i nuovi città e villaggio di campagna.

## Impact

- `src/backgrounds.js`: due voci in `BACKGROUNDS` (`citta`, `villaggio`) come SVG
  statici 360×640 con orizzonte a y=429 e soggetti fuori dal centro.
- `src/objects.js`: oggetto `naso-clown` (categoria Accessori) come gli altri
  oggetti disegnati.
- `scripts/backgrounds-check.mjs`, `scripts/objects-check.mjs`: nuovi casi.
- README.
- Nessuna dipendenza nuova.