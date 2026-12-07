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
  `?scene=<preset>` come zucchero sintattico; fallback localStorage esteso alla scena.
  Param assenti = preset `classica` (compatibilità coi link esistenti).
- Migrazione dello sfondo attuale: la strip `cow1-bg.png` diventa la variante `near`
  del prato, il colore cielo diventa la variante `far` diurna; nessun cambiamento
  visibile col preset classica.
- Export PNG invariato: scena statica, `html-to-image` su `.mainView` come oggi.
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

- `src/App.vue`: rendering di `.mainView` come stack di livelli, selettori preset +
  4 slot, stato scena inizializzato da URL/localStorage.
- Nuovo modulo catalogo (slot, varianti, ancore, preset) e asset: SVG inline per la
  geometria, PNG trasparenti per gli oggetti; strip prato esistente riusata.
- `src/style.css`: regole di stack/ancoraggio dei livelli.
- Contratto URL esteso in retrocompatibilità; README aggiornato.
- Pipeline export invariata; nessuna dipendenza nuova prevista.
