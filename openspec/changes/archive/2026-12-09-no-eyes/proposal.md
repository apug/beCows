## Why

La testa "elmo e maschera di Darth Vader" ha le lenti integrate nella maschera, ma
gli occhi dello slot sono sempre disegnati sopra la testa: con gli occhi di default
("classici") i globi bianchi a cartone coprono le lenti e rovinano il look. Serve
un'opzione per non disegnare affatto gli occhi.

## What Changes

- Nuova voce **"nessuno"** nello slot Occhi: non disegna occhi, così si vede la
  maschera (o la testa) com'è. Vale per qualsiasi testa (es. teschio con orbite
  vuote).
- La voce resta **in fondo** all'elenco: il default degli occhi resta "classici"
  e lo scorrimento circolare arriva a "nessuno" come ultimo.

## Capabilities

### New Capabilities

(nesuna)

### Modified Capabilities

- `cow-customization`: l'elenco degli occhi del requirement "Occhi selezionabili
  con frecce" si estende con "nessuno".

## Impact

- `src/cow.js`: una voce in `EYES` con `svg: ''` (niente bianco dell'occhio né
  pupille).
- `scripts/cow-check.mjs`: caso per il nuovo id e per l'assenza di elementi
  dell'occhio.
- README: elenco degli occhi e nota sulla testa Vader.
- Nessuna dipendenza nuova.