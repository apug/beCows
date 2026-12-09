# Proposal

## Why

Il pannello è una lista unica che non sta nello schermo: per cambiare testa,
occhi o dimensione si scorre, e "Copia link" e "Scarica PNG" finiscono fuori
vista. Dividerlo per argomento rende ogni controllo raggiungibile senza scorrere.

## What Changes

- Pannello diviso in tre schede, con sole icone:
  - testo (icona del carattere): titolo, fumetto, dimensione testo,
    parlato/pensato;
  - mucca (testa di mucca): testa, occhi, rotazione, dimensione;
  - scenografia (icona immagine): sfondo.
- "Copia link" e "Scarica PNG" fuori dalle schede, sempre visibili.
- La scheda aperta non fa parte dello stato condiviso: si parte sempre da testo.
- Non-goal: nuovi controlli, cambi allo stage, al link o al PNG.

## Capabilities

### New Capabilities

- `control-panel`: organizzazione del pannello di controllo in schede e azioni
  sempre disponibili.

### Modified Capabilities

(nessuna: `openspec/specs/` è vuoto. Il change `studio-layout`, non ancora
archiviato, chiede un pannello a "lista piatta": quel requisito viene corretto
qui per evitare due spec in contraddizione.)

## Impact

- `src/App.vue`: struttura e stile del pannello.
- `src/main.js`: due icone FontAwesome (carattere, immagine).
- La testa di mucca va disegnata: il set FontAwesome 5 installato non la ha.
- Spec di `studio-layout` e README; nessuna dipendenza nuova.
- Si implementa dopo `selectable-background`, che introduce il controllo
  "Sfondo" e tocca lo stesso file.
