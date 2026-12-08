## Context

Vedi proposal.md per motivazione e scope. Questo change parte dallo stato lasciato
da `studio-layout` (prerequisito): stage a dimensione interna fissa 360×640 con
`background-color` cielo + strip `cow1-bg.png` (15×383, repeat-x, in basso); la
mucca è un PNG trasparente ancorato in basso; l'export è `toPng` on-demand sul
wrapper titolo+stage non scalato; lo stato (msg/style/cow/title) viaggia in query
param o localStorage secondo la regola di sorgente unica, con URL scritto in
debounce. La strip prato è opaca (cielo cotto dentro): come livello coprirebbe
far e mid, va keyata una volta sola.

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
2. **Rendering a div impilati** dentro lo stage di `studio-layout` (position
   relative, 360×640), un div per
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
   misurando i pixel (magia implicita, fragile). Gli offset in px sono unità di
   design dello stage a dimensione interna fissa (360×640, 9:16) introdotto dal
   change `studio-layout`, scalato via transform: valgono a ogni viewport perché
   la dimensione interna dello stage non cambia. Ordine di implementazione:
   `studio-layout` prima di questo change.
5. **Strip prato riusata ma ritagliata**: la strip ha cielo uniforme `#89BDE2`
   sulle righe 0–171 e prato da riga 172. Il keying del cielo con ImageMagick
   funziona, ma lascia solo trasparenza sopra l'orizzonte: si ritaglia invece la
   banda prato (`magick cow1-bg.png -crop 15x211+0+172 +repage prato.png`), che ha
   l'orizzonte sul bordo superiore (horizon = 211). Il cielo cotto era più chiaro
   del colore dello stage: col ritaglio sparisce anche quel seam. Il preset
   classica replica lo stage di `studio-layout` meno il seam. Alternativa scartata: prato ridisegnato in CSS
   (perderebbe la strip originale senza guadagno).
6. **URL canonico esplicito**: la persistenza scrive sempre `far/mid/near/props`
   (con il debounce di `studio-layout`); `?scene=` è zucchero solo in ingresso,
   espanso al load. `far/mid/near/props/scene` entrano nell'elenco dei param di
   stato della regola di sorgente unica: un link con soli param di scena usa i
   default per msg/style/cow/title, un link legacy senza param di scena usa
   `classica`. Alternativa scartata: persistere il nome preset quando la quaterna
   coincide (due forme canoniche, più codice e più casi).
7. **Export invariato rispetto a `studio-layout`**: il `toPng` on-demand sul
   wrapper titolo+stage cattura i livelli DOM same-origin e gli SVG inline senza
   lavoro nuovo. Nessuna animazione → nessun problema di freeze.
8. **Selettori nel pannello**: sezione "Scena" (preset + 4 slot) dopo il selettore
   della mucca; è il raggruppamento che `studio-layout` (decisione 6) aveva
   rinviato a questo change. Il resto del pannello resta lista piatta.

## Risks / Trade-offs

- [Asset oggetti incoerenti col cartoon flat] → oggetti disegnati in SVG inline
  come la mucca, stesso stile flat; scelta presa in implementazione al posto dei
  PNG trasparenti previsti, perché non c'era una fonte di PNG e l'SVG segue lo
  stesso contratto di ancoraggio.
- [Orizzonti disallineati tra varianti] → contratto numerico + check visivo per
  ogni preset prima del merge; offset centralizzati nel catalogo.
- [Strip legacy opaca che copre i livelli] → ritaglio della sola banda prato,
  verificato con probe dei pixel in alto e in basso.
- [`v-html` con stringhe SVG] → solo stringhe del catalogo fidato, mai input
  utente o URL nel markup.
- [URL più lunghi con msg + 4 param] → accettato: msg era già il parametro lungo;
  nessuna perdita di condivisibilità.

## Migration Plan

1. Keying della strip prato e introduzione catalogo + livelli con preset classica
   equivalente ai pixel dello stage di `studio-layout` (nessun cambiamento
   visibile).
2. Selettori, preset natale, param URL e localStorage estesi.
3. Rollback = revert del commit: i link con param scena ignorati degradano a
   classica (param sconosciuti innocui), i link legacy restano validi in entrambe
   le direzioni.

