## Context

In `src/cow.js` la testa Vader (`VADER_MASK`) ha le lenti integrate, ma `cowSvg`
disegna sempre lo slot occhi sopra la testa; con gli occhi di default ("classici")
i globi bianchi coprono le lenti. Vedi proposal.md - Why.

## Goals / Non-Goals

**Goals:**
- Un'opzione "nessuno" che non disegna occhi, utile per qualsiasi testa.
- Default degli occhi invariato ("classici").

**Non-Goals:**
- Togliere le lenti dalla maschera di Vader (resta com'è).
- Nuovi occhi specifici per Vader.

## Decisions

**Voce `EYES` vuota, in fondo all'elenco.** Si aggiunge `{ id: 'nessuno', label:
'nessuno', svg: '' }` come ultima voce di `EYES`: il default resta `classici`
(prima voce) e lo scorrimento circolare arriva a "nessuno" come ultimo. `svg: ''`
non disegna nulla, quindi maschera e orbite restano visibili. Nessuna modifica a
`cowSvg`, a `validEyes` (l'id è valido) né a stato/URL/localStorage: "nessuno" è un
id come gli altri e si serializza solo se diverso dal default.

## Risks / Trade-offs

- [Una voce "nessuno" nello scorrimento circolare degli occhi] → accettata, è il
  modo più semplice e generale; l'ultimo posto evita di spostare il default.

## Migration Plan

Nessuna migrazione dati: i link esistenti non cambiano. Rollback = revert del
commit.