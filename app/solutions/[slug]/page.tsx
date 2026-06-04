import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SOLUTIONS, getSolutionBySlug } from "@/lib/solutions";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSolutionBySlug(slug);
  if (!s) return {};
  return { title: `${s.title} — agenticbuilders`, description: s.sub };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSolutionBySlug(slug);
  if (!s) notFound();
  const total = String(SOLUTIONS.length).padStart(2, "0");

  return (
    <>
      <Navbar active="solutions" />

      {/* ── Hero ── */}
      <section className="page-hero">
        <div className="grid-bg" /><div className="page-hero-glow" />
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs">
              <Link href="/">home</Link><span className="sep">/</span>
              <Link href="/solutions">solutions</Link><span className="sep">/</span>
              <span>{s.title.toLowerCase()}</span>
            </div>
            <span className="eyebrow">[ SOLUTION {s.num} / {total} · {s.industries.slice(0,2).join(" & ").toUpperCase()} ]</span>
            <h1 className="page-title">{s.heroRest} <em className="ital">{s.heroItal}</em></h1>
            <p className="page-sub">{s.sub}</p>
            <div className="flex flex-wrap gap-2.5 mt-8">
              <span className="font-mono text-[11px] px-3.5 py-1.5 border border-accent text-accent bg-accent/12">{s.cardOutcomeV} {s.cardOutcomeK}</span>
              {s.industries.slice(0,4).map(ind=><span key={ind} className="font-mono text-[11px] px-3.5 py-1.5 border border-line-2 text-fg-2 bg-bg-1">{ind}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="max-w-lg">
              <span className="eyebrow">{s.problemEyebrow}</span>
              <h2 className="font-serif font-normal text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mt-4 mb-5 text-fg">
                {s.problemTitle} <em className="ital">{s.problemItal}</em>
              </h2>
              <p className="text-fg-2 text-base leading-relaxed">{s.problemBody}</p>
            </div>
            <div className="flex flex-col">
              {s.problems.map((p,i)=>(
                <div key={i} className={`flex gap-4 items-start py-4 border-b border-line ${i===0?"border-t":""}`}>
                  <span className="font-mono text-[13px] text-yellow w-5 shrink-0 mt-0.5">{p.icon}</span>
                  <span className="text-[14px] text-fg-2 leading-relaxed [&_strong]:text-fg [&_strong]:font-medium" dangerouslySetInnerHTML={{__html:p.text}} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow">[ HOW IT WORKS ]</span>
          <h2 className="section-title reveal">{s.systemTitle.split(" ").slice(0,-1).join(" ")} <em className="ital">{s.systemTitle.split(" ").pop()}</em></h2>
          <div className="flex flex-col max-w-3xl">
            {s.steps.map((step,i)=>(
              <div key={i} className="si-step grid grid-cols-[56px_1fr] gap-6 py-7 border-b border-line last:border-0 reveal">
                <div className="w-14 h-14 border border-accent flex items-center justify-center font-mono text-[13px] text-accent shrink-0 bg-accent/12">{String(i+1).padStart(2,"0")}</div>
                <div className="pt-3.5">
                  <div className="font-mono text-[10px] text-accent tracking-[0.15em] uppercase mb-2">{step.label}</div>
                  <h3 className="font-serif text-2xl font-normal mb-2">{step.title}</h3>
                  <p className="text-fg-2 text-[14px] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Outcomes ── */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow">[ DOCUMENTED OUTCOMES ]</span>
          <h2 className="section-title reveal">What <em className="ital">actually</em> happens.</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-line mt-12 reveal-stagger">
            {s.outcomes.map((o,i)=>(
              <div key={i} className={`py-8 px-6 transition-colors hover:bg-bg-1 ${i===0||i===2?"border-r border-line":i===1?"lg:border-r lg:border-line":""}`}>
                <div className="font-serif text-[60px] leading-none tracking-[-0.025em] text-accent mb-3">{o.v}</div>
                <div className="font-mono text-[11px] text-fg-3 tracking-widest uppercase mb-2">{o.k}</div>
                <div className="text-[13px] text-fg-2 leading-relaxed">{o.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who it's for ── */}
      <section className="border-t border-line py-16 sm:py-20 reveal">
        <div className="wrap">
          <span className="eyebrow">[ WHO THIS IS FOR ]</span>
          <h2 className="section-title">Built for these <em className="ital">teams.</em></h2>
          <div className="flex flex-wrap gap-3 mt-9">
            {s.forIndustries.map(ind=>(
              <div key={ind} className="si-for-chip font-mono text-[13px] py-3 px-5 border border-line-2 text-fg bg-bg-1 flex items-center gap-2.5">{ind}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack ── */}
      <section className="border-t border-line bg-bg-1 py-16 sm:py-20 reveal">
        <div className="wrap">
          <span className="eyebrow">[ TECHNOLOGY ]</span>
          <h2 className="section-title">What we <em className="ital">build with.</em></h2>
          <p className="section-sub">Boring beats clever. Every tool chosen for debuggability and production track record — not for its demo.</p>
          <div className="flex flex-wrap gap-2.5 mt-8">
            {s.stack.map(t=><span key={t} className="font-mono text-[12px] px-4 py-2 border border-line-2 text-fg-2 bg-bg-2 rounded-sm hover:border-accent hover:text-accent transition-colors">{t}</span>)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-line py-24 sm:py-32 relative overflow-hidden">
        <div className="si-cta-glow" />
        <div className="wrap relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <span className="font-mono text-[11px] text-accent tracking-[0.15em] uppercase block mb-5">[ WANT THIS SYSTEM? ]</span>
            <h2 className="font-serif font-normal text-[clamp(44px,6vw,80px)] leading-[0.95] tracking-[-0.025em] mb-6">
              {s.ctaTitle} <em className="ital">{s.ctaItal}</em>
            </h2>
            <p className="text-fg-2 text-lg leading-relaxed max-w-xl mx-auto mb-10">{s.ctaSub}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link className="cta-primary big" href="/free-audit"><span>Start with a free audit</span><span className="arr">→</span></Link>
              <Link href="/book" className="font-mono text-[13px] text-fg-2 hover:text-fg transition-colors flex items-center gap-2">Or book a 30-min call →</Link>
            </div>
            <p className="font-mono text-[11px] text-fg-3 mt-6 tracking-[0.06em]">Free audit · No commitment · Response in &lt; 48h</p>
          </div>
        </div>
      </section>

      {/* ── Related ── */}
      <section className="border-t border-line bg-bg-1 py-16 sm:py-20">
        <div className="wrap">
          <span className="eyebrow">[ OFTEN PAIRED WITH ]</span>
          <h2 className="section-title reveal">Related <em className="ital">systems.</em></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line mt-10 reveal-stagger">
            {SOLUTIONS.filter(x=>x.slug!==s.slug).slice(0,3).map((rel)=>(
              <article key={rel.slug} className="sol-card border-r border-line sm:nth-2:border-r-0 last:border-r-0 lg:nth-2:border-r">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[11px] text-fg-3 tracking-widest">{rel.num} / {total}</span>
                  <div className="flex flex-wrap gap-1 justify-end max-w-45">
                    {rel.industries.slice(0,2).map(ind=><span key={ind} className="font-mono text-[9px] px-1.5 py-0.5 border border-line-2 text-fg-3 bg-bg-2 rounded-sm">{ind}</span>)}
                  </div>
                </div>
                <h2 className="font-serif text-[22px] leading-[1.1] mb-2.5 font-normal">{rel.title}</h2>
                <p className="text-fg-2 text-[13px] leading-relaxed mb-5 flex-1">{rel.desc}</p>
                <div className="flex items-baseline gap-2 pt-3.5 border-t border-dashed border-line">
                  <span className="font-serif text-[26px] text-accent leading-none">{rel.cardOutcomeV}</span>
                  <span className="font-mono text-[10px] text-fg-3">{rel.cardOutcomeK}</span>
                </div>
                <Link href={`/solutions/${rel.slug}`} className="sol-view-btn mt-5 flex items-center justify-between gap-3 border border-line-2 px-4 py-3 font-mono text-[11px] tracking-[0.08em] uppercase w-full group hover:border-accent hover:-translate-y-0.5 transition-all">
                  <span>View system</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
