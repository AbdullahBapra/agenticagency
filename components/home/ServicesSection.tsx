"use client";
import { useState } from "react";
import Link from "next/link";

const SERVICES = [
  { id:"01", tag:"VOICE_AI",          title:"AI Voice Agents",        href:"/services/ai-voice-agents",    lede:"Inbound receptionists, outbound callers, payment-reminder agents. Sub-second latency, CRM-aware, multilingual.", bullets:["AI Receptionist · 24/7 inbound coverage","Outbound Sales Caller · qualifies + books","Payment Reminder Caller · recovers AR","Calendar, CRM, telephony integrations"],      stack:["Vapi","Retell","Twilio","ElevenLabs","Deepgram"],                artifact:"auto" },
  { id:"02", tag:"AUTOMATION_SYSTEMS",title:"AI Automation Systems",  href:"/services/automation-systems", lede:"The operational backbone. n8n hubs that connect your tools, replace manual handoffs, and run 24/7.",             bullets:["n8n Business Operations Hub","Zapier / Make migration to self-hosted","Cross-tool workflow orchestration","Durable runs w/ retry + alerting"],                          stack:["n8n","Temporal","Supabase","Make","Zapier"],                      artifact:"auto" },
  { id:"03", tag:"CUSTOM_AGENTS",     title:"Custom AI Agents",       href:"/services/custom-ai-agents",   lede:"Production-grade agents that execute work — support tickets, proposals, document processing — not chatbots.",    bullets:["AI Customer Support Agent","AI Proposal Generator","AI Document Processing Agent","Eval harness + human checkpoints"],                                                  stack:["LangGraph","Claude","GPT-4","Temporal","Inngest"],                artifact:"agent"},
  { id:"04", tag:"RAG_SYSTEMS",       title:"RAG Systems",            href:"/services/rag-systems",         lede:"Knowledge bases that answer like your senior staff. Cited, governed, and grounded in your actual SOPs.",          bullets:["RAG Knowledge Base","Internal AI Search","SOP AI Assistant","Permission-aware retrieval"],                                                                              stack:["Pinecone","pgvector","Cohere","Claude","LlamaIndex"],             artifact:"geo"  },
  { id:"05", tag:"GROWTH_SYSTEMS",    title:"AI Growth Systems",      href:"/services/ai-growth-systems",  lede:"WhatsApp pipelines, lead qualification, content factories. The revenue layer of your operations.",               bullets:["WhatsApp AI Sales Pipeline","AI Content Factory","AI Lead Qualification & routing","Multi-channel follow-up automation"],                                              stack:["WhatsApp API","HubSpot","OpenAI","Twilio","n8n"],                 artifact:"aeo"  },
  { id:"06", tag:"BI_REPORTING",      title:"BI & Reporting Systems", href:"/services/bi-reporting-systems",lede:"Executive reporting pipelines and AI dashboards. End the Monday-morning spreadsheet ritual.",                    bullets:["Executive BI Reporting Pipeline","AI-narrated Dashboards","Automated Analytics & Anomaly Alerts","Multi-source data consolidation"],                                  stack:["BigQuery","Metabase","Looker","dbt","Hex"],                       artifact:"aeo"  },
];

/* ── Artifacts ── */
function ArtAuto() {
  return (
    <div className="bg-bg border border-line-2 rounded overflow-hidden mt-8">
      <div className="flex gap-3 px-3.5 py-2.5 border-b border-line bg-[#080808] font-mono text-[11px] text-fg-3">
        <span>workflow · invoice_intake</span><span className="ml-auto">runs 1.2k/wk · 0 errors</span>
      </div>
      <div className="flex items-center px-5 py-7 gap-1 flex-wrap">
        {["email/trigger","extract/vision","validate/rules","approve/slack","post/netsuite"].map((n,i)=>{
          const [label,sub]=n.split("/"); const accent=i===4; const active=i===1;
          return (
            <div key={i} className="flex items-center gap-1">
              <div className={`px-4 py-3 border rounded text-center min-w-[80px] font-mono text-xs transition-colors ${accent?"bg-accent border-accent text-[#1a0f00]":active?"border-accent shadow-[0_0_0_1px_#ff7a1a,0_0_24px_rgba(255,122,26,0.12)]":"border-line-2 bg-bg-2"}`}>
                <div className="text-[12px]">{label}</div>
                <div className={`text-[10px] uppercase tracking-widest mt-1 ${accent?"text-[#1a0f00]":"text-fg-3"}`}>{sub}</div>
              </div>
              {i<4&&<div className="flex-1 h-px min-w-[20px] relative bg-linear-to-r from-line-2 via-accent to-line-2 overflow-hidden"><div className="absolute -top-[2px] w-2 h-[5px] bg-accent shadow-[0_0_8px_#ff7a1a]" style={{animation:"pulseFlow 2.4s linear infinite"}}/></div>}
            </div>
          );
        })}
      </div>
      <div className="flex gap-5 px-5 py-3 border-t border-line font-mono text-[11px] text-fg-3">
        <span>p50 12s</span><span>p95 38s</span><span>cost $0.03/run</span><span>SLA 99.97%</span>
      </div>
    </div>
  );
}

