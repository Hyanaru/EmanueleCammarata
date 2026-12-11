# Emanuele Cammarata

Portfolio statico pubblicato su [hyanaru.github.io/EmanueleCammarata](https://hyanaru.github.io/EmanueleCammarata/). Il sorgente di questa versione sta sul branch di lavoro finché non viene pubblicato da `master` con GitHub Actions.

```powershell
npm install
npx playwright install chromium
npm run capture
npm run build
npm run test:e2e
```

`npm run capture` rigenera gli screenshot e i filmati da `capture-fixtures/`. BookEasy e Lex11 sono ricostruzioni con dati inventati. Alexandra, Jopper e MCP usano testi e stati dimostrativi, senza dati personali, credenziali o indirizzi di rete.

I contratti per proseguire il lavoro sono in [docs/implementation/README.md](docs/implementation/README.md).
