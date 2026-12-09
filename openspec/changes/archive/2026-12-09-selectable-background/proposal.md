# Proposal

## Why

La scenografia a quattro slot chiede cinque menu per cambiare uno sfondo e offre
poche scene riuscite. Serve una scelta immediata tra sfondi completi, con le
stesse frecce già usate per testa e occhi.

## What Changes

- Un solo controllo "Sfondo" con frecce ◀ ▶ a scorrimento circolare, con sette
  sfondi completi: prato (default), notte stellata, spiaggia tropicale con palma, surf (onde alte e tavola),
  tramonto con montagne innevate, Matrix, sott'acqua tra i pesci, interno di
  baita con caminetto acceso.
- **BREAKING**: rimossi slot, preset e i cinque menu della sezione "Scena",
  compresi "Notte di Natale", "Natale in casa", slitta, calze e lampada.
- **BREAKING**: i param URL `far`, `mid`, `near`, `props` e `scene` sono ignorati.
  Il nuovo param è `bg`.
- Sugli sfondi scuri la mucca ha un alone chiaro che la stacca dal fondo (spessore, colore e sfocatura configurabili in `cow-customization`).
- Non-goal: animazioni, immagini caricate dall'utente, composizione a livelli,
  decorazioni stagionali.

## Capabilities

### New Capabilities

- `backgrounds`: scelta dello sfondo dello stage da un catalogo di scene
  complete, leggibilità della mucca, stato condivisibile ed export.

### Modified Capabilities

(nessuna: `openspec/specs/` è vuoto. La capability `scenography` del change
`layered-scenography` non è mai stata sincronizzata: il change viene archiviato
senza sincronizzare le spec, come storia.)

## Impact

- `src/scenography.js` sostituito da `src/backgrounds.js`;
  `scripts/scenography-check.mjs` da `scripts/backgrounds-check.mjs`
  (script `test` in `package.json`).
- `src/App.vue`: un livello di sfondo, un controllo a frecce, param `bg`.
- `src/assets/prato.png` resta.
- README e contesto in `AGENTS.md`; nessuna dipendenza nuova.
