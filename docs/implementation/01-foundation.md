# 01 — Fondazione

## Input verificati
Il sito deve aprirsi sotto `/EmanueleCammarata/` sia in italiano sia in inglese. Configurazione in `astro.config.mjs`.

## File consentiti
`package.json`, `astro.config.mjs`, `tsconfig.json`, `src/data/projects.ts`, `src/data/profile.ts`, `src/lib/paths.ts`, `src/pages/**`.

## Risultato
Pagine statiche per home, profilo e cinque progetti, in entrambe le lingue. `assertCatalog()` viene eseguito durante il build.

## Non fare
Non collegare BookEasy o Lex11 a un repository. Non copiare nel deploy `omnifood/` o `startbootstrap-agency-gh-pages/`.

## Prova
`npm run build`, poi aprire `dist/index.html` e `dist/en/index.html`. Una pagina progetto di esempio risponde sia in `/progetti/alexandra/` sia in `/en/projects/alexandra/`.

## Fine
Il build produce le dodici route di contenuto più la 404, con canonical e `hreflang` che includono il prefisso del sito.
