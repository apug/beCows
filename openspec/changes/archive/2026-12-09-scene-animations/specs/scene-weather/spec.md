## MODIFIED Requirements

### Requirement: Scelta di cielo e meteo

La scheda Scenografia SHALL offrire, sotto la scelta dello sfondo:
- il **cielo** tra: com'è, poche nuvole, nuvoloso, coperto, temporale, temporale animato;
- il **meteo** tra: nessuno, pioggia leggera, acquazzone, neve, nebbia, pioggia leggera
  animata, acquazzone animato, neve animata.

Le voci animate SHALL essere varianti distinte da quelle statiche, che restano
invariate (vedi la capability `scene-animations`).

Cielo e meteo SHALL usare due frecce a scorrimento circolare con il nome corrente
visibile. I default SHALL essere "com'è" e "nessuno", che lasciano la scena
identica allo sfondo scelto. Cielo e meteo SHALL essere indipendenti tra loro e
dallo sfondo, e SHALL essere disponibili su tutti gli sfondi, anche al chiuso. Ogni
modifica SHALL aggiornare la scena in tempo reale.

#### Scenario: Default invariato

- **WHEN** l'utente non tocca cielo e meteo
- **THEN** la scena è identica a quella con il solo sfondo scelto

#### Scenario: Combinazione libera

- **WHEN** l'utente sceglie sfondo neve, cielo temporale e meteo neve
- **THEN** la scena mostra nuvole scure e la neve che cade

#### Scenario: Meteo al chiuso

- **WHEN** l'utente sceglie lo sfondo baita e il meteo acquazzone
- **THEN** la pioggia cade anche dentro la baita, senza errori
