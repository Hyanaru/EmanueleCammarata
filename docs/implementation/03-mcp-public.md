# 03 — MCP pubblico

## Input verificati
La cartella locale del laboratorio non è un repository Git e usa nomi e uno schema del prodotto di prenotazione. Quel materiale resta dov’è. La distribuzione pubblica è un progetto nuovo.

## File consentiti
Solo la nuova cartella del laboratorio pubblico. Non modificare il laboratorio originale e non leggere il suo schema interno per copiarlo.

## Risultato
Repository pubblico `https://github.com/Hyanaru/MCP` con:

- database `visit_lab`, utente `visitlab`, porta host `3307`, password locale `visitlab-demo` solo nell’esempio;
- `db/init.sql` eseguibile, con giorni e fasce fittizie;
- strumenti `list_open_days`, `slots_for_date`, `reservations_for_date`, `reservation_counts`;
- resource `reservations://latest` e prompt `visit_summary`;
- nessuna lettura arbitraria di file, nessuna email, telefono o credenziale del prodotto originale.

Il 14 giugno 2026 il seed deve restituire 8 posti rimasti al mattino e 3 al pomeriggio, su 12.

## Non fare
Non pubblicare dump, cache, documentazione interna o il container `bookeasy-mysql`.

## Prova
Da un clone pulito: `docker compose down -v`, `docker compose up -d`, attendere il database, poi `python mcp-client/client.py`. Il comando elenca gli strumenti ed esegue `slots_for_date` per `2026-06-14`.

## Fine
Il link GitHub si apre senza login e il client stampa i due posti rimasti. Il portfolio può allora usare `https://github.com/Hyanaru/MCP`.
