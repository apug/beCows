# cow-customization Specification

## Purpose
Definisce la mucca personalizzabile di beCows: parti separate (corpo, collo,
testa, occhi), teste e occhi selezionabili e rotazione della testa,
condivisibili via link e inclusi nel PNG esportato.

## Requirements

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

### Requirement: Occhi selezionabili con frecce

Il pannello SHALL offrire la scelta degli occhi tra: classici, sorpresi, assonnati,
strabici, arrabbiati, a cuore, cyborg (un occhio normale e l'altro una luce rossa
in un'orbita metallica), orbite vuote, zombie, chiusi (due palpebre calate),
occhiolino (un occhio aperto e l'altro chiuso), nessuno (non disegna occhi),
tramite due frecce (precedente e successivo) con il nome degli occhi correnti
visibile tra le due. Lo scorrimento SHALL essere circolare. Gli occhi SHALL essere
indipendenti dalla testa. Occhiali e benda SHALL NOT far parte degli occhi: si
scelgono nello slot Occhiali. La scelta "nessuno" SHALL NOT disegnare occhi, così
si vede la testa com'è (per esempio le lenti della maschera di Vader o le orbite
del teschio).

#### Scenario: Freccia successivo

- **WHEN** gli occhi correnti sono "classici" e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "sorpresi" e il nome visibile diventa "sorpresi"

#### Scenario: Scorrimento circolare

- **WHEN** gli occhi correnti sono "nessuno" (ultimi della lista) e l'utente preme la freccia successivo
- **THEN** la mucca mostra gli occhi "classici" (primi della lista)

#### Scenario: Occhi su ogni testa

- **WHEN** l'utente sceglie gli occhi "a cuore" e poi cambia testa
- **THEN** la nuova testa mostra gli occhi "a cuore"

#### Scenario: Occhiolino

- **WHEN** l'utente sceglie gli occhi "occhiolino"
- **THEN** la mucca ha un occhio aperto con la pupilla e l'altro chiuso con la palpebra calata

#### Scenario: Nessun occhio sulla maschera di Vader

- **WHEN** l'utente sceglie la testa "elmo e maschera di Darth Vader" e gli occhi "nessuno"
- **THEN** la mucca mostra la maschera con le sue lenti, senza occhi disegnati sopra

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
automatico di default: alone acceso sugli sfondi scuri o con il cielo "temporale"
(vedi la capability `scene-weather`), spento negli altri casi; un controllo SHALL
riportarlo ad automatico. L'alone SHALL seguire la mucca-oggetto e SHALL comparire
anche nel PNG esportato. I valori SHALL viaggiare nei param URL `halo`,
`halocolor` e `haloblur` (omessi se di default: automatico, bianco, 3) e in
localStorage; valori non validi SHALL valere come default e il colore SHALL essere
accettato solo nella forma `#rrggbb`.

#### Scenario: Alone rosso sul prato

- **WHEN** lo sfondo è il prato e l'utente sceglie dal popover spessore 6, colore rosso e sfocatura 0
- **THEN** la mucca ha un contorno rosso netto, nella vista e nel PNG

#### Scenario: Ritorno ad automatico

- **WHEN** l'utente preme "auto" sullo spessore e lo sfondo è la notte stellata
- **THEN** la mucca ha l'alone di default; passando al prato l'alone sparisce

#### Scenario: Alone automatico con il temporale

- **WHEN** lo spessore è automatico, lo sfondo è il prato e l'utente sceglie il cielo "temporale"
- **THEN** la mucca ha l'alone di default; tornando al cielo "com'è" l'alone sparisce

### Requirement: Stile del balloon

Il campo di testo SHALL chiamarsi "Balloon". Il pannello SHALL offrire lo stile
parlato, pensato o urlato con due frecce a scorrimento circolare. Il parlato SHALL
avere contorno e freccia come un'unica forma, senza cuciture, con freccia curva o
dritta secondo la scelta della freccia. Il pensato SHALL avere al posto della
freccia tre bollicine decrescenti lungo la stessa linea verso la bocca. L'urlato
SHALL avere contorno frastagliato, una punta dritta e aguzza verso la bocca, testo
maiuscolo e, fino a 60 caratteri, più grande. Lo stile SHALL viaggiare nel param
`style` (omesso se parlato) e in localStorage; un valore sconosciuto SHALL valere
come parlato.

#### Scenario: Link urlato

- **WHEN** un utente apre un link con `?style=shout&msg=muu`
- **THEN** il balloon è frastagliato e mostra "MUU", nella vista e nel PNG

#### Scenario: Scorrimento circolare

- **WHEN** lo stile è parlato e l'utente preme la freccia precedente
- **THEN** lo stile diventa urlato

#### Scenario: Pensato con bollicine

- **WHEN** lo stile è pensato e il fumetto è a destra della mucca
- **THEN** tre bollicine sempre più piccole vanno dal fumetto verso la bocca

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

### Requirement: Bordo del fumetto configurabile

Il pannello SHALL offrire la configurazione del bordo del fumetto: spessore e
colore del tratto. Spessore e colore SHALL applicarsi a tutti gli stili (parlato,
pensato e urlato) e alla coda che punta alla mucca. I valori SHALL viaggiare nei
param URL `borderwidth` e `bordercolor` (omessi se di default: spessore 8, colore
`#333`) e in localStorage, come param di stato della regola di sorgente unica. Il
colore SHALL essere accettato solo nella forma `#rrggbb` e lo spessore SHALL essere
limitato a un intervallo; un valore non valido SHALL valere come default. Il bordo
SHALL comparire anche nel PNG esportato, identico alla vista.

#### Scenario: Bordo spesso e colorato

- **WHEN** l'utente imposta lo spessore del bordo a 14 e il colore a rosso
- **THEN** il fumetto (parlato, pensato e urlato) e la coda mostrano il bordo rosso spesso 14, nella vista e nel PNG

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?borderwidth=abc&bordercolor=rosso`
- **THEN** il bordo resta di default (spessore 8, colore `#333`), senza errori visibili

### Requirement: Dimensioni del fumetto configurabili

Il pannello SHALL offrire la configurazione della larghezza e dell'altezza minima
del fumetto. La larghezza SHALL applicarsi a tutti gli stili e SHALL essere
limitata a un intervallo; la coda SHALL restare ancorata al centro orizzontale del
fumetto a ogni larghezza. L'altezza SHALL valere come minimo: il fumetto SHALL NOT
scendere sotto il valore scelto ma SHALL crescere se il testo non ci sta; di
default vale "auto" (solo il contenuto). I valori SHALL viaggiare nei param URL
`bubblewidth` e `bubbleheight` (omessi se di default: larghezza 280, altezza
"auto") e in localStorage, come param di stato della regola di sorgente unica; un
valore non valido SHALL valere come default e uno fuori intervallo SHALL essere
limitato ai limiti. Le dimensioni SHALL valere anche nel PNG esportato.

#### Scenario: Fumetto largo

- **WHEN** l'utente imposta la larghezza a 340
- **THEN** il fumetto è largo 340 in ogni stile e la coda punta ancora alla mucca

#### Scenario: Altezza minima

- **WHEN** l'utente imposta l'altezza minima a 200 e il testo è breve
- **THEN** il fumetto è alto almeno 200; se il testo cresce, il fumetto cresce con lui

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?bubblewidth=9999&bubbleheight=abc`
- **THEN** la larghezza è limitata al massimo dell'intervallo e l'altezza vale "auto", senza errori visibili

### Requirement: Verso della freccia

La scheda Testo SHALL offrire la scelta della freccia tra: automatica, dritta,
curva a sinistra, curva a destra, con due frecce a scorrimento circolare e default
automatica. "Automatica" SHALL curvare la freccia verso l'esterno del fumetto,
dalla parte opposta al suo centro, e SHALL raddrizzarla quando la bocca è
allineata al centro del fumetto o quando la freccia è corta. Sinistra e destra
SHALL curvare sempre da quella parte, vista dal fumetto verso la bocca. Le
bollicine del pensato SHALL seguire la stessa linea; l'urlato SHALL ignorare la
scelta. La scelta SHALL viaggiare nel param `tail` (omesso se automatica) e in
localStorage; un valore sconosciuto SHALL valere come automatica.

#### Scenario: Freccia dritta

- **WHEN** l'utente sceglie la freccia dritta con lo stile parlato
- **THEN** la freccia va in linea retta dal fumetto alla bocca

#### Scenario: Curva a destra nel link

- **WHEN** un utente apre un link con `?tail=destra`
- **THEN** la freccia del parlato curva a destra

#### Scenario: Urlato

- **WHEN** lo stile è urlato e la freccia è curva a sinistra
- **THEN** la punta dell'urlato resta dritta
