/* =============================================================================
   MERCURIUS OS — SITE CONTENT, DANISH
   -----------------------------------------------------------------------------
   - Danish mirror of content.js (Dutch = source of truth). Keys and structure
     MUST stay identical: main.js swaps the whole object on a language switch,
     and a missing key falls back to whatever text is currently on the page.
   - Prices live in prices.js (EUR / NOK / GBP), not here.
   - When you change copy in content.js, update the same key here.
   - Translation not yet reviewed by the client or a native speaker. // [CONFIRM]
   ========================================================================== */

window.MERCURIOUS_CONTENT_DA = {
  // MARK: - Meta
  meta: {
    title: "Mercurius OS",
    description: "Mercurius OS forstår, skaber og optimerer indhold til alle sociale kanaler. Autonome AI-agenter orkestrerer hele dit landskab på sociale medier.",
    locale: "da_DK",
  },

  // MARK: - Lang
  // Language + currency switch and accessibility labels that are not visible copy
  lang: {
    label: "Sprog",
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
    skip: "Gå til indholdet",
    mainNav: "Hovedmenu",
    footerNav: "Sidefod",
    home: "Mercurius OS forside",
    showcase: "Demo af et workflow",
  },

  // MARK: - Nav
  nav: {
    platform: "Platform",
    workflow: "Agenter i aktion",
    cases: "Kundecase",
    pricing: "Priser",
    faq: "FAQ",
    cta: "Book en demo",
    menuOpen: "Åbn menu",
    menuClose: "Luk menu",
  },

  // MARK: - Hero
  hero: {
    kicker: "Mercurius OS · AI Intelligence",
    titleStart: "Én kilde ind.",
    titleHighlight: "Indhold til alle kanaler",
    titleEnd: "ud.",
    lead: "AI-agenter gør arbejdet, du har kontrollen.",
    subtitle: "Det første AI-native styresystem til sociale medier. AI-agenter forvandler én video eller produktopdatering til indhold til TikTok, Instagram, LinkedIn og meget mere, udgiver det og lærer af hver eneste reaktion.",
    note: "AI-agenter skaber indhold til alle kanaler og bliver klogere for hver reaktion.",
    ctaPrimary: "Aktivér dine AI-agenter",
    ctaSecondary: "Se hvordan det virker",
    notes: ["14 dages gratis prøveperiode", "Ingen credits, ingen overraskelser"],

    funnel: {
      label: "Én YouTube-video går ind i Mercurius OS-tragten. AI-agenter forvandler den til indhold til TikTok, Instagram, Pinterest, LinkedIn, Facebook og Threads, og resultatdataene strømmer tilbage for at forbedre nyt indhold.",
      inputTitle: "Mastervideo",
      inputFile: "produktdemo.mp4 · YouTube",
      core: "Mercurius OS",
      coreSub: "4 AI-agenter i gang",
      loop: "Feedback Loop",
      outputs: [
        { name: "TikTok",    text: "3 korte videoer" },
        { name: "Instagram", text: "Reels og karruseller" },
        { name: "Pinterest", text: "Trendende visuelt indhold" },
        { name: "LinkedIn",  text: "Karrusel til beslutningstagere" },
        { name: "Facebook",  text: "CRM-styret kampagne" },
        { name: "Threads",   text: "Svar i realtid" },
      ],
    },

    demo: {
      title: "Workflow · Produktdemo",
      source: "Mastervideo",
      sourceFile: "produktdemo.mp4 · 12:40",
      status: { wait: "Venter", busy: "Kører", done: "Færdig", live: "Live" },
      agents: [
        { name: "Ingest Agent",  wait: "Venter på upload",           busy: "Analyserer seerdata og fastholdelse…", done: "3 gyldne øjeblikke fundet" },
        { name: "Video Agent",   wait: "Venter på gyldne øjeblikke", busy: "Klipper og tekster Reels…",            done: "3 Reels og TikToks klar" },
        { name: "B2B Agent",     wait: "Venter på kernebudskab",     busy: "Skriver LinkedIn-karrusel…",           done: "Karrusel til IT-beslutningstagere klar" },
        { name: "Context Agent", wait: "Venter på udgivelse",        busy: "Kobler omtaler på X og Threads…",      done: "Overvåger omtaler på X og Threads" },
      ],
      chart: "Resultatdata → Feedback Loop",
      counter: "Indholdselementer klar",
      start: "Start workflow",
      running: "Workflowet kører…",
      replay: "Afspil igen",
      announce: "Simulering færdig: 5 indholdselementer klar på 4 minutter og 52 sekunder.",
      floatReply: { title: "Svarforslag klar", text: "Diskussion på X · lige nu" },
      floatReels: { title: "3 Reels planlagt", text: "TikTok og Instagram · 18:00" },
    },
  },

  // MARK: - Platform
  platform: {
    eyebrow: "Platform",
    title: "Ét intelligenslag til alle sociale platforme",
    intro: "Hvor traditionel marketingsoftware stopper ved at planlægge et opslag, forstår, skaber og optimerer Mercurius OS indhold til hver kanals særlige dynamik. Systemet starter workflows og orkestrerer AI-agenter på tværs af hele dit landskab på sociale medier.",
    dashTitle: "Mercurius OS · Kanaler",
    pickLabel: "Vælg en platform",
    prompt: "Klik på en platform for at se, hvad Mercurius OS gør for dig der.",
    channels: [
      { id: "instagram", name: "Instagram", group: "visual" },
      { id: "tiktok",    name: "TikTok",    group: "visual" },
      { id: "pinterest", name: "Pinterest", group: "visual" },
      { id: "linkedin",  name: "LinkedIn",  sub: "Profil og virksomhedsside", group: "b2b" },
      { id: "facebook",  name: "Facebook",  group: "b2b" },
      { id: "threads",   name: "Threads",   group: "realtime" },
      { id: "x",         name: "X",         group: "realtime" },
      { id: "youtube",   name: "YouTube",   group: "video" },
      { id: "bluesky",   name: "Bluesky",   group: "realtime" },
      { id: "whatsapp",  name: "WhatsApp",  group: "realtime" },
    ],
    ai: {
      title: "Det første AI-native styresystem til dit sociale landskab",
      intro: "Hvor traditionel marketingsoftware stopper ved at planlægge et opslag, fungerer Mercurius OS som det centrale intelligenslag. Systemet starter autonome workflows og orkestrerer specialiserede AI-agenter, der forstår, skaber og optimerer til hver kanals særlige dynamik.",
      groups: {
        visual: {
          title: "Vision & Trend AI",
          text: "Vores visuelle AI-agenter scanner trendende formater live og ser med det samme, hvilke visuelle hooks der performer. Systemet sender den viden direkte tilbage til den generative AI-fase, så din videoproduktion (Reels, karruseller) hele tiden optimerer sig selv.",
        },
        b2b: {
          title: "Predictive Business AI",
          text: "Ikke mavefornemmelse, men datadrevne beslutninger. AI'en kobler live markedstrends til direkte signaler fra dit CRM, så systemet forudsiger og målretter præcis det B2B- og B2C-indhold, der konverterer, baseret på hårde forretningsdata.",
        },
        realtime: {
          title: "Real-time Agentic Action",
          text: "Ingen statiske rapporter bagefter, men en AI, der foregriber live. Samtaleagenterne overvåger omtaler af brandet og nye diskussioner og skaber med det samme handlinger i realtid, kontekstuelle svar og support-workflows.",
        },
        video: {
          title: "Multimodal Video AI",
          text: "Lad AI overtage din videoorkestrering. Systemet analyserer, hvordan lange videoer performer, og forvandler dem via smart AI på tværs af kanaler direkte til optimerede, kanalspecifikke korte formater.",
        },
      },
    },
    groups: {
      visual: {
        title: "Visual & Trend Tech",
        platforms: "Instagram, TikTok og Pinterest",
        text: "Skalér produktionen af Reels, karruseller og videoer. Systemet ser med det samme, hvilke visuelle hooks og trends der performer, og forvandler kreativ inspiration til datadrevne kampagner.",
      },
      b2b: {
        title: "B2B & Corporate Growth",
        platforms: "LinkedIn (profil og virksomhedsside) og Facebook",
        text: "Forbind marketing med dybe forretningsdata. Systemet styrer kampagner efter direkte signaler fra dit CRM og markedstrends i stedet for mavefornemmelse.",
      },
      realtime: {
        title: "Real-time Conversation",
        platforms: "X, Threads, Bluesky og WhatsApp",
        text: "Overvåg og svar på samtaler, mens de foregår. Systemet foreslår handlinger i realtid inden for et aktivt workflow og sender kundeinteraktioner videre til supportcyklussen.",
      },
      video: {
        title: "Video Amplification",
        platforms: "YouTube",
        text: "Optimér og orkestrér videoindhold. Analysér resultaterne, og forvandl lange videoer direkte til kortere, færdige formater til andre kanaler.",
      },
    },
  },

  // MARK: - Loop
  loop: {
    eyebrow: "Feedback Loop",
    title: "Den virkelige styrke i vores AI: Feedback Loop",
    lead: "En lukket læringscyklus, hvor systemet ikke kun udgiver indhold, men hele tiden lærer af resultatdata.",
    text: "De data føres derefter direkte tilbage i skabelsen af nyt, optimeret indhold. Platformen forbedrer sig selv, opslag for opslag.",
    center: "Feedback Loop",
    steps: [
      { title: "Skab",    text: "AI-agenter skaber indhold til hver kanals dynamik." },
      { title: "Udgiv",   text: "Ét workflow orkestrerer alle dine kanaler på én gang." },
      { title: "Mål",     text: "Resultatdata kommer ind pr. opslag og pr. kanal." },
      { title: "Lær",     text: "Det, der virker, styrer direkte det næste indhold." },
    ],
  },

  // MARK: - Workflow
  workflow: {
    eyebrow: "Kundecase i praksis",
    title: "Fra 1 YouTube-video til en autonom kampagne på tværs af kanaler på 5 minutter",
    intro: "Traditionelt bruger et indholdsteam dage på at redigere en video, skrive tekster og planlægge det hele. Med Mercurius OS starter du ét workflow, og specialiserede AI-agenter overtager arbejdet helt autonomt: de optimerer og distribuerer.",
    flow: {
      source: "Mastervideo",
      ingest: "Ingest Agent",
      time: "± 5 minutter",
      branches: [
        { agent: "Video Agent",   channel: "TikTok og Instagram Reels" },
        { agent: "B2B Agent",     channel: "LinkedIn CRM-målretning" },
        { agent: "Context Agent", channel: "X og Threads i realtid" },
      ],
    },
    steps: [
      { label: "Trin 1", title: "Ingest & Analysis Agent", platforms: "YouTube",
        text: "Du uploader en ny video eller produktdemo på YouTube. Analysis Agent ser ikke bare videoen: den scanner straks de første live seerdata og fastholdelsestal og finder de ægte »gyldne øjeblikke«: segmenterne med højest engagement." },
      { label: "Trin 2", title: "Multimodal Video Agent", platforms: "TikTok og Instagram",
        text: "Vision AI tager de gyldne øjeblikke og klipper dem automatisk til 3 korte videoer (Reels/TikToks). Agenten tilføjer forslag til trendende lyd, genererer dynamiske undertekster og tilpasser den visuelle hook til det, der går viralt på TikTok lige nu." },
      { label: "Trin 3", title: "Predictive Business Agent", platforms: "LinkedIn og Facebook",
        text: "Imens forvandler B2B Agent videoens kernebudskab til en dybdegående tekstkarrusel til LinkedIn. AI'en går videre end tekst: den kobler indholdet til dine CRM-data i HubSpot/Salesforce og tilpasser automatisk tonen, så den taler direkte til beslutningstagere inden for IT eller marketing (din målgruppe)." },
      { label: "Trin 4", title: "Real-time Context Agent", platforms: "X, Threads og WhatsApp",
        text: "Videoen skaber reaktioner og diskussion. Conversation Agent overvåger omtaler live. Så snart en saglig diskussion om emnet starter på X, foreslår agenten et knivskarpt, kontekstuelt svar i dit dashboard, der styrker dit brands autoritet. Kundespørgsmål om videoen, der kommer ind via WhatsApp, kategoriseres og sendes straks videre til support." },
    ],
  },

  cta1: {
    title: "Stop med at poste manuelt. Begynd at vokse autonomt.",
    text: "Lad vores AI-agenter orkestrere dine kanaler på sociale medier, mens du fokuserer på strategien. Se, hvor meget tid dit team sparer.",
    button: "Bestil en AI‑Social Audit", // ‑ = non-breaking hyphen
    buttonSecondary: "Beregn din tidsbesparelse med AI",
  },

  // MARK: - Roi
  roi: {
    automation: 0.7,
    eyebrow: "ROI-beregner",
    title: "Hvor meget tid sparer dit team?",
    intro: "Indtast dine egne tal, og se med det samme, hvor mange timer og hvor meget budget AI-agenterne giver dig tilbage hver måned.",
    dashTitle: "Mercurius OS · Tidsbesparelse",
    inputs: {
      channels: { label: "Aktive sociale kanaler", hint: "Instagram, LinkedIn, TikTok…" },
      posts: { label: "Opslag pr. uge, pr. kanal", hint: "Gennemsnitligt antal opslag" },
      minutes: { label: "Minutters manuelt arbejde pr. opslag", hint: "Skabe, tilpasse, planlægge og rapportere" },
      rate: { label: "Dit teams timepris", hint: "Lønomkostning eller bureaupris" },
    },
    units: { minutes: "{v} min", rate: "{v}/t", hours: "{v} t" },
    resultLabel: "Anslået besparelse pr. måned",
    hoursLabel: "timer tilbage pr. måned",
    daysLabel: "arbejdsdage pr. måned",
    barNow: "Manuelt arbejde i dag",
    barAfter: "Med Mercurius OS",
    yearLabel: "pr. år",
    assumption: "Skøn: Mercurius OS overtager omkring {pct} % af det manuelle arbejde. Din præcise besparelse beregner vi sammen i AI-Social Audit.",
    cta: "Bestil din AI-Social Audit",
    summary: "Min ROI-beregning: {channels} kanaler, {posts} opslag pr. uge pr. kanal, {minutes} min pr. opslag, {rate}/t → ± {hours} timer og {money} sparet pr. måned.",
  },

  // MARK: - Cases
  cases: {
    eyebrow: "SaaS-kundecase",
    title: "Fra produktopdatering til højkonverterende prøvetilmeldinger",
    subtitle: "Sådan fik SaaS-brandet »CloudScale« 310 % flere gratis prøveperioder ud af deres produktlancering",
    intro: "Når en SaaS-virksomhed lancerer en ny funktion, går marketingen ofte i stå ved ét kedeligt blogindlæg og en statisk LinkedIn-opdatering. Mercurius OS forvandler en produktopdatering til en autonom konverteringsmaskine på tværs af kanaler ved at koble produktdata direkte til marketingtiltag.",
    stat: { value: "310%", label: "flere gratis prøveperioder fra én produktlancering" },
    items: [
      { kicker: "Udløseren", title: "Product Ingest Agent",
        text: "Produktteamet udgiver en ny funktion. Mercurius Ingest Agent læser den tekniske dokumentation og changelog. AI'en forstår med det samme værditilbuddet og målgruppen (f.eks. DevOps-ingeniører)." },
      { kicker: "Pitchet", title: "LinkedIn B2B Agent",
        text: "Agenten bygger automatisk en LinkedIn-kampagne rettet mod CTO'er og Tech Leads. I stedet for generiske tekster personaliserer AI'en budskabet med live CRM-data. Virksomheder, der allerede er i salgstragten, ser automatisk en variant, der rammer netop deres smertepunkter." },
      { kicker: "Demoen", title: "Vision & TikTok Agent",
        text: "Den visuelle AI-agent forvandler skærmoptagelser af den nye funktion til skarpe, scroll-stoppende videoer til TikTok og YouTube Shorts. Den tilføjer automatisk dynamiske zoom, kode-overlays og trendende tech-lyd for at fange udviklernes opmærksomhed." },
      { kicker: "Social listening på X og Reddit", title: "Real-time Context Agent",
        text: "Udviklere klager på X (Twitter) og Threads over, at en konkurrent er langsom. Mercurius Listening Agent opdager det live og foreslår straks et færdigt svar til marketingchefen:",
        quoteLabel: "Foreslået svar",
        quote: "Vi stødte også på det problem, og derfor har vi netop lanceret funktion X: den løser det 10x hurtigere. Prøv den gratis her." },
      { kicker: "Resultatet", title: "Konverteringsloopet",
        text: "AI-agenterne analyserer, hvilke opslag der giver flest klik til tilmeldingssiden. De bedst performende vinkler omsættes straks til nye indholdsvarianter, så annonceomkostningerne falder og prøvetilmeldingerne stiger." },
    ],
  },

  cta2: {
    title: "Gør sociale medier til en forudsigelig konverteringsmaskine.",
    text: "Forbind dit CRM med intelligenslaget i Mercurius OS, og lad AI-agenter optimere dit indhold efter hårde forretningsdata.",
    buttonPrimary: "Start din gratis Mercurius OS-prøveperiode",
    buttonSecondary: "Book en Live Agent Demo",
  },

  cta3: {
    title: "Klar til tiden efter opslagsplanlægning?",
    text: "Oplev styrken i det første AI-native styresystem til sociale medier.",
    button: "Aktivér dine AI-agenter",
  },

  // MARK: - Pricing
  pricing: {
    eyebrow: "Priser",
    title: "Hvor meget AI-kraft får du for pengene?",
    intro: "Traditionel software tager betaling pr. planlagt opslag. Det gør Mercurius OS ikke: du betaler for AI'ens intensitet. Antallet af aktive agenter, dybden af din CRM-integration og reaktionshastigheden i realtid.",
    toggleLabel: "Fakturering",
    monthly: "Månedlig",
    yearly: "Årlig",
    discount: "−20%",
    noteYearly: "pr. måned, faktureret årligt",
    noteMonthly: "pr. måned, faktureret månedligt",
    enterpriseNote: "Skræddersyet pris",
    from: "Fra",
    per: "/ md.",
    perLong: "per måned",
    rowLabels: ["Sociale kanaler", "AI Content Multiplier", "Autonome AI-agenter", "Data- og CRM-integration", "Social listening og respons", "Support"],
    tiers: [
      { name: "Starter", mode: "AI-Assisted", tagline: "Til brands i vækst",
        audience: "Marketingteams, der vil bruge AI som en smart assistent.",
        rows: ["Op til 5 kanaler", "Basis (tekst og karruseller)", "1 aktiv agent (Content Creator)", "Ingen (kun manuel input)", "Rapportering bagefter", "E-mailsupport"],
        cta: "Start 14 dages gratis prøveperiode" },
      { name: "Growth", mode: "Agentic Workflow", tagline: "Mest populær til SaaS og bureauer",
        audience: "Virksomheder, der vil automatisere indholdsproduktion og distribution.",
        rows: ["Ubegrænset", "Avanceret (Vision AI til video/Reels)", "4 aktive agenter (Vision, Ingest, B2B, Listening)", "Native CRM (HubSpot/Salesforce)", "Forslag i realtid inden for 15 min.", "Prioriteret support + Slack-kanal"],
        cta: "Start 14 dages gratis prøveperiode" },
      { name: "Enterprise", mode: "Autonomous OS", tagline: "Til corporate marketing",
        audience: "Organisationer, der vil have et helt autonomt socialt økosystem.",
        rows: ["Ubegrænset + flere brands", "Fuldt multimodal og egne modeller", "Ubegrænset + specialtrænede agenter", "Fuld datalake og egne API-integrationer", "Øjeblikkelige autonome handlinger og egne workflows", "Dedikeret AI Engineer og Account Manager"],
        cta: "Planlæg Enterprise-demo" },
    ],
    assurance: "Alle pakker indeholder vores kernemotor til planlægning. Du betaler kun for AI-agenternes intelligens og regnekraft.",
  },

  // MARK: - Faq
  faq: {
    eyebrow: "FAQ",
    title: "Ofte stillede spørgsmål",
    items: [
      { q: "Hvad er en »AI-agent« i min pakke?", a: "En agent er en specialiseret AI-model, der udfører en bestemt opgave autonomt. Vision Agent analyserer og klipper f.eks. videoer, mens Listening Agent overvåger live samtaler på X. I Growth-pakken arbejder agenterne problemfrit sammen." },
      { q: "Bruger AI-agenterne credits?", a: "Nej, vi tror ikke på uforudsigelige creditpakker. Med dit abonnement kan du skabe og orkestrere ubegrænset indhold inden for rammerne af den pakke, du har valgt." },
      { q: "Kan vi opgradere eller nedgradere hver måned?", a: "Absolut. Mercurius OS vokser med dig. Du kan ændre dit abonnement når som helst fra dit dashboard." },
      { q: "Hvilke systemer integrerer Mercurius OS med?", a: "Growth-pakken forbindes direkte til HubSpot og Salesforce. Enterprise tilføjer en fuld datalake og egne API-integrationer. Starter fungerer med manuel input." },
      { q: "Kan jeg prøve Mercurius OS først?", a: "Ja. Starter og Growth har 14 dages gratis prøveperiode. Til Enterprise starter vi med en demo." },
      { q: "Hvilken support får jeg?", a: "Starter inkluderer e-mailsupport. Growth får prioriteret support og en Slack-kanal. Enterprise får en dedikeret AI Engineer og Account Manager." },
      { q: "Hvad får jeg ud af at betale årligt?", a: "Betaler du årligt, får du 20 % rabat på din pakke." },
    ],
  },

  // MARK: - Contact
  contact: {
    eyebrow: "Live Agent Demo",
    title: "Se AI-agenterne i arbejde",
    text: "Fortæl os lidt om dit team og dine kanaler. Vi viser dig, hvad Mercurius OS kan gøre for dit landskab på sociale medier.",
    points: [
      "Live demo af agenterne på dine kanaler",
      "Råd om den pakke, der passer til dig",
      "Svar på dine spørgsmål om CRM-integrationer",
    ],
    form: {
      name: "Navn",
      email: "Arbejdsmail",
      company: "Virksomhed",
      interest: "Hvad er du interesseret i?",
      interestOptions: {
        demo: "Live Agent Demo",
        trial: "Gratis prøveperiode (14 dage)",
        audit: "AI-Social Audit",
        enterprise: "Enterprise-demo",
        savings: "Beregning af tidsbesparelse med AI",
      },
      size: "Teamstørrelse",
      sizePlaceholder: "Vælg…",
      sizeOptions: ["1–10", "11–50", "51–200", "201–1.000", "1.000+"],
      message: "Hvilke kanaler bruger I i dag?",
      messageHint: "Valgfrit",
      submit: "Send forespørgsel",
      privacy: "Vi bruger kun dine oplysninger til at kontakte dig om din forespørgsel.",
      privacyLink: "Læs vores privatlivspolitik.",
      errors: {
        required: "Udfyld dette felt.",
        email: "Indtast en gyldig e-mailadresse, f.eks. navn@firma.dk.",
      },
      sending: "Sender…",
      sendError: "Din forespørgsel kunne ikke sendes. Prøv igen, eller skriv til os på info@mercuriusos.com.",
      successTitle: "Tak, vi kontakter dig",
      successText: "Vi har modtaget din forespørgsel og vender tilbage hurtigst muligt.",
    },
  },

  // MARK: - Footer
  footer: {
    tagline: "Det AI-native styresystem til sociale medier.",
    navTitle: "Produkt",
    roi: "ROI-beregner",
    contactTitle: "Kontakt",
    email: "info@mercuriusos.com",
    copyright: "© 2026 Mercurius OS. Alle rettigheder forbeholdes.",
    privacy: "Privatliv",
    terms: "Vilkår",
    kvk: "Reg.nr. (KvK)",
    vat: "Moms-nr.",
    credit: "Hjemmeside af",
  },
};
