export type Lang = "it" | "en";

export type ProjectCopy = {
  kicker: string;
  summary: string;
  audience: string;
  problem: string;
  choice: string;
  outcome: string;
  steps: [string, string, string];
  imageAlt: [string, string];
  videoLabel: string;
};

export type Project = {
  slug: string;
  order: number;
  name: string;
  accent: string;
  reconstruction: boolean;
  sourceUrl?: string;
  copy: Record<Lang, ProjectCopy>;
};

export const projects: Project[] = [
  {
    slug: "alexandra",
    order: 1,
    name: "Alexandra",
    accent: "#0c6b4d",
    reconstruction: false,
    sourceUrl: "https://github.com/Hyanaru/AIexandra",
    copy: {
      it: {
        kicker: "Assistente locale",
        summary: "Chat e agenda sullo stesso computer, con una conversazione di esempio.",
        audience: "Per chi vuole un assistente personale senza spedire agenda e conversazioni a un servizio esterno.",
        problem: "Promemoria e calendario sono utili proprio perché sono personali. Spostarli in un account remoto rende più difficile sapere dove finiscono.",
        choice: "Alexandra è un’interfaccia web locale: la chat e l’agenda stanno sulla macchina, e il modello risponde nello stesso ambiente.",
        outcome: "Si può chiedere un promemoria e ritrovarlo nell’agenda. La demo usa una frase e un impegno inventati, senza account o indirizzi di rete.",
        steps: [
          "La chat si apre vuota, con l’agenda ancora senza impegni.",
          "Si chiede un promemoria fittizio per il giorno dopo alle 9.",
          "L’agenda mostra «Preparare la demo» alle 9:00.",
        ],
        imageAlt: [
          "Schermata di Alexandra con la chat vuota e l’agenda senza promemoria.",
          "Schermata di Alexandra in cui il promemoria Preparare la demo compare in agenda alle 9:00.",
        ],
        videoLabel: "Demo di navigazione di Alexandra, senza audio",
      },
      en: {
        kicker: "Local assistant",
        summary: "Chat and agenda on the same computer, shown with a sample conversation.",
        audience: "For someone who wants a personal assistant without sending their agenda and conversations to an external service.",
        problem: "Reminders and calendars are useful because they are personal. Moving them to a remote account makes it harder to know where they end up.",
        choice: "Alexandra is a local web interface: the chat and agenda stay on the machine, and the model answers in the same environment.",
        outcome: "You can ask for a reminder and see it in the agenda. The demo uses an invented sentence and appointment, with no account and no network address.",
        steps: [
          "The chat opens empty, with nothing in the agenda.",
          "A fictional reminder is requested for 9:00 the next day.",
          "The agenda shows “Prepare the demo” at 9:00.",
        ],
        imageAlt: [
          "Alexandra screen with an empty chat and an agenda that has no reminders.",
          "Alexandra screen where the reminder Prepare the demo appears in the agenda at 9:00.",
        ],
        videoLabel: "Alexandra navigation demo, no audio",
      },
    },
  },
  {
    slug: "jopper",
    order: 2,
    name: "Jopper",
    accent: "#1e3a8a",
    reconstruction: false,
    sourceUrl: "https://github.com/Hyanaru/Jopper",
    copy: {
      it: {
        kicker: "Ricerca lavoro supervisionata",
        summary: "Offerte e report di compatibilità, con un profilo dimostrativo separato dai dati reali.",
        audience: "Per chi confronta molte offerte e vuole leggere perché una posizione è copribile prima di candidarsi.",
        problem: "Un giudizio automatico è poco utile se non mostra i vincoli, le competenze coperte e le lacune. La decisione di candidarsi deve restare di chi cerca lavoro.",
        choice: "Jopper tiene profilo, offerte e report sulla macchina. La demo usa il profilo fittizio già incluso nel progetto e non apre un curriculum personale.",
        outcome: "Si passa dall’elenco all’offerta e si legge il report: cosa è coperto, cosa manca e se un vincolo blocca la candidatura.",
        steps: [
          "L’elenco mostra le offerte del profilo dimostrativo.",
          "Si apre Senior Backend Engineer, Payments.",
          "Il report mostra competenze coperte, lacune e vincoli.",
        ],
        imageAlt: [
          "Elenco offerte di Jopper con il profilo dimostrativo: LumenPay, Northwind Logistics e Atelier Studio.",
          "Report di compatibilità di Jopper per l’offerta Senior Backend Engineer, Payments del profilo dimostrativo.",
        ],
        videoLabel: "Demo di navigazione di Jopper, senza audio",
      },
      en: {
        kicker: "Supervised job search",
        summary: "Openings and a compatibility report, using a demo profile kept apart from real personal data.",
        audience: "For someone comparing many openings who wants to read why a role is coverable before applying.",
        problem: "An automatic judgement is weak if it hides constraints, covered skills, and gaps. The decision to apply has to stay with the person searching.",
        choice: "Jopper keeps the profile, openings, and report on the machine. The demo uses the fictional profile shipped with the project and does not open a personal CV.",
        outcome: "You move from the list to an opening and read the report: what is covered, what is missing, and whether a constraint blocks the application.",
        steps: [
          "The list shows the openings from the demo profile.",
          "Senior Backend Engineer, Payments is opened.",
          "The report shows covered skills, gaps, and constraints.",
        ],
        imageAlt: [
          "Jopper openings list for the demo profile: LumenPay, Northwind Logistics, and Atelier Studio.",
          "Jopper compatibility report for the Senior Backend Engineer, Payments opening in the demo profile.",
        ],
        videoLabel: "Jopper navigation demo, no audio",
      },
    },
  },
  {
    slug: "bookeasy",
    order: 3,
    name: "BookEasy",
    accent: "#0f766e",
    reconstruction: true,
    copy: {
      it: {
        kicker: "Visite a capienza limitata",
        summary: "Calendario, fascia oraria e riepilogo. Solo il percorso di chi prenota, con dati inventati.",
        audience: "Per chi deve far scegliere a un visitatore un giorno e una fascia in cui c’è ancora posto.",
        problem: "Se la capienza vive solo nel back office, il visitatore non capisce quali orari sono ancora aperti e quali sono pieni.",
        choice: "Il percorso pubblico ha tre passaggi: il giorno, la fascia, il riepilogo. Questa è una ricostruzione di quelle schermate, non il prodotto in esercizio.",
        outcome: "Si sceglie una fascia del mattino e si vede il riepilogo per due visitatori, senza nominativi, pagamento o strumenti dello staff.",
        steps: [
          "Il calendario di giugno mostra i giorni aperti del Parco delle Vele.",
          "Si seleziona la fascia del mattino, con posti ancora disponibili.",
          "Il riepilogo indica due visitatori, senza dati di pagamento.",
        ],
        imageAlt: [
          "Ricostruzione del calendario BookEasy per il Parco delle Vele, con alcuni giorni di giugno aperti.",
          "Ricostruzione del riepilogo BookEasy per due visitatori nella fascia del mattino, senza nominativi.",
        ],
        videoLabel: "Demo della ricostruzione BookEasy, senza audio",
      },
      en: {
        kicker: "Capacity-limited visits",
        summary: "A calendar, a time slot, and a summary. Only the visitor path, with invented data.",
        audience: "For a service that needs a visitor to choose a day and a time slot that still has room.",
        problem: "If capacity lives only in a back office, the visitor cannot tell which times are still open and which are full.",
        choice: "The public path has three steps: the day, the slot, and the summary. These screens are a reconstruction, not the system in production.",
        outcome: "A morning slot is chosen and the summary shows two visitors, with no names, payment, or staff tools.",
        steps: [
          "The June calendar shows the open days at Parco delle Vele.",
          "The morning slot is selected, with places still available.",
          "The summary lists two visitors and no payment details.",
        ],
        imageAlt: [
          "BookEasy reconstruction of the Parco delle Vele calendar, with some June days open.",
          "BookEasy reconstruction of a summary for two visitors in the morning slot, with no names.",
        ],
        videoLabel: "BookEasy reconstruction demo, no audio",
      },
    },
  },
  {
    slug: "lex11",
    order: 4,
    name: "Lex11",
    accent: "#9a3412",
    reconstruction: true,
    copy: {
      it: {
        kicker: "Prestazione energetica",
        summary: "Una postazione per edificio, zona e risultato sintetico. Valori solo illustrativi.",
        audience: "Per un tecnico che prepara la valutazione di prestazione energetica di un edificio e deve tenere insieme anagrafica, zone e risultato.",
        problem: "Il lavoro si disperde se l’edificio, la zona e la classe restano in schermate scollegate o in file diversi.",
        choice: "Lex11 è una postazione unica. Qui se ne ricostruiscono tre momenti, con l’edificio «Residenza Esempio» e una classe marcata come illustrativa.",
        outcome: "Si passa dall’edificio alla zona selezionata e a un risultato sintetico, senza indirizzi, elaborati o esportazioni.",
        steps: [
          "La postazione mostra Residenza Esempio e le sue zone.",
          "Si seleziona la zona giorno.",
          "Il riquadro laterale mostra una classe illustrativa, non un calcolo ufficiale.",
        ],
        imageAlt: [
          "Ricostruzione di Lex11 con l’edificio fittizio Residenza Esempio e l’elenco delle zone.",
          "Ricostruzione di Lex11 con la zona giorno selezionata e una classe energetica illustrativa.",
        ],
        videoLabel: "Demo della ricostruzione Lex11, senza audio",
      },
      en: {
        kicker: "Energy performance",
        summary: "One workstation for the building, a zone, and a summary result. Values are illustrative only.",
        audience: "For a technician preparing a building energy-performance assessment who needs the building record, zones, and result in one place.",
        problem: "The work falls apart when the building, the zone, and the class live in disconnected screens or separate files.",
        choice: "Lex11 is a single workstation. These frames reconstruct three moments, using the fictional building “Residenza Esempio” and a class marked as illustrative.",
        outcome: "You move from the building to the selected zone and a summary result, with no addresses, official reports, or exports.",
        steps: [
          "The workstation shows Residenza Esempio and its zones.",
          "The living zone is selected.",
          "The side panel shows an illustrative class, not an official calculation.",
        ],
        imageAlt: [
          "Lex11 reconstruction with the fictional building Residenza Esempio and its zone list.",
          "Lex11 reconstruction with the living zone selected and an illustrative energy class.",
        ],
        videoLabel: "Lex11 reconstruction demo, no audio",
      },
    },
  },
  {
    slug: "mcp",
    order: 5,
    name: "MCP",
    accent: "#5b21b6",
    reconstruction: false,
    sourceUrl: "https://github.com/Hyanaru/MCP",
    copy: {
      it: {
        kicker: "Model Context Protocol",
        summary: "Un laboratorio che elenca strumenti e risponde su un archivio di visite inventato.",
        audience: "Per chi vuole vedere un server MCP in azione: quali strumenti espone e che risposta dà su dati controllati.",
        problem: "Il protocollo resta astratto finché non si può scegliere uno strumento e leggere un risultato riproducibile.",
        choice: "Il laboratorio pubblico ha un database dimostrativo tutto suo, uno strumento di disponibilità e un client. Non usa i dati del prodotto di prenotazione.",
        outcome: "Si sceglie la ricerca disponibilità del 14 giugno 2026 e si leggono i posti rimasti nelle due fasce del dataset fittizio.",
        steps: [
          "L’elenco mostra gli strumenti del laboratorio.",
          "Si seleziona la ricerca disponibilità.",
          "Il risultato indica i posti rimasti il 14 giugno 2026.",
        ],
        imageAlt: [
          "Elenco degli strumenti del laboratorio MCP, con la ricerca disponibilità in evidenza.",
          "Risultato della ricerca disponibilità MCP per il 14 giugno 2026 sul dataset fittizio.",
        ],
        videoLabel: "Demo di navigazione del laboratorio MCP, senza audio",
      },
      en: {
        kicker: "Model Context Protocol",
        summary: "A lab that lists tools and answers from an invented visit archive.",
        audience: "For someone who wants to see an MCP server working: which tools it exposes and what it answers on controlled data.",
        problem: "The protocol stays abstract until a tool can be selected and a reproducible result can be read.",
        choice: "The public lab has its own demonstration database, one availability tool, and a client. It does not use the booking product’s data.",
        outcome: "The availability search for 14 June 2026 is selected and the remaining places in the two fictional slots can be read.",
        steps: [
          "The list shows the lab’s tools.",
          "The availability search is selected.",
          "The result shows the places remaining on 14 June 2026.",
        ],
        imageAlt: [
          "List of the MCP lab tools, with the availability search highlighted.",
          "Result of the MCP availability search for 14 June 2026 on the fictional dataset.",
        ],
        videoLabel: "MCP lab navigation demo, no audio",
      },
    },
  },
];

