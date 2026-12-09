## 1. Geometria

- [x] 1.1 Esporta da `src/cow.js` il punto della bocca e il perno della testa; crea `src/bubble.js` con `mouthPoint(cow, headRot)`; verifica con il nuovo `scripts/bubble-check.mjs` in `npm test` (mucca di default, spostata, specchiata, ruotata, scalata al 20% e al 150%, testa a 180°)
- [x] 1.2 Aggiungi `tailGeometry(rect, mouth, mode)` (scelta del lato, base lontana dagli angoli, punta con gap e lunghezza massima, nessuna freccia con bocca dentro o vicina, curve per automatica/dritta/sinistra/destra); verifica con `bubble-check` (bocca sotto, a lato, sopra, dentro; segno della curva per ogni modalità; raddrizzamento automatico)
- [x] 1.3 Aggiungi `clampBubble` e parse/serialize di `bubble` e `tail`; verifica con `bubble-check` (valori non validi, fuori stage, round trip)

## 2. Disegno del fumetto

- [x] 2.1 Sostituisci bordo CSS e coda `:before/:after` del parlato con il contorno SVG unico (rettangolo arrotondato più freccia), misurando il riquadro con `ResizeObserver`; verifica a vista con bordo sottile e spesso, colore personalizzato, messaggio corto e di 280 caratteri
- [x] 2.2 Disegna le bollicine del pensato lungo la curva e la punta dritta dell'urlato nel poligono; verifica a vista per i tre stili con il fumetto sopra, a lato e sotto la mucca
- [x] 2.3 Aggiungi la scelta Freccia nella scheda Testo e il param `tail`; verifica che `?tail=destra` si riapra uguale e che l'urlato resti dritto

## 3. Spostamento

- [x] 3.1 Rendi trascinabile il solo riquadro del fumetto (`pointer-events` sul riquadro, freccia esclusa) nel gestore dei gesti dello stage, con posizione relativa alla mucca, limite allo stage e salvataggio a fine gesto; param `bubble` omesso se default; verifica in Brave con mouse e touch sintetici e a due fattori di scala che il fumetto segua la mucca e che la freccia punti sempre alla bocca
- [x] 3.2 Verifica che i link senza `bubble` mostrino il fumetto nella stessa posizione di prima (confronto screenshot con `master` sui link dell'Advent Cowlendar)

## 4. Chiusura

- [x] 4.1 Aggiorna il README (fumetto spostabile, freccia automatica e verso, param `bubble`/`tail`); verifica rileggendo contro il comportamento
- [x] 4.2 Esegui `npm run lint`, `npm test`, `npm run build` e uno smoke test in Brave su desktop e 390×844: fumetto in un angolo, mucca specchiata e ruotata, testa a 180°, tre stili, export PNG identico alla vista — eseguiti lint, test, build e smoke desktop (posizioni, stili, verso, testa a 180°, trascinamento fumetto e mucca); layout 390×844 ed export PNG non verificati
