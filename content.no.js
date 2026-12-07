/* =============================================================================
   MERCURIUS OS — SITE CONTENT, NORWEGIAN (BOKMÅL)
   -----------------------------------------------------------------------------
   - Norwegian mirror of content.js (Dutch = source of truth). Keys and structure
     MUST stay identical: main.js swaps the whole object on a language switch,
     and a missing key falls back to whatever text is currently on the page.
   - Prices live in prices.js (EUR / NOK / GBP), not here.
   - When you change copy in content.js, update the same key here.
   - Translation not yet reviewed by the client or a native speaker. // [CONFIRM]
   ========================================================================== */

window.MERCURIOUS_CONTENT_NO = {
  // MARK: - Meta
  meta: {
    title: "Mercurius OS",
    description: "Mercurius OS forstår, lager og optimaliserer innhold for hver sosiale kanal. Autonome AI-agenter orkestrerer hele landskapet ditt i sosiale medier.",
    locale: "nb_NO",
  },

  // MARK: - Lang
  // Language + currency switch and accessibility labels that are not visible copy
  lang: {
    label: "Språk",
    nl: "Nederlands",
    en: "English",
    no: "Norsk",
    sv: "Svenska",
    da: "Dansk",
    fi: "Suomi",
  },
  // MARK: - Currency
  currency: {
    label: "Valuta",
  },
  a11y: {
    skip: "Gå til innholdet",
    mainNav: "Hovedmeny",
    footerNav: "Bunntekst",
    home: "Mercurius OS hjem",
    showcase: "Demo av en arbeidsflyt",
  },

  // MARK: - Nav
  nav: {
    platform: "Plattform",
    workflow: "Agenter i aksjon",
    cases: "Brukseksempel",
    pricing: "Priser",
    faq: "FAQ",
    cta: "Book en demo",
    menuOpen: "Åpne meny",
    menuClose: "Lukk meny",
  },

  // MARK: - Hero
  hero: {
    kicker: "Mercurius OS · AI Intelligence",
    titleStart: "Én kilde inn.",
    titleHighlight: "Innhold for hver kanal",
    titleEnd: "ut.",
    lead: "AI-agenter gjør jobben, du har kontrollen.",
    subtitle: "Det første AI-native operativsystemet for sosiale medier. AI-agenter gjør én video eller produktoppdatering om til innhold for TikTok, Instagram, LinkedIn og mer, publiserer det og lærer av hver eneste reaksjon.",
    note: "AI-agenter lager innhold for hver kanal og blir smartere for hver reaksjon.",
    ctaPrimary: "Aktiver AI-agentene dine",
    ctaSecondary: "Se hvordan det fungerer",
    notes: ["14 dagers gratis prøveperiode", "Ingen kreditter, ingen overraskelser"],

    funnel: {
      label: "Én YouTube-video går inn i Mercurius OS-trakten. AI-agenter gjør den om til innhold for TikTok, Instagram, Pinterest, LinkedIn, Facebook og Threads, og resultatdataene strømmer tilbake for å forbedre nytt innhold.",
      inputTitle: "Mastervideo",
      inputFile: "produktdemo.mp4 · YouTube",
      core: "Mercurius OS",
      coreSub: "4 AI-agenter i arbeid",
      loop: "Feedback Loop",
      outputs: [
        { name: "TikTok",    text: "3 korte videoer" },
        { name: "Instagram", text: "Reels og karuseller" },
        { name: "Pinterest", text: "Trendende visuelt innhold" },
        { name: "LinkedIn",  text: "Karusell for beslutningstakere" },
        { name: "Facebook",  text: "CRM-styrt kampanje" },
        { name: "Threads",   text: "Svar i sanntid" },
      ],
    },

    demo: {
      title: "Arbeidsflyt · Produktdemo",
      source: "Mastervideo",
      sourceFile: "produktdemo.mp4 · 12:40",
      status: { wait: "Venter", busy: "Kjører", done: "Ferdig", live: "Live" },
      agents: [
        { name: "Ingest Agent",  wait: "Venter på opplasting",       busy: "Analyserer seerdata og retensjon…", done: "3 gylne øyeblikk funnet" },
        { name: "Video Agent",   wait: "Venter på gylne øyeblikk",   busy: "Klipper og tekster Reels…",         done: "3 Reels og TikToks klare" },
        { name: "B2B Agent",     wait: "Venter på kjernebudskap",    busy: "Skriver LinkedIn-karusell…",        done: "Karusell for IT-beslutningstakere klar" },
        { name: "Context Agent", wait: "Venter på publisering",      busy: "Kobler omtaler på X og Threads…",   done: "Overvåker omtaler på X og Threads" },
      ],
      chart: "Resultatdata → Feedback Loop",
      counter: "Innholdselementer klare",
      start: "Start arbeidsflyt",
      running: "Arbeidsflyten kjører…",
      replay: "Spill av igjen",
      announce: "Simulering fullført: 5 innholdselementer klare på 4 minutter og 52 sekunder.",
      floatReply: { title: "Svarforslag klart", text: "Diskusjon på X · akkurat nå" },
      floatReels: { title: "3 Reels planlagt", text: "TikTok og Instagram · 18:00" },
    },
  },

  // MARK: - Platform
  platform: {
    eyebrow: "Plattform",
    title: "Ett intelligenslag for alle sosiale plattformer",
    intro: "Der tradisjonell markedsføringsprogramvare stopper ved å planlegge et innlegg, forstår, lager og optimaliserer Mercurius OS innhold for dynamikken i hver enkelt kanal. Systemet utløser arbeidsflyter og orkestrerer AI-agenter på tvers av hele landskapet ditt i sosiale medier.",
    dashTitle: "Mercurius OS · Kanaler",
    pickLabel: "Velg en plattform",
    prompt: "Klikk på en plattform for å se hva Mercurius OS gjør for deg der.",
    channels: [
      { id: "instagram", name: "Instagram", group: "visual" },
      { id: "tiktok",    name: "TikTok",    group: "visual" },
      { id: "pinterest", name: "Pinterest", group: "visual" },
      { id: "linkedin",  name: "LinkedIn",  sub: "Profil og bedriftsside", group: "b2b" },
      { id: "facebook",  name: "Facebook",  group: "b2b" },
      { id: "threads",   name: "Threads",   group: "realtime" },
      { id: "x",         name: "X",         group: "realtime" },
      { id: "youtube",   name: "YouTube",   group: "video" },
      { id: "bluesky",   name: "Bluesky",   group: "realtime" },
      { id: "whatsapp",  name: "WhatsApp",  group: "realtime" },
    ],
    ai: {
      title: "Det første AI-native operativsystemet for ditt sosiale landskap",
      intro: "Der tradisjonell markedsføringsprogramvare stopper ved å planlegge et innlegg, fungerer Mercurius OS som det sentrale intelligenslaget. Systemet utløser autonome arbeidsflyter og orkestrerer spesialiserte AI-agenter som forstår, lager og optimaliserer for dynamikken i hver kanal.",
      groups: {
        visual: {
          title: "Vision & Trend AI",
          text: "De visuelle AI-agentene våre skanner trendende formater live og ser umiddelbart hvilke visuelle hooks som presterer. Systemet sender den innsikten rett tilbake til den generative AI-fasen, slik at videoproduksjonen din (Reels, karuseller) hele tiden optimaliserer seg selv.",
        },
        b2b: {
          title: "Predictive Business AI",
          text: "Ikke magefølelse, men datadrevne beslutninger. AI-en kobler live markedstrender til direkte signaler fra CRM-et ditt, slik at systemet forutsier og målretter nøyaktig hvilket B2B- og B2C-innhold som konverterer, basert på harde forretningsdata.",
        },
        realtime: {
          title: "Real-time Agentic Action",
          text: "Ingen statiske rapporter i etterkant, men en AI som foregriper live. Samtaleagentene overvåker omtaler av merkevaren og nye diskusjoner, og genererer umiddelbart handlinger i sanntid, kontekstuelle svar og support-arbeidsflyter.",
        },
        video: {
          title: "Multimodal Video AI",
          text: "La AI ta over videoorkestreringen. Systemet analyserer resultatene til lange videoer og gjør dem, via smart AI på tvers av kanaler, direkte om til optimaliserte, kanalspesifikke korte formater.",
        },
      },
    },
    groups: {
      visual: {
        title: "Visual & Trend Tech",
        platforms: "Instagram, TikTok og Pinterest",
        text: "Skaler produksjonen av Reels, karuseller og videoer. Systemet ser umiddelbart hvilke visuelle hooks og trender som presterer, og gjør kreativ inspirasjon om til datadrevne kampanjer.",
      },
      b2b: {
        title: "B2B & Corporate Growth",
        platforms: "LinkedIn (profil og bedriftsside) og Facebook",
        text: "Koble markedsføring til dype forretningsdata. Systemet styrer kampanjer etter direkte signaler fra CRM-et ditt og markedstrender, i stedet for magefølelse.",
      },
      realtime: {
        title: "Real-time Conversation",
        platforms: "X, Threads, Bluesky og WhatsApp",
        text: "Overvåk og svar på samtaler mens de skjer. Systemet foreslår handlinger i sanntid innenfor en aktiv arbeidsflyt og sender kundeinteraksjoner videre til supportsyklusen.",
      },
      video: {
        title: "Video Amplification",
        platforms: "YouTube",
        text: "Optimaliser og orkestrer videoinnhold. Analyser resultatene og gjør lange videoer direkte om til kortere, ferdige formater for andre kanaler.",
      },
    },
  },

  // MARK: - Loop
  loop: {
    eyebrow: "Feedback Loop",
    title: "Den virkelige kraften i AI-en vår: Feedback Loop",
    lead: "En lukket læringssyklus der systemet ikke bare publiserer innhold, men hele tiden lærer av resultatdata.",
    text: "Disse dataene sendes rett tilbake inn i produksjonen av nytt, optimalisert innhold. Plattformen forbedrer seg selv, innlegg for innlegg.",
    center: "Feedback Loop",
    steps: [
      { title: "Lag",       text: "AI-agenter lager innhold tilpasset dynamikken i hver kanal." },
      { title: "Publiser",  text: "Én arbeidsflyt orkestrerer alle kanalene dine samtidig." },
      { title: "Mål",       text: "Resultatdata kommer inn per innlegg og per kanal." },
      { title: "Lær",       text: "Det som fungerer, styrer direkte neste innhold." },
    ],
  },

  // MARK: - Workflow
  workflow: {
    eyebrow: "Brukseksempel i praksis",
    title: "Fra 1 YouTube-video til en autonom kampanje på tvers av kanaler på 5 minutter",
    intro: "Tradisjonelt bruker et innholdsteam dager på å redigere en video, skrive tekster og planlegge alt. Med Mercurius OS starter du én arbeidsflyt, og spesialiserte AI-agenter tar over arbeidet helt autonomt: de optimaliserer og distribuerer.",
    flow: {
      source: "Mastervideo",
      ingest: "Ingest Agent",
      time: "± 5 minutter",
      branches: [
        { agent: "Video Agent",   channel: "TikTok og Instagram Reels" },
        { agent: "B2B Agent",     channel: "LinkedIn CRM-målretting" },
        { agent: "Context Agent", channel: "X og Threads i sanntid" },
      ],
    },
    steps: [
      { label: "Steg 1", title: "Ingest & Analysis Agent", platforms: "YouTube",
        text: "Du laster opp en ny video eller produktdemo på YouTube. Analysis Agent ser ikke bare på videoen: den skanner umiddelbart de første live seerdataene og retensjonstallene, og finner de virkelige «gylne øyeblikkene»: segmentene med høyest engasjement." },
      { label: "Steg 2", title: "Multimodal Video Agent", platforms: "TikTok og Instagram",
        text: "Vision AI tar de gylne øyeblikkene og klipper dem automatisk til 3 korte videoer (Reels/TikToks). Agenten legger til forslag til trendende lyd, genererer dynamiske undertekster og tilpasser den visuelle hooken til det som går viralt på TikTok akkurat nå." },
      { label: "Steg 3", title: "Predictive Business Agent", platforms: "LinkedIn og Facebook",
        text: "Samtidig gjør B2B Agent kjernebudskapet i videoen om til en grundig tekstkarusell for LinkedIn. AI-en går lenger enn tekst: den kobler innholdet til CRM-dataene dine i HubSpot/Salesforce og justerer automatisk tonen slik at den treffer beslutningstakere innen IT eller markedsføring (målgruppen din)." },
      { label: "Steg 4", title: "Real-time Context Agent", platforms: "X, Threads og WhatsApp",
        text: "Videoen skaper reaksjoner og diskusjon. Conversation Agent overvåker omtaler live. I det øyeblikket en saklig diskusjon om temaet starter på X, foreslår agenten et knivskarpt, kontekstuelt svar i dashbordet ditt som styrker merkevarens autoritet. Kundespørsmål om videoen som kommer inn via WhatsApp, kategoriseres og sendes umiddelbart til support." },
    ],
  },

  cta1: {
    title: "Slutt å poste manuelt. Begynn å vokse autonomt.",
    text: "La AI-agentene våre orkestrere kanalene dine i sosiale medier mens du fokuserer på strategien. Finn ut hvor mye tid teamet ditt sparer.",
    button: "Be om en AI‑Social Audit", // ‑ = non-breaking hyphen
    buttonSecondary: "Beregn tidsbesparelsen med AI",
  },

  // MARK: - Roi
  roi: {
    automation: 0.7,
    eyebrow: "ROI-kalkulator",
    title: "Hvor mye tid sparer teamet ditt?",
    intro: "Fyll inn dine egne tall og se med en gang hvor mange timer og hvor mye budsjett AI-agentene gir deg tilbake hver måned.",
    dashTitle: "Mercurius OS · Tidsbesparelse",
    inputs: {
      channels: { label: "Aktive sosiale kanaler", hint: "Instagram, LinkedIn, TikTok…" },
      posts: { label: "Innlegg per uke, per kanal", hint: "Gjennomsnittlig antall innlegg" },
      minutes: { label: "Minutter manuelt arbeid per innlegg", hint: "Lage, tilpasse, planlegge og rapportere" },
      rate: { label: "Timepris for teamet ditt", hint: "Lønnskostnad eller byråpris" },
    },
    units: { minutes: "{v} min", rate: "{v}/t", hours: "{v} t" },
    resultLabel: "Estimert besparelse per måned",
    hoursLabel: "timer tilbake per måned",
    daysLabel: "arbeidsdager per måned",
    barNow: "Manuelt arbeid i dag",
    barAfter: "Med Mercurius OS",
    yearLabel: "per år",
    assumption: "Estimat: Mercurius OS tar over omtrent {pct} % av det manuelle arbeidet. Den nøyaktige besparelsen din beregner vi sammen i AI-Social Audit.",
    cta: "Be om din AI-Social Audit",
    summary: "Min ROI-beregning: {channels} kanaler, {posts} innlegg per uke per kanal, {minutes} min per innlegg, {rate}/t → ± {hours} timer og {money} spart per måned.",
  },

  // MARK: - Cases
  cases: {
    eyebrow: "SaaS-brukseksempel",
    title: "Fra produktoppdatering til høykonverterende prøveregistreringer",
    subtitle: "Hvordan SaaS-merket «CloudScale» fikk 310 % flere gratis prøveperioder fra sin produktlansering",
    intro: "Når et SaaS-selskap lanserer en ny funksjon, stopper markedsføringen ofte ved ett kjedelig blogginnlegg og en statisk LinkedIn-oppdatering. Mercurius OS gjør en produktoppdatering om til en autonom konverteringsmotor på tvers av kanaler ved å koble produktdata direkte til markedsføringstiltak.",
    stat: { value: "310%", label: "flere gratis prøveperioder fra én produktlansering" },
    items: [
      { kicker: "Utløseren", title: "Product Ingest Agent",
        text: "Produktteamet slipper en ny funksjon. Mercurius Ingest Agent leser den tekniske dokumentasjonen og endringsloggen. AI-en forstår umiddelbart verdiforslaget og målgruppen (f.eks. DevOps-ingeniører)." },
      { kicker: "Pitchen", title: "LinkedIn B2B Agent",
        text: "Agenten bygger automatisk en LinkedIn-kampanje rettet mot CTO-er og Tech Leads. I stedet for generelle tekster personaliserer AI-en budskapet med live CRM-data. Selskaper som allerede er i salgstrakten, ser automatisk en variant som treffer deres konkrete smertepunkter." },
      { kicker: "Demoen", title: "Vision & TikTok Agent",
        text: "Den visuelle AI-agenten gjør skjermopptak av den nye funksjonen om til raske, scroll-stoppende videoer for TikTok og YouTube Shorts. Den legger automatisk til dynamiske zoomer, kode-overlegg og trendende tech-lyd for å fange utviklernes oppmerksomhet." },
      { kicker: "Social listening på X og Reddit", title: "Real-time Context Agent",
        text: "Utviklere klager på X (Twitter) og Threads over at en konkurrent er treg. Mercurius Listening Agent oppdager dette live og foreslår umiddelbart et ferdig svar til markedssjefen:",
        quoteLabel: "Foreslått svar",
        quote: "Vi møtte også dette problemet, og derfor har vi nettopp lansert funksjon X: den løser det 10x raskere. Prøv den gratis her." },
      { kicker: "Resultatet", title: "Konverteringsloopen",
        text: "AI-agentene analyserer hvilke innlegg som gir flest klikk til registreringssiden. De beste vinklene gjøres umiddelbart om til nye innholdsvarianter, slik at annonsekostnadene går ned og prøveregistreringene går opp." },
    ],
  },

  cta2: {
    title: "Gjør sosiale medier til en forutsigbar konverteringsmotor.",
    text: "Koble CRM-et ditt til intelligenslaget i Mercurius OS og la AI-agenter optimalisere innholdet ditt etter harde forretningsdata.",
    buttonPrimary: "Start din gratis Mercurius OS-prøveperiode",
    buttonSecondary: "Book en Live Agent Demo",
  },

  cta3: {
    title: "Klar for tiden etter innleggsplanlegging?",
    text: "Opplev kraften i det første AI-native operativsystemet for sosiale medier.",
    button: "Aktiver AI-agentene dine",
  },

  // MARK: - Pricing
  pricing: {
    eyebrow: "Priser",
    title: "Hvor mye AI-kraft får du for pengene?",
    intro: "Tradisjonell programvare tar betalt per planlagt innlegg. Det gjør ikke Mercurius OS: du betaler for intensiteten i AI-en. Antall aktive agenter, dybden i CRM-integrasjonen og reaksjonshastigheten i sanntid.",
    toggleLabel: "Fakturering",
    monthly: "Månedlig",
    yearly: "Årlig",
    discount: "−20%",
    noteYearly: "per måned, fakturert årlig",
    noteMonthly: "per måned, fakturert månedlig",
    enterpriseNote: "Skreddersydd pris",
    from: "Fra",
    per: "/ mnd",
    perLong: "per måned",
    rowLabels: ["Sosiale kanaler", "AI Content Multiplier", "Autonome AI-agenter", "Data- og CRM-integrasjon", "Social listening og respons", "Support"],
    tiers: [
      { name: "Starter", mode: "AI-Assisted", tagline: "For merkevarer i vekst",
        audience: "Markedsteam som vil bruke AI som en smart assistent.",
        rows: ["Opptil 5 kanaler", "Basis (tekst og karuseller)", "1 aktiv agent (Content Creator)", "Ingen (kun manuell input)", "Rapportering i etterkant", "E-postsupport"],
        cta: "Start 14 dagers gratis prøveperiode" },
      { name: "Growth", mode: "Agentic Workflow", tagline: "Mest populær for SaaS og byråer",
        audience: "Selskaper som vil automatisere innholdsproduksjon og distribusjon.",
        rows: ["Ubegrenset", "Avansert (Vision AI for video/Reels)", "4 aktive agenter (Vision, Ingest, B2B, Listening)", "Native CRM (HubSpot/Salesforce)", "Forslag i sanntid innen 15 min.", "Prioritert support + Slack-kanal"],
        cta: "Start 14 dagers gratis prøveperiode" },
      { name: "Enterprise", mode: "Autonomous OS", tagline: "For bedriftsmarkedsføring",
        audience: "Organisasjoner som vil ha et helt autonomt sosialt økosystem.",
        rows: ["Ubegrenset + flere merkevarer", "Fullt multimodal og egne modeller", "Ubegrenset + spesialtrente agenter", "Full datalake og egne API-integrasjoner", "Umiddelbare autonome handlinger og egne arbeidsflyter", "Dedikert AI Engineer og Account Manager"],
        cta: "Planlegg Enterprise-demo" },
    ],
    assurance: "Alle pakker inkluderer kjernemotoren vår for planlegging. Du betaler kun for intelligensen og regnekraften til AI-agentene.",
  },

  // MARK: - Faq
  faq: {
    eyebrow: "FAQ",
    title: "Ofte stilte spørsmål",
    items: [
      { q: "Hva er en «AI-agent» i pakken min?", a: "En agent er en spesialisert AI-modell som utfører en bestemt oppgave autonomt. Vision Agent analyserer og klipper for eksempel videoer, mens Listening Agent overvåker live samtaler på X. I Growth-pakken jobber disse agentene sømløst sammen." },
      { q: "Bruker AI-agentene kreditter?", a: "Nei, vi tror ikke på uforutsigbare kredittpakker. Med abonnementet ditt kan du generere og orkestrere ubegrenset innhold innenfor rammene av pakken du har valgt." },
      { q: "Kan vi oppgradere eller nedgradere månedlig?", a: "Absolutt. Mercurius OS vokser med deg. Du kan endre abonnementet ditt når som helst fra dashbordet." },
      { q: "Hvilke systemer integreres Mercurius OS med?", a: "Growth-pakken kobles direkte til HubSpot og Salesforce. Enterprise legger til en full datalake og egne API-integrasjoner. Starter fungerer med manuell input." },
      { q: "Kan jeg prøve Mercurius OS først?", a: "Ja. Starter og Growth har 14 dagers gratis prøveperiode. For Enterprise starter vi med en demo." },
      { q: "Hvilken support får jeg?", a: "Starter inkluderer e-postsupport. Growth får prioritert support og en Slack-kanal. Enterprise får en dedikert AI Engineer og Account Manager." },
      { q: "Hva får jeg ved å betale årlig?", a: "Betaler du årlig, får du 20 % rabatt på pakken din." },
    ],
  },

  // MARK: - Contact
  contact: {
    eyebrow: "Live Agent Demo",
    title: "Se AI-agentene i arbeid",
    text: "Fortell oss litt om teamet og kanalene dine. Vi viser deg hva Mercurius OS kan gjøre for landskapet ditt i sosiale medier.",
    points: [
      "Live demo av agentene på dine kanaler",
      "Råd om pakken som passer deg",
      "Svar på spørsmålene dine om CRM-integrasjoner",
    ],
    form: {
      name: "Navn",
      email: "Jobb-e-post",
      company: "Bedrift",
      interest: "Hva er du interessert i?",
      interestOptions: {
        demo: "Live Agent Demo",
        trial: "Gratis prøveperiode (14 dager)",
        audit: "AI-Social Audit",
        enterprise: "Enterprise-demo",
        savings: "Beregning av tidsbesparelse med AI",
      },
      size: "Teamstørrelse",
      sizePlaceholder: "Velg…",
      sizeOptions: ["1–10", "11–50", "51–200", "201–1 000", "1 000+"],
      message: "Hvilke kanaler bruker dere i dag?",
      messageHint: "Valgfritt",
      submit: "Send forespørsel",
      privacy: "Vi bruker kun opplysningene dine til å kontakte deg om forespørselen.",
      privacyLink: "Les personvernerklæringen vår.",
      errors: {
        required: "Fyll ut dette feltet.",
        email: "Skriv inn en gyldig e-postadresse, f.eks. navn@bedrift.no.",
      },
      sending: "Sender…",
      sendError: "Forespørselen kunne ikke sendes. Prøv igjen, eller send e-post til info@mercuriusos.com.",
      successTitle: "Takk, vi tar kontakt",
      successText: "Vi har mottatt forespørselen din og svarer deg så snart som mulig.",
    },
  },

  // MARK: - Footer
  footer: {
    tagline: "Det AI-native operativsystemet for sosiale medier.",
    navTitle: "Produkt",
    roi: "ROI-kalkulator",
    contactTitle: "Kontakt",
    email: "info@mercuriusos.com",
    copyright: "© 2026 Mercurius OS. Alle rettigheter forbeholdt.",
    privacy: "Personvern",
    terms: "Vilkår",
    kvk: "Org.nr. (KvK)",
    vat: "MVA-nr.",
    credit: "Nettside av",
  },
};
