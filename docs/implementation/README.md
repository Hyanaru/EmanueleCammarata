# Consegna del portfolio

Ogni ticket si esegue da solo. Non rinegoziare ordine, lingue, indirizzo o confini dei progetti proprietari.

Verificato prima di scrivere questi ticket:

- Pages pubblica oggi la radice di `master` su `https://hyanaru.github.io/EmanueleCammarata/`.
- Commit della vetrina precedente: `21fa2691cb594ae1007e866a2908ec0d61e2b23c`.
- Repository pubblici: `https://github.com/Hyanaru/AIexandra`, `https://github.com/Hyanaru/Jopper`.
- `Hyanaru/MCP` non esisteva. Va creato dal ticket 03, senza riusare il database del prodotto di prenotazione.
- BookEasy e Lex11 non hanno link al codice.

## Ordine

1. [01 — Fondazione](01-foundation.md)
2. [02 — Interfaccia](02-interface.md)
3. [03 — MCP pubblico](03-mcp-public.md), indipendente dal sito e prima della cattura MCP
4. Catture, in parallelo: [Alexandra](04-media-alexandra.md), [Jopper](04-media-jopper.md), [BookEasy](04-media-bookeasy.md), [Lex11](04-media-lex11.md), [MCP](04-media-mcp.md)
5. [05 — Integrazione e uscita](05-release.md)

## Contratto già fissato

- Astro statico, `site: https://hyanaru.github.io`, `base: /EmanueleCammarata`.
- Italiano in `/`, `/progetti/<slug>/`, `/profilo/`. Inglese in `/en/`, `/en/projects/<slug>/`, `/en/profile/`.
- Slug, in quest’ordine: `alexandra`, `jopper`, `bookeasy`, `lex11`, `mcp`.
- Catalogo in `src/data/projects.ts`. `assertCatalog()` rifiuta un sesto progetto, una traduzione mancante, un link sorgente su BookEasy o Lex11 e un progetto pubblico senza URL `https://github.com/Hyanaru/`.
- Ogni progetto ha due immagini responsive (`one`/`two`, WebP e AVIF, 1280 e 720) e `demo.mp4` di 8–15 secondi, senza audio, in `public/media/projects/<slug>/`.
- Desktop da 1024 px: bacheca trascinabile. Sotto: sequenza verticale. L’indice `#indice` resta raggiungibile. Senza JavaScript i link delle schede funzionano comunque.
- Non inventare numeri di risultato, clienti o testimonianze. Non caricare il vault di Jopper.

## Prova comune

`npm run validate` controlla media, durata, assenza di audio, documenti e rifiuta nel sito i riferimenti al database, alle credenziali e al repository privato del prodotto di prenotazione.
