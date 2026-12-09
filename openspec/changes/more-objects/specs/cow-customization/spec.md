## MODIFIED Requirements

### Requirement: Mucca composta a livelli

Il sistema SHALL rendere la mucca come livelli sovrapposti in quest'ordine, dal
fondo: corpo, collo, corna, testa, occhi, occhiali, cappello. Corna, testa, occhi,
occhiali e cappello SHALL ruotare insieme attorno al perno della testa; corpo e
collo SHALL NOT ruotare. La mucca SHALL essere un oggetto della scena (vedi la
capability `scene-objects`): posizione, dimensione, rotazione, specchio e ordine di
sovrapposizione SHALL venire dall'oggetto mucca. La mucca SHALL apparire nitida a
ogni fattore di scala dello stage.

#### Scenario: Mucca di default

- **WHEN** l'utente apre l'app senza param di stato né stato salvato
- **THEN** lo stage mostra la mucca con corpo classico, testa classica con le sue corna, occhi classici, senza cappello, occhiali né accessori al collo, rotazione della testa 0°, in basso al centro

#### Scenario: Corna dietro la testa

- **WHEN** l'utente sceglie le corna "antenne paraboliche"
- **THEN** le antenne spuntano da dietro la testa: orecchie e cranio le coprono alla base

### Requirement: Teste selezionabili con frecce

