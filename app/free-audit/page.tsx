"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Types ─── */
type Answers = Record<string, string | string[]>;
interface Contact { name: string; email: string; company: string }
type Phase = "quiz" | "gate" | "loading" | "report";

interface AIReport {
  score: number;
  tier: string;
  scoreBreakdown: { processMaturity: number; dataReadiness: number; automationPotential: number; urgency: number };
  hoursToSave: number;
  revenueRecovery: number;
  headline: string;
  insight: string;
  recommendations: Array<{ name: string; why: string; impact: string; roi: string; timeline: string; tools: string[] }>;
  quickWins: string[];
  risks: string[];
  roadmap: Array<{ phase: string; timeframe: string; actions: string[] }>;
}

/* ─── Quiz steps ─── */
interface Step {
  id: string; label: string; sub: string; q: string;
  type: "single" | "multi"; options: string[];
  subq?: string; allowCustom?: boolean;
}

const STEPS: Step[] = [
  { id:"industry",     label:"Industry",      sub:"context",      q:"What industry are you in?",                                                   type:"single", options:["Dental / Healthcare","Real Estate","E-commerce","Marketing Agency","Legal / Law Firm","SaaS / Tech","HR / Recruiting","Finance / Fintech","Logistics / Supply Chain","Restaurant / Hospitality","Education / EdTech","Other (specify)"], allowCustom:true },
  { id:"size",         label:"Company size",  sub:"scale",        q:"How big is your team?",                                                        type:"single", options:["Solo / founder-led","2–10 people","11–50 people","50–250 people","250+ people"] },
  { id:"hours_manual", label:"Time lost",     sub:"manual work",  q:"How many hours per week does your team spend on repetitive manual tasks?",     type:"single", options:["< 5 hours / week","5–15 hours / week","15–30 hours / week","30–50 hours / week","50+ hours / week"] },
  { id:"leadvol",      label:"Lead volume",   sub:"demand",       q:"Monthly lead or inquiry volume?",                                              type:"single", options:["0–50 / month","50–200 / month","200–1,000 / month","1,000+ / month"] },
  { id:"response_time",label:"Response speed",sub:"lead handling",q:"How quickly does your team currently respond to new leads or customer inquiries?", type:"single", options:["Instantly (already automated)","Within 1 hour","Within 24 hours","24–48 hours","48+ hours / whenever possible","No consistent process"] },
  { id:"painpoints",   label:"Pain points",   sub:"what hurts",   q:"Which tasks eat most of your team's time?",                                   type:"multi",  subq:"Select all that apply.", options:["Customer support","Client onboarding","Reporting & dashboards","Lead follow-up","Scheduling & booking","Content creation","Data entry & migration","Invoicing & payments","Proposals & contracts","HR & recruitment","Compliance & documentation","Inventory & order management"] },
  { id:"tools",        label:"Tool stack",    sub:"integrations", q:"Which tools does your business currently use?",                               type:"multi",  subq:"Select all that apply. Add custom tools below.", options:["HubSpot","Salesforce","Slack","WhatsApp Business","Google Sheets / Workspace","Shopify","Stripe","Airtable","Notion","QuickBooks / Xero","Zendesk / Intercom","Other CRM"], allowCustom:true },
  { id:"connected",    label:"Tool sync",     sub:"plumbing",     q:"Do your tools talk to each other automatically today?",                       type:"single", options:["Yes, mostly automated","Some of them sync","No — lots of manual copy-paste","I'm not sure"] },
  { id:"bottleneck",   label:"Bottleneck",    sub:"constraint",   q:"What is your biggest growth bottleneck right now?",                           type:"single", options:["Not enough inbound leads","Can't convert leads fast enough","Operations can't scale with demand","Team capacity is maxed","Quality & consistency issues","High operational cost","No visibility into what's happening","Not sure"] },
  { id:"ai",           label:"AI maturity",   sub:"readiness",    q:"Have you automated workflows or used AI in your business before?",            type:"single", options:["Never tried it","Used ChatGPT or Claude manually","Use Zapier or Make for automations","Have custom automations running","Have AI agents in production"] },
  { id:"goal",         label:"Goal",          sub:"outcome",      q:"What's your #1 goal with AI and automation?",                                 type:"single", options:["Save time on operations","Reduce headcount or hiring needs","Capture and convert more leads","Improve customer support quality","Scale revenue without scaling ops","Cut operational costs","Improve reporting & visibility"] },
  { id:"budget",       label:"Budget",        sub:"investment",   q:"What's a comfortable monthly budget for automation?",                         type:"single", options:["Under $1k / mo","$1k–$3k / mo","$3k–$10k / mo","$10k+ / mo","Not sure yet"] },
];

