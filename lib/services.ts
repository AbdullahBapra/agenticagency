/* ─────────────────────────────────────────────────────────────
   SERVICE DATA — rich content for each service inner page
   Each entry drives SEO, philosophy hooks, and lead conversion
   ───────────────────────────────────────────────────────────── */

export interface ServiceProblem   { icon: string; text: string }
export interface ServiceStep      { label: string; title: string; desc: string }
export interface ServiceOutcome   { v: string; k: string; note: string }
export interface ServicePhiloPoint { label: string; desc: string }

export interface Service {
  slug:      string
  num:       string
  id:        string    // matches anchor id on listing page
  tag:       string
  title:     string
  tagline:   string
  metaDesc:  string
  heroRest:  string    // non-italic part of hero h1
  heroItal:  string    // italic part of hero h1
  sub:       string    // hero subtitle
  heroStats: { v: string; k: string }[]

  // ── The problem ──────────────────────────────────────────────
  problemEyebrow: string
  problemTitle:   string
  problemItal:    string
  problemBody:    string
  problems:       ServiceProblem[]

  // ── Philosophy / hook — the section that converts ────────────
  philoEyebrow: string
  philoTitle:   string
  philoItal:    string
  philoBody:    string
  philoPoints:  ServicePhiloPoint[]

  // ── How we build it ──────────────────────────────────────────
  buildTitle: string
  buildItal:  string
  buildSteps: ServiceStep[]

  // ── Proof ────────────────────────────────────────────────────
  outcomes:    ServiceOutcome[]
  deliverables: string[]

  // ── Who / stack / CTA ────────────────────────────────────────
  industries: string[]
  stack:      string[]
  ctaTitle:   string
  ctaItal:    string
  ctaSub:     string
}

