## Context

Meteo (`src/weather.js`) e sfondi (`src/backgrounds.js`) sono stringhe SVG statiche
360×640 messe in `v-html`. L'export usa `html-to-image` (`toPng`) sul nodo
`exportNode`, che copia gli stili calcolati di ogni elemento.

## Decisions

**Animazione come traslazione di tessere, guidata da un orologio JS, non da CSS
`@keyframes`.** Un'animazione CSS in un nodo clonato da `html-to-image` riparte da
zero o viene ignorata: l'export dei fotogrammi non sarebbe affidabile. Invece ogni
voce animata dichiara `tracks`: `{ layer, tile, w, h, dx, dy }` (una tessera periodica
w×h che si sposta di `dx, dy` per ciclo, multipli di w e h) oppure `{ layer, flash }`
(velo bianco con opacità funzione del tempo). `src/anim.js` costruisce l'SVG con le
copie della tessera che coprono lo stage e calcola, per l'istante `t`, la
traslazione (`(dx·t/LOOP) mod w`) e l'opacità del lampo. L'app aggiorna `t` con
`requestAnimationFrame` solo se esiste almeno una traccia e il movimento non è
ridotto; lo stile inline (`transform`, `opacity`) è ciò che `html-to-image` copia,
quindi ogni fotogramma esportato è uguale alla vista.

**Ciclo unico di 4 s, 10 fps nella GIF (40 fotogrammi).** Più lungo pesa troppo
nella GIF, più corto rende la neve troppo veloce. La neve usa tessere alte 320 per
scendere a 80 px/s.

**Livelli.** `bg` subito sopra lo sfondo (Matrix), `back` e `front` come gli strati
del meteo; il lampo sta in `front`, sotto il fumetto.

**GIF con `gifenc`.** Per ogni fotogramma: `t = i·LOOP/40`, `nextTick`, `toCanvas`
con `pixelRatio: 1` e il CSS dei font calcolato una volta (`getFontEmbedCSS`);
`quantize` a 256 colori e `applyPalette` per fotogramma, `writeFrame` con
`delay: 100`, `repeat: 0`. Durante l'export l'orologio è fermo.

**Matrix animato**: fondo nero statico nello sfondo, colonne di caratteri come
tessera 360×640 con `dy = 640` per ciclo (160 px/s).

## Risks / Trade-offs

- [Export lento: 40 render di `html-to-image`] → `pixelRatio: 1`, font calcolati una
  volta, avanzamento nel pulsante.
- [GIF pesante, colori quantizzati] → accettato; 360 px di larghezza.
- [`t` reattivo aggiorna lo stile a 60 fps] → aggiorna solo pochi `div`, nessuna
  ricostruzione delle stringhe SVG.
