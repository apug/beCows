## 1. Asset e catalogo

- [ ] 1.1 Chroma-key della strip `cow1-bg.png` (cielo cotto → trasparente, prato opaco): verifica con probe alpha agli angoli sopra/sotto l'orizzonte
- [ ] 1.2 Produrre i PNG trasparenti flat degli oggetti (slitta, camino+calze, lampada), palette condivisa: verifica probe alpha + ispezione visiva su cielo e su pavimento
- [ ] 1.3 Modulo catalogo `src/scenography.js` (ordine slot, varianti con kind/anchor/offset/height/repeat, preset classica/notte-natale/interno-natale): verifica con self-check assert (preset referenziano id esistenti, ogni variante dichiara ancora) + `npm run lint`

## 2. Rendering dei livelli

- [ ] 2.1 Stack di div livello in `.mainView` con ancoraggi da contratto e preset classica equivalente ai pixel attuali: verifica screenshot confrontato con la scena corrente
- [ ] 2.2 Varianti geometria CSS/SVG inline (far diurno/notte/muro, mid montagne/montagne-neve, near neve/parquet): verifica screenshot di ogni preset con orizzonte allineato
- [ ] 2.3 Ancoraggio props (slitta in cielo, camino+calze e lampada in basso): verifica screenshot con props su due scene diverse

## 3. Composizione e stato

- [ ] 3.1 Select preset + 4 select slot con indipendenza degli slot: verifica nel browser che cambiando uno slot gli altri tre restano invariati
- [ ] 3.2 Param URL far/mid/near/props, espansione e canonicalizzazione di `?scene=`, fallback localStorage e classica, fallback per id sconosciuti: verifica aprendo link condiviso in tab nuova, link legacy e link con id inesistente
- [ ] 3.3 Export PNG della scena composta invariato: verifica href data:image/png con preset interno-natale e ispezione del PNG (muro, parquet, camino, mucca, fumetto presenti)

## 4. Documentazione e verifica finale

- [ ] 4.1 Aggiornare README (features scenografia) e contesto AGENTS.md: verifica rilettura coerente col comportamento implementato
- [ ] 4.2 `npm run lint` + `npm run build` + smoke browser dei tre preset e di una composizione libera: verifica comandi exit 0 e screenshot delle quattro scene
