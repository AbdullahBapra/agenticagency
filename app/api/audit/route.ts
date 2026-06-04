import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

function buildPrompt(answers: Record<string, string | string[]>): string {
  const pains = Array.isArray(answers.painpoints) ? answers.painpoints : [];
  const tools = Array.isArray(answers.tools) ? answers.tools : [];

  return `You are a senior AI automation consultant analyzing a business's operations. Based on the survey responses below, generate a highly personalized automation audit report.

SURVEY RESPONSES:
- Industry: ${answers.industry || "Not specified"}
- Company size: ${answers.size || "Not specified"}
- Hours/week on manual tasks: ${answers.hours_manual || "Not specified"}
- Monthly lead/inquiry volume: ${answers.leadvol || "Not specified"}
- Lead response time: ${answers.response_time || "Not specified"}
- Pain points: ${pains.length ? pains.join(", ") : "None selected"}
- Current tools: ${tools.length ? tools.join(", ") : "None selected"}
- Tool integration status: ${answers.connected || "Not specified"}
- Growth bottleneck: ${answers.bottleneck || "Not specified"}
- AI/automation maturity: ${answers.ai || "Not specified"}
- Primary goal: ${answers.goal || "Not specified"}
- Monthly budget: ${answers.budget || "Not specified"}

Return ONLY a valid JSON object — no markdown fences, no explanatory text. The JSON must exactly match this schema:

{
  "score": <integer 0-100, automation opportunity score>,
  "tier": "<exactly one of: High Opportunity | Moderate Opportunity | Foundational>",
  "scoreBreakdown": {
    "processMaturity": <integer 0-25, how mature their current processes are>,
    "dataReadiness": <integer 0-25, how clean/connected their data and tools are>,
    "automationPotential": <integer 0-25, scale of volume and impact possible>,
    "urgency": <integer 0-25, how much pain they're in right now>
  },
  "hoursToSave": <integer, realistic hours saved per month across the team>,
  "revenueRecovery": <integer, realistic monthly USD value recovered or protected>,
  "headline": "<one punchy, specific sentence describing their single biggest automation win — reference the industry>",
  "insight": "<2–3 sentence paragraph that reads like a consultant just reviewed their stack — mention their industry, specific tools, and bottleneck by name>",
  "recommendations": [
    {
      "name": "<specific automation system name>",
      "why": "<one sentence explaining why this fits their exact situation>",
      "impact": "<High | Medium | Low>",
      "roi": "<specific estimate, e.g. ~40 hrs/mo saved, ~$7k/mo recovered>",
      "timeline": "<e.g. 2–3 weeks to first production run>",
      "tools": ["<recommended tool>", "<tool>"]
    }
  ],
  "quickWins": [
    "<specific action they can take this week, referencing their actual tools>",
    "<another actionable quick win>",
    "<another>"
  ],
  "risks": [
    "<specific risk given their AI maturity level and tool stack>",
    "<another risk relevant to their industry or bottleneck>"
  ],
  "roadmap": [
    {
      "phase": "<e.g. Phase 1 · Foundation>",
      "timeframe": "<e.g. Weeks 1–4>",
      "actions": ["<concrete action>", "<action>", "<action>"]
    },
    {
      "phase": "<Phase 2 · ...>",
      "timeframe": "<Weeks 5–10>",
      "actions": ["<action>", "<action>", "<action>"]
    },
    {
      "phase": "<Phase 3 · Scale>",
      "timeframe": "<Month 3+>",
      "actions": ["<action>", "<action>"]
    }
  ]
}

Be specific: mention their industry (${answers.industry}), reference their actual tools (${tools.slice(0,3).join(", ")}), and connect recommendations to their stated pain points. Give realistic numbers — not best-case. Return ONLY the JSON.`;
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 500 });
    }

    const { answers } = (await req.json()) as { answers: Record<string, string | string[]> };

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 2048,
      system: "You are a senior AI automation consultant. Return only valid JSON — no markdown, no explanation.",
      messages: [{ role: "user", content: buildPrompt(answers) }],
    });

    const raw = message.content[0].type === "text" ? message.content[0].text : "";
    const cleaned = raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
    const report = JSON.parse(cleaned);

    return NextResponse.json(report);
  } catch (err) {
    console.error("[audit] API error:", err);
    return NextResponse.json({ error: "Failed to generate report" }, { status: 500 });
  }
}
