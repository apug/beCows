# scene-objects Specification

## Purpose
Permette di comporre la scena con oggetti scelti da un archivio, mucca compresa,
da trascinare, ruotare, ridimensionare, specchiare e ordinare in profondità, con
mouse e touch, condivisibili via link e inclusi nel PNG esportato.

## Requirements

### Requirement: Tab Oggetti con elenco dei livelli

Il pannello SHALL avere un tab "Oggetti" con un bottone "Aggiungi" e l'elenco degli
oggetti presenti nella scena, mucca compresa. Ogni riga SHALL mostrare miniatura e
nome. L'ordine dell'elenco SHALL essere l'ordine di sovrapposizione nella scena: la
prima riga è l'oggetto più davanti. Ogni riga SHALL offrire due controlli per
spostare l'oggetto di un posto verso il davanti o verso il fondo, un controllo per
specchiarlo orizzontalmente e uno per eliminarlo; l'eliminazione SHALL NOT essere
disponibile per la mucca. I controlli SHALL essere utilizzabili da tastiera e con
nomi accessibili.

#### Scenario: Portare un oggetto dietro la mucca

- **WHEN** la palma è la prima riga, sopra la mucca, e l'utente preme "verso il fondo" sulla palma
- **THEN** la palma passa sotto la mucca nell'elenco e nella scena appare dietro la mucca

#### Scenario: Mucca non eliminabile

- **WHEN** l'utente guarda la riga della mucca nell'elenco
- **THEN** la riga ha i controlli di ordine e specchio ma nessun controllo di eliminazione

#### Scenario: Specchiare

- **WHEN** l'utente preme "specchia" sulla riga del carro armato
- **THEN** il carro armato appare ribaltato orizzontalmente, nella vista e nel PNG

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

### Requirement: Manipolazione diretta nella scena

Toccare o cliccare un oggetto nella scena SHALL selezionarlo e selezionare la sua
riga nell'elenco; toccare la scena fuori dagli oggetti SHALL deselezionare. Al più
un oggetto SHALL essere selezionato. L'oggetto selezionato SHALL mostrare una
cornice con una maniglia d'angolo. Trascinare l'oggetto SHALL spostarlo;
trascinare la maniglia SHALL ruotarlo e ridimensionarlo insieme attorno al suo
centro. Su touch, due dita sull'oggetto selezionato SHALL ridimensionarlo
(avvicinando o allontanando) e ruotarlo (girando). I gesti SHALL funzionare con
mouse, dito e penna, allo stesso modo a ogni fattore di scala dello stage, e SHALL
NOT far scorrere o ingrandire la pagina. Il centro di un oggetto SHALL restare
dentro lo stage.

#### Scenario: Trascinamento col dito

- **WHEN** su un telefono l'utente trascina il disco volante verso l'alto
- **THEN** il disco volante segue il dito e la pagina non scorre

#### Scenario: Rotazione e scala col mouse

- **WHEN** su desktop l'utente trascina la maniglia d'angolo dell'alieno allontanandola dal centro e girandola
- **THEN** l'alieno diventa più grande e ruota seguendo la maniglia

#### Scenario: Pinch

- **WHEN** su touch l'utente allarga e ruota due dita sul fungo atomico selezionato
- **THEN** il fungo cresce e ruota di conseguenza

#### Scenario: Oggetto fuori dallo stage

- **WHEN** l'utente trascina un oggetto oltre il bordo dello stage
- **THEN** il centro dell'oggetto si ferma sul bordo e l'oggetto resta raggiungibile

### Requirement: Controlli dell'oggetto selezionato

Il tab Oggetti SHALL mostrare, per l'oggetto selezionato, un controllo della
dimensione e uno della rotazione da −180° a +180°, sincronizzati con i gesti. La
dimensione SHALL andare dal 20% al 300% della misura di design per gli oggetti e
dal 20% al 150% per la mucca. Con l'oggetto selezionato e il focus nella scena o
nell'elenco, Canc o Backspace SHALL eliminarlo, tranne la mucca.

