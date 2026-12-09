## Why

Gli sfondi hanno un solo tempo atmosferico, quello disegnato: il prato ha sempre il
sole, la notte è sempre limpida. Per le scene dell'Advent Cowlendar e per le
battute ("piove sul bagnato", la mucca sotto il temporale) serve poter cambiare il
cielo e il meteo su qualunque sfondo, dalla scheda Scenografia.

## What Changes

- Nella scheda Scenografia, sotto "Sfondo", due controlli nuovi:
  - **Cielo**: com'è (default), poche nuvole, nuvoloso, coperto, temporale;
  - **Meteo**: nessuno (default), pioggia leggera, acquazzone, neve, nebbia.
- **Fulmini come oggetti** dell'archivio: fulmine stilizzato e fulmine realistico
  (scarica ramificata bianca e azzurra), da spostare, ruotare, ridimensionare e
  mettere davanti o dietro la mucca; più fulmini = più oggetti.
- Strati: le nuvole stanno in cielo, dietro mucca e oggetti; pioggia, neve e
  nebbia stanno davanti a mucca e oggetti ma sotto il fumetto, che resta pulito.
- "Coperto" e "temporale" coprono il cielo disegnato nello sfondo (sole e luna
  compresi) con un banco di nuvole e incupiscono la scena; l'acquazzone incupisce
  leggermente.
- Con il cielo "temporale" l'alone automatico della mucca si accende, come sugli
  sfondi scuri.
- Il meteo è permesso su tutti gli sfondi, anche al chiuso (baita, sott'acqua).
- Tutto statico, con posizioni fisse: stesso link, stessa immagine, anche nel PNG.
- Nuovi param URL `sky` e `weather`, omessi se di default.

Fuori scope: animazioni (pioggia che cade, lampo che lampeggia: idea `I-01`), e il
lampo che illumina tutta la scena, che senza animazione toglie solo contrasto; pioggia solo dietro la finestra della baita.

## Capabilities

### New Capabilities

- `scene-weather`: cielo e meteo sovrapposti allo sfondo, con i loro strati, controlli, stato condivisibile ed export.

### Modified Capabilities

- `cow-customization`: l'alone automatico considera anche il cielo "temporale".
- (i fulmini nell'archivio di `scene-objects` sono già nella spec principale, aggiunti da `more-objects`)

## Impact

- Nuovo modulo `src/weather.js` (cataloghi e SVG di cielo e meteo).
- `src/App.vue`: due strati nello stage, controlli nella scheda Scenografia, param
  `sky`/`weather`, alone automatico.
- `src/objects.js`: fulmine e fulmine realistico.
- Nuovo `scripts/weather-check.mjs` nel `npm test`.
- README.
- Nessuna dipendenza nuova.