function ArtAgent() {
  return (
    <div className="bg-bg border border-line-2 rounded overflow-hidden mt-8">
      <div className="flex gap-3 px-3.5 py-2.5 border-b border-line bg-[#080808] font-mono text-[11px] text-fg-3">
        <span>graph.ts</span><span className="ml-auto">typescript</span>
      </div>
      <pre className="m-0 p-5 font-mono text-[12.5px] leading-[1.85] text-fg-2 overflow-x-auto whitespace-pre">{`const graph = createAgentGraph({
  nodes: {
    plan:    planNode({ model: "claude-opus-4" }),
    execute: toolNode({ tools: [search, browse, sql] }),
    review:  reviewNode({ guardrails: policy }),
    `}<span className="text-accent">commit</span>{`:  prNode({ repo })
  },
  memory: episodicMemory({ ttl: "30d" }),
  `}<span className="text-accent">observe</span>{`: ["langfuse", "sentry"]
});`}</pre>
    </div>
  );
}

function ArtGEO() {
  return (
    <div className="bg-bg border border-line-2 rounded overflow-hidden mt-8">
      <div className="flex gap-3 px-3.5 py-2.5 border-b border-line bg-[#080808] font-mono text-[11px] text-fg-3">
        <span>entity_graph · acme_corp</span><span className="ml-auto">topical authority 0.81</span>
      </div>
      <svg viewBox="0 0 600 280" className="w-full h-auto px-5 py-4 block">
        <g stroke="#2a2a2a" strokeWidth="1">
          {[[300,140,120,60],[300,140,490,50],[300,140,100,220],[300,140,510,220],[300,140,300,40],[300,140,300,240]].map(([x1,y1,x2,y2],i)=><line key={i} x1={x1} y1={y1} x2={x2} y2={y2}/>)}
        </g>
        <circle cx="300" cy="140" r="42" fill="var(--accent)" opacity="0.12"/>
        <circle cx="300" cy="140" r="22" fill="var(--accent)"/>
        <text x="300" y="144" textAnchor="middle" fill="#0a0a0a" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">acme</text>
        {([[120,60,"pricing",14],[490,50,"security",16],[100,220,"integrations",18],[510,220,"use-cases",20],[300,40,"how-it-works",12],[300,240,"comparisons",15]] as [number,number,string,number][]).map(([x,y,l,r],i)=>(
          <g key={i}><circle cx={x} cy={y} r={r} fill="#181818" stroke="#2a2a2a"/><text x={x} y={y+32} textAnchor="middle" fill="#b8b3aa" fontSize="10" fontFamily="JetBrains Mono">{l}</text></g>
        ))}
        <text x="20" y="20" fill="#76726b" fontSize="9" fontFamily="JetBrains Mono">CITED_BY → 142 LLM responses / wk</text>
      </svg>
    </div>
  );
}

