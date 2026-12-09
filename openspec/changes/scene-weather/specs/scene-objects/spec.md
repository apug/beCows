## MODIFIED Requirements

### Requirement: Archivio iniziale

L'archivio SHALL contenere almeno: cappello da cowboy, corona, cappello da festa,
pizza, ciambella, boccale di birra, cuore, stella, scritta "POW!", scritta
"BOOM!", pesce, pulcino, ombrellone, pallone da spiaggia, palma, occhiali da sole,
fucile, carro armato, fungo atomico, disco volante, alieno verde, alieno grigio,
fulmine stilizzato, fulmine realistico (scarica ramificata bianca con alone azzurro),
più tutti i cappelli e gli occhiali disponibili negli slot della mucca. Gli oggetti
SHALL essere disegni vettoriali nello stile a cartone della mucca, identici su
ogni dispositivo e nel PNG.

#### Scenario: Oggetti richiesti presenti

- **WHEN** l'utente apre la finestra di aggiunta senza scrivere nulla
- **THEN** la griglia mostra tutti gli oggetti dell'archivio, compresi disco volante, alieno verde e alieno grigio

#### Scenario: Fulmini come oggetti

- **WHEN** l'utente cerca "saetta" e aggiunge due fulmini, uno grande e uno piccolo
- **THEN** la scena mostra due fulmini indipendenti, ognuno spostabile, ruotabile e ordinabile davanti o dietro la mucca
