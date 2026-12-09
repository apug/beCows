## Why

L'archivio ha una trentina di oggetti e l'Advent Cowlendar ne consuma uno o due al
giorno: servono oggetti per l'inverno, per le battute "COW", per giochi e film,
simboli da fumetto e veicoli. Corna e collana sono ancora incollate a teste
specifiche (alce, hawaiana), come lo erano cappelli e occhiali prima di
`scene-objects`, quindi non si combinano con le altre teste. Con quattro slot di
accessori la scheda Mucca si allunga e va raccolta.

## What Changes

- Nuovo slot **Corna**, dietro la testa e ruotato con lei: "classiche" (le corna
  proprie di ogni testa, default), nessuna, alce, renna, ariete, unicorno, diavolo,
  triceratopo, e corna assurde: antenne paraboliche, antenne TV con le palline,
  antenne da insetto, candeline accese, carote, banane, forchette, lampadine, coni
  gelato. **BREAKING** (catalogo): sparisce la testa "corna da alce"; il link
  `head=alce` vale come testa classica con corna da alce.
- Nuovo slot **Collo**, sul livello collo (non ruota con la testa): nessuno,
  hawaiana (collana di fiori più il fiore all'orecchio, che sta sulla testa e ruota
  con lei), sciarpa, campanaccio, papillon, cravatta, collare con borchie, catena
  d'oro. **BREAKING** (catalogo): sparisce la testa "hawaiana"; il link
  `head=hawaii` vale come testa classica con collo hawaiano, identica a prima.
- Nella scheda Mucca, cappello, occhiali (con l'ingranaggio delle lenti), corna e
  collo stanno in un gruppo **Accessori** richiudibile, chiuso di default, con un
  riepilogo degli accessori attivi.
- Circa 40 oggetti nuovi nell'archivio:
  - inverno e Natale: pupazzo di neve, pandoro, panettone, calza della Befana,
    renna, pallina dell'albero, campanella, fiocco di neve;
  - fattoria e "COW": secchio del latte, bottiglia di latte, balla di fieno,
    trattore, formaggio, forchetta e coltello, hamburger;
  - giochi e film: dado, carte da gioco, carrarmatino rosso, carrarmatino blu,
    spada laser, casco da astronauta, bacchetta magica, cappello da mago, pillola
    rossa, pillola blu;
  - simboli: note musicali, "zZz", punto esclamativo, punto interrogativo,
    lampadina, teschio con le ossa, fuoco, nuvola di fumo;
  - veicoli: utilitaria, auto da corsa, barca a vela, motoscafo, veliero, aereo di
    linea, biplano, elicottero, mongolfiera (disegni generici, senza modelli o
    marchi riconoscibili);
  - più tutte le corna e tutti i colli degli slot, come già cappelli e occhiali.
- Nella finestra "Aggiungi", **chip delle categorie** sopra la griglia, combinate
  con la ricerca.
- Nuovi param URL `horns` e `neck`, omessi se di default.
- Nuove voci richieste in corso d'opera: testa "elmo e maschera di Darth Vader"
  (elmo nero con falde, maschera con lenti e presa d'aria; niente corna proprie),
  occhi "chiusi" e "occhiolino" nello slot Occhi.

Fuori scope: il cartello con testo libero (un testo per oggetto nel link è una
funzione a sé), le animazioni.

## Capabilities

### New Capabilities

(nessuna)

### Modified Capabilities

- `cow-customization`: livelli della mucca con corna e collo; teste senza alce e
  hawaiana; slot Corna e Collo; gruppo Accessori; nuovi param e alias nello stato
  condivisibile; export.
- `scene-objects`: archivio ampliato con categorie; chip delle categorie nella
  finestra di aggiunta.

## Impact

- `src/cow.js`: HORNS tolte dalle teste (ogni testa dichiara le sue corna
  classiche), nuovi cataloghi HORNS e NECKS, `cowSvg` con i due livelli, alias e
  validatori.
- `src/objects.js`: nuovi disegni, campo categoria, corna e colli come oggetti.
- `src/App.vue`: param `horns`/`neck`, gruppo Accessori, chip nella finestra.
- `scripts/cow-check.mjs`, `scripts/objects-check.mjs`: nuovi casi.
- README.
- Nessuna dipendenza nuova.
