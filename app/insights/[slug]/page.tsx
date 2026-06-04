import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { INSIGHTS, getInsightBySlug, type InsightSection } from "@/lib/insights";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} — agenticbuilders`,
    description: post.metaDesc,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.metaDesc,
      type: "article",
      publishedTime: post.dateISO,
    },
    alternates: { canonical: `/insights/${post.slug}` },
  };
}

function calloutClass(type: string) {
  if (type === "warning")
    return "border-l-4 border-yellow bg-yellow/8 text-fg-2";
  if (type === "data")
    return "border-l-4 border-accent bg-accent/8 text-fg-2";
  if (type === "quote")
    return "border-l-4 border-fg-3 bg-bg-2 text-fg-2 italic";
  return "border-l-4 border-blue bg-blue/8 text-fg-2"; // insight
}

function calloutLabel(type: string) {
  if (type === "warning") return "⚠ WARNING";
  if (type === "data") return "◆ DATA";
  if (type === "quote") return "\" FIELD NOTE";
  return "→ INSIGHT";
}

function calloutLabelColor(type: string) {
  if (type === "warning") return "text-yellow";
  if (type === "data") return "text-accent";
  if (type === "quote") return "text-fg-3";
  return "text-blue";
}

function Section({ s }: { s: InsightSection }) {
  return (
    <div className="reveal mb-12">
      <h2 className="font-serif font-normal text-[clamp(22px,2.8vw,34px)] leading-[1.1] tracking-tight text-fg mb-4">
        {s.heading}
      </h2>
      {s.body.map((para, i) => (
        <p key={i} className="text-fg-2 text-[16px] leading-[1.7] mb-4">
          {para}
        </p>
      ))}
      {s.list && (
        <ul className="mt-4 mb-4 flex flex-col gap-0 border-t border-line">
          {s.list.map((item, i) => (
            <li
              key={i}
              className="flex gap-3 items-baseline py-3.5 border-b border-line text-[14px] text-fg-2 leading-snug"
            >
              <span className="text-accent font-mono text-[13px] shrink-0 mt-0.5">+</span>
              {item}
            </li>
          ))}
        </ul>
      )}
      {s.callout && (
        <div className={`mt-6 p-5 ${calloutClass(s.callout.type)}`}>
          <div
            className={`font-mono text-[10px] tracking-[0.15em] mb-2 ${calloutLabelColor(s.callout.type)}`}
          >
            {calloutLabel(s.callout.type)}
          </div>
          <p className="text-[14px] leading-relaxed">{s.callout.text}</p>
        </div>
      )}
    </div>
  );
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) notFound();

  const others = INSIGHTS.filter((i) => i.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDesc,
    keywords: post.keywords.join(", "),
    datePublished: post.dateISO,
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole,
      worksFor: { "@type": "Organization", name: "agenticbuilders" },
    },
    publisher: {
      "@type": "Organization",
      name: "agenticbuilders",
      url: "https://agenticbuilders.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://agenticbuilders.com/insights/${post.slug}`,
    },
    articleSection: post.tag,
    timeRequired: `PT${parseInt(post.read)}M`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar active="insights" />

      {/* ── Hero ── */}
      <section className="page-hero">
        <div className="grid-bg" />
        <div className="page-hero-glow" />
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs">
              <Link href="/">home</Link>
              <span className="sep">/</span>
              <Link href="/insights">insights</Link>
              <span className="sep">/</span>
              <span className="truncate max-w-[200px] sm:max-w-none">
                {post.slug}
              </span>
            </div>
            <div className="flex flex-wrap gap-3 items-center mb-5 font-mono text-[11px] text-accent tracking-[0.15em]">
              <span className="px-2.5 py-1 border border-accent/40 bg-accent/10">
                {post.tag}
              </span>
              <span className="text-fg-3">{post.date}</span>
              <span className="text-fg-3">·</span>
              <span className="text-fg-3">{post.read} read</span>
            </div>
            <h1 className="page-title max-w-4xl">{post.title}</h1>
            <p className="page-sub max-w-2xl mt-4">{post.excerpt}</p>

            {/* Author line */}
            <div className="flex items-center gap-4 mt-8">
              <div className="w-10 h-10 border border-accent bg-accent/12 flex items-center justify-center font-mono text-[12px] text-accent tracking-wider shrink-0">
                {post.authorInit}
              </div>
              <div>
                <div className="font-mono text-[13px] text-fg">{post.author}</div>
                <div className="font-mono text-[11px] text-fg-3">{post.authorRole}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hero stat strip ── */}
      <div className="border-b border-line bg-bg-1">
        <div className="wrap">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-0 items-center py-10 sm:py-12">
            <div className="sm:border-r sm:border-line sm:pr-12 mb-6 sm:mb-0">
              <div className="font-serif text-[clamp(56px,9vw,120px)] leading-none tracking-[-0.03em] text-accent">
                {post.heroStat}
              </div>
              <div className="font-mono text-[12px] text-fg-3 tracking-[0.1em] uppercase mt-2 max-w-xs">
                {post.heroStatContext}
              </div>
            </div>
            <div className="sm:pl-12 max-w-md">
              <div className="font-mono text-[10px] text-accent tracking-widest mb-3">
                [ THE PREMISE ]
              </div>
              <p className="text-fg-2 text-[15px] leading-relaxed">{post.excerpt}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Article body ── */}
      <article className="py-16 sm:py-20">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 lg:gap-20 items-start">

            {/* Main content */}
            <div className="min-w-0">
              {/* Intro / Hook */}
              <p className="reveal font-serif font-normal text-[clamp(18px,2.2vw,24px)] leading-[1.5] text-fg mb-12 border-l-4 border-accent pl-6">
                {post.intro}
              </p>

              {/* Sections */}
              {post.sections.map((section, i) => (
                <Section key={i} s={section} />
              ))}

              {/* Takeaways box */}
              <div className="reveal mt-16 border border-accent/30 bg-accent/5 p-8 sm:p-10">
                <div className="font-mono text-[10px] text-accent tracking-[0.2em] mb-6">
                  [ KEY TAKEAWAYS ]
                </div>
                <ul className="flex flex-col gap-0">
                  {post.takeaways.map((t, i) => (
                    <li
                      key={i}
                      className="flex gap-4 items-start py-4 border-b border-line/60 last:border-0"
                    >
                      <span className="font-mono text-[13px] text-accent shrink-0 mt-0.5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[14px] text-fg leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* In-article CTA */}
              <div className="reveal mt-16 border-t border-line pt-12">
                <div className="font-mono text-[10px] text-accent tracking-[0.2em] mb-5">
                  [ PUT THIS INTO PRACTICE ]
                </div>
                <h2 className="font-serif font-normal text-[clamp(28px,4vw,52px)] leading-[1.05] tracking-tight mb-4">
                  {post.ctaTitle}{" "}
                  <em className="ital">{post.ctaItal}</em>
                </h2>
                <p className="text-fg-2 text-[16px] leading-relaxed max-w-xl mb-8">
                  {post.ctaSub}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <Link className="cta-primary" href={post.ctaHref}>
                    <span>{post.ctaLabel}</span>
                    <span className="arr">→</span>
                  </Link>
                  {post.relatedService && (
                    <Link
                      href={`/services/${post.relatedService}`}
                      className="font-mono text-[12px] text-fg-2 hover:text-accent transition-colors flex items-center gap-2 underline-anim"
                    >
                      See {post.relatedServiceLabel} service →
                    </Link>
                  )}
                </div>
                <p className="font-mono text-[11px] text-fg-3 mt-5 tracking-[0.06em]">
                  Free · No commitment · Response in &lt; 48h
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col gap-8 sticky top-24">

              {/* Author card */}
              <div className="border border-line p-6 bg-bg-1">
                <div className="font-mono text-[10px] text-fg-3 tracking-widest mb-5">
                  WRITTEN BY
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 border border-accent bg-accent/12 flex items-center justify-center font-mono text-[13px] text-accent tracking-wider shrink-0">
                    {post.authorInit}
                  </div>
                  <div>
                    <div className="font-mono text-[13px] text-fg">{post.author}</div>
                    <div className="font-mono text-[11px] text-fg-3 leading-snug">
                      {post.authorRole}
                    </div>
                  </div>
                </div>
                <p className="text-[13px] text-fg-2 leading-relaxed">
                  Field notes from building AI systems in production. These are the lessons we
                  learned the hard way, so you don&apos;t have to.
                </p>
              </div>

              {/* Article meta */}
              <div className="border border-line p-6 bg-bg-1">
                <div className="font-mono text-[10px] text-fg-3 tracking-widest mb-4">
                  ARTICLE INFO
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-fg-3">Published</span>
                    <span className="font-mono text-[11px] text-fg">{post.date}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-3">
                    <span className="font-mono text-[11px] text-fg-3">Read time</span>
                    <span className="font-mono text-[11px] text-fg">{post.read}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-3">
                    <span className="font-mono text-[11px] text-fg-3">Category</span>
                    <span className="font-mono text-[11px] text-accent">{post.tag}</span>
                  </div>
                </div>
              </div>

              {/* Trust signal */}
              <div className="border-t border-accent border-b border-b-line bg-accent/5 px-6 py-5">
                <div className="font-mono text-[10px] text-accent tracking-widest mb-2">
                  FREE AUDIT
                </div>
                <p className="text-[13px] text-fg-2 leading-relaxed mb-4">
                  Get a no-commitment review of your current setup. We&apos;ll tell you what&apos;s
                  working and what isn&apos;t.
                </p>
                <Link
                  href="/free-audit"
                  className="font-mono text-[12px] text-accent hover:text-fg flex items-center gap-2 transition-colors underline-anim"
                >
                  Start free audit →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* ── More insights ── */}
      <section className="border-t border-line bg-bg-1 py-16 sm:py-20">
        <div className="wrap">
          <span className="eyebrow reveal">[ MORE FIELD NOTES ]</span>
          <h2 className="section-title reveal mt-4">
            Keep <em className="ital">reading.</em>
          </h2>
          <div className="flex flex-col mt-10">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/insights/${p.slug}`}
                className="group reveal grid grid-cols-[40px_1fr_auto] sm:grid-cols-[50px_100px_1fr_auto_30px] gap-4 sm:gap-6 items-baseline py-7 border-b border-line transition-all hover:pl-3 hover:bg-linear-to-r hover:from-accent/12 hover:to-transparent"
              >
                <div className="font-mono text-[13px] text-fg-3 group-hover:text-accent transition-colors">
                  {p.num}
                </div>
                <div className="font-mono text-[10px] text-accent tracking-[0.15em] hidden sm:block">
                  {p.tag}
                </div>
                <div className="font-serif text-[clamp(18px,2.4vw,30px)] leading-[1.2] tracking-tight text-fg">
                  {p.title}
                </div>
                <div className="font-mono text-[11px] text-fg-3 hidden sm:block">
                  {p.date} · {p.read}
                </div>
                <div className="font-mono text-fg-3 group-hover:text-accent group-hover:translate-x-1.5 transition-all">
                  →
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/insights"
              className="font-mono text-[12px] text-fg-2 hover:text-accent transition-colors flex items-center gap-2 underline-anim"
            >
              ← All field notes
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="border-t border-line py-24 sm:py-32 relative overflow-hidden">
        <div className="si-cta-glow" />
        <div className="wrap relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <span className="font-mono text-[11px] text-accent tracking-[0.15em] uppercase block mb-5">
              [ READY TO BUILD? ]
            </span>
            <h2 className="font-serif font-normal text-[clamp(40px,6vw,80px)] leading-[0.95] tracking-[-0.025em] mb-6">
              Stop reading. Start <em className="ital">shipping.</em>
            </h2>
            <p className="text-fg-2 text-lg leading-relaxed max-w-xl mx-auto mb-10">
              Every one of these lessons came from a real build. We apply them to every engagement.
              Book a fit call and we&apos;ll show you how they apply to yours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link className="cta-primary big" href="/free-audit">
                <span>Start with a free audit</span>
                <span className="arr">→</span>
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

      <Footer />
    </>
  );
}
