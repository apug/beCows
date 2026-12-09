## 1. Cappelli, occhiali e lenti nella mucca

- [x] 1.1 Cataloghi `HATS` (baseball, vichingo, tricorno con orecchino, cowboy, corona, festa) e `GLASSES` (matrix, sole, aviatore, vampiro, benda) in `src/cow.js`, resi nel gruppo ruotato sopra gli occhi; occhiali ridisegnati senza il bianco degli occhi; teste `baseball`, `vichingo`, `pirata` e occhi `matrix`, `sole`, `aviatore`, `vampiro`, `pirata` rimossi: verifica self-check (id unici, `cowSvg` valido per ogni combinazione di testa, occhi, cappello e occhiali) e screenshot di teschio + tricorno + aviatore e di cowboy con testa ruotata di 30°
- [x] 1.2 Lenti con colore e opacità (default per occhiale, `null` = default, reset al cambio occhiale; specchio e codice Matrix conservati): verifica self-check sui default e screenshot degli occhialini da vampiro con lenti rosse al 40% e degli occhiali da sole a 100%
- [x] 1.3 Alias nei validatori (`head` baseball/vichingo/pirata → classica + cappello; `eyes` matrix/sole/aviatore/vampiro/pirata → classici + occhiali; `hat`/`glasses` espliciti prevalgono) e param `hat`, `glasses`, `lenscolor` (`#rrggbb`), `lensalpha` (0..100) in URL e localStorage: verifica self-check sugli alias e sui valori non validi, link `?head=vichingo&eyes=aviatore` e `?head=drago&eyes=laser&hat=razzo&rot=999`

## 2. Popover a ingranaggio

- [x] 2.1 Slot Cappello e Occhiali con frecce nella scheda Mucca, bottone a ingranaggio accanto agli Occhiali (disattivato con benda o senza occhiali) che apre il popover delle lenti; riga "Alone" con ingranaggio che apre il popover dell'alone al posto dei tre controlli fissi: verifica nel browser di apertura, chiusura con bottone, Esc e clic fuori, un solo popover aperto, focus al primo controllo e ritorno al bottone, `aria-expanded`
- [x] 2.2 Popover contenuto nel pannello: verifica screenshot a 390×844 (scena interamente visibile con popover aperto) e a 1200×800

## 3. Catalogo oggetti

- [x] 3.1 `src/objects.js` con i 22 oggetti del primo lotto (id, nome, sinonimi, SVG con `viewBox` ritagliato, larghezza di design) più cappelli e occhiali importati da `cow.js`, e funzione di ricerca normalizzata: verifica nuovo self-check `scripts/objects-check.mjs` in `npm test` (id unici, SVG validi senza `undefined`/`NaN`, "ufo" trova il disco volante, "PIZZA" e "pìzza" trovano la pizza)
- [x] 3.2 Parsing e serializzazione del param `obj` (formato `id.x.y.s.r.f~…`, limiti, id sconosciuti scartati, mucca aggiunta se manca, massimo 20 oggetti oltre la mucca, `size` come dimensione della mucca se `obj` manca): verifica self-check con andata e ritorno, segmenti malformati, 25 oggetti, `size=50` e `size=999`

## 4. Oggetti nello stage

- [x] 4.1 Stato `objects` nella sorgente unica (URL e localStorage, `obj` omesso se solo mucca di default) e livello `.objects` nello stage con trasformazione per oggetto; la mucca diventa la voce `mucca`, non più ancorata in CSS: verifica che senza stato la scena sia identica a prima (screenshot confronto) e che un link con palma dietro la mucca e disco volante ruotato e specchiato si riapra uguale
- [x] 4.2 Fumetto agganciato alla mucca-oggetto (posizione da `x` e cima della mucca, limitato nello stage, coda che punta alla mucca, sempre davanti, nessuna rotazione, scala o specchio ereditati): verifica screenshot con mucca a sinistra, mucca specchiata, mucca al 20% e al 150% con messaggio di 280 caratteri
- [x] 4.3 Selezione e gesti con Pointer Events (trascinamento, maniglia d'angolo per rotazione e scala, pinch a due dita, centro limitato allo stage, `touch-action: none`, conversione con la scala `k`, persistenza solo al `pointerup`): verifica nel browser con mouse a 1200×800 e con emulazione touch a 390×844, a due fattori di scala dello stage diversi
- [x] 4.4 Export senza cornice e maniglia (`filter` di `toPng`): verifica PNG intercettato con un oggetto selezionato, ruotato e specchiato, identico alla vista

## 5. Tab Oggetti

- [x] 5.1 Tab "Oggetti" con elenco dei livelli (prima riga = davanti), bottoni su/giù, specchia ed elimina (mai per la mucca), selezione sincronizzata con la scena, Canc/Backspace per eliminare: verifica nel browser di ordine palma sotto/sopra la mucca e uso solo da tastiera
- [x] 5.2 Slider dimensione e rotazione dell'oggetto selezionato (oggetti 20..300%, mucca 20..150%) sincronizzati con i gesti; slider "Dimensione mucca" rimosso dalla scheda Mucca: verifica rotazione di 45° con la maniglia letta sullo slider e mucca al 50% dallo slider
- [x] 5.3 Finestra "Aggiungi" con `<dialog>`: ricerca, griglia di miniature, messaggio di nessun risultato, aggiunta al centro davanti e selezionata, chiusura con Esc e ritorno del focus, tutto schermo sotto 768px: verifica nel browser a 1200×800 e 390×844

## 6. Documenti e verifica finale

- [x] 6.1 README (oggetti, slot cappello e occhiali, lenti, popover, nuovi param): verifica rilettura coerente col comportamento. AGENTS.md non toccato: le istruzioni dell'utente vietano di modificare i file di istruzioni per agenti; il contesto andrà aggiornato a mano con `src/objects.js`
- [x] 6.2 `npm run lint`, `npm test`, `npm run build` e smoke nel browser desktop e mobile di una scena con almeno cinque oggetti, mucca specchiata in mezzo e PNG esportato: verifica comandi con exit 0 e screenshot
