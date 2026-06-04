import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";

const TIERS = [
  { name:"Audit",    price:"$0",    period:"free · 30 min",   tag:"STARTER", featured:false, desc:"A no-pitch diagnostic. We map the highest-ROI automation in your business.", feats:["30-minute strategy call","Written opportunity map","3 quick-win recommendations","No commitment"],             cta:"Book free audit",  href:"/free-audit" },
  { name:"Sprint",   price:"$18k",  period:"fixed · 2 weeks", tag:"POPULAR", featured:true,  desc:"A working prototype in production. Real data, real users, real numbers.",         feats:["Discovery + scope","Working agent / automation","Eval suite + cost model","Handover docs","Optional retainer rollover"], cta:"Start a sprint",   href:"/free-audit" },
  { name:"Retainer", price:"$35k+", period:"/ month",         tag:"SCALE",   featured:false, desc:"Embedded team. We operate, iterate, and own the outcomes alongside you.",          feats:["2–3 senior builders","Quarterly roadmap","Shared dashboards","Outcome-based fee (m4+)","On-call SLA"],  cta:"Discuss retainer", href:"/free-audit" },
];
const FAQS = [
  { q:"// what's included in every engagement",   a:"Code in your repo · evals · cost ceilings · runbook · pair-programmed handover · access to Linear/Slack" },
  { q:"// what's billed-through at cost",          a:"Model API usage · cloud infra · third-party tools. We never mark up. Receipts on request." },
  { q:"// outcome-based fee",                      a:"Available from month 4 of retainer. Portion of fee tied to a measurable: ops hours saved, citation share, throughput shipped." },
];
export const metadata = { title:"Pricing — agenticbuilders" };

export default function PricingPage() {
  return (
    <>
      <Navbar active="pricing" />
      <PageHero crumb="pricing" eyebrow="[ §01 — TRANSPARENT PRICING ]" title="Pricing without" italWord="bullshit" sub="Three ways to work with us. Pick the one that matches your risk appetite. Switch up after 30 days if you want." />

      <section className="py-16 sm:py-20">
        <div className="wrap">
          {/* Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20 reveal-stagger">
            {TIERS.map((t)=>(
              <article key={t.name} className={`relative flex flex-col p-8 sm:p-9 border transition-all hover:-translate-y-1 ${t.featured?"border-accent bg-linear-to-b from-accent/12 to-bg-1":"border-line-2 bg-bg-1 hover:border-fg-3"}`}>
                {t.featured&&<div className="absolute top-0 left-0 right-0 h-0.5 bg-accent"/>}
                <div className="font-mono text-[10px] text-accent tracking-[0.18em] mb-3">{t.tag}</div>
                <h3 className="font-serif text-[32px] mb-5 font-normal leading-none">{t.name}</h3>
                <div className="flex items-baseline gap-2.5 pb-6 border-b border-line mb-6">
                  <span className="font-serif text-[56px] leading-none tracking-[-0.025em] text-fg">{t.price}</span>
                  <span className="font-mono text-[11px] text-fg-3">{t.period}</span>
                </div>
                <p className="text-fg-2 text-[14px] leading-relaxed mb-6 min-h-[60px]">{t.desc}</p>
                <ul className="flex flex-col gap-2.5 mb-7 flex-1">
                  {t.feats.map(f=><li key={f} className="flex items-baseline gap-2.5 text-fg text-[13px]"><span className="b-dot">+</span>{f}</li>)}
                </ul>
                <Link href={t.href} className={`inline-flex items-center justify-center gap-3 py-3.5 px-4.5 font-mono text-[12px] tracking-[0.06em] uppercase transition-all ${t.featured?"bg-accent text-[#1a0f00] border border-accent hover:shadow-[0_0_30px_rgba(255,122,26,0.3)] hover:-translate-y-0.5":"border border-fg-2 text-fg hover:bg-fg hover:text-bg"}`}>
                  <span>{t.cta}</span><span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </article>
            ))}
          </div>

          {/* FAQ rows */}
          <div className="border-t border-line reveal">
            {FAQS.map((f,i)=>(
              <div key={i} className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4 md:gap-10 py-7 border-b border-line items-baseline">
                <div className="font-mono text-[12px] text-accent tracking-[0.06em]">{f.q}</div>
                <div className="text-fg-2 text-base leading-relaxed max-w-2xl">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Not sure which tier?" sub="Take the free audit. We'll tell you which tier fits — even if the answer is none of them." ctaLabel="Free audit" />
      <Footer />
    </>
  );
}
