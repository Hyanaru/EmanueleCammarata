# 04 — Cattura

Ogni file qui è un ticket separato. Si lavora solo nella cartella indicata.

## Alexandra — `04` eseguito in `capture-fixtures/alexandra`
Input: interfaccia locale, chat vuota e agenda. Non inquadrare account, notifiche, indirizzi IP o integrazioni.
Risultato: chat vuota; poi la richiesta «Ricordami domani alle 9 di preparare la demo» e l’agenda con «Preparare la demo» alle 9:00.
Non fare: non avviare messaggi verso numeri reali.
Prova: `npm run capture` e `npm run validate`.
Fine: `public/media/projects/alexandra/` contiene le due immagini e `demo.mp4`. Il link resta `https://github.com/Hyanaru/AIexandra`.

## Jopper — `capture-fixtures/jopper`
Input: etichette reali della dashboard e le tre offerte del seed pubblico. Profilo dimostrativo Giulia Bianchi.
Risultato: elenco offerte; poi il fit report di «Senior Backend Engineer, Payments» con coperture e lacune, senza un punteggio inventato e senza curriculum personale.
Non fare: non usare `data/` reale e non passare `--force` su un database esistente.
Prova: `npm run validate`.
Fine: media in `public/media/projects/jopper/`. Link `https://github.com/Hyanaru/Jopper`.

## BookEasy — `capture-fixtures/bookeasy`
Input: solo il percorso visitatore, luogo inventato «Parco delle Vele».
Risultato: calendario di giugno 2026; poi la fascia del mattino e il riepilogo per due visitatori. Etichetta «Ricostruzione dimostrativa».
Non fare: nessun nominativo, pagamento, QR, back office, codice o asset del prodotto.
Prova: la pagina progetto non ha «Codice pubblico». `npm run validate` non trova stringhe vietate.
Fine: media in `public/media/projects/bookeasy/`.

## Lex11 — `capture-fixtures/lex11`
Input: edificio «Residenza Esempio».
Risultato: elenco zone; poi zona giorno selezionata e classe illustrativa B, dichiarata come valore di presentazione.
Non fare: nessun indirizzo, formula, elaborato, esportazione o file di progetto reale.
Prova: come BookEasy, senza link sorgente.
Fine: media in `public/media/projects/lex11/`.

## MCP — `capture-fixtures/mcp`
Input: il risultato verificato dal ticket 03, non una configurazione locale.
Risultato: elenco strumenti con `slots_for_date`; poi 8 posti al mattino e 3 al pomeriggio il 14 giugno 2026.
Non fare: non mostrare porte, password o variabili d’ambiente.
Prova: i numeri del filmato coincidono con `python mcp-client/client.py`.
Fine: media in `public/media/projects/mcp/` e link al repository pubblico.
