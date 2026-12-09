# becows

There's no why, only beCows. Generatore di meme con mucca e fumetto, SPA Vue 3 + Vite.

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run dev
```

### Compiles and minifies for production
```
npm run build
```

### Preview the production build
```
npm run preview
```

### Lints files
```
npm run lint
```

### Self-check dei cataloghi (mucca, sfondi, oggetti, meteo)
```
npm test
```

## Features
- Studio di composizione: scena 9:16 (360×640, scalata senza upscale) a sinistra,
  pannello di controllo a destra, diviso in quattro schede a icone (testo, mucca,
  scenografia, oggetti) con copia link ed export sempre visibili; su telefono in verticale il pannello sta
  sotto la scena e si riduce alla barra delle schede col bottone ⌄; in orizzontale
  scena e pannello sono affiancati
- Balloon parlato, pensato o urlato (scelto con le frecce), modificato dal pannello e aggiornato in tempo reale;
  massimo 280 caratteri; nel tab Testo, blocco "Fumetto": spessore e colore del bordo (su tutti gli stili e sulla
  coda), larghezza e altezza minima (il fumetto cresce se il testo non ci sta)
- Fumetto spostabile: si trascina col dito o col mouse, resta dentro la scena e segue la mucca quando la si
  sposta. La freccia punta sempre alla bocca (anche con mucca specchiata, ruotata o testa girata) e sparisce
  se la bocca è sotto il fumetto; parlato con freccia curva, pensato con bollicine, urlato con punta dritta.
  Nel blocco "Fumetto", "Freccia": automatica, dritta, curva a sinistra o a destra
- Titolo sopra la scena, modificabile; vuoto = nascosto, default il motto
- Mucca SVG a livelli (corpo, collo, corna, testa, occhi, occhiali, cappello), personalizzabile dal pannello:
  - corpo: classico, scheletro, zombie, pirata (gamba di legno)
  - testa: classica, originale, lingua fuori, cyborg (pelle strappata sul metallo),
    criniera da leone, teschio, zombie, elmo e maschera di Darth Vader; ogni testa ha
    le sue corna "classiche" (la testa Vader non ne ha, elmo liscio)
  - occhi con le frecce ◀ ▶: classici, sorpresi, assonnati, strabici, arrabbiati,
    a cuore, cyborg (un occhio a luce rossa), orbite vuote, zombie, chiusi, occhiolino,
    nessuno (non disegna occhi: utile con la maschera di Vader o le orbite del teschio)
  - gruppo Accessori richiudibile, chiuso di default, con riepilogo degli accessori attivi:
    - cappello: baseball, elmo vichingo, tricorno da pirata, cowboy, corona, festa, Babbo Natale
    - occhiali: Matrix, da sole neri, aviatore a specchio, occhialini da vampiro, benda da pirata;
      colore e opacità delle lenti dall'ingranaggio ⚙
    - corna: classiche (quelle della testa scelta), nessuna, alce, renna, ariete, unicorno,
      diavolo, triceratopo, antenne paraboliche, antenne TV, antenne da insetto, candeline,
      carote, banane, forchette, lampadine, coni gelato; dietro la testa, ruotano con lei
    - collo: nessuno, collana hawaiana (con fiore all'orecchio), sciarpa, campanaccio,
      papillon, cravatta, collare con borchie, catena d'oro; fermo sul collo, non ruota
  - rotazione della testa da −180° a +180°
  - alone dall'ingranaggio ⚙: spessore (auto = solo sugli sfondi scuri), colore e sfocatura
- Oggetti nella scena (scheda Oggetti): "Aggiungi oggetto" apre l'archivio (un centinaio di
  disegni: cibo, simboli, animali, spiaggia, armi, alieni, disco volante, Natale e inverno,
  fattoria, giochi e film, veicoli, meteo, più cappelli, occhiali, corna e colli) con ricerca
  e chip delle categorie combinate tra loro; su mobile le chip scorrono in orizzontale;
  gli oggetti, mucca compresa, si trascinano, ruotano e ridimensionano col mouse o col dito
  (maniglia d'angolo, pinch a due dita), si specchiano e si ordinano in profondità
  dall'elenco (in alto = davanti). La mucca non si elimina; il fumetto la segue e sta sempre sopra
- Dimensione del testo del fumetto dal 50% al 200%
- Sfondo con le frecce ◀ ▶: prato, notte stellata, spiaggia tropicale, surf (onde alte e tavola), tramonto
  in montagna, Matrix, sott'acqua, baita con caminetto,
  neve (abeti e pupazzo di neve), città, villaggio di campagna, Matrix animato
- Cielo e meteo su qualunque sfondo (scheda Scenografia): cielo com'è, poche nuvole, nuvoloso,
  coperto, temporale; pioggia leggera, acquazzone, neve, nebbia. Le nuvole stanno dietro la mucca,
  pioggia, neve e nebbia davanti; il fumetto resta sopra. Col temporale
  l'alone automatico si accende
- Voci animate, accanto alle statiche: temporale animato (fulmini realistici e lampi), pioggia leggera animata, acquazzone
  animato, neve animata, Matrix animato. Ciclo di 4 secondi; ferme se il sistema chiede movimento ridotto.
  Con almeno una voce animata compare "Scarica GIF" (un ciclo, 10 fotogrammi al secondo, in loop);
  il PNG mostra il primo fotogramma
- Nel fumetto ogni "cow"/"cows" è scritto in rosso
- Link condivisibile: stato in `?msg=…&style=thought&title=…&body=…&head=…&eyes=…&hat=…&glasses=…&horns=…&neck=…&rot=…&obj=…&textsize=…&bordercolor=…&borderwidth=…&bubblewidth=…&bubbleheight=…&bg=…&sky=…&weather=…&bubble=…&tail=…`
  (`obj` = oggetti dal fondo al davanti, `id.x.y.scala.rotazione.specchio` separati da `~`),
  copia con un bottone. I link vecchi restano validi (`size`, teste e occhi con accessori,
  `head=alce` = testa classica con corna da alce, `head=hawaii` = testa classica con collo
  hawaiano; un param esplicito vince sull'alias). Se l'URL ha almeno uno di questi param comanda solo l'URL (i param
  assenti prendono il default); senza param l'ultimo stato torna da localStorage
- Export PNG on-demand di titolo + scena, a risoluzione doppia (720 px di larghezza)

## Deploy
Il deploy su GitHub Pages è automatico: a ogni push su `master`, la workflow
`.github/workflows/deploy.yml` builda e pubblica `dist/`. Richiede Pages abilitato
con source "GitHub Actions" nelle impostazioni del repo.
