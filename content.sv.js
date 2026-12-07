/* =============================================================================
   MERCURIUS OS — SITE CONTENT, SWEDISH
   -----------------------------------------------------------------------------
   - Swedish mirror of content.js (Dutch = source of truth). Keys and structure
     MUST stay identical: main.js swaps the whole object on a language switch,
     and a missing key falls back to whatever text is currently on the page.
   - Prices live in prices.js (EUR / NOK / GBP), not here.
   - When you change copy in content.js, update the same key here.
   - Translation not yet reviewed by the client or a native speaker. // [CONFIRM]
   ========================================================================== */

window.MERCURIOUS_CONTENT_SV = {
  // MARK: - Meta
  meta: {
    title: "Mercurius OS",
    description: "Mercurius OS förstår, skapar och optimerar innehåll för varje social kanal. Autonoma AI-agenter orkestrerar hela ditt landskap i sociala medier.",
    locale: "sv_SE",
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
    skip: "Gå till innehållet",
    mainNav: "Huvudmeny",
    footerNav: "Sidfot",
    home: "Mercurius OS startsida",
    showcase: "Demo av ett arbetsflöde",
  },

  // MARK: - Nav
  nav: {
    platform: "Plattform",
    workflow: "Agenter i aktion",
    cases: "Kundcase",
    pricing: "Priser",
    faq: "FAQ",
    cta: "Boka en demo",
    menuOpen: "Öppna meny",
    menuClose: "Stäng meny",
  },

  // MARK: - Hero
  hero: {
    kicker: "Mercurius OS · AI Intelligence",
    titleStart: "En källa in.",
    titleHighlight: "Innehåll för varje kanal",
    titleEnd: "ut.",
    lead: "AI-agenter gör jobbet, du behåller kontrollen.",
    subtitle: "Det första AI-native operativsystemet för sociala medier. AI-agenter gör om en enda video eller produktuppdatering till innehåll för TikTok, Instagram, LinkedIn och mer, publicerar det och lär sig av varje reaktion.",
    note: "AI-agenter skapar innehåll för varje kanal och blir smartare för varje reaktion.",
    ctaPrimary: "Aktivera dina AI-agenter",
    ctaSecondary: "Se hur det fungerar",
    notes: ["14 dagars gratis provperiod", "Inga krediter, inga överraskningar"],

    funnel: {
      label: "En enda YouTube-video går in i Mercurius OS-tratten. AI-agenter gör om den till innehåll för TikTok, Instagram, Pinterest, LinkedIn, Facebook och Threads, och resultatdatan flödar tillbaka för att förbättra nytt innehåll.",
      inputTitle: "Mastervideo",
      inputFile: "produktdemo.mp4 · YouTube",
      core: "Mercurius OS",
      coreSub: "4 AI-agenter i arbete",
      loop: "Feedback Loop",
      outputs: [
        { name: "TikTok",    text: "3 korta videor" },
        { name: "Instagram", text: "Reels och karuseller" },
        { name: "Pinterest", text: "Trendande bilder" },
        { name: "LinkedIn",  text: "Karusell för beslutsfattare" },
        { name: "Facebook",  text: "CRM-styrd kampanj" },
        { name: "Threads",   text: "Svar i realtid" },
      ],
    },

    demo: {
      title: "Arbetsflöde · Produktdemo",
      source: "Mastervideo",
      sourceFile: "produktdemo.mp4 · 12:40",
      status: { wait: "Väntar", busy: "Körs", done: "Klar", live: "Live" },
      agents: [
        { name: "Ingest Agent",  wait: "Väntar på uppladdning",     busy: "Analyserar tittardata och retention…", done: "3 gyllene ögonblick hittade" },
        { name: "Video Agent",   wait: "Väntar på gyllene ögonblick", busy: "Klipper och textar Reels…",          done: "3 Reels och TikToks klara" },
        { name: "B2B Agent",     wait: "Väntar på kärnbudskap",     busy: "Skriver LinkedIn-karusell…",           done: "Karusell för IT-beslutsfattare klar" },
        { name: "Context Agent", wait: "Väntar på publicering",     busy: "Kopplar omnämnanden på X och Threads…", done: "Bevakar omnämnanden på X och Threads" },
      ],
      chart: "Resultatdata → Feedback Loop",
      counter: "Innehållsdelar klara",
      start: "Starta arbetsflöde",
      running: "Arbetsflödet körs…",
      replay: "Spela upp igen",
      announce: "Simuleringen är klar: 5 innehållsdelar klara på 4 minuter och 52 sekunder.",
      floatReply: { title: "Svarsförslag klart", text: "Diskussion på X · nyss" },
      floatReels: { title: "3 Reels schemalagda", text: "TikTok och Instagram · 18:00" },
    },
  },

  // MARK: - Platform
  platform: {
    eyebrow: "Plattform",
    title: "Ett intelligenslager för varje social plattform",
    intro: "Där traditionell marknadsföringsprogramvara slutar vid att schemalägga ett inlägg förstår, skapar och optimerar Mercurius OS innehåll för varje kanals specifika dynamik. Systemet startar arbetsflöden och orkestrerar AI-agenter över hela ditt landskap i sociala medier.",
    dashTitle: "Mercurius OS · Kanaler",
    pickLabel: "Välj en plattform",
    prompt: "Klicka på en plattform för att se vad Mercurius OS gör för dig där.",
    channels: [
      { id: "instagram", name: "Instagram", group: "visual" },
      { id: "tiktok",    name: "TikTok",    group: "visual" },
      { id: "pinterest", name: "Pinterest", group: "visual" },
      { id: "linkedin",  name: "LinkedIn",  sub: "Profil och företagssida", group: "b2b" },
      { id: "facebook",  name: "Facebook",  group: "b2b" },
      { id: "threads",   name: "Threads",   group: "realtime" },
      { id: "x",         name: "X",         group: "realtime" },
      { id: "youtube",   name: "YouTube",   group: "video" },
      { id: "bluesky",   name: "Bluesky",   group: "realtime" },
      { id: "whatsapp",  name: "WhatsApp",  group: "realtime" },
    ],
    ai: {
      title: "Det första AI-native operativsystemet för ditt sociala landskap",
      intro: "Där traditionell marknadsföringsprogramvara slutar vid att schemalägga ett inlägg fungerar Mercurius OS som det centrala intelligenslagret. Systemet startar autonoma arbetsflöden och orkestrerar specialiserade AI-agenter som förstår, skapar och optimerar för varje kanals specifika dynamik.",
      groups: {
        visual: {
          title: "Vision & Trend AI",
          text: "Våra visuella AI-agenter skannar trendande format live och ser direkt vilka visuella hooks som presterar. Systemet för tillbaka den insikten direkt till den generativa AI-fasen, så att din videoproduktion (Reels, karuseller) hela tiden optimerar sig själv.",
        },
        b2b: {
          title: "Predictive Business AI",
          text: "Inte magkänsla, utan datadrivna beslut. AI:n kopplar live-marknadstrender till direkta signaler från ditt CRM, så att systemet förutser och riktar exakt det B2B- och B2C-innehåll som konverterar, baserat på hårda affärsdata.",
        },
        realtime: {
          title: "Real-time Agentic Action",
          text: "Inga statiska rapporter i efterhand, utan en AI som förutser live. Konversationsagenterna bevakar omnämnanden av varumärket och nya diskussioner och skapar direkt åtgärder i realtid, kontextuella svar och support-arbetsflöden.",
        },
        video: {
          title: "Multimodal Video AI",
          text: "Låt AI ta över din videoorkestrering. Systemet analyserar hur långa videor presterar och gör, via smart AI över kanalerna, direkt om dem till optimerade, kanalspecifika korta format.",
        },
      },
    },
    groups: {
      visual: {
        title: "Visual & Trend Tech",
        platforms: "Instagram, TikTok och Pinterest",
        text: "Skala upp produktionen av Reels, karuseller och videor. Systemet ser direkt vilka visuella hooks och trender som presterar och gör kreativ inspiration till datadrivna kampanjer.",
      },
      b2b: {
        title: "B2B & Corporate Growth",
        platforms: "LinkedIn (profil och företagssida) och Facebook",
        text: "Koppla marknadsföringen till djupa affärsdata. Systemet styr kampanjer efter direkta signaler från ditt CRM och marknadstrender, i stället för magkänsla.",
      },
      realtime: {
        title: "Real-time Conversation",
        platforms: "X, Threads, Bluesky och WhatsApp",
        text: "Bevaka och svara på konversationer medan de pågår. Systemet föreslår åtgärder i realtid inom ett aktivt arbetsflöde och för vidare kundinteraktioner till supportcykeln.",
      },
      video: {
        title: "Video Amplification",
        platforms: "YouTube",
        text: "Optimera och orkestrera videoinnehåll. Analysera resultaten och gör om långa videor direkt till kortare, färdiga format för andra kanaler.",
      },
    },
  },

  // MARK: - Loop
  loop: {
    eyebrow: "Feedback Loop",
    title: "Den verkliga kraften i vår AI: Feedback Loop",
    lead: "En sluten inlärningscykel där systemet inte bara publicerar innehåll, utan hela tiden lär sig av resultatdata.",
    text: "Den datan förs sedan direkt tillbaka in i skapandet av nytt, optimerat innehåll. Plattformen förbättrar sig själv, inlägg för inlägg.",
    center: "Feedback Loop",
    steps: [
      { title: "Skapa",     text: "AI-agenter skapar innehåll för varje kanals dynamik." },
      { title: "Publicera", text: "Ett enda arbetsflöde orkestrerar alla dina kanaler samtidigt." },
      { title: "Mät",       text: "Resultatdata kommer in per inlägg och per kanal." },
      { title: "Lär",       text: "Det som fungerar styr direkt nästa innehåll." },
    ],
  },

  // MARK: - Workflow
  workflow: {
    eyebrow: "Kundcase i praktiken",
    title: "Från 1 YouTube-video till en autonom kampanj över alla kanaler på 5 minuter",
    intro: "Traditionellt lägger ett innehållsteam dagar på att redigera en video, skriva texter och schemalägga allt. Med Mercurius OS startar du ett enda arbetsflöde, och specialiserade AI-agenter tar över arbetet helt autonomt: de optimerar och distribuerar.",
    flow: {
      source: "Mastervideo",
      ingest: "Ingest Agent",
      time: "± 5 minuter",
      branches: [
        { agent: "Video Agent",   channel: "TikTok och Instagram Reels" },
        { agent: "B2B Agent",     channel: "LinkedIn CRM-målgrupper" },
        { agent: "Context Agent", channel: "X och Threads i realtid" },
      ],
    },
    steps: [
      { label: "Steg 1", title: "Ingest & Analysis Agent", platforms: "YouTube",
        text: "Du laddar upp en ny video eller produktdemo på YouTube. Analysis Agent tittar inte bara på videon: den skannar direkt den första live-tittardatan och retentionssiffrorna och hittar de verkliga ”gyllene ögonblicken”: segmenten med högst engagemang." },
      { label: "Steg 2", title: "Multimodal Video Agent", platforms: "TikTok och Instagram",
        text: "Vision AI tar de gyllene ögonblicken och klipper automatiskt ut 3 korta videor (Reels/TikToks). Agenten lägger till förslag på trendande ljud, skapar dynamiska undertexter och anpassar den visuella hooken till det som går viralt på TikTok just nu." },
      { label: "Steg 3", title: "Predictive Business Agent", platforms: "LinkedIn och Facebook",
        text: "Samtidigt gör B2B Agent om videons kärnbudskap till en djupgående textkarusell för LinkedIn. AI:n går längre än text: den kopplar innehållet till din CRM-data i HubSpot/Salesforce och anpassar automatiskt tonen så att den talar direkt till beslutsfattare inom IT eller marknadsföring (din målgrupp)." },
      { label: "Steg 4", title: "Real-time Context Agent", platforms: "X, Threads och WhatsApp",
        text: "Videon väcker reaktioner och diskussion. Conversation Agent bevakar omnämnanden live. Så fort en saklig diskussion om ämnet startar på X föreslår agenten ett knivskarpt, kontextuellt svar i din dashboard som stärker varumärkets auktoritet. Kundfrågor om videon som kommer in via WhatsApp kategoriseras och skickas direkt till support." },
    ],
  },

  cta1: {
    title: "Sluta posta manuellt. Börja växa autonomt.",
    text: "Låt våra AI-agenter orkestrera dina kanaler i sociala medier medan du fokuserar på strategin. Se hur mycket tid ditt team sparar.",
    button: "Begär en AI‑Social Audit", // ‑ = non-breaking hyphen
    buttonSecondary: "Beräkna din tidsbesparing med AI",
  },

  // MARK: - Roi
  roi: {
    automation: 0.7,
    eyebrow: "ROI-kalkylator",
    title: "Hur mycket tid sparar ditt team?",
    intro: "Fyll i dina egna siffror och se direkt hur många timmar och hur mycket budget AI-agenterna ger tillbaka varje månad.",
    dashTitle: "Mercurius OS · Tidsbesparing",
    inputs: {
      channels: { label: "Aktiva sociala kanaler", hint: "Instagram, LinkedIn, TikTok…" },
      posts: { label: "Inlägg per vecka, per kanal", hint: "Genomsnittligt antal inlägg" },
      minutes: { label: "Minuter manuellt arbete per inlägg", hint: "Skapa, anpassa, schemalägga och rapportera" },
      rate: { label: "Ditt teams timpris", hint: "Lönekostnad eller byråpris" },
    },
    units: { minutes: "{v} min", rate: "{v}/tim", hours: "{v} tim" },
    resultLabel: "Uppskattad besparing per månad",
    hoursLabel: "timmar tillbaka per månad",
    daysLabel: "arbetsdagar per månad",
    barNow: "Manuellt arbete i dag",
    barAfter: "Med Mercurius OS",
    yearLabel: "per år",
    assumption: "Uppskattning: Mercurius OS tar över ungefär {pct} % av det manuella arbetet. Din exakta besparing räknar vi ut tillsammans i AI-Social Audit.",
    cta: "Begär din AI-Social Audit",
    summary: "Min ROI-beräkning: {channels} kanaler, {posts} inlägg per vecka per kanal, {minutes} min per inlägg, {rate}/tim → ± {hours} timmar och {money} sparat per månad.",
  },

  // MARK: - Cases
  cases: {
    eyebrow: "SaaS-kundcase",
    title: "Från produktuppdatering till högkonverterande provregistreringar",
    subtitle: "Hur SaaS-varumärket ”CloudScale” fick 310 % fler gratis provperioder från sin produktlansering",
    intro: "När ett SaaS-företag lanserar en ny funktion fastnar marknadsföringen ofta vid ett tråkigt blogginlägg och en statisk LinkedIn-uppdatering. Mercurius OS gör om en produktuppdatering till en autonom konverteringsmotor över alla kanaler genom att koppla produktdata direkt till marknadsföringsåtgärder.",
    stat: { value: "310%", label: "fler gratis provperioder från en enda produktlansering" },
    items: [
      { kicker: "Utlösaren", title: "Product Ingest Agent",
        text: "Produktteamet släpper en ny funktion. Mercurius Ingest Agent läser den tekniska dokumentationen och ändringsloggen. AI:n förstår direkt värdeerbjudandet och målgruppen (t.ex. DevOps-ingenjörer)." },
      { kicker: "Pitchen", title: "LinkedIn B2B Agent",
        text: "Agenten bygger automatiskt en LinkedIn-kampanj riktad mot CTO:er och Tech Leads. I stället för generella texter anpassar AI:n budskapet med live CRM-data. Företag som redan finns i säljtratten ser automatiskt en variant som träffar just deras smärtpunkter." },
      { kicker: "Demon", title: "Vision & TikTok Agent",
        text: "Den visuella AI-agenten gör om skärminspelningar av den nya funktionen till snabba, scroll-stoppande videor för TikTok och YouTube Shorts. Den lägger automatiskt till dynamiska zoomningar, kod-overlays och trendande tech-ljud för att fånga utvecklarnas uppmärksamhet." },
      { kicker: "Social listening på X och Reddit", title: "Real-time Context Agent",
        text: "Utvecklare klagar på X (Twitter) och Threads över att en konkurrent är långsam. Mercurius Listening Agent upptäcker det live och föreslår direkt ett färdigt svar till marknadschefen:",
        quoteLabel: "Föreslaget svar",
        quote: "Vi stötte också på det här problemet, och därför har vi precis lanserat funktion X: den löser det 10x snabbare. Prova gratis här." },
      { kicker: "Resultatet", title: "Konverteringsloopen",
        text: "AI-agenterna analyserar vilka inlägg som ger flest klick till registreringssidan. De bäst presterande vinklarna görs direkt om till nya innehållsvarianter, så att annonskostnaderna sjunker och provregistreringarna ökar." },
    ],
  },

  cta2: {
    title: "Gör sociala medier till en förutsägbar konverteringsmotor.",
    text: "Koppla ditt CRM till intelligenslagret i Mercurius OS och låt AI-agenter optimera ditt innehåll efter hårda affärsdata.",
    buttonPrimary: "Starta din gratis Mercurius OS-provperiod",
    buttonSecondary: "Boka en Live Agent Demo",
  },

  cta3: {
    title: "Redo för tiden efter schemaläggning?",
    text: "Upplev kraften i det första AI-native operativsystemet för sociala medier.",
    button: "Aktivera dina AI-agenter",
  },

  // MARK: - Pricing
  pricing: {
    eyebrow: "Priser",
    title: "Hur mycket AI-kraft får du för pengarna?",
    intro: "Traditionell programvara tar betalt per schemalagt inlägg. Det gör inte Mercurius OS: du betalar för AI:ns intensitet. Antalet aktiva agenter, djupet i din CRM-integration och reaktionshastigheten i realtid.",
    toggleLabel: "Fakturering",
    monthly: "Månadsvis",
    yearly: "Årsvis",
    discount: "−20%",
    noteYearly: "per månad, faktureras årsvis",
    noteMonthly: "per månad, faktureras månadsvis",
    enterpriseNote: "Skräddarsytt pris",
    from: "Från",
    per: "/ mån",
    perLong: "per månad",
    rowLabels: ["Sociala kanaler", "AI Content Multiplier", "Autonoma AI-agenter", "Data- och CRM-integration", "Social listening och respons", "Support"],
    tiers: [
      { name: "Starter", mode: "AI-Assisted", tagline: "För växande varumärken",
        audience: "Marknadsteam som vill använda AI som en smart assistent.",
        rows: ["Upp till 5 kanaler", "Bas (text och karuseller)", "1 aktiv agent (Content Creator)", "Ingen (endast manuell input)", "Rapportering i efterhand", "E-postsupport"],
        cta: "Starta 14 dagars gratis provperiod" },
      { name: "Growth", mode: "Agentic Workflow", tagline: "Populärast för SaaS och byråer",
        audience: "Företag som vill automatisera innehållsproduktion och distribution.",
        rows: ["Obegränsat", "Avancerad (Vision AI för video/Reels)", "4 aktiva agenter (Vision, Ingest, B2B, Listening)", "Native CRM (HubSpot/Salesforce)", "Förslag i realtid inom 15 min.", "Prioriterad support + Slack-kanal"],
        cta: "Starta 14 dagars gratis provperiod" },
      { name: "Enterprise", mode: "Autonomous OS", tagline: "För företagsmarknadsföring",
        audience: "Organisationer som vill ha ett helt autonomt socialt ekosystem.",
        rows: ["Obegränsat + flera varumärken", "Helt multimodal och egna modeller", "Obegränsat + specialtränade agenter", "Full datalake och egna API-integrationer", "Omedelbara autonoma åtgärder och egna arbetsflöden", "Dedikerad AI Engineer och Account Manager"],
        cta: "Planera Enterprise-demo" },
    ],
    assurance: "Alla paket innehåller vår kärnmotor för schemaläggning. Du betalar bara för AI-agenternas intelligens och beräkningskraft.",
  },

  // MARK: - Faq
  faq: {
    eyebrow: "FAQ",
    title: "Vanliga frågor",
    items: [
      { q: "Vad är en ”AI-agent” i mitt paket?", a: "En agent är en specialiserad AI-modell som utför en viss uppgift autonomt. Vision Agent analyserar och klipper till exempel videor, medan Listening Agent bevakar live-konversationer på X. I Growth-paketet samarbetar agenterna sömlöst." },
      { q: "Använder AI-agenterna krediter?", a: "Nej, vi tror inte på oförutsägbara kreditpaket. Med ditt abonnemang kan du skapa och orkestrera obegränsat med innehåll inom ramarna för det paket du har valt." },
      { q: "Kan vi uppgradera eller nedgradera varje månad?", a: "Absolut. Mercurius OS växer med dig. Du kan ändra ditt abonnemang när som helst i din dashboard." },
      { q: "Vilka system integrerar Mercurius OS med?", a: "Growth-paketet kopplas direkt till HubSpot och Salesforce. Enterprise lägger till en full datalake och egna API-integrationer. Starter fungerar med manuell input." },
      { q: "Kan jag prova Mercurius OS först?", a: "Ja. Starter och Growth har 14 dagars gratis provperiod. För Enterprise börjar vi med en demo." },
      { q: "Vilken support får jag?", a: "I Starter ingår e-postsupport. Growth får prioriterad support och en Slack-kanal. Enterprise får en dedikerad AI Engineer och Account Manager." },
      { q: "Vad får jag om jag betalar årsvis?", a: "Betalar du årsvis får du 20 % rabatt på ditt paket." },
    ],
  },

  // MARK: - Contact
  contact: {
    eyebrow: "Live Agent Demo",
    title: "Se AI-agenterna i arbete",
    text: "Berätta lite om ditt team och dina kanaler. Vi visar vad Mercurius OS kan göra för ditt landskap i sociala medier.",
    points: [
      "Live-demo av agenterna på dina kanaler",
      "Råd om vilket paket som passar dig",
      "Svar på dina frågor om CRM-integrationer",
    ],
    form: {
      name: "Namn",
      email: "Jobbmejl",
      company: "Företag",
      interest: "Vad är du intresserad av?",
      interestOptions: {
        demo: "Live Agent Demo",
        trial: "Gratis provperiod (14 dagar)",
        audit: "AI-Social Audit",
        enterprise: "Enterprise-demo",
        savings: "Beräkning av tidsbesparing med AI",
      },
      size: "Teamstorlek",
      sizePlaceholder: "Välj…",
      sizeOptions: ["1–10", "11–50", "51–200", "201–1 000", "1 000+"],
      message: "Vilka kanaler använder ni i dag?",
      messageHint: "Valfritt",
      submit: "Skicka förfrågan",
      privacy: "Vi använder bara dina uppgifter för att kontakta dig om din förfrågan.",
      privacyLink: "Läs vår integritetspolicy.",
      errors: {
        required: "Fyll i det här fältet.",
        email: "Ange en giltig e-postadress, t.ex. namn@foretag.se.",
      },
      sending: "Skickar…",
      sendError: "Din förfrågan kunde inte skickas. Försök igen eller mejla oss på info@mercuriusos.com.",
      successTitle: "Tack, vi hör av oss",
      successText: "Vi har tagit emot din förfrågan och återkommer så snart som möjligt.",
    },
  },

  // MARK: - Footer
  footer: {
    tagline: "Det AI-native operativsystemet för sociala medier.",
    navTitle: "Produkt",
    roi: "ROI-kalkylator",
    contactTitle: "Kontakt",
    email: "info@mercuriusos.com",
    copyright: "© 2026 Mercurius OS. Alla rättigheter förbehållna.",
    privacy: "Integritet",
    terms: "Villkor",
    kvk: "Org.nr (KvK)",
    vat: "Momsreg.nr",
    credit: "Webbplats av",
  },
};
