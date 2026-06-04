import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import { INSIGHTS } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights — agenticbuilders",
  description:
    "Honest field notes from building AI systems in production. Agents, GEO, voice, RAG, and the economics of shipping AI that actually works.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const featured = INSIGHTS[0];
  const rest = INSIGHTS.slice(1);

  return (
    <>
      <Navbar active="insights" />
      <PageHero
        crumb="insights"
        eyebrow="[ §01 — FIELD NOTES · UPDATED WEEKLY ]"
        title="Things we"
        italWord="learned"
        sub="Honest write-ups from the work. No newsletters, no gating, no AI-generated filler."
      />

      <section className="py-12 sm:py-16">
        <div className="wrap">

          {/* Featured */}
          <article className="reveal border-t border-accent border-b border-line mb-10 p-8 sm:p-10 bg-linear-to-b from-accent/12 to-transparent">
            <div className="flex flex-wrap gap-3 font-mono text-[11px] text-accent tracking-widest mb-4">
              <span>FEATURED</span>
              <span>·</span>
              <span>{featured.date}</span>
              <span>·</span>
              <span>{featured.read}</span>
            </div>
            <h2 className="font-serif font-normal text-[clamp(28px,4.6vw,60px)] leading-[1.05] tracking-tight mb-4 max-w-3xl">
              {featured.title}
            </h2>
            <p className="text-fg-2 text-[17px] leading-relaxed max-w-2xl mb-6">
              {featured.excerpt}
            </p>
            <Link
              href={`/insights/${featured.slug}`}
              className="font-mono text-[13px] text-accent underline-anim"
            >
              Read essay →
            </Link>
          </article>

          {/* Tag filter hint */}
          <div className="reveal flex flex-wrap gap-2 mb-8">
            {["ALL", "AGENTS", "GEO", "BUILDING", "ECONOMICS", "VOICE", "RAG"].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-3 py-1.5 border border-line text-fg-3 tracking-[0.12em] cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* List */}
          <div className="flex flex-col">
            {rest.map((p) => (
              <Link
                key={p.num}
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
        </div>
      </section>

      <CTABand
        title="Want this in your inbox?"
        sub="One essay every two weeks. Hand-written. Zero unsubscribe-bait."
        ctaLabel="Subscribe"
        ctaHref="/contact"
      />
      <Footer />
    </>
  );
}
