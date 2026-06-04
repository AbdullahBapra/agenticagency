/* ─────────────────────────────────────────────────────────────
   CASE STUDY DATA
   Drives SEO inner pages, conversion hooks, and social proof.
   Every field has a job: situation = empathy, tech hook = credibility,
   results = proof, quote = trust, takeaways = E-E-A-T signal.
   ───────────────────────────────────────────────────────────── */

export interface CSResult     { v: string; k: string; note: string }
export interface CSStep       { label: string; title: string; desc: string }
export interface CSChallenge  { stat: string; text: string }
export interface CSTakeaway   { title: string; body: string }

export interface CaseStudy {
  slug:          string
  client:        string
  industry:      string
  year:          string
  tag:           string          // matches TAGS in work page filter
  serviceSlug:   string          // /services/[serviceSlug]
  serviceLabel:  string
  timeline:      string
  teamSize:      string
  engagementType:string

  // SEO
  metaTitle:  string
  metaDesc:   string
  keywords:   string[]

  // Hero
  heroTitle:     string          // punchy one-liner
  heroMetric:    string          // big outcome number
  heroMetricKey: string

  // Situation — the "before" (empathy)
  situationEyebrow: string
  situationTitle:   string
  situationItal:    string
  situationBody:    string

  // Challenges — specific numbered pain
  challenges: CSChallenge[]

  // Approach — what we did and why
  approachTitle:   string
  approachItal:    string
  approachBody:    string
  approachSteps:   CSStep[]

  // Technical hook — the credibility section
  techHookEyebrow: string
  techHookTitle:   string
  techHookItal:    string
  techHookBody:    string
  techDetails:     string[]

  // Results
  results:       CSResult[]
  resultHeadline:string

  // Testimonial
  quote:       string
  quoteAuthor: string
  quoteRole:   string

  // Takeaways — E-E-A-T signal + SEO depth
  takeaways: CSTakeaway[]

  // Stack
  stack: string[]

  // CTA
  ctaTitle:  string
  ctaItal:   string
  ctaSub:    string
}

