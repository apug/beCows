## MODIFIED Requirements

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
