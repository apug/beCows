## 1. Stato e validazione

- [ ] 1.1 Aggiungi `bordercolor`, `borderwidth`, `bubblewidth`, `bubbleheight` a `STATE_PARAMS`, stato iniziale, query (omessi se default) e localStorage; verifica che un link con valori custom si riapra identico e che i default non compaiano nell'URL
- [ ] 1.2 Aggiungi in `src/cow.js` i validatori al confine (`validBubbleColor` solo `#rrggbb`, `validBorderWidth` 2..20, `validBubbleWidth` 120..360, `validBubbleHeight` "auto"/80..400); verifica con i casi di `cow-check` (valori non validi, clamp, "auto")

## 2. Bordo e dimensioni

- [ ] 2.1 Applica il bordo configurabile a parlato/pensato (CSS `border`), all'urlato (stroke inline sul `polygon` del `BURST`) e alla parte scura della coda (`::before`); verifica a vista su desktop e mobile che i tre stili e la coda seguano spessore e colore, e che il bordo compaia nel PNG esportato
- [ ] 2.2 Applica larghezza unica e altezza minima (`min-height`) a tutti gli stili; rendi `BUBBLE_WIDTH` dinamico e sposta la coda su `calc(50% - X)`; verifica che la coda punti alla mucca a larghezze diverse e che l'altezza cresca se il testo non ci sta

## 3. UI

- [ ] 3.1 Aggiungi nel tab Testo il blocco "Fumetto" (slider spessore bordo, color picker colore, slider larghezza, slider altezza minima con pulsante "auto"); verifica a vista e con la tastiera che i controlli aggiornino la scena in tempo reale e che i default siano raggiungibili

## 4. Chiusura

- [ ] 4.1 Aggiorna il README (nuovi param e controlli del fumetto); verifica rileggendo contro il comportamento
- [ ] 4.2 Esegui `npm run lint`, `npm test`, `npm run build` e uno smoke test in Brave: bordo spesso e colorato sui tre stili, larghezza e altezza minima, link con `borderwidth`/`bubblewidth`/`bubbleheight`, export PNG identico alla vista