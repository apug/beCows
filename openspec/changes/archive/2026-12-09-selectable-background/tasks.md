# Tasks

## 1. Archivio

- [x] 1.1 Archiviare `layered-scenography` con `openspec archive layered-scenography --skip-specs -y`: verifica che stia in `openspec/changes/archive/` e che `openspec/specs/` non abbia `scenography`

## 2. Catalogo e controllo

- [x] 2.1 Creare `src/backgrounds.js` (7 voci nell'ordine della spec, `validBg`) con prato e segnaposto a tinta unita, e `scripts/backgrounds-check.mjs` (id unici, ordine, id sconosciuto → prato, output deterministico, niente `undefined`) al posto del check della scenografia: verifica `npm test`
- [x] 2.2 In `src/App.vue` sostituire livelli e sezione "Scena" con un solo sfondo e il controllo a frecce, param `bg` in URL e localStorage; rimuovere `src/scenography.js`: verifica `npm run lint`, scorrimento circolare nel browser e link `?msg=muu&far=notte&near=neve` che mostra il prato
- [x] 2.3 Aggiornare README e contesto in `AGENTS.md`: verifica che `grep -rn scenograf README.md AGENTS.md src scripts package.json` non trovi nulla

## 3. Disegni

- [x] 3.1 Notte stellata, tramonto con montagne innevate e baita con caminetto (riuso dal vecchio catalogo, senza slitta né calze): verifica screenshot con mucca all'80% e approvazione dell'utente
- [x] 3.2 Spiaggia con palma e sott'acqua tra i pesci: verifica screenshot con mucca all'80% e approvazione dell'utente
- [x] 3.3 Matrix e contorno chiaro per gli sfondi scuri: verifica a video che i caratteri siano monospazio, che la mucca si distingua su Matrix e notte, e approvazione dell'utente

## 4. Integrazione

- [x] 4.1 Scaricare il PNG con ciascuno dei sette sfondi e confrontarlo con la vista (sfondo, contorno, caratteri), poi `npm run lint && npm test && npm run build`