const requiredCopy = ["kicker", "summary", "audience", "problem", "choice", "outcome", "videoLabel"] as const;

export function assertCatalog(items: Project[] = projects): void {
  const slugs = items.map((item) => item.slug);
  if (new Set(slugs).size !== 5 || items.length !== 5) {
    throw new Error("The catalog must contain five unique projects.");
  }
  const expected = ["alexandra", "jopper", "bookeasy", "lex11", "mcp"];
  if (expected.some((slug, index) => slugs[index] !== slug)) {
    throw new Error("Project order must stay Alexandra, Jopper, BookEasy, Lex11, MCP.");
  }
  for (const item of items) {
    const proprietary = item.slug === "bookeasy" || item.slug === "lex11";
    if (proprietary && (item.sourceUrl || !item.reconstruction)) {
      throw new Error(`${item.slug} must stay a reconstruction without a source link.`);
    }
    if (!proprietary && (item.reconstruction || !item.sourceUrl?.startsWith("https://github.com/Hyanaru/"))) {
      throw new Error(`${item.slug} must link to its public GitHub repository.`);
    }
    if (item.sourceUrl?.toLowerCase().includes(`${"bookeasy"}-${"calendar"}`) || item.sourceUrl?.toLowerCase().includes("lex11")) {
      throw new Error(`${item.slug} must not link to a proprietary repository.`);
    }
    for (const lang of ["it", "en"] as const) {
      const copy = item.copy[lang];
      for (const key of requiredCopy) {
        if (!copy[key] || copy[key].trim().length < 12) {
          throw new Error(`${item.slug} ${lang} ${key} is missing.`);
        }
      }
      if (copy.steps.length !== 3 || copy.steps.some((step) => step.trim().length < 12)) {
        throw new Error(`${item.slug} ${lang} needs three demo steps.`);
      }
      if (copy.imageAlt.length !== 2 || copy.imageAlt.some((alt) => alt.trim().length < 12)) {
        throw new Error(`${item.slug} ${lang} needs two image alternatives.`);
      }
    }
  }
}

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((item) => item.slug === slug);
}