/* ─── Static scoring for EmailGate preview + fallback ─── */
function scoreAnswers(a: Answers) {
  let score = 35;
  const sB: Record<string,number> = {"Solo / founder-led":6,"2–10 people":12,"11–50 people":20,"50–250 people":24,"250+ people":28};
  const lB: Record<string,number> = {"0–50 / month":3,"50–200 / month":8,"200–1,000 / month":14,"1,000+ / month":20};
  const hB: Record<string,number> = {"< 5 hours / week":2,"5–15 hours / week":5,"15–30 hours / week":10,"30–50 hours / week":16,"50+ hours / week":20};
  score += sB[a.size as string] || 10;
  score += lB[a.leadvol as string] || 7;
  score += hB[a.hours_manual as string] || 7;
  const pains = (a.painpoints as string[] || []).length;
  score += Math.min(pains * 2, 12);
  if (a.connected === "No — lots of manual copy-paste") score += 9;
  if (a.connected === "Some of them sync") score += 4;
  if (a.response_time === "48+ hours / whenever possible" || a.response_time === "No consistent process") score += 5;
  score = Math.min(98, score);
  const hoursN = hB[a.hours_manual as string] || 7;
  const hours = Math.round(pains * 6 + hoursN * 2.5 + 8);
  const revenue = Math.round(hours * 60 + (lB[a.leadvol as string] || 7) * 150);
  return { score, hours, revenue };
}

function buildStaticRecs(a: Answers) {
  const recs: {name:string; why:string; impact:string}[] = [];
  const p = a.painpoints as string[] || [];
  if (p.includes("Lead follow-up") || p.includes("Scheduling & booking")) recs.push({name:"WhatsApp AI Sales Pipeline",why:"Slow lead response — qualifies and books in minutes",impact:"High"});
  if (p.includes("Customer support")) recs.push({name:"AI Customer Support Agent",why:"Repetitive tickets — 24/7 first-line coverage",impact:"High"});
  if (p.includes("Reporting & dashboards")) recs.push({name:"Executive BI Pipeline",why:"Manual reporting — AI-narrated dashboards on schedule",impact:"Med"});
  if (p.includes("Client onboarding")) recs.push({name:"Onboarding Automation",why:"Client/employee onboarding — workflows + comms",impact:"Med"});
  if (p.includes("Data entry & migration")) recs.push({name:"AI Document Processing Agent",why:"Document parsing and structured data ingest",impact:"High"});
  if (p.includes("Proposals & contracts")) recs.push({name:"AI Proposal Generator",why:"Draft proposals from CRM data in seconds",impact:"High"});
  if (!recs.length) { recs.push({name:"n8n Operations Hub",why:"Cross-tool sync — automation foundation",impact:"High"}); recs.push({name:"AI Receptionist",why:"24/7 inbound voice coverage",impact:"Med"}); }
  return recs.slice(0, 4);
}

