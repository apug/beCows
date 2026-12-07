## Why

Lo sfondo di beCows è oggi un'immagine composta fissa (colore cielo + strip prato):
ogni scenografia nuova (notte di Natale, interno con camino) richiederebbe un asset
composito nuovo, disegnato da zero. La mucca è già trasparente e lo sfondo attuale è
di fatto una scenografia a due livelli: evolverlo in un sistema a slot componibili
rende le scene combinazioni di catalogo, non nuove immagini.

## What Changes

- Quattro slot di composizione (`far`, `mid`, `near`, `props`), ognuno con un catalogo
  di varianti; una scena è una quaterna di id, uno per slot.
- Rendering ibrido: geometria (cieli, montagne, muri, pavimenti, neve a terra) in
  CSS/SVG inline; oggetti (slitta, camino+calze, lampada) in PNG trasparenti.
- Ogni variante dichiara la propria ancora e ripetizione (full-bleed, orizzonte,
  basso repeat-x, cielo/basso per props): è il contratto che allinea i livelli.
- Props come strip "cotti": una variante = un'immagine con gli oggetti già composti
  dentro (camino+calze insieme), niente liste di oggetti né regole per oggetto.
- Preset nominati (`classica`, `notte-natale`, `interno-natale`) come scorciatoie che
  si espandono nella quaterna; composizione libera sempre disponibile via 4 selettori.
- Stato scena condivisibile: param URL espliciti `?far=&mid=&near=&props=` più
  `?scene=<preset>` come zucchero sintattico. I param di scena si aggiungono alla
  regola di sorgente unica introdotta da `studio-layout` (URL se contiene almeno un
  param di stato, altrimenti localStorage): in un link, param di scena assenti =
  preset `classica` (compatibilità coi link esistenti).
- Migrazione dello sfondo attuale: la strip `cow1-bg.png` diventa la variante `near`
  del prato, il colore cielo diventa la variante `far` diurna; nessun cambiamento
  visibile col preset classica rispetto allo stage di `studio-layout`.
- Export PNG invariato rispetto a `studio-layout`: scena statica, export on-demand
  del wrapper titolo+stage; i livelli stanno dentro lo stage e finiscono nel PNG
  senza lavoro nuovo.
- Selettori (preset + 4 slot) nel pannello di `studio-layout`, raggruppati in una
  sezione "Scena" dopo il selettore della mucca.
- Non-goal espliciti: animazioni (neve/pioggia che cadono, slitta in volo, fiamme)
  rinviate a una spec futura; mix&match di singoli oggetti dentro props; gate
  stagionali o progressione ("sbloccare" = comporre liberamente, sempre).

## Capabilities

### New Capabilities

- `scenography`: composizione dello sfondo a quattro slot con catalogo di varianti,
  contratto di ancoraggio, preset, composizione libera, condivisione dello stato
  scena (URL + localStorage) ed export PNG della scena composta.

### Modified Capabilities

(nessuna: `openspec/specs/` è vuoto, nessuna spec esistente da modificare)

## Impact

- Prerequisito: change `studio-layout` applicato (stage 360×640, pannello, export
  on-demand, sorgente unica dello stato).
- `src/App.vue`: rendering dello stage come stack di livelli, sezione "Scena" nel
  pannello con selettori preset + 4 slot, param di scena aggiunti alla regola di
  sorgente unica dello stato.
- Nuovo modulo catalogo (slot, varianti, ancore, preset) e asset: SVG inline per la
  geometria, PNG trasparenti per gli oggetti; strip prato esistente riusata.
- `src/style.css`: regole di stack/ancoraggio dei livelli.
- Contratto URL esteso in retrocompatibilità; README aggiornato.
- Pipeline export di `studio-layout` invariata; nessuna dipendenza nuova prevista.
