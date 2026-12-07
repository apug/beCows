## Context

Vedi proposal.md per motivazione e scope. Stato attuale (dopo `studio-layout`):
la mucca è un `div.cow` nello stage 360×640, alto 332, con `cow1.png` (302×332)
come background ancorato in basso al centro; le varianti Bruna/Rosa sono filtri
CSS (`sepia`/`saturate`/`hue-rotate`) sul div; lo stato vive in `initialState()`
con l'elenco `STATE_PARAMS` e la regola di sorgente unica; l'export è `toPng` del
wrapper non scalato. Un prototipo SVG a livelli (6 teste, 6 occhi, rotazione,
collana sul collo) è stato verificato nel browser prima di questo change.

## Goals / Non-Goals

**Goals:**

- Parti SVG come dati in un modulo, composizione dichiarata e non sparsa nel template.
- Zero dipendenze nuove; export e link esistenti invariati nel comportamento.

**Non-Goals:**

- Fedeltà al pixel con `cow1.png`; parti personalizzabili dall'utente; animazioni.

## Decisions

1. **Parti SVG come stringhe in `src/cow.js`**: `BODY`, `HEADS` (lista di
   `{id, label, head, neck?}`), `EYES` (lista di `{id, label, svg}`) e una
   funzione `cowSvg({head, eyes, rot})` che restituisce l'SVG completo. Palette
   come costanti condivise del modulo. Reso con `v-html` in un div del template.
   Stessa scelta della decisione 3 di `layered-scenography`: contenuto fidato,
   zero request. Alternative scartate: un componente Vue per parte (più file e
   boilerplate per forme statiche); file `.svg` separati (request extra, palette
   duplicata, rotazione da comporre comunque in un SVG unico).
2. **Sistema di coordinate unico**: viewBox `0 -14 300 352` (lo spazio sopra lo 0
   ospita corna da alce ed elmo), SVG largo 302 e ancorato in basso al centro
   dello stage come il PNG attuale. Tutte le parti condividono le coordinate:
   nessun offset per parte.
3. **Ordine z e rotazione**: `corpo → collo → <g rotate(rot 150 120)> testa,
   occhi </g>`. Perno al centro della testa (150, 120): a 180° la testa capovolta
   resta sopra il corpo. Il collo sta sotto la testa: a 0° il muso copre in parte
   la collana, come nella realtà, e a 180° la testa non finisce dietro la
   collana. Alternativa scartata: perno al collo (fisicamente più credibile per
   angoli piccoli, ma a ±180° la testa uscirebbe dal corpo e dallo stage).
4. **Validazione al confine**: `head`/`eyes` accettati solo se presenti nel
   catalogo, altrimenti il primo elemento (classica/classici); `rot` con
   `parseInt`, `NaN` → 0, limitato a −180..180. Solo valori validati arrivano a
   `cowSvg`, quindi nell'`v-html` non entra mai testo dall'URL.
5. **Colore invariato**: i filtri CSS restano sul div che contiene l'SVG; la
   classe `cow1`/`cow-brown`/`cow-pink` resta il valore di `cow`. Alternativa
   scartata: colori come variabili dentro le parti SVG (più esatti ma
   moltiplicano palette e casi; i filtri attuali bastano).
6. **Controlli nel pannello**, dopo il selettore del colore: select "Testa";
   gruppo "Occhi" con ◀ nome ▶ (indice circolare sulla lista `EYES`); range
   "Rotazione" −180..180 passo 5 con il valore in gradi visibile, doppio clic o
   un bottone "0°" per tornare dritti. Le frecce hanno `aria-label` "Occhi
   precedenti"/"Occhi successivi" e il nome è in una regione `aria-live`.
7. **Stato**: `head`, `eyes`, `rot` aggiunti a `STATE_PARAMS`, al `query`
   computed (omessi se di default) e al JSON di localStorage. Nessuna nuova regola.

## Risks / Trade-offs

- [La mucca classica cambia aspetto] → accettato (proposal, BREAKING visivo);
  proporzioni rifinite confrontando screenshot col PNG prima del merge.
- [Filtri CSS su SVG nell'export] → `html-to-image` copia lo stile calcolato del
  div come oggi col PNG; verifica esplicita nel task di export con colore Bruna.
- [Parti che escono dallo stage a certe rotazioni] → perno al centro della testa
  e viewBox con margine; verifica a ±90° e 180° con le teste più ingombranti
  (alce, vichingo).
- [`v-html`] → solo stringhe del modulo, combinate da id validati (decisione 4).

## Migration Plan

1. Modulo `src/cow.js` e rendering SVG con testa/occhi classici e rotazione 0.
2. Controlli nel pannello e stato URL/localStorage.
3. Rimozione di `cow1.png`.
4. Rollback = revert del branch: i param `head`/`eyes`/`rot` diventano
   sconosciuti e ignorati, i link restano validi.
