## Why

Il fumetto sta sempre sopra la testa della mucca, con una coda dritta che si sposta
di poco: non si può mettere di lato, sotto o in un angolo libero della scena, e con
la testa ruotata o la mucca capovolta la coda non punta più alla bocca. L'utente
vuole spostare il fumetto dove vuole, con la freccia sempre coerente.

## What Changes

- Il fumetto si **trascina** nella scena con dito o mouse (non ruota, non si scala,
  non si specchia) e resta dentro lo stage. La sua posizione è **relativa alla
  mucca**: spostando la mucca il fumetto la segue.
- La **freccia è automatica**: parte dal lato del fumetto rivolto verso la bocca
  della mucca, scorre lungo quel lato e punta alla bocca, tenendo conto di
  posizione, dimensione, specchio e rotazione della mucca e della rotazione della
  testa. La punta si ferma poco prima della bocca e la lunghezza ha un massimo; se
  la bocca è sotto il fumetto la freccia sparisce.
- **Parlato**: freccia curva a virgola, disegnata insieme al contorno del fumetto
  come un'unica forma. **Pensato**: bollicine decrescenti lungo la stessa linea.
  **Urlato**: punta dritta e aguzza.
- Nuova scelta **Freccia** nella scheda Testo: automatica (default), dritta, curva a
  sinistra, curva a destra. Vale per parlato e pensato.
- Nuovi param URL `bubble` (scarto dalla mucca, `dx.dy`) e `tail`, omessi se di
  default. Il default di `bubble` è la posizione di oggi: sopra la testa.
  **BREAKING** (aspetto): nei link esistenti la freccia del parlato diventa curva e
  la sua punta segue la bocca; la posizione del fumetto non cambia.

Fuori scope: freccia che punta a un oggetto diverso dalla mucca (maniglia sulla
punta), più fumetti, fumetto ruotato.

## Capabilities

### New Capabilities

(nessuna)

### Modified Capabilities

- `scene-objects`: il fumetto agganciato alla mucca diventa spostabile, con freccia
  automatica verso la bocca, e la sua posizione viaggia nel link.
- `cow-customization`: lo stile del balloon definisce la forma della freccia e la
  nuova scelta del verso.

## Impact

- `src/App.vue`: trascinamento del fumetto (riusa i Pointer Events dello stage),
  posizione relativa, contorno e freccia in SVG, scelta Freccia, param
  `bubble`/`tail`.
- Nuovo modulo `src/bubble.js` con la geometria (bocca nella scena, lato e base
  della freccia, curve), testato da un nuovo `scripts/bubble-check.mjs`.
- `src/cow.js`: esporta il punto della bocca e il perno della testa.
- CSS: via i triangoli `:before`/`:after` della coda.
- README.
