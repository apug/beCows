# Istruzioni del progetto

<!-- loom: 2.0.0 -->
## Progetto
Nome: beCows
Contesto: SPA Vue 3 + Vite (FontAwesome, html-to-image; bottoni/campi in src/style.css, layout studio in App.vue, mucca SVG a livelli in src/cow.js, scenografia a slot in src/scenography.js, niente bootstrap). Deploy su GitHub Pages via GitHub Actions (.github/workflows/deploy.yml, push su master). Test: self-check dei cataloghi mucca e scenografia (scripts/*-check.mjs, `npm test`); lint eslint (flat config).
Manifest rilevati: package.json
Sono osservazioni sulla presenza dei file, non comandi di build verificati.

## Lingua
Rispondi in italiano, comprese domande, piani e report. Scrivi in italiano i nuovi
documenti salvo convenzioni esistenti o richieste diverse. Conserva comandi,
percorsi e identificatori.

## Regole operative
- Leggi istruzioni, test e convenzioni esistenti prima di modifiche importanti.
- Usa il contesto minimo sufficiente: Ripwire CLI-first per struttura e impatto,
  Serena per simboli e riferimenti quando disponibili; letture dirette e ripgrep
  quando bastano. Verifica separatamente dipendenze dinamiche e consumer esterni.
- OpenSpec descrive il comportamento atteso; design.md le scelte di implementazione.
- ADR conserva decisioni durevoli, alternative e conseguenze: leggi le decisioni
  precedenti, mantieni la storia e non inventare motivazioni retrospettive.
- Conserva percorsi OpenSpec e ADR esistenti; non inizializzarli automaticamente.
- Aggiorna solo la documentazione interessata e distingui evidenze da inferenze.
- Esegui verifiche pertinenti autorizzate; non inventare comandi dal nome dei manifest.
- Usa Loom per gestire i percorsi dei workspace in .loom-local.yaml nel checkout.
- Preserva configurazioni esistenti; chiedi consenso prima di sostituirle o installare tool.

## Verifiche
npm install; npm run lint; npm test; npm run build

## Riferimenti
Nessun riferimento OpenSpec, ADR o .ai rilevato; non creare directory speculative.
