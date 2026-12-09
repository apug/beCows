## Context

Lo stage (`src/App.vue`) impila: `.background` (SVG dello sfondo da
`src/backgrounds.js`, o classe CSS per il cielo del prato) → `.objects` (oggetti e
mucca, con i gesti Pointer Events) → `.bubble-slot` (fumetto, `pointer-events:
none`). Tutti gli sfondi sono 360×640 con orizzonte a y=429 e posizioni fisse.
L'alone automatico legge `background.dark`. L'export cattura `exportNode` con
html-to-image.

## Goals / Non-Goals

**Goals:**
- Meteo su qualunque sfondo senza toccare i 9 sfondi esistenti.
- Stessa immagine a ogni render e nel PNG.

**Non-Goals:**
- Animazioni (change futuro: gli strati restano SVG statici, animabili poi con CSS).
- Separare cielo e terra negli sfondi.
- Interazione del meteo con la mucca (pozzanghere ai piedi, neve sul dorso).

## Decisions

**Due strati SVG nuovi nello stage.** `.weather-back` tra `.background` e
`.objects`, `.weather-front` tra `.objects` e `.bubble-slot`, entrambi `position:
absolute; inset: 0; pointer-events: none`, ognuno con un SVG `viewBox="0 0 360
640"`. Stanno dentro `exportNode`, quindi finiscono nel PNG senza codice in più.
Alternativa scartata: un solo strato davanti a tutto; nuvole e saetta coprirebbero
la mucca.

**Modulo `src/weather.js`.** Cataloghi `SKIES`, `WEATHERS` e `BOLTS` (`{ id, label, back?,
front?, dark? }`), più `weatherLayers({ sky, weather,
bolt })` che restituisce `{ back, front }` come stringhe SVG, e i validatori. Stesso
stile di `backgrounds.js`: stringhe fidate costruite all'avvio, niente dati
dall'utente dentro l'SVG.

**Coprire invece di sostituire il cielo.** "Coperto" e "temporale" disegnano un
banco di nuvole sovrapposte che copre y 0..~260 su tutta la larghezza, più un
velo scuro (`rect` nero a opacità 0.15 / 0.35) su tutta la scena nello strato
dietro. Copre sole, luna e nuvole dello sfondo senza conoscerli. Alternativa
scartata: dividere ogni sfondo in cielo e terra, che costa nove ridisegni per un
caso ("pioggia col sereno ma senza sole") che non serve.

**Posizioni deterministiche.** Gocce e fiocchi generati con la stessa formula
modulare già usata per le stelle e la neve (`(i * 89) % 360`, `(i * 53) % 640`),
mai `Math.random`.

**Nebbia con gradienti, senza filtri.** Fasce di `rect` con `linearGradient`
verticale bianco→trasparente, più dense sotto l'orizzonte. I gradienti hanno id
fissi con prefisso `wx-`: lo strato esiste una sola volta nella pagina, quindi
niente collisioni. Alternativa scartata: `feGaussianBlur`, più costoso su mobile
e meno prevedibile nell'export.

**Lampo nello strato davanti.** Il velo chiaro del fulmine (bianco, opacità ~0.18)
sta in `.weather-front`, quindi schiarisce anche la mucca, come un flash; la saetta
sta in `.weather-back`.

**Alone automatico.** `this.halo ?? ((this.background.dark || sky.dark) ?
HALO_AUTO_WIDTH : 0)`; solo `temporale` ha `dark: true`.

**Fulmini realistici.** Un tracciato fisso frastagliato con rami, disegnato tre
volte a spessori e opacità decrescenti (azzurro largo, azzurro chiaro, bianco
sottile) per l'alone, senza filtri. `bolt=1` dei primi link resta valido come
"singolo".

**Controlli.** Due stepper come "Sfondo" e un `<select>` per i fulmini (richiesta
dell'utente), nella scheda
Scenografia; param `sky`, `weather`, `bolt` in `STATE_PARAMS`, omessi se default.

## Risks / Trade-offs

- [Pioggia densa illeggibile sopra la mucca] → acquazzone con gocce semitrasparenti
  (opacità ~0.5); verifica a vista su prato e notte.
- [Velo scuro che rende l'export piatto] → opacità basse, verifica sul PNG.
- [Prestazioni su mobile con ~150 elementi SVG] → sono statici, un solo render per
  cambio; verifica a vista su 390×844.
- [Il prato ha il cielo in CSS, non nell'SVG] → gli strati stanno sopra a tutto lo
  sfondo, quindi coprono anche il cielo CSS.

## Migration Plan

Nessuna migrazione: param nuovi, default invariati. Rollback = revert del commit.
