# Design

## Context

Lo stage (360×640) rende quattro livelli da `src/scenography.js`, con ancore,
orizzonte del terreno e preset. La mucca è ancorata in basso e all'80% copre la
parte centrale; il fumetto sta sopra la sua testa. In `src/App.vue` la regola
`* { font-family: 'Coming Soon' }` vale anche per il testo dentro gli SVG.
Per le motivazioni vedi proposal.md.

## Goals / Non-Goals

**Goals:**
- Un catalogo piatto: aggiungere uno sfondo = aggiungere una voce.

**Non-Goals:**
- Riuso di elementi tra sfondi tramite livelli o contratti di ancoraggio.

## Decisions

1. **Catalogo in `src/backgrounds.js`**: voci `{ id, label, dark?, svg?, className? }`,
   un SVG 360×640 per sfondo, più `validBg`. Un solo div sotto fumetto e mucca.
   Alternativa scartata: tenere i quattro slot e nascondere tutto dietro preset
   (resta la complessità senza l'uso).
2. **SVG inline e statici**: nessun asset da procurare, stile piatto come la
   mucca, export coerente. Alternativa scartata: illustrazioni raster (licenze e
   peso). Il prato tiene colore cielo e `prato.png` via CSS, con sopra un SVG
   trasparente per sole e nuvole.
3. **Composizione**: orizzonte a circa 211 px dal fondo; soggetti nella fascia
   alta o ai lati, non al centro dove sta la mucca.
4. **Posizioni fisse**: stelle, caratteri, pesci e bolle da elenchi o formule
   deterministiche, mai `Math.random`.
5. **Matrix**: solo caratteri ASCII, con `font-family: monospace` nello `style`
   di ogni testo, che vince sulla regola globale.
6. **Contorno sugli sfondi scuri**: `filter: drop-shadow` chiaro sulla mucca
   quando la voce ha `dark: true` (notte stellata, Matrix). Alternativa scartata:
   un bordo in ogni parte SVG della mucca (cambia anche gli altri sfondi).
7. **Controllo "Sfondo"** sopra "Testa", con lo stesso scorrimento circolare di
   teste e occhi. Sezione "Scena" rimossa.
8. **Riuso**: stelle e luna, montagne innevate, camino e parquet passano dal
   vecchio catalogo; il camino perde le calze. La slitta non si riusa.

## Risks / Trade-offs

- [Disegni poco riusciti] → ogni sfondo va approvato a video dall'utente prima di
  considerare il task completo.
- [`drop-shadow` o testo SVG diversi nel PNG] → verifica del file scaricato per
  tutti gli sfondi.
- [Link con la vecchia scenografia mostrano il prato] → accettato: online da poco.

## Migration Plan

Archiviare `layered-scenography` senza sincronizzare le spec, poi sostituire il
catalogo. Rollback = revert del commit: `bg` diventa un param ignorato.
