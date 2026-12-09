## MODIFIED Requirements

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

## ADDED Requirements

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
