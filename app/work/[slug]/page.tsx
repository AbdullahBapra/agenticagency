import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/case-studies";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};
  return {
    title:       cs.metaTitle,
    description: cs.metaDesc,
    keywords:    cs.keywords.join(", "),
    openGraph: {
      title:       cs.metaTitle,
      description: cs.metaDesc,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const others = CASE_STUDIES.filter((x) => x.slug !== cs.slug).slice(0, 3);

  return (
    <>
      <Navbar active="work" />

      {/* ── Hero ── */}
      <section className="page-hero">
        <div className="grid-bg" /><div className="page-hero-glow" />
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs">
              <Link href="/">home</Link><span className="sep">/</span>
              <Link href="/work">results</Link><span className="sep">/</span>
              <span>{cs.client.toLowerCase()}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-5 mt-4">
              <span className="font-mono text-[10px] px-3 py-1.5 border border-accent/40 text-accent">{cs.serviceLabel}</span>
              <span className="font-mono text-[10px] px-3 py-1.5 border border-line-2 text-fg-3">{cs.industry}</span>
              <span className="font-mono text-[10px] px-3 py-1.5 border border-line-2 text-fg-3">{cs.year}</span>
              <span className="font-mono text-[10px] px-3 py-1.5 border border-line-2 text-fg-3">{cs.engagementType}</span>
            </div>
            <h1 className="page-title">{cs.heroTitle}</h1>
            <div className="flex items-baseline gap-3 mt-6">
              <span className="font-serif text-[clamp(56px,8vw,96px)] text-accent leading-none tracking-[-0.03em]">{cs.heroMetric}</span>
              <span className="font-mono text-[14px] text-fg-2">{cs.heroMetricKey}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Engagement meta strip ── */}
      <div className="bg-bg-1 border-b border-line">
        <div className="wrap">
          <div className="flex flex-wrap gap-0">
            {[
              { k: "// client",    v: cs.client },
              { k: "// industry",  v: cs.industry },
              { k: "// timeline",  v: cs.timeline },
              { k: "// team",      v: cs.teamSize },
              { k: "// format",    v: cs.engagementType },
            ].map((item, i) => (
              <div key={i} className={`py-5 px-6 sm:px-8 flex flex-col gap-0.5 ${i < 4 ? "border-r border-line" : ""}`}>
                <div className="font-mono text-[10px] text-fg-3 tracking-widest">{item.k}</div>
                <div className="font-mono text-[13px] text-fg">{item.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Situation ── */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="max-w-lg">
              <span className="eyebrow">{cs.situationEyebrow}</span>
              <h2 className="font-serif font-normal text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mt-4 mb-5">
                {cs.situationTitle} <em className="ital">{cs.situationItal}</em>
              </h2>
              <p className="text-fg-2 text-[16px] leading-[1.65]">{cs.situationBody}</p>
            </div>
            <div className="grid grid-cols-2 gap-0 border-t border-line">
              {cs.challenges.map((c, i) => (
                <div
                  key={i}
                  className={`p-6 border-b border-line ${i % 2 === 0 ? "border-r border-line" : ""}`}
                >
                  <div className="font-serif text-[44px] leading-none text-accent tracking-[-0.025em] mb-2">{c.stat}</div>
                  <div className="text-fg-2 text-[13px] leading-relaxed">{c.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Approach ── */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow reveal">[ THE APPROACH ]</span>
          <h2 className="section-title reveal mt-4">
            {cs.approachTitle} <em className="ital">{cs.approachItal}</em>
          </h2>
          <p className="text-fg-2 text-[16px] leading-[1.65] max-w-2xl mt-4 mb-12 reveal">{cs.approachBody}</p>
          <div className="flex flex-col max-w-3xl">
            {cs.approachSteps.map((step, i) => (
              <div
                key={i}
                className="si-step grid grid-cols-[56px_1fr] gap-6 py-7 border-b border-line last:border-0 reveal"
              >
                <div className="w-14 h-14 border border-accent flex items-center justify-center font-mono text-[13px] text-accent shrink-0 bg-accent/12">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="pt-3">
                  <div className="font-mono text-[10px] text-accent tracking-[0.15em] uppercase mb-1.5">{step.label}</div>
                  <h3 className="font-serif text-[22px] font-normal mb-2 leading-snug">{step.title}</h3>
                  <p className="text-fg-2 text-[14px] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technical hook — the credibility section ── */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow reveal">{cs.techHookEyebrow}</span>
          <h2 className="section-title reveal mt-4">
            {cs.techHookTitle} <em className="ital">{cs.techHookItal}</em>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 mt-10 items-start">
            <p className="text-fg-2 text-[16px] leading-[1.65] reveal">{cs.techHookBody}</p>
            <div className="bg-[#080808] border border-line-2 p-6 reveal">
              <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-4">// technical implementation</div>
              <ul className="flex flex-col gap-3">
                {cs.techDetails.map((d, i) => (
                  <li key={i} className="flex gap-2.5 text-[13px] text-fg-2 leading-snug">
                    <span className="text-accent shrink-0 mt-0.5 font-mono">›</span>{d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Results ── */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow reveal">[ RESULTS ]</span>
          <h2 className="section-title reveal mt-4">What <em className="ital">actually</em> happened.</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-line mt-12 reveal-stagger">
            {cs.results.map((r, i) => (
              <div
                key={i}
                className={`py-8 px-6 hover:bg-bg-2 transition-colors ${
                  i === 0 || i === 2 ? "border-r border-line" : i === 1 ? "lg:border-r lg:border-line" : ""
                }`}
              >
                <div className="font-serif text-[52px] sm:text-[62px] leading-none text-accent tracking-[-0.025em] mb-3">{r.v}</div>
                <div className="font-mono text-[11px] text-fg-3 tracking-widest uppercase mb-2">{r.k}</div>
                <div className="text-[13px] text-fg-2 leading-relaxed">{r.note}</div>
              </div>
            ))}
          </div>
          {/* Result headline */}
          <div className="mt-10 pt-10 border-t border-accent max-w-3xl reveal">
            <p className="font-serif text-[clamp(22px,3vw,34px)] leading-[1.2] text-fg tracking-tight">
              &ldquo;{cs.resultHeadline}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ── Testimonial ── */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="eyebrow">[ IN THEIR WORDS ]</span>
            <figure className="mt-8 m-0 pt-7 border-t border-accent">
              <blockquote className="font-serif text-[clamp(22px,3.2vw,36px)] leading-[1.3] tracking-tight mb-6 text-fg">
                &ldquo;{cs.quote}&rdquo;
              </blockquote>
              <figcaption className="flex flex-wrap gap-4 items-baseline">
                <span className="font-medium text-[15px] text-fg">{cs.quoteAuthor}</span>
                <span className="font-mono text-[12px] text-fg-3">{cs.quoteRole}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Key takeaways — E-E-A-T + SEO depth ── */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow reveal">[ KEY LEARNINGS ]</span>
          <h2 className="section-title reveal mt-4">What this <em className="ital">taught us.</em></h2>
          <p className="section-sub mt-2 reveal">Patterns worth knowing before you build something similar.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-line mt-10 reveal-stagger">
            {cs.takeaways.map((t, i) => (
              <article
                key={i}
                className={`group p-8 border-b border-line relative transition-colors hover:bg-bg-2 ${
                  i < cs.takeaways.length - 1 ? "sm:border-r sm:border-line" : ""
                }`}
              >
                <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400" />
                <div className="font-mono text-[11px] text-accent tracking-widest mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-serif text-[22px] font-normal leading-[1.2] mb-3">{t.title}</h3>
                <p className="text-fg-2 text-[14px] leading-relaxed">{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack ── */}
      <section className="border-t border-line py-16 sm:py-20 reveal">
        <div className="wrap">
          <span className="eyebrow">[ TECHNOLOGY USED ]</span>
          <h2 className="section-title mt-4">Built <em className="ital">with.</em></h2>
          <div className="flex flex-wrap gap-2.5 mt-8">
            {cs.stack.map((t) => (
              <span
                key={t}
                className="font-mono text-[12px] px-4 py-2 border border-line-2 text-fg-2 bg-bg-2 rounded-sm hover:border-accent hover:text-accent transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-dashed border-line">
            <Link
              href={`/services/${cs.serviceSlug}`}
              className="sol-view-btn inline-flex items-center gap-3 border border-line-2 px-5 py-3 font-mono text-[11px] tracking-[0.08em] uppercase hover:border-accent hover:-translate-y-0.5 transition-all group"
            >
              <span>Read about our {cs.serviceLabel} service</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-line py-24 sm:py-32 relative overflow-hidden">
        <div className="si-cta-glow" />
        <div className="wrap relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <span className="font-mono text-[11px] text-accent tracking-[0.15em] uppercase block mb-5">
              [ WANT SIMILAR RESULTS? ]
            </span>
            <h2 className="font-serif font-normal text-[clamp(44px,6vw,80px)] leading-[0.95] tracking-[-0.025em] mb-6">
              {cs.ctaTitle} <em className="ital">{cs.ctaItal}</em>
            </h2>
            <p className="text-fg-2 text-lg leading-relaxed max-w-xl mx-auto mb-10">{cs.ctaSub}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link className="cta-primary big" href="/free-audit">
                <span>Start with a free audit</span><span className="arr">→</span>
              </Link>
              <Link href="/book" className="font-mono text-[13px] text-fg-2 hover:text-fg transition-colors">
                Or book a 30-min call →
              </Link>
            </div>
            <p className="font-mono text-[11px] text-fg-3 mt-6 tracking-[0.06em]">
              Free audit · No commitment · Response in &lt; 48h
            </p>
          </div>
        </div>
      </section>

      {/* ── Other case studies ── */}
      <section className="border-t border-line bg-bg-1 py-16 sm:py-20">
        <div className="wrap">
          <span className="eyebrow">[ MORE WORK ]</span>
          <h2 className="section-title reveal mt-4">Other things we <em className="ital">shipped.</em></h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-line mt-10 reveal-stagger">
            {others.map((other, i) => (
              <article
                key={other.slug}
                className={`group p-8 border-b border-r border-line relative transition-colors hover:bg-bg-2 ${
                  i === 2 ? "sm:border-r-0" : ""
                }`}
              >
                <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400" />
                <div className="font-mono text-[10px] text-accent tracking-[0.12em] mb-2">{other.serviceLabel}</div>
                <div className="font-mono text-[10px] text-fg-3 tracking-widest mb-4">{other.client} · {other.industry}</div>
                <h3 className="font-serif text-[20px] font-normal leading-[1.2] mb-3 tracking-tight">{other.heroTitle}</h3>
                <div className="flex items-baseline gap-2 pt-3 border-t border-dashed border-line mb-5">
                  <span className="font-serif text-[28px] text-accent leading-none">{other.heroMetric}</span>
                  <span className="font-mono text-[10px] text-fg-3">{other.heroMetricKey}</span>
                </div>
                <Link
                  href={`/work/${other.slug}`}
                  className="sol-view-btn flex items-center justify-between gap-3 border border-line-2 px-4 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase w-full group hover:border-accent hover:-translate-y-0.5 transition-all"
                >
                  <span>Read case study</span>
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
