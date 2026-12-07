/* =============================================================================
   MERCURIUS OS — SITE CONTENT (single source of truth for all copy)
   -----------------------------------------------------------------------------
   - Every visible string on the page lives here. Layout code never hardcodes copy.
   - index.html elements carry data-c="<key path>" and mirror this text as a
     no-JS fallback; main.js renders from this object on load.
   - Source: client-report-needs-to-be-in-site.pdf (client brief, 2026-11-18).
     Copy is taken from the brief, lightly edited for grammar and for visitors
     (the brief partly addresses us, e.g. "Door deze AI-leercyclus expliciet te
     benoemen…").
   - Entries marked  // [CONFIRM]  are NOT literally in the brief (derived or
     still to be confirmed by the client). The tag lives ONLY in comments.
     Audit:  grep -n "\[CONFIRM\]" content.js
   ========================================================================== */

window.MERCURIOUS_CONTENT = {
  // MARK: - Meta
  meta: {
    title: "Mercurius OS",
    description: "Mercurius OS begrijpt, creëert en optimaliseert content voor elk social kanaal. Autonome AI-agents orkestreren je volledige socialmedialandschap.",
    locale: "nl_NL",
  },

  // MARK: - Lang
  // Taal- en valutaschakelaar + toegankelijkheidslabels (niet zichtbaar).
  // Andere talen: content.en.js, content.no.js, content.sv.js, content.da.js, content.fi.js
  lang: {
    label: "Taal",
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
    skip: "Naar de inhoud",
    mainNav: "Hoofdmenu",
    footerNav: "Footer",
    home: "Mercurius OS home",
    showcase: "Demo van een workflow",
  },

  // MARK: - Nav
  nav: {
    platform: "Platform",
    workflow: "Agents in actie",
    cases: "Use case",
    pricing: "Prijzen",
    faq: "FAQ",
    cta: "Boek een demo",
    menuOpen: "Menu openen",
    menuClose: "Menu sluiten",
  },

  // MARK: - Hero
  // Brief: CTA "Optie 3: De Innovatie Focus (Kort & Krachtig voor de Homepage)"
  hero: {
    // Brief CTA "Optie 3 (Innovatie Focus)": sub-headline opens the subtitle, button
    // "Activeer je AI-Agents" kept. The H1 states plainly what the product does
    // (feedback 2026-11-18: purpose was unclear). Pill eyebrow removed 2026-11-20. // [CONFIRM]
    kicker: "Mercurius OS · AI Intelligence",
    titleStart: "Eén bron erin.",
    titleHighlight: "Content voor elk kanaal",
    titleEnd: "eruit.",
    lead: "AI-agents doen het werk, jij houdt de regie.",
    subtitle: "Het eerste AI-native besturingssysteem voor social media. AI-agents maken van één video of product-update content voor TikTok, Instagram, LinkedIn en meer, publiceren die en leren van elke reactie.",
    // hero note under the title (prototype-g/h), after the "Mercurius OS" kicker
    note: "AI-agents creëren content voor elk kanaal en worden slimmer van elke reactie.",
    ctaPrimary: "Activeer je AI-Agents",
    ctaSecondary: "Bekijk hoe het werkt",
    notes: ["14 dagen gratis proberen", "Geen credits, geen verrassingen"], // from pricing table + FAQ

    // Hero funnel visual (funnel.js). Outputs = the six platforms the brief names.
    funnel: {
      label: "Eén YouTube-video gaat de Mercurius OS-funnel in. AI-agents maken er content van voor TikTok, Instagram, Pinterest, LinkedIn, Facebook en Threads, en de prestatiedata stroomt terug om nieuwe content te verbeteren.",
      inputTitle: "Master video",
      inputFile: "productdemo.mp4 · YouTube",
      core: "Mercurius OS",
      coreSub: "4 AI-agents aan het werk",
      loop: "Feedback Loop",
      outputs: [
        { name: "TikTok",    text: "3 short-form video's" },
        { name: "Instagram", text: "Reels & carrousels" },
        { name: "Pinterest", text: "Trending visuals" },
        { name: "LinkedIn",  text: "Carousel voor beslissers" },
        { name: "Facebook",  text: "CRM-gestuurde campagne" },
        { name: "Threads",   text: "Realtime antwoorden" },
      ],
    },

    // Interactive hero dashboard: a SIMULATED run of the YouTube use case
    // (brief: "Van 1 YouTube Video naar … in 5 Minuten"). Illustrative UI only.
    demo: {
      title: "Workflow · Productdemo",
      source: "Master video",
      sourceFile: "productdemo.mp4 · 12:40",
      status: { wait: "Wacht", busy: "Bezig", done: "Klaar", live: "Live" },
      agents: [
        { name: "Ingest Agent",  wait: "Wacht op upload",           busy: "Kijkersdata en retentie analyseren…", done: "3 gouden momenten gevonden" },
        { name: "Video Agent",   wait: "Wacht op gouden momenten",  busy: "Reels knippen en ondertitelen…",      done: "3 Reels & TikToks klaar" },
        { name: "B2B Agent",     wait: "Wacht op kernboodschap",    busy: "LinkedIn-carousel schrijven…",        done: "Carousel voor IT-beslissers klaar" },
        { name: "Context Agent", wait: "Wacht op publicatie",       busy: "Mentions op X & Threads koppelen…",   done: "Monitort mentions op X & Threads" },
      ],
      chart: "Prestatiedata → Feedback Loop",
      counter: "Content-items klaar",
      start: "Start workflow",
      running: "Workflow loopt…",
      replay: "Opnieuw afspelen",
      announce: "Simulatie voltooid: 5 content-items klaar in 4 minuten en 52 seconden.",
      floatReply: { title: "Antwoordsuggestie klaar", text: "Discussie op X · zojuist" },
      floatReels: { title: "3 Reels ingepland", text: "TikTok & Instagram · 18:00" },
    },
  },

  // MARK: - Platform
  // Brief: "Eén intelligentielaag voor elk social platform" + "klikbaar dashboard-element"
  platform: {
    eyebrow: "Platform",
    title: "Eén intelligentielaag voor elk social platform",
    intro: "Waar traditionele marketingsoftware stopt bij het inplannen van een post, begrijpt, creëert en optimaliseert Mercurius OS content voor de specifieke dynamiek van elk kanaal. Het activeert workflows en orkestreert AI-agents over je volledige socialmedialandschap.",
    dashTitle: "Mercurius OS · Kanalen",
    pickLabel: "Kies een platform",
    prompt: "Klik op een platform om te zien wat Mercurius OS daar voor je doet.",
    // Brief names Instagram, LinkedIn (profiel + bedrijfspagina), Facebook, Threads,
    // TikTok, Pinterest. X and YouTube added so the "Real-time" and "Video" texts
    // are reachable from a logo too. // [CONFIRM] extra logos X + YouTube
    channels: [
      { id: "instagram", name: "Instagram", group: "visual" },
      { id: "tiktok",    name: "TikTok",    group: "visual" },
      { id: "pinterest", name: "Pinterest", group: "visual" },
      { id: "linkedin",  name: "LinkedIn",  sub: "Profiel & bedrijfspagina", group: "b2b" },
      { id: "facebook",  name: "Facebook",  group: "b2b" },
      { id: "threads",   name: "Threads",   group: "realtime" },
      { id: "x",         name: "X",         group: "realtime" },
      { id: "youtube",   name: "YouTube",   group: "video" },
      // Brief (dashboards-doc): Bluesky + WhatsApp named under real-time. Appended so the
      // indexes above stay stable for the root page and prototype-g (8 tiles).
      { id: "bluesky",   name: "Bluesky",   group: "realtime" },
      { id: "whatsapp",  name: "WhatsApp",  group: "realtime" },
    ],
    // Brief: "AI-features nog sterker benadrukken" — the AI-first rewrite of this section.
    // Used by prototype-h; the root page still shows title/intro/groups above.
    ai: {
      title: "Het eerste AI-native besturingssysteem voor je social landschap",
      intro: "Waar traditionele marketingsoftware stopt bij het inplannen van een post, fungeert Mercurius OS als de centrale intelligentielaag. Het activeert autonome workflows en orkestreert gespecialiseerde AI-agents die de specifieke dynamiek van elk kanaal begrijpen, creëren en optimaliseren.",
      groups: {
        visual: {
          title: "Vision & Trend AI",
          text: "Onze visuele AI-agents scannen live trending formats en herkennen direct welke visuele haken presteren. Het systeem voedt deze intelligentie direct terug in de generatieve AI-fase, waardoor je videoproductie (reels, carrousels) zichzelf continu autonoom optimaliseert.",
        },
        b2b: {
          title: "Predictive Business AI",
          text: "Geen onderbuikgevoel, maar datagestuurde beslissingen. De AI koppelt live markttrends aan directe signalen uit je CRM. Hierdoor voorspelt en target het systeem exact welke B2B- en B2C-content converteert op basis van harde business data.",
        },
        realtime: {
          title: "Real-time Agentic Action",
          text: "Geen statische rapportages achteraf, maar een AI die live anticipeert. De conversatie-agents monitoren merkvermeldingen en opkomende discussies en genereren direct realtime acties, contextuele antwoorden en support-workflows.",
        },
        video: {
          title: "Multimodale Video AI",
          text: "Laat AI je video-orkestratie overnemen. Het systeem analyseert longform videoprestaties en zet deze via slimme cross-channel AI direct om in geoptimaliseerde, kanaalspecifieke short-form formats.",
        },
      },
    },
    groups: {
      visual: {
        title: "Visual & Trend Tech",
        platforms: "Instagram, TikTok & Pinterest",
        text: "Schaal de productie van reels, carrousels en video's. Het systeem herkent direct welke visuele haken en trends presteren en vertaalt creatieve inspiratie naar data-gestuurde campagnes.",
      },
      b2b: {
        title: "B2B & Corporate Growth",
        platforms: "LinkedIn (profiel & bedrijfspagina) & Facebook",
        text: "Verbind marketing met diepe business data. Het systeem stuurt campagnes aan op basis van directe signalen uit je CRM en markttrends, in plaats van onderbuikgevoel.",
      },
      realtime: {
        title: "Real-time Conversation",
        platforms: "X, Threads, Bluesky & WhatsApp",
        text: "Monitor en anticipeer live op conversaties. Het systeem stelt direct realtime acties voor binnen een actieve workflow en integreert klantinteracties in de supportcyclus.",
      },
      video: {
        title: "Video Amplificatie",
        platforms: "YouTube",
        text: "Optimaliseer en orkestreer videocontent. Analyseer prestaties en zet longform video's direct om in bruikbare, kortere formats voor andere kanalen.",
      },
    },
  },

  // MARK: - Loop
  // Brief: "De echte kracht van onze AI ligt in de zogenaamde 'Feedback Loop'"
  loop: {
    eyebrow: "Feedback Loop",
    title: "De echte kracht van onze AI: de Feedback Loop",
    lead: "Een gesloten leercyclus waarin het systeem niet alleen content publiceert, maar continu leert van de prestatiedata.",
    text: "Deze waardevolle data wordt vervolgens direct ingezet om de creatie van nieuwe, geoptimaliseerde content aan te sturen. Zo blijft het platform zichzelf voortdurend verbeteren.",
    center: "Feedback Loop",
    steps: [ // [CONFIRM] step labels derived from the brief's description of the loop
      { title: "Creëren",    text: "AI-agents maken content voor de dynamiek van elk kanaal." },
      { title: "Publiceren", text: "Eén workflow orkestreert al je kanalen tegelijk." },
      { title: "Meten",      text: "Prestatiedata komt per post en per kanaal binnen." },
      { title: "Leren",      text: "Wat werkt, stuurt direct de volgende content aan." },
    ],
  },

  // MARK: - Workflow
  // Brief: "Website Sectie: Use Case in de Praktijk" (visual timeline / stappenplan)
  workflow: {
    eyebrow: "Use case in de praktijk",
    title: "Van 1 YouTube-video naar een autonome cross-channel campagne in 5 minuten",
    intro: "Traditioneel kost het een contentteam dagen om een video te bewerken, teksten te schrijven en alles in te plannen. Met Mercurius OS activeer je één workflow, waarna gespecialiseerde AI-agents het werk volledig autonoom overnemen, optimaliseren en distribueren.",
    flow: {
      source: "Master video",
      ingest: "Ingest Agent",
      time: "± 5 minuten",
      branches: [
        { agent: "Video Agent",   channel: "TikTok & Instagram Reels" },
        { agent: "B2B Agent",     channel: "LinkedIn CRM-targeting" },
        { agent: "Context Agent", channel: "X & Threads real-time" },
      ],
    },
    steps: [
      { label: "Stap 1", title: "De Ingest & Analyse Agent", platforms: "YouTube",
        text: "Je uploadt een nieuwe video of productdemo op YouTube. De Analysis Agent bekijkt niet alleen de video, maar scant direct de eerste live kijkersdata en retentiescores. Het identificeert de absolute 'gouden momenten': de high-engagement segmenten." },
      { label: "Stap 2", title: "De Multimodale Video Agent", platforms: "TikTok & Instagram",
        text: "De Vision-AI pakt deze gouden momenten en knipt ze automatisch op in 3 short-form video's (Reels/TikToks). De agent voegt trending audio-suggesties toe, genereert dynamische ondertitels en past de visuele 'hook' aan op basis van wat op dit exacte moment viraal gaat op TikTok." },
      { label: "Stap 3", title: "De Predictive Business Agent", platforms: "LinkedIn & Facebook",
        text: "Ondertussen vertaalt de B2B Agent de kernboodschap van de video naar een diepgaande tekst-carousel voor LinkedIn. De AI stopt niet bij tekst: het koppelt de content aan je HubSpot/Salesforce CRM-data en past de tone-of-voice automatisch aan om specifiek beslissers in de IT- of marketingsector (je doelgroep) aan te spreken." },
      { label: "Stap 4", title: "De Real-time Context Agent", platforms: "X, Threads & WhatsApp",
        text: "De video lokt reacties en discussies uit. De Conversation Agent monitort de mentions live. Zodra er op X een inhoudelijke discussie ontstaat over het onderwerp, stelt de agent in je dashboard direct een vlijmscherp, contextueel antwoord voor om de autoriteit van je merk te versterken. Klantvragen die via WhatsApp binnenkomen over de video, worden direct gecategoriseerd en doorgestuurd naar support." },
    ],
  },

  // Brief: CTA "Optie 1: De ROI & Tijdsbesparing Focus (Voor Marketing Directors)"
  cta1: {
    title: "Stop met handmatig posten. Start met autonoom groeien.",
    text: "Laat onze AI-agents je social media-kanalen orkestreren terwijl jij je focust op de strategie. Ontdek hoeveel tijd je team bespaart.",
    // Brief offers "Bereken je AI-tijdsbesparing" and "Vraag een AI-Social Audit aan".
    button: "Vraag een AI‑Social Audit aan", // ‑ = non-breaking hyphen (no "AI-" / "Social" split on mobile)
    buttonSecondary: "Bereken je AI-tijdsbesparing", // brief option → jumps to the #roi calculator
  },

  // MARK: - Roi
  // ROI-calculator (#roi). Brief CTA optie 1: "Bereken je AI-tijdsbesparing".
  // Formula (main.js §12): kanalen × posts/week × minuten/post ÷ 60 × 52/12 weken
  // = handmatige uren per maand; × automation = bespaarde uren; × uurtarief = bedrag
  // in de gekozen valuta (prices.js: bereik van de uurtarief-slider per valuta).
  // {pct}, {channels}, {posts}, {minutes}, {rate}, {hours}, {money}, {year} are
  // filled in by main.js; {rate} / units.rate {v} and {money} already include the
  // currency symbol (€60, 700 kr, £50).
  roi: {
    automation: 0.7, // [CONFIRM] share of the manual work Mercurius OS takes over
    eyebrow: "ROI-calculator",
    title: "Hoeveel tijd bespaart jouw team?",
    intro: "Vul je eigen cijfers in en zie direct hoeveel uur en budget AI-agents je elke maand teruggeven.",
    dashTitle: "Mercurius OS · Tijdsbesparing",
    inputs: {
      channels: { label: "Actieve social kanalen", hint: "Instagram, LinkedIn, TikTok…" },
      posts: { label: "Posts per week, per kanaal", hint: "Gemiddeld aantal publicaties" },
      minutes: { label: "Minuten handwerk per post", hint: "Maken, aanpassen, inplannen en rapporteren" },
      rate: { label: "Uurtarief van je team", hint: "Loonkosten of bureautarief" },
    },
    units: { minutes: "{v} min", rate: "{v}/uur", hours: "{v} u" },
    resultLabel: "Geschatte besparing per maand",
    hoursLabel: "uur per maand terug",
    daysLabel: "werkdagen per maand",
    barNow: "Handwerk nu",
    barAfter: "Met Mercurius OS",
    yearLabel: "per jaar",
    assumption: "Schatting: Mercurius OS neemt ongeveer {pct}% van het handwerk over. Je exacte besparing berekenen we samen in de AI-Social Audit.", // [CONFIRM]
    cta: "Vraag je AI-Social Audit aan",
    // Prefilled into the form's message field so sales sees the calculation.
    summary: "Mijn ROI-berekening: {channels} kanalen, {posts} posts per week per kanaal, {minutes} min per post, {rate}/uur → ± {hours} uur en {money} per maand bespaard.",
  },

  // MARK: - Cases
  // Brief: "SaaS Use Case: Van Product-Update naar High-Converting Trial Sign-ups"
  cases: {
    eyebrow: "SaaS use case",
    title: "Van product-update naar high-converting trial sign-ups",
    subtitle: "Hoe SaaS-merk 'CloudScale' 310% meer free trials genereerde uit hun product launch", // [CONFIRM] real customer + figure, or illustrative?
    intro: "Wanneer een SaaS-bedrijf een nieuwe feature lanceert, blijft de marketing vaak steken in één saaie blogpost en een statische LinkedIn-update. Mercurius OS verandert een product-update in een autonome, cross-channel conversiemachine door productdata rechtstreeks te koppelen aan marketingacties.",
    stat: { value: "310%", label: "meer free trials uit één product launch" }, // [CONFIRM]
    items: [
      { kicker: "De trigger", title: "Product Ingest Agent",
        text: "Het productteam pusht een nieuwe feature-release. De Mercurius Ingest Agent leest de technische documentatie en changelog. De AI begrijpt direct de value proposition en de doelgroep (bijv. DevOps Engineers)." },
      { kicker: "De pitch", title: "LinkedIn B2B Agent",
        text: "De agent bouwt automatisch een LinkedIn-campagne gericht op CTO's en Tech Leads. In plaats van algemene teksten personaliseert de AI de copy op basis van live CRM-data. Bedrijven die al in de sales-funnel zitten, krijgen automatisch een variant te zien die inspeelt op hun specifieke pijnpunten." },
      { kicker: "De demo", title: "Vision & TikTok Agent",
        text: "De visuele AI-agent maakt van de schermopnames van de nieuwe feature flitsende, scroll-stopping video's voor TikTok en YouTube Shorts. Het voegt automatisch dynamische zooms, code-overlays en trending tech-audiotracks toe om de aandacht van developers te grijpen." },
      { kicker: "Social listening op X & Reddit", title: "Real-time Context Agent",
        text: "Developers klagen op X (Twitter) en Threads over de traagheid van een concurrent. De Mercurius Listening Agent detecteert dit live en stelt de marketingmanager direct een kant-en-klaar antwoord voor:",
        quoteLabel: "Voorgesteld antwoord",
        quote: "Wij zagen dit probleem ook, daarom hebben we net feature X gelanceerd die dit 10x sneller oplost. Probeer het hier gratis." },
      { kicker: "Het resultaat", title: "De Conversie Loop",
        text: "De AI-agents analyseren welke posts de meeste clicks naar de aanmeldpagina genereren. De presterende invalshoeken worden direct door de AI doorvertaald naar nieuwe content-variaties, waardoor de advertentiekosten dalen en de trial sign-ups stijgen." },
    ],
  },

  // Brief: CTA "Optie 2: De Product-Led Growth Focus (Voor SaaS Founders & Growth Hackers)"
  cta2: {
    title: "Zet social media om in een voorspelbare conversiemachine.",
    text: "Koppel je CRM aan de intelligentielaag van Mercurius OS en laat AI-agents je content optimaliseren voor harde business data.",
    buttonPrimary: "Start je gratis Mercurius OS trial",
    buttonSecondary: "Boek een Live Agent Demo",
  },

  // Brief: CTA "Optie 3: De Innovatie Focus (Kort & Krachtig voor de Homepage)"
  cta3: {
    title: "Klaar voor het post-planning tijdperk?",
    text: "Ervaar de kracht van het eerste AI-native besturingssysteem voor social media.",
    button: "Activeer je AI-Agents",
  },

  // MARK: - Pricing
  // Brief: "pricing pagina" — prijsmatrix, value assurance, jaarlijkse kortings-toggle
  pricing: {
    eyebrow: "Prijzen",
    title: "Welke AI-kracht krijg je voor welk bedrag?",
    intro: "Traditionele software rekent af op het aantal ingeplande posts. Mercurius OS niet: je betaalt voor de intensiteit van de AI. Het aantal actieve agents, de diepte van je CRM-integratie en de realtime reactiesnelheid.",
    toggleLabel: "Facturering",
    monthly: "Maandelijks",
    yearly: "Jaarlijks",
    discount: "−20%",
    noteYearly: "per maand, jaarlijks gefactureerd",
    noteMonthly: "per maand, maandelijks gefactureerd",
    enterpriseNote: "Custom pricing op maat",
    from: "Vanaf",
    per: "/ mnd",
    perLong: "per maand", // screen readers: "/ mnd" is read as "slash m n d"
    rowLabels: ["Social kanalen", "AI Content Multiplier", "Autonome AI-agents", "Data & CRM-koppeling", "Social listening & reactie", "Support"],
    // Bedragen per valuta (EUR/NOK/GBP) staan in prices.js, niet hier.
    // Brief prices are "p/m, jaarlijks". Monthly = yearly ÷ 0.8 (20% yearly discount),
    // rounded. // [CONFIRM] monthly prices €124 / €374
    tiers: [
      { name: "Starter", mode: "AI-Assisted", tagline: "Voor groeiende merken",
        audience: "Marketingteams die AI willen inzetten als slimme assistent.",
        rows: ["Max. 5 kanalen", "Basis (tekst & carousels)", "1 actieve agent (Content Creator)", "Geen (alleen handmatige input)", "Rapportage achteraf", "E-mailsupport"],
        cta: "Start 14 dagen gratis trial" },
      { name: "Growth", mode: "Agentic Workflow", tagline: "Populairst voor SaaS & Agencies",
        audience: "Bedrijven die contentcreatie en distributie willen automatiseren.",
        rows: ["Onbeperkt", "Geavanceerd (Vision-AI voor video/Reels)", "4 actieve agents (Vision, Ingest, B2B, Listening)", "Native CRM (HubSpot/Salesforce)", "Realtime suggesties binnen 15 min.", "Priority support + Slack-kanaal"],
        cta: "Start 14 dagen gratis trial" },
      { name: "Enterprise", mode: "Autonomous OS", tagline: "Voor corporate marketing",
        audience: "Organisaties die een volledig autonoom social ecosysteem willen.",
        rows: ["Onbeperkt + multi-brand", "Volledig multimodaal & custom modellen", "Onbeperkt + custom getrainde agents", "Volledige datalake & custom API-koppelingen", "Instant autonome acties & custom workflows", "Dedicated AI Engineer & Account Manager"],
        cta: "Plan Enterprise Demo" },
    ],
    assurance: "Elk pakket bevat onze core planning engine. Je betaalt puur voor de intelligentie en rekenkracht van de AI-agents.",
  },

  // MARK: - Faq
  faq: {
    eyebrow: "FAQ",
    title: "Veelgestelde vragen",
    items: [
      { q: "Wat is een 'AI-agent' binnen mijn pakket?", a: "Een agent is een gespecialiseerd AI-model dat een specifieke taak autonoom uitvoert. De Vision Agent analyseert en knipt bijvoorbeeld video's, terwijl de Listening Agent live conversaties op X monitort. In het Growth-plan werken deze agents naadloos samen." },
      { q: "Verbruiken de AI-agents credits?", a: "Nee, wij geloven niet in onvoorspelbare credit-pakketten. Binnen je abonnement kun je onbeperkt content genereren en orkestreren binnen de limieten van je gekozen pakket." },
      { q: "Kunnen we maandelijks upgraden of downgraden?", a: "Zeker. Mercurius OS groeit met je mee. Je kunt je abonnement elk moment aanpassen via je dashboard." },
      { q: "Met welke systemen koppelt Mercurius OS?", a: "In het Growth-pakket koppel je native met HubSpot en Salesforce. Enterprise voegt een volledige datalake en custom API-koppelingen toe. Starter werkt met handmatige input." }, // [CONFIRM] derived from pricing table
      { q: "Kan ik Mercurius OS eerst uitproberen?", a: "Ja. Starter en Growth starten met een gratis trial van 14 dagen. Voor Enterprise plannen we eerst een demo." }, // [CONFIRM] derived from pricing table
      { q: "Welke support krijg ik?", a: "Starter heeft e-mailsupport. Growth krijgt priority support en een Slack-kanaal. Enterprise krijgt een dedicated AI Engineer en Account Manager." }, // [CONFIRM] derived from pricing table
      { q: "Wat levert jaarlijks betalen op?", a: "Bij jaarlijkse betaling krijg je 20% korting op je pakket." },
    ],
  },

  // MARK: - Contact
  contact: {
    eyebrow: "Live Agent Demo",
    title: "Zie de AI-agents aan het werk", // [CONFIRM]
    text: "Vertel ons kort over je team en je kanalen. We laten zien wat Mercurius OS voor jouw socialmedialandschap kan doen.", // [CONFIRM]
    points: [ // [CONFIRM]
      "Live demo van de agents op jouw kanalen",
      "Advies over het pakket dat bij je past",
      "Antwoord op je vragen over CRM-koppelingen",
    ],
    form: {
      name: "Naam",
      email: "Zakelijk e-mailadres",
      company: "Bedrijf",
      interest: "Waar ben je in geïnteresseerd?",
      // Values are set by CTA links via data-intent (see main.js).
      interestOptions: {
        demo: "Live Agent Demo",
        trial: "Gratis trial (14 dagen)",
        audit: "AI-Social Audit",
        enterprise: "Enterprise demo",
        savings: "Berekening AI-tijdsbesparing",
      },
      size: "Teamgrootte",
      sizePlaceholder: "Kies…",
      sizeOptions: ["1–10", "11–50", "51–200", "201–1.000", "1.000+"],
      message: "Welke kanalen gebruik je nu?",
      messageHint: "Optioneel",
      submit: "Verstuur aanvraag",
      privacy: "We gebruiken je gegevens alleen om contact met je op te nemen over je aanvraag.",
      privacyLink: "Lees onze privacyverklaring.",
      errors: {
        required: "Vul dit veld in.",
        email: "Vul een geldig e-mailadres in, bijvoorbeeld naam@bedrijf.nl.",
      },
      sending: "Versturen…",
      sendError: "Versturen is niet gelukt. Probeer het opnieuw of mail ons op info@mercuriusos.com.",
      successTitle: "Bedankt, we nemen contact op",
      successText: "We hebben je aanvraag ontvangen en nemen zo snel mogelijk contact met je op.", // [CONFIRM] response time
    },
  },

  // MARK: - Footer
  footer: {
    tagline: "Het AI-native besturingssysteem voor social media.",
    navTitle: "Product",
    roi: "ROI-calculator",
    contactTitle: "Contact",
    email: "info@mercuriusos.com", // [CONFIRM] address (domain from brief: mercuriusos.com)
    copyright: "© 2026 Mercurius OS. Alle rechten voorbehouden.",
    privacy: "Privacy",
    terms: "Voorwaarden",
    kvk: "KvK",
    vat: "Btw",
    credit: "Website door",
  },

  // MARK: - Company details + legal documents
  // One set for every language: scripts/build.mjs reads them from this file only
  // (not from content.<lang>.js) and writes them into all six pages. Run the build
  // after filling them in. Empty fields and links stay hidden on the site.
  // Dutch law: the KvK number (and the btw number when trading) must be on the site.
  // privacyUrl / termsUrl: a relative path gets the language's folder (privacy-policy/ →
  // en/privacy-policy/ on the English site …), see legalUrl in scripts/build.mjs and
  // renderLegal in main.js; a full https:// URL is used as is in every language.
  // The legal pages are static (one per language); the English text is the client's own.
  // Details below: from the client's previous site (Mercurius OS is a trade name of Incapital B.V.).
  company: {
    name: "Incapital B.V.",   // legal name as registered at the KvK
    address: "Keizersgracht 391 A, 1016 EJ Amsterdam",
    kvk: "62844768",
    vat: "",        // btw-identificatienummer, e.g. "NL001234567B01" (not known yet)
    privacyUrl: "privacy-policy/",
    termsUrl: "terms-conditions/",
  },
};
