## Why

Gli sfondi hanno un solo tempo atmosferico, quello disegnato: il prato ha sempre il
sole, la notte è sempre limpida. Per le scene dell'Advent Cowlendar e per le
battute ("piove sul bagnato", la mucca sotto il temporale) serve poter cambiare il
cielo e il meteo su qualunque sfondo, dalla scheda Scenografia.

## What Changes

- Nella scheda Scenografia, sotto "Sfondo", tre controlli nuovi:
  - **Cielo**: com'è (default), poche nuvole, nuvoloso, coperto, temporale;
  - **Meteo**: nessuno (default), pioggia leggera, acquazzone, neve, nebbia;
  - **Fulmini**: nessuno (default), singolo, multipli (saette di grandezze diverse),
    realistici (scarica ramificata bianca e azzurra).
- Strati: nuvole e saetta del fulmine stanno in cielo, dietro mucca e oggetti;
  pioggia, neve, nebbia e il lampo che illumina la scena stanno davanti a mucca e
  oggetti ma sotto il fumetto, che resta pulito.
- "Coperto" e "temporale" coprono il cielo disegnato nello sfondo (sole e luna
  compresi) con un banco di nuvole e incupiscono la scena; l'acquazzone incupisce
  leggermente.
- Con il cielo "temporale" l'alone automatico della mucca si accende, come sugli
  sfondi scuri.
- Il meteo è permesso su tutti gli sfondi, anche al chiuso (baita, sott'acqua).
- Tutto statico, con posizioni fisse: stesso link, stessa immagine, anche nel PNG.
- Nuovi param URL `sky`, `weather`, `bolt`, omessi se di default.

Fuori scope: animazioni (pioggia che cade, lampo che lampeggia), che arriveranno
con un altro change; pioggia solo dietro la finestra della baita.

## Capabilities

### New Capabilities

- `scene-weather`: cielo, meteo e fulmini sovrapposti allo sfondo, con i loro
  strati, controlli, stato condivisibile ed export.

### Modified Capabilities

- `cow-customization`: l'alone automatico considera anche il cielo "temporale".

## Impact

- Nuovo modulo `src/weather.js` (cataloghi e SVG di cielo e meteo).
- `src/App.vue`: due strati nello stage, controlli nella scheda Scenografia, param
  `sky`/`weather`/`bolt`, alone automatico.
- Nuovo `scripts/weather-check.mjs` nel `npm test`.
- README.
- Nessuna dipendenza nuova.
