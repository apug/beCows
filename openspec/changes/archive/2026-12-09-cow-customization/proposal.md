## Why

La mucca è un unico PNG (`cow1.png`) con testa, occhi e corpo fusi: l'unica
personalizzazione possibile è un filtro colore sull'intera immagine. Occhi
intercambiabili, teste con accessori e una testa che ruota richiedono parti
separate. Ridisegnarla a livelli ora, prima della scenografia, evita di farlo
dopo con più controlli nel pannello da riorganizzare.

## What Changes

- Mucca ridisegnata come SVG inline a livelli, in ordine z: corpo, collo, testa,
  occhi. Lo stile resta flat e simile al PNG attuale, non identico.
  **BREAKING** (visivo): la mucca classica cambia aspetto rispetto al PNG.
- Teste selezionabili: classica, lingua fuori, corna da alce, cappellino da
  baseball, elmo vichingo, hawaiana (collana di fiori e fiore all'orecchio),
  cyborg (abrasioni che mostrano il metallo), criniera da leone, teschio,
  zombie, pirata (tricorno e orecchino).
- Corpi selezionabili: classico, scheletro, zombie, pirata con gamba di legno;
  param URL `body`.
  Una testa può avere una parte "collo" (la collana) che resta ferma quando la
  testa ruota.
- Quattordici tipi di occhi (classici, sorpresi, assonnati, strabici, arrabbiati, a
  cuore, occhiali da sole stile Matrix, cyborg con un occhio a luce rossa,
  occhiali da sole neri, aviatore a specchio, occhialini da vampiro, orbite
  vuote, zombie, benda da pirata), indipendenti dalla testa, scelti nel pannello con frecce ◀ ▶ che
  scorrono la lista in modo circolare.
- Alone attorno alla mucca con spessore (automatico: solo sugli sfondi scuri),
  colore e sfocatura regolabili, incluso nel PNG.
- Rotazione della testa da −180° a +180°: occhi e accessori ruotano con la
  testa, corpo e collo restano fermi.
- La scelta del colore (Classica, Bruna, Rosa) viene rimossa. **BREAKING**: il
  param `cow` dei link esistenti è ignorato. Anche la testa si sceglie con le
  frecce ◀ ▶.
- Stato condivisibile: nuovi param URL `head`, `eyes`, `rot` nella regola di
  sorgente unica di `studio-layout`, più localStorage; assenti o non validi =
  testa classica, occhi classici, 0°.
- Dimensione della mucca dal 20% al 100% (default 80%), param URL `size`.
- Export PNG invariato: la mucca personalizzata finisce nel PNG come il resto
  dello stage.
- Non-goal: animazioni, parti caricate dall'utente, mix libero di accessori
  dentro una testa (una testa = un pacchetto), rotazione del corpo, editor di
  forme.

## Capabilities

### New Capabilities

- `cow-customization`: mucca a livelli con teste, occhi e rotazione della testa
  selezionabili dal pannello, stato condivisibile via URL e
  localStorage, incluso nell'export.

### Modified Capabilities

(nessuna: `openspec/specs/` è vuoto; `studio-layout` non è ancora archiviato e
la regola di sorgente unica viene solo estesa con nuovi param, senza cambiarla)

## Impact

- Nuovo modulo `src/cow.js` (parti SVG e catalogo teste/occhi).
- `src/App.vue`: rendering SVG della mucca nello stage al posto dello sfondo PNG,
  controlli testa/occhi/rotazione nel pannello, param `head`/`eyes`/`rot`.
- `src/assets/cow1.png` rimosso.
- Ordine di implementazione: dopo `studio-layout`, prima di
  `layered-scenography` (la cui sezione "Scena" va comunque dopo i controlli
  della mucca).
- README e contesto AGENTS.md aggiornati; nessuna dipendenza nuova.
