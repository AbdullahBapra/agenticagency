"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const STACK = [
  { cat:"MODELS",            desc:"We pick per task — never per vendor. We benchmark before we commit.",      items:[{name:"Claude (Opus, Sonnet, Haiku)",use:"Default for reasoning + writing"},{name:"OpenAI (GPT-5, o4)",use:"Tool use, structured output"},{name:"Gemini Pro",use:"Long-context retrieval, multimodal"},{name:"Llama 3.3 / Qwen 2.5",use:"Self-hosted when latency or cost rules"},{name:"DeepSeek V3",use:"Background batch jobs, cheap classification"}] },
  { cat:"AGENT_FRAMEWORKS",  desc:"Boring frameworks > clever ones. We optimise for debuggability.",           items:[{name:"LangGraph",use:"Default for stateful, multi-step agents"},{name:"Mastra",use:"TypeScript-first agent runtimes"},{name:"Inngest",use:"Event-driven workflows + durable runs"},{name:"Temporal",use:"When workflows must survive anything"},{name:"BAML",use:"Schema-first prompt definitions"}] },
  { cat:"INFRA",             desc:"Hosting, queues, vectors. Pick the boring one.",                            items:[{name:"Vercel + Modal",use:"Edge UI + GPU-backed workers"},{name:"Supabase",use:"Postgres, auth, vector store, realtime"},{name:"Pinecone / Turbopuffer",use:"Vector search at scale"},{name:"Cloudflare Workers",use:"Latency-critical proxies + AI gateway"},{name:"Railway / Fly.io",use:"Long-running runtime when needed"}] },
  { cat:"OBSERVABILITY",     desc:"If you can't see it, you can't ship it.",                                   items:[{name:"Langfuse",use:"Trace every agent run, every prompt, every cost"},{name:"Braintrust",use:"Eval suites + golden-set regression"},{name:"Sentry",use:"Application errors, source-mapped"},{name:"PostHog",use:"Product analytics + LLM analytics"},{name:"Helicone",use:"Cost ceilings + prompt versioning"}] },
  { cat:"GEO_AEO_TOOLING",   desc:"Built or bought — same standard.",                                         items:[{name:"Custom crawlers (Browserbase)",use:"Headless browsing at scale"},{name:"Bright Data",use:"SERP + LLM crawler emulation"},{name:"Schema.org tooling",use:"Structured data audit + emit"},{name:"Perplexity / ChatGPT search APIs",use:"Citation share monitoring"},{name:"Ahrefs + Looker",use:"Reporting layer for clients"}] },
  { cat:"COLLAB",            desc:"How we work with your team.",                                               items:[{name:"Linear",use:"Tracked work, public to client"},{name:"GitHub",use:"Code shared from day one"},{name:"Slack Connect",use:"Async channel per engagement"},{name:"Notion / GitBook",use:"Living documentation"},{name:"Loom",use:"Async demos, every sprint review"}] },
];
const PRINCIPLES = [
  {n:"01",t:"Boring beats clever.",      d:"We pick the framework with the best logs, not the best demo."},
  {n:"02",t:"Eval before ship.",         d:"Every agent has a golden set. Regression on every PR."},
  {n:"03",t:"Cost ceilings, not budgets.",d:"Hard caps in code. We don't bill you for our bugs."},
  {n:"04",t:"Owned, not rented.",        d:"Code lives in your GitHub. We pair-program the handover."},
];

export default function StackPage() {
  const [active, setActive] = useState(0);
  const cat = STACK[active];
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="grid-bg"/><div className="page-hero-glow"/>
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs"><Link href="/">home</Link><span className="sep">/</span><span>stack</span></div>
            <span className="eyebrow">[ §01 — TOOLS WE TRUST · UPDATED Q2 2026 ]</span>
            <h1 className="page-title">The <em className="ital">stack</em>.<br/>Opinionated, not religious.</h1>
            <p className="page-sub">We&apos;ve shipped on most of the alternatives. These are the ones that survived.</p>
          </div>
        </div>
      </section>

      {/* Stack explorer */}
      <section className="py-20 sm:py-24">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-12 items-start">
            {/* Nav */}
            <div className="flex flex-col border-t border-line lg:sticky lg:top-20 reveal">
              {STACK.map((s,i)=>(
                <button key={s.cat} onClick={()=>setActive(i)} onMouseEnter={()=>setActive(i)}
                  className={`group grid grid-cols-[36px_1fr_auto] gap-3.5 items-center text-left border-b border-line px-3 py-4.5 relative transition-all ${active===i?"pl-4.5 text-fg bg-linear-to-r from-accent/12 to-transparent":"text-fg-2 hover:pl-4.5 hover:text-fg"}`}>
                  <div className={`absolute left-0 top-0 bottom-0 w-0.5 bg-accent transition-transform origin-top ${active===i?"scale-y-100":"scale-y-0"}`}/>
                  <span className={`font-mono text-[11px] ${active===i?"text-accent":"text-fg-3"}`}>{String(i+1).padStart(2,"0")}</span>
                  <span className="font-mono text-[13px] tracking-wider">{s.cat.replace("_"," ").toLowerCase()}</span>
                  <span className="font-mono text-[11px] text-fg-3">{s.items.length}</span>
                </button>
              ))}
            </div>

            {/* Card */}
            <div key={active} className="bg-bg-1 border border-line-2 p-8 relative overflow-hidden" style={{animation:"cardIn .45s ease both"}}>
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-50"/>
              <div className="pb-6 border-b border-line mb-6">
                <span className="font-mono text-[11px] text-accent tracking-widest">// {cat.cat.replace("_"," ").toLowerCase()}</span>
                <h3 className="font-serif text-[30px] leading-[1.2] mt-3 max-w-xl font-normal tracking-tight">{cat.desc}</h3>
              </div>
              <div className="flex flex-col">
                {cat.items.map((it,i)=>(
                  <div key={i} className="group grid grid-cols-[24px_1fr_auto] gap-5 items-baseline py-5 border-b border-dashed border-line last:border-0 transition-all hover:pl-2">
                    <span className="font-mono text-[12px] text-fg-3 group-hover:text-accent transition-colors">▸</span>
                    <span className="font-serif text-[22px] tracking-tight font-normal">{it.name}</span>
                    <span className="font-mono text-[12px] text-fg-2 tracking-[0.02em] hidden sm:block">{it.use}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24">
        <div className="wrap">
          <div className="max-w-xl mb-14 reveal">
            <span className="eyebrow">[ §02 — STANCE ]</span>
            <h2 className="section-title">Four <em className="ital">non-negotiables</em>.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line-2 reveal-stagger">
            {PRINCIPLES.map(p=>(
              <article key={p.n} className="group p-9 border-b border-r border-line-2 last:border-r-0 sm:nth-2:border-r-0 lg:nth-2:border-r relative transition-colors hover:bg-bg-2">
                <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400"/>
                <div className="font-mono text-[12px] text-fg-3 tracking-widest mb-4">{p.n}</div>
                <h3 className="font-serif text-[26px] font-normal leading-[1.15] mb-3">{p.t}</h3>
                <p className="text-fg-2 text-[14px] leading-relaxed">{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
