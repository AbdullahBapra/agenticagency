import Link from "next/link";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-line py-28 sm:py-40 relative overflow-hidden">
      <div className="grid-bg" />
      <div className="contact-glow" />

      <div className="wrap relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-20 items-end">
          {/* Left */}
          <div>
            <span className="eyebrow">[ §05 — START ]</span>
            <h2 className="font-serif font-normal text-[clamp(52px,8vw,120px)] leading-[0.95] tracking-[-0.025em] mt-5 mb-7">
              Got a problem<br /><em className="ital">worth shipping?</em>
            </h2>
            <p className="text-fg-2 text-[17px] leading-relaxed max-w-md mb-9">
              30-minute intro call. We&apos;ll tell you within 48 hours whether we&apos;re the right fit — and if we&apos;re not, who is.
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <Link className="cta-primary big" href="/book">
                <span>Book intro call</span><span className="arr">→</span>
              </Link>
              <a href="mailto:hello@agenticbuilders.studio" className="font-mono text-xs text-fg-2 hover:text-fg transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent inline-block" />
                hello@agenticbuilders.studio
              </a>
            </div>
          </div>

          {/* Availability card */}
          <div className="bg-bg-1 border border-line-2 p-7 relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent to-transparent" />
            <div className="font-mono text-[11px] text-fg-3 tracking-widest pb-4 border-b border-line flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green shadow-[0_0_8px_#4ade80]" />
              AVAILABILITY · Q3 2026
            </div>
            <div className="py-4 flex flex-col gap-1">
              {[
                { label:"Discovery sprints",  open:2, total:4 },
                { label:"Build retainers",    open:1, total:3 },
                { label:"GEO/AEO programs",   open:3, total:6 },
              ].map((r)=>(
                <div key={r.label} className="flex justify-between font-mono text-[13px] text-fg-2 py-2.5 border-b border-dashed border-line last:border-0">
                  <span>{r.label}</span>
                  <span className="text-fg"><span className="text-accent">{r.open}</span> / {r.total} open</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-line flex flex-col gap-1.5">
              {[
                { k:"typical kickoff", v:"~2 weeks" },
                { k:"min engagement",  v:"$18,000"  },
                { k:"response time",   v:"< 48h"    },
              ].map((r)=>(
                <div key={r.k} className="flex justify-between font-mono text-[11px] text-fg-3">
                  <span>{r.k}</span><span className="text-fg-2">{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
