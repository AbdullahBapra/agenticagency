"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PROJECTS = [
  { id:"helix",  slug:"helix-capital-deal-memo-agent",              client:"Helix Capital",    industry:"Fintech · Series B", title:"A research agent that drafts deal memos in 90 seconds.",         year:"2026", tag:"CUSTOM_AGENTS", metric:"–84% memo drafting time",    body:"Replaced a 6-hour manual process with a multi-step agent that ingests filings, scrapes news, runs comp pulls, and writes a partner-ready first draft." },
  { id:"lumen",  slug:"lumen-labs-llm-citation-share",              client:"Lumen Labs",       industry:"Dev Tools",          title:"Default citation in 11 of 12 buying queries.",                    year:"2026", tag:"AI_GROWTH",     metric:"+340% LLM citation share",   body:"Topical authority rebuild + structured-data overhaul moved them from invisible to default-cited in Perplexity, ChatGPT search, and Claude." },
  { id:"oakroot",slug:"oakroot-health-prior-auth-automation",       client:"Oakroot Health",   industry:"Healthcare",         title:"Insurance pre-auth, automated end-to-end.",                       year:"2025", tag:"AUTOMATION",    metric:"12,400 hrs / yr saved",      body:"Durable workflow with vision-extraction, payer-rules engine, and human-in-the-loop. Replaced 9 spreadsheets and 3 contractors." },
  { id:"rover",  slug:"rover-robotics-answer-slot-ownership",       client:"Rover Robotics",   industry:"Hardware",           title:"Owning the answer in \"fleet management AI\".",                   year:"2025", tag:"AI_GROWTH",     metric:"47% answer-slot share",      body:"Query-intent harvesting at scale + answer-shaped content layer. Tracked share-of-voice across 1,400 buying queries." },
  { id:"parable",slug:"parable-editorial-rag-system",               client:"Parable",          industry:"Media",              title:"A newsroom assistant that respects the byline.",                  year:"2025", tag:"RAG",           metric:"3.1× story throughput",      body:"Editorial-safe agent that drafts research briefs, suggests sources, and never auto-publishes. Built around a strict tool-use guardrail." },
  { id:"shoal",  slug:"shoal-logistics-route-exception-automation", client:"Shoal Logistics",  industry:"Supply chain",       title:"Route exceptions, resolved before dispatch sees them.",           year:"2024", tag:"AUTOMATION",    metric:"–62% dispatch escalations",  body:"Always-on agent watching the routing system. Catches anomalies, applies the rulebook, and only pages a human when the rulebook doesn't cover it." },
];

