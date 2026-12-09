## 1. Stage e layout

- [x] 1.1 Stage 360×640 nei tre elementi viewport/scaler/wrapper di export, fattore `k = min(1, w/360, h/H)` da `ResizeObserver`, dimensioni esplicite del viewport, griglia desktop stage+pannello a destra, rimozione della `@media (max-width: 420px)` su `.cow`: verifica screenshot a tre larghezze finestra (e una finestra bassa) con rapporto 9:16 conservato, nessuna deformazione, nessuno spazio vuoto residuo attorno allo stage scalato
- [x] 1.2 Composizione nello stage (mucca in basso, fumetto in alto): verifica screenshot a viewport mobile e desktop con mucca e fumetto nelle stesse posizioni relative allo stage
- [x] 1.3 Drawer mobile (breakpoint 768px) non modale, aperto di default, chiudibile e riapribile con bottone flottante, aria-expanded/Esc/focus: verifica in viewport mobile (device mode o finestra ridimensionata) che chiusura lasci la scena intera e riapertura preservi lo stato dei controlli
- [x] 1.4 Pannello in basso su mobile verticale (aperto di default, riducibile alla barra delle schede, riaperto da una scheda) e affiancato su mobile orizzontale, al posto del drawer in overlay: verifica a 390×844 (scena e pannello senza sovrapposizione, riduzione e riapertura), 844×390, 667×375 e desktop (affiancati)

## 2. Pannello e realtime

- [x] 2.1 Pannello lista piatta (titolo, fumetto, pensiero/parlato, mucca, copia link, export) con textarea fumetto realtime e rimozione di toggleEdit/output/textarea in scena: verifica nel browser che ogni keystroke aggiorni il fumetto senza bottoni di salvataggio
- [x] 2.2 Limite messaggio: `maxlength` 280 sulla textarea e troncamento a 280 di `msg` al load: verifica con messaggio di 280 caratteri (fumetto e mucca interi nello stage) e link con `msg` di 400 caratteri
- [x] 2.3 Campo titolo con vuoto=nascosto e motto di default: verifica dei tre stati (modificato, vuoto, assente) nella vista

## 3. Export

- [x] 3.1 `toPng` sul wrapper interno non scalato, bottone async on-demand con pixelRatio 2 e disabled durante la generazione: verifica PNG scaricato con finestra ridotta (stage scalato) — dimensioni 720×1280 + banda titolo, nessun effetto del transform, font Coming Soon presente nel titolo e nel fumetto, testo aggiornato all'ultimo keystroke, caso titolo vuoto senza banda

## 4. Stato, documenti e verifica finale

- [x] 4.1 `initialState()` a sorgente unica (URL se c'è almeno un param di stato, altrimenti localStorage), param `title` (assente=default, vuoto=nascosto, omesso se uguale al motto), localStorage esteso: verifica link con title, link con `title=` vuoto, link legacy con titolo vuoto salvato, link con solo `msg` e mucca salvata, ritorno senza param
- [x] 4.2 Persist con localStorage immediato e `replaceState` in debounce ~300 ms, flush prima di copia link: verifica incollando un testo lungo e tenendo premuto un tasto (nessun errore in console) e copia link immediata con messaggio completo
- [x] 4.3 Aggiornare README e contesto AGENTS.md (layout studio, export on-demand, titolo, sorgente dello stato, limite 280): verifica rilettura coerente col comportamento
- [ ] 4.4 `npm run lint` + `npm run build` + smoke browser desktop e mobile dei flussi principali, incluso download dell'export su iOS Safari: verifica comandi exit 0, screenshot dei due layout e PNG scaricato su iOS — download su iOS Safari non verificato: l'utente ha scelto di non testare su iOS (2026-12-09)