#### Scenario: Slider e gesto sincronizzati

- **WHEN** l'utente ruota la stella con la maniglia di 45°
- **THEN** il controllo della rotazione mostra 45°

#### Scenario: Ridimensionare la mucca dal pannello

- **WHEN** l'utente seleziona la mucca e porta la dimensione al 50%
- **THEN** la mucca diventa più piccola e il fumetto resta sopra la sua testa

### Requirement: Mucca come oggetto

La mucca (corpo, testa, occhi, cappello e occhiali) SHALL essere un oggetto della
scena, sempre presente esattamente una volta. SHALL essere spostabile, ruotabile,
ridimensionabile, specchiabile e ordinabile come gli altri oggetti, ma SHALL NOT
essere eliminabile. Senza stato salvato la mucca SHALL stare nella posizione e alla
dimensione di oggi: in basso al centro, all'80%, senza rotazione.

#### Scenario: Mucca di default

- **WHEN** l'utente apre l'app senza param di stato né stato salvato
- **THEN** l'elenco contiene solo la mucca, che appare in basso al centro come prima di questa modifica

#### Scenario: Mucca davanti a un ombrellone

- **WHEN** l'utente aggiunge l'ombrellone e lo porta sotto la mucca nell'elenco
- **THEN** la mucca copre l'ombrellone dove si sovrappongono

### Requirement: Fumetto agganciato alla mucca

Il fumetto SHALL essere spostabile trascinandolo nella scena con il dito o con il
mouse; SHALL NOT ruotare, ridimensionarsi o specchiarsi, né con i gesti né con la
mucca, e SHALL stare sempre davanti a tutti gli oggetti. La sua posizione SHALL
essere relativa alla mucca-oggetto: spostando la mucca il fumetto la segue
mantenendo lo stesso scarto. Il fumetto SHALL restare interamente dentro lo stage.
La posizione di default SHALL essere sopra la testa della mucca, come prima di
questo cambiamento.

Il fumetto SHALL avere una freccia che punta alla bocca della mucca, ricalcolata a
ogni spostamento del fumetto o della mucca e a ogni cambio di dimensione,
rotazione, specchio della mucca o rotazione della testa. La freccia SHALL partire
dal lato del fumetto rivolto verso la bocca, con la base lungo quel lato e lontana
dagli angoli, e la punta SHALL fermarsi poco prima della bocca, con una lunghezza
massima. Quando la bocca è dentro il fumetto o subito sotto di esso, la freccia
SHALL NOT essere mostrata.

#### Scenario: Mucca spostata a sinistra

- **WHEN** l'utente trascina la mucca verso sinistra
- **THEN** il fumetto si sposta con lei e la freccia punta ancora alla bocca

#### Scenario: Mucca specchiata

- **WHEN** l'utente specchia la mucca
- **THEN** la mucca appare ribaltata, il testo del fumetto resta leggibile e la freccia punta alla bocca

#### Scenario: Fumetto di lato

- **WHEN** l'utente trascina il fumetto a destra della mucca, all'altezza della testa
- **THEN** la freccia esce dal lato sinistro del fumetto e punta alla bocca

#### Scenario: Testa ruotata

- **WHEN** la testa della mucca è ruotata di 180°
- **THEN** la freccia punta alla bocca, che ora è in alto

#### Scenario: Fumetto sulla bocca

- **WHEN** l'utente trascina il fumetto sopra la bocca della mucca
- **THEN** il fumetto non ha freccia

#### Scenario: Fumetto ai bordi

- **WHEN** l'utente trascina il fumetto oltre il bordo della scena
- **THEN** il fumetto si ferma dentro la scena

### Requirement: Oggetti nel PNG esportato

Il PNG esportato SHALL mostrare tutti gli oggetti con posizione, dimensione,
rotazione, specchio e ordine correnti, identici alla vista. Cornice, maniglie e
qualsiasi altro elemento di selezione SHALL NOT comparire nel PNG.

#### Scenario: Export con oggetto selezionato

