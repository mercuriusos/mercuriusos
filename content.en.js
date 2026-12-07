/* =============================================================================
   MERCURIUS OS — SITE CONTENT, ENGLISH
   -----------------------------------------------------------------------------
   - English mirror of content.js (Dutch = source of truth). Keys and structure
     MUST stay identical: main.js swaps the whole object on a language switch,
     and a missing key falls back to whatever text is currently on the page.
   - When you change copy in content.js, update the same key here.
   - Translation not yet reviewed by the client. // [CONFIRM]
   ========================================================================== */

window.MERCURIOUS_CONTENT_EN = {
  // MARK: - Meta
  meta: {
    title: "Mercurius OS",
    description: "Mercurius OS understands, creates and optimises content for every social channel. Autonomous AI agents orchestrate your entire social media landscape.",
    locale: "en_GB",
  },

  // MARK: - Lang
  // Language switch + accessibility labels that are not visible copy
  lang: {
    label: "Language",
    nl: "Nederlands",
    en: "English",
    no: "Norsk",
    sv: "Svenska",
    da: "Dansk",
    fi: "Suomi",
  },
  // MARK: - Currency
  currency: {
    label: "Currency",
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main menu",
    footerNav: "Footer",
    home: "Mercurius OS home",
    showcase: "Workflow demo",
  },

  // MARK: - Nav
  nav: {
    platform: "Platform",
    workflow: "Agents in action",
    cases: "Use case",
    pricing: "Pricing",
    faq: "FAQ",
    cta: "Book a demo",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },

  // MARK: - Hero
  hero: {
    kicker: "Mercurius OS · AI Intelligence",
    titleStart: "One source in.",
    titleHighlight: "Content for every channel",
    titleEnd: "out.",
    lead: "AI agents do the work, you stay in control.",
    subtitle: "The first AI-native operating system for social media. AI agents turn a single video or product update into content for TikTok, Instagram, LinkedIn and more, publish it, and learn from every response.",
    note: "AI agents create content for every channel and get smarter with every response.",
    ctaPrimary: "Activate your AI agents",
    ctaSecondary: "See how it works",
    notes: ["14-day free trial", "No credits, no surprises"],

    funnel: {
      label: "A single YouTube video enters the Mercurius OS funnel. AI agents turn it into content for TikTok, Instagram, Pinterest, LinkedIn, Facebook and Threads, and the performance data flows back to improve new content.",
      inputTitle: "Master video",
      inputFile: "productdemo.mp4 · YouTube",
      core: "Mercurius OS",
      coreSub: "4 AI agents at work",
      loop: "Feedback Loop",
      outputs: [
        { name: "TikTok",    text: "3 short-form videos" },
        { name: "Instagram", text: "Reels & carousels" },
        { name: "Pinterest", text: "Trending visuals" },
        { name: "LinkedIn",  text: "Carousel for decision-makers" },
        { name: "Facebook",  text: "CRM-driven campaign" },
        { name: "Threads",   text: "Real-time replies" },
      ],
    },

    demo: {
      title: "Workflow · Product demo",
      source: "Master video",
      sourceFile: "productdemo.mp4 · 12:40",
      status: { wait: "Waiting", busy: "Running", done: "Done", live: "Live" },
      agents: [
        { name: "Ingest Agent",  wait: "Waiting for upload",        busy: "Analysing viewer data and retention…", done: "3 golden moments found" },
        { name: "Video Agent",   wait: "Waiting for golden moments", busy: "Cutting and captioning Reels…",        done: "3 Reels & TikToks ready" },
        { name: "B2B Agent",     wait: "Waiting for key message",   busy: "Writing LinkedIn carousel…",           done: "Carousel for IT decision-makers ready" },
        { name: "Context Agent", wait: "Waiting for publication",   busy: "Linking mentions on X & Threads…",     done: "Monitoring mentions on X & Threads" },
      ],
      chart: "Performance data → Feedback Loop",
      counter: "Content items ready",
      start: "Start workflow",
      running: "Workflow running…",
      replay: "Replay",
      announce: "Simulation complete: 5 content items ready in 4 minutes and 52 seconds.",
      floatReply: { title: "Reply suggestion ready", text: "Discussion on X · just now" },
      floatReels: { title: "3 Reels scheduled", text: "TikTok & Instagram · 6:00 pm" },
    },
  },

  // MARK: - Platform
  platform: {
    eyebrow: "Platform",
    title: "One intelligence layer for every social platform",
    intro: "Where traditional marketing software stops at scheduling a post, Mercurius OS understands, creates and optimises content for the specific dynamics of each channel. It triggers workflows and orchestrates AI agents across your entire social media landscape.",
    dashTitle: "Mercurius OS · Channels",
    pickLabel: "Choose a platform",
    prompt: "Click a platform to see what Mercurius OS does for you there.",
    channels: [
      { id: "instagram", name: "Instagram", group: "visual" },
      { id: "tiktok",    name: "TikTok",    group: "visual" },
      { id: "pinterest", name: "Pinterest", group: "visual" },
      { id: "linkedin",  name: "LinkedIn",  sub: "Profile & company page", group: "b2b" },
      { id: "facebook",  name: "Facebook",  group: "b2b" },
      { id: "threads",   name: "Threads",   group: "realtime" },
      { id: "x",         name: "X",         group: "realtime" },
      { id: "youtube",   name: "YouTube",   group: "video" },
      { id: "bluesky",   name: "Bluesky",   group: "realtime" },
      { id: "whatsapp",  name: "WhatsApp",  group: "realtime" },
    ],
    ai: {
      title: "The first AI-native operating system for your social landscape",
      intro: "Where traditional marketing software stops at scheduling a post, Mercurius OS acts as the central intelligence layer. It triggers autonomous workflows and orchestrates specialised AI agents that understand, create and optimise for the specific dynamics of every channel.",
      groups: {
        visual: {
          title: "Vision & Trend AI",
          text: "Our visual AI agents scan trending formats live and instantly recognise which visual hooks perform. The system feeds that intelligence straight back into the generative AI phase, so your video production (Reels, carousels) keeps optimising itself autonomously.",
        },
        b2b: {
          title: "Predictive Business AI",
          text: "Not gut feeling, but data-driven decisions. The AI links live market trends to direct signals from your CRM, so the system predicts and targets exactly which B2B and B2C content converts, based on hard business data.",
        },
        realtime: {
          title: "Real-time Agentic Action",
          text: "No static reports after the fact, but an AI that anticipates live. The conversation agents monitor brand mentions and emerging discussions and instantly generate real-time actions, contextual replies and support workflows.",
        },
        video: {
          title: "Multimodal Video AI",
          text: "Let AI take over your video orchestration. The system analyses long-form video performance and, through smart cross-channel AI, turns it straight into optimised, channel-specific short-form formats.",
        },
      },
    },
    groups: {
      visual: {
        title: "Visual & Trend Tech",
        platforms: "Instagram, TikTok & Pinterest",
        text: "Scale the production of Reels, carousels and videos. The system instantly recognises which visual hooks and trends perform, and turns creative inspiration into data-driven campaigns.",
      },
      b2b: {
        title: "B2B & Corporate Growth",
        platforms: "LinkedIn (profile & company page) & Facebook",
        text: "Connect marketing to deep business data. The system steers campaigns on direct signals from your CRM and market trends, instead of gut feeling.",
      },
      realtime: {
        title: "Real-time Conversation",
        platforms: "X, Threads, Bluesky & WhatsApp",
        text: "Monitor and respond to conversations as they happen. The system suggests real-time actions within an active workflow and feeds customer interactions into the support cycle.",
      },
      video: {
        title: "Video Amplification",
        platforms: "YouTube",
        text: "Optimise and orchestrate video content. Analyse performance and turn long-form videos straight into shorter, ready-to-use formats for other channels.",
      },
    },
  },

  // MARK: - Loop
  loop: {
    eyebrow: "Feedback Loop",
    title: "The real power of our AI: the Feedback Loop",
    lead: "A closed learning cycle in which the system doesn't just publish content, but continuously learns from performance data.",
    text: "That data is then fed straight back into creating new, optimised content. The platform keeps improving itself, every single post.",
    center: "Feedback Loop",
    steps: [
      { title: "Create",  text: "AI agents create content for the dynamics of each channel." },
      { title: "Publish", text: "One workflow orchestrates all your channels at once." },
      { title: "Measure", text: "Performance data comes in per post and per channel." },
      { title: "Learn",   text: "What works directly drives the next piece of content." },
    ],
  },

  // MARK: - Workflow
  workflow: {
    eyebrow: "Use case in practice",
    title: "From 1 YouTube video to an autonomous cross-channel campaign in 5 minutes",
    intro: "Traditionally, a content team spends days editing a video, writing copy and scheduling everything. With Mercurius OS you trigger a single workflow, and specialised AI agents take over the work fully autonomously: optimising and distributing it.",
    flow: {
      source: "Master video",
      ingest: "Ingest Agent",
      time: "± 5 minutes",
      branches: [
        { agent: "Video Agent",   channel: "TikTok & Instagram Reels" },
        { agent: "B2B Agent",     channel: "LinkedIn CRM targeting" },
        { agent: "Context Agent", channel: "X & Threads real-time" },
      ],
    },
    steps: [
      { label: "Step 1", title: "The Ingest & Analysis Agent", platforms: "YouTube",
        text: "You upload a new video or product demo to YouTube. The Analysis Agent doesn't just watch the video: it immediately scans the first live viewer data and retention scores, and pinpoints the true 'golden moments': the high-engagement segments." },
      { label: "Step 2", title: "The Multimodal Video Agent", platforms: "TikTok & Instagram",
        text: "Vision AI takes those golden moments and automatically cuts them into 3 short-form videos (Reels/TikToks). The agent adds trending audio suggestions, generates dynamic captions and adapts the visual hook to whatever is going viral on TikTok right now." },
      { label: "Step 3", title: "The Predictive Business Agent", platforms: "LinkedIn & Facebook",
        text: "Meanwhile, the B2B Agent turns the video's core message into an in-depth text carousel for LinkedIn. The AI goes beyond copy: it links the content to your HubSpot/Salesforce CRM data and automatically adjusts the tone of voice to speak directly to decision-makers in IT or marketing (your audience)." },
      { label: "Step 4", title: "The Real-time Context Agent", platforms: "X, Threads & WhatsApp",
        text: "The video sparks reactions and discussion. The Conversation Agent monitors mentions live. The moment a substantive discussion about the topic starts on X, the agent suggests a razor-sharp, contextual reply in your dashboard to strengthen your brand's authority. Customer questions about the video that arrive via WhatsApp are categorised and routed to support instantly." },
    ],
  },

  cta1: {
    title: "Stop posting by hand. Start growing autonomously.",
    text: "Let our AI agents orchestrate your social media channels while you focus on strategy. Discover how much time your team saves.",
    button: "Request an AI‑Social Audit", // ‑ = non-breaking hyphen
    buttonSecondary: "Calculate your AI time savings",
  },

  // MARK: - Roi
  roi: {
    automation: 0.7,
    eyebrow: "ROI calculator",
    title: "How much time does your team save?",
    intro: "Enter your own numbers and see straight away how many hours and how much budget AI agents give back every month.",
    dashTitle: "Mercurius OS · Time savings",
    inputs: {
      channels: { label: "Active social channels", hint: "Instagram, LinkedIn, TikTok…" },
      posts: { label: "Posts per week, per channel", hint: "Average number of posts" },
      minutes: { label: "Minutes of manual work per post", hint: "Creating, adapting, scheduling and reporting" },
      rate: { label: "Your team's hourly rate", hint: "Salary cost or agency rate" },
    },
    units: { minutes: "{v} min", rate: "{v}/hr", hours: "{v} h" },
    resultLabel: "Estimated savings per month",
    hoursLabel: "hours back per month",
    daysLabel: "working days per month",
    barNow: "Manual work today",
    barAfter: "With Mercurius OS",
    yearLabel: "per year",
    assumption: "Estimate: Mercurius OS takes over roughly {pct}% of the manual work. We calculate your exact savings together in the AI-Social Audit.",
    cta: "Request your AI-Social Audit",
    summary: "My ROI calculation: {channels} channels, {posts} posts per week per channel, {minutes} min per post, {rate}/hr → ± {hours} hours and {money} saved per month.",
  },

  // MARK: - Cases
  cases: {
    eyebrow: "SaaS use case",
    title: "From product update to high-converting trial sign-ups",
    subtitle: "How SaaS brand 'CloudScale' generated 310% more free trials from their product launch",
    intro: "When a SaaS company launches a new feature, marketing often gets stuck at one dull blog post and a static LinkedIn update. Mercurius OS turns a product update into an autonomous, cross-channel conversion engine by connecting product data directly to marketing actions.",
    stat: { value: "310%", label: "more free trials from a single product launch" },
    items: [
      { kicker: "The trigger", title: "Product Ingest Agent",
        text: "The product team pushes a new feature release. The Mercurius Ingest Agent reads the technical documentation and changelog. The AI instantly understands the value proposition and the audience (e.g. DevOps engineers)." },
      { kicker: "The pitch", title: "LinkedIn B2B Agent",
        text: "The agent automatically builds a LinkedIn campaign aimed at CTOs and Tech Leads. Instead of generic copy, the AI personalises the message using live CRM data. Companies already in the sales funnel automatically see a variant that speaks to their specific pain points." },
      { kicker: "The demo", title: "Vision & TikTok Agent",
        text: "The visual AI agent turns screen recordings of the new feature into snappy, scroll-stopping videos for TikTok and YouTube Shorts. It automatically adds dynamic zooms, code overlays and trending tech audio to grab developers' attention." },
      { kicker: "Social listening on X & Reddit", title: "Real-time Context Agent",
        text: "Developers are complaining on X (Twitter) and Threads about a competitor being slow. The Mercurius Listening Agent detects this live and instantly suggests a ready-made reply to the marketing manager:",
        quoteLabel: "Suggested reply",
        quote: "We ran into this problem too, which is exactly why we just launched feature X: it solves this 10x faster. Try it free here." },
      { kicker: "The result", title: "The Conversion Loop",
        text: "The AI agents analyse which posts drive the most clicks to the sign-up page. The AI immediately turns the best-performing angles into new content variations, lowering ad costs and increasing trial sign-ups." },
    ],
  },

  cta2: {
    title: "Turn social media into a predictable conversion engine.",
    text: "Connect your CRM to the Mercurius OS intelligence layer and let AI agents optimise your content for hard business data.",
    buttonPrimary: "Start your free Mercurius OS trial",
    buttonSecondary: "Book a Live Agent Demo",
  },

  cta3: {
    title: "Ready for the post-scheduling era?",
    text: "Experience the power of the first AI-native operating system for social media.",
    button: "Activate your AI agents",
  },

  // MARK: - Pricing
  pricing: {
    eyebrow: "Pricing",
    title: "How much AI power do you get for your money?",
    intro: "Traditional software charges by the number of scheduled posts. Mercurius OS doesn't: you pay for the intensity of the AI. The number of active agents, the depth of your CRM integration and the real-time response speed.",
    toggleLabel: "Billing",
    monthly: "Monthly",
    yearly: "Yearly",
    discount: "−20%",
    noteYearly: "per month, billed annually",
    noteMonthly: "per month, billed monthly",
    enterpriseNote: "Custom pricing",
    from: "From",
    per: "/ mo",
    perLong: "per month", // screen readers: "/ mnd" is read as "slash m n d"
    rowLabels: ["Social channels", "AI Content Multiplier", "Autonomous AI agents", "Data & CRM integration", "Social listening & response", "Support"],
    tiers: [
      { name: "Starter", mode: "AI-Assisted", tagline: "For growing brands",
        audience: "Marketing teams that want to use AI as a smart assistant.",
        rows: ["Up to 5 channels", "Basic (text & carousels)", "1 active agent (Content Creator)", "None (manual input only)", "Retrospective reporting", "Email support"],
        cta: "Start 14-day free trial" },
      { name: "Growth", mode: "Agentic Workflow", tagline: "Most popular for SaaS & agencies",
        audience: "Companies that want to automate content creation and distribution.",
        rows: ["Unlimited", "Advanced (Vision AI for video/Reels)", "4 active agents (Vision, Ingest, B2B, Listening)", "Native CRM (HubSpot/Salesforce)", "Real-time suggestions within 15 min.", "Priority support + Slack channel"],
        cta: "Start 14-day free trial" },
      { name: "Enterprise", mode: "Autonomous OS", tagline: "For corporate marketing",
        audience: "Organisations that want a fully autonomous social ecosystem.",
        rows: ["Unlimited + multi-brand", "Fully multimodal & custom models", "Unlimited + custom-trained agents", "Full data lake & custom API integrations", "Instant autonomous actions & custom workflows", "Dedicated AI Engineer & Account Manager"],
        cta: "Plan Enterprise Demo" },
    ],
    assurance: "Every plan includes our core planning engine. You only pay for the intelligence and computing power of the AI agents.",
  },

  // MARK: - Faq
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      { q: "What is an 'AI agent' in my plan?", a: "An agent is a specialised AI model that carries out a specific task autonomously. The Vision Agent, for example, analyses and cuts videos, while the Listening Agent monitors live conversations on X. In the Growth plan, these agents work together seamlessly." },
      { q: "Do the AI agents use credits?", a: "No, we don't believe in unpredictable credit packs. Your subscription lets you generate and orchestrate unlimited content within the limits of your chosen plan." },
      { q: "Can we upgrade or downgrade monthly?", a: "Absolutely. Mercurius OS grows with you. You can change your subscription at any time from your dashboard." },
      { q: "Which systems does Mercurius OS integrate with?", a: "The Growth plan connects natively to HubSpot and Salesforce. Enterprise adds a full data lake and custom API integrations. Starter works with manual input." },
      { q: "Can I try Mercurius OS first?", a: "Yes. Starter and Growth come with a 14-day free trial. For Enterprise, we start with a demo." },
      { q: "What support do I get?", a: "Starter includes email support. Growth gets priority support and a Slack channel. Enterprise gets a dedicated AI Engineer and Account Manager." },
      { q: "What do I get for paying annually?", a: "Pay annually and you get 20% off your plan." },
    ],
  },

  // MARK: - Contact
  contact: {
    eyebrow: "Live Agent Demo",
    title: "See the AI agents at work",
    text: "Tell us a little about your team and your channels. We'll show you what Mercurius OS can do for your social media landscape.",
    points: [
      "Live demo of the agents on your channels",
      "Advice on the plan that fits you",
      "Answers to your questions about CRM integrations",
    ],
    form: {
      name: "Name",
      email: "Work email",
      company: "Company",
      interest: "What are you interested in?",
      interestOptions: {
        demo: "Live Agent Demo",
        trial: "Free trial (14 days)",
        audit: "AI-Social Audit",
        enterprise: "Enterprise demo",
        savings: "AI time-savings calculation",
      },
      size: "Team size",
      sizePlaceholder: "Choose…",
      sizeOptions: ["1–10", "11–50", "51–200", "201–1,000", "1,000+"],
      message: "Which channels do you use today?",
      messageHint: "Optional",
      submit: "Send request",
      privacy: "We only use your details to get in touch about your request.",
      privacyLink: "Read our privacy policy.",
      errors: {
        required: "Please fill in this field.",
        email: "Please enter a valid email address, e.g. name@company.com.",
      },
      sending: "Sending…",
      sendError: "Your request couldn't be sent. Please try again or email us at info@mercuriusos.com.",
      successTitle: "Thank you, we'll be in touch",
      successText: "We've received your request and will get back to you as soon as possible.",
    },
  },

  // MARK: - Footer
  footer: {
    tagline: "The AI-native operating system for social media.",
    navTitle: "Product",
    roi: "ROI calculator",
    contactTitle: "Contact",
    email: "info@mercuriusos.com",
    copyright: "© 2026 Mercurius OS. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
    kvk: "Reg. no. (KvK)",
    vat: "VAT",
    credit: "Website by",
  },
};
