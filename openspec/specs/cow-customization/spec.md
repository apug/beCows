# cow-customization Specification

## Purpose
Definisce la mucca personalizzabile di beCows: parti separate (corpo, collo,
testa, occhi), teste e occhi selezionabili e rotazione della testa,
condivisibili via link e inclusi nel PNG esportato.

## Requirements

### Requirement: Mucca composta a livelli

Il sistema SHALL rendere la mucca come quattro livelli sovrapposti in quest'ordine,
dal fondo: corpo, collo, testa, occhi. La mucca SHALL restare ancorata in basso al
centro dello stage e SHALL apparire nitida a ogni fattore di scala dello stage.

#### Scenario: Mucca di default

- **WHEN** l'utente apre l'app senza param di stato né stato salvato
- **THEN** lo stage mostra la mucca con testa classica, occhi classici, rotazione 0°, ancorata in basso al centro

### Requirement: Corpi selezionabili con frecce

Il pannello SHALL offrire, sopra la testa, la scelta del corpo tra: classico,
scheletro (colonna, costole, bacino e zampe in osso), zombie (pelle verdastra,
cuciture e una ferita con le costole), pirata (zampa destra sostituita da una
gamba di legno), tramite due frecce con il nome del corpo corrente visibile tra
le due. Lo scorrimento SHALL essere circolare. Il corpo SHALL essere indipendente
da testa e occhi.

#### Scenario: Mucca pirata completa

- **WHEN** l'utente sceglie corpo pirata, testa pirata e occhi "benda da pirata"
- **THEN** la mucca ha la gamba di legno, il tricorno e la benda su un occhio

#### Scenario: Corpo indipendente

- **WHEN** l'utente sceglie il corpo scheletro e poi cambia testa
- **THEN** il corpo resta lo scheletro

### Requirement: Teste selezionabili con frecce

Il pannello SHALL offrire la scelta della testa tra: classica, originale (la testa
della mucca precedente), lingua fuori, corna
da alce, cappellino da baseball, elmo vichingo, hawaiana, cyborg (pelle strappata che
mostra il metallo), criniera da leone, teschio, zombie, pirata (tricorno e
orecchino), tramite due frecce (precedente e
successiva) con il nome della testa corrente visibile tra le due. Lo scorrimento
SHALL essere circolare. Ogni testa SHALL portare
con sé i propri accessori. Una testa con una parte sul collo (la collana
hawaiana) SHALL mostrare quella parte sul livello collo.

#### Scenario: Cambio testa

- **WHEN** l'utente scorre fino alla testa "elmo vichingo"
- **THEN** la mucca mostra l'elmo vichingo al posto delle corna, e occhi e rotazione restano invariati

#### Scenario: Testa e occhi cyborg

- **WHEN** l'utente seleziona la testa cyborg e gli occhi cyborg
- **THEN** la testa mostra abrasioni con il metallo visibile, un occhio è normale e l'altro è una luce rossa

#### Scenario: Testa hawaiana

- **WHEN** l'utente seleziona la testa hawaiana
- **THEN** la mucca mostra il fiore all'orecchio sulla testa e la collana di fiori attorno al collo

### Requirement: Occhi selezionabili con frecce

Il pannello SHALL offrire la scelta degli occhi tra: classici, sorpresi, assonnati,
strabici, arrabbiati, a cuore, occhiali da sole stile Matrix, cyborg (un occhio
normale e l'altro una luce rossa in un'orbita metallica), occhiali da sole neri,
occhiali da aviatore a specchio, occhialini tondi da vampiro con lenti blu, orbite vuote, zombie, benda da pirata,
tramite due frecce (precedente e successivo) con il
nome degli occhi correnti visibile tra le due. Lo scorrimento SHALL essere
circolare. Gli occhi SHALL essere indipendenti dalla testa.

#### Scenario: Freccia successivo

- **WHEN** gli occhi correnti sono "classici" e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "sorpresi" e il nome visibile diventa "sorpresi"

#### Scenario: Scorrimento circolare

- **WHEN** gli occhi correnti sono "benda da pirata" (ultimi della lista) e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "classici" (primi della lista)

#### Scenario: Occhi su ogni testa

- **WHEN** l'utente sceglie gli occhi "a cuore" e poi cambia testa
- **THEN** la nuova testa mostra gli occhi "a cuore"

### Requirement: Rotazione della testa

Il pannello SHALL offrire un controllo della rotazione della testa da −180° a
+180°. La rotazione SHALL applicarsi a testa e occhi attorno al centro della
testa; corpo e collo SHALL restare fermi.

#### Scenario: Testa inclinata

- **WHEN** l'utente imposta la rotazione a −30°
- **THEN** testa, accessori della testa e occhi appaiono ruotati di 30° in senso antiorario, mentre corpo e collana restano fermi

#### Scenario: Testa capovolta

- **WHEN** l'utente imposta la rotazione a 180°
- **THEN** la testa appare capovolta e resta sopra il corpo, senza uscire dallo stage

### Requirement: Dimensione della mucca

Il pannello SHALL offrire un controllo della dimensione della mucca dal 20% al
100%, con default 80% (la misura di design). La mucca SHALL restare ancorata in
basso al centro dello stage a ogni dimensione. La dimensione SHALL viaggiare nel
param URL `size` (omesso se di default) e in localStorage; un valore non numerico
SHALL valere 80%, uno fuori intervallo SHALL essere limitato a 20..100.

#### Scenario: Mucca ingrandita