function ArtAEO() {
  const rows=[{q:"best ai agent platform for fintech",share:.34,you:true},{q:"how to build an llm-native crm",share:.22,you:true},{q:"workflow automation for ops teams",share:.41,you:true},{q:"rag vs fine-tune in 2026",share:.18,you:false},{q:"tools for genai compliance",share:.27,you:true}];
  return (
    <div className="bg-bg border border-line-2 rounded overflow-hidden mt-8">
      <div className="flex gap-3 px-3.5 py-2.5 border-b border-line bg-[#080808] font-mono text-[11px] text-fg-3">
        <span>citation_share · last 30d</span><span className="ml-auto">+18.4%</span>
      </div>
      <div className="p-5 flex flex-col gap-4">
        {rows.map((r,i)=>(
          <div key={i} className="grid grid-cols-[1fr_auto] sm:grid-cols-[240px_1fr_50px] gap-3 items-center">
            <div className="font-mono text-[12px] text-fg-2 truncate">"{r.q}"</div>
            <div className="h-2 bg-bg-2 border border-line relative overflow-hidden hidden sm:block">
              <div className={`h-full ${r.you?"bg-accent shadow-[0_0_12px_rgba(255,122,26,0.12)]":"bg-[#2a2a2a]"}`} style={{width:`${r.share*100}%`,animation:"barGrow 1.2s ease-out"}}/>
            </div>
            <div className="font-mono text-[11px] text-fg text-right">{Math.round(r.share*100)}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const svc = SERVICES[active];

  return (
    <section id="services" className="border-t border-line py-24 sm:py-32">
      <div className="wrap">
        <div className="max-w-2xl mb-16">
          <span className="eyebrow">[ §02 — SERVICES ]</span>
          <h2 className="section-title">Six <em className="ital">capabilities</em>.<br/>One operating system.</h2>
          <p className="section-sub">We engineer AI operational systems — voice, automation, agents, RAG, growth, reporting. Composable, observable, and owned by you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-12 items-start">
          {/* Index */}
          <div className="flex flex-col border-t border-line">
            {SERVICES.map((s,i)=>(
              <div key={s.id} className="relative">
                <button
                  onClick={()=>setActive(i)}
                  onMouseEnter={()=>setActive(i)}
                  className={`w-full group text-left border-b border-line px-2 py-5 relative transition-all ${active===i?"pl-4 bg-linear-to-r from-accent/12 to-transparent text-fg":"text-fg-2 hover:pl-4 hover:text-fg"}`}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-0.5 bg-accent transition-transform origin-top ${active===i?"scale-y-100":"scale-y-0"}`}/>
                  <div className="grid grid-cols-[36px_1fr_auto] gap-x-4 items-center">
                    <span className={`font-mono text-[11px] ${active===i?"text-accent":"text-fg-3"}`}>{s.id}</span>
                    <span className="font-serif text-[22px] tracking-tight col-start-2">{s.title}</span>
                    {/* Arrow links directly to inner service page */}
                    <Link
                      href={s.href}
                      onClick={e=>e.stopPropagation()}
                      className={`transition-transform hover:translate-x-1 ${active===i?"text-accent":"text-fg-3 hover:text-accent"}`}
                      title={`View ${s.title} page`}
                    >→</Link>
                    <span className="font-mono text-[9.5px] text-fg-3 tracking-[0.15em] col-start-2">{s.tag}</span>
                  </div>
                </button>
              </div>
            ))}
          </div>

          {/* Card */}
          <div key={active} className="bg-bg-1 border border-line-2 p-7 sm:p-9 relative overflow-hidden" style={{animation:"cardIn .45s ease both"}}>
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-50"/>
            <div className="flex gap-3 mb-4 font-mono text-[11px]">
              <span className="text-accent">{svc.id} / 06</span>
              <span className="text-fg-3 tracking-[0.15em]">{svc.tag}</span>
            </div>
            <h3 className="font-serif text-[40px] sm:text-[44px] leading-[1.05] mb-3 font-normal">{svc.title}</h3>
            <p className="text-fg-2 text-base leading-relaxed mb-8 max-w-lg">{svc.lede}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 py-6 border-t border-b border-line">
              <div>
                <div className="font-mono text-[11px] text-fg-3 tracking-[0.15em] mb-3">// scope</div>
                <ul className="flex flex-col gap-2.5">
                  {svc.bullets.map((b,i)=>(
                    <li key={i} className="flex gap-3 items-baseline text-[14px] text-fg">
                      <span className="b-dot">+</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono text-[11px] text-fg-3 tracking-[0.15em] mb-3">// stack</div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {svc.stack.map(t=><span key={t} className="chip">{t}</span>)}
                </div>
                <div className="font-mono text-[11px] text-fg-3 tracking-[0.15em] mb-3">// engagement</div>
                <div className="flex flex-col gap-2">
                  {[["Lead time","2–4 weeks"],["Pricing","From $18k"],["Format","Fixed sprint or retainer"]].map(([k,v])=>(
                    <div key={k} className="flex justify-between font-mono text-[12px] py-2 border-b border-dashed border-line">
                      <span className="text-fg-3">{k}</span><span className="text-fg">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-0">
              {svc.artifact==="agent"&&<ArtAgent/>}
              {svc.artifact==="geo"&&<ArtGEO/>}
              {svc.artifact==="aeo"&&<ArtAEO/>}
              {svc.artifact==="auto"&&<ArtAuto/>}
            </div>

            {/* Inner page CTA */}
            <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="font-mono text-[11px] text-fg-3 leading-relaxed">
                Case studies · philosophy · deliverables · stack deep-dive
              </div>
              <Link
                href={svc.href}
                className="sol-view-btn inline-flex items-center justify-between gap-4 border border-line-2 px-5 py-3 font-mono text-[11px] tracking-[0.08em] uppercase shrink-0 hover:border-accent hover:-translate-y-0.5 transition-all group"
              >
                <span>View full service page</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
