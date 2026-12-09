# Spec Delta

## Purpose

Definisce lo sfondo dello stage di beCows: un catalogo di scene complete tra cui
scegliere con le frecce, condivisibile via link e incluso nel PNG esportato.

## ADDED Requirements

### Requirement: Catalogo degli sfondi

Il sistema SHALL offrire, in quest'ordine, gli sfondi: prato, notte stellata,
spiaggia tropicale con palma, surf (mare con onde alte e tavola da surf
al fianco della mucca), tramonto con montagne innevate, Matrix, sott'acqua
tra i pesci, interno di baita con caminetto acceso. Ogni sfondo SHALL riempire
tutto lo stage ed essere statico. Il default SHALL essere il prato.

#### Scenario: Prima apertura

- **WHEN** l'utente apre l'app senza param di stato né stato salvato
- **THEN** lo stage mostra il prato con cielo diurno, il sole in alto a destra e qualche nuvola

#### Scenario: Scena identica a ogni apertura

- **WHEN** l'utente riapre lo stesso sfondo, per esempio Matrix o notte stellata
- **THEN** caratteri e stelle sono nelle stesse posizioni

### Requirement: Scelta con le frecce

Il pannello SHALL offrire due frecce (precedente e successivo) con il nome dello
sfondo corrente tra le due, a scorrimento circolare. Il cambio di sfondo SHALL
NOT modificare mucca, fumetto e titolo.

#### Scenario: Scorrimento circolare

- **WHEN** lo sfondo è il prato e l'utente preme la freccia precedente
- **THEN** lo stage mostra la baita e il nome visibile diventa quello della baita

### Requirement: Soggetti visibili

Gli elementi che identificano uno sfondo (palma, montagne, pesci, caminetto,
luna) SHALL restare riconoscibili con la mucca alla dimensione di default.

#### Scenario: Mucca davanti al caminetto

- **WHEN** lo sfondo è la baita e la mucca è all'80%
- **THEN** il caminetto e il fuoco si riconoscono e non sono nascosti dalla mucca

### Requirement: Mucca leggibile sugli sfondi scuri

Sugli sfondi scuri la mucca SHALL avere un alone chiaro che ne distingue il
profilo dal fondo, nella vista e nel PNG. Sugli altri sfondi l'alone SHALL NOT
comparire, salvo che l'utente ne abbia scelto lo spessore (vedi "Alone
configurabile" in `cow-customization`).

#### Scenario: Mucca su Matrix

- **WHEN** lo sfondo è Matrix
- **THEN** testa, orecchie e macchie nere si distinguono dal fondo

### Requirement: Stato dello sfondo condivisibile

Lo sfondo SHALL viaggiare nel param URL `bg` (omesso se di default) e in
localStorage, secondo la regola di sorgente unica dello stato. Un id sconosciuto
SHALL valere come prato. I param `far`, `mid`, `near`, `props` e `scene` SHALL
essere ignorati senza errori.

#### Scenario: Link con sfondo

- **WHEN** un utente apre un link con `?bg=matrix`
- **THEN** lo stage mostra Matrix

#### Scenario: Link della vecchia scenografia

- **WHEN** un utente apre un link con `?msg=muu&far=notte&near=neve`
- **THEN** il fumetto mostra "muu" e lo sfondo è il prato

### Requirement: Export dello sfondo

Il PNG esportato SHALL mostrare lo sfondo corrente come nella vista.

#### Scenario: Export di ogni sfondo

- **WHEN** l'utente esporta con uno qualunque dei sette sfondi
- **THEN** il PNG contiene quello sfondo completo, con i suoi colori e caratteri