Il pannello SHALL offrire la scelta della testa tra: classica, originale (la testa
della mucca precedente), lingua fuori, cyborg (pelle strappata che mostra il
metallo), criniera da leone, teschio, zombie, elmo e maschera di Darth Vader
(cupola nera con falde, lenti lucide e presa d'aria triangolare), tramite due
frecce (precedente e successiva) con il nome della testa corrente visibile tra le
due. Lo scorrimento SHALL essere circolare. Cappelli, occhiali, corna diverse dalle
proprie e accessori al collo SHALL NOT far parte delle teste: si scelgono negli
slot dedicati. Ogni testa SHALL avere le sue corna "classiche", mostrate quando lo
slot Corna vale "classiche"; la testa Vader non ha corna proprie (elmo liscio).

#### Scenario: Cambio testa

- **WHEN** l'utente scorre fino alla testa "criniera da leone"
- **THEN** la mucca mostra la criniera, e occhi, cappello, occhiali, corna, collo e rotazione restano invariati

#### Scenario: Testa e occhi cyborg

- **WHEN** l'utente seleziona la testa cyborg e gli occhi cyborg
- **THEN** la testa mostra abrasioni con il metallo visibile, un occhio è normale e l'altro è una luce rossa

#### Scenario: Testa hawaiana

- **WHEN** l'utente vuole la mucca hawaiana di prima
- **THEN** sceglie la testa classica e il collo hawaiano, e la mucca mostra il fiore all'orecchio e la collana di fiori attorno al collo

#### Scenario: Teste rimosse

- **WHEN** l'utente scorre tutte le teste
- **THEN** non compaiono "corna da alce" né "hawaiana"

#### Scenario: Maschera di Vader

- **WHEN** l'utente sceglie la testa "elmo e maschera di Darth Vader" con corna "classiche"
- **THEN** la mucca mostra elmo nero con falde laterali, maschera con lenti lucide e presa d'aria triangolare, senza corna; occhi, cappello, occhiali e collo restano combinabili

### Requirement: Stato della mucca condivisibile e retrocompatibile

Corpo, testa, occhi, cappello, occhiali, corna, collo e rotazione della testa SHALL
viaggiare nei param URL `body`, `head`, `eyes`, `hat`, `glasses`, `horns`, `neck` e
`rot` e in localStorage, come param di stato della regola di sorgente unica. Il
param `cow` (ex colore) SHALL essere ignorato. Un param assente, un id sconosciuto
o una rotazione non numerica SHALL valere come default (corpo classico, testa
classica, occhi classici, nessun cappello, nessun occhiale, corna classiche, nessun
accessorio al collo, 0°); una rotazione fuori intervallo SHALL essere limitata a
−180°..+180°. I valori di default SHALL NOT comparire nell'URL. Per i link
precedenti: `head` uguale a `baseball`, `vichingo` o `pirata` SHALL valere come
testa classica con cappello baseball, elmo vichingo o tricorno; `eyes` uguale a
`matrix`, `sole`, `aviatore`, `vampiro` o `pirata` SHALL valere come occhi classici
con gli occhiali corrispondenti (benda per `pirata`); `head` uguale a `alce` SHALL
valere come testa classica con corna da alce; `head` uguale a `hawaii` SHALL valere
come testa classica con collo hawaiano. Un `hat`, `glasses`, `horns` o `neck`
esplicito SHALL prevalere sull'alias.

#### Scenario: Link con mucca personalizzata

- **WHEN** un utente apre in una sessione nuova un link con `?head=leone&eyes=cuori&hat=corona&horns=renna&neck=sciarpa&rot=-30`
- **THEN** la mucca ha la criniera, occhi a cuore, corona, corna da renna, sciarpa e testa ruotata di −30°

#### Scenario: Link precedente con accessori

- **WHEN** un utente apre un link con `?head=vichingo&eyes=aviatore`
- **THEN** la mucca ha testa classica con elmo vichingo e occhi classici con occhiali aviatore a specchio

#### Scenario: Link precedente con testa hawaiana o alce

- **WHEN** un utente apre un link con `?head=hawaii`, poi uno con `?head=alce`
- **THEN** la prima mucca ha testa classica, collana di fiori e fiore all'orecchio, identica a prima; la seconda ha testa classica con corna da alce

#### Scenario: Link legacy

- **WHEN** un utente apre un link con soli `msg`, `style`, `cow`
- **THEN** `cow` è ignorato e la mucca ha testa classica, occhi classici, nessun accessorio e rotazione 0°

#### Scenario: Valori non validi nel link

- **WHEN** un utente apre un link con `?head=drago&eyes=laser&hat=razzo&horns=ali&neck=mantello&rot=999`
- **THEN** la mucca ha testa classica, occhi classici, nessun cappello, corna classiche, niente al collo e rotazione 180°, senza errori visibili

### Requirement: Export della mucca personalizzata

Il PNG esportato SHALL mostrare la mucca con corpo, testa, occhi, cappello,
occhiali, lenti, corna, collo, alone e rotazione correnti, identica alla vista.

#### Scenario: Export di una mucca personalizzata

- **WHEN** l'utente esporta con elmo vichingo, occhi arrabbiati, occhialini da vampiro con lenti verdi, corna da diavolo, campanaccio e rotazione 20°
- **THEN** il PNG scaricato mostra la mucca come nella vista

### Requirement: Occhi selezionabili con frecce

Il pannello SHALL offrire la scelta degli occhi tra: classici, sorpresi, assonnati,
strabici, arrabbiati, a cuore, cyborg (un occhio normale e l'altro una luce rossa
in un'orbita metallica), orbite vuote, zombie, chiusi (due palpebre calate),
occhiolino (un occhio aperto e l'altro chiuso), tramite due frecce (precedente e
successivo) con il nome degli occhi correnti visibile tra le due. Lo scorrimento
SHALL essere circolare. Gli occhi SHALL essere indipendenti dalla testa. Occhiali e
benda SHALL NOT far parte degli occhi: si scelgono nello slot Occhiali.

#### Scenario: Freccia successivo

- **WHEN** gli occhi correnti sono "classici" e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "sorpresi" e il nome visibile diventa "sorpresi"

#### Scenario: Scorrimento circolare

- **WHEN** gli occhi correnti sono "occhiolino" (ultimi della lista) e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "classici" (primi della lista)

#### Scenario: Occhi su ogni testa

- **WHEN** l'utente sceglie gli occhi "a cuore" e poi cambia testa
- **THEN** la nuova testa mostra gli occhi "a cuore"

#### Scenario: Occhiolino

- **WHEN** l'utente sceglie gli occhi "occhiolino"
- **THEN** la mucca ha un occhio aperto con la pupilla e l'altro chiuso con la palpebra calata

### Requirement: Cappello e occhiali come slot della testa

Il gruppo Accessori della scheda Mucca SHALL offrire la scelta del cappello tra:
nessuno, cappellino da baseball, elmo vichingo, tricorno da pirata (con orecchino
d'oro), cappello da cowboy, corona, cappello da festa, cappello di Babbo Natale; e
la scelta degli occhiali tra: nessuno, occhiali da sole stile Matrix, occhiali da
sole neri, aviatore a specchio, occhialini tondi da vampiro, benda da pirata.
Entrambi SHALL usare due frecce a scorrimento circolare con il nome corrente
visibile, con default "nessuno". Cappello e occhiali SHALL essere indipendenti da
corpo, testa, occhi, corna e collo, SHALL stare sopra testa e occhi e SHALL ruotare
con la testa. Le lenti SHALL lasciar vedere gli occhi sottostanti in proporzione
alla loro opacità; la benda SHALL coprire l'occhio destro.

#### Scenario: Combinazione libera

- **WHEN** l'utente sceglie testa teschio, occhi assonnati, cappello tricorno e occhiali aviatore
- **THEN** la mucca mostra il teschio con il tricorno, e attraverso le lenti a specchio si intravedono gli occhi assonnati

#### Scenario: Cappello che segue la testa

- **WHEN** l'utente sceglie il cappello da cowboy e ruota la testa di 30°
- **THEN** il cappello ruota insieme alla testa

## ADDED Requirements

### Requirement: Corna come slot della testa

Il gruppo Accessori SHALL offrire la scelta delle corna tra: classiche (le corna
proprie della testa scelta), nessuna, alce, renna, ariete, unicorno, diavolo,
triceratopo, antenne paraboliche, antenne TV con le palline, antenne da insetto,
candeline accese, carote, banane, forchette, lampadine, coni gelato; con due frecce
a scorrimento circolare, il nome corrente visibile e default "classiche". Le corna
SHALL stare dietro la testa e SHALL ruotare con lei. Una scelta diversa da
"classiche" SHALL sostituire le corna della testa, per ogni testa.

#### Scenario: Corna assurde sul teschio

- **WHEN** l'utente sceglie la testa teschio e le corna "carote"
- **THEN** il teschio mostra due carote al posto delle corna d'osso

#### Scenario: Corna classiche della testa originale

- **WHEN** l'utente sceglie la testa originale con corna "classiche"
- **THEN** la testa è identica a prima di questo cambiamento

#### Scenario: Senza corna

- **WHEN** l'utente sceglie le corna "nessuna"
- **THEN** la testa non ha corna

### Requirement: Collo come slot

Il gruppo Accessori SHALL offrire la scelta dell'accessorio al collo tra: nessuno,
hawaiana (collana di fiori e fiore all'orecchio), sciarpa, campanaccio, papillon,
cravatta, collare con borchie, catena d'oro; con due frecce a scorrimento
circolare, il nome corrente visibile e default "nessuno". L'accessorio SHALL stare
sul livello collo e SHALL NOT ruotare con la testa; una sua eventuale parte sulla
testa (il fiore all'orecchio) SHALL ruotare con la testa.

#### Scenario: Sciarpa con testa ruotata

- **WHEN** l'utente sceglie la sciarpa e ruota la testa di 40°
- **THEN** la sciarpa resta ferma sul collo e la testa ruota

#### Scenario: Collo hawaiano

- **WHEN** l'utente sceglie il collo hawaiano e ruota la testa di 20°
- **THEN** la collana resta ferma sul collo e il fiore all'orecchio ruota con la testa

### Requirement: Gruppo Accessori richiudibile

La scheda Mucca SHALL raccogliere cappello, occhiali (con il bottone a ingranaggio
delle lenti), corna e collo in un gruppo "Accessori" richiudibile, chiuso di
default. Il gruppo chiuso SHALL mostrare un riepilogo degli accessori diversi dal
default (per esempio "cowboy, corna da renna") o "nessuno". Il bottone che apre e
chiude il gruppo SHALL esporre lo stato aperto o chiuso alle tecnologie assistive.
Lo stato aperto o chiuso SHALL NOT far parte dello stato condivisibile.

#### Scenario: Riepilogo

- **WHEN** il cappello è il cowboy, le corna sono da renna e il gruppo è chiuso
- **THEN** l'intestazione del gruppo mostra il cappello da cowboy e le corna da renna

#### Scenario: Apertura

- **WHEN** l'utente apre il gruppo Accessori
- **THEN** compaiono i selettori di cappello, occhiali, corna e collo, e il bottone indica che il gruppo è aperto
