# Dichiarazioni privacy per gli store — BOZZA

> Da confermare al momento della pubblicazione (M8) sulla build effettiva; nessun SDK di terze
> parti che raccolga dati è incluso al 2026-11-07 (revisione dipendenze in `docs/architecture/security.md`).

## Apple App Store — Privacy Nutrition Label

- **Data Not Collected.** L'app non raccoglie dati: tutto resta sul dispositivo, nessuna
  trasmissione a server dello sviluppatore o di terzi.
- Tracking: **No**.

## Google Play — Data Safety

- **Raccolta dati:** nessuna. **Condivisione dati:** nessuna.
- Dati cifrati in transito: non applicabile (nessuna trasmissione).
- Possibilità di richiedere la cancellazione: sì, direttamente nell'app ("Cancella tutti i dati").

## Da verificare prima dell'invio

- [ ] Nessuna libreria aggiunta dopo questa data invia dati (analisi del bundle e del traffico di rete)
- [ ] Le categorie "Salute e fitness" e i requisiti delle app sul tema dipendenze di ciascuno store
- [ ] Dichiarazione app per la salute (Play): "Salute mentale e comportamentale", non dispositivo medico
- [ ] Disclaimer "non è un dispositivo medico" nella descrizione dello store
- [ ] Informativa pubblicata a un indirizzo pubblico e link nella Play Console

Elenco completo con priorità: `docs/legal/publication-checklist.md`.
