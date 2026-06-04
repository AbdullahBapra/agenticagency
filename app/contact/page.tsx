"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PILLARS = [
  { id:"voice",      ttl:"VOICE AGENTS",    dsc:"Receptionist, outbound, IVR replacement" },
  { id:"support",    ttl:"SUPPORT AGENTS",  dsc:"Email, chat, ticket triage", defaultOn:true },
  { id:"automation", ttl:"AUTOMATION HUBS", dsc:"n8n, Temporal, custom orchestration" },
  { id:"reporting",  ttl:"REPORTING + BI",  dsc:"Auto-reports, internal dashboards" },
  { id:"rag",        ttl:"RAG / KNOWLEDGE", dsc:"Internal Q&A, doc search, onboarding" },
  { id:"notsure",    ttl:"NOT SURE YET",    dsc:"Help me figure out what to build" },
];

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>(["support"]);
  const [sent, setSent] = useState(false);
  const toggle = (id: string) => setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);

  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="grid-bg"/><div className="page-hero-glow"/>
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs"><Link href="/">home</Link><span className="sep">/</span><span>contact</span></div>
            <span className="eyebrow">[ START A CONVERSATION ]</span>
            <h1 className="page-title">Tell us what&apos;s <em className="ital">manual</em>.</h1>
            <p className="page-sub">The audit is the fastest way in. But if you&apos;d rather just talk, this form goes straight to Priya. She replies within a business day.</p>
          </div>
        </div>
      </section>

      {/* Status strip */}
      <div className="bg-bg-1 border-b border-line">
        <div className="wrap">
          <div className="flex flex-wrap gap-x-8 gap-y-3 py-5">
            {[{dot:"green",label:"STUDIO STATUS:",v:"ACCEPTING Q3 ENGAGEMENTS"},{label:"CURRENT WAITLIST:",v:"~3 WEEKS"},{label:"RESPONSE TIME:",v:"< 1 BUSINESS DAY"},{dot:"yellow",label:"Q3 SLOTS:",v:"3 / 8 REMAINING"}].map((s,i)=>(
              <div key={i} className="flex items-center gap-3 font-mono text-[12px] text-fg-2 tracking-[0.05em]">
                {s.dot&&<span className={`w-2 h-2 rounded-full ${s.dot==="green"?"bg-green shadow-[0_0_12px_#4ade80]":"bg-yellow shadow-[0_0_12px_#fbbf24]"}`}/>}
                {s.label} <span className="text-accent">{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form + sidebar */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-start">
            {/* Left – form */}
            <div>
              <span className="eyebrow">[ FORM · 90 SECONDS ]</span>
              <h2 className="section-title">Project <em className="ital">brief</em>.</h2>
              {!sent?(
                <form className="flex flex-col gap-6 mt-2" onSubmit={e=>{e.preventDefault();setSent(true);}}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5"><label className="font-mono text-[10.5px] text-fg-3 tracking-widest uppercase">Your name</label><input type="text" required placeholder="Jane Doe" className="bg-bg-1 border border-line-2 px-3.5 py-3 text-fg text-[14px] outline-none focus:border-accent transition-colors"/></div>
                    <div className="flex flex-col gap-1.5"><label className="font-mono text-[10.5px] text-fg-3 tracking-widest uppercase">Work email</label><input type="email" required placeholder="jane@acme.com" className="bg-bg-1 border border-line-2 px-3.5 py-3 text-fg text-[14px] outline-none focus:border-accent transition-colors"/></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5"><label className="font-mono text-[10.5px] text-fg-3 tracking-widest uppercase">Company</label><input type="text" placeholder="Acme Inc." className="bg-bg-1 border border-line-2 px-3.5 py-3 text-fg text-[14px] outline-none focus:border-accent transition-colors"/></div>
                    <div className="flex flex-col gap-1.5"><label className="font-mono text-[10.5px] text-fg-3 tracking-widest uppercase">Company size</label>
                      <select className="bg-bg-1 border border-line-2 px-3.5 py-3 text-fg text-[14px] outline-none focus:border-accent transition-colors font-mono appearance-none">
                        {["1–10","11–50","51–200","201–1000","1000+"].map(o=><option key={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10.5px] text-fg-3 tracking-widest uppercase">What systems are you considering?</label>
                    <div className="flex flex-col gap-2.5 mt-1">
                      {PILLARS.map(p=>{
                        const on=selected.includes(p.id);
                        return (
                          <button key={p.id} type="button" onClick={()=>toggle(p.id)} className={`flex items-start gap-3 p-3 border text-left transition-all ${on?"border-accent bg-accent/12":"border-line-2 hover:border-accent hover:bg-bg-1"}`}>
                            <span className={`w-3.5 h-3.5 border shrink-0 mt-0.5 relative ${on?"border-accent bg-accent":"border-line-2"}`}>
                              {on&&<span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-bg leading-none">✓</span>}
                            </span>
                            <span><div className="font-mono text-[11.5px] text-fg tracking-[0.05em]">{p.ttl}</div><div className="text-[12px] text-fg-3 mt-0.5">{p.dsc}</div></span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10.5px] text-fg-3 tracking-widest uppercase">What&apos;s the most manual thing your team does right now?</label>
                    <textarea required rows={5} placeholder="Be specific. Example: 'We have 2 reps who spend ~30h/week answering the same 12 questions...'" className="bg-bg-1 border border-line-2 px-3.5 py-3 text-fg text-[14px] outline-none focus:border-accent transition-colors resize-y leading-relaxed"/>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-[11px] text-fg-3">PGP key on request · NDA available</span>
                    <button type="submit" className="btn-primary">SEND BRIEF</button>
                  </div>
                </form>
              ):(
                <div className="flex flex-col gap-6 pt-4">
                  <div style={{animation:"pop .6s cubic-bezier(.2,.7,.2,1) both"}}>
                    <svg viewBox="0 0 60 60" width="48" height="48"><circle cx="30" cy="30" r="28" fill="none" stroke="var(--accent)" strokeWidth="1.5"/><path d="M 18 31 L 27 40 L 44 22" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h2 className="font-serif font-normal text-[clamp(36px,5vw,56px)] leading-none">Brief received.</h2>
                  <p className="text-fg-2 text-base max-w-md">We&apos;ll reply within one business day with a scoped proposal or an honest no-fit.</p>
                  <div className="flex gap-6 items-center"><Link className="cta-primary" href="/work"><span>See our work</span><span className="arr">→</span></Link><Link className="font-mono text-[12px] text-fg-2 hover:text-accent transition-colors" href="/insights">Read field notes →</Link></div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-8 lg:sticky lg:top-24">
              {[{lbl:"// FASTER ROUTE",h:"Skip the form. Take the audit.",p:"A 5-minute structured intake that returns a personalized roadmap, ROI projection — automatically.",link:"/free-audit",linkLabel:"START FREE AUDIT →"},{lbl:"// LIVE",h:"Book a 30-minute discovery call.",p:"Direct calendar. Priya runs it. No deck pitch — we ask about your stack, your bottleneck, your team.",link:"/book",linkLabel:"VIEW CALENDAR →"},{lbl:"// DIRECT",h:"Reach a human.",mono:true,rows:[["Email","hello@agenticbuilders.dev"],["Discord","agenticbuilders"],["GitHub","@agenticbuilders"],["Signal","on request"]]}].map((c,i)=>(
                <div key={i} className="border border-line-2 bg-bg-1 p-7">
                  <div className="font-mono text-[11px] text-accent tracking-widest mb-2.5">{c.lbl}</div>
                  <h3 className="font-serif text-2xl font-normal mb-3">{c.h}</h3>
                  {c.p&&<p className="text-fg-2 text-[13.5px] leading-relaxed mb-4">{c.p}</p>}
                  {c.link&&<Link href={c.link} className="font-mono text-[12.5px] text-accent hover:underline">{c.linkLabel}</Link>}
                  {c.rows&&<div className="font-mono text-[13px] leading-[1.85]">{c.rows.map(([k,v])=><div key={k}><span className="text-fg-3">{k} · </span>{v}</div>)}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <span className="eyebrow">[ DISTRIBUTED ]</span>
          <h2 className="section-title">Three <em className="ital">time zones</em>, one studio.</h2>
          <p className="section-sub">No HQ. Coverage across the working day means a system that pages at 3am Berlin time wakes someone whose lunch is just ending.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-line mt-14 border border-line">
            {[{code:"// 01 / EU · CET",city:"Berlin",lead:"Adrien",hours:"09:00–18:00 CET",focus:"Engineering, voice",time:"14:32"},{code:"// 02 / NA · EST",city:"Toronto",lead:"Maya",hours:"09:00–18:00 EST",focus:"RAG, observability",time:"08:32"},{code:"// 03 / APAC · JST",city:"Tokyo",lead:"Rin",hours:"10:00–19:00 JST",focus:"Agent orchestration",time:"22:32"}].map((o)=>(
              <div key={o.city} className="bg-bg p-8">
                <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-2">{o.code}</div>
                <div className="font-serif text-[36px] leading-none mb-4">{o.city}</div>
                <div className="font-mono text-[11.5px] text-fg-2 leading-[1.7]">
                  <div><span className="text-fg-3">LEAD · </span>{o.lead}</div>
                  <div><span className="text-fg-3">HOURS · </span>{o.hours}</div>
                  <div><span className="text-fg-3">FOCUS · </span>{o.focus}</div>
                </div>
                <div className="font-mono text-[12px] text-accent mt-4 pt-4 border-t border-dashed border-line-2">● {o.time} LOCAL TIME</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
