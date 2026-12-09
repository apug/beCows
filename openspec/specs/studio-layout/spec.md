# studio-layout Specification

## Purpose
Definisce lo studio di composizione di beCows: stage scena con proporzioni 9:16,
pannello di controllo laterale (in basso su mobile verticale), modifica realtime di fumetto e
titolo, ed export PNG on-demand che include il titolo quando visibile.

## Requirements

### Requirement: Stage con proporzioni 9:16

Il sistema SHALL rendere la scena entro uno stage con rapporto d'aspetto 9:16 a
qualunque dimensione del viewport, scalando il contenuto senza deformarlo e senza
upscale oltre la dimensione interna di design.

#### Scenario: Proporzioni conservate al resize

- **WHEN** la finestra viene ridimensionata (desktop largo, desktop stretto, mobile)
- **THEN** lo stage mantiene il rapporto 9:16 e la scena al suo interno non viene deformata né stirata

#### Scenario: Composizione indipendente dal viewport

- **WHEN** la stessa scena viene aperta su viewport mobile stretto e su desktop
- **THEN** mucca e fumetto hanno le stesse dimensioni e posizioni relative allo stage, a meno del fattore di scala complessivo

### Requirement: Messaggio contenuto nello stage

Il messaggio del fumetto SHALL essere limitato a 280 caratteri. Un messaggio più
lungo ricevuto da URL o localStorage SHALL essere troncato a 280 caratteri al
caricamento. Fumetto e mucca SHALL restare interamente dentro lo stage.

#### Scenario: Messaggio al limite

- **WHEN** l'utente scrive un messaggio di 280 caratteri
- **THEN** fumetto e mucca sono interamente visibili dentro lo stage e nel PNG esportato

#### Scenario: Link con messaggio troppo lungo

- **WHEN** un utente apre un link con `msg` di 400 caratteri
- **THEN** il fumetto mostra i primi 280 caratteri e la textarea non accetta altri caratteri

### Requirement: Pannello laterale su desktop

Su viewport desktop il sistema SHALL mostrare il pannello di controllo a destra
dello stage, con i controlli raggruppati in schede e copia link ed export sempre
visibili (vedi la capability `control-panel`).

#### Scenario: Layout desktop

- **WHEN** l'utente apre l'app su viewport desktop
- **THEN** stage a sinistra e pannello a destra sono visibili insieme, senza sovrapposizione

### Requirement: Pannello in basso su mobile verticale

Su viewport sotto il breakpoint mobile in orientamento verticale il pannello SHALL
stare sotto la scena, aperto di default, e la scena SHALL restare interamente
visibile mentre l'utente modifica i controlli. L'utente SHALL poter ridurre il
pannello alla sola barra delle schede, per vedere la scena più grande, e
riaprirlo dallo stesso controllo o toccando una scheda. Riduzione e riapertura
SHALL NOT modificare lo stato della scena.

#### Scenario: Scena visibile durante la modifica

- **WHEN** l'utente su mobile verticale scrive nel fumetto o cambia la testa
- **THEN** la scena è visibile sopra il pannello, senza sovrapposizioni, e mostra la modifica in tempo reale

#### Scenario: Riduci e riapri

- **WHEN** l'utente riduce il pannello e poi tocca una scheda
- **THEN** prima la scena si ingrandisce e restano visibili solo schede, copia link ed export, poi il pannello torna aperto sulla scheda toccata con i controlli nello stato precedente

### Requirement: Mobile orizzontale affiancato

Su viewport sotto il breakpoint mobile in orientamento orizzontale scena e
pannello SHALL stare affiancati come su desktop.

#### Scenario: Telefono ruotato

- **WHEN** l'utente ruota il telefono in orizzontale
- **THEN** scena a sinistra e pannello a destra sono visibili insieme, senza sovrapposizione

### Requirement: Modifica realtime del fumetto

La textarea del fumetto SHALL risiedere nel pannello. Ogni modifica SHALL
aggiornare il fumetto nella scena immediatamente, senza azioni di salvataggio o
toggle di modifica nella scena.

#### Scenario: Keystroke aggiorna la scena

- **WHEN** l'utente digita nel textarea del pannello
- **THEN** il fumetto nella scena mostra il testo aggiornato a ogni keystroke, senza cliccare alcun bottone di salvataggio

