## 1. Parti SVG

- [x] 1.1 Modulo `src/cow.js` con palette, `BODY`, `HEADS` (classica, lingua, alce, baseball, vichingo, hawaii con `neck`), `EYES` (classici, sorpresi, assonnati, strabici, arrabbiati, cuori) e `cowSvg({head, eyes, rot})` con l'ordine z e il perno del design: verifica con self-check assert (id unici, ogni testa ha `head`, `cowSvg` produce un SVG per ogni coppia testa/occhi) + `npm run lint`
- [x] 1.2 Proporzioni rifinite rispetto a `cow1.png` (testa più grande, posizione di orecchie e corna): verifica screenshot affiancato SVG/PNG

## 2. Rendering e pannello

- [x] 2.1 Mucca SVG nello stage al posto del background PNG, ancorata in basso al centro, filtri colore invariati: verifica screenshot dei tre colori e della composizione con fumetto lungo (fumetto e mucca dentro lo stage)
- [x] 2.2 Controlli nel pannello dopo il colore: select Testa, Occhi ◀ nome ▶ circolare con aria-label e aria-live, range Rotazione −180..180 passo 5 con valore visibile e ritorno a 0°: verifica nel browser di cambio testa, giro completo degli occhi in entrambe le direzioni e rotazione a −30°, ±90° e 180° con alce e vichingo dentro lo stage

## 3. Stato ed export

- [x] 3.1 Param `head`/`eyes`/`rot` in `STATE_PARAMS`, URL (omessi se default) e localStorage, con validazione (id sconosciuti → default, `rot` non numerico → 0, fuori intervallo → limitato): verifica link `?head=hawaii&eyes=cuori&rot=-30&cow=cow-pink`, link legacy con soli msg/style/cow e link `?head=drago&eyes=laser&rot=999`
- [x] 3.2 Export della mucca personalizzata: verifica PNG scaricato con testa vichinga, occhi arrabbiati, rotazione 20° e colore Bruna, identico alla vista

## 4. Pulizia, documenti e verifica finale

- [x] 4.1 Rimuovere `src/assets/cow1.png` e ogni riferimento: verifica `rg cow1.png src` vuoto e build senza l'asset
- [x] 4.2 Aggiornare README (teste, occhi, rotazione, nuovi param) e contesto AGENTS.md: verifica rilettura coerente col comportamento
- [x] 4.3 `npm run lint` + `npm run build` + smoke browser desktop e mobile: verifica comandi exit 0 e screenshot di almeno tre combinazioni testa/occhi/rotazione
