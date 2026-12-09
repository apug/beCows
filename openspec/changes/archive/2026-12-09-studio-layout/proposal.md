## Why

Oggi i controlli stanno sotto la scena, il fumetto si modifica con un toggle
matita/save dentro la scena stessa e l'export cattura solo la scena senza titolo:
l'uso è una sequenza di modalità invece di uno studio di composizione. Con la
scenografia a livelli in arrivo (change `layered-scenography`) i controlli
cresceranno: serve una console laterale stabile e una scena con proporzioni da
telefono, che è il formato naturale del meme condiviso.

## What Changes

- Layout desktop a due colonne: stage scena a sinistra, pannello di controllo a
  destra, lista piatta di controlli (titolo, fumetto, pensiero/parlato, mucca,
  copia link, export).
- Stage a dimensione interna fissa 360×640 (9:16), scalato via transform per
  adattarsi allo spazio disponibile, senza upscale oltre 1: i px degli asset
  restano unità di design valide a ogni viewport. Il fattore di scala si
  calcola in JS (`ResizeObserver`) su un contenitore esterno; l'export cattura
  il wrapper interno non scalato. Rimossa la media query che rimpicciolisce la
  mucca su schermi stretti.
- Composizione fissa dentro lo stage (mucca in basso, fumetto in alto) e
  messaggio limitato a 280 caratteri, perché lo stage non cresce più col
  contenuto.
- Mobile (sotto breakpoint 768px): in verticale il pannello sta sotto la scena,
  **aperto di default** e riducibile alla barra delle schede, così la scena resta
  visibile mentre si modifica; in orizzontale scena e pannello affiancati come
  su desktop. La scena resta 9:16.
- Titolo editabile dal pannello, reso sopra lo stage dentro il wrapper di export;
  **stringa vuota = titolo nascosto** (nessuna checkbox); default il motto attuale
  quando nessun titolo è salvato o passato.
- Textarea del fumetto spostata nel pannello: la scena si aggiorna in realtime a
  ogni keystroke. **BREAKING** (UI): rimossi il toggle matita/save e la textarea
  dentro il fumetto.
- Export on-demand: il bottone genera al click il PNG del wrapper (titolo se
  visibile + stage) a `pixelRatio: 2` e lo scarica; rimosso l'href precalcolato.
  **BREAKING** (UI): il download non è più un'ancora con href pronto.
- Stato titolo condivisibile: `?title=` (assente = motto di default, vuoto =
  nascosto) + localStorage, coerente con msg/style/cow esistenti.
- Sorgente dello stato iniziale unica: se l'URL ha almeno un param di stato
  comanda solo l'URL (campi assenti = default), altrimenti localStorage.
  **BREAKING** (comportamento): un link con un solo param non eredita più gli
  altri campi dallo stato salvato di chi lo apre.
- Scrittura dell'URL con debounce (localStorage resta immediato), per non
  superare il limite di `replaceState` di Safari mentre si digita.
- Non-goal: animazioni, scenografia a livelli (change separato), raggruppamento
  del pannello in sezioni, rapporti d'aspetto personalizzati.

## Capabilities

### New Capabilities

- `studio-layout`: layout studio (stage 9:16 scalato + pannello laterale, in basso
  su mobile verticale), modifica realtime di fumetto e titolo, titolo opzionale
  incluso nell'export, export PNG on-demand del wrapper titolo+stage, stato
  titolo condivisibile, sorgente unica dello stato iniziale.

### Modified Capabilities

(nessuna: `openspec/specs/` è vuoto; le requirement di scenografia vivono nel
change `layered-scenography`, non ancora archiviato)

## Impact

- `src/App.vue`: template ristrutturato (viewport/scaler/wrapper export, stage,
  pannello/drawer), rimossi toggleEdit/output/textarea in scena e la media query
  su `.cow`, export async on-demand, `initialState()` con sorgente unica, persist
  con URL in debounce.
- `src/style.css`: griglia desktop, drawer mobile, scaling dello stage.
- Contratto URL esteso con `title` in retrocompatibilità (link legacy = motto).
- Ordine di implementazione: questo change **prima** di `layered-scenography`,
  il cui design viene aggiornato per dichiarare che gli offset px del catalogo
  vivono nello stage a dimensione fissa qui introdotto.
- README e contesto AGENTS.md aggiornati; nessuna dipendenza nuova.
