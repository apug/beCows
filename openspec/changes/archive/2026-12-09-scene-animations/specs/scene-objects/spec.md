## MODIFIED Requirements

### Requirement: Sfondi selezionabili con frecce

La scheda Scenografia SHALL offrire la scelta dello sfondo tra: prato, notte
stellata, spiaggia tropicale, surf, tramonto in montagna, Matrix, sott'acqua, baita,
neve, città, villaggio di campagna, Matrix animato, tramite due frecce a scorrimento circolare con
il nome dello sfondo corrente visibile tra le due. Ogni sfondo SHALL essere un
disegno vettoriale, statico salvo Matrix animato (capability `scene-animations`), che riempie lo stage 360×640, identico a ogni render e
nel PNG esportato; i soggetti SHALL stare ai lati o in alto, lasciando visibile la
mucca al centro. Un id sconosciuto o assente SHALL valere come prato (default).

#### Scenario: Sfondo città

- **WHEN** l'utente sceglie lo sfondo "città"
- **THEN** lo stage mostra i palazzi ai lati con le finestre e la strada in basso, e la mucca resta visibile al centro

#### Scenario: Sfondo villaggio di campagna

- **WHEN** l'utente sceglie lo sfondo "villaggio di campagna"
- **THEN** lo stage mostra colline, casette col tetto rosso, una chiesa con campanile e un recinto, e la mucca resta visibile al centro

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?bg=metropoli`
- **THEN** lo sfondo è il prato, senza errori visibili