/* ─── Quiz step component ─── */
function QuizStep({ step, answers, onAnswer, onBack, onNext }: {
  step: number; answers: Answers;
  onAnswer: (id: string, v: string | string[]) => void;
  onBack: () => void; onNext: () => void;
}) {
  const s = STEPS[step];
  const pct = Math.round(((step + 1) / (STEPS.length + 1)) * 100);
  const [customToolInput, setCustomToolInput] = useState("");

  const predefinedOptions = s.options.filter(o => o !== "Other (specify)");
  const isOtherSelected = !!(s.allowCustom && s.type === "single" &&
    answers[s.id] !== undefined &&
    !predefinedOptions.includes(answers[s.id] as string));

  const customInputValue = isOtherSelected && answers[s.id] !== "Other (specify)"
    ? answers[s.id] as string : "";

  const customTools = s.id === "tools"
    ? (answers.tools as string[] || []).filter(t => !s.options.includes(t))
    : [];

  const toggle = (v: string) => {
    const cur = answers[s.id] as string[] || [];
    onAnswer(s.id, cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v]);
  };

  const pick = (v: string) => {
    if (s.allowCustom && v === "Other (specify)") {
      onAnswer(s.id, "Other (specify)");
      return;
    }
    onAnswer(s.id, v);
    setTimeout(onNext, 220);
  };

  const addCustomTool = () => {
    const t = customToolInput.trim();
    if (!t) return;
    const cur = answers.tools as string[] || [];
    if (!cur.includes(t)) onAnswer("tools", [...cur, t]);
    setCustomToolInput("");
  };

  const removeCustomTool = (t: string) => {
    onAnswer("tools", (answers.tools as string[] || []).filter(x => x !== t));
  };

  const showContinue = s.type === "multi" || isOtherSelected;
  const canProceed = s.type === "multi"
    ? true
    : isOtherSelected
      ? !!answers[s.id] && answers[s.id] !== "Other (specify)"
      : !!answers[s.id];

  return (
    <div className="flex flex-col h-full">
      <div className="font-mono text-[11px] text-accent tracking-widest mb-3">
        // SECTION {String(step + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")} · {s.label.toUpperCase()}
      </div>
      <h3 className="font-serif font-normal text-[clamp(24px,3.6vw,34px)] leading-[1.1] mb-2">{s.q}</h3>
      <p className="text-fg-2 text-[14px] mb-6">{s.subq || (s.type === "multi" ? "Select all that apply." : "Pick one.")}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
        {s.options.filter(o => o !== "Other (specify)").map(o => {
          const on = s.type === "single" ? answers[s.id] === o : (answers[s.id] as string[] || []).includes(o);
          return (
            <button key={o} onClick={() => s.type === "single" ? pick(o) : toggle(o)}
              className={`text-left flex items-center gap-3 px-4 py-3.5 border text-[13.5px] transition-all ${on ? "bg-accent/12 border-accent text-fg" : "bg-bg-2 border-line-2 text-fg hover:border-accent"}`}>
              <span className={`w-4 h-4 border flex items-center justify-center shrink-0 font-mono text-[10px] rounded-sm ${on ? "bg-accent border-accent text-bg" : "border-line-2"}`}>{on ? "✓" : ""}</span>
              {o}
            </button>
          );
        })}

        {/* Other (specify) button for single-select */}
        {s.allowCustom && s.type === "single" && (
          <button onClick={() => pick("Other (specify)")}
            className={`text-left flex items-center gap-3 px-4 py-3.5 border text-[13.5px] transition-all ${isOtherSelected ? "bg-accent/12 border-accent text-fg" : "bg-bg-2 border-line-2 text-fg hover:border-accent"}`}>
            <span className={`w-4 h-4 border flex items-center justify-center shrink-0 font-mono text-[10px] rounded-sm ${isOtherSelected ? "bg-accent border-accent text-bg" : "border-line-2"}`}>{isOtherSelected ? "✓" : ""}</span>
            Other (specify)
          </button>
        )}
      </div>

      {/* Custom industry text input */}
      {isOtherSelected && s.type === "single" && (
        <div className="mt-4">
          <label className="font-mono text-[10px] text-fg-3 tracking-widest uppercase block mb-2">Type your industry</label>
          <input
            autoFocus
            type="text"
            placeholder="e.g. HealthTech, PropTech, Construction..."
            className="w-full bg-bg-1 border border-accent px-4 py-3 text-fg text-[14px] outline-none focus:shadow-[0_0_0_1px_#ff7a1a] transition-all"
            value={customInputValue}
            onChange={e => onAnswer(s.id, e.target.value || "Other (specify)")}
            onKeyDown={e => e.key === "Enter" && canProceed && onNext()}
          />
        </div>
      )}

      {/* Custom tools text input */}
      {s.allowCustom && s.type === "multi" && (
        <div className="mt-4">
          <label className="font-mono text-[10px] text-fg-3 tracking-widest uppercase block mb-2">Add a tool not listed</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. Monday.com, Pipedrive, custom CRM..."
              className="flex-1 bg-bg-1 border border-line-2 px-4 py-3 text-fg text-[14px] outline-none focus:border-accent transition-all"
              value={customToolInput}
              onChange={e => setCustomToolInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addCustomTool(); } }}
            />
            <button type="button" onClick={addCustomTool}
              className="bg-accent/12 border border-accent text-accent px-5 py-3 font-mono text-[15px] hover:bg-accent hover:text-bg transition-all shrink-0">
              +
            </button>
          </div>
          {customTools.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {customTools.map(t => (
                <span key={t} className="inline-flex items-center gap-2 font-mono text-[11px] px-3 py-1.5 bg-accent/12 border border-accent text-fg">
                  {t}
                  <button onClick={() => removeCustomTool(t)} className="text-fg-3 hover:text-accent leading-none">×</button>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-4 mt-6 pt-5 border-t border-line">
        <button disabled={step === 0} onClick={onBack} className="font-mono text-[12px] text-fg-3 hover:text-fg transition-colors disabled:opacity-30">← back</button>
        <div className="flex-1 h-0.5 bg-bg-3 max-w-56 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 bg-accent transition-all duration-400" style={{ width: `${pct}%` }} />
        </div>
        {showContinue && (
          <button className="cta-primary" disabled={!canProceed} onClick={onNext}>
            <span>Continue</span><span className="arr">→</span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Email gate ─── */
function EmailGate({ answers, onUnlock }: { answers: Answers; onUnlock: (c: Contact) => void }) {
  const { score, hours, revenue } = scoreAnswers(answers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const inputCls = "bg-bg border border-line-2 px-4 py-3.5 text-fg text-[15px] outline-none focus:border-accent focus:shadow-[0_0_0_1px_#ff7a1a] transition-all w-full";

  const handleSubmit = () => {
    if (!email.includes("@") || submitting) return;
    setSubmitting(true);
    onUnlock({ name, email, company });
  };

  return (
    <div className="flex flex-col gap-6 p-8 sm:p-14 relative justify-center bg-linear-to-br from-bg-1 to-[#0d0d0d]">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-accent to-transparent" />
      <div className="font-mono text-[11px] text-accent tracking-widest">// QUIZ COMPLETE · {STEPS.length} DATA POINTS ANALYZED</div>
      <h3 className="font-serif font-normal text-[clamp(30px,4.4vw,50px)] leading-[1] tracking-tight">
        Your AI report is <em className="ital">ready.</em>
      </h3>
      <p className="text-fg-2 text-[15px] max-w-md leading-relaxed">
        Enter your email to unlock a personalized AI automation audit — score, savings estimate, top recommendations, and a 90-day roadmap. Free, always.
      </p>

      {/* Blurred preview */}
      <div className="bg-[#080808] border border-line-2 p-5 relative overflow-hidden rounded-sm">
        <div className="grid grid-cols-3 gap-4 blur-sm select-none pointer-events-none">
          {[{ v: String(score), k: "Automation Score" }, { v: `~${hours}h`, k: "Hours Saved / Mo" }, { v: `$${revenue.toLocaleString()}`, k: "Revenue Recovery" }].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-serif text-[40px] text-accent leading-none">{s.v}</div>
              <div className="font-mono text-[9px] text-fg-3 tracking-widest mt-1">{s.k}</div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div className="w-11 h-11 border border-accent flex items-center justify-center font-mono text-[20px] text-accent">⊘</div>
          <div className="font-mono text-[11px] text-fg-2 tracking-widest">AI analysis locked — enter email to unlock</div>
        </div>
      </div>

      <div className="flex flex-col gap-3 max-w-sm">
        <input className={inputCls} type="text" placeholder="Your name (optional)" value={name} onChange={e => setName(e.target.value)} />
        <input className={inputCls} type="email" placeholder="Work email · required" value={email} onChange={e => setEmail(e.target.value)} autoFocus required
          onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        <input className={inputCls} type="text" placeholder="Company (optional)" value={company} onChange={e => setCompany(e.target.value)} />
        <button
          className="cta-primary w-full justify-center mt-1"
          disabled={!email.includes("@") || submitting}
          onClick={handleSubmit}
        >
          <span>{submitting ? "Generating your report..." : "Unlock my free AI audit report"}</span>
          {!submitting && <span className="arr">→</span>}
        </button>
        <p className="font-mono text-[10px] text-fg-3 text-center">No spam. No sales calls. We never sell your data.</p>
      </div>
    </div>
  );
}

/* ─── Loading state ─── */
function LoadingState() {
  const [tick, setTick] = useState(0);
  const steps = [
    "Scoring automation potential...",
    "Identifying top recommendations...",
    "Estimating ROI and hours saved...",
    "Building your 90-day roadmap...",
    "Finalizing your report...",
  ];
  useEffect(() => {
    const t = setInterval(() => setTick(n => Math.min(n + 1, steps.length - 1)), 1400);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col p-8 sm:p-14 justify-center min-h-150 relative">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-accent to-transparent" />
      <div className="font-mono text-[11px] text-accent tracking-widest mb-8">// AI ANALYSIS IN PROGRESS</div>

      <p className="font-serif font-normal text-[clamp(28px,4vw,44px)] leading-[1.05] mb-10">
        Claude is reviewing your<br /><em className="ital">audit responses</em>
      </p>

      <div className="flex flex-col gap-3 font-mono text-[13px]">
        <div className="flex gap-3 items-center text-green">
          <span>✓</span>
          <span className="text-fg-2">{STEPS.length} quiz responses captured</span>
        </div>
        {steps.map((s, i) => (
          <div key={i} className={`flex gap-3 items-center transition-all duration-500 ${i <= tick ? "opacity-100" : "opacity-25"}`}>
            <span className={i < tick ? "text-green" : i === tick ? "text-accent" : "text-fg-4"}>
              {i < tick ? "✓" : i === tick ? "▸" : "○"}
            </span>
            <span className={i === tick ? "text-fg" : "text-fg-3"}>{s}</span>
            {i === tick && <span className="text-accent animate-pulse">▌</span>}
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-3 font-mono text-[11px] text-fg-3">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        model: claude-sonnet-4-6 · analyzing {STEPS.length} data points
      </div>
    </div>
  );
}

/* ─── AI-powered Audit Report ─── */
function AuditReport({ answers, contact, aiReport }: { answers: Answers; contact: Contact; aiReport: AIReport | null }) {
  const { score: sScore, hours: sHours, revenue: sRevenue } = scoreAnswers(answers);
  const staticRecs = buildStaticRecs(answers);
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  const rScore    = aiReport?.score          ?? sScore;
  const rHours    = aiReport?.hoursToSave    ?? sHours;
  const rRevenue  = aiReport?.revenueRecovery ?? sRevenue;
  const rTier     = aiReport?.tier           ?? (sScore >= 75 ? "High Opportunity" : sScore >= 55 ? "Moderate Opportunity" : "Foundational");

  const impactColor = (impact: string) =>
    impact === "High" ? "border-accent/50 text-accent bg-accent/12" :
    impact === "Medium" ? "border-yellow/50 text-yellow bg-yellow/12" :
    "border-line-2 text-fg-3 bg-bg-3";

  return (
    <div className="flex flex-col">
      {/* Action bar */}
      <div className="flex flex-wrap items-center gap-4 px-6 py-3.5 border-b border-line bg-[#060606]">
        <span className="font-mono text-[11px] text-accent tracking-widest">
          // AUDIT REPORT {aiReport ? "· AI-POWERED" : "· STANDARD"}
        </span>
        <button onClick={() => window.print()}
          className="inline-flex items-center gap-2 border border-line-2 text-fg-2 px-4 py-2 font-mono text-[12px] tracking-widest hover:border-accent hover:text-accent transition-colors">
          ⬇ Download PDF
        </button>
        <span className="font-mono text-[11px] text-fg-3 ml-auto hidden sm:block">Sent to {contact.email}</span>
      </div>

      <div className="p-7 sm:p-10">
        <div className="print-header">agenticbuilders · AI Automation Audit · {today}{contact.company && ` · ${contact.company}`}</div>

        <div className="font-mono text-[11px] text-accent tracking-widest mb-2">
          // AUDIT REPORT · {(contact.company || contact.email).toUpperCase()}
        </div>
        <h3 className="font-serif font-normal text-[clamp(24px,3.6vw,34px)] leading-[1.1] mb-2">
          Automation potential: <em className="ital">{rTier}.</em>
        </h3>

        {aiReport?.headline && (
          <p className="font-mono text-[12.5px] text-accent tracking-[0.03em] leading-relaxed mt-3 mb-2 max-w-2xl border-l-2 border-accent pl-4">
            {aiReport.headline}
          </p>
        )}

        <p className="text-fg-3 text-[13px] mb-8 font-mono">
          {aiReport
            ? `AI-analyzed · ${STEPS.length} data points · claude-sonnet-4-6 · ${today}`
            : `${STEPS.length} data points · ${today}`}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* ── Score card ── */}
          <div className="bg-bg-2 border border-line-2 p-7">
            <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-2">// AUTOMATION SCORE</div>
            <div className="font-serif text-[80px] leading-none text-accent">
              {rScore}<span className="text-[22px] text-fg-3">/100</span>
            </div>
            <div className="h-1.5 bg-bg-3 border border-line my-4 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 bg-accent shadow-[0_0_12px_rgba(255,122,26,0.3)]"
                style={{ width: `${rScore}%` }} />
            </div>

            {/* Score breakdown (AI only) */}
            {aiReport?.scoreBreakdown && (
              <div className="flex flex-col gap-3 mb-5 pt-4 border-t border-line">
                <div className="font-mono text-[10px] text-fg-3 tracking-widest">// BREAKDOWN (out of 25 each)</div>
                {[
                  { k: "Process Maturity",      v: aiReport.scoreBreakdown.processMaturity },
                  { k: "Data Readiness",         v: aiReport.scoreBreakdown.dataReadiness },
                  { k: "Automation Potential",   v: aiReport.scoreBreakdown.automationPotential },
                  { k: "Urgency",                v: aiReport.scoreBreakdown.urgency },
                ].map(sb => (
                  <div key={sb.k} className="grid grid-cols-[1fr_36px] gap-3 items-center">
                    <div>
                      <div className="font-mono text-[10px] text-fg-3 mb-1">{sb.k}</div>
                      <div className="h-1 bg-bg-3">
                        <div className="h-full bg-accent/60" style={{ width: `${(sb.v / 25) * 100}%` }} />
                      </div>
                    </div>
                    <div className="font-mono text-[11px] text-fg-2 text-right">{sb.v}/25</div>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-line">
              {[{ v: `~${rHours}h`, k: "HOURS SAVED / MO" }, { v: `$${rRevenue.toLocaleString()}`, k: "REVENUE RECOVERY / MO" }].map((s, i) => (
                <div key={i}>
                  <div className="font-serif text-[28px] leading-none text-fg">{s.v}</div>
                  <div className="font-mono text-[9.5px] text-fg-3 tracking-widest mt-1.5">{s.k}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── AI Insight or static recs ── */}
          {aiReport?.insight ? (
            <div className="bg-bg-2 border border-line-2 p-7">
              <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-3">// AI ANALYSIS</div>
              <p className="text-fg text-[14.5px] leading-relaxed mb-5">{aiReport.insight}</p>
              {aiReport.quickWins?.length > 0 && (
                <div className="pt-5 border-t border-line">
                  <div className="font-mono text-[10px] text-accent tracking-widest mb-3">// QUICK WINS · THIS WEEK</div>
                  <ul className="flex flex-col gap-2.5">
                    {aiReport.quickWins.map((w, i) => (
                      <li key={i} className="flex gap-2.5 text-[13px] text-fg-2">
                        <span className="text-green shrink-0 mt-0.5">→</span>{w}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-bg-2 border border-line-2 p-7">
              <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-2">// TOP RECOMMENDATIONS</div>
              <h4 className="font-serif text-[20px] font-normal mb-4">Systems we&apos;d build for you.</h4>
              {staticRecs.map((r, i) => (
                <div key={i} className={`grid grid-cols-[32px_1fr_auto] gap-3 py-3 items-start ${i < staticRecs.length - 1 ? "border-b border-dashed border-line" : ""}`}>
                  <div className="w-8 h-8 border border-accent text-accent flex items-center justify-center font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <div className="text-[13.5px] text-fg font-medium">{r.name}</div>
                    <div className="text-[12px] text-fg-3 mt-0.5">{r.why}</div>
                  </div>
                  <div className={`font-mono text-[10px] px-1.5 py-0.5 border ${impactColor(r.impact)}`}>{r.impact}</div>
                </div>
              ))}
            </div>
          )}

          {/* ── AI Recommendations ── */}
          {aiReport?.recommendations && aiReport.recommendations.length > 0 && (
            <div className="md:col-span-2 bg-bg-2 border border-line-2 p-7">
              <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-5">// RECOMMENDATIONS · MATCHED TO YOUR PROFILE</div>
              <div className="flex flex-col">
                {aiReport.recommendations.map((r, i) => (
                  <div key={i} className={`grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 py-5 ${i < aiReport.recommendations.length - 1 ? "border-b border-line" : ""}`}>
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-1.5">
                        <span className="font-mono text-[11px] text-fg-4">{String(i + 1).padStart(2, "0")}</span>
                        <span className="text-[15px] text-fg font-medium">{r.name}</span>
                        <span className={`font-mono text-[10px] px-2 py-0.5 border ${impactColor(r.impact)}`}>{r.impact} impact</span>
                      </div>
                      <p className="text-fg-2 text-[13px] leading-relaxed mb-3">{r.why}</p>
                      {r.tools?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {r.tools.map(t => (
                            <span key={t} className="font-mono text-[10px] px-2 py-0.5 border border-line-2 text-fg-3 bg-bg-3">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-1 sm:text-right shrink-0 sm:min-w-36">
                      <div className="font-mono text-[12px] text-accent">{r.roi}</div>
                      <div className="font-mono text-[10px] text-fg-3">{r.timeline}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Risks ── */}
          {aiReport?.risks && aiReport.risks.length > 0 && (
            <div className="bg-[#0a0800] border border-yellow/30 p-6">
              <div className="font-mono text-[11px] text-yellow tracking-widest mb-3">// RISKS TO WATCH</div>
              <ul className="flex flex-col gap-2.5">
                {aiReport.risks.map((r, i) => (
                  <li key={i} className="flex gap-2.5 text-[13px] text-fg-2">
                    <span className="text-yellow shrink-0 mt-0.5">⚠</span>{r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Roadmap ── */}
          {aiReport?.roadmap && aiReport.roadmap.length > 0 && (
            <div className={`${aiReport.risks && aiReport.risks.length > 0 ? "" : "md:col-span-2"} bg-[#080808] border border-line-2 p-6`}>
              <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-5">// 90-DAY IMPLEMENTATION ROADMAP</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {aiReport.roadmap.map((phase, i) => (
                  <div key={i} className="relative">
                    <div className="absolute top-0 left-0 h-0.5 w-8 bg-accent" />
                    <div className="font-mono text-[10px] text-accent tracking-widest mb-1 mt-2">{phase.timeframe}</div>
                    <h4 className="font-serif text-[17px] font-normal mb-3">{phase.phase}</h4>
                    <ul className="flex flex-col gap-2">
                      {phase.actions.map((a, j) => (
                        <li key={j} className="flex gap-2 text-[12.5px] text-fg-2 leading-snug">
                          <span className="text-fg-4 shrink-0 mt-0.5">·</span>{a}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Before / After flow (fallback only) ── */}
          {!aiReport && (
            <div className="md:col-span-2 bg-[#080808] border border-line-2 p-6">
              <div className="font-mono text-[11px] text-fg-3 tracking-widest uppercase mb-4">// BEFORE → AFTER · LEAD FOLLOW-UP</div>
              {[
                { cls: "text-yellow border-[#4a3d10]", items: ["Lead arrives", "Manual delay (2–48h)", "Lead cools / lost"] },
                { cls: "text-green border-[#1f4a2d]",  items: ["Lead arrives", "AI qualification", "WhatsApp follow-up", "Meeting booked"] },
              ].map((row, i) => (
                <div key={i} className={`flex flex-wrap items-center gap-2 font-mono text-[11px] ${i === 1 ? "mt-1.5" : ""}`}>
                  {row.items.map((item, j) => (
                    <span key={j} className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 border bg-bg-2 ${row.cls}`}>{item}</span>
                      {j < row.items.length - 1 && <span className="text-fg-3">→</span>}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* ── Book CTA ── */}
          <div className="md:col-span-2 bg-linear-to-b from-bg-2 to-bg-1 border border-accent p-9 text-center">
            <h3 className="font-serif text-[34px] font-normal mb-3">
              Want us to <em className="ital" style={{ color: "var(--accent)" }}>build this</em> for you?
            </h3>
            <p className="text-fg-2 max-w-lg mx-auto mb-6 text-[15px] leading-relaxed">
              Book a 30-minute strategy session. We&apos;ll walk through your personalized roadmap, scope, and timeline. No sales pressure.
            </p>
            <Link className="cta-primary" href="/book">
              <span>Book strategy session</span><span className="arr">→</span>
            </Link>
            <div className="mt-4 font-mono text-[11px] text-fg-3">
              OR ·{" "}
              <Link href="/work" className="text-fg-2 hover:text-accent transition-colors">read our case studies first →</Link>
            </div>
          </div>
        </div>

        <div className="print-footer">agenticbuilders.studio · AI Automation Audit · Generated {today}<br />This report is directional. Actual ROI depends on implementation quality.</div>
      </div>
    </div>
  );
}

/* ─── FAQ ─── */
const FAQS = [
  { q: "Is this really free?", a: "Yes. The quiz, the AI analysis, and every recommendation are completely free. We invest the time because most clients we work with come through this front door." },
  { q: "How is this different from a generic AI tool?", a: "Every recommendation is based on your specific answers — your industry, tools, team size, and pain points. Claude analyzes the full combination of your responses and generates a report calibrated to your actual situation, not a template." },
  { q: "What if my industry isn't in the list?", a: "Select \"Other (specify)\" and type your industry. The AI will tailor its recommendations accordingly — it works just as well for niche verticals as for common ones." },
  { q: "What if my business is too small or too large?", a: "The audit scales from solo operators to 500-person teams. Recommendations are calibrated to your actual complexity, not a one-size-fits-all template." },
  { q: "Do I have to book a call after?", a: "No. You get the full AI report regardless. Booking a strategy call is one click — or leave with the insights and implement yourself. Either is fine with us." },
  { q: "What happens to my data?", a: "Encrypted in transit, stored only to generate your report. We don't sell, share, or train on your responses. GDPR + SOC 2 aligned." },
  { q: "How accurate are the ROI estimates?", a: "Directional, not contractual. The AI calibrates estimates based on your industry, team size, volume, and stated pain points using benchmarks from 200+ implementations. Actual results depend on execution quality." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="border-t border-line py-20 sm:py-24 reveal">
      <div className="wrap">
        <span className="eyebrow">[ COMMON QUESTIONS ]</span>
        <h2 className="section-title">Before you <em className="ital">click start</em>.</h2>
        <div className="mt-10 max-w-3xl">
          {FAQS.map((f, i) => (
            <div key={i} className="border-b border-line">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left flex items-center justify-between py-5 font-serif text-[21px] font-normal text-fg bg-transparent border-0 cursor-pointer">
                {f.q}
                <span className={`font-mono text-[18px] text-accent ml-4 shrink-0 transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`text-fg-2 text-[14px] leading-relaxed overflow-hidden transition-all ${open === i ? "max-h-48 pb-5" : "max-h-0"}`}>{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Main page ─── */
export default function FreeAuditPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [phase, setPhase] = useState<Phase>("quiz");
  const [contact, setContact] = useState<Contact>({ name: "", email: "", company: "" });
  const [aiReport, setAiReport] = useState<AIReport | null>(null);

  const setAnswer = (id: string, v: string | string[]) => setAnswers(a => ({ ...a, [id]: v }));
  const handleNext = () => { if (step < STEPS.length - 1) setStep(s => s + 1); else setPhase("gate"); };

  const handleUnlock = async (c: Contact) => {
    setContact(c);
    setPhase("loading");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAiReport(data as AIReport);
    } catch (err) {
      console.warn("[audit] AI failed, using static fallback:", err);
      setAiReport(null);
    } finally {
      setPhase("report");
    }
  };

  return (
    <>
      <Navbar />

      {/* Hero */}
      <header className="relative py-20 sm:py-28 overflow-hidden border-b border-line">
        <div className="grid-bg" /><div className="page-hero-glow" />
        <div className="wrap relative z-10 max-w-[880px]">
          <div className="crumbs"><Link href="/">home</Link><span className="sep">/</span><span>free automation audit</span></div>
          <span className="inline-flex items-center gap-2.5 mt-3 mb-5 border border-line-2 rounded-full px-3.5 py-1.5 bg-bg-1 font-mono text-[11px] text-fg-2 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />No sales pressure · {STEPS.length}-question quiz · AI-generated report
          </span>
          <h1 className="font-serif font-normal text-[clamp(48px,7.6vw,100px)] leading-[0.95] tracking-[-0.025em] mb-5">
            Get a free<br /><em className="ital">AI automation</em> audit.
          </h1>
          <p className="text-fg-2 text-[18px] max-w-xl leading-relaxed mb-9">
            Discover repetitive workflows, automation opportunities, and potential cost savings — in under 8 minutes. Powered by Claude.
          </p>
          <a href="#quiz" className="btn-primary">Start free audit</a>
          <div className="flex flex-wrap gap-8 mt-8 pt-7 border-t border-line">
            {[{ v: "8", sup: "min", k: "QUIZ TIME" }, { v: String(STEPS.length), k: "DATA POINTS" }, { v: "$0", k: "COST · NO CARD" }, { v: "3", sup: "+", k: "AI RECOMMENDATIONS" }].map((s, i) => (
              <div key={i}>
                <div className="font-serif text-[36px] leading-none text-accent">{s.v}{s.sup && <span className="text-[18px] align-super text-accent">{s.sup}</span>}</div>
                <div className="font-mono text-[11px] text-fg-3 tracking-widest mt-1">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* How it works */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <span className="eyebrow">[ HOW THE AUDIT WORKS ]</span>
          <h2 className="section-title">Four steps. <em className="ital">Zero</em> friction.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-line mt-10">
            {[
              { n: "STEP 01", h: "Answer questions",  p: "Quick questions about your industry, workflows, pain points, tool stack, and team.",   t: "// ~5 minutes" },
              { n: "STEP 02", h: "Claude analyzes",   p: "Our AI reads your answers and scores your automation opportunity across 4 dimensions.", t: "// instant" },
              { n: "STEP 03", h: "Unlock your report",p: "Enter email to unlock your personalized score, ROI estimate, and top recommendations.", t: "// 10 seconds" },
              { n: "STEP 04", h: "Download & book",   p: "Save your AI roadmap as a PDF and optionally book a 30-minute strategy session.",       t: "// optional" },
            ].map((s, i) => (
              <div key={i} className="border-b border-r border-line last:border-r-0 sm:nth-2:border-r-0 lg:nth-2:border-r lg:last:border-r-0 p-7 relative">
                <div className="absolute top-0 left-0 h-0.5 w-10 bg-accent" />
                <div className="font-mono text-[11px] text-accent tracking-widest mb-3">{s.n}</div>
                <h3 className="font-serif text-[24px] font-normal mb-2">{s.h}</h3>
                <p className="text-fg-2 text-[13px] leading-relaxed">{s.p}</p>
                <div className="font-mono text-[10px] text-fg-3 tracking-widest mt-3">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz shell */}
      <section className="border-t border-line py-16 sm:py-20 reveal" id="quiz">
        <div className="wrap">
          <span className="eyebrow">[ AUTOMATION OPPORTUNITY QUIZ ]</span>
          <h2 className="section-title">A <em className="ital">mini AI consultant</em>,<br />reviewing your business.</h2>

          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] border border-line-2 bg-bg-1 mt-10 overflow-hidden">
            {/* Sidebar */}
            <aside className="bg-[#080808] border-b lg:border-b-0 lg:border-r border-line p-6">
              <div className="font-mono text-[11px] text-fg-3 tracking-widest uppercase mb-4">// progress</div>
              <div className="flex flex-col gap-2">
                {STEPS.map((s, i) => {
                  const done = phase === "report" || phase === "gate" || phase === "loading" || i < step;
                  const active = phase === "quiz" && i === step;
                  return (
                    <div key={s.id} className={`flex gap-3 items-start py-2 ${active || done ? "opacity-100" : "opacity-40"}`}>
                      <div className={`font-mono text-[11px] min-w-5 shrink-0 mt-0.5 ${active ? "text-accent" : done ? "text-green" : "text-fg-3"}`}>
                        {done ? "✓" : String(i + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <div className={`text-[13px] ${active ? "text-fg" : "text-fg-2"}`}>{s.label}</div>
                        <div className="font-mono text-[10px] text-fg-3">{s.sub}</div>
                      </div>
                    </div>
                  );
                })}
                <div className={`flex gap-3 items-start py-2 ${phase === "gate" || phase === "loading" ? "opacity-100" : phase === "report" ? "opacity-100" : "opacity-40"}`}>
                  <div className={`font-mono text-[11px] min-w-5 shrink-0 mt-0.5 ${phase === "report" ? "text-green" : phase === "gate" || phase === "loading" ? "text-accent" : "text-fg-3"}`}>
                    {phase === "report" ? "✓" : String(STEPS.length + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div className={`text-[13px] ${phase === "gate" || phase === "loading" || phase === "report" ? "text-fg" : "text-fg-2"}`}>Unlock report</div>
                    <div className="font-mono text-[10px] text-fg-3">enter email</div>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-dashed border-line font-mono text-[11px] text-fg-3 flex flex-col gap-1.5">
                <div><span className="text-green">●</span> session live · encrypted</div>
                <div>model: claude-sonnet-4-6</div>
                <div>weighting: v3.2</div>
              </div>
            </aside>

            {/* Body */}
            <div className="relative">
              {phase === "quiz" && (
                <div className="p-8 sm:p-10 min-h-150">
                  <QuizStep
                    step={step}
                    answers={answers}
                    onAnswer={setAnswer}
                    onBack={() => setStep(s => Math.max(0, s - 1))}
                    onNext={handleNext}
                  />
                </div>
              )}
              {phase === "gate" && <EmailGate answers={answers} onUnlock={handleUnlock} />}
              {phase === "loading" && <LoadingState />}
              {phase === "report" && <AuditReport answers={answers} contact={contact} aiReport={aiReport} />}
            </div>
          </div>
        </div>
      </section>

      <FAQ />
      <Footer />
    </>
  );
}
