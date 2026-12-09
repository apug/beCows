# cow-customization Specification

## Purpose
Definisce la mucca personalizzabile di beCows: parti separate (corpo, collo,
testa, occhi), teste e occhi selezionabili e rotazione della testa,
condivisibili via link e inclusi nel PNG esportato.

## Requirements

### Requirement: Mucca composta a livelli

Il sistema SHALL rendere la mucca come livelli sovrapposti in quest'ordine, dal
fondo: corpo, collo, testa, occhi, occhiali, cappello. La mucca SHALL essere un
oggetto della scena (vedi la capability `scene-objects`): posizione, dimensione,
rotazione, specchio e ordine di sovrapposizione SHALL venire dall'oggetto mucca. La
mucca SHALL apparire nitida a ogni fattore di scala dello stage.

#### Scenario: Mucca di default

- **WHEN** l'utente apre l'app senza param di stato né stato salvato
- **THEN** lo stage mostra la mucca con corpo classico, testa classica, occhi classici, senza cappello né occhiali, rotazione della testa 0°, in basso al centro

### Requirement: Corpi selezionabili con frecce

Il pannello SHALL offrire, sopra la testa, la scelta del corpo tra: classico,
scheletro (colonna, costole, bacino e zampe in osso), zombie (pelle verdastra,
cuciture e una ferita con le costole), pirata (zampa destra sostituita da una
gamba di legno), tramite due frecce con il nome del corpo corrente visibile tra
le due. Lo scorrimento SHALL essere circolare. Il corpo SHALL essere indipendente
da testa, occhi, cappello e occhiali.

#### Scenario: Mucca pirata completa

- **WHEN** l'utente sceglie corpo pirata, cappello tricorno e occhiali "benda da pirata"
- **THEN** la mucca ha la gamba di legno, il tricorno e la benda su un occhio

#### Scenario: Corpo indipendente

- **WHEN** l'utente sceglie il corpo scheletro e poi cambia testa
- **THEN** il corpo resta lo scheletro

### Requirement: Teste selezionabili con frecce

Il pannello SHALL offrire la scelta della testa tra: classica, originale (la testa
della mucca precedente), lingua fuori, corna da alce, hawaiana, cyborg (pelle
strappata che mostra il metallo), criniera da leone, teschio, zombie, tramite due
frecce (precedente e successiva) con il nome della testa corrente visibile tra le
due. Lo scorrimento SHALL essere circolare. Una testa con una parte sul collo (la
collana hawaiana) SHALL mostrare quella parte sul livello collo. Cappelli e occhiali
SHALL NOT far parte delle teste: si scelgono negli slot dedicati.

#### Scenario: Cambio testa

- **WHEN** l'utente scorre fino alla testa "corna da alce"
- **THEN** la mucca mostra le corna da alce, e occhi, cappello, occhiali e rotazione restano invariati

#### Scenario: Testa e occhi cyborg

- **WHEN** l'utente seleziona la testa cyborg e gli occhi cyborg
- **THEN** la testa mostra abrasioni con il metallo visibile, un occhio è normale e l'altro è una luce rossa

#### Scenario: Testa hawaiana

- **WHEN** l'utente seleziona la testa hawaiana
- **THEN** la mucca mostra il fiore all'orecchio sulla testa e la collana di fiori attorno al collo

### Requirement: Occhi selezionabili con frecce

Il pannello SHALL offrire la scelta degli occhi tra: classici, sorpresi, assonnati,
strabici, arrabbiati, a cuore, cyborg (un occhio normale e l'altro una luce rossa
in un'orbita metallica), orbite vuote, zombie, tramite due frecce (precedente e
successivo) con il nome degli occhi correnti visibile tra le due. Lo scorrimento
SHALL essere circolare. Gli occhi SHALL essere indipendenti dalla testa. Occhiali e
benda SHALL NOT far parte degli occhi: si scelgono nello slot Occhiali.

#### Scenario: Freccia successivo

- **WHEN** gli occhi correnti sono "classici" e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "sorpresi" e il nome visibile diventa "sorpresi"

#### Scenario: Scorrimento circolare

- **WHEN** gli occhi correnti sono "zombie" (ultimi della lista) e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "classici" (primi della lista)

#### Scenario: Occhi su ogni testa

- **WHEN** l'utente sceglie gli occhi "a cuore" e poi cambia testa
- **THEN** la nuova testa mostra gli occhi "a cuore"

### Requirement: Rotazione della testa

