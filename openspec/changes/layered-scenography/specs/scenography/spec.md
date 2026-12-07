## Purpose

Definisce lo sfondo componibile di beCows: quattro slot di scenografia con catalogo
di varianti, preset nominati, composizione libera e stato scena condivisibile,
mantenendo l'export PNG della scena composta.

## ADDED Requirements

### Requirement: Composizione a quattro slot

Il sistema SHALL rendere lo sfondo come quattro livelli ordinati (`far`, `mid`,
`near`, `props`), ognuno selezionato tramite un id di variante del catalogo.
Un id non presente nel catalogo SHALL essere sostituito dal valore che il preset
`classica` assegna a quello slot, senza errori visibili.

#### Scenario: Scena valida renderizzata a livelli

- **WHEN** l'utente apre una scena con `far=notte`, `mid=montagne-neve`, `near=neve`, `props=slitta`
- **THEN** lo sfondo mostra i quattro livelli sovrapposti nell'ordine far, mid, near, props, con la mucca e il fumetto davanti a tutti

#### Scenario: Id sconosciuto in un link

- **WHEN** l'utente apre un link con `mid=drago` (id inesistente nel catalogo)
- **THEN** lo slot mid usa il valore del preset classica per quello slot e gli altri slot restano quelli richiesti dal link

### Requirement: Contratto di ancoraggio dei livelli

Ogni variante SHALL dichiarare ancora e ripetizione (full-bleed, orizzonte, basso
con repeat-x, cielo o basso per props). Il sistema SHALL posizionare i livelli
secondo tale contratto: la base dei livelli mid SHALL coincidere con la linea
d'orizzonte del livello near, e i livelli near SHALL essere ancorati in basso.

#### Scenario: Orizzonte allineato

- **WHEN** una scena combina una variante mid (montagne) con una variante near (prato o neve)
- **THEN** la base delle montagne poggia sulla linea d'orizzonte del livello near, senza galleggiare né sprofondare

#### Scenario: Props ancorati per variante

- **WHEN** la scena usa `props=slitta` oppure `props=camino-calze`
- **THEN** la slitta è posizionata nella regione cielo e il camino+calze nella regione bassa, secondo l'ancora dichiarata dalla variante

### Requirement: Composizione libera

L'utente SHALL poter selezionare indipendentemente la variante di ciascuno dei
quattro slot tramite controlli dedicati. La modifica di uno slot SHALL NOT
modificare gli altri tre.

#### Scenario: Cambio di un solo slot

- **WHEN** l'utente cambia il selettore dello slot near da prato a neve
- **THEN** far, mid e props restano invariati e il PNG esportabile riflette il nuovo near

### Requirement: Preset nominati

Il sistema SHALL offrire preset nominati che si espandono in una quaterna completa
di varianti. La selezione di un preset SHALL impostare tutti e quattro gli slot.
Il preset `classica` SHALL riprodurre lo sfondo precedente al change, cioè quello
dello stage introdotto da `studio-layout` (cielo diurno, nessun mid, prato,
nessun props).

#### Scenario: Selezione preset

- **WHEN** l'utente seleziona il preset `interno-natale`
- **THEN** i quattro selettori mostrano le varianti del preset (muro, nessun mid, parquet, camino+calze) e la scena renderizzata corrisponde

#### Scenario: Compatibilità visiva del preset classica

- **WHEN** l'utente apre l'app senza parametri di scena
- **THEN** lo sfondo è visivamente equivalente a quello precedente al change (cielo diurno e strip prato)

### Requirement: Stato scena condivisibile e retrocompatibile

Lo stato scena SHALL viaggiare nei param URL `far`, `mid`, `near`, `props`;
`scene=<preset>` SHALL essere accettato in ingresso come scorciatoia che espande
la quaterna. I param di scena (`far`, `mid`, `near`, `props`, `scene`) SHALL
contare come param di stato per la regola di sorgente unica di `studio-layout`:
se l'URL contiene almeno un param di stato, i param di scena assenti SHALL
valere come il preset `classica`; se l'URL non contiene alcun param di stato, il
sistema SHALL ripristinare l'ultima scena salvata in localStorage, o `classica`
se non ce n'è una. La persistenza SHALL scrivere i quattro param espliciti.

#### Scenario: Link condiviso ripristina la scena

- **WHEN** un utente apre in una sessione nuova un link con `?far=notte&mid=montagne-neve&near=neve&props=slitta`
- **THEN** la scena renderizzata è esattamente quella quaterna, senza intervento dell'utente

#### Scenario: Scorciatoia preset in ingresso

- **WHEN** un utente apre `?scene=notte-natale`
- **THEN** la scena è la quaterna del preset e l'URL viene canonicalizzato nei quattro param espliciti

#### Scenario: Link legacy senza scena

- **WHEN** un utente che ha salvato in localStorage la scena `notte-natale` apre un link con soli `msg`, `style`, `head`
- **THEN** la scena è il preset classica, non quella salvata, e messaggio, stile e mucca sono quelli del link

#### Scenario: Ritorno senza link ripristina la scena salvata

- **WHEN** un utente che ha composto la scena `interno-natale` riapre l'app senza param nell'URL
- **THEN** la scena è `interno-natale`, ripristinata da localStorage

### Requirement: Export PNG della scena composta

Il download SHALL produrre un PNG che include tutti e quattro i livelli della
scena corrente oltre a mucca e fumetto. La scena SHALL essere statica: nessuna
animazione è richiesta né garantita da questa capability.

#### Scenario: Export di una scena indoor

- **WHEN** l'utente esporta il PNG con preset `interno-natale` e un messaggio nel fumetto
- **THEN** il file scaricato è un PNG valido che mostra muro, parquet, camino+calze, mucca e fumetto