- **WHEN** l'alieno grigio è selezionato e l'utente esporta il PNG
- **THEN** il PNG mostra l'alieno senza cornice né maniglia

### Requirement: Oggetti condivisibili via link

Gli oggetti, mucca compresa, SHALL viaggiare nel param URL `obj` e in localStorage,
secondo la regola di sorgente unica dello stato, ordinati dal fondo al davanti,
ciascuno con id, posizione, dimensione, rotazione e specchio. Il param SHALL essere
omesso quando la scena contiene solo la mucca nella posizione di default. Valori non
validi SHALL essere ricondotti ai limiti; un id sconosciuto SHALL essere scartato;
se la mucca manca SHALL essere aggiunta nella posizione di default; oltre 20 oggetti
oltre alla mucca i successivi SHALL essere scartati. Il param `size` dei link
precedenti SHALL valere come dimensione della mucca quando `obj` è assente. Un link
malformato SHALL NOT causare errori visibili.

#### Scenario: Link con oggetti

- **WHEN** un utente apre in una sessione nuova un link con una palma dietro la mucca e un disco volante ruotato e specchiato
- **THEN** la scena mostra gli stessi oggetti nella stessa posizione, rotazione, specchio e ordine

#### Scenario: Link vecchio con dimensione

- **WHEN** un utente apre un link con `?size=50` e senza `obj`
- **THEN** la mucca è al 50%, in basso al centro, e non ci sono altri oggetti

#### Scenario: Id sconosciuto

- **WHEN** un link contiene in `obj` un oggetto con id inesistente
- **THEN** quell'oggetto è ignorato e gli altri sono mostrati normalmente

### Requirement: Sfondi selezionabili con frecce

La scheda Scenografia SHALL offrire la scelta dello sfondo tra: prato, notte
stellata, spiaggia tropicale, surf, tramonto in montagna, Matrix, sott'acqua, baita,
neve, città, villaggio di campagna, Matrix animato, tramite due frecce a scorrimento circolare con
il nome dello sfondo corrente visibile tra le due. Ogni sfondo SHALL essere un
disegno vettoriale, statico salvo Matrix animato (capability `scene-animations`), che riempie lo stage 360×640, identico a ogni render e
nel PNG esportato; i soggetti SHALL stare ai lati o in alto, lasciando visibile la
mucca al centro. Un id sconosciuto o assente SHALL valere come prato (default).

#### Scenario: Sfondo città

- **WHEN** l'utente sceglie lo sfondo "città"
- **THEN** lo stage mostra i palazzi ai lati con le finestre e la strada in basso, e la mucca resta visibile al centro

#### Scenario: Sfondo villaggio di campagna

- **WHEN** l'utente sceglie lo sfondo "villaggio di campagna"
- **THEN** lo stage mostra colline, casette col tetto rosso, una chiesa con campanile e un recinto, e la mucca resta visibile al centro

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?bg=metropoli`
- **THEN** lo sfondo è il prato, senza errori visibili

### Requirement: Posizione del fumetto condivisibile

La posizione del fumetto SHALL viaggiare nel param URL `bubble`, come scarto in
pixel della scena rispetto alla mucca nella forma `dx.dy`, e in localStorage,
secondo la regola di sorgente unica dello stato. Il param SHALL essere omesso
quando il fumetto è nella posizione di default. Un valore non valido SHALL valere
come default; un valore che porterebbe il fumetto fuori dallo stage SHALL essere
limitato. La posizione SHALL essere salvata alla fine del trascinamento.

#### Scenario: Link con fumetto spostato

- **WHEN** un utente apre in una sessione nuova un link con il fumetto spostato a sinistra della mucca
- **THEN** il fumetto è nella stessa posizione e la freccia punta alla bocca

#### Scenario: Link precedente

- **WHEN** un utente apre un link senza `bubble`
- **THEN** il fumetto è sopra la testa della mucca, nella posizione di sempre

#### Scenario: Valore non valido

- **WHEN** un utente apre un link con `?bubble=abc`
- **THEN** il fumetto è nella posizione di default, senza errori visibili
