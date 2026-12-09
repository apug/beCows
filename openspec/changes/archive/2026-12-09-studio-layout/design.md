## Context

Vedi proposal.md per motivazione e scope. Stato attuale: template a colonna unica
(titolo h1, `.mainView`, toolbar sotto); textarea dentro il fumetto con toggle
matita/save; export `toPng(.mainView)` con href precalcolato a ogni persist;
stato msg/style/cow in query param + localStorage. Il change `layered-scenography`
(planning completo, non applicato) introduce livelli con contratto di ancoraggio
in px: questo change gli fornisce il contenitore a dimensione fissa che rende quei
px validi a ogni viewport.

## Goals / Non-Goals

**Goals:**

- Studio a due colonne con stage 9:16 e pannello lista piatta; pannello in basso su mobile verticale.
- Realtime sul DOM, export solo al click: nessuna precomputazione stale.
- Ciò che vedi è ciò che esporti: titolo dentro il wrapper di export.
- Zero dipendenze nuove; link e stato legacy compatibili.

**Non-Goals:**

- Animazioni, livelli scenografia, sezioni nel pannello, rapporti personalizzati,
  editing del titolo direttamente nella scena (solo dal pannello).

## Decisions

1. **Stage a dimensione interna fissa 360×640 + `transform: scale()`**, cap del
   fattore a 1 (nessun upscale). Tutti i px di asset e ancoraggi sono unità di
   design dello stage. Alternative scartate: `aspect-ratio` + misure percentuali
   (riscriverebbe il contratto px di layered-scenography e disallineerebbe gli
   asset raster); canvas (export e DOM più complessi). Il cap a 1 evita raster
   morbido su schermi grandi. Stage (colonna larga al massimo 360) e pannello
   (320) formano un blocco centrato orizzontalmente e allineato in alto, così
   su schermi larghi i controlli restano accanto alla scena.
   Meccanica, in tre elementi annidati:
   - **viewport dello stage** (esterno, nella colonna sinistra): misura lo spazio
     disponibile con un `ResizeObserver`; `k = min(1, w/360, h/H)` dove `H` è
     l'altezza non scalata del wrapper di export (640 + banda titolo). Ha
     dimensioni esplicite `360·k × H·k`, perché `transform` non cambia
     l'ingombro di layout. Il fattore si calcola in JS: in CSS la divisione tra
     lunghezze non ha supporto ampio.
   - **scaler** (intermedio): porta solo `transform: scale(k)` con
     `transform-origin: top left`.
   - **wrapper di export** (interno, non scalato, largo 360): titolo + stage.
     `toPng` punta qui, quindi il PNG non eredita il `transform`.
   Nessuna media query sul viewport agisce sul contenuto dello stage (va rimossa
   l'attuale `@media (max-width: 420px)` su `.cow`): dentro lo stage le misure
   sono sempre unità di design.
2. **Wrapper di export = titolo (se non vuoto) + stage**, ref unico per `toPng`
   con `pixelRatio: 2` → PNG 720×1280 più banda titolo. La banda titolo è larga
   quanto lo stage (360 unità di design), non quanto il viewport. Export
   on-demand: bottone async che genera e scarica via anchor temporaneo; bottone
   disabled durante la generazione. Alternative scartate: href precalcolato
   (stale per costruzione), debounce di re-render a ogni keystroke (costo
   ~100-300 ms per keystroke e finestra di stale comunque presente).
3. **Realtime = sola reattività Vue**: textarea nel pannello legata a `msg`, il
   fumetto nella scena è rendering puro. Rimossi `edit`, `toggleEdit`, `output`.
   Persist a ogni modifica in due tempi: localStorage subito; URL
   (`history.replaceState`) con debounce ~300 ms, perché Safari lancia
   `SecurityError` oltre 100 chiamate in 10 s (raggiungibile digitando veloce,
   incollando o tenendo premuto un tasto). Copia link scrive prima l'URL
   pendente (flush del debounce), così il link copiato non è mai indietro.
4. **Mobile: pannello in basso in verticale, affiancato in orizzontale**:
   sotto 768px e `orientation: portrait` la griglia diventa una colonna, scena
   sopra (riga `minmax(0, 1fr)`) e pannello sotto (alto al massimo 45dvh, scorre
   al suo interno). Lo stage si rimpicciolisce da solo: il `ResizeObserver` del
   viewport misura lo spazio rimasto. Il pannello è **aperto di default**; un
   bottone ⌄/⌃ accanto alle schede lo riduce alla sola barra delle schede (con
   copia link ed export), toccare una scheda lo riapre. `aria-expanded`/
   `aria-controls` sul bottone, Esc riduce. Sotto 768px in `orientation:
   landscape` resta la griglia affiancata del desktop con margini stretti.
   Alternative scartate: drawer laterale in overlay (prima versione: copriva la
   scena proprio mentre si modificava); anteprima in miniatura nel drawer (scena
   resa due volte e comunque piccola); drawer trasparente durante la modifica
   (inutile mentre si scrive).
5. **Titolo vuoto = nascosto**, nessuna checkbox: un solo campo, un solo concetto.
   Semantica URL: `title` assente = motto di default, `title=` vuoto = nascosto,
   altrimenti testo. Default motto come costante condivisa vista/export.
   La persistenza omette `title` quando coincide col motto e scrive `title=`
   esplicito quando è vuoto. Alternativa scartata: checkbox esplicita (un
   controllo in più per lo stesso stato esprimibile col campo).
6. **Pannello lista piatta** nell'ordine: titolo, fumetto, pensiero/parlato,
   mucca, copia link, export. Raggruppamento in sezioni rinviato a quando
   layered-scenography aggiungerà i quattro selettori.
   **Superata** dal change `panel-tabs`: il pannello è diviso in schede.
7. **Ordine dei change**: studio-layout prima di layered-scenography; il design
   di quest'ultimo viene aggiornato (decisione 4) per dichiarare che gli offset
   px vivono nello stage fisso qui introdotto.
8. **Composizione dentro lo stage**: mucca ancorata in basso al centro, fumetto
   in alto al centro. Lo stage ha altezza fissa, quindi il messaggio ha un
   limite: `maxlength` 280 caratteri sulla textarea, e i `msg` più lunghi in
   ingresso (link o localStorage) vengono troncati a 280 al load. Con l'auto-fit
   esistente (`bubbleStyle`, fino a 0.75rem) 280 caratteri stanno sopra la mucca
   senza uscire dallo stage. Alternative scartate: `overflow` con scroll nel
   fumetto (lo scroll non esiste nel PNG, il testo esportato risulterebbe
   tagliato); ulteriore riduzione del font senza minimo (illeggibile).
9. **Sorgente dello stato iniziale: URL o localStorage, mai mescolati.** Se l'URL
   contiene almeno un param di stato (`msg`, `style`, `cow`, `title`), lo stato
   viene solo dall'URL e i campi assenti prendono il default; localStorage si usa
   solo quando l'URL non ne contiene nessuno. Corregge l'attuale fallback per
   campo (`q.get(x) ?? saved.x`), per cui chi apre un link con solo `msg` vede il
   messaggio del mittente con la propria mucca salvata, e con `title` un link
   legacy nasconderebbe il titolo a chi ne ha salvato uno vuoto. L'elenco dei
   param di stato è una costante unica, estesa da layered-scenography con
   `far/mid/near/props/scene`.

## Risks / Trade-offs

- [Scena piccola su mobile verticale col pannello aperto] → pannello limitato al
  45% dell'altezza e riducibile in un tap alla barra delle schede.
- [Latenza export al click (~100-300 ms)] → bottone disabled con feedback durante
  la generazione; percepito come azione, non come lag.
- [Stage piccolo su desktop molto largo per il cap a 1] → accettato: nitidezza
  prima di grandezza; l'export a 2x compensa nella condivisione.
- [Titolo lungo spacca la banda export] → il titolo va a capo nella banda;
  nessuna altezza fissa che clippi il testo.
- [Regressione link legacy] → semantica `title` assente = default copre i link
  esistenti; scenario di spec dedicato.
- [Cambio di comportamento del fallback (decisione 9)] → un link con un solo
  param non eredita più gli altri campi da localStorage: voluto, chi riceve un
  link vede la scena del mittente. Scenario di spec dedicato.
- [Download dopo `await` su iOS Safari] → il clic sull'anchor temporaneo arriva
  dopo `await toPng(...)`: Chrome lo accetta, iOS Safari con un data URL può
  aprire una scheda invece di scaricare. Smoke dedicato su iOS; se fallisce,
  ripiego su `toBlob` + object URL.
- [Font Google con `@import` cross-origin non incorporato] → problema già
  presente, più visibile ora che il titolo è nel PNG. Verifica esplicita nel PNG
  del task di export; se il font manca, si incorpora il font come asset locale.
- [Messaggi oltre 280 caratteri in link esistenti] → troncati al load: perdita
  accettata, il fumetto non poteva comunque mostrarli dentro lo stage.

## Migration Plan

1. Ristrutturazione template/CSS con stage e pannello, comportamento invariato
   nei dati (msg/style/cow).
2. Titolo + realtime + export on-demand; rimozione toggle matita/save.
3. Sorgente unica dello stato iniziale, limite 280 caratteri, URL in debounce.
4. Rollback = revert del commit: i link con `title` ignorato degradano al motto
   (param sconosciuto innocuo), i link legacy restano validi in entrambe le
   direzioni.
