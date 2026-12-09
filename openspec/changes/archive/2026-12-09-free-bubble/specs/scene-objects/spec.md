## MODIFIED Requirements

### Requirement: Fumetto agganciato alla mucca

Il fumetto SHALL essere spostabile trascinandolo nella scena con il dito o con il
mouse; SHALL NOT ruotare, ridimensionarsi o specchiarsi, né con i gesti né con la
mucca, e SHALL stare sempre davanti a tutti gli oggetti. La sua posizione SHALL
essere relativa alla mucca-oggetto: spostando la mucca il fumetto la segue
mantenendo lo stesso scarto. Il fumetto SHALL restare interamente dentro lo stage.
La posizione di default SHALL essere sopra la testa della mucca, come prima di
questo cambiamento.

Il fumetto SHALL avere una freccia che punta alla bocca della mucca, ricalcolata a
ogni spostamento del fumetto o della mucca e a ogni cambio di dimensione,
rotazione, specchio della mucca o rotazione della testa. La freccia SHALL partire
dal lato del fumetto rivolto verso la bocca, con la base lungo quel lato e lontana
dagli angoli, e la punta SHALL fermarsi poco prima della bocca, con una lunghezza
massima. Quando la bocca è dentro il fumetto o subito sotto di esso, la freccia
SHALL NOT essere mostrata.

#### Scenario: Mucca spostata a sinistra

- **WHEN** l'utente trascina la mucca verso sinistra
- **THEN** il fumetto si sposta con lei e la freccia punta ancora alla bocca

#### Scenario: Mucca specchiata

- **WHEN** l'utente specchia la mucca
- **THEN** la mucca appare ribaltata, il testo del fumetto resta leggibile e la freccia punta alla bocca

#### Scenario: Fumetto di lato

- **WHEN** l'utente trascina il fumetto a destra della mucca, all'altezza della testa
- **THEN** la freccia esce dal lato sinistro del fumetto e punta alla bocca

#### Scenario: Testa ruotata

- **WHEN** la testa della mucca è ruotata di 180°
- **THEN** la freccia punta alla bocca, che ora è in alto

#### Scenario: Fumetto sulla bocca

- **WHEN** l'utente trascina il fumetto sopra la bocca della mucca
- **THEN** il fumetto non ha freccia

#### Scenario: Fumetto ai bordi

- **WHEN** l'utente trascina il fumetto oltre il bordo della scena
- **THEN** il fumetto si ferma dentro la scena

## ADDED Requirements

### Requirement: Posizione del fumetto condivisibile

La posizione del fumetto SHALL viaggiare nel param URL `bubble`, come scarto in
pixel della scena rispetto alla mucca nella forma `dx.dy`, e in localStorage,
secondo la regola di sorgente unica dello stato. Il param SHALL essere omesso
quando il fumetto è nella posizione di default. Un valore non valido SHALL valere
come default; un valore che porterebbe il fumetto fuori dallo stage SHALL essere
limitato. La posizione SHALL essere salvata alla fine del trascinamento.

#### Scenario: Link con fumetto spostato

- **WHEN** un utente apre in una sessione nuova un link con il fumetto spostato a sinistra della mucca
- **THEN** il fumetto è nella stessa posizione e la freccia punta alla bocca

#### Scenario: Link precedente

- **WHEN** un utente apre un link senza `bubble`
- **THEN** il fumetto è sopra la testa della mucca, nella posizione di sempre

#### Scenario: Valore non valido

- **WHEN** un utente apre un link con `?bubble=abc`
- **THEN** il fumetto è nella posizione di default, senza errori visibili
