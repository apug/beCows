## Context

`src/backgrounds.js` definisce `BACKGROUNDS` con SVG statici 360×640 (orizzonte a
y=429, soggetti fuori dal centro dove sta la mucca); `src/objects.js` definisce
l'archivio con `OBJECTS`, ogni oggetto draggabile/ruotabile/ridimensionabile. Non
esiste un requirement che descriva il catalogo degli sfondi. Vedi proposal.md - Why.

## Goals / Non-Goals

**Goals:**
- Due sfondi nuovi (città, villaggio) nello stile dei cataloghi esistenti.
- Il naso da clown come oggetto normale, posizionabile a mano.

**Non-Goals:**
- Slot di accessorio per il naso (è un oggetto, non un livello della mucca).
- Sfondi animati o interattivi.

## Decisions

**Sfondi come SVG statici esistenti.** `citta` e `villaggio` seguono la stessa
struttura: `sky()` per il cielo, orizzonte a y=429, soggetti ai lati/in alto per
lasciare la mucca al centro (gap centrale nella città, colline e casette basse nel
villaggio). Id `citta`, `villaggio`; `validBg` copre i nuovi id.

**Naso da clown come oggetto.** Non entra negli slot della mucca: è una voce di
`OBJECTS` (`naso-clown`, categoria Accessori) con viewBox stretto attorno al
disegno, aggiungibile dalla finestra "Aggiungi" e posizionabile/ruotabile a mano
nella scena come gli altri oggetti.

## Risks / Trade-offs

- [Sfondi che coprono la mucca al centro] → si verificano a vista che il centro
  resti libero.
- [Naso da clown come oggetto scollegato dalla testa] → intenzionale: è
  posizionabile a mano e non ruota con la testa.

## Migration Plan

Nessuna migrazione dati: nuovi id opzionali. Rollback = revert del commit.