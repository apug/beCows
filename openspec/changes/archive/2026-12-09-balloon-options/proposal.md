## Why

Il fumetto oggi è fissato: larghezza 280 px (250 per l'urlato), altezza decisa dal
contenuto, bordo nero di 8 px e coda ancorata a offset costanti. Per meme e
composizioni varie manca il controllo su bordo e dimensioni del balloon, che
restano gli unici elementi della scena non personalizzabili.

## What Changes

- **Bordo del fumetto configurabile**: spessore e colore del tratto, applicati a
  tutti e tre gli stili (parlato, pensato, urlato) e alla coda, parametrizzando i
  meccanismi esistenti (bordo CSS per parlato e pensato, poligono SVG per l'urlato).
- **Larghezza configurabile**, con un unico valore per i tre stili.
- **Altezza configurabile come minimo** (`min-height`): il fumetto non scende sotto
  il valore scelto ma cresce se il testo non ci sta; di default "auto".
- **Coda ancorata al centro orizzontale** del fumetto (`calc(50% - X)`) invece
  degli offset fissi, così punta sempre alla mucca a ogni larghezza.
- Nuovi param URL e localStorage, omessi se di default (regola di sorgente unica):
  `bordercolor`, `borderwidth`, `bubblewidth`, `bubbleheight`.

## Capabilities

### New Capabilities

(nesuna)

### Modified Capabilities

- `cow-customization`: il balloon diventa configurabile (stile, dimensioni e bordo
  condivisibili via link e inclusi nel PNG esportato); il requirement "Stile del
  balloon" si estende e se ne aggiunge uno per dimensioni e bordo.

## Impact

- `src/App.vue`: stato e `STATE_PARAMS` con i nuovi param, query e localStorage,
  `bubbleStyle` con le variabili di bordo e larghezza, `BUBBLE_WIDTH` dinamica,
  coda su `calc(50% - X)`, controlli UI nel tab Testo.
- `src/style.css`: bordo, min-height e larghezza del balloon legati a variabili.
- `src/cow.js`: validatori per i nuovi valori al confine (`#rrggbb`, clamp);
  `BURST` e `BUBBLES` invariati.
- Nessuna dipendenza nuova.