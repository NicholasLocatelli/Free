# Controlli legali e di store per la pubblicazione

_Verifica del 2026-12-14 sul commit `76eb140` (main). Non è una consulenza legale: i punti
segnati "legale" vanno confermati da un professionista._

Priorità: **P0** blocca la pubblicazione · **P1** da chiudere prima del rilascio pubblico ·
**P2** dopo, o solo se si attiva una funzione.

## Già a posto

- **Dipendenze JavaScript dell'app:** ~640 pacchetti, tutti con licenze permissive (MIT, ISC,
  BSD, Apache-2.0, BlueOak, 0BSD, Unlicense, CC0, MPL-2.0 solo per strumenti di build).
  Nessuna licenza GPL/AGPL obbligatoria (`node-forge` è "BSD-3-Clause OR GPL-2.0": vale la BSD).
- **Immagini e icone:** l'app non include immagini, icone di terzi o pacchetti di icone; le
  forme sono disegnate nel codice. I font li gestisce un lavoro separato.
- **Testi:** scritti per l'app. I nomi degli enti (ISS, ADM, Giocatori Anonimi, Telefono Amico)
  sono usati solo per indicarne i contatti pubblici; ora l'app dichiara di non esserne affiliata.
- **Dati:** nessun server, nessuna analisi, nessuna pubblicità; backup di sistema esclusi.
- **Disclaimer:** "non è una terapia", e ora anche "non è un dispositivo medico" (Aiuto →
  Informazioni sull'app).
- **Informativa nell'app:** Aiuto → Informativa sulla privacy, aperta anche da Impostazioni →
  Privacy e dati (richiesta da Google Play).
- **Liste dei siti di gioco:** fonti con licenza compatibile (Block List Project: Unlicense;
  StevenBlack/hosts: MIT, che a sua volta include hostsVN di BigDargon: MIT).

## P0 — bloccano la pubblicazione

1. **Test chiuso di 14 giorni.** Gli account sviluppatore personali creati dopo il 13/11/2023
   devono fare un test chiuso con almeno 12 tester iscritti per 14 giorni di fila prima di
   chiedere l'accesso alla produzione. Iniziando oggi, la richiesta è possibile dal 29 dicembre
   al più presto, poi serve la revisione di Google. **Realistico entro fine anno: app nel test
   chiuso; produzione nelle prime settimane di gennaio.** Non vale per gli account organizzazione.
2. **Account Google Play Console** (25 $ una tantum, verifica dell'identità) e **prima build di
   produzione** (AAB) con EAS. Dopo la prima build, scaricare la chiave di firma.
3. **Icona dell'app originale** (512×512 per la scheda + icona adattiva in `app.json`): oggi
   `app.json` non ha `icon`, quindi verrebbe usata quella predefinita di Expo. Servono anche
   screenshot e immagine in evidenza (1024×500), di proprietà o con licenza chiara.
4. **Informativa a un indirizzo pubblico** (no PDF, non modificabile da altri): la copia è
   `docs/legal/privacy-policy.md`. Il repository è pubblico, quindi può andare su GitHub Pages.
5. **Email di contatto** dello sviluppatore per la scheda dello store (l'informativa rimanda lì).
6. **Moduli della Play Console** ("Contenuti dell'app"):
   - _Dichiarazione app per la salute_: categoria "Salute mentale e comportamentale" (include il
     recupero dalle dipendenze); **non** "dispositivo medico".
   - _Sicurezza dei dati_: nessun dato raccolto né condiviso (`docs/legal/store-privacy.md`).
   - _Classificazione dei contenuti_ (IARC): rispondere che l'app parla di gioco d'azzardo ma non
     ne consente né ne promuove.
   - _Pubblico di destinazione_: solo 18+, così non si applicano le regole per i minori.
   - _Annunci_: nessuno.
7. **Descrizione nello store con disclaimer**: Google chiede alle app di salute non regolamentate
   come dispositivo medico di dire nella descrizione che non lo sono e che non diagnosticano,
   trattano o prevengono malattie. Testo proposto:
   > Free non è un dispositivo medico e non sostituisce un professionista: non fa diagnosi e non
   > tratta né previene alcuna malattia o disturbo.

## P1 — prima del rilascio pubblico

8. **Revisione legale dell'informativa** (GDPR): il presupposto è che lo sviluppatore non tratti
   dati perché restano sul telefono. Confermarlo con un legale, insieme al punto 9.
9. **Qualifica come dispositivo medico (MDR, legale):** il disturbo da gioco d'azzardo è una
   condizione clinica; un software che dichiara di trattarlo o alleviarlo può rientrare nel
   Regolamento UE 2017/745. Free resta fuori se si presenta come strumento personale di
   monitoraggio e informazione: evitare nella scheda e nell'app parole come "terapia",
   "trattamento", "cura", "clinicamente provato".
10. **Avvisi delle licenze open source nell'app:** le licenze MIT/BSD/Apache chiedono di
    includere il testo della licenza con l'app distribuita (React Native, Expo, librerie AndroidX).
    Serve una schermata "Licenze open source" generata dalle dipendenze. Proposta: PR dedicata.
11. **Revisione professionale dei consigli di auto-aiuto** (issue #17), già prevista.
12. **Nome "Free" (marchio, legale):** è una parola comune ed esistono marchi "Free" registrati
    anche per software e telecomunicazioni (es. l'operatore telefonico Free in Francia). Prima di
    investire nel nome, una ricerca su EUIPO (TMview) e UIBM; nello store usare un nome
    distintivo, es. "Free – recupero dal gioco".
13. **Stato di "trader" (DSA):** entro il 1° febbraio 2027 ogni account deve dichiarare se è un
    trader. Finché l'app è gratuita senza acquisti né annunci si è "non trader". Con il blocco dei
    siti a pagamento si diventa trader: dal 1° marzo 2027 Google mostra pubblicamente indirizzo e
    telefono verificati (valutare partita IVA/indirizzo professionale; parere del commercialista).
14. **Verifica della build reale:** controllare l'AAB di produzione (permessi effettivi nel
    manifest, nessuna libreria che invia dati, es. Firebase incluso da `expo-notifications` non
    deve avviarsi senza `google-services.json`).

## P2 — più avanti o se si attiva la funzione

15. **Blocco dei siti:** quando la lista entra nell'app, includere gli avvisi MIT di StevenBlack
    e di hostsVN (BigDargon) nella schermata delle licenze; dichiarazione `VpnService` in Play
    Console; aggiornare informativa e Sicurezza dei dati.
16. **Acquisto nell'app:** diritto di recesso per contenuti digitali (lo gestisce Google Play),
    fiscalità (commercialista), "Ripristina acquisti".
17. **Termini d'uso:** non obbligatori per un'app gratuita senza account; utili con il pagamento.
18. **Pubblicità del gioco:** il "Decreto Dignità" vieta la pubblicità del gioco con vincite in
    denaro. Free non ne fa; nella scheda e nelle immagini non mostrare marchi di operatori.
19. **Licenza del repository:** il codice è pubblico su GitHub ma "tutti i diritti riservati".
    È legittimo, ma chiunque può leggerlo; scegliere una licenza o rendere privato il repository
    è una decisione del proprietario.
20. **iOS:** etichetta privacy di Apple e dati DSA anche su App Store Connect, se e quando.

## Fonti

- Test chiuso: <https://support.google.com/googleplay/android-developer/answer/14151465>
- Dichiarazione app per la salute: <https://support.google.com/googleplay/android-developer/answer/14738291>
- Norme su contenuti e servizi di salute: <https://support.google.com/googleplay/android-developer/answer/16679511>
- Trader DSA (indirizzo pubblico dal 1/3/2027): <https://www.androidheadlines.com/2026/11/google-play-force-developers-publish-home-addresses.html>
- Licenze delle liste: `tools/blocklist/sources.json`; hostsVN MIT da `extensions/gambling/bigdargon/update.json` di StevenBlack/hosts
