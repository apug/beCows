## MODIFIED Requirements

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