# control-panel Specification

## Purpose
Definisce come il pannello di controllo di beCows raggruppa i controlli in schede
per argomento e tiene sempre disponibili le azioni di condivisione ed export.

## Requirements

### Requirement: Schede per argomento

Il pannello SHALL offrire quattro schede, in quest'ordine: testo (titolo, fumetto,
dimensione testo, stile e opzioni del balloon), mucca (corpo, testa, occhi,
accessori, rotazione della testa, alone), scenografia (sfondo, cielo, meteo),
oggetti (archivio ed elenco dei livelli). SHALL essere visibili solo i controlli
della scheda selezionata. All'apertura SHALL essere selezionata la scheda testo.

#### Scenario: Cambio scheda

- **WHEN** l'utente seleziona la scheda mucca
- **THEN** compaiono corpo, testa, occhi, accessori e rotazione, e spariscono i controlli del testo

#### Scenario: Valori conservati

- **WHEN** l'utente scrive nel fumetto, passa alla scheda scenografia e torna a testo
- **THEN** il testo scritto è ancora nel campo e nello stage

#### Scenario: Apertura da un link

- **WHEN** un utente apre un link con una mucca personalizzata
- **THEN** la scheda selezionata è testo

### Requirement: Schede a icone

Ogni scheda SHALL mostrare solo un'icona: carattere per testo, testa di mucca per
mucca, immagine per scenografia. La scheda selezionata SHALL essere distinguibile
a colpo d'occhio. Ogni scheda SHALL avere un nome accessibile e mostrarlo al
passaggio del puntatore.

#### Scenario: Nome al passaggio del puntatore

- **WHEN** l'utente si ferma con il puntatore sulla testa di mucca
- **THEN** compare il nome "Mucca"

### Requirement: Uso da tastiera

Le schede SHALL essere selezionabili da tastiera, con le frecce sinistra e destra
per passare da una all'altra in modo circolare.

#### Scenario: Freccia destra

- **WHEN** il focus è sulla scheda scenografia e l'utente preme freccia destra
- **THEN** la scheda testo diventa selezionata e riceve il focus

### Requirement: Azioni sempre visibili

"Copia link" e "Scarica PNG" SHALL essere visibili e utilizzabili con qualunque
scheda selezionata, senza scorrere, su desktop e nel drawer mobile.

#### Scenario: Finestra bassa

- **WHEN** la finestra è alta 550 px e l'utente seleziona la scheda mucca
- **THEN** i controlli scorrono nel pannello mentre schede e azioni restano visibili
