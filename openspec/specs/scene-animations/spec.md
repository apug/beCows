# scene-animations Specification

## Purpose
Definisce le voci animate di cielo, meteo e sfondo, il ciclo comune delle animazioni e l'export GIF della scena animata.

## Requirements

### Requirement: Voci animate

Il sistema SHALL offrire come voci separate, accanto alle statiche che restano
invariate: il cielo "temporale animato" (come temporale, con due fulmini
realistici, ciascuno con un lampo che illumina la scena per un istante), i meteo "pioggia leggera animata", "acquazzone
animato" (gocce che cadono in diagonale) e "neve animata" (fiocchi che scendono,
quelli piccoli più lenti), e lo sfondo "Matrix animato" (colonne di caratteri che
scendono su fondo nero). Le voci animate SHALL viaggiare nel link e in localStorage
con il proprio id, come le altre voci dello stesso catalogo.

#### Scenario: Pioggia animata

- **WHEN** l'utente sceglie il meteo "pioggia leggera animata"
- **THEN** le gocce cadono in continuazione davanti agli oggetti e sotto il fumetto

#### Scenario: Statica invariata

- **WHEN** l'utente sceglie il meteo "pioggia leggera"
- **THEN** la pioggia è ferma, identica a prima di questo cambiamento

#### Scenario: Link animato

- **WHEN** un utente apre un link con `?bg=matrix-animato`
- **THEN** lo sfondo è Matrix con i caratteri che scendono

### Requirement: Ciclo delle animazioni

Tutte le animazioni SHALL ripetersi con lo stesso periodo di 4 secondi e SHALL
ricominciare senza salti visibili. Le posizioni SHALL essere deterministiche: lo
stesso istante del ciclo SHALL dare sempre la stessa immagine. Quando il sistema
chiede movimento ridotto (`prefers-reduced-motion: reduce`) le animazioni SHALL
restare ferme sul primo fotogramma.

#### Scenario: Movimento ridotto

- **WHEN** il sistema ha "riduci movimento" attivo e il meteo è "neve animata"
- **THEN** i fiocchi sono fermi

### Requirement: Export GIF

Quando la scena contiene almeno una voce animata, il pannello SHALL mostrare il
pulsante "Scarica GIF" accanto a "Scarica PNG"; altrimenti SHALL NOT mostrarlo. La
GIF SHALL contenere titolo e scena come il PNG, senza cornici di selezione, per un
ciclo completo di 4 secondi a 10 fotogrammi al secondo, ripetuto all'infinito.
Durante la preparazione il pulsante SHALL mostrare l'avanzamento e SHALL essere
disabilitato. Il PNG SHALL restare disponibile e SHALL mostrare il primo fotogramma.

#### Scenario: Scena statica

- **WHEN** nessuna voce della scena è animata
- **THEN** il pulsante "Scarica GIF" non c'è

#### Scenario: GIF di Matrix

- **WHEN** lo sfondo è "Matrix animato" e l'utente preme "Scarica GIF"
- **THEN** viene scaricata una GIF di 40 fotogrammi in cui i caratteri scendono e il ciclo riparte senza salti
