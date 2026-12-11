# 02 — Interfaccia

## Input verificati
Apertura italiana: «Sono Emanuele. Progetto software e architetture cloud.» Inglese: «I’m Emanuele. I design software and cloud architectures.» Alexandra è la prima anteprima. Contatti e indice dei cinque progetti sono subito disponibili.

## File consentiti
`src/styles/global.css`, `src/components/**`, `src/layouts/Base.astro`, `src/data/layout.ts`.

## Risultato
Bacheca con schede di dimensioni diverse da 1024 px, trascinamento, rotella e frecce. Sotto i 1024 px l’ordine è verticale e lo scroll è nativo. Ogni scheda è un link. Il cambio lingua resta sul progetto corrente. Focus visibile. Con movimento ridotto la bacheca non anima lo spostamento e i video non partono da soli.

## Non fare
Non copiare codice, font, fotografie o testi da dousanmiao.com. Non rendere il trascinamento l’unico modo per arrivare a un progetto.

## Prova
`npm run test:e2e` a 390, 768 e 1440 px. Da tastiera, il tasto 5 sulla bacheca desktop porta a MCP.

## Fine
Lo stesso progetto si apre con mouse, tastiera e touch; lingua e tasto Indietro restano coerenti.
