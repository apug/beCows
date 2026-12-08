## 1. Asset e catalogo

- [x] 1.1 Banda prato da `cow1-bg.png` con ImageMagick (`magick`; keying del cielo provato, poi ritaglio della sola banda sotto l'orizzonte), comando esatto riportato nel commit: verifica con probe dei pixel sopra/sotto l'orizzonte
- [x] 1.2 Disegnare in SVG inline gli oggetti flat (slitta, camino+calze, lampada): verifica ispezione visiva su cielo e su pavimento
- [x] 1.3 Modulo catalogo `src/scenography.js` (ordine slot, varianti con kind/anchor/offset/height/repeat, preset classica/notte-natale/interno-natale): verifica con self-check assert (preset referenziano id esistenti, ogni variante dichiara ancora) + `npm run lint`

## 2. Rendering dei livelli

- [x] 2.1 Stack di div livello nello stage 360×640 di `studio-layout` con ancoraggi da contratto e preset classica equivalente ai pixel di quello stage: verifica screenshot confrontato con lo stage prima di questo change
- [x] 2.2 Varianti geometria CSS/SVG inline (far diurno/notte/muro, mid montagne/montagne-neve, near neve/parquet): verifica screenshot di ogni preset con orizzonte allineato
- [x] 2.3 Ancoraggio props (slitta in cielo, camino+calze e lampada in basso): verifica screenshot con props su due scene diverse

## 3. Composizione e stato

- [x] 3.1 Sezione "Scena" nel pannello (dopo la mucca) con select preset + 4 select slot e indipendenza degli slot: verifica nel browser che cambiando uno slot gli altri tre restano invariati
- [x] 3.2 Param URL far/mid/near/props/scene aggiunti all'elenco dei param di stato della sorgente unica, espansione e canonicalizzazione di `?scene=`, classica per param di scena assenti in un link, localStorage solo senza param, fallback per id sconosciuti: verifica aprendo link condiviso in tab nuova, link legacy con scena diversa salvata (deve uscire classica), ritorno senza param (scena salvata) e link con id inesistente
- [x] 3.3 Export on-demand di `studio-layout` invariato con la scena composta: verifica scaricando il PNG con preset interno-natale e ispezionandolo (muro, parquet, camino, mucca, fumetto presenti)

## 4. Documentazione e verifica finale

- [x] 4.1 Aggiornare README (features scenografia) e contesto AGENTS.md: verifica rilettura coerente col comportamento implementato
- [x] 4.2 `npm run lint` + `npm run build` + smoke browser dei tre preset e di una composizione libera: verifica comandi exit 0 e screenshot delle quattro scene