### Requirement: Titolo editabile e opzionale

Il pannello SHALL offrire un campo per il titolo, reso sopra lo stage. Titolo
vuoto SHALL nascondere il titolo sia nella vista sia nell'export. In assenza di
titolo salvato o passato via URL il sistema SHALL usare il motto di default
("There's no why, only beCows.").

#### Scenario: Modifica del titolo

- **WHEN** l'utente cambia il testo del titolo nel pannello
- **THEN** il titolo sopra lo stage mostra il nuovo testo in realtime

#### Scenario: Titolo vuoto nascosto

- **WHEN** l'utente svuota il campo titolo
- **THEN** il titolo scompare dalla vista e il wrapper di export contiene solo lo stage

#### Scenario: Titolo di default

- **WHEN** l'utente apre l'app senza titolo salvato né parametro title
- **THEN** il titolo mostra il motto di default

### Requirement: Export PNG on-demand del wrapper

Il bottone di export SHALL generare al click un PNG del wrapper composto da
titolo (se visibile) e stage, alla risoluzione doppia dello stage, e avviarlo in
download. Il PNG SHALL riflettere lo stato corrente al momento del click,
incluso l'ultimo testo digitato.

#### Scenario: Export con titolo

- **WHEN** l'utente preme export con titolo non vuoto e un messaggio nel fumetto
- **THEN** il file scaricato è un PNG che include la banda titolo sopra la scena, con testo del fumetto aggiornato

#### Scenario: Export senza titolo

- **WHEN** l'utente preme export con titolo vuoto
- **THEN** il PNG contiene solo la scena, senza banda titolo né spazio vuoto riservato

#### Scenario: Nessuno stato stale

- **WHEN** l'utente digita un nuovo messaggio e preme export subito dopo
- **THEN** il PNG contiene il nuovo messaggio, non uno precedente

### Requirement: Stato titolo condivisibile e retrocompatibile

Il titolo SHALL viaggiare nel param URL `title` e in localStorage insieme allo
stato esistente. Param `title` assente SHALL significare motto di default;
`title` vuoto SHALL significare titolo nascosto. I link legacy senza `title`
SHALL mostrare il motto di default.

#### Scenario: Link con titolo condiviso

- **WHEN** un utente apre un link con `?title=Muu+personalizzato`
- **THEN** il titolo mostra "Muu personalizzato" senza intervento dell'utente

#### Scenario: Link con titolo vuoto

- **WHEN** un utente apre un link con `?title=`
- **THEN** il titolo è nascosto nella vista e nell'export

#### Scenario: Link legacy

- **WHEN** un utente apre un link con soli msg/style/cow
- **THEN** il titolo mostra il motto di default e msg/style/cow sono ripristinati come prima

#### Scenario: Link legacy con titolo vuoto salvato

- **WHEN** un utente che ha salvato in localStorage un titolo vuoto apre un link con soli msg/style/cow
- **THEN** il titolo mostra il motto di default, non il titolo vuoto salvato

### Requirement: Sorgente unica dello stato iniziale

Se l'URL contiene almeno un param di stato, il sistema SHALL inizializzare lo
stato solo dall'URL, usando il default per ogni param assente. Il sistema SHALL
usare lo stato salvato in localStorage solo quando l'URL non contiene alcun param
di stato. La scrittura dell'URL SHALL NOT generare errori durante la digitazione
continua; il link copiato SHALL riflettere sempre lo stato corrente.

#### Scenario: Link parziale non mescola lo stato salvato

- **WHEN** un utente con una testa da alce salvata apre un link con solo `msg`
- **THEN** il fumetto mostra il messaggio del link e la mucca è quella di default, non quella salvata

#### Scenario: Ritorno senza link

- **WHEN** un utente apre l'app senza param di stato dopo aver modificato messaggio, mucca e titolo
- **THEN** messaggio, mucca e titolo sono quelli salvati in localStorage

#### Scenario: Digitazione rapida e copia link

- **WHEN** l'utente digita o incolla rapidamente un messaggio lungo e preme subito copia link
- **THEN** non compaiono errori in console e il link copiato contiene il messaggio completo
