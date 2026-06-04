import Link from "next/link";

interface PageHeroProps {
  crumb: string;
  eyebrow: string;
  title: string;
  italWord: string;
  sub: string;
}

export default function PageHero({ crumb, eyebrow, title, italWord, sub }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="grid-bg" />
      <div className="page-hero-glow" />
      <div className="wrap">
        <div className="page-hero-inner reveal">
          <div className="crumbs">
            <Link href="/">home</Link>
            <span className="sep">/</span>
            <span>{crumb}</span>
          </div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-title">
            {title} <em className="ital">{italWord}</em>.
          </h1>
          <p className="page-sub">{sub}</p>
        </div>
      </div>
    </section>
  );
}
