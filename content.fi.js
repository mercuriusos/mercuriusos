/* =============================================================================
   MERCURIUS OS — SITE CONTENT, FINNISH
   -----------------------------------------------------------------------------
   - Finnish mirror of content.js (Dutch = source of truth). Keys and structure
     MUST stay identical: main.js swaps the whole object on a language switch,
     and a missing key falls back to whatever text is currently on the page.
   - Prices live in prices.js (EUR / NOK / GBP), not here.
   - When you change copy in content.js, update the same key here.
   - Translation not yet reviewed by the client or a native speaker. // [CONFIRM]
   ========================================================================== */

window.MERCURIOUS_CONTENT_FI = {
  // MARK: - Meta
  meta: {
    title: "Mercurius OS",
    description: "Mercurius OS ymmärtää, luo ja optimoi sisältöä jokaiseen somekanavaan. Autonomiset tekoälyagentit orkestroivat koko somekenttäsi.",
    locale: "fi_FI",
  },

  // MARK: - Lang
  // Language + currency switch and accessibility labels that are not visible copy
  lang: {
    label: "Kieli",
    nl: "Nederlands",
    en: "English",
    no: "Norsk",
    sv: "Svenska",
    da: "Dansk",
    fi: "Suomi",
  },
  // MARK: - Currency
  currency: {
    label: "Valuutta",
  },
  a11y: {
    skip: "Siirry sisältöön",
    mainNav: "Päävalikko",
    footerNav: "Alatunniste",
    home: "Mercurius OS etusivu",
    showcase: "Työnkulun demo",
  },

  // MARK: - Nav
  nav: {
    platform: "Alusta",
    workflow: "Agentit toiminnassa",
    cases: "Käyttötapaus",
    pricing: "Hinnat",
    faq: "UKK",
    cta: "Varaa demo",
    menuOpen: "Avaa valikko",
    menuClose: "Sulje valikko",
  },

  // MARK: - Hero
  hero: {
    kicker: "Mercurius OS · AI Intelligence",
    titleStart: "Yksi lähde sisään.",
    titleHighlight: "Sisältöä jokaiseen kanavaan",
    titleEnd: "ulos.",
    lead: "Tekoälyagentit tekevät työn, sinä pidät ohjat.",
    subtitle: "Ensimmäinen tekoälypohjainen käyttöjärjestelmä sosiaaliseen mediaan. Tekoälyagentit muuttavat yhden videon tai tuotepäivityksen sisällöksi TikTokiin, Instagramiin, LinkedIniin ja muualle, julkaisevat sen ja oppivat jokaisesta reaktiosta.",
    note: "Tekoälyagentit luovat sisältöä jokaiseen kanavaan ja oppivat jokaisesta reaktiosta.",
    ctaPrimary: "Aktivoi tekoälyagenttisi",
    ctaSecondary: "Katso miten se toimii",
    notes: ["14 päivän ilmainen kokeilu", "Ei krediittejä, ei yllätyksiä"],

    funnel: {
      label: "Yksi YouTube-video menee Mercurius OS -suppiloon. Tekoälyagentit muuttavat sen sisällöksi TikTokiin, Instagramiin, Pinterestiin, LinkedIniin, Facebookiin ja Threadsiin, ja tulosdata virtaa takaisin parantamaan uutta sisältöä.",
      inputTitle: "Päävideo",
      inputFile: "tuotedemo.mp4 · YouTube",
      core: "Mercurius OS",
      coreSub: "4 tekoälyagenttia työssä",
      loop: "Feedback Loop",
      outputs: [
        { name: "TikTok",    text: "3 lyhytvideota" },
        { name: "Instagram", text: "Reelsit ja karusellit" },
        { name: "Pinterest", text: "Trendaavat visuaalit" },
        { name: "LinkedIn",  text: "Karuselli päättäjille" },
        { name: "Facebook",  text: "CRM-ohjattu kampanja" },
        { name: "Threads",   text: "Vastaukset reaaliajassa" },
      ],
    },

    demo: {
      title: "Työnkulku · Tuotedemo",
      source: "Päävideo",
      sourceFile: "tuotedemo.mp4 · 12:40",
      status: { wait: "Odottaa", busy: "Käynnissä", done: "Valmis", live: "Live" },
      agents: [
        { name: "Ingest Agent",  wait: "Odottaa latausta",           busy: "Analysoi katsojadataa ja pysyvyyttä…", done: "3 kultaista hetkeä löydetty" },
        { name: "Video Agent",   wait: "Odottaa kultaisia hetkiä",   busy: "Leikkaa ja tekstittää Reelsejä…",     done: "3 Reelsiä ja TikTokia valmiina" },
        { name: "B2B Agent",     wait: "Odottaa ydinviestiä",        busy: "Kirjoittaa LinkedIn-karusellia…",     done: "Karuselli IT-päättäjille valmis" },
        { name: "Context Agent", wait: "Odottaa julkaisua",          busy: "Yhdistää mainintoja X:ssä ja Threadsissa…", done: "Seuraa mainintoja X:ssä ja Threadsissa" },
      ],
      chart: "Tulosdata → Feedback Loop",
      counter: "Sisältöä valmiina",
      start: "Käynnistä työnkulku",
      running: "Työnkulku käynnissä…",
      replay: "Toista uudelleen",
      announce: "Simulaatio valmis: 5 sisältöä valmiina 4 minuutissa ja 52 sekunnissa.",
      floatReply: { title: "Vastausehdotus valmis", text: "Keskustelu X:ssä · juuri nyt" },
      floatReels: { title: "3 Reelsiä ajastettu", text: "TikTok ja Instagram · klo 18.00" },
    },
  },

  // MARK: - Platform
  platform: {
    eyebrow: "Alusta",
    title: "Yksi älykerros kaikille sosiaalisen median alustoille",
    intro: "Siinä missä perinteinen markkinointiohjelmisto pysähtyy julkaisun ajastamiseen, Mercurius OS ymmärtää, luo ja optimoi sisältöä jokaisen kanavan omaan dynamiikkaan. Järjestelmä käynnistää työnkulkuja ja orkestroi tekoälyagentteja koko somekentässäsi.",
    dashTitle: "Mercurius OS · Kanavat",
    pickLabel: "Valitse alusta",
    prompt: "Napsauta alustaa nähdäksesi, mitä Mercurius OS tekee sinulle siellä.",
    channels: [
      { id: "instagram", name: "Instagram", group: "visual" },
      { id: "tiktok",    name: "TikTok",    group: "visual" },
      { id: "pinterest", name: "Pinterest", group: "visual" },
      { id: "linkedin",  name: "LinkedIn",  sub: "Profiili ja yrityssivu", group: "b2b" },
      { id: "facebook",  name: "Facebook",  group: "b2b" },
      { id: "threads",   name: "Threads",   group: "realtime" },
      { id: "x",         name: "X",         group: "realtime" },
      { id: "youtube",   name: "YouTube",   group: "video" },
      { id: "bluesky",   name: "Bluesky",   group: "realtime" },
      { id: "whatsapp",  name: "WhatsApp",  group: "realtime" },
    ],
    ai: {
      title: "Ensimmäinen tekoälypohjainen käyttöjärjestelmä somekentällesi",
      intro: "Siinä missä perinteinen markkinointiohjelmisto pysähtyy julkaisun ajastamiseen, Mercurius OS toimii keskeisenä älykerroksena. Se käynnistää autonomisia työnkulkuja ja orkestroi erikoistuneita tekoälyagentteja, jotka ymmärtävät, luovat ja optimoivat jokaisen kanavan omaan dynamiikkaan.",
      groups: {
        visual: {
          title: "Vision & Trend AI",
          text: "Visuaaliset tekoälyagenttimme skannaavat trendaavia formaatteja reaaliajassa ja tunnistavat heti, mitkä visuaaliset koukut toimivat. Järjestelmä syöttää tiedon suoraan takaisin generatiiviseen tekoälyvaiheeseen, joten videotuotantosi (Reelsit, karusellit) optimoi itseään jatkuvasti.",
        },
        b2b: {
          title: "Predictive Business AI",
          text: "Ei mutua, vaan dataan perustuvia päätöksiä. Tekoäly yhdistää reaaliaikaiset markkinatrendit CRM-järjestelmäsi suoriin signaaleihin, joten järjestelmä ennustaa ja kohdentaa juuri sen B2B- ja B2C-sisällön, joka konvertoi, kovan liiketoimintadatan perusteella.",
        },
        realtime: {
          title: "Real-time Agentic Action",
          text: "Ei staattisia raportteja jälkikäteen, vaan tekoäly, joka ennakoi reaaliajassa. Keskusteluagentit seuraavat brändin mainintoja ja nousevia keskusteluja ja luovat heti reaaliaikaisia toimenpiteitä, kontekstiin sopivia vastauksia ja tukityönkulkuja.",
        },
        video: {
          title: "Multimodal Video AI",
          text: "Anna tekoälyn hoitaa videoidesi orkestrointi. Järjestelmä analysoi pitkien videoiden tuloksia ja muuttaa ne älykkään kanavienvälisen tekoälyn avulla suoraan optimoiduiksi, kanavakohtaisiksi lyhytformaateiksi.",
        },
      },
    },
    groups: {
      visual: {
        title: "Visual & Trend Tech",
        platforms: "Instagram, TikTok ja Pinterest",
        text: "Skaalaa Reelsien, karusellien ja videoiden tuotanto. Järjestelmä tunnistaa heti, mitkä visuaaliset koukut ja trendit toimivat, ja muuttaa luovan inspiraation dataan perustuviksi kampanjoiksi.",
      },
      b2b: {
        title: "B2B & Corporate Growth",
        platforms: "LinkedIn (profiili ja yrityssivu) ja Facebook",
        text: "Yhdistä markkinointi syvään liiketoimintadataan. Järjestelmä ohjaa kampanjoita CRM-järjestelmäsi suorien signaalien ja markkinatrendien perusteella, ei mutulla.",
      },
      realtime: {
        title: "Real-time Conversation",
        platforms: "X, Threads, Bluesky ja WhatsApp",
        text: "Seuraa keskusteluja ja vastaa niihin niiden tapahtuessa. Järjestelmä ehdottaa reaaliaikaisia toimenpiteitä aktiivisen työnkulun sisällä ja ohjaa asiakasvuorovaikutuksen tukiprosessiin.",
      },
      video: {
        title: "Video Amplification",
        platforms: "YouTube",
        text: "Optimoi ja orkestroi videosisältöä. Analysoi tuloksia ja muuta pitkät videot suoraan lyhyemmiksi, käyttövalmiiksi formaateiksi muihin kanaviin.",
      },
    },
  },

  // MARK: - Loop
  loop: {
    eyebrow: "Feedback Loop",
    title: "Tekoälymme todellinen voima: Feedback Loop",
    lead: "Suljettu oppimissykli, jossa järjestelmä ei vain julkaise sisältöä, vaan oppii jatkuvasti tulosdatasta.",
    text: "Data syötetään suoraan takaisin uuden, optimoidun sisällön luomiseen. Alusta parantaa itseään julkaisu julkaisulta.",
    center: "Feedback Loop",
    steps: [
      { title: "Luo",       text: "Tekoälyagentit luovat sisältöä jokaisen kanavan dynamiikkaan." },
      { title: "Julkaise",  text: "Yksi työnkulku orkestroi kaikki kanavasi kerralla." },
      { title: "Mittaa",    text: "Tulosdataa tulee julkaisu- ja kanavakohtaisesti." },
      { title: "Opi",       text: "Se, mikä toimii, ohjaa suoraan seuraavaa sisältöä." },
    ],
  },

  // MARK: - Workflow
  workflow: {
    eyebrow: "Käyttötapaus käytännössä",
    title: "Yhdestä YouTube-videosta autonomiseen monikanavakampanjaan 5 minuutissa",
    intro: "Perinteisesti sisältötiimi käyttää päiviä videon editointiin, tekstien kirjoittamiseen ja kaiken ajastamiseen. Mercurius OS:llä käynnistät yhden työnkulun, ja erikoistuneet tekoälyagentit hoitavat työn täysin autonomisesti: optimoivat ja jakelevat.",
    flow: {
      source: "Päävideo",
      ingest: "Ingest Agent",
      time: "± 5 minuuttia",
      branches: [
        { agent: "Video Agent",   channel: "TikTok ja Instagram Reels" },
        { agent: "B2B Agent",     channel: "LinkedIn CRM-kohdennus" },
        { agent: "Context Agent", channel: "X ja Threads reaaliajassa" },
      ],
    },
    steps: [
      { label: "Vaihe 1", title: "Ingest & Analysis Agent", platforms: "YouTube",
        text: "Lataat uuden videon tai tuotedemon YouTubeen. Analysis Agent ei vain katso videota: se skannaa heti ensimmäisen reaaliaikaisen katsojadatan ja pysyvyysluvut ja löytää todelliset ”kultaiset hetket”: segmentit, joissa sitoutuminen on korkeinta." },
      { label: "Vaihe 2", title: "Multimodal Video Agent", platforms: "TikTok ja Instagram",
        text: "Vision AI ottaa kultaiset hetket ja leikkaa niistä automaattisesti 3 lyhytvideota (Reelsit/TikTokit). Agentti lisää ehdotuksia trendaavasta äänestä, luo dynaamiset tekstitykset ja mukauttaa visuaalisen koukun siihen, mikä on TikTokissa juuri nyt viraalia." },
      { label: "Vaihe 3", title: "Predictive Business Agent", platforms: "LinkedIn ja Facebook",
        text: "Samaan aikaan B2B Agent muuttaa videon ydinviestin perusteelliseksi tekstikaruselliksi LinkedIniin. Tekoäly menee pidemmälle kuin teksti: se yhdistää sisällön HubSpot/Salesforce-CRM-dataasi ja säätää äänensävyn automaattisesti puhuttelemaan suoraan IT- tai markkinointipäättäjiä (kohderyhmääsi)." },
      { label: "Vaihe 4", title: "Real-time Context Agent", platforms: "X, Threads ja WhatsApp",
        text: "Video herättää reaktioita ja keskustelua. Conversation Agent seuraa mainintoja reaaliajassa. Heti kun aiheesta alkaa asiallinen keskustelu X:ssä, agentti ehdottaa hallintapaneelissasi terävää, kontekstiin sopivaa vastausta, joka vahvistaa brändisi asiantuntijuutta. WhatsAppin kautta tulevat asiakaskysymykset videosta luokitellaan ja ohjataan heti asiakastukeen." },
    ],
  },

  cta1: {
    title: "Lopeta käsin julkaiseminen. Ala kasvaa autonomisesti.",
    text: "Anna tekoälyagenttiemme orkestroida somekanavasi, kun sinä keskityt strategiaan. Katso, kuinka paljon aikaa tiimisi säästää.",
    button: "Pyydä AI‑Social Audit", // ‑ = non-breaking hyphen
    buttonSecondary: "Laske tekoälyn tuoma ajansäästö",
  },

  // MARK: - Roi
  roi: {
    automation: 0.7,
    eyebrow: "ROI-laskuri",
    title: "Kuinka paljon aikaa tiimisi säästää?",
    intro: "Syötä omat lukusi ja näe heti, kuinka monta tuntia ja kuinka paljon budjettia tekoälyagentit palauttavat sinulle joka kuukausi.",
    dashTitle: "Mercurius OS · Ajansäästö",
    inputs: {
      channels: { label: "Aktiiviset somekanavat", hint: "Instagram, LinkedIn, TikTok…" },
      posts: { label: "Julkaisuja viikossa, per kanava", hint: "Julkaisujen keskimääräinen määrä" },
      minutes: { label: "Käsityöminuutit per julkaisu", hint: "Luominen, muokkaus, ajastus ja raportointi" },
      rate: { label: "Tiimisi tuntihinta", hint: "Palkkakustannus tai toimistohinta" },
    },
    units: { minutes: "{v} min", rate: "{v}/h", hours: "{v} h" },
    resultLabel: "Arvioitu säästö kuukaudessa",
    hoursLabel: "tuntia takaisin kuukaudessa",
    daysLabel: "työpäivää kuukaudessa",
    barNow: "Käsityö nyt",
    barAfter: "Mercurius OS:n kanssa",
    yearLabel: "vuodessa",
    assumption: "Arvio: Mercurius OS hoitaa noin {pct} % käsityöstä. Tarkan säästösi laskemme yhdessä AI-Social Auditissa.",
    cta: "Pyydä AI-Social Audit",
    summary: "ROI-laskelmani: {channels} kanavaa, {posts} julkaisua viikossa per kanava, {minutes} min per julkaisu, {rate}/h → ± {hours} tuntia ja {money} säästöä kuukaudessa.",
  },

  // MARK: - Cases
  cases: {
    eyebrow: "SaaS-käyttötapaus",
    title: "Tuotepäivityksestä hyvin konvertoiviin kokeilurekisteröitymisiin",
    subtitle: "Näin SaaS-brändi ”CloudScale” sai tuotelanseerauksestaan 310 % enemmän ilmaisia kokeiluja",
    intro: "Kun SaaS-yritys lanseeraa uuden ominaisuuden, markkinointi jää usein yhteen tylsään blogikirjoitukseen ja staattiseen LinkedIn-päivitykseen. Mercurius OS muuttaa tuotepäivityksen autonomiseksi monikanavaiseksi konversiokoneeksi yhdistämällä tuotedatan suoraan markkinointitoimenpiteisiin.",
    stat: { value: "310%", label: "enemmän ilmaisia kokeiluja yhdestä tuotelanseerauksesta" },
    items: [
      { kicker: "Laukaisin", title: "Product Ingest Agent",
        text: "Tuotetiimi julkaisee uuden ominaisuuden. Mercurius Ingest Agent lukee teknisen dokumentaation ja muutoslokin. Tekoäly ymmärtää heti arvolupauksen ja kohderyhmän (esim. DevOps-insinöörit)." },
      { kicker: "Pitch", title: "LinkedIn B2B Agent",
        text: "Agentti rakentaa automaattisesti LinkedIn-kampanjan, joka on suunnattu CTO:ille ja Tech Leadeille. Yleisten tekstien sijaan tekoäly personoi viestin reaaliaikaisella CRM-datalla. Myyntisuppilossa jo olevat yritykset näkevät automaattisesti version, joka puhuttelee juuri niiden kipupisteitä." },
      { kicker: "Demo", title: "Vision & TikTok Agent",
        text: "Visuaalinen tekoälyagentti muuttaa uuden ominaisuuden näyttötallenteet näpäköiksi, selaamisen pysäyttäviksi videoiksi TikTokiin ja YouTube Shortsiin. Se lisää automaattisesti dynaamiset zoomaukset, koodipäällysteet ja trendaavaa tech-ääntä kehittäjien huomion vangitsemiseksi." },
      { kicker: "Social listening X:ssä ja Redditissä", title: "Real-time Context Agent",
        text: "Kehittäjät valittavat X:ssä (Twitter) ja Threadsissa kilpailijan hitaudesta. Mercurius Listening Agent havaitsee tämän reaaliajassa ja ehdottaa markkinointipäällikölle heti valmista vastausta:",
        quoteLabel: "Ehdotettu vastaus",
        quote: "Törmäsimme samaan ongelmaan, ja siksi julkaisimme juuri ominaisuuden X: se ratkaisee tämän 10x nopeammin. Kokeile ilmaiseksi täällä." },
      { kicker: "Tulos", title: "Konversiosilmukka",
        text: "Tekoälyagentit analysoivat, mitkä julkaisut tuovat eniten klikkauksia rekisteröitymissivulle. Parhaiten toimivat näkökulmat muutetaan heti uusiksi sisältöversioiksi, jolloin mainoskulut laskevat ja kokeilurekisteröitymiset kasvavat." },
    ],
  },

  cta2: {
    title: "Tee sosiaalisesta mediasta ennustettava konversiokone.",
    text: "Yhdistä CRM-järjestelmäsi Mercurius OS:n älykerrokseen ja anna tekoälyagenttien optimoida sisältösi kovan liiketoimintadatan perusteella.",
    buttonPrimary: "Aloita ilmainen Mercurius OS -kokeilu",
    buttonSecondary: "Varaa Live Agent Demo",
  },

  cta3: {
    title: "Valmiina ajastamisen jälkeiseen aikaan?",
    text: "Koe ensimmäisen tekoälypohjaisen sosiaalisen median käyttöjärjestelmän voima.",
    button: "Aktivoi tekoälyagenttisi",
  },

  // MARK: - Pricing
  pricing: {
    eyebrow: "Hinnat",
    title: "Kuinka paljon tekoälytehoa saat rahoillesi?",
    intro: "Perinteinen ohjelmisto laskuttaa ajastettujen julkaisujen määrän mukaan. Mercurius OS ei: maksat tekoälyn intensiteetistä. Aktiivisten agenttien määrästä, CRM-integraation syvyydestä ja reaaliaikaisesta reagointinopeudesta.",
    toggleLabel: "Laskutus",
    monthly: "Kuukausittain",
    yearly: "Vuosittain",
    discount: "−20%",
    noteYearly: "kuukaudessa, laskutetaan vuosittain",
    noteMonthly: "kuukaudessa, laskutetaan kuukausittain",
    enterpriseNote: "Räätälöity hinta",
    from: "Alk.",
    per: "/ kk",
    perLong: "kuukaudessa",
    rowLabels: ["Somekanavat", "AI Content Multiplier", "Autonomiset tekoälyagentit", "Data- ja CRM-integraatio", "Social listening ja reagointi", "Tuki"],
    tiers: [
      { name: "Starter", mode: "AI-Assisted", tagline: "Kasvaville brändeille",
        audience: "Markkinointitiimeille, jotka haluavat käyttää tekoälyä älykkäänä avustajana.",
        rows: ["Enintään 5 kanavaa", "Perus (teksti ja karusellit)", "1 aktiivinen agentti (Content Creator)", "Ei (vain manuaalinen syöttö)", "Raportointi jälkikäteen", "Sähköpostituki"],
        cta: "Aloita 14 päivän ilmainen kokeilu" },
      { name: "Growth", mode: "Agentic Workflow", tagline: "Suosituin SaaS-yrityksille ja toimistoille",
        audience: "Yrityksille, jotka haluavat automatisoida sisällöntuotannon ja jakelun.",
        rows: ["Rajoittamaton", "Edistynyt (Vision AI videoille/Reelseille)", "4 aktiivista agenttia (Vision, Ingest, B2B, Listening)", "Natiivi CRM (HubSpot/Salesforce)", "Reaaliaikaiset ehdotukset 15 min. sisällä", "Prioriteettituki + Slack-kanava"],
        cta: "Aloita 14 päivän ilmainen kokeilu" },
      { name: "Enterprise", mode: "Autonomous OS", tagline: "Yritysmarkkinointiin",
        audience: "Organisaatioille, jotka haluavat täysin autonomisen sosiaalisen ekosysteemin.",
        rows: ["Rajoittamaton + monibrändi", "Täysin multimodaalinen ja omat mallit", "Rajoittamaton + räätälöidysti koulutetut agentit", "Täysi data lake ja omat API-integraatiot", "Välittömät autonomiset toimenpiteet ja omat työnkulut", "Oma AI Engineer ja Account Manager"],
        cta: "Suunnittele Enterprise-demo" },
    ],
    assurance: "Jokainen paketti sisältää ajastuksen ydinmoottorimme. Maksat vain tekoälyagenttien älykkyydestä ja laskentatehosta.",
  },

  // MARK: - Faq
  faq: {
    eyebrow: "UKK",
    title: "Usein kysytyt kysymykset",
    items: [
      { q: "Mikä on ”tekoälyagentti” paketissani?", a: "Agentti on erikoistunut tekoälymalli, joka suorittaa tietyn tehtävän autonomisesti. Vision Agent esimerkiksi analysoi ja leikkaa videoita, kun taas Listening Agent seuraa reaaliaikaisia keskusteluja X:ssä. Growth-paketissa agentit toimivat saumattomasti yhdessä." },
      { q: "Kuluttavatko tekoälyagentit krediittejä?", a: "Eivät. Emme usko arvaamattomiin krediittipaketteihin. Tilauksellasi voit luoda ja orkestroida rajattomasti sisältöä valitsemasi paketin rajoissa." },
      { q: "Voimmeko vaihtaa pakettia kuukausittain?", a: "Ehdottomasti. Mercurius OS kasvaa kanssasi. Voit muuttaa tilaustasi milloin tahansa hallintapaneelista." },
      { q: "Mihin järjestelmiin Mercurius OS integroituu?", a: "Growth-paketti yhdistyy suoraan HubSpotiin ja Salesforceen. Enterprise lisää täyden data laken ja omat API-integraatiot. Starter toimii manuaalisella syötöllä." },
      { q: "Voinko kokeilla Mercurius OS:ää ensin?", a: "Kyllä. Starterissa ja Growthissa on 14 päivän ilmainen kokeilu. Enterprisessa aloitamme demolla." },
      { q: "Millaista tukea saan?", a: "Starter sisältää sähköpostituen. Growth saa prioriteettituen ja Slack-kanavan. Enterprise saa oman AI Engineerin ja Account Managerin." },
      { q: "Mitä saan, jos maksan vuosittain?", a: "Vuosittain maksamalla saat 20 % alennuksen paketistasi." },
    ],
  },

  // MARK: - Contact
  contact: {
    eyebrow: "Live Agent Demo",
    title: "Näe tekoälyagentit työssä",
    text: "Kerro meille hieman tiimistäsi ja kanavistasi. Näytämme, mitä Mercurius OS voi tehdä somekentällesi.",
    points: [
      "Live-demo agenteista omissa kanavissasi",
      "Neuvoja sinulle sopivasta paketista",
      "Vastaukset CRM-integraatioita koskeviin kysymyksiisi",
    ],
    form: {
      name: "Nimi",
      email: "Työsähköposti",
      company: "Yritys",
      interest: "Mistä olet kiinnostunut?",
      interestOptions: {
        demo: "Live Agent Demo",
        trial: "Ilmainen kokeilu (14 päivää)",
        audit: "AI-Social Audit",
        enterprise: "Enterprise-demo",
        savings: "Tekoälyn ajansäästölaskelma",
      },
      size: "Tiimin koko",
      sizePlaceholder: "Valitse…",
      sizeOptions: ["1–10", "11–50", "51–200", "201–1 000", "1 000+"],
      message: "Mitä kanavia käytätte nyt?",
      messageHint: "Valinnainen",
      submit: "Lähetä pyyntö",
      privacy: "Käytämme tietojasi vain ottaaksemme yhteyttä pyyntösi tiimoilta.",
      privacyLink: "Lue tietosuojaselosteemme.",
      errors: {
        required: "Täytä tämä kenttä.",
        email: "Anna kelvollinen sähköpostiosoite, esim. nimi@yritys.fi.",
      },
      sending: "Lähetetään…",
      sendError: "Pyyntöäsi ei voitu lähettää. Yritä uudelleen tai lähetä sähköpostia osoitteeseen info@mercuriusos.com.",
      successTitle: "Kiitos, otamme yhteyttä",
      successText: "Olemme vastaanottaneet pyyntösi ja palaamme asiaan mahdollisimman pian.",
    },
  },

  // MARK: - Footer
  footer: {
    tagline: "Tekoälypohjainen käyttöjärjestelmä sosiaaliseen mediaan.",
    navTitle: "Tuote",
    roi: "ROI-laskuri",
    contactTitle: "Yhteystiedot",
    email: "info@mercuriusos.com",
    copyright: "© 2026 Mercurius OS. Kaikki oikeudet pidätetään.",
    privacy: "Tietosuoja",
    terms: "Ehdot",
    kvk: "Rek.nro (KvK)",
    vat: "ALV-nro",
    credit: "Verkkosivut:",
  },
};
