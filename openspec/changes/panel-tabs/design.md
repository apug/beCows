# Design

## Context

Il pannello in `src/App.vue` è un `aside` in colonna con scorrimento proprio, che
sotto i 768 px diventa un drawer. Le icone sono FontAwesome 5, registrate in
`src/main.js`. Vedi proposal.md per le motivazioni.

## Goals / Non-Goals

**Goals:**
- Stessa struttura per desktop e drawer.

**Non-Goals:**
- Un componente "tabs" generico o una libreria di interfaccia.

## Decisions

1. **Schede in `App.vue`** con un campo `tab` locale, non in URL né in
   localStorage. Alternativa scartata: router o parametro URL (la scheda non è
   parte del meme).
2. **`v-show` sui tre gruppi**: i controlli restano montati e conservano valore e
   focus logico.
3. **Ruoli ARIA** `tablist`/`tab`/`tabpanel`, `aria-selected`, `aria-label` e
   `title` per il nome; tabindex solo sulla scheda attiva, frecce per spostarsi.
4. **Icone**: `font` e `image` di FontAwesome. La testa di mucca è un piccolo SVG
   monocromatico (`currentColor`) scritto in `App.vue`. Alternative scartate:
   aggiornare a FontAwesome 6 per una sola icona; riusare la testa a colori della
   mucca (illeggibile a 20 px).
5. **Layout in tre fasce**: schede in alto, contenuto che scorre, azioni in
   basso. Scorre solo la fascia centrale, non più tutto il pannello.
6. Sostituisce la posizione del controllo "Sfondo" decisa in
   `selectable-background` (sopra "Testa"): ora sta nella scheda scenografia.

## Risks / Trade-offs

- [La scheda scenografia ha un solo controllo] → accettato: è il posto per ciò che
  riguarda lo sfondo.
- [Icone non chiare senza testo] → nome al passaggio del puntatore e per i lettori
  di schermo; l'utente approva a video la testa di mucca.
- [Su schermi touch non c'è il passaggio del puntatore] → accettato con tre sole
  schede.
