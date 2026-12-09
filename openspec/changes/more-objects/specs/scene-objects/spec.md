## MODIFIED Requirements

### Requirement: Aggiunta di oggetti da archivio con ricerca

Il bottone "Aggiungi" SHALL aprire una finestra con un campo di ricerca, una fila
di chip delle categorie e la griglia delle miniature degli oggetti dell'archivio.
La ricerca SHALL filtrare mentre si scrive, ignorando maiuscole e accenti, sul nome
dell'oggetto e su sinonimi (per esempio "ufo" trova il disco volante). Le chip
SHALL essere "Tutti" più una per categoria; al più una chip SHALL essere attiva,
"Tutti" all'apertura, e il suo stato SHALL essere esposto alle tecnologie
assistive. Ricerca e chip SHALL combinarsi: la griglia mostra gli oggetti della
categoria attiva che corrispondono alla ricerca. Scegliere una miniatura SHALL
chiudere la finestra e aggiungere l'oggetto al centro della scena, davanti a tutti
gli altri e selezionato. La finestra SHALL chiudersi senza aggiungere nulla con un
controllo di chiusura o con Esc, e il focus SHALL tornare al bottone "Aggiungi". Su
viewport mobile la finestra SHALL occupare tutto lo schermo e le chip SHALL
scorrere in orizzontale invece di andare a capo.

#### Scenario: Ricerca per sinonimo

- **WHEN** l'utente apre la finestra e scrive "ufo"
- **THEN** la griglia mostra il disco volante

#### Scenario: Filtro per categoria

- **WHEN** l'utente attiva la chip "Veicoli"
- **THEN** la griglia mostra solo i veicoli, tra cui la mongolfiera e il veliero

#### Scenario: Categoria e ricerca insieme

- **WHEN** la chip "Veicoli" è attiva e l'utente scrive "barca"
- **THEN** la griglia mostra solo le barche

#### Scenario: Aggiunta

- **WHEN** l'utente sceglie la miniatura della pizza
- **THEN** la finestra si chiude, la pizza compare al centro della scena, selezionata, ed è la prima riga dell'elenco

#### Scenario: Nessun risultato

- **WHEN** l'utente scrive un testo che non corrisponde a nessun oggetto della categoria attiva
- **THEN** la finestra mostra un messaggio di nessun risultato

### Requirement: Archivio iniziale

L'archivio SHALL contenere almeno: cappello da cowboy, corona, cappello da festa,
pizza, ciambella, boccale di birra, cuore, stella, scritta "POW!", scritta
"BOOM!", pesce, pulcino, ombrellone, pallone da spiaggia, palma, occhiali da sole,
fucile, carro armato, fungo atomico, disco volante, alieno verde, alieno grigio,
fulmine stilizzato, fulmine realistico, albero di Natale, pacco regalo, candela, tazza di caffè; pupazzo di neve, pandoro,
panettone, calza della Befana, renna, pallina dell'albero, campanella, fiocco di
neve; secchio del latte, bottiglia di latte, balla di fieno, trattore, formaggio,
forchetta e coltello, hamburger; dado, carte da gioco, carrarmatino rosso,
carrarmatino blu, spada laser, casco da astronauta, bacchetta magica, cappello da
mago, pillola rossa, pillola blu; note musicali, "zZz", punto esclamativo, punto
interrogativo, lampadina, teschio con le ossa, fuoco, nuvola di fumo; utilitaria,
auto da corsa, barca a vela, motoscafo, veliero, aereo di linea, biplano,
elicottero, mongolfiera; più tutti i cappelli, gli occhiali, le corna e gli
accessori al collo disponibili negli slot della mucca. Ogni oggetto SHALL
appartenere a una categoria tra: Natale e inverno, Cibo, Fattoria, Animali e
creature, Spiaggia, Veicoli, Guerra, Giochi e film, Simboli, Meteo, Accessori. Gli oggetti
SHALL essere disegni vettoriali nello stile a cartone della mucca, identici su ogni
dispositivo e nel PNG; i veicoli SHALL NOT riprodurre modelli o marchi
riconoscibili.

#### Scenario: Oggetti richiesti presenti

- **WHEN** l'utente apre la finestra di aggiunta senza scrivere nulla
- **THEN** la griglia mostra tutti gli oggetti dell'archivio, compresi disco volante, mongolfiera e campanaccio

#### Scenario: Accessori come oggetti

- **WHEN** l'utente attiva la chip "Accessori"
- **THEN** la griglia mostra cappelli, occhiali, corna e accessori al collo, tra cui le antenne paraboliche
