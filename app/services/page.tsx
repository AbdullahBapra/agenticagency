import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import { SERVICES } from "@/lib/services";

export const metadata = { title:"Services — agenticbuilders" };

export default function ServicesPage() {
  return (
    <>
      <Navbar active="services" />
      <PageHero
        crumb="services"
        eyebrow="[ §01 — CAPABILITIES · 6 SERVICES ]"
        title="What we"
        italWord="build"
        sub="Six capabilities, one studio. Every retainer pulls from the same toolkit."
      />

      <section className="py-16 sm:py-20">
        <div className="wrap">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line reveal-stagger">
            {SERVICES.map((s) => (
              <article
                key={s.id}
                id={s.id}
                className="group p-8 border-b border-r border-line sm:even:border-r-0 lg:nth-[2n]:border-r lg:nth-[3n]:border-r-0 relative transition-colors hover:bg-bg-1 flex flex-col"
              >
                <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400" />

                <div className="font-mono text-[12px] text-fg-3 tracking-widest mb-4">{s.num} / 06</div>
                <div className="font-mono text-[10px] text-accent tracking-[0.15em] mb-3">{s.tag}</div>
                <h3 className="font-serif text-[28px] leading-[1.15] mb-3 font-normal tracking-tight">{s.title}</h3>
                <p className="text-fg-2 text-[14px] leading-relaxed mb-5 flex-1">{s.tagline}</p>

                {/* Meta chips */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-dashed border-line font-mono text-[11px] text-fg-3 mb-5">
                  {s.heroStats.slice(0, 3).map((m) => (
                    <span key={m.k}>
                      <b className="text-accent font-medium">{m.v}</b>{" "}
                      <span className="text-fg-3">{m.k}</span>
                    </span>
                  ))}
                </div>

                {/* CTA — clearly navigates to inner page */}
                <Link
                  href={`/services/${s.slug}`}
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

      <CTABand title="Which one's yours?" ctaLabel="Book a fit call" />
      <Footer />
    </>
  );
}
