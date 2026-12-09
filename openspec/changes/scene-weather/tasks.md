## 1. Catalogo del meteo

- [ ] 1.1 Crea `src/weather.js` con `SKIES` (com'è, poche nuvole, nuvoloso, coperto, temporale), `WEATHERS` (nessuno, pioggia leggera, acquazzone, neve, nebbia), `BOLT`, validatori e `weatherLayers({ sky, weather, bolt })`; verifica con il nuovo `scripts/weather-check.mjs` in `npm test` (default = strati vuoti, SVG ben formati, stesso input → stessa stringa, id sconosciuti → default, nessun `Math.random`)
- [ ] 1.2 Disegna nuvole sparse e banchi coperto/temporale con il velo scuro; verifica a vista su prato, notte e spiaggia che coperto e temporale nascondano sole e luna
- [ ] 1.3 Disegna pioggia leggera, acquazzone con schizzi all'orizzonte, neve, nebbia e fulmine (saetta e lampo); verifica a vista su prato, notte e neve che la mucca resti leggibile

## 2. Integrazione nello stage

- [ ] 2.1 In `src/App.vue` aggiungi gli strati `.weather-back` e `.weather-front` (`pointer-events: none`) nell'ordine sfondo → dietro → oggetti → davanti → fumetto; verifica che trascinare la mucca sotto nebbia e acquazzone funzioni e che il fumetto resti sopra la pioggia
- [ ] 2.2 Aggiungi `sky`, `weather`, `bolt` a `STATE_PARAMS`, stato iniziale, query (omessi se default, `bolt=1`) e localStorage; verifica che `?sky=temporale&weather=acquazzone&bolt=1` si riapra identico e che `?sky=tornado&weather=grandine&bolt=forse` dia i default
- [ ] 2.3 Aggiungi nella scheda Scenografia gli stepper Cielo e Meteo e l'interruttore Fulmini; verifica a vista su desktop e 390×844 e con la tastiera
- [ ] 2.4 Fai considerare il cielo "temporale" all'alone automatico; verifica lo scenario "Alone automatico con il temporale" in Brave

## 3. Chiusura

- [ ] 3.1 Aggiorna il README (cielo, meteo, fulmini, param `sky`/`weather`/`bolt`) e la descrizione dei test; verifica rileggendo contro il comportamento
- [ ] 3.2 Esegui `npm run lint`, `npm test`, `npm run build` e uno smoke test in Brave: baita con acquazzone, neve con temporale e fulmini, nebbia con oggetti trascinati, export PNG identico alla vista
