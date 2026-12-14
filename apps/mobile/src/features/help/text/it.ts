import type { HelpSectionId, SectionText } from "./sections";

/**
 * Help Center texts in Italian, valid in every country: anything country-specific (numbers,
 * services, laws) lives in countries/. Self-help suggestions are general and framed as
 * options; they still need a professional review before the beta (issue #17).
 */
export const IT_SECTIONS: Readonly<Record<HelpSectionId, SectionText>> = {
  urge: {
    title: "Ho un impulso adesso",
    summary: "Cose che puoi fare nei prossimi minuti.",
    body: [
      "Gli impulsi tendono a salire, raggiungere un picco e poi scendere. Non devi decidere niente adesso.",
      "• Aspetta 15 minuti e osserva l'impulso senza agire.",
      "• Respira lentamente per un minuto.",
      "• Cambia ambiente: esci, cammina, allontanati dal telefono o dal luogo di gioco.",
      "• Scrivi o chiama una persona di fiducia.",
      "• Ricorda perché hai iniziato questo percorso.",
      "• Rendi più difficile l'accesso immediato a soldi e carte.",
      'Dalla Dashboard, "Ho un impulso" ti guida nella respirazione e nell\'attesa.',
    ],
  },
  "after-relapse": {
    title: "Ho giocato",
    summary: "Cosa puoi fare dopo una ricaduta.",
    body: [
      "Una ricaduta non cancella il percorso fatto. I tuoi periodi precedenti e i traguardi raggiunti restano nello storico.",
      "• Se puoi, registra la ricaduta: aiuta a riconoscere i momenti difficili.",
      "• Pensa a cosa c'era prima: un'emozione, un luogo, una persona, del denaro disponibile.",
      "• Parlarne con qualcuno di cui ti fidi può aiutare.",
      "• Se ti preoccupa il denaro speso, un servizio di cura può aiutarti anche su questo.",
    ],
  },
  professional: {
    title: "Trova aiuto professionale",
    summary: "Servizi, linee d'ascolto e gruppi.",
    body: [
      "Non devi affrontare tutto in solitudine: esistono servizi specializzati, linee d'ascolto e gruppi di auto-mutuo aiuto.",
    ],
  },
  protect: {
    title: "Strumenti per proteggerti",
    summary: "Ridurre le occasioni di giocare.",
    body: [
      "Mettere distanza tra te e il gioco rende più facile superare i momenti difficili.",
      "• Molte banche permettono di impostare limiti o blocchi sui pagamenti: chiedi alla tua.",
      "• Disattiva notifiche, email e app di scommesse o casinò.",
    ],
  },
  emergency: {
    title: "Se sei in pericolo",
    summary: "Emergenze e ascolto immediato.",
    body: [
      "Se tu o qualcun altro siete in pericolo immediato, chiama subito il numero di emergenza.",
      "Se ti senti in difficoltà e hai bisogno di parlare, c'è chi ascolta.",
    ],
  },
  faq: {
    title: "Domande frequenti",
    summary: "Privacy, stima del denaro, ricadute.",
    body: [],
    faq: [
      {
        question: "Questa app è una terapia?",
        answer:
          'No. È uno strumento personale per seguire il tuo percorso. Per un supporto professionale puoi rivolgerti ai servizi elencati in "Trova aiuto professionale".',
      },
      {
        question: "Se ricado perdo tutto?",
        answer:
          "No. Il periodo precedente resta nello storico con i suoi traguardi, e il tempo totale continua a contare.",
      },
      {
        question: "Chi vede i miei dati?",
        answer:
          "Nessuno: restano su questo telefono. L'app non ha account e non invia i tuoi dati in rete.",
      },
      {
        question: "Il denaro mostrato è reale?",
        answer:
          "È una stima basata su quanto ci hai indicato. Puoi modificarla o disattivarla dalle Impostazioni.",
      },
      {
        question: "Posso cambiare la data di inizio?",
        answer: "Sì, da Impostazioni → Inizio del periodo in corso.",
      },
    ],
  },
  about: {
    title: "Informazioni sull'app",
    summary: "Cosa fa e cosa non fa.",
    body: [
      "Questa app non è una terapia e non sostituisce un professionista.",
      "Non è un dispositivo medico: non fa diagnosi e non tratta né previene alcuna malattia o disturbo. Per una valutazione rivolgiti a un medico o a un servizio per le dipendenze.",
      "I tuoi dati restano sul telefono: nessun account, nessuna pubblicità, nessun invio in rete.",
      "Le risorse sono verificate su fonti ufficiali; ogni scheda indica la fonte e la data di verifica.",
      "Free è un progetto indipendente: non è affiliato né approvato dagli enti e dai servizi citati, di cui riporta solo i contatti pubblici.",
    ],
  },
  privacy: {
    title: "Informativa sulla privacy",
    summary: "Quali dati usa l'app e dove restano.",
    body: [
      "Sviluppatore e titolare: Nicholas Locatelli. Per contatti usa l'indirizzo email indicato nella scheda dell'app sullo store.",
      "In breve: l'app non richiede registrazione e non chiede nome, email o numero di telefono. Tutto ciò che inserisci resta solo su questo telefono. L'app non invia dati a server, non usa strumenti di analisi né pubblicità, non vende né condivide dati.",
      "Dati che inserisci e che restano nello spazio privato dell'app su questo telefono:",
      "• Percorso: date di inizio, periodi, ricadute, impulsi e note.",
      "• Stima del denaro, se la attivi.",
      "• Preferenze: lingua, paese, tema, promemoria, blocco dell'app.",
      "Questi dati possono riguardare la tua salute. Per questo non lasciano il telefono e nessuno, nemmeno lo sviluppatore, può leggerli.",
      'I dati sono esclusi dai backup automatici del sistema. Se crei un file con "Esporta in un file", decidi tu dove salvarlo: il file non è cifrato e chi vi accede può leggerlo.',
      "Permessi: le notifiche servono solo per i promemoria che attivi, e i loro testi non rivelano il contenuto dell'app. L'impronta, il volto o il PIN del blocco dell'app sono verificati dal sistema operativo: l'app non li riceve e non li salva.",
      "I numeri e i siti della sezione Aiuto si aprono nell'app del telefono o nel browser solo quando li tocchi. Da quel momento valgono le informative di quei servizi.",
      "Puoi cancellare tutto in ogni momento da Impostazioni → Privacy e dati → Cancella tutti i dati, oppure disinstallando l'app.",
      "Se l'informativa cambia, la nuova versione sarà in questa pagina e nella scheda dell'app sullo store. Versione del 14 dicembre 2026.",
    ],
  },
};
