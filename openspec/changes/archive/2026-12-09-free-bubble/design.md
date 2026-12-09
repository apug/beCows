## Context

Oggi `.bubble-slot` è posizionato con `bottom` (sopra la cima della testa, calcolata
da `cow.y`, `cowHeightAt` e 26 unità del viewBox) e `translateX(bubbleDx)` limitato
allo stage; la coda è un doppio triangolo CSS (`div.bubble:before/:after`) spostato
con `--tail-dx` di al più ±12. L'urlato ha già un poligono SVG (`BURST`) come
sfondo. Il pensato usa cerchi CSS. Il fumetto ha `pointer-events: none` per non
bloccare gli oggetti sotto. La mucca-oggetto è `{x, y, s, r, f}` in pixel dello
stage; la sua SVG ha viewBox `0 -26 300 358`, perno della testa `150 110`, muso
centrato in `150 166`.

## Goals / Non-Goals

**Goals:**
- Fumetto trascinabile con lo stesso sistema di gesti degli oggetti.
- Freccia sempre coerente con la bocca, calcolata in un modulo puro e testato.
- Link esistenti: fumetto nella stessa posizione.

**Non-Goals:**
- Freccia verso altri oggetti, maniglia sulla punta, più fumetti.
- Fumetto selezionabile da tastiera con frecce direzionali (resta come oggi: si
  modifica dal pannello; la posizione si cambia col trascinamento).

## Decisions

**Geometria in `src/bubble.js`, funzioni pure.**
- `mouthPoint(cow, headRot)`: bocca in coordinate dello stage. Parte da `(150,
  188)` nel viewBox della mucca (sotto il muso), applica la rotazione della testa
  attorno a `(150, 110)`, poi converte nel box dell'oggetto (scala
  `cowWidthAt(s)/300`, origine al centro del box), specchio (`x → -x` se `f`),
  rotazione `r` dell'oggetto e traslazione a `(x, y)`. Stessa catena delle
  trasformazioni CSS dell'oggetto, così la freccia non può divergere dalla figura.
- `tailGeometry(rect, mouth, mode)`: con `rect` il riquadro del fumetto in pixel
  dello stage. Sceglie il lato: quello attraversato dal segmento centro→bocca. Base
  larga 28 px centrata sul punto del lato più vicino alla bocca, limitata a
  `raggio + 14` dagli angoli. Punta: sulla linea base→bocca, alla distanza
  `min(d − 14, 90)` (gap di 14 px dalla bocca, lunghezza massima 90). Se la bocca è
  dentro il riquadro o `d < 30`, nessuna freccia (`null`).
- Curva: punto di controllo di ciascun bordo spostato in perpendicolare alla linea
  base→punta di `k · lunghezza`, con `k = 0.35` e segno da `mode` (automatica:
  segno del prodotto vettoriale tra centro→bocca e la normale del lato, così piega
  verso l'esterno; `|offset|` ridotto a 0 se la bocca è entro 10 px dall'asse del
  fumetto o la freccia è sotto 40 px).

**Contorno del parlato in SVG.** Un `<svg>` assoluto dietro il testo disegna un
unico `<path>`: rettangolo arrotondato con, sul lato scelto, l'apertura della base
sostituita dalle due curve verso la punta. Riempimento bianco, tratto con colore e
spessore attuali del bordo. Il riquadro si misura con `ResizeObserver` sul testo
(la larghezza è già fissa, cambia l'altezza). Alternativa scartata: tenere il
bordo CSS e sovrapporre la coda in SVG con una toppa bianca sulla cucitura; si vede
con bordi spessi e nell'export.

**Pensato e urlato.** Pensato: tre cerchi con raggi 9, 6, 4 lungo la stessa curva
(t = 0.25, 0.6, 0.9), bordo come il fumetto; restano i lobi del contorno CSS di
oggi. Urlato: un triangolo aguzzo nello stesso poligono `BURST` scalato, sempre
dritto.

**Posizione relativa e trascinamento.** Stato `bubble: { dx, dy } | null` (null =
default). Il default è la posizione di oggi espressa come scarto: si calcola dal
riquadro attuale (sopra la testa) e non si salva. Il fumetto riceve
`pointer-events: auto` sul solo riquadro (la freccia resta `none`, così non ruba
tocchi agli oggetti). Il trascinamento riusa `stagePoint` e la cattura del
puntatore degli oggetti, in una modalità `bubble` di `onPointerDown/Move/Up`;
`clampBubble` tiene il riquadro dentro 360×640. Persistenza a fine gesto come per
gli oggetti. Param `bubble=dx.dy` (interi), `tail=automatica|dritta|sinistra|destra`.

**Testo maiuscolo e dimensioni** dell'urlato e del pensato non cambiano.

## Risks / Trade-offs

- [Altezza del riquadro misurata dopo il render → un frame con la freccia vecchia]
  → `ResizeObserver` aggiorna nello stesso ciclo; nell'export si cattura dopo
  `nextTick`.
- [Trascinare il fumetto su mobile copre il pannello di testo] → il testo si
  modifica dal pannello, il fumetto in scena non è editabile: nessun conflitto tra
  tocco e scrittura.
- [Fumetto sopra un oggetto che si vuole prendere] → solo il riquadro intercetta i
  tocchi; si sposta il fumetto o si seleziona l'oggetto dall'elenco.
- [Link vecchi con freccia diversa] → accettato e dichiarato nella proposal.

## Migration Plan

Nessuna migrazione: `bubble` e `tail` assenti = default. Rollback = revert.
