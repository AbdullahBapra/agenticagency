import Link from "next/link";

interface CTABandProps {
  title: string;
  sub?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function CTABand({
  title,
  sub,
  ctaLabel = "Get a free audit",
  ctaHref = "/free-audit",
}: CTABandProps) {
  return (
    <section className="reveal border-t border-line bg-bg-1 py-20 sm:py-24">
      <div className="wrap">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <h2 className="section-title">{title}</h2>
            {sub && (
              <p className="text-fg-2 text-base mt-3 max-w-md leading-relaxed">{sub}</p>
            )}
          </div>
          <Link className="cta-primary big shrink-0" href={ctaHref}>
            <span>{ctaLabel}</span>
            <span className="arr">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
