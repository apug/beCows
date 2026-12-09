## Context

In `src/App.vue` il fumetto è HTML: `.bubble` ha `width: 280px`, `border: 8px solid
#333`, `border-radius` 30px (pensato 200px) e padding 20/30px; l'urlato non ha
bordo CSS ma un poligono SVG `BURST` (fill `#fff`, stroke `#333`, width 6) dietro
il testo; la coda sono i triangoli `::before`/`::after` (scuro + bianco interno).
`bubbleStyle` calcola il font-size automatico e `--tail-dx`; `BUBBLE_WIDTH = 336`
limita lo spostamento orizzontale del fumetto verso la mucca. Vedi proposal.md -
Why.

## Goals / Non-Goals

**Goals:**
- Bordo (spessore e colore) e dimensioni (larghezza, altezza minima) configurabili.
- Uniformi sui tre stili e sulla coda, condivisibili via link e identici nell'export.
- Rispettare l'aspetto attuale per i valori di default.

**Non-Goals:**
- Convertire parlato e pensato in SVG (il testo resta HTML).
- Nuove forme di coda, colore di sfondo del fumetto, ombre o angoli configurabili.
- Modificare il font-size automatico per lunghezza.

## Decisions

**Parametrizzare i meccanismi esistenti (opzione 2a).** Non si converte il
balloon in SVG: il testo HTML mantiene il wrapping naturale (`pre-line`,
`overflow-wrap: anywhere`) e il font-size auto. Il bordo è parametrizzato dove
vive oggi:
- parlato/pensato: `border: <width>px solid <color>` (CSS);
- urlato: attributi `stroke` e `stroke-width` inline sul `polygon` del `BURST`
  (l'export PNG non copia il CSS dentro l'SVG);
- coda: il triangolo scuro `::before` segue il colore del bordo, quello bianco
  `::after` interno resta bianco.

Alternativa scartata: guscio SVG dietro il testo (un solo renderer) → richiede
un guscio adattivo alla dimensione del contenuto e rischia un drift visivo, senza
valore utente aggiunto.

**Stato e validazione al confine.** Nuovi param `bordercolor` (solo `#rrggbb`,
default `#333`), `borderwidth` (2..20, default 8), `bubblewidth` (120..360,
default 280), `bubbleheight` (min-height 80..400, default "auto"). Validatori in
`src/cow.js` sullo stile di `validHaloColor`/`validTextSize`; "auto" è il valore
speciale per `bubbleheight` (default, quindi omesso). Rispetto della regola di
sorgente unica: omissione se di default, URL + localStorage.

**Larghezza unica e coda al centro.** Un solo `bubblewidth` per i tre stili
(l'urlato passa da 250 a seguire la stessa larghezza). `BUBBLE_WIDTH` diventa
dinamico (larghezza + 2·padding + 2·bordo) e la coda passa dagli offset fissi
(165–178px) a `calc(50% - X)`: resta ancorata al centro del fumetto (dove sta la
mucca) a ogni larghezza.

**Altezza minima.** `bubbleheight` imposta `min-height` sul fumetto: non scende
sotto il valore ma cresce col testo, mai overflow. "auto" = nessun min-height.

**UI nel tab Testo.** Un blocco "Fumetto" con i quattro controlli: slider spessore
bordo, color picker colore, slider larghezza, slider altezza minima con pulsante
"auto", nello stile dei controlli esistenti (range/stepper).

## Risks / Trade-offs

- [Pensato non più un'ellisse perfetta con min-height alto] → l'ellisse si
  allunga; è la scelta esplicita dell'utente.
- [Coda al centro su fumetti molto larghi] → resta ancorata al centro che segue la
  mucca; verifica a vista, in particolare sull'urlato.
- [Bordo spesso sul pensato ellittico] → il border-radius ellittico con bordo
  spesso può apparire diverso; verificare la resa ai valori alti.
- [Testo lungo con larghezza minima] → il font automatico già si riduce e
  `overflow-wrap: anywhere` spezza le parole lunghe.

## Migration Plan

Nessuna migrazione dati: i nuovi param sono opzionali e i link esistenti senza di
essi restano identici. Rollback = revert del commit.

## Open Questions

(nesuna)