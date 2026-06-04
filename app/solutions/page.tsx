import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SOLUTIONS } from "@/lib/solutions";

export const metadata = { title:"Solutions — agenticbuilders", description:"12 high-demand AI automation systems for healthcare, real estate, e-commerce, legal, SaaS and more." };

export default function SolutionsPage() {
  return (
    <>
      <Navbar active="solutions" />
      <section className="page-hero">
        <div className="grid-bg"/><div className="page-hero-glow"/>
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs"><Link href="/">home</Link><span className="sep">/</span><span>solutions</span></div>
            <span className="eyebrow">[ §01 — BY FUNCTION · 12 PROVEN SYSTEMS ]</span>
            <h1 className="page-title">The automations people <em className="ital">actually</em> need.</h1>
            <p className="page-sub">Analyzed from search intent, support queues, and 40+ engagements. Each system has a proven playbook and documented outcomes.</p>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="bg-bg-1 border-b border-line">
        <div className="wrap">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {[{v:"12",k:"proven systems"},{v:"40+",k:"industries served"},{v:"200+",k:"implementations"},{v:"$1.4M",k:"avg annual savings"}].map((s,i)=>(
              <div key={i} className={`flex items-baseline gap-2.5 py-5 px-5 sm:px-8 ${i===0||i===2?"border-r border-line":i===1?"sm:border-r sm:border-line":""}`}>
                <span className="font-serif text-[32px] text-accent leading-none">{s.v}</span>
                <span className="font-mono text-[11px] text-fg-3 tracking-[0.08em]">{s.k}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-16 sm:py-20">
        <div className="wrap">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line reveal-stagger">
            {SOLUTIONS.map((s,i)=>(
              <article key={s.slug} className="sol-card border-r border-line sm:even:border-r-0 lg:nth-[2n]:border-r lg:nth-[3n]:border-r-0">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[11px] text-fg-3 tracking-widest">{s.num} / {String(SOLUTIONS.length).padStart(2,"0")}</span>
                  <div className="flex flex-wrap gap-1 justify-end max-w-45">
                    {s.industries.slice(0,3).map(ind=><span key={ind} className="font-mono text-[9px] px-1.5 py-0.5 border border-line-2 text-fg-3 bg-bg-2 rounded-sm">{ind}</span>)}
                    {s.industries.length>3&&<span className="font-mono text-[9px] px-1.5 py-0.5 border border-line-2 text-fg-3 bg-bg-2 rounded-sm">+{s.industries.length-3}</span>}
                  </div>
                </div>
                <h2 className="font-serif text-[26px] leading-[1.1] mb-2.5 font-normal tracking-tight">{s.title}</h2>
                <p className="text-fg-2 text-[13px] leading-relaxed mb-5 flex-1">{s.desc}</p>
                <div className="flex items-baseline gap-2.5 pt-3.5 border-t border-dashed border-line">
                  <span className="font-serif text-[28px] text-accent leading-none">{s.cardOutcomeV}</span>
                  <span className="font-mono text-[10px] text-fg-3 tracking-[0.08em]">{s.cardOutcomeK}</span>
                </div>
                <Link href={`/solutions/${s.slug}`} className="sol-view-btn mt-5 flex items-center justify-between gap-3 border border-line-2 px-4 py-3 font-mono text-[11px] tracking-[0.08em] uppercase w-full group hover:border-accent hover:-translate-y-0.5 transition-all">
                  <span>View system</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reveal border-t border-line bg-bg-1 py-20">
        <div className="wrap">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
            <div>
              <h2 className="section-title">Don&apos;t see your use case?</h2>
              <p className="text-fg-2 text-base mt-3 max-w-md">We&apos;ve built bespoke automation for legal, RevOps, logistics, and more. Tell us what&apos;s manual.</p>
            </div>
            <Link className="cta-primary big shrink-0" href="/free-audit"><span>Get a free audit</span><span className="arr">→</span></Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
