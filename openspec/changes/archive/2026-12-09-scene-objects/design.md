## Context

Lo stage è un box fisso 360×640 scalato con `transform: scale(k)` (vedi
`studio-layout`); l'export cattura il wrapper interno non scalato con
html-to-image. Oggi la mucca è un SVG reso con `v-html` e ancorato in CSS in basso
al centro (`.cow { bottom: 0 }`), con larghezza `302 * size / 80` px. Il fumetto
calcola il suo `bottom` dall'altezza della mucca. Cappelli e occhiali sono
disegnati dentro alcune teste (`baseball`, `vichingo`, `pirata`) e alcuni occhi
(`matrix`, `sole`, `aviatore`, `vampiro`, `pirata`). Lo stato vive in un oggetto
piatto con la regola di sorgente unica URL / localStorage, e le scritture dell'URL
sono in debounce di 300 ms. Requisiti: vedi `specs/scene-objects` e
`specs/cow-customization`.

## Goals / Non-Goals

**Goals:**
- Un solo modello per tutti gli oggetti, mucca compresa, in unità dello stage.
- Gesti con le sole API del browser (Pointer Events), senza nuove dipendenze.
- Nessun elemento di selezione nel PNG, senza dover deselezionare a mano.
- Link vecchi che mostrano la stessa scena.

