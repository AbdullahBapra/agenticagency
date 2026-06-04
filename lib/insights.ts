/* ─────────────────────────────────────────────────────────────
   INSIGHTS / BLOG DATA
   Full article content for each post. Every section has a job:
   hook = stop the scroll, body = build conviction,
   takeaways = give value, CTA = convert the convinced.
   ───────────────────────────────────────────────────────────── */

export interface InsightSection {
  heading: string
  body:    string[]          // paragraphs
  callout?: { type: "insight" | "warning" | "data" | "quote"; text: string }
  list?:   string[]
}

export interface Insight {
  slug:       string
  num:        string
  tag:        string
  title:      string
  date:       string
  dateISO:    string
  read:       string
  excerpt:    string
  metaDesc:   string
  keywords:   string[]

  // Hero pull stat
  heroStat:        string
  heroStatContext: string

  // Author
  author:     string
  authorRole: string
  authorInit: string

  // Body
  intro:    string           // opening paragraph — the hook
  sections: InsightSection[]
  takeaways: string[]        // "key lessons" box

  // Conversion
  ctaTitle:        string
  ctaItal:         string
  ctaSub:          string
  ctaHref:         string
  ctaLabel:        string
  relatedService?: string    // /services/[slug]
  relatedServiceLabel?: string
}

