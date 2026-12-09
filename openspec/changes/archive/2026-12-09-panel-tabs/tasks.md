# Tasks

## 1. Schede

- [x] 1.1 In `src/App.vue` dividere i controlli in tre `tabpanel` con la barra di schede (icone `font` e `image` registrate in `src/main.js`, testa di mucca SVG), ruoli ARIA e frecce da tastiera: verifica `npm run lint` e, nel browser, cambio scheda, valori conservati, nome al passaggio del puntatore e giro completo con le frecce
- [x] 1.2 Layout in tre fasce con azioni sempre visibili, su desktop e drawer: verifica screenshot a finestra alta 550 px e a larghezza mobile per ciascuna scheda
- [x] 1.3 Approvazione dell'utente a video per le tre icone, in particolare la testa di mucca

## 2. Documenti

- [x] 2.1 Correggere in `openspec/changes/studio-layout/` il requisito "Pannello laterale su desktop" (da lista piatta a schede) e annotare come superata la decisione 6 del design; aggiornare il README: verifica `grep -rn "lista piatta" openspec/changes/studio-layout/specs README.md` senza risultati

## 3. Integrazione

- [x] 3.1 `npm run lint && npm test && npm run build`, poi "Copia link" e "Scarica PNG" da ognuna delle tre schede: verifica comandi con exit 0 e PNG identico alla vista
