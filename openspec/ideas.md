# Idee per le prossime change

Idee proposte o rinviate, non ancora diventate lavoro. Quando un'idea parte, si apre la change e la si
sposta nello storico.

Ogni idea ha un codice `I-NN` per citarla (per esempio "facciamo la I-12"). I codici non cambiano quando
un'idea si sposta di sezione e non si riusano. Prossimo codice libero: `I-02`.

## Scena

- `I-01` **Animazioni della scena.** Pioggia e neve che cadono, lampo che lampeggia, nuvole che scorrono:
  rinviate da `scene-weather`, che disegna strati SVG statici apposta per poterli animare poi con CSS.
  Le animazioni vivono solo nell'app aperta dal link; il PNG resta un fotogramma statico. (utente,
  esplorazione di `scene-weather`, 2026-12-09)

  Temi da chiarire:
  - **cosa si anima:** solo il meteo, o anche oggetti e mucca (UFO che fluttua, coda che si muove)?
  - **movimento ridotto:** con `prefers-reduced-motion` le animazioni restano ferme;
  - **export animato:** GIF o video invece del PNG statico, o resta fuori?