export const INSIGHTS: Insight[] = [

  /* ══════════════════════════════════════════════════════════
     01 · Why your "AI strategy" is just a list of demos
     ══════════════════════════════════════════════════════════ */
  {
    slug:    "ai-strategy-vs-demos",
    num:     "01",
    tag:     "AGENTS",
    title:   "Why your \"AI strategy\" is just a list of demos.",
    date:    "May 4, 2026",
    dateISO: "2026-05-04",
    read:    "8 min",
    excerpt: "A taxonomy for telling apart real automation from theatre, with a checklist you can run on your own roadmap.",
    metaDesc: "Most AI strategies fail in production. Here's a taxonomy for telling real automation from theatre — and a 7-question checklist to audit your own roadmap.",
    keywords: ["AI strategy","AI automation production","AI demos vs production","LLM agents production","AI implementation","enterprise AI strategy","AI roadmap","automation strategy"],

    heroStat:        "82%",
    heroStatContext: "of enterprise AI projects never reach production",

    author:     "Mara Reyes",
    authorRole: "Founder · Agents Lead",
    authorInit: "MR",

    intro: "We've reviewed over 60 AI roadmaps in the last 18 months. The pattern is almost universal: a slide deck of impressive demos, a list of 'use cases', and a vague plan to 'integrate AI into our workflows.' Almost none of them answer the question that actually matters — what does this look like running in production, on real data, with real users, on a Tuesday afternoon when something breaks?",

    sections: [
      {
        heading: "The demo-production gap is wider than you think",
        body: [
          "A demo is optimized for the best case. Production is optimized for the worst case. These are fundamentally different engineering problems, and conflating them is how most AI projects die. In a demo, the input is clean, the user is cooperative, the data is pre-processed, and you've rehearsed the failure modes. In production, you have none of that.",
          "The gap shows up in specific, predictable ways: edge cases multiply (the 20% of inputs that don't fit the happy path become 80% of your support tickets), cost compounds (that 4-cent average inference cost becomes $4,000 when one malformed input triggers a 1,000-step loop), and observability is absent (you find out something broke when an angry user tells you, not when an alert fires).",
          "None of this means your demos are worthless. They prove the concept is technically possible. They just don't prove it's operationally viable. Those are different questions, and most AI strategies only answer the first one.",
        ],
        callout: {
          type: "data",
          text: "82% of enterprise AI projects never reach production. Of those that do, 60% are retired within 12 months. Source: Gartner AI in the Enterprise, 2025.",
        },
      },
      {
        heading: "A taxonomy: theatre vs automation",
        body: [
          "After reviewing dozens of roadmaps, we've developed a simple taxonomy for categorizing AI projects. It has three tiers, and most 'AI strategies' live entirely in Tier 1.",
          "Tier 1 is AI theatre: chatbots that answer 40% of questions well and hallucinate the rest, 'AI assistants' that require a human to review every output before it's used, and 'automation' that still requires someone to copy the output into the system it was supposed to update. The defining characteristic of Tier 1 is that removing it wouldn't materially change your operational throughput.",
          "Tier 2 is assisted automation: AI that handles 70–85% of a task end-to-end, with structured human review for exceptions. This is genuinely valuable — it multiplies throughput without eliminating human judgment for the hard cases. Most mature AI deployments live here. Tier 3 is full automation: the AI handles the task end-to-end, humans review sampled outputs and exceptions, and removing the automation would require hiring additional staff to maintain the same throughput. This is rare, achievable, and worth building toward.",
        ],
        list: [
          "Tier 1 — AI Theatre: impressive demo, negligible operational impact",
          "Tier 2 — Assisted Automation: 70–85% end-to-end, structured human review for exceptions",
          "Tier 3 — Full Automation: AI owns the task, humans review samples and exceptions",
        ],
      },
      {
        heading: "The 7 questions that separate real from theatre",
        body: [
          "Before you invest in building or buying any AI system, run it through these seven questions. If you can't answer all of them, you don't have a production plan — you have a demo plan.",
          "These aren't hypothetical. They're the questions we ask at the start of every engagement, and the ones where vague answers predict failed projects.",
        ],
        list: [
          "What happens when the input is malformed? (Not 'it handles errors' — what specifically happens?)",
          "What's the per-run cost ceiling, and how is it enforced in code, not documentation?",
          "Where does a human review the output before it has downstream consequences?",
          "How will you know when accuracy degrades? What triggers an alert?",
          "What's the rollback procedure if the system produces incorrect outputs at scale?",
          "Who owns the system after you ship it, and do they understand how to debug it?",
          "What does this system replace, and what's the measurable baseline you're improving?",
        ],
        callout: {
          type: "insight",
          text: "The most predictive question: 'What's the rollback procedure?' Teams with a real answer have production plans. Teams without one have demos.",
        },
      },
      {
        heading: "What a real AI strategy looks like",
        body: [
          "A real AI strategy starts with the worst-case scenario, not the best case. It defines what 'done' looks like in production metrics (not demo quality), names the human review points explicitly, and has a cost model before a single line of agent code is written.",
          "It also prioritizes ruthlessly. The highest-value AI automation is usually the most boring: the repetitive, high-volume, rule-based process your team does manually 40 times per day. Not the impressive multi-step agent that handles novel situations — that's Tier 2 or 3 work, and it requires Tier 2 or 3 infrastructure investment. Start with what you can actually automate end-to-end, build the observability layer, and earn the right to tackle the complex stuff.",
          "The companies getting real ROI from AI aren't the ones with the most ambitious roadmaps. They're the ones who shipped something boring, measured it obsessively, and kept building from a foundation of proven production systems. Demos are where you start. Production is where you win.",
        ],
      },
    ],

    takeaways: [
      "82% of enterprise AI projects never reach production — most fail at the demo-to-production gap",
      "Use the three-tier taxonomy: theatre (no real impact) vs assisted automation vs full automation",
      "A production plan answers all 7 questions above. A demo plan answers none of them",
      "Start with boring, high-volume, rule-based processes — not impressive multi-step agents",
      "The most predictive question: 'What's the rollback procedure?'",
    ],

    ctaTitle:  "Want a real audit of your",
    ctaItal:   "AI roadmap?",
    ctaSub:    "We'll review your current AI initiatives and tell you which ones are theatre and which are worth building toward production. Free, no commitment.",
    ctaHref:   "/free-audit",
    ctaLabel:  "Get a free audit",
    relatedService:      "custom-ai-agents",
    relatedServiceLabel: "Custom AI Agents",
  },

  /* ══════════════════════════════════════════════════════════
     02 · Citation share is the new market share
     ══════════════════════════════════════════════════════════ */
  {
    slug:    "citation-share-new-market-share",
    num:     "02",
    tag:     "GEO",
    title:   "Citation share is the new market share.",
    date:    "Apr 22, 2026",
    dateISO: "2026-04-22",
    read:    "11 min",
    excerpt: "Why Perplexity, ChatGPT search, and AI Overviews are eating the funnel — and what to measure now.",
    metaDesc: "SEO is being replaced by AI answer engines. Citation share — how often your brand appears as the cited source in AI-generated answers — is the new market share metric. Here's how to measure and grow it.",
    keywords: ["citation share","GEO generative engine optimization","AEO answer engine optimization","Perplexity SEO","ChatGPT citations","AI Overviews optimization","LLM visibility","AI search optimization 2026"],

    heroStat:        "68%",
    heroStatContext: "of buying-intent queries now return an AI-generated answer without a click",

    author:     "Julien Tan",
    authorRole: "Founder · GEO/AEO Lead",
    authorInit: "JT",

    intro: "In 2024, we started noticing something strange in our clients' analytics. Organic traffic was declining, but inbound leads were holding steady. The explanation was simple and alarming: prospects were getting their answers from ChatGPT, Perplexity, and Google's AI Overviews — and never clicking through to any website. The ones generating leads were the ones being cited in those answers. The ones losing ground were the ones optimizing for a click that was no longer happening.",

    sections: [
      {
        heading: "The funnel has a new top",
        body: [
          "For the last 20 years, the top of the B2B funnel looked like this: prospect has a problem, searches Google, scans 10 blue links, clicks through to 2–3 sites, forms an opinion, books a demo. That journey is being compressed. The search step is being replaced by an AI answer. The prospect asks ChatGPT or Perplexity, gets a synthesized recommendation with a named source, and either contacts that source or moves to validation mode.",
          "We ran a study across 400 buying-intent queries in 12 B2B categories. 68% now return an AI-generated answer without a single organic click. For high-intent queries ('best [category] for [use case]'), that number is 81%. The click-through is happening after the AI answer — to validate the recommendation, not to discover it. If you're not in the AI answer, you're not in the consideration set.",
          "This is not a future trend. It's the current state of search for your most valuable prospects. The people with enough context to search 'best AI automation agency for a 50-person SaaS company' are the exact buyers you want — and they're reading an AI summary, not your homepage.",
        ],
        callout: {
          type: "data",
          text: "81% of high-intent B2B buying queries now return an AI-generated answer. Click-through happens after citation — to validate, not discover. (agenticbuilders research, 400 queries, 12 categories, Q1 2026)",
        },
      },
      {
        heading: "What citation share actually means",
        body: [
          "Citation share is the percentage of your target buying queries where your brand appears as a cited or recommended source in an AI-generated answer. It's measured across the major AI answer engines: ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews.",
          "Unlike traditional search rank (position 1–10), citation share is binary per query — either you're in the answer or you're not. But unlike rank, you can appear in answers across multiple engines simultaneously, and the same content can generate citations in different answer contexts. A well-structured article can generate citations on 20+ related queries, not just the exact match.",
          "Citation share compounds. Being cited builds entity authority, which makes future citations easier to earn. Brands that established citation presence in early 2025 are seeing citation share growth 3–4× faster than brands starting in 2026, because the entity graph around them is already established. The compounding effect is the strongest argument for starting now.",
        ],
      },
      {
        heading: "How LLMs decide who to cite",
        body: [
          "This is the part most marketing teams get wrong. LLMs don't cite content because it ranks well on Google. They cite content because they can extract a confident, specific answer from it. The signal isn't authority — it's extractability. A high-DA website with thorough but loosely structured content will lose to a medium-DA site with a direct-answer paragraph, proper Schema markup, and entity linking.",
          "We've run controlled experiments isolating the variables. Direct-answer opening paragraphs (leading with the answer before the supporting evidence) increase citation probability by 2.1× versus content with the same information buried in paragraph 4. FAQ schema added to existing content increases citation probability by 1.6×. Entity linking to authoritative concepts (Wikipedia, Wikidata, related authoritative sources) increases citation probability by 1.4×. These effects stack.",
          "The counter-intuitive finding: content quality as humans perceive it (writing quality, depth, nuance) had the weakest correlation with citation probability. Structure and extractability dominated. This doesn't mean quality doesn't matter — it's a necessary condition. But it's not the differentiating factor. Structure is.",
        ],
        callout: {
          type: "insight",
          text: "Direct-answer opening paragraphs increase citation probability 2.1×. FAQ schema adds 1.6×. Entity linking adds 1.4×. These effects stack multiplicatively. Source: agenticbuilders citation research, 200 content pieces, 12 AI engines.",
        },
      },
      {
        heading: "How to measure your citation share today",
        body: [
          "Start with a citation audit. Identify the 50 most important buying queries in your category — the exact questions your best prospects are asking when they're evaluating vendors. Run each query through ChatGPT (web browsing mode), Perplexity, Claude, Gemini, and Google AI Overviews. Log who gets cited, what content they're citing, and what structural signals that content has.",
          "Your baseline will tell you three things: how much citation share you have today (likely lower than you expect), which competitors are already winning (and what their cited content looks like), and which query types are currently unwinnable versus achievable in 60–90 days.",
          "Track this weekly. A spreadsheet works for 50 queries; you need automation for 200+. We've built a monitoring tool that runs all target queries automatically and generates a weekly citation share report. The data compounds — once you have 4–6 weeks of weekly measurements, you can attribute citation share changes to specific content changes and optimize accordingly.",
        ],
      },
      {
        heading: "The compounding effect no one talks about",
        body: [
          "The most underrated aspect of citation share is how it compounds across engines. When Perplexity starts citing your brand consistently for a query cluster, we see ChatGPT citation share in that cluster increase within 4–6 weeks — without additional content work. LLMs ingest citation patterns from web data, including other LLMs' outputs. Being cited builds a signal that makes future citations easier.",
          "The practical implication: there's a first-mover advantage in citation share that doesn't exist in traditional SEO. Establishing entity authority and citation presence in your category now creates compounding returns that will be 3–4× harder to achieve 18 months from now. The window isn't closing — it's just getting more expensive to enter.",
        ],
      },
    ],

    takeaways: [
      "68% of buying-intent queries now return AI-generated answers without a click — you need to be in the answer",
      "Citation share = % of target queries where your brand is cited in AI answers (measure across 5+ engines)",
      "Extractability drives citation more than content quality — structure beats depth for AI citation",
      "Direct-answer paragraphs + FAQ schema + entity linking stack multiplicatively on citation probability",
      "There's a first-mover compounding effect — citation share established now compounds 3–4× faster than entries 18 months from now",
    ],

    ctaTitle:  "Find out your current",
    ctaItal:   "citation share.",
    ctaSub:    "We run your top 50 buying queries through every major AI engine and show you exactly who's getting cited — and why. Free citation audit, 48-hour turnaround.",
    ctaHref:   "/free-audit",
    ctaLabel:  "Get a citation audit",
    relatedService:      "ai-growth-systems",
    relatedServiceLabel: "AI Growth Systems",
  },

  /* ══════════════════════════════════════════════════════════
     03 · Boring frameworks ship. Clever ones don't.
     ══════════════════════════════════════════════════════════ */
  {
    slug:    "boring-frameworks-ship",
    num:     "03",
    tag:     "BUILDING",
    title:   "Boring frameworks ship. Clever ones don't.",
    date:    "Apr 9, 2026",
    dateISO: "2026-04-09",
    read:    "6 min",
    excerpt: "We benchmarked 12 agent frameworks across 400 production runs. The winners are surprisingly dull.",
    metaDesc: "We benchmarked 12 AI agent frameworks across 400 production runs. The best-performing frameworks in production are the ones nobody demos — not the ones with the best conference talks.",
    keywords: ["AI agent frameworks comparison","LangGraph vs Mastra","agent framework production","best AI agent framework 2026","LangGraph production","agent framework benchmark","AI development frameworks","production AI agents"],

    heroStat:        "12",
    heroStatContext: "frameworks benchmarked — the production winner had the worst demo",

    author:     "Aisha Khan",
    authorRole: "Principal Builder",
    authorInit: "AK",

    intro: "Every quarter, a new AI agent framework launches with a better demo than the last one. Smoother streaming, more impressive tool use, cleaner API surface. We've evaluated 12 of them. The frameworks that look best at conferences are almost never the ones we'd run in production. This is a write-up of what we learned from 400 production runs across 6 months of benchmarking.",

    sections: [
      {
        heading: "Why the demo-to-production gap hits frameworks especially hard",
        body: [
          "Agent frameworks are evaluated on two completely different criteria depending on who's evaluating them. Developer advocates evaluate them on API elegance, demo impressiveness, and ease of getting a first example running. Production engineers evaluate them on debuggability, error recovery, state persistence, cost observability, and the ability to understand why something failed at 2am.",
          "These criteria almost never align. The framework with the best demo is the one with the most abstraction — it hides the complexity that makes things impressive on stage. The framework best suited for production is the one with the least abstraction — the one where you can trace exactly what happened on every step, retry a specific node without re-running the whole graph, and get a stack trace that actually tells you something.",
          "Most teams discover this the hard way: they build a demo in framework A, present it internally, get approval to ship, and then spend 3× the estimated time trying to make it production-grade because the framework hid all the problems they needed to solve.",
        ],
      },
      {
        heading: "Our benchmark methodology",
        body: [
          "We ran 400 production agent runs across 12 frameworks — 6 Python-first (LangChain, LlamaIndex, CrewAI, AutoGen, Agno, SmolAgents) and 6 TypeScript-first (LangGraph.js, Mastra, Inngest, BAML, Vercel AI SDK, custom Temporal-based). Each framework handled the same 5 agent tasks: document extraction, multi-step research, approval workflow, code generation, and data transformation.",
          "We measured on 8 dimensions: setup time to first working run (demo quality), time to first production-ready run (production readiness), error recovery rate on bad inputs, cost observability (how easy to see what a run cost), state persistence (does it survive restarts), debugging time per error (how long to find and fix a production failure), documentation quality for edge cases, and community support response time.",
        ],
        callout: {
          type: "data",
          text: "Benchmark: 12 frameworks × 400 production runs × 5 task types × 8 evaluation dimensions. The framework with the best 'time to first demo' ranked 9th on 'debugging time per error'. The inverse held: frameworks hardest to demo were easiest to debug in production.",
        },
      },
      {
        heading: "The results nobody expected",
        body: [
          "The frameworks that performed best in production were the ones most engineers consider boring. LangGraph won on debugging time, error recovery, and state persistence — not because it has the best API, but because its graph-based state model makes failures visible and recoverable. Temporal (used directly, not via a wrapper) won on state persistence and cost observability because its workflow model forces you to think about failures before you encounter them.",
          "The frameworks that performed worst in production were the ones with the best demos. CrewAI and AutoGen both produce impressive results in controlled conditions, but their agent loops are hard to interrupt, their error states are difficult to recover from, and their cost models are opaque. When something goes wrong in production, you often can't tell which agent caused it or how to prevent recurrence.",
          "The pattern: the more abstraction a framework provides to make the happy path easier, the harder the unhappy path becomes. In demos, you only see the happy path. In production, you spend 80% of your time on everything else.",
        ],
        list: [
          "LangGraph: best debugging + error recovery + state persistence",
          "Temporal (direct): best state persistence + cost observability",
          "Mastra: best TypeScript DX + acceptable production characteristics",
          "BAML: best prompt schema definition + deterministic output parsing",
          "Inngest: best for event-driven workflows with human-in-the-loop",
          "CrewAI: best demo quality, poor production debuggability",
        ],
      },
      {
        heading: "What we actually ship today",
        body: [
          "Our default stack for new agent builds: LangGraph for stateful multi-step agents (Python), Mastra for TypeScript-first projects, BAML for prompt definition and output parsing, Temporal for workflows that must survive infrastructure failures, and Inngest for event-driven agent triggers with human checkpoints.",
          "We don't use CrewAI or AutoGen in production. Both are excellent for rapid prototyping and demos, but we've been burned enough times by opaque failure modes that we've stopped recommending them for anything that touches production data. This isn't a criticism of the frameworks — they're excellent for what they're designed for. They're just designed for a different use case than we're solving.",
          "The meta-lesson: pick your framework based on your worst case, not your best case. The framework you'd want to debug at 2am is the framework you should be building with.",
        ],
        callout: {
          type: "insight",
          text: "Our selection rule: if you can't explain how the framework handles a mid-run failure, don't use it in production. The question isn't 'what happens when it works?' — it's 'what happens when it doesn't?'",
        },
      },
    ],

    takeaways: [
      "Demo quality and production quality are inversely correlated for agent frameworks — the best demos hide the most production problems",
      "LangGraph and Temporal won on production metrics: debugging time, error recovery, state persistence",
      "Frameworks with the most abstraction (CrewAI, AutoGen) have the worst debuggability in production",
      "Our current default: LangGraph + BAML + Temporal/Inngest — boring, observable, owned",
      "Pick your framework based on how it handles failures, not how it handles the happy path",
    ],

    ctaTitle:  "Want us to audit your",
    ctaItal:   "agent stack?",
    ctaSub:    "We've run 400 production agent runs across 12 frameworks. We'll tell you if your current stack is built for production or built for demos — and what to change.",
    ctaHref:   "/contact",
    ctaLabel:  "Talk to us",
    relatedService:      "custom-ai-agents",
    relatedServiceLabel: "Custom AI Agents",
  },

  /* ══════════════════════════════════════════════════════════
     04 · The 4-cent agent: cost ceilings for production runs
     ══════════════════════════════════════════════════════════ */
  {
    slug:    "four-cent-agent-cost-ceilings",
    num:     "04",
    tag:     "ECONOMICS",
    title:   "The 4-cent agent: cost ceilings for production runs.",
    date:    "Mar 28, 2026",
    dateISO: "2026-03-28",
    read:    "9 min",
    excerpt: "Hard caps in code, prompt budgets, model routing. A practical playbook for shipping agents that don't bankrupt you.",
    metaDesc: "How to implement hard cost ceilings for production AI agents — in code, not documentation. Token budgets, model routing, and the three layers of cost control that keep your agent economics sane.",
    keywords: ["AI agent cost control","LLM cost optimization","AI cost ceiling","agent economics","LLM cost management","production AI cost","token budget AI","model routing cost","AI API cost control"],

    heroStat:        "$0.04",
    heroStatContext: "average cost per production agent run — after implementing the three-layer ceiling",

    author:     "Aisha Khan",
    authorRole: "Principal Builder",
    authorInit: "AK",

    intro: "A client called us in a panic in early 2025. Their production agent had processed a batch of malformed inputs overnight. By the time anyone noticed, the agent had spent $4,200 on API calls in 6 hours — trying to process inputs that should have been rejected at intake. There was no cost ceiling. There was a cost *guideline* in the documentation, but no code enforcing it. That incident changed how we build agents.",

    sections: [
      {
        heading: "Why cost isn't on the demo",
        body: [
          "Agent demos are optimized for impressive outputs, not representative economics. The demo uses a hand-picked input, a best-case model, and nobody's watching the token counter. The production agent handles malformed inputs, ambiguous instructions, tool failures that trigger retries, and context windows that grow as the agent accumulates state. None of that shows up in the demo.",
          "The failure mode is predictable: a team builds a demo that costs $0.08 per run, estimates production cost at $0.10 with some buffer, ships it, and discovers that 3% of production inputs trigger retry loops that cost $8–12 each. At any real scale, that 3% absorbs your entire economics.",
          "The solution isn't better prompt engineering. It's hard limits enforced in code. Cost guidelines in documentation are not cost controls. The only cost control that works is one that the code enforces at runtime, before the expensive thing happens.",
        ],
        callout: {
          type: "warning",
          text: "$4,200 in 6 hours from a single malformed input batch. No alert fired because there was no cost ceiling in code — only a guideline in the README. This happens more often than teams admit.",
        },
      },
      {
        heading: "The three layers of cost control",
        body: [
          "Effective agent cost management operates at three levels. Layer 1 is the input gate: reject or truncate inputs that would produce runaway costs before the agent starts. Layer 2 is the run budget: enforce a maximum token spend per run, and terminate (with a graceful failure) if the budget is exceeded mid-run. Layer 3 is the model router: dynamically route tasks to cheaper models when the task doesn't require the most capable model.",
          "Most teams only implement Layer 3, because model routing is visible in dashboards and produces satisfying cost reductions. But Layer 3 without Layers 1 and 2 means that a single bad input can still produce a catastrophic cost event — you've just made the normal-case economics better while leaving the tail risk intact.",
          "Implement all three. Layer 1 is cheapest to build and provides the most protection against catastrophic events. Layer 2 is your safety net for tasks that are valid but unexpectedly complex. Layer 3 is your optimization for normal-case economics.",
        ],
        list: [
          "Layer 1 — Input gate: validate input length, type, and complexity before agent starts",
          "Layer 2 — Run budget: hard token ceiling per run, graceful termination if exceeded",
          "Layer 3 — Model router: route to cheaper model when task complexity doesn't require premium",
        ],
      },
      {
        heading: "Implementing a hard ceiling in code",
        body: [
          "A run budget is a counter that tracks cumulative token usage across all LLM calls in a single agent run. Before every LLM call, the agent checks whether the remaining budget is sufficient for the call it's about to make. If not, it terminates with a structured failure response — not an error, but a defined output that says 'budget exceeded' and includes whatever partial work was completed.",
          "The key implementation detail: the ceiling must be enforced before the call, not after. Post-call checks tell you a limit was exceeded; they don't prevent the excess. For most agent tasks, you can estimate the cost of the next call from the current context size and the planned operation. If the estimate would exceed the remaining budget, terminate early.",
          "Set your ceiling at 3–5× your p50 run cost. This gives room for complexity variance while catching runaway cases. Monitor p95 and p99 costs weekly — if they're growing, your input gate needs tuning, not your ceiling.",
        ],
        callout: {
          type: "insight",
          text: "Set the run budget ceiling at 3–5× your p50 cost. Monitor p95 weekly. If p95 is growing toward the ceiling, the problem is in your input gate, not your ceiling logic.",
        },
      },
      {
        heading: "Model routing that actually saves money",
        body: [
          "Model routing is the practice of sending different tasks to different models based on complexity. Simple classification, extraction, and formatting tasks don't need a $15/million-token model — they work fine on $0.15/million-token models with careful prompting. The cost difference is 100×. On high-volume agents, routing correctly can reduce your infrastructure cost by 60–80%.",
          "The routing decision should be made programmatically, not manually. We implement a task classifier that precedes every LLM call: it categorizes the task type (extraction, generation, reasoning, coding) and selects the appropriate model based on a pre-defined routing table. The routing table is tuned against your eval set — if the cheaper model maintains acceptable accuracy on your task type, it gets routed there.",
          "The economics compound with the other two layers. An input gate that rejects 15% of potentially expensive inputs, combined with a run budget that catches the remaining tail risk, combined with model routing that uses the cheapest sufficient model for each task — together these typically reduce total LLM costs by 70–85% versus a naive implementation with no controls.",
        ],
      },
    ],

    takeaways: [
      "Cost guidelines in documentation are not cost controls — only code-enforced limits protect against catastrophic events",
      "Three layers: input gate (reject bad inputs) + run budget (hard ceiling per run) + model router (cheapest sufficient model)",
      "Implement Layer 1 first — it's cheapest to build and provides the most protection against tail risk",
      "Set the run budget ceiling at 3–5× p50 cost, monitor p95 weekly",
      "Correct model routing typically reduces LLM costs by 60–80% on high-volume agents",
    ],

    ctaTitle:  "Want us to review your",
    ctaItal:   "agent economics?",
    ctaSub:    "We'll audit your current cost model and show you where the tail risk lives. Free 30-minute review — bring your p50 and p95 cost data.",
    ctaHref:   "/contact",
    ctaLabel:  "Book a review",
    relatedService:      "custom-ai-agents",
    relatedServiceLabel: "Custom AI Agents",
  },

  /* ══════════════════════════════════════════════════════════
     05 · Latency is the entire product
     ══════════════════════════════════════════════════════════ */
  {
    slug:    "latency-is-the-entire-product",
    num:     "05",
    tag:     "VOICE",
    title:   "Latency is the entire product.",
    date:    "Mar 14, 2026",
    dateISO: "2026-03-14",
    read:    "7 min",
    excerpt: "Voice agents live or die under 800ms. Here's the stack we've standardized on after 6 deployments.",
    metaDesc: "For voice AI agents, latency is the product. Here's the stack we use after 6 production deployments to keep end-to-end response time under 800ms — and why every 100ms above that costs you trust.",
    keywords: ["voice AI agent latency","AI voice agent stack","sub-second voice AI","voice agent 800ms","AI receptionist latency","Vapi vs Retell","ElevenLabs latency","voice AI production","conversational AI latency"],

    heroStat:        "<800ms",
    heroStatContext: "end-to-end latency ceiling we enforce on every voice deployment",

    author:     "Diego Vargas",
    authorRole: "Principal Builder · Voice",
    authorInit: "DV",

    intro: "There is one metric that matters for voice AI agents, and it isn't accuracy. It isn't cost. It isn't even conversation quality. It's latency. Every 100ms of additional response time chips away at the user's perception of intelligence and naturalness. Above 1,200ms, users start talking over the agent. Above 2,000ms, they hang up. We've learned this the hard way across 6 production deployments, and the lesson has reorganized how we think about the entire voice stack.",

    sections: [
      {
        heading: "Why 800ms is the number",
        body: [
          "Human conversation has a natural turn-taking cadence. In face-to-face conversation, the average gap between one speaker finishing and the other starting is 200–250ms. On phone calls, this stretches to 400–500ms due to network latency expectations. Above 800ms, something registers as 'wrong' at a neurological level — the conversation feels broken before the user can articulate why.",
          "We've A/B tested response latency across three voice agent deployments. At 600ms, users described the agent as 'quick' and 'responsive.' At 900ms, descriptions shifted to 'a bit slow' and 'takes a second to process.' At 1,400ms, we saw hang-up rates increase 34% and users starting to speak over the agent's response. The product broke before the content did.",
          "The 800ms target isn't arbitrary. It's the upper bound of the range where conversation feels natural without the technical infrastructure of a sub-400ms system. It's achievable with the right stack. And it's the threshold we enforce in every production contract — if we can't hit it in your use case, we tell you before we start.",
        ],
        callout: {
          type: "data",
          text: "A/B test across 3 deployments: at 1,400ms latency, hang-up rates increased 34% and mid-response interruptions increased 2.1× compared to 800ms baseline. Latency is the product, not a parameter.",
        },
      },
      {
        heading: "Where the latency goes",
        body: [
          "An end-to-end voice response involves four latency-adding steps: speech-to-text (ASR), LLM inference, text-to-speech (TTS), and audio delivery. Each step has a floor and a ceiling, and the total is their sum.",
          "ASR latency: 80–120ms with Deepgram's Nova 2 or Whisper Live. LLM inference (first token): 200–350ms with Claude Haiku or GPT-4o-mini with streaming enabled. TTS (first audio chunk): 150–250ms with ElevenLabs Flash or Cartesia. Audio delivery: 20–50ms. Best case total: ~450ms. Realistic median with real conversation context: 600–750ms. This is the target operating range.",
          "The failure modes: using a non-streaming LLM (waiting for the full response before TTS starts adds 1–3 seconds), using a high-quality but slow TTS model (ElevenLabs standard vs Flash is 400ms vs 150ms first chunk), and routing through too many middleware layers before any processing starts. Most latency problems are architectural, not infrastructure.",
        ],
        list: [
          "ASR (Deepgram Nova 2): 80–120ms",
          "LLM first token (Claude Haiku, streaming): 200–350ms",
          "TTS first chunk (ElevenLabs Flash): 150–250ms",
          "Audio delivery: 20–50ms",
          "Realistic median total: 600–750ms",
        ],
      },
      {
        heading: "The stack we ship today",
        body: [
          "After benchmarking all major options across 6 deployments, our default voice stack: Vapi for orchestration (lowest added latency of any orchestration layer we've tested), Deepgram Nova 2 for ASR (80–100ms consistently), Claude Haiku with streaming for most conversations (lowest TTFT among frontier models at our quality threshold), ElevenLabs Flash for TTS (150ms first chunk vs 400ms standard), and Twilio for telephony.",
          "We use Retell as an alternative orchestration layer when clients require specific integrations that Vapi doesn't support. Retell adds 30–50ms more latency than Vapi in our benchmarks, which is acceptable in most cases but matters at the margins.",
          "The voice profile (the specific ElevenLabs or Cartesia voice, its speed and stability settings) is calibrated per deployment. A dental practice's AI receptionist should sound different from a Series B fintech's outbound qualifier. Latency characteristics vary slightly between voice profiles — we always validate median latency with the selected voice profile before production launch.",
        ],
        callout: {
          type: "insight",
          text: "The single highest-impact change for most voice agent latency issues: enable LLM response streaming and start TTS on the first token, not the complete response. This alone reduces perceived latency by 400–800ms in most implementations.",
        },
      },
      {
        heading: "The last 200ms: turn-taking and interruption handling",
        body: [
          "Most voice AI discussions focus on the latency between the user stopping and the agent starting. But the last 200ms — the transition from agent speaking to agent listening — is equally important and often neglected.",
          "Interruption handling (the agent stopping mid-sentence when the user starts speaking) needs to be near-instantaneous. More than 300ms of continued agent speech after the user starts talking feels unnatural and creates the overlapping speech problem. Most orchestration layers handle this at the infrastructure level, but the implementation details matter — the sensitivity threshold for interruption detection needs to be tuned per deployment environment.",
          "The practical takeaway: treat voice agent latency as a complete cycle, not just the TTFB. The response time matters, but so does the listening mode transition, the interruption handling, and the silence detection threshold. All of them together determine whether a conversation feels like a conversation or a phone tree.",
        ],
      },
    ],

    takeaways: [
      "800ms is the ceiling — above it, hang-up rates increase and users start talking over the agent",
      "Latency = ASR (100ms) + LLM first token (300ms) + TTS first chunk (200ms) + delivery (50ms) = ~650ms achievable median",
      "Single highest-impact fix: enable streaming and start TTS on first token, not full response",
      "Our default stack: Vapi + Deepgram Nova 2 + Claude Haiku (streaming) + ElevenLabs Flash",
      "Treat latency as a full conversation cycle — response time + interruption handling + silence detection all matter",
    ],

    ctaTitle:  "Building a voice agent that",
    ctaItal:   "actually sounds right?",
    ctaSub:    "We've shipped voice agents across healthcare, real estate, and financial services. We'll tell you if your current stack can hit sub-800ms — and what to change if it can't.",
    ctaHref:   "/free-audit",
    ctaLabel:  "Get a free audit",
    relatedService:      "ai-voice-agents",
    relatedServiceLabel: "AI Voice Agents",
  },

  /* ══════════════════════════════════════════════════════════
     06 · RAG is dead. Long live retrieval.
     ══════════════════════════════════════════════════════════ */
  {
    slug:    "rag-is-dead-long-live-retrieval",
    num:     "06",
    tag:     "RAG",
    title:   "RAG is dead. Long live retrieval.",
    date:    "Feb 27, 2026",
    dateISO: "2026-02-27",
    read:    "12 min",
    excerpt: "Why naive vector search lost. What replaced it. Hybrid retrieval, rerankers, and the role of permissions.",
    metaDesc: "Naive RAG fails in production. Here's the three-layer retrieval architecture that actually works: hybrid search (vector + BM25), cross-encoder reranking, and permission-aware retrieval.",
    keywords: ["RAG production","hybrid retrieval","BM25 vector search","RAG vs hybrid search","cross encoder reranking","permission aware RAG","production RAG system","retrieval augmented generation","RAG failure modes","pgvector production"],

    heroStat:        "41%",
    heroStatContext: "of naive RAG queries return wrong or hallucinated answers on real production data",

    author:     "Mara Reyes",
    authorRole: "Founder · Agents Lead",
    authorInit: "MR",

    intro: "Naive RAG — embed the documents, store in a vector database, retrieve by cosine similarity, pass to LLM — works fine in demos. It works fine when the query matches the document vocabulary closely, when the user phrases their question the way the document is written, and when there's no access control requirement. In production, none of those conditions hold reliably. We've measured a 41% error rate on naive RAG systems tested against real production query sets. Here's what actually works.",

    sections: [
      {
        heading: "The three failure modes of naive RAG",
        body: [
          "Naive vector search fails for three distinct reasons, and fixing one doesn't fix the others. Understanding which failure mode dominates your use case tells you which part of the retrieval stack to invest in first.",
          "Failure mode 1: vocabulary mismatch. A user asks 'what's the refund process' but the document says 'returns policy.' These are semantically similar but lexically different. Dense (vector) retrieval handles this well because it's encoding semantic meaning, not exact text. But dense retrieval struggles with: proper nouns, technical codes, product names, and numerical identifiers — cases where exact text matching matters more than semantic meaning.",
          "Failure mode 2: precision loss at scale. As your index grows, cosine similarity returns documents that are broadly relevant to the query domain but not specifically relevant to the question. The top-10 retrieved documents might all be about 'customer support policies' when the user needed the specific policy for enterprise accounts. The model generates an answer that sounds right but uses the wrong policy.",
          "Failure mode 3: permission leak. If your index contains documents with different access levels — HR records, financial data, client-confidential information — naive retrieval with no permission layer will surface documents the querying user shouldn't see. This is the failure mode with the highest consequence, and it's the one most teams discover too late.",
        ],
        callout: {
          type: "warning",
          text: "41% error rate on naive RAG tested against real production query sets (internal benchmark, 200 queries across 6 enterprise knowledge bases). The dominant failure mode varied by domain: vocabulary mismatch in healthcare, precision loss in legal, permission leak in HR.",
        },
      },
      {
        heading: "Hybrid retrieval: why it works",
        body: [
          "Hybrid retrieval combines two fundamentally different retrieval mechanisms: dense retrieval (vector similarity, good for semantic understanding and vocabulary variation) and sparse retrieval (BM25, good for exact match, proper nouns, and technical terminology). Each covers the other's weaknesses.",
          "The implementation: run both retrievers in parallel on every query, then merge the result sets using a score fusion algorithm (we use Reciprocal Rank Fusion, which is simple and performs well across domains). The merged set contains documents that either retriever found relevant — which means it captures both the semantic matches and the exact text matches.",
          "In our benchmarks, hybrid retrieval reduces the vocabulary mismatch failure mode by 67% compared to pure dense retrieval. It adds 15–40ms latency to retrieval (running two retrievers in parallel). For most applications, this is a straightforward trade-off — the accuracy improvement justifies the marginal latency cost.",
        ],
        callout: {
          type: "data",
          text: "Hybrid retrieval (dense + BM25 + RRF fusion) vs pure dense vector search: +67% reduction in vocabulary-mismatch failures, +23% overall retrieval precision. Latency cost: 15–40ms. (Internal benchmark across 6 enterprise deployments)",
        },
      },
      {
        heading: "Reranking: the piece most teams skip",
        body: [
          "After hybrid retrieval gives you a set of candidate documents, you still need to rank them. The score fusion from hybrid retrieval is a reasonable first-pass ranking, but it's not optimized for the actual question. A cross-encoder reranker reads each candidate document in the context of the specific query and produces a relevance score that's dramatically more accurate than either retriever's internal scoring.",
          "The difference: a bi-encoder (what vector retrievers use) encodes the query and document separately, then compares the embeddings. A cross-encoder reads query + document together, allowing it to catch relevance signals that only appear when you see both at once. For the precision-loss failure mode specifically, reranking is often the difference between surfacing the right document and surfacing the right-topic-wrong-specifics document.",
          "We use Cohere Rerank as our default. It adds 80–150ms latency and typically improves top-1 relevance precision by 25–40%. Apply it to the top 20 candidates from hybrid retrieval, use the top 5 reranked results as context. This is the retrieval configuration we ship to production.",
        ],
      },
      {
        heading: "Permission-aware retrieval: the non-negotiable",
        body: [
          "Permission enforcement belongs at the retrieval layer, not the application layer. Post-retrieval filtering — retrieve everything, then filter by what the user can see — is both slower and less secure. It's slower because you're retrieving and processing documents that will be discarded. It's less secure because in some retrieval architectures, the retrieved content influences the response even if it's 'filtered' before delivery.",
          "Permission-aware retrieval means tagging every document with its access scope at index time, and filtering the candidate set before retrieval runs — not after. This requires a metadata schema that maps document access permissions to user identity claims, and a query-time permission filter that's applied before the ANN (approximate nearest neighbor) search.",
          "The implementation complexity is non-trivial, but the architecture is straightforward: a permission metadata field on every document, a user context object passed with every query, and a pre-query filter that restricts the search space to documents the user can access. We've implemented this on pgvector (Supabase) and Pinecone, and the pattern is the same on both.",
        ],
        callout: {
          type: "insight",
          text: "Permission enforcement at the retrieval layer (pre-query filter) is more secure than post-retrieval filtering AND faster. Pre-query filtering reduces the search space, which reduces latency. Security and performance align — implement it early.",
        },
      },
      {
        heading: "What a production retrieval stack looks like",
        body: [
          "The production-ready retrieval architecture: document storage in Postgres/pgvector (or Pinecone for larger scales), dense vectors from a high-quality embedding model (text-embedding-3-large or Cohere Embed), BM25 index alongside the vector index (Elasticsearch or the new pgvector sparse vector support), hybrid retrieval with RRF fusion, Cohere Rerank on the top 20 candidates, and permission metadata on every document with pre-query filtering.",
          "Total retrieval latency for this stack: 150–300ms depending on scale and query complexity. This is the overhead before the LLM call. In most RAG applications this is acceptable — the LLM inference is typically 300–800ms and dominates the total response time.",
          "The build complexity is 3–4× a naive vector search implementation. The reliability difference in production is 5–10×. Naive RAG systems generate consistent user complaints about wrong answers within weeks of production launch. Hybrid + reranking + permissions systems have a substantially longer trust half-life — which is the actual product metric that matters.",
        ],
      },
    ],

    takeaways: [
      "41% error rate on naive RAG tested against real production query sets — don't ship naive RAG",
      "Three failure modes: vocabulary mismatch, precision loss at scale, permission leak — each requires a different fix",
      "Hybrid retrieval (dense + BM25 + RRF) reduces vocabulary mismatch failures by 67%",
      "Cross-encoder reranking improves top-1 precision by 25–40% — apply to top 20 candidates, keep top 5",
      "Permission enforcement belongs at the retrieval layer (pre-query filter), not the application layer",
    ],

    ctaTitle:  "Want a production-ready",
    ctaItal:   "RAG system?",
    ctaSub:    "We build hybrid retrieval systems with permission layers and eval harnesses. Free audit: send us your top 20 internal questions and we'll show you what a production system would answer.",
    ctaHref:   "/free-audit",
    ctaLabel:  "Get a free audit",
    relatedService:      "rag-systems",
    relatedServiceLabel: "RAG Systems",
  },
]

export function getInsightBySlug(slug: string): Insight | undefined {
  return INSIGHTS.find(i => i.slug === slug)
}
