## ADDED Requirements

### Requirement: Bordo del fumetto configurabile

Il pannello SHALL offrire la configurazione del bordo del fumetto: spessore e
colore del tratto. Spessore e colore SHALL applicarsi a tutti gli stili (parlato,
pensato e urlato) e alla coda che punta alla mucca. I valori SHALL viaggiare nei
param URL `borderwidth` e `bordercolor` (omessi se di default: spessore 8, colore
`#333`) e in localStorage, come param di stato della regola di sorgente unica. Il
colore SHALL essere accettato solo nella forma `#rrggbb` e lo spessore SHALL essere
limitato a un intervallo; un valore non valido SHALL valere come default. Il bordo
SHALL comparire anche nel PNG esportato, identico alla vista.

#### Scenario: Bordo spesso e colorato

- **WHEN** l'utente imposta lo spessore del bordo a 14 e il colore a rosso
- **THEN** il fumetto (parlato, pensato e urlato) e la coda mostrano il bordo rosso spesso 14, nella vista e nel PNG

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?borderwidth=abc&bordercolor=rosso`
- **THEN** il bordo resta di default (spessore 8, colore `#333`), senza errori visibili

### Requirement: Dimensioni del fumetto configurabili

Il pannello SHALL offrire la configurazione della larghezza e dell'altezza minima
del fumetto. La larghezza SHALL applicarsi a tutti gli stili e SHALL essere
limitata a un intervallo; la coda SHALL restare ancorata al centro orizzontale del
fumetto a ogni larghezza. L'altezza SHALL valere come minimo: il fumetto SHALL NOT
scendere sotto il valore scelto ma SHALL crescere se il testo non ci sta; di
default vale "auto" (solo il contenuto). I valori SHALL viaggiare nei param URL
`bubblewidth` e `bubbleheight` (omessi se di default: larghezza 280, altezza
"auto") e in localStorage, come param di stato della regola di sorgente unica; un
valore non valido SHALL valere come default e uno fuori intervallo SHALL essere
limitato ai limiti. Le dimensioni SHALL valere anche nel PNG esportato.

#### Scenario: Fumetto largo

- **WHEN** l'utente imposta la larghezza a 340
- **THEN** il fumetto è largo 340 in ogni stile e la coda punta ancora alla mucca

#### Scenario: Altezza minima

- **WHEN** l'utente imposta l'altezza minima a 200 e il testo è breve
- **THEN** il fumetto è alto almeno 200; se il testo cresce, il fumetto cresce con lui

#### Scenario: Valore non valido nel link

- **WHEN** un utente apre un link con `?bubblewidth=9999&bubbleheight=abc`
- **THEN** la larghezza è limitata al massimo dell'intervallo e l'altezza vale "auto", senza errori visibili