- **WHEN** l'utente imposta la dimensione al 100%
- **THEN** la mucca è 1,25 volte quella di default, centrata e appoggiata in basso, anche nel PNG esportato

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?size=999`
- **THEN** la mucca è al 100%, senza errori visibili

### Requirement: Fumetto attaccato alla mucca

Il fumetto SHALL stare subito sopra la testa della mucca, con la coda verso di
essa, e SHALL seguirla al variare della dimensione. Il fumetto SHALL restare
dentro lo stage: se non c'è spazio sopra la testa, si ferma in alto e copre in
parte la mucca.

#### Scenario: Mucca rimpicciolita

- **WHEN** l'utente porta la dimensione dall'80% al 20%
- **THEN** il fumetto scende insieme alla testa

#### Scenario: Testo lungo e mucca grande

- **WHEN** il messaggio è di 280 caratteri e la dimensione è 100%
- **THEN** il fumetto è interamente visibile nello stage

### Requirement: Testo del fumetto

Il pannello SHALL offrire un controllo della dimensione del testo del fumetto dal
50% al 200% (default 100%), applicato sopra l'adattamento automatico alla
lunghezza. Il valore SHALL viaggiare nel param URL `textsize` (omesso se di
default) e in localStorage, con valori non validi ricondotti al default o ai
limiti. Tutto il testo del fumetto SHALL essere in grassetto; le sottostringhe
"cow" e "cows" SHALL essere in rosso.

#### Scenario: Testo ingrandito

- **WHEN** l'utente imposta il testo al 150%
- **THEN** il testo del fumetto cresce e il fumetto resta attaccato alla mucca

#### Scenario: Parole cow

- **WHEN** il messaggio è "Holy cow, two Cows"
- **THEN** tutto il testo è in grassetto e solo "cow" e "Cows" sono in rosso

### Requirement: Alone configurabile

La sezione mucca del pannello SHALL permettere di regolare l'alone attorno alla
sagoma della mucca: spessore da 0 a 10 (0 = nessun alone), colore e sfocatura da
0 a 10. Lo spessore SHALL essere automatico di default: alone acceso sugli sfondi
scuri e spento sugli altri; un controllo SHALL riportarlo ad automatico. L'alone
SHALL comparire anche nel PNG esportato. I valori SHALL viaggiare nei param URL
`halo`, `halocolor` e `haloblur` (omessi se di default: automatico, bianco, 3) e
in localStorage; valori non validi SHALL valere come default e il colore SHALL
essere accettato solo nella forma `#rrggbb`.

#### Scenario: Alone rosso sul prato

- **WHEN** lo sfondo è il prato e l'utente sceglie spessore 6, colore rosso e sfocatura 0
- **THEN** la mucca ha un contorno rosso netto, nella vista e nel PNG

#### Scenario: Ritorno ad automatico

- **WHEN** l'utente preme "auto" sullo spessore e lo sfondo è la notte stellata
- **THEN** la mucca ha l'alone di default; passando al prato l'alone sparisce

### Requirement: Stile del balloon

Il campo di testo SHALL chiamarsi "Balloon". Il pannello SHALL offrire lo stile
parlato, pensato o urlato con due frecce a scorrimento circolare. L'urlato SHALL
avere contorno frastagliato, coda verso la mucca, testo maiuscolo e, fino a 60 caratteri, più grande. Lo stile SHALL
viaggiare nel param `style` (omesso se parlato) e in localStorage; un valore
sconosciuto SHALL valere come parlato.

#### Scenario: Link urlato

- **WHEN** un utente apre un link con `?style=shout&msg=muu`
- **THEN** il balloon è frastagliato e mostra "MUU", nella vista e nel PNG

#### Scenario: Scorrimento circolare

- **WHEN** lo stile è parlato e l'utente preme la freccia precedente
- **THEN** lo stile diventa urlato

### Requirement: Stato della mucca condivisibile e retrocompatibile

Corpo, testa, occhi e rotazione SHALL viaggiare nei param URL `body`, `head`, `eyes` e `rot` e in
localStorage, come param di stato della regola di sorgente unica. Il param `cow`
(ex colore) SHALL essere ignorato. Un param assente, un id sconosciuto o una
rotazione non numerica SHALL valere come default (corpo classico, testa classica,
occhi classici, 0°); una rotazione fuori intervallo SHALL essere limitata a −180°..+180°. I valori
di default SHALL NOT comparire nell'URL.

#### Scenario: Link con mucca personalizzata

- **WHEN** un utente apre in una sessione nuova un link con `?head=hawaii&eyes=cuori&rot=-30`
- **THEN** la mucca ha testa hawaiana, occhi a cuore e testa ruotata di −30°

#### Scenario: Link legacy

- **WHEN** un utente apre un link con soli `msg`, `style`, `cow`
- **THEN** `cow` è ignorato e la mucca ha testa classica, occhi classici e rotazione 0°

#### Scenario: Valori non validi nel link

- **WHEN** un utente apre un link con `?head=drago&eyes=laser&rot=999`
- **THEN** la mucca ha testa classica, occhi classici e rotazione 180°, senza errori visibili

### Requirement: Export della mucca personalizzata

Il PNG esportato SHALL mostrare la mucca con testa, occhi e rotazione
correnti, identica alla vista.

#### Scenario: Export di una mucca personalizzata

- **WHEN** l'utente esporta con testa vichinga, occhi arrabbiati, e rotazione 20°
- **THEN** il PNG scaricato mostra la mucca con elmo vichingo, occhi arrabbiati e testa ruotata come nella vista
