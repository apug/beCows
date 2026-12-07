## Purpose

Definisce la mucca personalizzabile di beCows: parti separate (corpo, collo,
testa, occhi), teste e occhi selezionabili, rotazione della testa e colore
indipendente, condivisibili via link e inclusi nel PNG esportato.

## ADDED Requirements

### Requirement: Mucca composta a livelli

Il sistema SHALL rendere la mucca come quattro livelli sovrapposti in quest'ordine,
dal fondo: corpo, collo, testa, occhi. La mucca SHALL restare ancorata in basso al
centro dello stage e SHALL apparire nitida a ogni fattore di scala dello stage.

#### Scenario: Mucca di default

- **WHEN** l'utente apre l'app senza param di stato né stato salvato
- **THEN** lo stage mostra la mucca con testa classica, occhi classici, rotazione 0° e colore Classica, ancorata in basso al centro

### Requirement: Teste selezionabili

Il pannello SHALL offrire la scelta della testa tra: classica, lingua fuori, corna
da alce, cappellino da baseball, elmo vichingo, hawaiana. Ogni testa SHALL portare
con sé i propri accessori. Una testa con una parte sul collo (la collana
hawaiana) SHALL mostrare quella parte sul livello collo.

#### Scenario: Cambio testa

- **WHEN** l'utente seleziona la testa "elmo vichingo"
- **THEN** la mucca mostra l'elmo vichingo al posto delle corna, e occhi, colore e rotazione restano invariati

#### Scenario: Testa hawaiana

- **WHEN** l'utente seleziona la testa hawaiana
- **THEN** la mucca mostra il fiore all'orecchio sulla testa e la collana di fiori attorno al collo

### Requirement: Occhi selezionabili con frecce

Il pannello SHALL offrire la scelta degli occhi tra: classici, sorpresi, assonnati,
strabici, arrabbiati, a cuore, tramite due frecce (precedente e successivo) con il
nome degli occhi correnti visibile tra le due. Lo scorrimento SHALL essere
circolare. Gli occhi SHALL essere indipendenti dalla testa.

#### Scenario: Freccia successivo

- **WHEN** gli occhi correnti sono "classici" e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "sorpresi" e il nome visibile diventa "sorpresi"

#### Scenario: Scorrimento circolare

- **WHEN** gli occhi correnti sono "a cuore" (ultimi della lista) e l'utente preme la freccia successivo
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

### Requirement: Colore indipendente

La scelta del colore della mucca (Classica, Bruna, Rosa) SHALL applicarsi
all'intera mucca e SHALL essere indipendente da testa, occhi e rotazione.

#### Scenario: Colore con testa personalizzata

- **WHEN** l'utente sceglie il colore Bruna con la testa da alce
- **THEN** la mucca è bruna e mostra le corna da alce; cambiando testa il colore resta Bruna

### Requirement: Stato della mucca condivisibile e retrocompatibile

Testa, occhi e rotazione SHALL viaggiare nei param URL `head`, `eyes` e `rot` e in
localStorage, come param di stato della regola di sorgente unica. Il param `cow`
SHALL continuare a indicare il colore. Un param assente, un id sconosciuto o una
rotazione non numerica SHALL valere come default (testa classica, occhi classici,
0°); una rotazione fuori intervallo SHALL essere limitata a −180°..+180°. I valori
di default SHALL NOT comparire nell'URL.

#### Scenario: Link con mucca personalizzata

- **WHEN** un utente apre in una sessione nuova un link con `?head=hawaii&eyes=cuori&rot=-30&cow=cow-pink`
- **THEN** la mucca è rosa, con testa hawaiana, occhi a cuore e testa ruotata di −30°

#### Scenario: Link legacy

- **WHEN** un utente apre un link con soli `msg`, `style`, `cow`
- **THEN** la mucca ha il colore indicato da `cow`, testa classica, occhi classici e rotazione 0°

#### Scenario: Valori non validi nel link

- **WHEN** un utente apre un link con `?head=drago&eyes=laser&rot=999`
- **THEN** la mucca ha testa classica, occhi classici e rotazione 180°, senza errori visibili

### Requirement: Export della mucca personalizzata

Il PNG esportato SHALL mostrare la mucca con testa, occhi, rotazione e colore
correnti, identica alla vista.

#### Scenario: Export di una mucca personalizzata

- **WHEN** l'utente esporta con testa vichinga, occhi arrabbiati, rotazione 20° e colore Bruna
- **THEN** il PNG scaricato mostra la mucca bruna con elmo vichingo, occhi arrabbiati e testa ruotata come nella vista
