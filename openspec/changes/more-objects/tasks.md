## 1. Corna e collo nella mucca

- [x] 1.1 In `src/cow.js` sposta le corna fuori da `head` in un campo `horns` di ogni testa (originale e teschio con le proprie), rimuovi le teste `alce` e `hawaii`; verifica con uno screenshot prima/dopo che classica, originale, lingua, cyborg, leone, teschio e zombie sono identiche al pixel
- [x] 1.2 Aggiungi il catalogo `HORNS` dello slot (classiche, nessuna, alce, renna, ariete, unicorno, diavolo, triceratopo, antenne paraboliche, antenne TV, antenne da insetto, candeline, carote, banane, forchette, lampadine, coni gelato) e il livello dietro la testa in `cowSvg`; verifica con `npm test` (nuovi casi in `scripts/cow-check.mjs`) e a vista su testa classica, teschio e leone
- [x] 1.3 Aggiungi il catalogo `NECKS` (nessuno, hawaiana con fiore sulla testa, sciarpa, campanaccio, papillon, cravatta, collare con borchie, catena d'oro) con livello collo fuori dal gruppo ruotato e parte `head` dentro; verifica che `head=hawaii` di prima e collo hawaiano di ora diano lo stesso SVG (caso in `cow-check`)
- [x] 1.4 Estendi `validCowParts` con `horns`/`neck`, validatori e alias `alce`/`hawaii`, con precedenza del param esplicito; verifica con i casi di `cow-check` (alias, id sconosciuti, precedenza)

## 2. Stato e pannello

- [x] 2.1 In `src/App.vue` aggiungi `horns` e `neck` a `STATE_PARAMS`, stato iniziale, query (omessi se default) e localStorage; verifica che `?head=leone&horns=renna&neck=sciarpa` si riapra identico e che i default non compaiano nell'URL
- [x] 2.2 Crea il gruppo Accessori richiudibile (cappello, occhiali con ingranaggio, corna, collo), chiuso di default, con riepilogo e `aria-expanded`; chiudere il gruppo chiude il popover delle lenti; verifica a vista su desktop e 390×844 e con la tastiera

## 3. Archivio

- [x] 3.1 In `src/objects.js` aggiungi `CATEGORIES`, il campo `cat` a ogni oggetto esistente e `searchObjects(query, cat)`; aggiungi corna e colli come `corna-*`/`collo-*` con i box di ritaglio; verifica con `scripts/objects-check.mjs` (ogni oggetto ha una categoria valida, filtro per categoria, ricerca combinata, nessun `id=` nei disegni)
- [x] 3.2 Disegna gli oggetti di inverno/Natale e fattoria/COW; verifica a vista in una griglia di miniature e in scena a 300%
- [x] 3.3 Disegna gli oggetti di giochi/film e simboli; verifica come 3.2
- [x] 3.4 Disegna i veicoli (utilitaria, auto da corsa, barca a vela, motoscafo, veliero, aereo di linea, biplano, elicottero, mongolfiera); verifica come 3.2 e che non ricordino modelli o marchi reali
- [x] 3.5 Aggiungi le chip delle categorie nella finestra "Aggiungi" (`aria-pressed`, "Tutti" all'apertura, scorrimento orizzontale su mobile) combinate con la ricerca; verifica gli scenari "Filtro per categoria", "Categoria e ricerca insieme" e "Nessun risultato" in Brave

## 4. Chiusura

- [x] 4.1 Aggiorna il README (slot Corna e Collo, gruppo Accessori, categorie, nuovi oggetti, param `horns`/`neck`, alias, elmo di Vader, occhi chiusi e occhiolino); verifica rileggendo contro il comportamento
- [x] 4.2 Esegui `npm run lint`, `npm test`, `npm run build` e uno smoke test in Brave su desktop e mobile: mucca con corna assurde, sciarpa, testa ruotata, link vecchi `head=hawaii` e `head=alce`, export PNG identico alla vista

## 5. Extra richiesti in corso d'opera

- [x] 5.1 Aggiungi la testa `vader` (elmo con falde + maschera con lenti lucide e presa d'aria triangolare, senza corna proprie) e gli occhi `chiusi`/`occhiolino`; verifica con `cow-check` (validatori, maschera, corna) e a vista sulla mucca
