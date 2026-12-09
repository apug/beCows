## Why

La scena oggi ha una sola figura, la mucca, ferma in basso al centro, e gli
accessori (cappelli, occhiali, benda) sono legati a teste e occhi specifici, così
non si combinano tra loro. L'utente vuole comporre scene più libere, come con gli
sticker di WhatsApp: scegliere oggetti da un archivio, metterli nella scena e
trascinarli, ruotarli, ridimensionarli e specchiarli col dito o col mouse.

## What Changes

- Nuovo tab **Oggetti** nel pannello: bottone "Aggiungi" che apre una finestra con
  ricerca e anteprima a griglia dell'archivio, ed elenco degli oggetti in scena.
  L'ordine dell'elenco è l'ordine di sovrapposizione (in alto = davanti), cambiabile
  con frecce su/giù; da ogni riga si specchia e si elimina.
- Oggetti manipolabili direttamente nello stage: trascinamento, rotazione e
  ridimensionamento con una maniglia d'angolo (mouse e touch) e con pinch a due
  dita su touch; selezione singola con cornice, esclusa dal PNG. Per l'oggetto
  selezionato il tab offre anche dimensione e rotazione con slider.
- **La mucca diventa un oggetto** (corpo, testa e occhi insieme): sta nell'elenco,
  si sposta, ruota, scala e specchia, ma non si elimina. Il fumetto resta agganciato
  sopra la mucca: la segue ma non ruota, non scala, non si specchia ed è sempre
  davanti a tutto. **BREAKING** (UI): lo slider "Dimensione mucca" lascia la scheda
  Mucca e diventa la dimensione dell'oggetto selezionato; il param `size` resta
  valido come scala della mucca.
- Archivio iniziale di oggetti SVG nello stile della mucca: cappelli (cowboy,
  corona, festa), cibo (pizza, ciambella, birra), simboli (cuore, stella, "POW!",
  "BOOM!"), animali (pesce, pulcino), spiaggia (ombrellone, pallone, palma),
  occhiali da sole, fucile, carro armato, fungo atomico, disco volante, alieno
  verde, alieno grigio, più tutti i cappelli e gli occhiali degli slot della mucca.
- Nuovi slot **Cappello** e **Occhiali** nella scheda Mucca, che ruotano con la
  testa e si combinano con qualsiasi testa e occhi. **BREAKING** (catalogo): spariscono
  le teste cappellino da baseball, elmo vichingo e pirata e gli occhi occhiali
  Matrix, occhiali da sole, aviatore a specchio, occhialini da vampiro e benda da
  pirata, che diventano cappelli e occhiali; i link vecchi restano validi tramite
  alias.
- Lenti degli occhiali con colore e opacità configurabili; la configurazione di
  occhiali e alone si apre da un bottone con l'ingranaggio, in un popover dentro il
  pannello che non copre mai la scena.
- Stato condivisibile: oggetti nel param `obj` (ordinato dal fondo al davanti), più
  `hat`, `glasses`, `lenscolor`, `lensalpha`, tutti anche in localStorage secondo la
  regola di sorgente unica.
- Non-goal: colore per singolo oggetto, gruppi o oggetti agganciati ad altri
  oggetti (a parte il fumetto alla mucca), upload di immagini proprie, emoji di
  sistema o set esterni, annulla/ripeti, trascinamento del fumetto.

## Capabilities

### New Capabilities

- `scene-objects`: archivio di oggetti, tab Oggetti con aggiunta, elenco ordinato
  come livelli, specchia ed elimina; manipolazione diretta con mouse e touch;
  mucca come oggetto non eliminabile; param `obj`; export senza elementi di
  selezione.

### Modified Capabilities

- `cow-customization`: catalogo teste e occhi ridotto, nuovi slot Cappello e
  Occhiali con lenti configurabili, alone e lenti configurati da popover, mucca non
  più ancorata ma posizionata come oggetto, dimensione spostata nel tab Oggetti,
  fumetto che segue la mucca-oggetto, nuovi param e alias per i link vecchi.
  Nota: le requirement di `cow-customization` vivono ancora nel change
  `cow-customization` non archiviato, che va archiviato prima di questo.

## Impact

- `src/App.vue`: nuovo tab e finestra di aggiunta, livello oggetti nello stage con
  gesti (Pointer Events), popover nel pannello, stato e param nuovi, calcolo del
  fumetto dalla posizione della mucca, deselezione prima dell'export.
- `src/cow.js`: cappelli e occhiali estratti in cataloghi a parte, alias per teste e
  occhi rimossi, lenti con colore e opacità, mucca resa senza ancoraggio CSS.
- Nuovo `src/objects.js` (catalogo e validazione del param `obj`) e nuovo self-check
  in `scripts/`, eseguito da `npm test`.
- Nessuna nuova dipendenza.