function Cover({ id }: { id: string }) {
  if (id==="helix") return <svg viewBox="0 0 600 380" className="block w-full h-auto"><rect width="600" height="380" fill="#0e0e0e"/>{[340,450,510,290,560,400,230,480,310,420,460,250,530,380].map((x2,i)=><line key={i} x1="40" y1={50+i*22} x2={x2} y2={50+i*22} stroke="#1f1f1f" strokeWidth="1"/>)}<rect x="40" y="50" width="80" height="280" fill="var(--accent)" opacity="0.9"/><rect x="130" y="120" width="60" height="210" fill="#2a2a2a"/><rect x="200" y="80" width="60" height="250" fill="#3a3a3a"/><rect x="270" y="160" width="60" height="170" fill="#2a2a2a"/><rect x="340" y="40" width="60" height="290" fill="var(--accent)" opacity="0.4"/><rect x="410" y="100" width="60" height="230" fill="#2a2a2a"/><rect x="480" y="180" width="60" height="150" fill="#3a3a3a"/><text x="40" y="40" fontFamily="JetBrains Mono" fontSize="10" fill="#76726b">DEAL_VOLUME · Q4 2025 → Q2 2026</text></svg>;
  if (id==="lumen") return <svg viewBox="0 0 600 380" className="block w-full h-auto"><rect width="600" height="380" fill="#0e0e0e"/><g stroke="#1f1f1f" strokeWidth="1">{Array.from({length:30}).map((_,i)=><line key={i} x1={i*22} y1="0" x2={i*22} y2="380"/>)}</g><circle cx="300" cy="190" r="100" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.5"/><circle cx="300" cy="190" r="60" fill="var(--accent)" opacity="0.18"/><circle cx="300" cy="190" r="22" fill="var(--accent)"/>{([[120,80],[480,90],[110,310],[490,300],[300,40],[300,340]] as [number,number][]).map(([x,y],i)=><g key={i}><line x1="300" y1="190" x2={x} y2={y} stroke="#3a3a3a" strokeWidth="1"/><circle cx={x} cy={y} r="14" fill="#181818" stroke="#2a2a2a"/></g>)}</svg>;
  if (id==="oakroot") return <svg viewBox="0 0 600 380" className="block w-full h-auto"><rect width="600" height="380" fill="#0e0e0e"/>{[0,1,2,3].map(i=><g key={i}><rect x={50+i*135} y="140" width="100" height="100" fill={i===1?"var(--accent)":"#181818"} stroke={i===1?"var(--accent)":"#2a2a2a"}/><text x={100+i*135} y="195" fontFamily="JetBrains Mono" fontSize="9" textAnchor="middle" fill={i===1?"#1a0f00":"#b8b3aa"}>step_{i+1}</text></g>)}{[0,1,2].map(i=><line key={i} x1={150+i*135} y1="190" x2={185+i*135} y2="190" stroke="var(--accent)" strokeWidth="2"/>)}<text x="50" y="80" fontFamily="JetBrains Mono" fontSize="10" fill="#76726b">PRE_AUTH_PIPELINE · 99.97% SLA</text></svg>;
  if (id==="rover") return <svg viewBox="0 0 600 380" className="block w-full h-auto"><rect width="600" height="380" fill="#0e0e0e"/>{[0.47,0.31,0.22,0.18,0.14,0.09].map((v,i)=><g key={i}><rect x="60" y={60+i*48} width={460*v} height="22" fill={i===0?"var(--accent)":"#2a2a2a"}/><text x="60" y={56+i*48} fontFamily="JetBrains Mono" fontSize="9" fill="#76726b">QUERY_{i+1}</text><text x={70+460*v} y={76+i*48} fontFamily="JetBrains Mono" fontSize="10" fill={i===0?"var(--accent)":"#b8b3aa"}>{Math.round(v*100)}%</text></g>)}</svg>;
  if (id==="parable") return <svg viewBox="0 0 600 380" className="block w-full h-auto"><rect width="600" height="380" fill="#0e0e0e"/><text x="40" y="180" fontFamily="Instrument Serif" fontSize="120" fill="var(--accent)" fontStyle="italic">&quot;</text>{[100,130,160,190,220,250].map((y,i)=><rect key={i} x="100" y={y} width={i===3?280:i===5?200:380} height="3" fill={i===3?"var(--accent)":"#2a2a2a"}/>)}<text x="100" y="300" fontFamily="JetBrains Mono" fontSize="10" fill="#76726b">— editorial assistant · v2.1</text></svg>;
  if (id==="shoal") return <svg viewBox="0 0 600 380" className="block w-full h-auto"><rect width="600" height="380" fill="#0e0e0e"/><path d="M 30 320 Q 150 200 280 240 T 570 80" fill="none" stroke="var(--accent)" strokeWidth="2"/><path d="M 30 340 Q 150 300 280 310 T 570 280" fill="none" stroke="#3a3a3a" strokeDasharray="4 4"/>{([[80,300],[180,230],[300,240],[420,180],[540,100]] as [number,number][]).map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" fill="var(--accent)"/>)}<text x="30" y="40" fontFamily="JetBrains Mono" fontSize="10" fill="#76726b">EXCEPTIONS_RESOLVED · 30d rolling</text></svg>;
  return null;
}

const TAGS = ["ALL","VOICE","AUTOMATION","CUSTOM_AGENTS","RAG","AI_GROWTH","BI"];

export default function WorkPage() {
  const [filter, setFilter] = useState("ALL");
  const list = filter==="ALL"?PROJECTS:PROJECTS.filter(p=>p.tag===filter);

  return (
    <>
      <Navbar active="work" />

      {/* Hero */}
      <section className="page-hero">
        <div className="grid-bg"/><div className="page-hero-glow"/>
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs"><Link href="/">home</Link><span className="sep">/</span><span>results</span></div>
            <span className="eyebrow">[ SELECTED ENGAGEMENTS ]</span>
            <h1 className="page-title">Things we <em className="ital">shipped</em>.<br/>Not pitched.</h1>
            <p className="page-sub">Six engagements out of forty-something. The rest are under NDA — happy to walk you through them on a call.</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-bg-1 border-b border-line py-12 reveal">
        <div className="wrap">
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-line">
            {[{v:"42",sup:"+",k:"SHIPPED PROJECTS",d:"across fintech, healthcare, dev tools, supply chain"},{v:"4.2",sup:"×",k:"AVG PRODUCTIVITY LIFT",d:"measured across all retainers in the last 12 months"},{v:"11",sup:"d",k:"MEDIAN TIME TO SHIP",d:"from kickoff to a working prototype in production"},{v:"71",k:"RETAINER NPS",d:"measured quarterly across active retainer clients"}].map((s,i)=>(
              <div key={i} className={`p-7 ${i===0||i===2?"border-r border-line":i===1?"lg:border-r lg:border-line":""} transition-colors hover:bg-bg-2`}>
                <div className="font-serif text-[56px] leading-none tracking-[-0.025em] mb-3">{s.v}{s.sup&&<span className="text-[22px] text-accent ml-0.5 align-super">{s.sup}</span>}</div>
                <div className="font-mono text-[10px] text-fg-3 tracking-[0.15em] mb-2">{s.k}</div>
                <div className="text-[12px] text-fg-2 leading-relaxed max-w-56">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="border-b border-line py-10">
        <div className="wrap">
          <div className="flex flex-wrap gap-2.5 items-center reveal">
            <span className="font-mono text-[11px] text-fg-3 tracking-widest mr-1.5">FILTER //</span>
            {TAGS.map(t=>(
              <button key={t} onClick={()=>setFilter(t)} className={`font-mono text-[11px] tracking-[0.06em] px-3.5 py-2 border flex items-center gap-2 transition-all ${filter===t?"bg-accent text-[#1a0f00] border-accent":"border-line-2 text-fg-2 hover:text-fg hover:border-fg-3"}`}>
                {t.replace("_"," ").toLowerCase()}
                <span className={`text-[10px] opacity-70 ${filter===t?"text-[#1a0f00]":""}`}>{t==="ALL"?PROJECTS.length:PROJECTS.filter(p=>p.tag===t).length}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Work list */}
      <section className="py-16 sm:py-20">
        <div className="wrap flex flex-col">
          {list.map((p,i)=>(
            <article key={p.id} className={`reveal grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center py-14 border-b border-line ${i%2?"lg:[&_.cover]:order-2":""}`}>
              <div className="cover border border-line-2 relative overflow-hidden transition-all hover:border-accent hover:-translate-y-1">
                <Cover id={p.id}/>
                <div className="absolute bottom-3 left-3.5 flex gap-2 font-mono text-[10px] text-fg-3 tracking-widest">
                  <span>{p.year}</span><span>·</span><span>{p.tag.replace("_"," ").toLowerCase()}</span>
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] text-fg-3 mb-4 tracking-widest">{String(i+1).padStart(2,"0")} / {String(list.length).padStart(2,"0")}</div>
                <div className="font-mono text-[11px] text-accent mb-3 tracking-[0.06em]">{p.client} <span className="text-fg-3">— {p.industry}</span></div>
                <h3 className="font-serif text-[clamp(28px,3.4vw,48px)] leading-[1.1] mb-4 font-normal tracking-tight">{p.title}</h3>
                <p className="text-fg-2 text-[15px] leading-relaxed max-w-lg mb-6">{p.body}</p>
                <div className="py-4 border-t border-b border-dashed border-line mb-5 flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] text-fg-3 tracking-widest">↳ outcome</span>
                  <span className="font-serif text-[28px] text-accent">{p.metric}</span>
                </div>
                <Link
                  href={`/work/${p.slug}`}
                  className="sol-view-btn inline-flex items-center justify-between gap-4 border border-line-2 px-5 py-3 font-mono text-[11px] tracking-[0.08em] uppercase hover:border-accent hover:-translate-y-0.5 transition-all group"
                >
                  <span>Read case study</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quotes */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24 reveal">
        <div className="wrap">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow">[ §03 — WHAT CLIENTS SAY ]</span>
            <h2 className="section-title">In their <em className="ital">words</em>.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[{q:"Shipped a working agent in 9 days that replaced a process our team had been chipping at for 8 months. Then they trained us to maintain it.",who:"Maya Okafor",role:"VP Engineering · Helix Capital"},{q:"We went from zero LLM citations to default answer in our category. The dashboard alone justified the retainer.",who:"Daniel Reiss",role:"Head of Growth · Lumen Labs"}].map((q,i)=>(
              <figure key={i} className="m-0 pt-6 border-t border-accent">
                <blockquote className="font-serif text-[22px] leading-[1.4] tracking-tight mb-5 text-fg">&quot;{q.q}&quot;</blockquote>
                <figcaption className="flex flex-wrap gap-3 items-baseline">
                  <span className="font-medium text-[13px] text-fg">{q.who}</span>
                  <span className="font-mono text-[11px] text-fg-3">{q.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24 reveal">
        <div className="wrap flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <h2 className="font-serif font-normal text-[clamp(36px,6vw,80px)] leading-none tracking-[-0.02em]">Yours could be next.</h2>
          <Link className="cta-primary big shrink-0" href="/#contact"><span>Start a project</span><span className="arr">→</span></Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
