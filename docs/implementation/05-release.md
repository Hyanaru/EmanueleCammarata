# 05 — Integrazione e uscita

## Input verificati
Pages è ancora in modalità legacy sulla radice di `master`. Il commit da conservare per il ripristino del sorgente è `21fa2691cb594ae1007e866a2908ec0d61e2b23c`.

## File consentiti
`.github/workflows/pages.yml`, `tests/portfolio.spec.ts`, `playwright.config.ts`, i media finali e le pagine già previste. Nessun placeholder può restare nel build.

## Risultato
Il workflow verifica il build e Playwright a 390, 768 e 1440 px. Solo un push su `master` pubblica `dist/` con GitHub Actions. Poi Pages va impostato su GitHub Actions.

## Non fare
Non pubblicare la cartella intera del vecchio sito. Non cambiare l’URL finale.

## Prova
`npm run build` e `npm run test:e2e`. Dopo il deploy, `PLAYWRIGHT_LIVE=1 BASE_URL=https://hyanaru.github.io/EmanueleCammarata/ npm run test:e2e`. Controllare anche i PDF, le certificazioni e i tre repository pubblici.

## Rollback
Per tornare alla vetrina precedente: ripristinare il commit indicato e riportare Pages alla sorgente legacy, branch `master`, percorso `/`. Un build locale verde non chiude il lavoro: chiude la verifica sull’URL pubblico.

## Fine
Le dieci pagine di progetto rispondono sull’URL pubblico, i cinque filmati partono dal controllo di riproduzione e i link sorgente esistono solo per Alexandra, Jopper e MCP.