Il pannello SHALL offrire un controllo della rotazione della testa da −180° a
+180°. La rotazione SHALL applicarsi a testa, occhi, occhiali e cappello attorno al
centro della testa; corpo e collo SHALL restare fermi. Questa rotazione SHALL
sommarsi a quella della mucca-oggetto.

#### Scenario: Testa inclinata

- **WHEN** l'utente imposta la rotazione a −30°
- **THEN** testa, cappello, occhiali e occhi appaiono ruotati di 30° in senso antiorario, mentre corpo e collana restano fermi

#### Scenario: Testa capovolta

- **WHEN** l'utente imposta la rotazione a 180°
- **THEN** la testa appare capovolta e resta sopra il corpo

### Requirement: Dimensione della mucca

La dimensione della mucca SHALL essere la dimensione della mucca-oggetto, regolata
con i gesti nella scena o con il controllo della dimensione nel tab Oggetti, dal
20% al 150% con default 80% (la misura di design). La scheda Mucca SHALL NOT avere
un controllo della dimensione. Il param URL `size` dei link precedenti SHALL valere
come dimensione della mucca quando il param `obj` è assente; un valore non numerico
SHALL valere 80%, uno fuori intervallo SHALL essere limitato a 20..150.

#### Scenario: Mucca ingrandita

- **WHEN** l'utente seleziona la mucca e imposta la dimensione al 100%
- **THEN** la mucca è 1,25 volte quella di default, anche nel PNG esportato

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?size=999` e senza `obj`
- **THEN** la mucca è al 150%, senza errori visibili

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

La scheda Mucca SHALL avere una riga "Alone" con il valore dello spessore corrente
e un bottone con l'icona dell'ingranaggio che apre, in un popover dentro il
pannello, la regolazione dell'alone attorno alla sagoma della mucca: spessore da 0
a 10 (0 = nessun alone), colore e sfocatura da 0 a 10. Lo spessore SHALL essere
automatico di default: alone acceso sugli sfondi scuri e spento sugli altri; un
controllo SHALL riportarlo ad automatico. L'alone SHALL seguire la mucca-oggetto e
SHALL comparire anche nel PNG esportato. I valori SHALL viaggiare nei param URL
`halo`, `halocolor` e `haloblur` (omessi se di default: automatico, bianco, 3) e in
localStorage; valori non validi SHALL valere come default e il colore SHALL essere
accettato solo nella forma `#rrggbb`.

#### Scenario: Alone rosso sul prato

- **WHEN** lo sfondo è il prato e l'utente sceglie dal popover spessore 6, colore rosso e sfocatura 0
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

Corpo, testa, occhi, cappello, occhiali e rotazione della testa SHALL viaggiare nei
param URL `body`, `head`, `eyes`, `hat`, `glasses` e `rot` e in localStorage, come
param di stato della regola di sorgente unica. Il param `cow` (ex colore) SHALL
essere ignorato. Un param assente, un id sconosciuto o una rotazione non numerica
SHALL valere come default (corpo classico, testa classica, occhi classici, nessun
cappello, nessun occhiale, 0°); una rotazione fuori intervallo SHALL essere
limitata a −180°..+180°. I valori di default SHALL NOT comparire nell'URL. Per i
link precedenti: `head` uguale a `baseball`, `vichingo` o `pirata` SHALL valere come
testa classica con cappello baseball, elmo vichingo o tricorno; `eyes` uguale a
`matrix`, `sole`, `aviatore`, `vampiro` o `pirata` SHALL valere come occhi classici
con gli occhiali corrispondenti (benda per `pirata`). Un `hat` o `glasses` esplicito
SHALL prevalere sull'alias.

#### Scenario: Link con mucca personalizzata

- **WHEN** un utente apre in una sessione nuova un link con `?head=hawaii&eyes=cuori&hat=corona&rot=-30`
- **THEN** la mucca ha testa hawaiana, occhi a cuore, corona e testa ruotata di −30°

#### Scenario: Link precedente con accessori

- **WHEN** un utente apre un link con `?head=vichingo&eyes=aviatore`
- **THEN** la mucca ha testa classica con elmo vichingo e occhi classici con occhiali aviatore a specchio

#### Scenario: Link legacy

- **WHEN** un utente apre un link con soli `msg`, `style`, `cow`
- **THEN** `cow` è ignorato e la mucca ha testa classica, occhi classici, nessun accessorio e rotazione 0°

#### Scenario: Valori non validi nel link

