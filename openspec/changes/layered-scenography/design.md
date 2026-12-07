## Context

Vedi proposal.md per motivazione e scope. Stato attuale rilevante: `.mainView` è un
div con `background-color` cielo + strip `cow1-bg.png` (15×383, repeat-x, in basso);
la mucca è un PNG trasparente ancorato in basso; l'export è `html-to-image` su
`.mainView`; lo stato (msg/style/cow) viaggia in query param con fallback
localStorage e persistenza a ogni modifica. La strip prato è opaca (cielo cotto
dentro): come livello coprirebbe far e mid, va keyata una volta sola.

## Goals / Non-Goals

**Goals:**

- Scene statiche componibili con quattro slot e catalogo, zero dipendenze nuove.
- Export e link legacy invariati nel comportamento.
- Contratto di ancoraggio dichiarato dai dati, non sparso nel CSS.

**Non-Goals:**

- Animazioni e il relativo spike "export congela l'istante" (spec futura).
- Mix&match di singoli oggetti dentro props, gate stagionali, parallax, editor di scene.

## Decisions

1. **Catalogo come modulo dati** (`src/scenography.js`): ordine slot
   `[far, mid, near, props]`, varianti `{id, kind, anchor, offset, height, repeat,
   asset}`, preset come quaterne. Alternativa scartata: scene come immagini cotte
   (esplosione combinatoria degli asset); props come lista di oggetti con regole
   per oggetto (scartata dall'utente: strip cotti, un id per slot).
2. **Rendering a div impilati** dentro `.mainView` (position relative), un div per
   slot in ordine z. far full-bleed (colore/gradiente o SVG inline); mid/near strip
   o bande ancorate in basso con offset dichiarati; props PNG posizionati
   dall'ancora (basso o cielo). Alternativa scartata: canvas unico (export e DOM
   più complessi) e background multipli su un solo div (ancoraggi per livello
   scomodi, animazioni future più difficili).
3. **SVG inline come stringhe nel catalogo**, rese con `v-html` nel div del
   livello: contenuto unico e fidato (nessun input utente), zero request extra,
   palette condivisa come costanti. Alternativa scartata: file .svg separati
   (request extra e palette duplicata a questa scala).
4. **Contratto di ancoraggio in numeri dichiarati**: ogni variante near dichiara
   `horizon` (px della linea d'orizzonte dal fondo); mid si ancora in basso con
   offset = horizon della variante near attiva; props dichiarano `bottom` o `sky`
   con offset proprio. Gli asset rispettano il contratto in produzione; un check
   visivo per preset lo verifica. Alternativa scartata: allineamento a runtime
   misurando i pixel (magia implicita, fragile).
5. **Strip prato riusata ma keyata**: chroma-key del cielo cotto (stessa pipeline
   usata per la mucca) → banda prato con sopra trasparente. Il preset classica
   replica i pixel attuali. Alternativa scartata: prato ridisegnato in CSS
   (perderebbe la strip originale senza guadagno).
6. **URL canonico esplicito**: la persistenza scrive sempre `far/mid/near/props`;
   `?scene=` è zucchero solo in ingresso, espanso al load. Alternativa scartata:
   persistere il nome preset quando la quaterna coincide (due forme canoniche,
   più codice e più casi).
7. **Export invariato**: `toPng(.mainView)` cattura i livelli DOM same-origin e gli
   SVG inline senza lavoro nuovo. Nessuna animazione → nessun problema di freeze.

## Risks / Trade-offs

- [Asset oggetti incoerenti col cartoon flat] → palette come costanti condivise,
  vincolo di stile flat; produzione PNG con chroma-key se sfondo cotto.
- [Orizzonti disallineati tra varianti] → contratto numerico + check visivo per
  ogni preset prima del merge; offset centralizzati nel catalogo.
- [Strip legacy opaca che copre i livelli] → keying una tantum con verifica alpha
  agli angoli prima di riusarla.
- [`v-html` con stringhe SVG] → solo stringhe del catalogo fidato, mai input
  utente o URL nel markup.
- [URL più lunghi con msg + 4 param] → accettato: msg era già il parametro lungo;
  nessuna perdita di condivisibilità.

## Migration Plan

1. Keying della strip prato e introduzione catalogo + livelli con preset classica
   equivalente ai pixel attuali (nessun cambiamento visibile).
2. Selettori, preset natale, param URL e localStorage estesi.
3. Rollback = revert del commit: i link con param scena ignorati degradano a
   classica (param sconosciuti innocui), i link legacy restano validi in entrambe
   le direzioni.

## Open Questions

- Origine dei PNG oggetti (disegno a mano vs AI-gen con palette imposta): scelta
  di produzione, non cambia spec, approccio né granularità dei task.
