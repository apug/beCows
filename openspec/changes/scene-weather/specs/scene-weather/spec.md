## Purpose

Definisce cielo, meteo e fulmini che si sovrappongono a qualunque sfondo della
scena di beCows: scelta dalla scheda Scenografia, ordine degli strati rispetto a
mucca, oggetti e fumetto, stato condivisibile via link e resa nel PNG esportato.

## ADDED Requirements

### Requirement: Scelta di cielo, meteo e fulmini

La scheda Scenografia SHALL offrire, sotto la scelta dello sfondo:
- il **cielo** tra: com'è, poche nuvole, nuvoloso, coperto, temporale;
- il **meteo** tra: nessuno, pioggia leggera, acquazzone, neve, nebbia;
- i **fulmini** tra: nessuno, singolo, multipli, realistici.

Cielo e meteo SHALL usare due frecce a scorrimento circolare con il nome corrente
visibile; i fulmini SHALL usare un menu a tendina etichettato. I default SHALL essere
"com'è", "nessuno" e nessun fulmine, che lasciano la scena identica allo sfondo
scelto. Cielo, meteo e fulmini SHALL essere indipendenti tra loro e dallo sfondo, e
SHALL essere disponibili su tutti gli sfondi, anche al chiuso. Ogni modifica SHALL
aggiornare la scena in tempo reale.

#### Scenario: Default invariato

- **WHEN** l'utente non tocca cielo, meteo e fulmini
- **THEN** la scena è identica a quella con il solo sfondo scelto

#### Scenario: Combinazione libera

- **WHEN** l'utente sceglie sfondo neve, cielo temporale, meteo neve e fulmini singoli
- **THEN** la scena mostra nuvole scure, una saetta, la neve che cade e il lampo

#### Scenario: Meteo al chiuso

- **WHEN** l'utente sceglie lo sfondo baita e il meteo acquazzone
- **THEN** la pioggia cade anche dentro la baita, senza errori

### Requirement: Strati del meteo

Le nuvole del cielo e la saetta del fulmine SHALL stare sopra lo sfondo e dietro la
mucca e gli oggetti. Pioggia, neve, nebbia e il lampo che illumina la scena SHALL
stare davanti alla mucca e agli oggetti e dietro il fumetto. Gli strati del meteo
SHALL NOT intercettare tocchi e clic: gli oggetti restano selezionabili e
trascinabili sotto la pioggia o la nebbia.

#### Scenario: Mucca sotto la pioggia

- **WHEN** il meteo è pioggia leggera
- **THEN** le gocce passano davanti alla mucca e non davanti al fumetto

#### Scenario: Trascinare sotto la nebbia

- **WHEN** il meteo è nebbia e l'utente trascina la mucca
- **THEN** la mucca si sposta come senza nebbia

### Requirement: Resa di cielo e meteo

- **Poche nuvole** e **nuvoloso** SHALL aggiungere nuvole bianche in cielo, poche o
  molte, lasciando visibili sole o luna dove non sono coperti.
- **Coperto** SHALL coprire la parte alta della scena con un banco di nuvole
  grigie, sole e luna compresi, e incupire leggermente la scena.
- **Temporale** SHALL coprire la parte alta con nuvole scure e incupire la scena
  più del coperto.
- **Pioggia leggera** SHALL mostrare gocce sottili, inclinate e rade;
  **acquazzone** gocce più lunghe, dense e scure, con schizzi all'altezza
  dell'orizzonte, e un leggero incupimento.
- **Neve** SHALL mostrare fiocchi di più grandezze.
- **Nebbia** SHALL mostrare fasce bianche sfumate, più dense in basso, che velano in
  parte la mucca senza nasconderla.
- **Fulmini singolo** SHALL mostrare una saetta a zig-zag stilizzata in cielo;
  **multipli** tre saette stilizzate di grandezze diverse; **realistici** una
  scarica frastagliata e ramificata, bianca con alone azzurro, non stilizzata.
  Ogni scelta diversa da "nessuno" SHALL aggiungere un velo chiaro e leggero su
  tutta la scena (azzurrino per i realistici).

Le posizioni di nuvole, gocce, fiocchi e saetta SHALL essere fisse: lo stesso stato
SHALL dare sempre la stessa immagine.

#### Scenario: Coperto sul prato

- **WHEN** lo sfondo è il prato e il cielo è coperto
- **THEN** il sole non si vede e la scena è più scura

#### Scenario: Stessa immagine a ogni apertura

- **WHEN** l'utente apre due volte lo stesso link con acquazzone e fulmini
- **THEN** gocce e saetta sono nelle stesse posizioni

### Requirement: Meteo condivisibile via link

Cielo, meteo e fulmini SHALL viaggiare nei param URL `sky`, `weather` e `bolt` e in
localStorage, come param di stato della regola di sorgente unica. I valori di
default SHALL NOT comparire nell'URL. `bolt=1` dei link precedenti SHALL valere come
fulmine singolo. Un param assente o un valore sconosciuto SHALL valere come default,
senza errori visibili.

#### Scenario: Link con temporale

- **WHEN** un utente apre in una sessione nuova un link con `?sky=temporale&weather=acquazzone&bolt=realistici`
- **THEN** la scena mostra cielo temporalesco, acquazzone e fulmini realistici

#### Scenario: Link precedente con bolt=1

- **WHEN** un utente apre un link con `?bolt=1`
- **THEN** la scena mostra il fulmine singolo

#### Scenario: Valori non validi

- **WHEN** un utente apre un link con `?sky=tornado&weather=grandine&bolt=forse`
- **THEN** cielo, meteo e fulmini sono ai default, senza errori visibili

### Requirement: Meteo nel PNG esportato

Il PNG esportato SHALL includere cielo, meteo e fulmini con gli stessi strati della
vista.

#### Scenario: Export con nebbia

- **WHEN** l'utente esporta con meteo nebbia e cielo nuvoloso
- **THEN** il PNG mostra nuvole e nebbia come nella vista, con il fumetto sopra
