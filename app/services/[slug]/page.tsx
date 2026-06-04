import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICES, getServiceBySlug } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  return {
    title: `${s.title} — agenticbuilders`,
    description: s.metaDesc,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) notFound();

  return (
    <>
      <Navbar active="services" />

      {/* ── Hero ── */}
      <section className="page-hero">
        <div className="grid-bg" /><div className="page-hero-glow" />
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs">
              <Link href="/">home</Link><span className="sep">/</span>
              <Link href="/services">services</Link><span className="sep">/</span>
              <span>{s.title.toLowerCase()}</span>
            </div>
            <span className="eyebrow">[ SERVICE {s.num} / 06 · {s.tag} ]</span>
            <h1 className="page-title">
              {s.heroRest} <em className="ital">{s.heroItal}</em>
            </h1>
            <p className="page-sub">{s.sub}</p>
            <div className="flex flex-wrap gap-2.5 mt-8">
              <span className="font-mono text-[11px] px-3.5 py-1.5 border border-accent text-accent bg-accent/12">
                {s.tagline}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick outcome strip ── */}
      <div className="bg-bg-1 border-b border-line">
        <div className="wrap">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {s.heroStats.map((stat, i) => (
              <div
                key={i}
                className={`py-6 px-6 sm:px-8 flex flex-col gap-1 ${
                  i === 0 || i === 2 ? "border-r border-line" : i === 1 ? "lg:border-r lg:border-line" : ""
                }`}
              >
                <div className="font-serif text-[36px] sm:text-[42px] leading-none text-accent tracking-[-0.025em]">
                  {stat.v}
                </div>
                <div className="font-mono text-[10px] text-fg-3 tracking-widest uppercase">{stat.k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Problem ── */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="max-w-lg">
              <span className="eyebrow">{s.problemEyebrow}</span>
              <h2 className="font-serif font-normal text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mt-4 mb-5">
                {s.problemTitle} <em className="ital">{s.problemItal}</em>
              </h2>
              <p className="text-fg-2 text-base leading-relaxed">{s.problemBody}</p>
            </div>
            <div className="flex flex-col">
              {s.problems.map((p, i) => (
                <div
                  key={i}
                  className={`flex gap-4 items-start py-4 border-b border-line ${i === 0 ? "border-t" : ""}`}
                >
                  <span className="font-mono text-[13px] text-yellow w-5 shrink-0 mt-0.5">{p.icon}</span>
                  <span
                    className="text-[14px] text-fg-2 leading-relaxed [&_strong]:text-fg [&_strong]:font-medium"
                    dangerouslySetInnerHTML={{ __html: p.text }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy / hook — the section that converts ── */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow reveal">{s.philoEyebrow}</span>
          <h2 className="section-title reveal mt-4">
            {s.philoTitle} <em className="ital">{s.philoItal}</em>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 mt-10 items-start">
            <p className="text-fg-2 text-[16px] leading-[1.65] reveal max-w-2xl">{s.philoBody}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-line reveal-stagger">
              {s.philoPoints.map((pt, i) => (
                <div
                  key={i}
                  className={`group p-6 border-b border-line relative transition-colors hover:bg-bg-2 ${
                    i % 2 === 0 ? "sm:border-r sm:border-line" : ""
                  }`}
                >
                  <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400" />
                  <div className="font-mono text-[11px] text-accent tracking-widest mb-2">{pt.label}</div>
                  <p className="text-fg-2 text-[13px] leading-relaxed">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How we build it ── */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow reveal">[ HOW WE BUILD IT ]</span>
          <h2 className="section-title reveal mt-4">
            {s.buildTitle} <em className="ital">{s.buildItal}</em>
          </h2>
          <div className="flex flex-col max-w-3xl mt-10">
            {s.buildSteps.map((step, i) => (
              <div
                key={i}
                className="si-step grid grid-cols-[56px_1fr] gap-6 py-7 border-b border-line last:border-0 reveal"
              >
                <div className="w-14 h-14 border border-accent flex items-center justify-center font-mono text-[13px] text-accent shrink-0 bg-accent/12">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="pt-3.5">
                  <div className="font-mono text-[10px] text-accent tracking-[0.15em] uppercase mb-2">
                    {step.label}
                  </div>
                  <h3 className="font-serif text-2xl font-normal mb-2">{step.title}</h3>
                  <p className="text-fg-2 text-[14px] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Outcomes ── */}
      <section className="border-t border-line bg-bg-1 py-20 sm:py-24">
        <div className="wrap">
          <span className="eyebrow reveal">[ OUTCOMES, NOT OUTPUTS ]</span>
          <h2 className="section-title reveal mt-4">Outcomes, not <em className="ital">outputs.</em></h2>
          <p className="section-sub reveal mt-2 mb-0">Every number below comes from a live deployment. Not a case study. Not a projection. Real data from real systems we own in production.</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-line mt-12 reveal-stagger">
            {s.outcomes.map((o, i) => (
              <div
                key={i}
                className={`py-8 px-6 transition-colors hover:bg-bg-2 ${
                  i === 0 || i === 2 ? "border-r border-line" : i === 1 ? "lg:border-r lg:border-line" : ""
                }`}
              >
                <div className="font-serif text-[52px] sm:text-[60px] leading-none tracking-[-0.025em] text-accent mb-3">
                  {o.v}
                </div>
                <div className="font-mono text-[11px] text-fg-3 tracking-widest uppercase mb-2">{o.k}</div>
                <div className="text-[13px] text-fg-2 leading-relaxed">{o.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What you get ── */}
      <section className="border-t border-line py-20 sm:py-24 reveal">
        <div className="wrap">
          <span className="eyebrow">[ WHAT YOU GET ]</span>
          <h2 className="section-title mt-4">Every <em className="ital">deliverable.</em> Named.</h2>
          <p className="section-sub mt-2 mb-12">No ambiguity about what's included. Every engagement closes with these artefacts in your repo and your team trained on all of them.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-line max-w-4xl">
            {s.deliverables.map((d, i) => (
              <div
                key={i}
                className={`flex gap-3 items-baseline py-4 border-b border-line ${
                  i % 2 === 0 ? "sm:border-r sm:border-line sm:pr-8" : "sm:pl-8"
                }`}
              >
                <span className="text-accent font-mono text-[13px] shrink-0">+</span>
                <span className="text-fg text-[14px] leading-relaxed">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who it's for ── */}
      <section className="border-t border-line bg-bg-1 py-16 sm:py-20 reveal">
        <div className="wrap">
          <span className="eyebrow">[ WHO THIS IS FOR ]</span>
          <h2 className="section-title mt-4">Built for these <em className="ital">teams.</em></h2>
          <div className="flex flex-wrap gap-3 mt-9">
            {s.industries.map((ind) => (
              <div
                key={ind}
                className="si-for-chip font-mono text-[13px] py-3 px-5 border border-line-2 text-fg bg-bg-1 flex items-center gap-2.5"
              >
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stack ── */}
      <section className="border-t border-line py-16 sm:py-20 reveal">
        <div className="wrap">
          <span className="eyebrow">[ TECHNOLOGY ]</span>
          <h2 className="section-title mt-4">What we <em className="ital">build with.</em></h2>
          <p className="section-sub mt-2">Boring beats clever. Every tool chosen for debuggability and production track record — not for its conference demo.</p>
          <div className="flex flex-wrap gap-2.5 mt-8">
            {s.stack.map((t) => (
              <span
                key={t}
                className="font-mono text-[12px] px-4 py-2 border border-line-2 text-fg-2 bg-bg-2 rounded-sm hover:border-accent hover:text-accent transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-line py-24 sm:py-32 relative overflow-hidden">
        <div className="si-cta-glow" />
        <div className="wrap relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <span className="font-mono text-[11px] text-accent tracking-[0.15em] uppercase block mb-5">
              [ WANT THIS SYSTEM? ]
            </span>
            <h2 className="font-serif font-normal text-[clamp(44px,6vw,80px)] leading-[0.95] tracking-[-0.025em] mb-6">
              {s.ctaTitle} <em className="ital">{s.ctaItal}</em>
            </h2>
            <p className="text-fg-2 text-lg leading-relaxed max-w-xl mx-auto mb-10">{s.ctaSub}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link className="cta-primary big" href="/free-audit">
                <span>Start with a free audit</span><span className="arr">→</span>
              </Link>
              <Link
                href="/book"
                className="font-mono text-[13px] text-fg-2 hover:text-fg transition-colors flex items-center gap-2"
              >
                Or book a 30-min call →
              </Link>
            </div>
            <p className="font-mono text-[11px] text-fg-3 mt-6 tracking-[0.06em]">
              Free audit · No commitment · Response in &lt; 48h
            </p>
          </div>
        </div>
      </section>

      {/* ── Other services ── */}
      <section className="border-t border-line bg-bg-1 py-16 sm:py-20">
        <div className="wrap">
          <span className="eyebrow">[ OFTEN PAIRED WITH ]</span>
          <h2 className="section-title reveal mt-4">Other <em className="ital">services.</em></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line mt-10 reveal-stagger">
            {SERVICES.filter((x) => x.slug !== s.slug)
              .slice(0, 3)
              .map((rel, i) => (
                <article
                  key={rel.slug}
                  className={`group p-8 border-b border-r border-line relative transition-colors hover:bg-bg-2 ${
                    i === 0 || i === 2 ? "" : "sm:border-r-0 lg:border-r"
                  } ${i === 2 ? "lg:border-r-0" : ""}`}
                >
                  <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400" />
                  <div className="font-mono text-[10px] text-accent tracking-[0.15em] mb-3">{rel.tag}</div>
                  <h3 className="font-serif text-[24px] leading-[1.15] mb-3 font-normal tracking-tight">{rel.title}</h3>
                  <p className="text-fg-2 text-[13px] leading-relaxed mb-5 flex-1">{rel.tagline}</p>
                  <Link
                    href={`/services/${rel.slug}`}
                    className="sol-view-btn flex items-center justify-between gap-3 border border-line-2 px-4 py-3 font-mono text-[11px] tracking-[0.08em] uppercase w-full group hover:border-accent hover:-translate-y-0.5 transition-all"
                  >
                    <span>View service</span>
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
