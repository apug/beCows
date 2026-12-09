## 1. Motore

- [x] 1.1 Crea `src/anim.js` (LOOP, FRAMES, SVG delle tessere, traslazione e lampo per istante) e `scripts/anim-check.mjs` in `npm test`; verifica ciclo senza salti (t=0 e t=LOOP uguali), determinismo e copertura dello stage

## 2. Voci animate

- [x] 2.1 Aggiungi temporale animato, pioggia leggera animata, acquazzone animato, neve animata in `src/weather.js` e Matrix animato in `src/backgrounds.js`, con le statiche invariate; verifica con i check esistenti aggiornati
- [x] 2.2 In `src/App.vue` rendi i livelli animati con orologio `requestAnimationFrame` e movimento ridotto; verifica a vista in Brave

## 3. Export GIF

- [x] 3.1 Installa `gifenc`, aggiungi `exportGif` e il pulsante "Scarica GIF" visibile solo con voci animate, con avanzamento; verifica scaricando una GIF di Matrix e della pioggia

## 4. Chiusura

- [x] 4.1 Aggiorna il README; esegui lint, test, build