**Non-Goals:**
- Undo/redo, multiselezione, gruppi, snap a griglia o guide di allineamento.
- Spostamento con le frecce della tastiera (la tastiera ha gli slider e i bottoni
  dell'elenco).

## Decisions

1. **Modello degli oggetti.** `objects: [{ id, x, y, s, r, f }]` ordinato dal fondo
   al davanti: `x`, `y` centro dell'oggetto in px dello stage (0..360, 0..640), `s`
   dimensione in % della misura di design, `r` gradi −180..180, `f` specchiato. La
   mucca è la voce con id `mucca`. Unità dello stage e non dello schermo: la scena è
   la stessa a ogni viewport, nel PNG e nei link. Alternativa scartata: percentuali
   dello stage, più fragili con oggetti di proporzioni diverse.

2. **Rendering.** Un livello `.objects` (inset 0) nello stage, sotto il fumetto; un
   `div` per oggetto con `left: x; top: y; transform: translate(-50%, -50%)
   rotate(r) scale(±s/100, s/100)`. L'ordine DOM è lo z-index. L'SVG di ogni oggetto
   è reso con `v-html` solo da id validati del catalogo; la trasformazione sta sul
   `div`, quindi muovere un oggetto non rigenera il suo SVG. La mucca smette di
   essere ancorata in CSS: la sua posizione di default è `x = 180`, `y = 640 −
   h/2`, con `h` l'altezza a 80%. Il param `size` dei link vecchi calcola `y` così
   che la mucca resti appoggiata in basso come prima.

3. **Gesti con Pointer Events.** `pointerdown` su un oggetto lo seleziona e cattura
   il puntatore (`setPointerCapture`). Le coordinate passano in unità dello stage
   con `(clientX − rect.left) / k`, dove `rect` è il box dello stage e `k` la scala
   corrente. Casi:
   - un puntatore sull'oggetto: trascinamento (delta del puntatore);
   - un puntatore sulla maniglia: rotazione = angolo iniziale + (angolo corrente −
     angolo di partenza) attorno al centro; scala = scala iniziale × distanza
     corrente / distanza di partenza;
   - due puntatori: stessa formula usando il segmento tra le due dita.

   I limiti (centro dentro lo stage, scala nell'intervallo dell'oggetto) si
   applicano a ogni movimento. `touch-action: none` sullo stage impedisce scroll e
   zoom della pagina durante i gesti; lo stage non ha altri contenuti da scorrere.
   Alternativa scartata: librerie come interact.js o Moveable, una dipendenza per
   poche decine di righe e un comportamento da adattare comunque alla scala `k`.

4. **Persistenza durante i gesti.** Durante un gesto lo stato si aggiorna a ogni
   movimento per la vista, ma localStorage e URL si scrivono solo al `pointerup`:
   scrivere a ogni `pointermove` è inutile e su Safari si urterebbe il limite di
   `replaceState`.

5. **Selezione fuori dal PNG.** Cornice e maniglia sono elementi con una classe
   dedicata; `toPng` riceve un `filter` che li esclude. Alternativa scartata:
   deselezionare prima dell'export, che fa sparire la selezione per un attimo e
   dipende dal tempismo del re-render.

6. **Fumetto agganciato.** Il fumetto resta fuori dal livello oggetti ed è sempre
   sopra. Il suo `bottom` viene dalla cima della mucca-oggetto (`y − h·s/2`, senza
   contare la rotazione); il fumetto si centra su `x` della mucca, limitato dentro
   lo stage, e la coda si sposta in orizzontale per puntare a `x` anche quando il
   fumetto è fermo sul bordo. Non eredita rotazione, scala né specchio.

7. **Catalogo oggetti `src/objects.js`.** Ogni voce ha `id`, `label`, `tags`
   (sinonimi per la ricerca), `svg` con un `viewBox` ritagliato sul disegno e la
   larghezza di design `w` in px dello stage. Cappelli e occhiali degli slot si
   importano da `cow.js` e si avvolgono con un `viewBox` ritagliato attorno al
   disegno, così ogni disegno esiste una volta sola. Ricerca: normalizzazione
   NFD senza diacritici, minuscolo, `includes` su nome e sinonimi.

8. **Param `obj`.** Formato `id.x.y.s.r.f` con `~` tra gli oggetti, ordine dal fondo
   al davanti, interi (per esempio `palma.60.420.100.0.0~mucca.180.470.80.0.0`).
   `.` e `~` non si codificano in URL, quindi il link resta leggibile. Parsing
   tollerante: segmenti malformati o id sconosciuti scartati, numeri limitati,
   mucca aggiunta se manca, massimo 20 oggetti oltre la mucca. Il param è omesso
   quando c'è solo la mucca in posizione di default. Alternativa scartata: JSON in
   base64, illeggibile e più lungo.

9. **Slot Cappello e Occhiali in `cow.js`.** Due nuovi cataloghi `HATS` e
   `GLASSES` disegnati nelle coordinate della testa e resi dentro il gruppo ruotato,
   sopra gli occhi. Gli occhiali di oggi vanno ridisegnati come montatura e lenti,
   senza il bianco degli occhi. Ogni occhiale espone i default delle lenti
   (`lens: { color, alpha }`) e una funzione che disegna le lenti con un colore e
   un'opacità (`fill-opacity`). Lo specchio dell'aviatore resta come sfumatura sotto
   la tinta; il codice di Matrix resta sopra. Alias in `validHead` e `validEyes` per
   gli id rimossi: restituiscono testa e occhi di base più l'accessorio, applicato
   solo se `hat` o `glasses` non sono espliciti. Lo stato delle lenti è `null` quando
   vale il default: cambiando occhiale torna a `null`.

10. **Popover nel pannello.** Un `div` posizionato in assoluto sotto il bottone a
    ingranaggio, dentro il contenitore del pannello che scorre. Così scorre con la
    sua riga, non esce dal pannello e non copre mai la scena. All'apertura si porta
    in vista con `scrollIntoView({ block: 'nearest' })`. Chiusura con Esc, con il
    bottone, con un `pointerdown` fuori, o aprendo l'altro popover; un solo
    popover aperto. Alternativa scartata: l'attributo nativo `popover`, che apre nel
    top layer sopra tutta la pagina e su mobile coprirebbe la scena; l'anchor
    positioning CSS non è ancora affidabile su tutti i browser.

11. **Finestra di aggiunta con `<dialog>` nativo.** `showModal()` dà focus trap,
    Esc e sfondo oscurato senza codice; a tutto schermo sotto 768px via CSS. Il focus
    torna al bottone "Aggiungi" alla chiusura. La finestra può coprire la scena:
    serve solo a scegliere.

12. **Slider dell'oggetto selezionato.** Dimensione e rotazione nel tab Oggetti
    leggono e scrivono l'oggetto selezionato; per la mucca la dimensione è limitata
    a 20..150. Sostituiscono lo slider "Dimensione mucca" della scheda Mucca.

## Risks / Trade-offs

- [html-to-image e trasformazioni CSS su `div` con SVG `v-html`] → verifica nel
  PNG di rotazione, scala e specchio, compresa la scala negativa.
- [Seconda dita fuori dall'oggetto durante il pinch] → il pinch si aggancia
  all'oggetto selezionato anche se il secondo dito cade fuori, purché il primo sia
  partito sull'oggetto.
- [Oggetti piccoli difficili da prendere col dito] → area di presa minima di 44 px
  sullo schermo, ottenuta con un bordo trasparente attorno agli oggetti piccoli.
- [Ricerca con sinonimi incompleti] → i sinonimi sono dati nel catalogo e si
  arricchiscono senza toccare il codice.
- [Link `obj` lunghi con molti oggetti] → limite di 20 oggetti, circa 20 caratteri
  ciascuno.
- [Fumetto ignora la rotazione della mucca] → con la mucca molto ruotata il
  fumetto può staccarsi dalla testa; accettato per tenere il testo leggibile.
- [Archiviazione] → il delta di `cow-customization` modifica requirement che oggi
  vivono nel change `cow-customization`: archiviare prima quello, poi questo.

## Migration Plan

- Nessun dato lato server. I link e lo stato salvato vecchi si leggono con gli alias
  di testa e occhi e con `size` come dimensione della mucca.
- Rollback: revert del merge; i link nuovi con `obj`, `hat`, `glasses`, `lenscolor`,
  `lensalpha` aperti con la versione vecchia ignorano i param sconosciuti.