export const SERVICES: Service[] = [
  /* ══════════════════════════════════════════════════════════
     01 · AI VOICE AGENTS
     ══════════════════════════════════════════════════════════ */
  {
    slug:     "ai-voice-agents",
    num:      "01",
    id:       "voice",
    tag:      "AI VOICE AGENTS",
    title:    "AI Voice Agents",
    tagline:  "Sub-second response. Every call captured. No missed revenue.",
    metaDesc: "Production AI voice agents for inbound and outbound calls — sub-800ms latency, CRM-aware, multilingual. Built for healthcare, real estate, legal, and high-ticket businesses.",
    heroRest: "The phone is your",
    heroItal: "highest-converting channel.",
    sub:      "Sub-second voice agents that answer, qualify, book, and update your CRM — indistinguishable from your best rep, available 24/7/365.",
    heroStats: [
      { v: "<800ms", k: "response latency" },
      { v: "0",      k: "missed calls" },
      { v: "24/7",   k: "availability" },
      { v: "$0.03",  k: "per call cost" },
    ],

    problemEyebrow: "[ THE COST OF MISSED CALLS ]",
    problemTitle:   "Your front desk is a",
    problemItal:    "revenue leak.",
    problemBody:    "Every unanswered call is a qualified prospect who calls your competitor next. After-hours inquiries convert at 0% without automation. Staff spend 3–5 hours per day on repetitive qualification — the exact work a voice agent handles in milliseconds.",
    problems: [
      { icon: "✗", text: "<strong>62% of inbound calls go unanswered</strong> during peak hours and after business hours" },
      { icon: "✗", text: "<strong>3–5 hours/day of receptionist time</strong> spent on the same 20 qualification questions" },
      { icon: "✗", text: "<strong>40% no-show rate</strong> when SMS and email reminders aren't sent consistently" },
      { icon: "✗", text: "<strong>CRM is always stale</strong> — calls aren't logged, leads aren't scored, revenue isn't tracked" },
    ],

    philoEyebrow: "[ HOW WE THINK ABOUT VOICE ]",
    philoTitle:   "Sub-second latency is",
    philoItal:    "non-negotiable.",
    philoBody:    "Every 100ms of additional latency chips away at the perception of intelligence. We've benchmarked eight voice infrastructure providers across 40 latency-critical deployments. Our stack keeps end-to-end response time under 800ms — including ASR, LLM inference, and TTS. That's not a feature claim. It's a hard ceiling we build into every contract. If we can't hit it for your use case, we'll tell you before we start.",
    philoPoints: [
      { label: "800ms hard ceiling",        desc: "Every deployment targets sub-800ms end-to-end. Monitored in production, not just demo." },
      { label: "Human handoff < 2 rings",   desc: "Detects escalation triggers mid-sentence and transfers with full context already delivered." },
      { label: "Zero scripted robot phrases", desc: "No 'I'm an AI and I cannot...' Agents are calibrated to sound like your best staff." },
      { label: "Brand-matched voice",       desc: "Voice tone, pacing, vocabulary, and fallback language trained to your existing brand standards." },
    ],

    buildTitle: "How we",
    buildItal:  "build your voice agent.",
    buildSteps: [
      { label: "Discovery",        title: "Map every call flow before writing a line",         desc: "We shadow your team for 2–3 days, record real calls, and catalog every intent, objection, and edge case. You review the call map before any build begins." },
      { label: "Voice calibration", title: "Match your brand voice, not a generic AI voice",    desc: "We A/B test voice profiles (ElevenLabs, PlayHT, native Vapi), select the closest match to your existing brand, and fine-tune pacing and vocabulary using your real call recordings." },
      { label: "Integrations",     title: "Calendar, CRM, and telephony before launch",        desc: "Google Calendar, Calendly, Jane App, Acuity, HubSpot, Salesforce, Twilio — integrated and tested with real data before a single live call." },
      { label: "Shadow mode",      title: "Run alongside your team before going solo",          desc: "The agent runs in shadow mode for 5–10 days — handling calls but with a human CC'd on every outcome. We tune based on real misses, not simulated ones." },
      { label: "Launch + monitor", title: "Live dashboard with latency, CSAT, and call logs",  desc: "Every call logged, transcribed, and scored. Latency tracked per call. Weekly digest to your team. On-call alert if anything degrades past thresholds." },
    ],

    outcomes: [
      { v: "0",      k: "Missed calls",            note: "Every inbound line answered — 24/7/365, holidays included" },
      { v: "–80%",   k: "Receptionist admin load", note: "Staff freed from call routing and scheduling to do actual work" },
      { v: "40%",    k: "Reduction in no-shows",   note: "Automated confirmation + reminder sequences on every booking" },
      { v: "<800ms", k: "End-to-end response",     note: "Including CRM lookup and calendar availability check" },
    ],
    deliverables: [
      "Production voice agent on your existing phone number",
      "Full call flow map and script library",
      "CRM integration (HubSpot, Salesforce, or your system)",
      "Calendar integration with booking + confirmation flow",
      "SMS/email reminder sequence for no-show reduction",
      "Real-time monitoring dashboard",
      "30-day post-launch support and tuning window",
      "Handover documentation and team training session",
    ],

    industries: ["Dental practices", "Medical clinics", "Real estate brokerages", "Law firms", "Home service companies", "Veterinary clinics", "Med spas", "Chiropractic offices", "Insurance agencies"],
    stack: ["Vapi", "Retell AI", "ElevenLabs", "Deepgram", "Twilio", "n8n", "HubSpot / Salesforce", "Google Calendar / Calendly"],
    ctaTitle:  "Stop letting calls go to",
    ctaItal:   "voicemail.",
    ctaSub:    "We scope, build, and deploy your AI voice agent in 2–4 weeks. Start with a free audit — we'll calculate exactly how many calls your current setup is losing per month.",
  },

  /* ══════════════════════════════════════════════════════════
     02 · AUTOMATION SYSTEMS
     ══════════════════════════════════════════════════════════ */
  {
    slug:     "automation-systems",
    num:      "02",
    id:       "automation",
    tag:      "AUTOMATION SYSTEMS",
    title:    "AI Automation Systems",
    tagline:  "Replace the 40 hours your team loses to copy-paste. Permanently.",
    metaDesc: "Production-grade n8n automation systems that eliminate manual handoffs, connect your entire tool stack, and run with 99.97% SLA. Built to be owned, not rented.",
    heroRest: "The operational backbone that",
    heroItal: "runs itself.",
    sub:      "Durable, observable automation hubs that connect every tool in your stack, eliminate manual handoffs, and operate with 99.97% SLA — with your engineers pairing on the handover.",
    heroStats: [
      { v: "40h",     k: "manual hours replaced / wk" },
      { v: "99.97%",  k: "SLA" },
      { v: "100%",    k: "code owned by you" },
      { v: "<2 wks",  k: "to first live workflow" },
    ],

    problemEyebrow: "[ THE MANUAL OPERATIONS TAX ]",
    problemTitle:   "Your team is the",
    problemItal:    "automation.",
    problemBody:    "When tools don't talk to each other, humans become the integration layer. They copy data between systems, chase approvals over Slack, and rebuild the same spreadsheet every Monday. It doesn't scale — and it doesn't have to stay this way.",
    problems: [
      { icon: "✗", text: "<strong>40+ hours/week</strong> of senior team time spent on manual data transfer between systems" },
      { icon: "✗", text: "<strong>Human error rate of 1–3%</strong> on repetitive data entry — compounding across every handoff" },
      { icon: "✗", text: "<strong>No visibility when something breaks</strong> — failures surface as angry Slack messages, not alerts" },
      { icon: "✗", text: "<strong>Every automation is a black box</strong> — the person who built the Zapier chain left 6 months ago" },
    ],

    philoEyebrow: "[ HOW WE THINK ABOUT AUTOMATION ]",
    philoTitle:   "Observable, or it",
    philoItal:    "didn't ship.",
    philoBody:    "Most automation agencies hand you a Zapier account and call it done. We build differently: self-hosted n8n (you own the infrastructure), Temporal for workflows that must survive anything, and full observability via Sentry and Langfuse. When something breaks at 2am — and something always eventually does — you get an alert with the failed execution context, not silence. Every workflow has a rollback path. Every run is logged and retryable. You understand everything we built, because we pair-program the handover.",
    philoPoints: [
      { label: "Self-hosted n8n",          desc: "Your workflow engine lives in your infrastructure. No vendor lock-in, no usage-based pricing surprises." },
      { label: "Every run logged",         desc: "Full execution history with input/output at each node. Failures are debuggable, not mysterious." },
      { label: "Rollback on every flow",   desc: "Every workflow has a defined rollback strategy before it ships. Side effects are reversible where possible." },
      { label: "Pair-programmed handover", desc: "Your engineers sit with ours. They understand every node before we close the engagement." },
    ],

    buildTitle: "How we",
    buildItal:  "build your automation stack.",
    buildSteps: [
      { label: "Workflow audit",     title: "Map every manual process before touching a tool",      desc: "We interview each team and map every handoff — what triggers it, where data comes from, where it goes, and what breaks when it doesn't happen. You approve the map." },
      { label: "Stack assessment",   title: "Identify what connects, what doesn't, what to replace", desc: "We audit your current tools, identify integration gaps, and recommend which tools to connect vs. replace. No upselling — we tell you when Zapier is genuinely enough." },
      { label: "Sprint build",       title: "Build the highest-ROI flow first, live in 2 weeks",     desc: "We pick the single most painful manual process and ship an observable, tested workflow. Real data, real users, real SLA — before we expand to the next workflow." },
      { label: "Observability setup", title: "Error alerting, run history, and cost dashboard",      desc: "Sentry for errors, n8n execution logs, Slack alerts for failures, and a cost dashboard so you always know what each workflow is spending." },
      { label: "Expansion + handover", title: "Systematic rollout with eng pairing on every flow",  desc: "We build the remaining workflows in priority order, pairing with your engineers on each one. By the time we're done, your team can extend and debug everything independently." },
    ],

    outcomes: [
      { v: "40h",    k: "Manual hours cut per week",   note: "Across a typical 10-person ops team — reclaimed, not reduced" },
      { v: "99.97%", k: "Workflow uptime SLA",          note: "Measured across every production deployment we run" },
      { v: "–90%",   k: "Data entry errors",            note: "Machines don't fat-finger, misread handwriting, or get tired" },
      { v: "<5min",  k: "Failure detection time",       note: "Alert fires before your team even notices something is wrong" },
    ],
    deliverables: [
      "Self-hosted n8n instance in your infrastructure",
      "Full workflow map and documentation for every flow",
      "Sentry error monitoring + Slack alert integration",
      "n8n execution logs and run history dashboard",
      "Rollback procedures for every production workflow",
      "Cost tracking per workflow",
      "Pair-programming sessions with your engineering team",
      "30-day post-launch support window",
    ],

    industries: ["Operations-heavy SMBs", "Marketing agencies", "SaaS companies", "E-commerce brands", "Financial services", "Healthcare practices", "Logistics companies", "Professional services"],
    stack: ["n8n (self-hosted)", "Temporal", "Supabase / Postgres", "Sentry", "Slack", "Make / Zapier (migration)", "Inngest", "Langfuse"],
    ctaTitle:  "Replace your manual ops",
    ctaItal:   "layer permanently.",
    ctaSub:    "We start with your highest-pain manual process and have it automated in 2 weeks. Free audit maps every workflow we'd automate and the hours it recovers.",
  },

  /* ══════════════════════════════════════════════════════════
     03 · CUSTOM AI AGENTS
     ══════════════════════════════════════════════════════════ */
  {
    slug:     "custom-ai-agents",
    num:      "03",
    id:       "agents",
    tag:      "CUSTOM AI AGENTS",
    title:    "Custom AI Agents",
    tagline:  "Not chatbots. Agents that execute real work end-to-end.",
    metaDesc: "Production-grade multi-step AI agents built with eval suites, human checkpoints, cost ceilings, and observability. We build agents that close the loop — not demos.",
    heroRest: "Agents that don't just",
    heroItal: "talk — they ship.",
    sub:      "Production-grade multi-step agents that research, draft, decide, and execute. Built with eval harnesses, human checkpoints on every high-stakes action, and cost ceilings in code.",
    heroStats: [
      { v: "100%",  k: "eval coverage on every agent" },
      { v: "$0.00", k: "cost overruns (ceilings in code)" },
      { v: "3×",    k: "faster than human on scoped tasks" },
      { v: "0",     k: "unreviewed high-stakes actions" },
    ],

    problemEyebrow: "[ THE CHATBOT GRAVEYARD ]",
    problemTitle:   "Your 'AI strategy' is a",
    problemItal:    "list of demos.",
    problemBody:    "Most AI projects produce impressive demos that fail in production. The chatbot that worked perfectly in the meeting answers 'I don't know' on 60% of real tickets. The agent that looked great on a laptop makes $300 in API calls on a single bad run. Production is a different game — and most vendors aren't playing it.",
    problems: [
      { icon: "✗", text: "<strong>Demo accuracy doesn't survive real data</strong> — edge cases multiply, hallucinations compound" },
      { icon: "✗", text: "<strong>No cost ceiling means runaway API bills</strong> — a single malformed input can cost hundreds of dollars" },
      { icon: "✗", text: "<strong>No evals = no regression detection</strong> — the next deploy breaks what the last one fixed, invisibly" },
      { icon: "✗", text: "<strong>Human-in-the-loop is an afterthought</strong> — agents take high-stakes actions with no checkpoint logic" },
    ],

    philoEyebrow: "[ HOW WE THINK ABOUT AGENTS ]",
    philoTitle:   "Evals before production.",
    philoItal:    "Always.",
    philoBody:    "The difference between a chatbot and an agent is accountability. A chatbot generates text. An agent takes an action — and can be held responsible for it. Every agent we ship has a golden test set built before a single line of agent code is written. Every deploy runs regression against that set. If the eval score drops below threshold, the deploy doesn't happen. Automatically. We also enforce cost ceilings in code (not just documentation), instrument every run in Langfuse, and require human sign-off on every action category above a defined risk level. This isn't over-engineering. This is what production looks like.",
    philoPoints: [
      { label: "Golden set first",           desc: "Eval harness built before agent logic. We define what 'good' looks like before writing a line of agent code." },
      { label: "Cost ceilings in code",      desc: "Hard caps enforced at the agent level. A bug can't spend $500 on API calls before you notice." },
      { label: "Human checkpoints by risk",  desc: "Every action category gets a risk rating. High-risk actions require human approval. Medium-risk are logged. Low-risk run automatically." },
      { label: "Full observability",         desc: "Every run traced in Langfuse — tokens, latency, tool calls, cost, and output. Alerts on drift, not just errors." },
    ],

    buildTitle: "How we",
    buildItal:  "build your agent.",
    buildSteps: [
      { label: "Scope",          title: "Define the task boundary before writing anything",  desc: "We document exactly what the agent does, what it doesn't do, and what success looks like. Scope is a contract — scope creep is the #1 reason agents fail in production." },
      { label: "Eval harness",   title: "Build the test suite before the agent",            desc: "Collect 50–200 real examples of the target task. Label them. Write the eval logic. The agent must hit a defined accuracy threshold before we write production code." },
      { label: "Agent build",    title: "Implement with LangGraph, tool use, and memory",   desc: "We build the agent using your preferred framework (LangGraph, Mastra, BAML), wire up the tools it needs, and implement episodic memory where context persistence matters." },
      { label: "Guardrails",     title: "Cost ceilings, human checkpoints, rollback logic", desc: "Hard spend limits enforced at the token level. Human-in-the-loop implemented for every high-risk action. Rollback handlers for every state-mutating tool call." },
      { label: "Production ship", title: "Shadow mode → staged rollout → full production",  desc: "Agent runs in shadow for 2 weeks alongside current process. Differences flagged for human review. Staged rollout at 10% / 50% / 100% with eval monitoring at each gate." },
    ],

    outcomes: [
      { v: "3×",   k: "Task throughput vs human",     note: "On scoped, repeatable tasks — same quality, a third of the time" },
      { v: "94%",  k: "Eval accuracy floor at launch", note: "We don't ship below this threshold. Ever." },
      { v: "100%", k: "High-risk actions reviewed",    note: "Human-in-the-loop checkpoint before anything consequential executes" },
      { v: "0",    k: "Cost overruns",                 note: "Hard spend ceilings enforced in code — not in a README" },
    ],
    deliverables: [
      "Production agent deployed in your infrastructure",
      "Eval harness with golden test set (50–200 examples)",
      "LangGraph / Mastra agent code in your GitHub repo",
      "Cost ceiling implementation and spend monitoring",
      "Human-in-the-loop workflow for high-risk actions",
      "Langfuse observability setup and alert configuration",
      "Rollback procedures for every state-mutating action",
      "Eval report at 30 and 90 days post-launch",
    ],

    industries: ["B2B SaaS companies", "Financial services", "Legal and compliance teams", "Healthcare operations", "E-commerce operations", "Content and media teams", "Research organizations", "Professional services"],
    stack: ["LangGraph", "Mastra", "Claude (Sonnet / Opus)", "GPT-4o", "BAML", "Temporal / Inngest", "Langfuse", "Sentry"],
    ctaTitle:  "Build an agent that actually",
    ctaItal:   "closes the loop.",
    ctaSub:    "We start with the scoping and eval harness — before writing agent code. Free audit: bring your use case and we'll tell you if it's agent-ready or still needs automation groundwork first.",
  },

  /* ══════════════════════════════════════════════════════════
     04 · RAG SYSTEMS
     ══════════════════════════════════════════════════════════ */
  {
    slug:     "rag-systems",
    num:      "04",
    id:       "rag",
    tag:      "RAG SYSTEMS",
    title:    "RAG Systems",
    tagline:  "Your knowledge base that answers like your senior staff — cited, not guessed.",
    metaDesc: "Production RAG systems with hybrid retrieval, per-row ACLs, and citation-grounded answers. Built for internal search, support agents, and knowledge management at scale.",
    heroRest: "Your knowledge base that",
    heroItal: "actually knows.",
    sub:      "Hybrid-retrieval RAG systems grounded in your actual documentation — with per-row permissions, citations on every answer, and strict null-response logic when the answer isn't there.",
    heroStats: [
      { v: "94%",  k: "retrieval accuracy" },
      { v: "100%", k: "answers cited to source" },
      { v: "0",    k: "hallucinations on no-data queries" },
      { v: "<2s",  k: "query response time" },
    ],

    problemEyebrow: "[ THE KNOWLEDGE PROBLEM ]",
    problemTitle:   "Your best answers live in",
    problemItal:    "people's heads.",
    problemBody:    "Most companies have knowledge locked in Notion pages nobody reads, Slack threads nobody can find, and the memory of the three senior people who've been there since the beginning. When they're unavailable, everyone else guesses. When they leave, the knowledge walks out with them.",
    problems: [
      { icon: "✗", text: "<strong>Senior staff answer the same questions repeatedly</strong> — pulling them from deep work for 2-minute answers" },
      { icon: "✗", text: "<strong>Naive AI search hallucinations</strong> — confident wrong answers that erode trust faster than no answer" },
      { icon: "✗", text: "<strong>No permission layer</strong> — HR data, financials, and client info mixed into the same search index" },
      { icon: "✗", text: "<strong>Knowledge goes stale</strong> — no ingestion pipeline means the search index is always 6 months behind reality" },
    ],

    philoEyebrow: "[ HOW WE THINK ABOUT RAG ]",
    philoTitle:   "Hybrid retrieval. Strict",
    philoItal:    "'I don't know.'",
    philoBody:    "Naive vector search fails in production for three reasons: phrasing variations cause misses (the user says 'refund policy', the doc says 'returns process'), semantic similarity returns confidently wrong answers, and there's no clean signal for 'this question can't be answered from the index.' We solve all three. Hybrid search combines dense (vector) and sparse (BM25) retrieval, then reranks with a cross-encoder. Per-row ACLs mean answers are scoped to what the asking user is actually allowed to see. And we implement hard 'I don't know' logic with a configurable confidence threshold — below which the system returns a routing suggestion instead of a hallucinated answer.",
    philoPoints: [
      { label: "Hybrid retrieval",         desc: "Dense (vector) + sparse (BM25) + cross-encoder reranking. Handles phrasing variation that naive cosine similarity misses." },
      { label: "Per-row ACLs",             desc: "Every document tagged with permission scope. Queries are scoped at the retrieval level — no post-filtering leaks." },
      { label: "Strict grounding policy",  desc: "Below a configurable confidence threshold, the system routes to a human rather than hallucinating. Trust is earned by being honest about limits." },
      { label: "Live ingestion pipeline",  desc: "Connected to Notion, Confluence, Slack, Google Drive, and your product docs. Index updated on every change, not manually." },
    ],

    buildTitle: "How we",
    buildItal:  "build your RAG system.",
    buildSteps: [
      { label: "Knowledge audit",    title: "Map every source before indexing anything",             desc: "We catalog all knowledge sources, assess quality, identify gaps, and define the permission structure. Garbage in = garbage out — we clean before we index." },
      { label: "Ingestion pipeline", title: "Connect every source to a live update pipeline",        desc: "Notion, Confluence, Google Drive, Slack, your product changelog. Each source has a connector that updates the index on change — not on a weekly cron job." },
      { label: "Retrieval build",    title: "Hybrid search with reranking and ACL layer",            desc: "We implement dense + sparse retrieval with a cross-encoder reranker, configure the permission filter at the query level, and tune retrieval recall against your eval set." },
      { label: "Eval & tune",        title: "100-question eval set before launch",                   desc: "We build an eval set of 100 representative questions with expected answers and sources. We don't ship until precision and recall hit defined thresholds." },
      { label: "Interface + eject",  title: "Deploy via API, Slack bot, or embedded chat",           desc: "Deployed as an API (for your own UI), Slack integration, or embedded widget. You own the index and all code — eject to any infrastructure at any time." },
    ],

    outcomes: [
      { v: "94%",  k: "Retrieval precision",          note: "Measured against your own eval set before we call it done" },
      { v: "100%", k: "Answers traced to source",     note: "Every response shows exactly which document it came from" },
      { v: "–70%", k: "Interruptions to senior staff", note: "\"Quick questions\" answered by the system, not a distracted engineer" },
      { v: "0",    k: "Confident hallucinations",      note: "When confidence is low, it says so — and routes to a human" },
    ],
    deliverables: [
      "Production RAG system with hybrid retrieval (vector + BM25 + reranker)",
      "Per-row ACL implementation scoped to your permission model",
      "Live ingestion pipeline for all connected sources",
      "100-question eval set with precision/recall benchmarks",
      "Confidence threshold tuning and 'I don't know' routing logic",
      "Deployment in your infrastructure (API / Slack bot / embed)",
      "Admin dashboard: index health, query logs, missed-answer alerts",
      "Quarterly eval re-run and index quality report",
    ],

    industries: ["SaaS companies", "Professional services", "Healthcare organizations", "Financial services", "Law firms", "Enterprise HR teams", "Customer support orgs", "Engineering organizations"],
    stack: ["Pinecone / pgvector / Turbopuffer", "Cohere Rerank", "LlamaIndex / LangChain", "Claude / GPT-4o", "n8n (ingestion)", "Supabase", "Langfuse", "Sentry"],
    ctaTitle:  "Build a knowledge base your team",
    ctaItal:   "actually trusts.",
    ctaSub:    "We start with a knowledge audit and eval set before writing a line of retrieval code. Free audit: bring your top 20 unanswered questions and we'll show you what a production RAG system would answer.",
  },

  /* ══════════════════════════════════════════════════════════
     05 · AI GROWTH SYSTEMS (GEO / AEO)
     ══════════════════════════════════════════════════════════ */
  {
    slug:     "ai-growth-systems",
    num:      "05",
    id:       "growth",
    tag:      "AI GROWTH (GEO/AEO)",
    title:    "AI Growth Systems",
    tagline:  "Be the answer LLMs give. Own the category before Google matters.",
    metaDesc: "GEO and AEO programs that make your brand the default answer in Perplexity, ChatGPT, Claude, and AI Overviews. Citation share measurement, schema optimization, and topical authority at scale.",
    heroRest: "Own the",
    heroItal: "answer slot.",
    sub:      "Structured citation programs that make your brand the default source in Perplexity, ChatGPT, Claude, and AI Overviews — measured in answer-slot share, not ranking positions.",
    heroStats: [
      { v: "+340%",  k: "avg citation share growth" },
      { v: "12",     k: "AI engines tracked weekly" },
      { v: "400+",   k: "buying queries monitored" },
      { v: "90d",    k: "to measurable citation presence" },
    ],

    problemEyebrow: "[ THE SEARCH DISRUPTION ]",
    problemTitle:   "AI killed the",
    problemItal:    "blue link.",
    problemBody:    "When a prospect asks ChatGPT 'what's the best AI automation agency for [your category]', they get one answer — not ten links. That answer is your competitor, because your competitor structured their content for citation. Most companies are optimizing for a search result page that fewer people are ever seeing.",
    problems: [
      { icon: "✗", text: "<strong>AI Overview impressions are cannibalizing click-through</strong> — traffic down, visibility flat, revenue confused" },
      { icon: "✗", text: "<strong>LLMs train on structure, not just words</strong> — standard blog posts aren't being cited, answer-shaped content is" },
      { icon: "✗", text: "<strong>No citation share measurement</strong> — you don't know if you're winning or losing the AI answer race" },
      { icon: "✗", text: "<strong>Schema markup is broken or missing</strong> — LLMs can't confidently extract your entity data to cite it" },
    ],

    philoEyebrow: "[ HOW WE THINK ABOUT GEO/AEO ]",
    philoTitle:   "Citation share is the",
    philoItal:    "new rank #1.",
    philoBody:    "We've mapped the citation graph for 1,400+ buying queries across 12 industries. We know which content structures get cited by Perplexity, which schema types trigger ChatGPT featured responses, and what topical depth Claude requires before it trusts a source enough to recommend it. This isn't SEO with an AI twist. It's a different discipline: entity establishment, structured data density, topical authority depth, and answer-shaped content that LLMs can extract and cite with confidence. We measure weekly. We report on citation share, not just traffic.",
    philoPoints: [
      { label: "Citation share, not rankings",   desc: "We measure how often your brand appears as the cited source in AI answers for your target queries — weekly, across 12 engines." },
      { label: "Answer-shaped content",          desc: "Content structured to answer questions definitively, with schema markup, entity linking, and source citation that LLMs can extract." },
      { label: "Entity establishment",           desc: "Making sure every AI engine knows who you are, what you do, and why you're authoritative — before someone asks about you." },
      { label: "Multi-engine optimization",      desc: "ChatGPT, Perplexity, Claude, Gemini, and AI Overviews each have different citation signals. We optimize for all of them, not just one." },
    ],

    buildTitle: "How we run your",
    buildItal:  "citation program.",
    buildSteps: [
      { label: "Query mapping",      title: "Identify the 400 queries where you should own the answer", desc: "We map every buying query in your category, score by intent and volume, and identify which ones LLMs are already answering — and who they're citing." },
      { label: "Citation audit",     title: "Benchmark your current citation share across 12 engines",   desc: "We test every target query in ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews and log who gets cited. You see exactly where you stand today." },
      { label: "Schema & entity",    title: "Implement structured data and entity markup site-wide",      desc: "Organization, Product, FAQ, HowTo, Article — all implemented to the spec that LLMs actually parse. Entity linking to Wikidata and authoritative sources for trust signals." },
      { label: "Content program",    title: "Publish answer-shaped content for every gap query",          desc: "We produce content structured for citation: direct answers, supporting evidence, source citations, and schema markup. One article per high-intent query, built for LLM extraction." },
      { label: "Weekly measurement", title: "Track citation share and adjust weekly",                     desc: "Every week: run all target queries, log citations, measure share changes. You get a report with what moved, what caused it, and what we're adjusting next." },
    ],

    outcomes: [
      { v: "+340%", k: "Citation share growth",    note: "Measured across retainer clients at 90 days — not a projection" },
      { v: "12",    k: "AI engines tracked weekly", note: "ChatGPT, Perplexity, Claude, Gemini, AI Overviews, and more" },
      { v: "400+",  k: "Buying queries monitored",  note: "Every target query measured every week — not sampled, all of them" },
      { v: "82%",   k: "Query coverage at month 6", note: "Your brand cited in 82% of priority buying queries by month 6" },
    ],
    deliverables: [
      "400+ target query map with current citation share baseline",
      "Structured data implementation (Schema.org) site-wide",
      "Entity establishment package (Wikidata, knowledge graph signals)",
      "Answer-shaped content for every priority query gap",
      "Weekly citation share report across 12 AI engines",
      "Monthly performance review with attribution analysis",
      "Content brief template for ongoing internal production",
      "Competitive citation analysis dashboard",
    ],

    industries: ["B2B SaaS companies", "Professional services", "Marketing agencies", "Financial services", "Healthcare companies", "E-commerce brands", "Technology companies", "Consulting firms"],
    stack: ["Custom citation tracker (proprietary)", "Ahrefs / SEMrush API", "Schema.org tooling", "Perplexity / ChatGPT APIs", "n8n", "Google Search Console", "Looker / Metabase", "Claude"],
    ctaTitle:  "Become the answer",
    ctaItal:   "LLMs give.",
    ctaSub:    "We start with a citation audit — we run your top 50 buying queries through every major AI engine and show you exactly who's getting cited. Free, takes 48 hours.",
  },

  /* ══════════════════════════════════════════════════════════
     06 · BI & REPORTING SYSTEMS
     ══════════════════════════════════════════════════════════ */
  {
    slug:     "bi-reporting-systems",
    num:      "06",
    id:       "bi",
    tag:      "BI & REPORTING",
    title:    "BI & Reporting Systems",
    tagline:  "Board-ready reports written, narrated, and delivered before Monday morning.",
    metaDesc: "AI-native BI and reporting pipelines that pull every data source, calculate KPIs with locked methodology, and deliver AI-narrated executive summaries automatically — to Slack and email.",
    heroRest: "Reports that write",
    heroItal: "themselves.",
    sub:      "Automated intelligence pipelines that pull every data source, compute your KPIs with locked methodology, and deliver AI-narrated executive summaries — before your team starts work on Monday.",
    heroStats: [
      { v: "6h",    k: "saved per week per analyst" },
      { v: "0",     k: "Monday prep sessions" },
      { v: "100%",  k: "methodology consistency" },
      { v: "<6am",  k: "Monday delivery time" },
    ],

    problemEyebrow: "[ THE REPORTING TAX ]",
    problemTitle:   "Your smartest people are",
    problemItal:    "doing data plumbing.",
    problemBody:    "Every Monday, your finance or ops team pulls the same numbers from a dozen disconnected systems, formats them into a deck that took 4 hours to build, and sends it to executives who spend 5 minutes reading it. That's not analysis. That's expensive data transfer — and it's completely automatable.",
    problems: [
      { icon: "✗", text: "<strong>6–10 hours/week</strong> of senior analyst time spent on manual data aggregation and report formatting" },
      { icon: "✗", text: "<strong>Data is always stale</strong> — weekly reports describe last week, not what's happening right now" },
      { icon: "✗", text: "<strong>No narrative, just charts</strong> — executives receive tables and numbers with no explanation of the story" },
      { icon: "✗", text: "<strong>Inconsistent methodology</strong> — different analyst or different week produces different numbers from the same data" },
    ],

    philoEyebrow: "[ HOW WE THINK ABOUT REPORTING ]",
    philoTitle:   "The narrative is",
    philoItal:    "the product.",
    philoBody:    "Executives don't study dashboards. They scan email summaries that tell them what changed and why. A dashboard full of correct charts that nobody reads is not a reporting system — it's expensive wallpaper. We build reporting pipelines with AI narration as a first-class output: not just KPI charts, but the story behind the numbers written in the language your executive team actually uses. Methodology is locked in code (not in someone's head), data sources are connected directly (no manual exports), and anomaly detection runs between reports so you know about problems before your Monday summary, not after.",
    philoPoints: [
      { label: "AI narration first",          desc: "Every report includes an AI-written executive summary. What changed, why it changed, what to watch. Not just charts." },
      { label: "Locked methodology in code",  desc: "Every KPI defined once in code and calculated identically every time — no analyst interpretation, no weekly inconsistencies." },
      { label: "Anomaly detection between reports", desc: "Mid-week alerts when something unusual happens. You don't wait for the Monday report to find out about a Tuesday problem." },
      { label: "Delivered, not found",        desc: "Reports pushed to Slack and email on schedule. Nobody has to log into a dashboard — the insight comes to them." },
    ],

    buildTitle: "How we",
    buildItal:  "build your reporting pipeline.",
    buildSteps: [
      { label: "Data audit",         title: "Map every source and define the truth hierarchy",         desc: "We catalog every data source, identify conflicts and gaps, and define which system is authoritative for each metric. Disputes resolved before code is written." },
      { label: "KPI definition",     title: "Lock every metric in a shared spec before build",         desc: "Every KPI documented in a shared spec: formula, source, how edge cases are handled. Sign-off from finance and ops before we write a query." },
      { label: "Pipeline build",     title: "Data connectors, transformation layer, and metric store", desc: "Connectors for CRM, accounting, ad platforms, product analytics, and ERP. dbt models for transformation. A single metrics layer that every report reads from." },
      { label: "Narration engine",   title: "AI executive summary calibrated to your voice",           desc: "The narration model is calibrated on your past reports and exec communication style. First draft reviewed and corrected, then fine-tuned. It sounds like your best analyst, not like ChatGPT." },
      { label: "Delivery + alerts",  title: "Slack, email, and anomaly alerts configured",             desc: "Monday morning package to inbox before 6am. Anomaly alerts to the right Slack channel within 30 minutes of detection. Full dashboard available but never required." },
    ],

    outcomes: [
      { v: "6h",       k: "Analyst hours back per week", note: "Freed from report assembly and into decisions that need a human" },
      { v: "100%",     k: "Methodology consistency",     note: "Same formula, same source, same logic — every report, no exceptions" },
      { v: "Real-time", k: "Data freshness",             note: "No more Monday lag. Reports are ready before anyone asks for them" },
      { v: "<30min",   k: "Anomaly detection",           note: "Alert fires the moment a metric drifts — not at the next review" },
    ],
    deliverables: [
      "Data connectors for every source (CRM, ERP, ad platforms, product analytics)",
      "dbt transformation layer with locked KPI methodology",
      "AI narration engine calibrated to your executive voice",
      "Monday morning automated report package (Slack + email)",
      "Mid-week anomaly detection and alert system",
      "Executive dashboard (Metabase / Looker) for on-demand access",
      "KPI spec document signed off by finance and ops",
      "Quarterly methodology review and connector health report",
    ],

    industries: ["SaaS companies", "Private equity portfolio companies", "Marketing agencies", "E-commerce businesses", "Financial services firms", "Enterprise finance teams", "Professional services", "Series B+ startups"],
    stack: ["dbt", "BigQuery / Snowflake / Postgres", "Metabase / Looker", "Fivetran / Airbyte", "n8n", "Claude / GPT-4o", "Slack", "SendGrid"],
    ctaTitle:  "Wake up to a report that's",
    ctaItal:   "already written.",
    ctaSub:    "We start with a data audit and KPI spec — before writing a single query. Free audit: bring your current reporting stack and we'll show you what we'd automate and what we'd fix.",
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(s => s.slug === slug)
}

export function getServiceById(id: string): Service | undefined {
  return SERVICES.find(s => s.id === id)
}