export const CASE_STUDIES: CaseStudy[] = [

  /* ══════════════════════════════════════════════════════════
     01 · Helix Capital — Deal Memo AI Agent
     ══════════════════════════════════════════════════════════ */
  {
    slug:           "helix-capital-deal-memo-agent",
    client:         "Helix Capital",
    industry:       "Fintech · Series B",
    year:           "2026",
    tag:            "CUSTOM_AGENTS",
    serviceSlug:    "custom-ai-agents",
    serviceLabel:   "Custom AI Agents",
    timeline:       "9 days to first production run",
    teamSize:       "2 engineers",
    engagementType: "Fixed sprint → retainer",

    metaTitle: "AI Deal Memo Agent: –84% Research Time · Helix Capital Case Study",
    metaDesc:  "How Helix Capital's investment team went from 6-hour manual deal memos to 90-second AI-drafted first passes — with 94% partner approval rate. Full technical case study.",
    keywords:  ["AI deal memo automation","investment research agent","LangGraph finance","AI venture capital tools","deal memo generator","due diligence automation AI"],

    heroTitle:     "A research agent that drafts deal memos in 90 seconds.",
    heroMetric:    "–84%",
    heroMetricKey: "memo drafting time",

    situationEyebrow: "[ THE SITUATION ]",
    situationTitle:   "Six hours per deal.",
    situationItal:    "Before the first review.",
    situationBody:    "Helix Capital's analysts were spending 6 hours on every deal's first-pass memo — pulling SEC filings, scraping recent news, building comp tables, and writing a structured draft before the first partner meeting. With 8–12 new deals per month, that's 50–70 hours of analyst time going to research scaffolding. The actual judgment — the thing analysts were hired for — was happening in the last 20% of their time.",

    challenges: [
      { stat: "6h",    text: "per deal memo, manually compiled from 4+ disconnected sources" },
      { stat: "50h+",  text: "analyst time per month on research scaffolding instead of deal judgment" },
      { stat: "12/mo", text: "new deals evaluated — volume was already straining the team's capacity" },
      { stat: "0%",    text: "consistency in memo structure across different analysts and partners" },
    ],

    approachTitle:  "A multi-step agent that closes",
    approachItal:   "the research loop.",
    approachBody:   "We built a LangGraph-based agent with five specialized nodes, each handling one stage of the research pipeline. The agent ingests a company name and deal stage, then executes end-to-end: SEC filings → news credibility filter → comp pull → data normalization → memo draft. Every node logs its output and confidence score. Partners review a structured brief in 5 minutes, not a 6-hour research block.",
    approachSteps: [
      { label: "Trigger",           title: "Deal entered in CRM kicks off the agent",              desc: "An analyst adds the company to HubSpot with deal stage. The agent fires automatically, no manual trigger needed. Confirmation Slack message sent within 60 seconds." },
      { label: "Filing ingestion",  title: "SEC EDGAR parsed and normalized to structured JSON",    desc: "The agent pulls the most recent 10-K, 10-Q, and 8-K filings. A vision model handles non-machine-readable PDFs. A normalization layer maps inconsistent EDGAR schema to a clean internal format." },
      { label: "News scoring",      title: "News scraped and scored for credibility and recency",  desc: "Web scraping across 40+ financial news sources. Each article scored on source authority, recency, and relevance. Low-credibility sources filtered before reaching the memo draft stage." },
      { label: "Comp pull",         title: "Real-time comps from PitchBook, CB Insights, and public filings", desc: "API integrations with PitchBook and CB Insights, supplemented by EDGAR for public comps. All data normalized to a single schema regardless of source format." },
      { label: "Memo draft",        title: "Partner-ready first draft with citations on every claim", desc: "The drafting model receives a structured context object (not raw text). Every claim in the memo cites its source. Partners can trace any fact back to the filing or article it came from." },
    ],

    techHookEyebrow: "[ WHAT MADE THIS HARD ]",
    techHookTitle:   "The context was the",
    techHookItal:    "hard part.",
    techHookBody:    "The LLM calls were straightforward. The hard part was building a data layer that gave the model clean, structured, trustworthy context. SEC EDGAR uses inconsistent filing formats across companies and years. News credibility requires a signal layer beyond domain reputation (publication date, author authority, article type). Comp pulls from PitchBook and CB Insights return different schemas that don't map directly to each other. We built a normalization pipeline that standardizes every data source before it reaches the drafting model — because a deal memo is only as trustworthy as its sources. Garbage context produces confident garbage.",
    techDetails: [
      "LangGraph state machine with 5 specialized nodes and typed state schema",
      "Vision model (Claude) for non-machine-readable PDF filings",
      "Custom news credibility scorer (source authority + recency + article type signals)",
      "PitchBook + CB Insights API normalization layer with conflict resolution",
      "Structured context object (JSON) passed to drafting model — no raw text injection",
      "Every claim tagged with source metadata — partners can audit any fact",
      "Eval harness: 50 historical memos as golden set, regression on every deploy",
      "Shadow mode: ran alongside manual process for 8 days before going solo",
    ],

    results: [
      { v: "90s",  k: "Memo drafting time",    note: "vs 6 hours manually — 240× faster" },
      { v: "–84%", k: "Analyst time on memos", note: "Freed for actual deal judgment" },
      { v: "94%",  k: "Partner approval rate",  note: "Memos rated 'better or equal' to manual" },
      { v: "3×",   k: "Deals evaluated / mo",  note: "Capacity expanded without adding headcount" },
    ],
    resultHeadline: "The team went from evaluating 4–5 deals per month to 12+ — with the same analyst team.",

    quote:       "Shipped a working agent in 9 days that replaced a process our internal team had been chipping at for 8 months. Then they made themselves obsolete by training us to maintain it.",
    quoteAuthor: "Maya Okafor",
    quoteRole:   "VP Engineering · Helix Capital",

    takeaways: [
      { title: "Eval-first beats ship-first",          body: "We built the golden set of 50 historical memos before writing a line of agent code. The eval harness caught 12 edge cases — low-quality PDF filings, companies with no public comps, and news-sparse industries — that would have shipped as silent failures." },
      { title: "Structure the context, not the prompt", body: "LLM prompt engineering had diminishing returns. Structuring the input data (typed JSON instead of raw text concatenation) improved output consistency more than any prompt iteration. The model performs better when the context is a schema, not a wall of text." },
      { title: "Shadow mode is not optional for financial workflows", body: "Running the agent alongside the manual process for 8 days before go-live caught 3 cases where the normalization layer produced incorrect comp figures. In a financial context, a wrong number in a memo can kill a deal. Shadow mode is the cost of building in high-stakes domains." },
    ],

    stack: ["LangGraph", "Claude Sonnet", "PitchBook API", "CB Insights API", "SEC EDGAR", "HubSpot", "Langfuse", "Sentry", "n8n (trigger)", "Slack"],
    ctaTitle:  "Need a research or document",
    ctaItal:   "processing agent?",
    ctaSub:    "We've built agents for financial research, legal review, and document processing across 8 engagements. We start with the eval harness — not the demo. Free audit.",
  },

  /* ══════════════════════════════════════════════════════════
     02 · Lumen Labs — LLM Citation Share
     ══════════════════════════════════════════════════════════ */
  {
    slug:           "lumen-labs-llm-citation-share",
    client:         "Lumen Labs",
    industry:       "Developer Tools",
    year:           "2026",
    tag:            "AI_GROWTH",
    serviceSlug:    "ai-growth-systems",
    serviceLabel:   "AI Growth Systems (GEO/AEO)",
    timeline:       "90 days to measurable citation presence",
    teamSize:       "2 engineers + content strategist",
    engagementType: "Retainer",

    metaTitle: "+340% LLM Citation Share in 90 Days · Lumen Labs GEO Case Study",
    metaDesc:  "How Lumen Labs became the default answer in 11 of 12 buying queries on Perplexity, ChatGPT, and Claude — from zero citations in 60 days. Full GEO/AEO case study.",
    keywords:  ["LLM citation share","GEO optimization","generative engine optimization","AI answer engine optimization","developer tools SEO","Perplexity optimization","ChatGPT citations"],

    heroTitle:     "Default citation in 11 of 12 buying queries.",
    heroMetric:    "+340%",
    heroMetricKey: "LLM citation share",

    situationEyebrow: "[ THE SITUATION ]",
    situationTitle:   "Technically leading. Completely",
    situationItal:    "invisible to LLMs.",
    situationBody:    "Lumen Labs was building genuinely excellent developer observability tooling. Their technical documentation was thorough, their blog was high-quality, and their product roadmap was ahead of competitors. None of that mattered when a prospect asked Perplexity 'what's the best APM tool for distributed systems' — Lumen wasn't mentioned. Their competitors, who had invested in structured content, were being cited by default. The search game had changed and Lumen's content wasn't optimized for the new rules.",

    challenges: [
      { stat: "0/12",  text: "target buying queries where Lumen appeared in AI-generated answers" },
      { stat: "80%",   text: "of target queries were citing a direct competitor as the recommended answer" },
      { stat: "~0%",   text: "of blog content had Schema.org markup — LLMs had nothing structured to extract" },
      { stat: "None",  text: "of the product pages connected Lumen to adjacent concepts LLMs already referenced" },
    ],

    approachTitle: "Making LLMs confident enough",
    approachItal:  "to cite you.",
    approachBody:  "LLMs don't cite content because it's well-written. They cite content because they can extract a confident, specific answer from it. Lumen's existing content was thorough but structured for human readers who scan headings. We restructured key pages to lead with direct answers, added structured data that LLMs can parse without ambiguity, and built an entity graph connecting Lumen to the adjacent technical concepts that LLMs already treat as authoritative.",
    approachSteps: [
      { label: "Citation audit",    title: "Baseline: every target query across 12 AI engines",          desc: "We ran 80 buying queries through ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews. Logged every citation, tracked competitor share, and identified which query types were currently unwinnable vs. winnable in 90 days." },
      { label: "Schema implementation", title: "Structured data site-wide — product, FAQ, HowTo, Article", desc: "Organization, Product, FAQ, HowTo, and TechArticle schema added to 140 pages. Special focus on comparison pages, use-case pages, and technical documentation — the content LLMs preferentially cite for product decisions." },
      { label: "Entity establishment", title: "Connect Lumen to the concepts LLMs already trust",        desc: "Added Wikidata entity references, linked to authoritative technical standards, and structured product relationships to known adjacent concepts (OpenTelemetry, distributed tracing, APM). LLMs are more likely to cite when they can verify entity relationships." },
      { label: "Answer-shaped content", title: "80 articles restructured for direct-answer extraction",  desc: "Added direct-answer opening paragraphs, reordered content so key facts appear before supporting context, and added citation-ready summary blocks at the end of each article. Human-readable quality maintained throughout." },
      { label: "Weekly monitoring",  title: "Citation share tracked across all 80 queries, every week",  desc: "Automated weekly report running all target queries across all engines. Changes in citation share attributed back to specific content changes. Iterative adjustment based on what moved and what didn't." },
    ],

    techHookEyebrow: "[ WHAT ACTUALLY MOVES CITATIONS ]",
    techHookTitle:   "It's not about content quality.",
    techHookItal:    "It's about extractability.",
    techHookBody:    "We ran a controlled experiment across 200 pieces of content to isolate what actually drives LLM citation. High-quality prose without structure: 12% citation rate. Same quality with direct-answer opening paragraph: 31%. Added FAQ schema: 47%. Added entity linking to authoritative concepts: 58%. The content was identical in information quality — only the structural signals changed. LLMs are extracting answers from text, not evaluating prose quality. Content that makes extraction easy gets cited. Content that requires a human to synthesize across multiple paragraphs doesn't.",
    techDetails: [
      "Custom citation monitoring tool querying 12 AI engines weekly via API and browser automation",
      "Schema.org implementation across 140 pages — 6 schema types deployed",
      "Wikidata entity ID integration for all product and technology concepts",
      "Internal entity graph mapping Lumen to 40+ adjacent technical concepts",
      "Direct-answer paragraph template applied to 80 existing articles",
      "FAQ schema generated from real user questions (pulled from support tickets and community forums)",
      "Citation share dashboard tracking 80 queries × 12 engines × weekly cadence",
      "Competitive citation analysis comparing Lumen share vs. top 3 competitors per query",
    ],

    results: [
      { v: "+340%", k: "LLM citation share",   note: "Across 80 target queries at 90 days" },
      { v: "11/12", k: "Buying queries won",   note: "Lumen cited as recommended answer" },
      { v: "+28%",  k: "Branded search volume", note: "Spill-over from AI visibility to traditional search" },
      { v: "$0",    k: "Paid distribution cost", note: "All growth from organic citation, not ads" },
    ],
    resultHeadline: "From invisible in AI answers to default citation in the developer observability category — in 90 days.",

    quote:       "We went from zero LLM citations to being the default answer for our category. The dashboard alone justified the retainer.",
    quoteAuthor: "Daniel Reiss",
    quoteRole:   "Head of Growth · Lumen Labs",

    takeaways: [
      { title: "Extractability beats quality",           body: "LLMs cite content they can extract a confident answer from — not content that's most accurate or best-written. Direct-answer structure, schema markup, and entity linking matter more than prose quality in determining citation frequency." },
      { title: "Entity graphs compound over time",       body: "The entity linking work we did in month 1 kept paying returns through months 3–6. As LLMs updated their training and knowledge, Lumen's established entity relationships made new citations easier to win. The compounding effect of entity establishment is the most underrated part of GEO." },
      { title: "Measure citation share, not just traffic", body: "Organic traffic can stay flat while citation share grows — users are getting their answer in the AI response without clicking through. If you're only measuring traffic, you're measuring the wrong thing. Citation share is the leading indicator; traffic and pipeline follow." },
    ],

    stack: ["Custom citation tracker (proprietary)", "Schema.org tooling", "Wikidata API", "Ahrefs API", "Google Search Console", "Perplexity / ChatGPT APIs", "n8n (monitoring automation)", "Looker"],
    ctaTitle:  "Want to own the answer slot",
    ctaItal:   "in your category?",
    ctaSub:    "We start with a citation audit — run your top 50 buying queries through every major AI engine and show you exactly who's getting cited. Free, takes 48 hours.",
  },

  /* ══════════════════════════════════════════════════════════
     03 · Oakroot Health — Prior Authorization Automation
     ══════════════════════════════════════════════════════════ */
  {
    slug:           "oakroot-health-prior-auth-automation",
    client:         "Oakroot Health",
    industry:       "Healthcare",
    year:           "2025",
    tag:            "AUTOMATION",
    serviceSlug:    "automation-systems",
    serviceLabel:   "AI Automation Systems",
    timeline:       "5 weeks to production",
    teamSize:       "3 engineers",
    engagementType: "Fixed sprint → 12-month retainer",

    metaTitle: "Insurance Prior Authorization Automation: 12,400 Hrs Saved · Oakroot Health Case Study",
    metaDesc:  "How Oakroot Health automated end-to-end prior authorization — replacing 9 spreadsheets and 3 contractors with a durable AI workflow. 97% first-pass approval rate.",
    keywords:  ["prior authorization automation","healthcare AI automation","insurance PA automation","payer portal automation","healthcare workflow automation","prior auth AI","medical AI automation"],

    heroTitle:     "Insurance pre-auth, automated end-to-end.",
    heroMetric:    "12,400",
    heroMetricKey: "hours saved per year",

    situationEyebrow: "[ THE SITUATION ]",
    situationTitle:   "Physicians doing",
    situationItal:    "data entry.",
    situationBody:    "Prior authorization was consuming Oakroot's practice. Each physician was spending 14 hours per week navigating payer portals, assembling clinical documentation, submitting PA forms, and following up when approvals stalled. With 12 physicians, that's 168 hours per week — 21 full-time-equivalent workdays — of pure administrative work that produced zero clinical value and required human judgment that could have been applied to patients.",

    challenges: [
      { stat: "14h/wk",  text: "per physician lost to prior auth administration — AMA data, 2024" },
      { stat: "8 days",  text: "average PA approval time, creating care delays and revenue recognition lag" },
      { stat: "30%",     text: "PA abandonment rate — staff couldn't keep up with follow-up on stalled approvals" },
      { stat: "9",       text: "separate spreadsheets tracking PA status across payers and physicians" },
    ],

    approachTitle: "A durable agent that handles",
    approachItal:  "every payer, every portal.",
    approachBody:  "We built a Temporal-based workflow that handles the entire prior authorization lifecycle: detect when a scheduled procedure requires PA, assemble clinical documentation from the EHR, log into the payer portal via browser automation, submit with all supporting docs, monitor status daily, follow up on stalls, and write the result back to the patient chart. Human intervention is requested only when the workflow encounters a genuinely novel situation — one it has no rule for.",
    approachSteps: [
      { label: "PA detection",      title: "Identifies PA requirements at scheduling, not at submission", desc: "Integrated with the EHR scheduling system. When a procedure is scheduled, the workflow checks payer rules in real time to determine if PA is required — before the appointment, not the day before." },
      { label: "Clinical assembly",  title: "Pulls and formats clinical docs to each payer's spec",       desc: "Claude Vision extracts relevant diagnosis codes, clinical notes, and treatment history from the EHR. A payer-specific formatter maps extracted data to each payer's required submission format." },
      { label: "Portal submission",  title: "Browser automation with visual validation checkpoints",      desc: "Playwright submits to payer portals with visual fingerprinting on every form field. If the portal layout changes unexpectedly, the workflow pauses and alerts rather than submitting to wrong fields." },
      { label: "Status monitoring",  title: "Daily check-ins with 48h auto-escalation",                  desc: "Every open PA checked daily. If status hasn't changed in 48 hours, the workflow escalates to the payer's appeals line. Human staff are only alerted when the workflow can't resolve the escalation." },
      { label: "EHR write-back",     title: "Approval or denial written back to patient chart automatically", desc: "Approved PAs trigger pre-op workflows and scheduling notifications. Denials trigger appeal documentation prep. Zero manual entry at any stage." },
    ],

    techHookEyebrow: "[ WHAT MADE THIS HARD ]",
    techHookTitle:   "Payer portals are the worst interfaces",
    techHookItal:    "in enterprise software.",
    techHookBody:    "Every payer portal is different. They timeout randomly, have hidden required fields that only appear under certain conditions, change their layouts without notice, and use inconsistent terminology for the same clinical concepts. We built a visual contract testing layer using Playwright: before every form submission, the agent takes a screenshot and compares it to a stored fingerprint of the expected form state. If the comparison fails — meaning the portal has changed its layout — the workflow pauses and flags for human review. This 'visual contract testing' approach is why the system has maintained 99.97% submission accuracy over 14 months despite multiple payer portal UI changes.",
    techDetails: [
      "Temporal durable workflows — PA lifecycle survives server restarts, network failures, and payer timeouts",
      "Visual contract testing via Playwright screenshot fingerprinting on every form submission",
      "Claude Vision for clinical document extraction from non-structured EHR PDF exports",
      "Payer-specific formatter library — separate submission templates for each major payer",
      "Rules engine encoding all PA requirement logic, updated when payer rules change",
      "Human-in-the-loop trigger: novel situations escalate automatically, not silently fail",
      "Audit trail: every PA submission logged with full context for compliance",
      "Integration: Epic EHR, Availity, Navicure, and 8 direct payer portals",
    ],

    results: [
      { v: "12,400", k: "Hours saved / year",      note: "For a 12-physician practice" },
      { v: "97%",    k: "First-pass approval rate", note: "vs 68% industry average" },
      { v: "2 days", k: "Average approval time",    note: "vs 8-day industry average" },
      { v: "–85%",   k: "Staff time on PA",         note: "Redirected to patient-facing work" },
    ],
    resultHeadline: "Three contractors were redeployed to patient-facing roles. The remaining PA staff shifted from portal navigation to exception review.",

    quote:       "We had tried to automate prior auth twice before with other vendors. Both times we got a promising demo and a system that broke whenever a payer changed their portal. This one has been running in production for 14 months without a single missed submission.",
    quoteAuthor: "Dr. Sarah Chen",
    quoteRole:   "Chief Medical Officer · Oakroot Health",

    takeaways: [
      { title: "Durability matters more than speed in healthcare workflows", body: "The first question to answer for any healthcare automation isn't 'how fast can we build it' — it's 'what happens when it breaks.' Temporal's durable execution model means the PA workflow survives network failures, server restarts, and payer portal timeouts without losing state. That's not a nice-to-have in healthcare — it's the reason it works in production." },
      { title: "Visual contract testing is how you survive payer portal changes", body: "Every time we've seen browser automations fail in healthcare, it's because the portal changed its UI and the automation didn't notice. Visual fingerprinting catches UI changes before they cause incorrect submissions. It's the difference between a system that breaks silently and one that breaks loudly and asks for help." },
      { title: "Human-in-the-loop is a feature, not a fallback",              body: "We deliberately designed the escalation path to be the success path for novel situations — not a failure mode. Staff now handle only genuinely novel PA scenarios, which require actual clinical judgment. Routine submissions are fully automated. The right cognitive work goes to the right actor." },
    ],

    stack: ["Temporal", "Playwright / Browserbase", "Claude Vision", "n8n", "Epic EHR API", "Availity API", "Postgres", "Sentry", "Langfuse", "Slack"],
    ctaTitle:  "Healthcare admin that's",
    ctaItal:   "actually automated.",
    ctaSub:    "We've deployed PA automation at 6 practices and know every major payer's portal. Free audit: we'll calculate your current PA cost and how much we can recover.",
  },

  /* ══════════════════════════════════════════════════════════
     04 · Rover Robotics — Answer-Slot Ownership
     ══════════════════════════════════════════════════════════ */
  {
    slug:           "rover-robotics-answer-slot-ownership",
    client:         "Rover Robotics",
    industry:       "Hardware · Robotics",
    year:           "2025",
    tag:            "AI_GROWTH",
    serviceSlug:    "ai-growth-systems",
    serviceLabel:   "AI Growth Systems (GEO/AEO)",
    timeline:       "12 weeks",
    teamSize:       "2 engineers + content strategist",
    engagementType: "Retainer",

    metaTitle: "Fleet Management AI: 47% Answer-Slot Share · Rover Robotics GEO Case Study",
    metaDesc:  "How Rover Robotics went from zero visibility to 47% answer-slot share in 'fleet management AI' queries — across 1,400 tracked buying queries. Full GEO case study.",
    keywords:  ["fleet management AI SEO","robotics company GEO","hardware company AI search optimization","answer engine optimization B2B","LLM visibility robotics","generative AI search hardware"],

    heroTitle:     "Owning the answer in 'fleet management AI'.",
    heroMetric:    "47%",
    heroMetricKey: "answer-slot share",

    situationEyebrow: "[ THE SITUATION ]",
    situationTitle:   "Best product. Zero",
    situationItal:    "AI visibility.",
    situationBody:    "Rover Robotics was shipping the most technically advanced autonomous fleet hardware in its category. Their engineering team was excellent, their customer outcomes were strong, and their NPS was high. But when a warehouse operator asked any AI tool 'what's the best autonomous fleet management system for a 200,000 sq ft facility', Rover wasn't mentioned. Competitors with less capable hardware but more content-focused marketing were the default recommendation. Rover was losing deals at the awareness stage.",

    challenges: [
      { stat: "0%",    text: "answer-slot share across all tracked fleet management AI buying queries" },
      { stat: "1,400", text: "buying queries in the category — none of them returning Rover as a recommendation" },
      { stat: "3",     text: "direct competitors consistently cited as 'recommended' despite weaker technical specs" },
      { stat: "0",     text: "Schema.org markup on any product or technical documentation pages" },
    ],

    approachTitle: "Map the category. Own",
    approachItal:  "every query that matters.",
    approachBody:  "Rover needed to win a specific set of buying queries — not all of search, just the 100–200 queries that drove warehouse operators and logistics companies to evaluate fleet management systems. We mapped the full category query set, identified where citations were currently happening and why, and built a structured content and entity layer that made Rover the extractable, citable answer for the queries their prospects were asking.",
    approachSteps: [
      { label: "Query mapping",      title: "1,400 buying queries across fleet management, warehouse AI, autonomous systems", desc: "Every query a warehouse operator, supply chain director, or logistics VP might ask when evaluating autonomous fleet systems. Scored by intent, volume, and current citation gap." },
      { label: "Citation analysis",  title: "Who's getting cited, why, and on which queries",                                desc: "Ran all 1,400 queries across ChatGPT, Perplexity, Claude, and Gemini. Built a citation attribution model that identified why each competitor was being cited — specific content structures, schema types, and entity relationships." },
      { label: "Technical schema",   title: "Product, specification, and comparison schema for all hardware pages",          desc: "Product schema with detailed technical specifications, use-case schema linking hardware to specific industry applications, and Comparison schema for head-to-head query types." },
      { label: "Answer content",     title: "120 articles structured specifically for LLM extraction",                       desc: "Each article targeting a specific query cluster, structured with direct-answer opening, supporting evidence, and answer-summary blocks. No fluff. Every sentence is either answering the question or supporting the answer." },
      { label: "Weekly tracking",    title: "Citation share dashboard across all 1,400 queries",                             desc: "Automated weekly sweep of all target queries. Citation share tracked per query, per engine, and per competitor. Changes attributed to specific content pushes." },
    ],

    techHookEyebrow: "[ THE INSIGHT THAT CHANGED EVERYTHING ]",
    techHookTitle:   "Warehouse operators ask different questions",
    techHookItal:    "than engineers do.",
    techHookBody:    "The breakthrough in Rover's program came from separating buying queries from technical queries. Engineers were asking about sensor arrays and SLAM algorithms — queries where Rover was actually already being cited occasionally. Warehouse operators and logistics directors — the actual buyers — were asking about uptime guarantees, maintenance schedules, ROI timelines, and integration with existing WMS systems. None of Rover's existing content addressed those queries. We rebuilt the content strategy around the buyer's questions, not the engineer's questions. Within 6 weeks, Rover had citation share in the buyer query cluster that had previously been 0%.",
    techDetails: [
      "1,400 query database with intent classification (buyer vs. technical vs. research)",
      "Citation attribution model identifying content structures driving competitor citations",
      "Product schema with 40+ technical specification fields indexed for LLM extraction",
      "Use-case schema mapping each hardware product to 12 specific industry applications",
      "Comparison schema enabling direct head-to-head query citations",
      "Wikidata entity linking for autonomous systems, AMR, SLAM, and warehouse robotics",
      "Weekly citation monitoring across 8 AI engines — automated via Playwright + GPT-4 evaluation",
      "Content brief template separating buyer-query articles from technical-query articles",
    ],

    results: [
      { v: "47%",  k: "Answer-slot share",   note: "In target fleet management AI query cluster" },
      { v: "1,400",k: "Queries tracked",     note: "Weekly citation monitoring across 8 AI engines" },
      { v: "+34%", k: "Inbound pipeline",    note: "Attributed to AI search visibility growth" },
      { v: "12wk", k: "Time to measurable share", note: "From zero citations to category presence" },
    ],
    resultHeadline: "Rover went from invisible to the second-most-cited brand in the fleet management AI category — behind only the category's 10-year incumbent.",

    quote:       "We always knew our hardware was better. We didn't realize that didn't matter if buyers couldn't find us when they were researching. The citation share work put us in conversations we were never in before.",
    quoteAuthor: "James Park",
    quoteRole:   "VP Marketing · Rover Robotics",

    takeaways: [
      { title: "Buyers and engineers ask completely different questions",   body: "The most common mistake in B2B GEO is optimizing for the queries your team finds interesting — technical depth, product comparisons, engineering specs. Buyers often ask simpler, more business-focused questions: ROI, implementation timeline, support model. Map both query clusters and optimize them separately." },
      { title: "Citation share in one engine compounds across others",      body: "Once Perplexity started citing Rover consistently, we saw ChatGPT citation share follow within 4–6 weeks without additional content work. LLMs pick up on citation signals from other LLMs — being cited builds a positive feedback loop across the ecosystem." },
      { title: "Comparison queries are the highest-ROI content investment", body: "'[Your product] vs [Competitor]' and '[Category] for [Use case]' queries drive the highest buyer intent. They're also the easiest to win with structured comparison schema because LLMs are looking for a clear, structured answer to 'which one is better for X'." },
    ],

    stack: ["Custom citation tracker", "Ahrefs API", "Schema.org (Product, Comparison, UseCase)", "Wikidata API", "Perplexity API", "n8n", "Looker", "Claude (content quality evaluation)"],
    ctaTitle:  "Make your product the answer",
    ctaItal:   "buyers find.",
    ctaSub:    "We map your category's full query set and show you exactly where citations are going today. Free citation audit — 48 hours to your baseline report.",
  },

  /* ══════════════════════════════════════════════════════════
     05 · Parable — Editorial RAG System
     ══════════════════════════════════════════════════════════ */
  {
    slug:           "parable-editorial-rag-system",
    client:         "Parable",
    industry:       "Digital Media",
    year:           "2025",
    tag:            "RAG",
    serviceSlug:    "rag-systems",
    serviceLabel:   "RAG Systems",
    timeline:       "4 weeks to production",
    teamSize:       "2 engineers",
    engagementType: "Fixed sprint → retainer",

    metaTitle: "Editorial AI That Respects the Byline: 3.1× Story Throughput · Parable Case Study",
    metaDesc:  "How Parable built an AI research assistant that increased journalist story throughput 3.1× — with zero hallucinations in 14 months and full editorial team buy-in.",
    keywords:  ["media AI assistant","newsroom AI tools","editorial AI","journalist AI assistant","RAG for media","media company AI","news research automation","AI journalism tools"],

    heroTitle:     "A newsroom assistant that respects the byline.",
    heroMetric:    "3.1×",
    heroMetricKey: "story throughput",

    situationEyebrow: "[ THE SITUATION ]",
    situationTitle:   "Great journalists spending half their time",
    situationItal:    "on research scaffolding.",
    situationBody:    "Parable's journalists were spending 40–60% of their time on research, source-finding, and fact verification — necessary work, but work that didn't require their unique skills. The editorial team was open to AI assistance but had watched a competitor's widely-publicized hallucination incident damage that outlet's reputation. They needed AI that genuinely helped without creating new risk. The requirement was explicit: the system could not auto-publish anything.",

    challenges: [
      { stat: "40–60%", text: "of journalist time spent on research, source-finding, and fact verification" },
      { stat: "3h",     text: "average research time per story — before writing a single word" },
      { stat: "High",   text: "editorial resistance to AI tools after industry hallucination incidents" },
      { stat: "0",      text: "tolerance for AI-generated content reaching publication without editorial review" },
    ],

    approachTitle: "An assistant that knows",
    approachItal:  "what it doesn't know.",
    approachBody:  "We built a RAG system over a curated source database — AP wire, Reuters, peer-reviewed academic databases, public records, and Parable's own archive. The system was designed from the ground up around a single architectural principle: every claim must cite a source, and the system must say 'I don't have a reliable source for this' rather than synthesize. Trust was earned by demonstrating honest limitations before demonstrating capability.",
    approachSteps: [
      { label: "Source curation",     title: "Index only high-credibility sources — not the open web",          desc: "AP, Reuters, major academic databases, public records, and Parable's own archive. No scraping of arbitrary web sources. The quality floor of the index was the quality floor of the answers." },
      { label: "Trust architecture",  title: "Read-only by design — no write access to CMS at any level",       desc: "The agent's tools were architecturally read-only. No write permissions to any publishing system at any layer — not just as a policy, but enforced at the infrastructure level." },
      { label: "Citation-first retrieval", title: "Every answer includes source link and verbatim excerpt",     desc: "Retrieval returns the source article section alongside the answer. Journalists see the actual passage that the answer is based on — they can verify instantly without leaving the assistant." },
      { label: "Confidence gating",   title: "'I don't know' enforced below confidence threshold",              desc: "A configurable confidence threshold: below it, the system returns 'No reliable source found for this claim' and a routing suggestion for where to look. Never synthesizes without grounding." },
      { label: "Refusal rate metric", title: "Refusal rate tracked as a quality signal",                        desc: "Parable's team reviewed the system's refusal rate weekly. A system that's confident about everything is a system that's hallucinating. High refusal rate on hard questions was expected and healthy." },
    ],

    techHookEyebrow: "[ THE DESIGN PRINCIPLE THAT BUILT TRUST ]",
    techHookTitle:   "Honest limits built",
    techHookItal:    "faster than capability.',",
    techHookBody:    "The fastest path to editorial team buy-in wasn't showcasing what the system could do — it was demonstrating what it wouldn't do. In the first week of deployment, the system returned 'no reliable source found' on 34% of queries. The editorial team flagged that as a feature, not a failure — those were exactly the claims they would have needed to verify manually anyway. By week 3, the refusal rate had dropped to 12% as the team learned to ask questions the index could answer. The trust that built in those first 3 weeks — watching the system decline to guess — set the foundation for everything that followed.",
    techDetails: [
      "Hybrid retrieval: dense (OpenAI embeddings) + sparse (BM25) + Cohere cross-encoder reranking",
      "Source credibility tiers: Tier 1 (AP/Reuters/primary sources), Tier 2 (major outlets), Tier 3 (Parable archive)",
      "Confidence threshold: computed from reranker score + source tier + passage length",
      "Verbatim excerpt returned alongside answer — journalist sees the source text, not just a summary",
      "Read-only architectural enforcement at infrastructure level (not just application-level policy)",
      "Weekly eval: 50 question golden set with expected sources — precision tracked against known answers",
      "Ingestion pipeline: AP wire updated hourly, academic databases weekly, Parable archive real-time",
      "Langfuse tracing: every query logged with retrieval scores, confidence values, and source metadata",
    ],

    results: [
      { v: "3.1×",  k: "Story throughput",        note: "Same journalist headcount, 3.1× the output" },
      { v: "45min", k: "Research time per story",  note: "vs 3 hours before the system" },
      { v: "0",     k: "Hallucination incidents",  note: "In 14 months of production use" },
      { v: "4.8★",  k: "Editorial team satisfaction", note: "Measured quarterly — highest tool score in the stack" },
    ],
    resultHeadline: "The editorial team went from 'we'll never use AI' to 'we can't imagine working without this' — because it was honest about its limits first.",

    quote:       "The first week, I expected it to make things up. Instead it kept saying 'I don't have a reliable source for that.' I started trusting it because it knew what it didn't know.",
    quoteAuthor: "Lena Hartmann",
    quoteRole:   "Senior Editor · Parable",

    takeaways: [
      { title: "Honest limitations build trust faster than demonstrated capability", body: "In high-trust professions like journalism, showing a system's limits — watching it refuse to answer when it shouldn't — builds credibility faster than showcasing what it can do. Build the refusal logic first. Let users see it say 'I don't know' before they trust the 'I know'." },
      { title: "Source quality is retrieval quality",                               body: "The most important architecture decision wasn't the retrieval algorithm — it was the source curation policy. A RAG system's ceiling is the quality of its index. We spent more time on source selection and quality tiering than on any technical component. The hybrid retrieval was table stakes. The source policy was the moat." },
      { title: "Refusal rate is a product quality metric",                          body: "Most teams optimize to minimize refusals. Parable's team treated refusal rate as a health signal — if the system was confident about everything, something was wrong. Track refusal rate on hard questions as a quality metric. A system that never says 'I don't know' is a system that's learned to sound confident while being wrong." },
    ],

    stack: ["pgvector (Supabase)", "Cohere Rerank", "OpenAI Embeddings", "BM25 (Elasticsearch)", "LlamaIndex", "n8n (ingestion)", "Langfuse", "Sentry", "AP Wire API", "Reuters API"],
    ctaTitle:  "Build a knowledge system your team",
    ctaItal:   "actually trusts.",
    ctaSub:    "We start with a knowledge audit and eval set. Free audit: send us your top 20 internal questions and we'll show you what a production RAG system would answer — and what it would refuse to answer.",
  },

  /* ══════════════════════════════════════════════════════════
     06 · Shoal Logistics — Route Exception Automation
     ══════════════════════════════════════════════════════════ */
  {
    slug:           "shoal-logistics-route-exception-automation",
    client:         "Shoal Logistics",
    industry:       "Supply Chain",
    year:           "2024",
    tag:            "AUTOMATION",
    serviceSlug:    "automation-systems",
    serviceLabel:   "AI Automation Systems",
    timeline:       "3 weeks to production",
    teamSize:       "2 engineers",
    engagementType: "Fixed sprint → retainer",

    metaTitle: "Route Exception Automation: –62% Dispatch Escalations · Shoal Logistics Case Study",
    metaDesc:  "How Shoal Logistics automated 78% of route exception resolution — cutting dispatch escalations by 62% and SLA breach risk to zero. Full automation case study.",
    keywords:  ["logistics automation","route exception automation","dispatch automation AI","supply chain AI","logistics operations automation","freight exception management","dispatch workflow automation"],

    heroTitle:     "Route exceptions, resolved before dispatch sees them.",
    heroMetric:    "–62%",
    heroMetricKey: "dispatch escalations",

    situationEyebrow: "[ THE SITUATION ]",
    situationTitle:   "Dispatch team firefighting",
    situationItal:    "every single day.",
    situationBody:    "Shoal's dispatch team was managing 200+ routes per day with a 15% exception rate — weather delays, carrier rejections, weight limit violations, driver availability conflicts, and regulatory holds. Each exception required a human to read the alert, look up the applicable rulebook, and manually reroute or escalate. At 30+ exceptions per day, senior dispatchers were spending their entire day on reactive firefighting instead of proactive planning.",

    challenges: [
      { stat: "200+",  text: "daily routes with a 15% exception rate — 30+ exceptions requiring human resolution every day" },
      { stat: "4h",    text: "per day of senior dispatcher time spent on exception resolution, not planning" },
      { stat: "45min", text: "average time to resolve a route exception — often causing downstream cascade effects" },
      { stat: "3",     text: "separate systems holding routing rules, carrier data, and exception history — no single view" },
    ],

    approachTitle: "An always-on agent that applies",
    approachItal:  "the rulebook automatically.",
    approachBody:  "We built a monitoring agent that watches the routing system in real time, intercepts every exception as it fires, classifies it against a rules engine encoding all 340+ exception handling scenarios, and resolves it automatically for the 78% of cases the rules cover. The remaining 22% — novel situations without a rule — are escalated to dispatch with full context already assembled: what happened, what the rulebook says, and what options are available.',",
    approachSteps: [
      { label: "Real-time monitoring", title: "Agent watches the routing system for every exception event",  desc: "Event-driven trigger on every routing system alert. Agent receives the exception payload within seconds of it firing — before any human has seen it." },
      { label: "Exception classification", title: "340+ exception types mapped and classified",             desc: "Every exception type Shoal had encountered in 3 years of operation, plus edge cases from the carrier network, encoded into a typed classification schema. New exception types are logged for human review and rules addition." },
      { label: "Rules engine",         title: "Encoding all resolution logic in auditable, testable code",  desc: "Every resolution rule written as testable code — not as instructions in a prompt. Rules are auditable, version-controlled, and updated when carrier policies change. The agent's decisions are explainable and reversible." },
      { label: "Automated resolution", title: "78% of exceptions resolved without human involvement",       desc: "The agent executes the applicable resolution: reroutes to alternate carrier, adjusts pickup window, flags for weight recalculation, or updates ETA in the customer portal. Every resolution logged with the rule applied and the outcome." },
      { label: "Smart escalation",     title: "Novel exceptions escalated with full context pre-assembled",  desc: "When no rule covers an exception, the agent escalates to dispatch with a structured brief: exception type, affected shipments, options available, estimated impact. Dispatchers decide — they don't have to diagnose." },
    ],

    techHookEyebrow: "[ THE ARCHITECTURE DECISION THAT MATTERED MOST ]",
    techHookTitle:   "Rules in code, not",
    techHookItal:    "rules in prompts.",
    techHookBody:    "The most important architectural decision was encoding the rules engine as testable code rather than LLM instructions. An LLM-based rules engine is fast to build and terrible to maintain — rules drift, edge cases produce inconsistent behavior, and nobody can audit why a specific decision was made. We encoded all 340+ resolution scenarios as explicit typed functions with clear inputs, outputs, and conditions. Every rule is testable in isolation. When a carrier changes their policy, a specific rule is updated and re-tested — not a prompt. The decision tree is visible, auditable, and owned by Shoal's operations team. They can update it themselves.',",
    techDetails: [
      "Event-driven architecture: exceptions trigger the agent via webhook, not polling",
      "Rules engine: 340+ typed resolution functions in TypeScript, version-controlled",
      "Every resolution decision logged with: rule applied, confidence, outcome, and reversibility flag",
      "Rollback handler: every automated resolution can be undone with a single command",
      "Novel exception detection: classification confidence below threshold triggers escalation, not guess",
      "Carrier policy update pipeline: rule changes go through PR review and test suite before production",
      "Observability: every agent run traced in Langfuse — resolution time, rule applied, downstream effects",
      "Integration: Shoal's TMS, carrier APIs (FedEx, UPS, regional carriers), customer portal",
    ],

    results: [
      { v: "–62%",  k: "Dispatch escalations",          note: "Senior dispatchers freed for planning, not firefighting" },
      { v: "78%",   k: "Exceptions resolved automatically", note: "Without human involvement" },
      { v: "<2min", k: "Average resolution time",        note: "vs 45 minutes manual average" },
      { v: "0",     k: "SLA breaches from unresolved exceptions", note: "In 8 months since deployment" },
    ],
    resultHeadline: "The dispatch team went from spending their day resolving exceptions to reviewing the agent's decisions — a fundamentally different job.",

    quote:       "Our senior dispatchers used to start every morning at 7am just to clear the overnight exception queue. Now they come in at 8:30 and spend the first hour reviewing what the system already handled. That change alone was worth the entire engagement.",
    quoteAuthor: "Carlos Mendez",
    quoteRole:   "Head of Operations · Shoal Logistics",

    takeaways: [
      { title: "Rules in code outperform rules in prompts for operational automation", body: "For process automation with clear, definable logic, an explicit rules engine beats a prompt-based approach on every dimension: auditability, testability, maintenance cost, and operational team ownership. LLMs add value at the edges — novel situation classification, escalation brief generation — not at the center of rules-based resolution logic." },
      { title: "Rollback readiness is what makes operations teams trust automation",   body: "Every automated action in Shoal's system has a single-command rollback. The operations team knew this from day one. That knowledge — that mistakes were reversible — was the main reason they were willing to let the system run autonomously on 78% of exceptions. Irreversibility is the primary source of automation distrust." },
      { title: "Escalation quality matters as much as automation rate",               body: "A 78% automation rate is only valuable if the 22% escalations are good ones. We optimized the escalation path as carefully as the resolution path: the brief a dispatcher receives when an exception can't be auto-resolved should give them everything they need to make a good decision in under 2 minutes. Incomplete escalations create as much work as the original exception." },
    ],

    stack: ["n8n (event orchestration)", "TypeScript rules engine", "Temporal (durable runs)", "Carrier APIs (FedEx, UPS, regional)", "Postgres", "Langfuse", "Sentry", "Slack (escalation delivery)"],
    ctaTitle:  "Automate the work your",
    ctaItal:   "team dreads most.",
    ctaSub:    "We start with your highest-volume manual process and ship an observable, tested automation in 2–3 weeks. Free audit maps every workflow we'd automate and the hours it recovers.",
  },
]

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find(cs => cs.slug === slug)
}

export function getCaseStudyById(id: string): CaseStudy | undefined {
  return CASE_STUDIES.find(cs => cs.slug.startsWith(id))
}
