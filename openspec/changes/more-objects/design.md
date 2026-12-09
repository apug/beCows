## Context

In `src/cow.js` le corna sono la costante `HORNS`, concatenata dentro `head` di
classica, lingua, hawaii, cyborg, leone, teschio e zombie; alce ha corna proprie
senza `HORNS`, originale ha corna proprie in un'altra scala. La collana è
`HEADS.hawaii.neck`, disegnata da `cowSvg` fuori dal gruppo ruotato; il fiore
all'orecchio è dentro `head`. Cappelli e occhiali sono già slot (`HATS`, `GLASSES`)
con alias dai vecchi id di testa e occhi (`validCowParts`), e compaiono anche
nell'archivio di `src/objects.js` ritagliati con `HAT_BOX`/`GLASSES_BOX`.

## Goals / Non-Goals

**Goals:**
- Corna e collo come slot, con gli stessi meccanismi di cappello e occhiali.
- Link vecchi identici al pixel (`head=hawaii`, `head=alce`, testa originale).
- Archivio navigabile anche con 80+ oggetti.

**Non-Goals:**
- Corna davanti alla testa: tutte stanno dietro (le orecchie e il cranio coprono la base).
- Sottocategorie, ordinamento o preferiti nell'archivio.
- Ridisegnare le teste esistenti.

## Decisions

**Corna "classiche" = corna proprie della testa.** Ogni voce di `HEADS` ottiene un
campo `horns` (stringa SVG: `HORNS` per quasi tutte, le corna d'osso per il
teschio, quelle in scala per l'originale) e perde le corna dentro `head`. Lo slot
vale `classiche` di default; `cowSvg` disegna `horn.svg ?? h.horns` prima di
`h.head`. Alternativa scartata: uno slot che sostituisce sempre `HORNS` e una
testa originale ridisegnata senza corna proprie; cambierebbe l'aspetto dei link
esistenti.

**Livello corna dietro la testa, nel gruppo ruotato.** Ordine nel gruppo:
corna → testa → occhi → occhiali → cappello. Oggi `HORNS` sta tra orecchie e
cranio; con le corna prima di tutto la testa, le orecchie coprono anche la base
delle corna. Verifica pixel sulla testa classica: le corna standard non toccano le
orecchie, quindi l'aspetto non cambia.

**Collo con parte opzionale sulla testa.** `NECKS` ha voci
`{ id, label, svg, head? }`: `svg` va sul livello collo (fuori dal gruppo
ruotato), `head` si aggiunge dentro il gruppo ruotato subito dopo la testa e prima
degli occhi. Il collo hawaiano ha `svg: lei()` e `head: flower(...)`, quindi
`head=hawaii` diventa classica + collo hawaiano con lo stesso SVG di prima.
Alternativa scartata: fiore come cappello, sparirebbe sotto ogni cappello.

**Alias e precedenza.** `validCowParts` estende la tabella:
`HEAD_ALIASES` aggiunge `alce → {head: classica, horns: alce}` e
`hawaii → {head: classica, neck: hawaii}`. Un param esplicito vince sull'alias,
come per `hat`/`glasses`. La testa risultante da un alias è sempre `classica`.

**Archivio: campo `cat` e chip.** Ogni voce di `OBJECTS` ha `cat` tra un elenco
fisso `CATEGORIES` (id + etichetta). `searchObjects(query, cat)` filtra per
categoria (`null` = tutte) e poi per testo. Le chip sono bottoni con
`aria-pressed` in una fila `overflow-x: auto` su mobile. Corna e colli entrano
nell'archivio come `corna-<id>` e `collo-<id>`, ritagliati con `HORNS_BOX` e
`NECK_BOX` come già cappelli e occhiali, in categoria Accessori; le voci
`classiche` e `nessuno` sono escluse.

**Gruppo Accessori.** Un bottone-intestazione con `aria-expanded`/`aria-controls`
e il riepilogo; il contenuto è il blocco esistente dei selettori. Lo stato aperto
è solo UI (`data`), non persiste. Il popover delle lenti resta dentro il gruppo:
chiudere il gruppo chiude anche il popover.

**Vader come testa, non come cappello.** Con la maschera integrale l'elmo copre
faccia e occhi: come cappello nasconderebbe lo slot Occhi. Diventa una voce di
`HEADS` sul pattern del teschio: elmo + maschera sono il disegno della testa, le
lenti lucide sono incorporate nella maschera e gli occhi dello slot restano sopra
(combinabili, anche l'occhiolino). Corna "classiche" = nessuna (elmo liscio); le
altre corna spuntano da dietro l'elmo. "Chiusi" e "occhiolino" sono voci di `EYES`:
archi scuri sul bianco dell'occhio (su una testa nera un arco da solo non si
vedrebbe); l'occhiolino riusa l'occhio aperto classico a sinistra.

**Veicoli e altri disegni.** Stesso stile degli oggetti esistenti: tratto `INK`,
colori pieni, viewBox stretto attorno al disegno, `w` di default ragionevole per
la scena (60–140 px). Niente gradienti con id (più copie dello stesso oggetto
duplicherebbero gli id), come già fatto per l'ombrellone.

## Risks / Trade-offs

- [Corna nuove che sporgono davanti alle orecchie] → tutte dietro per scelta; si
  verificano a vista su testa classica, originale, teschio e leone.
- [Criniera del leone che copre le corna grandi] → la criniera fa parte della
  testa, quindi sta davanti alle corna: le corna grandi spuntano sopra; accettato.
- [Archivio lento da caricare con ~90 SVG inline] → le miniature sono stringhe
  statiche già in memoria; nessuna rete. Verifica a vista che l'apertura resti
  immediata su mobile.
- [Collisioni di id SVG] → niente `id` dentro i disegni degli oggetti; il self-check
  lo verifica.

## Migration Plan

Nessuna migrazione dati: localStorage con `head: 'alce'` o `'hawaii'` passa dagli
alias come i link. Rollback = revert del commit.
