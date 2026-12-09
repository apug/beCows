## Why

Meteo e sfondi sono fermi: la pioggia non cade, Matrix non scorre. L'utente vuole
anche le versioni animate, senza perdere quelle statiche, e poterle condividere come
GIF, visto che il PNG non mostra il movimento.

## What Changes

- Nuove **voci animate**, distinte dalle statiche che restano identiche: cielo
  "temporale animato" (lampi), meteo "pioggia leggera animata", "acquazzone
  animato", "neve animata", sfondo "Matrix animato" (colonne di caratteri che
  scendono).
- Le animazioni girano in un **ciclo di 4 secondi** che si ripete senza salti;
  con "riduci movimento" del sistema restano ferme sul primo fotogramma.
- **Export GIF**: il pulsante "Scarica GIF" compare quando la scena contiene almeno
  una voce animata; la GIF contiene un ciclo completo a 10 fotogrammi al secondo e si
  ripete all'infinito. Il PNG resta disponibile e mostra il primo fotogramma.
- Nuova dipendenza `gifenc` (MIT) per quantizzazione dei colori e codifica GIF.

Fuori scope: oggetti animati (UFO, fuoco), nuvole che scorrono, nebbia animata,
export video.

## Capabilities

### New Capabilities

- `scene-animations`: voci animate, ciclo, movimento ridotto, export GIF.

### Modified Capabilities

- `scene-weather`: il catalogo di cielo e meteo include le varianti animate.
- `scene-objects`: il catalogo degli sfondi include Matrix animato.

## Impact

- Nuovo `src/anim.js` (ciclo, tracce che scorrono, lampi), testato da
  `scripts/anim-check.mjs`.
- `src/weather.js` e `src/backgrounds.js`: nuove voci con `tracks`.
- `src/App.vue`: livelli animati, orologio con `requestAnimationFrame`, pulsante e
  funzione `exportGif`.
- `package.json`: dipendenza `gifenc`; README.