- **WHEN** un utente apre un link con `?head=drago&eyes=laser&hat=razzo&rot=999`
- **THEN** la mucca ha testa classica, occhi classici, nessun cappello e rotazione 180°, senza errori visibili

### Requirement: Export della mucca personalizzata

Il PNG esportato SHALL mostrare la mucca con corpo, testa, occhi, cappello,
occhiali, lenti, alone e rotazione correnti, identica alla vista.

#### Scenario: Export di una mucca personalizzata

- **WHEN** l'utente esporta con elmo vichingo, occhi arrabbiati, occhialini da vampiro con lenti verdi e rotazione 20°
- **THEN** il PNG scaricato mostra la mucca come nella vista

### Requirement: Cappello e occhiali come slot della testa

La scheda Mucca SHALL offrire, sotto gli occhi, la scelta del cappello tra:
nessuno, cappellino da baseball, elmo vichingo, tricorno da pirata (con orecchino
d'oro), cappello da cowboy, corona, cappello da festa, cappello di Babbo Natale; e la scelta degli occhiali
tra: nessuno, occhiali da sole stile Matrix, occhiali da sole neri, aviatore a
specchio, occhialini tondi da vampiro, benda da pirata. Entrambi SHALL usare due
frecce a scorrimento circolare con il nome corrente visibile, con default
"nessuno". Cappello e occhiali SHALL essere indipendenti da corpo, testa e occhi,
SHALL stare sopra testa e occhi e SHALL ruotare con la testa. Le lenti SHALL
lasciar vedere gli occhi sottostanti in proporzione alla loro opacità; la benda
SHALL coprire l'occhio destro.

#### Scenario: Combinazione libera

- **WHEN** l'utente sceglie testa teschio, occhi assonnati, cappello tricorno e occhiali aviatore
- **THEN** la mucca mostra il teschio con il tricorno, e attraverso le lenti a specchio si intravedono gli occhi assonnati

#### Scenario: Cappello che segue la testa

- **WHEN** l'utente sceglie il cappello da cowboy e ruota la testa di 30°
- **THEN** il cappello ruota insieme alla testa

### Requirement: Lenti configurabili

Accanto alla scelta degli occhiali SHALL esserci un bottone con l'icona
dell'ingranaggio che apre la configurazione delle lenti: colore e opacità da 0%
(trasparente) a 100% (piena). Ogni occhiale SHALL avere un colore e un'opacità di
default; cambiando occhiale la configurazione SHALL tornare ai default del nuovo
occhiale. Le lenti a specchio SHALL mantenere il riflesso sotto la tinta e le lenti
Matrix le righe di codice sopra la tinta. Con la benda o senza occhiali il bottone
SHALL essere disattivato. I valori SHALL viaggiare nei param URL `lenscolor` (solo
nella forma `#rrggbb`) e `lensalpha` (0..100), omessi se uguali ai default
dell'occhiale corrente, e in localStorage; valori non validi SHALL valere come
default.

#### Scenario: Lenti rosse semitrasparenti

- **WHEN** l'utente sceglie gli occhialini da vampiro, colore rosso e opacità 40%
- **THEN** le lenti sono rosse e lasciano vedere gli occhi, nella vista e nel PNG

#### Scenario: Cambio occhiale

- **WHEN** l'utente ha lenti rosse sugli occhialini da vampiro e passa agli occhiali da sole neri
- **THEN** le lenti tornano nere e piene, i default degli occhiali da sole

### Requirement: Configurazione in popover dentro il pannello

Le configurazioni aperte con il bottone a ingranaggio (lenti degli occhiali e
alone) SHALL apparire in un popover posizionato sotto il bottone e contenuto nel
pannello: SHALL NOT coprire la scena su nessun viewport. Il bottone SHALL esporre
lo stato aperto o chiuso alle tecnologie assistive. Il popover SHALL chiudersi con
lo stesso bottone, con Esc, con un clic o tocco fuori da esso, o aprendo un altro
popover; al più un popover SHALL essere aperto. All'apertura il focus SHALL andare
al primo controllo del popover e alla chiusura tornare al bottone. Le modifiche nel
popover SHALL aggiornare la scena in tempo reale.

#### Scenario: Popover su mobile

- **WHEN** su un telefono in verticale l'utente apre la configurazione delle lenti
- **THEN** il popover appare dentro il pannello in basso e la scena sopra resta interamente visibile

#### Scenario: Chiusura con Esc

- **WHEN** il popover dell'alone è aperto e l'utente preme Esc
- **THEN** il popover si chiude e il focus torna sul bottone a ingranaggio dell'alone
