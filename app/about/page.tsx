import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";

const TEAM = [
  { init:"MR", name:"Mara Reyes",   role:"Founder · Agents lead",   bio:"Built agent infra at two AI-native startups. Wrote the framework you've probably read." },
  { init:"JT", name:"Julien Tan",   role:"Founder · GEO/AEO lead",  bio:"10 years SEO before LLMs ate it. Now obsessed with citation share." },
  { init:"AK", name:"Aisha Khan",   role:"Principal builder",        bio:"Spent 6 years on payments infra. Ships durable workflows in her sleep." },
  { init:"DV", name:"Diego Vargas", role:"Principal builder",        bio:"Voice-agent native. <800ms or it didn't happen." },
];
const VALUES = [
  { n:"01", t:"Ship beats pitch.",    d:"We don't do slide-deck deliverables. Every engagement ends with code running in production." },
  { n:"02", t:"Boring beats clever.", d:"We pick the framework with the best logs, not the best demo." },
  { n:"03", t:"Owned, not rented.",   d:"Your code, your repo, your knowledge. We pair-program the handover." },
  { n:"04", t:"Honest math.",         d:"We give exact prices, exact timelines, exact cost-ceilings. No range estimates." },
];
export const metadata = { title:"About — agenticbuilders" };

export default function AboutPage() {
  return (
    <>
      <Navbar active="about" />
      <PageHero crumb="about" eyebrow="[ §01 — STUDIO ]" title="A small studio that" italWord="ships" sub="Four senior builders. Forty-something engagements. Zero juniors, zero outsource. We picked depth over headcount." />

      {/* Stats */}
      <section className="border-t border-line py-10 reveal">
        <div className="wrap">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-line reveal-stagger">
            {[{v:"2024",k:"YEAR FOUNDED"},{v:"04",k:"SENIOR BUILDERS"},{v:"42+",k:"SHIPPED PROJECTS"},{v:"71",k:"RETAINER NPS"}].map((s,i)=>(
              <div key={i} className={`py-10 px-7 ${i===0||i===2?"border-r border-line":i===1?"lg:border-r lg:border-line":""}`}>
                <div className="font-serif text-[64px] leading-none tracking-[-0.025em] mb-3">{s.v}</div>
                <div className="font-mono text-[10px] text-fg-3 tracking-[0.15em]">{s.k}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="wrap">
          <div className="max-w-xl mb-14 reveal">
            <span className="eyebrow">[ §02 — TEAM ]</span>
            <h2 className="section-title">Who you&apos;ll <em className="ital">work with</em>.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line reveal-stagger">
            {TEAM.map((p)=>(
              <div key={p.init} className="p-8 border-b border-r border-line last:border-r-0 sm:nth-2:border-r-0 lg:nth-2:border-r transition-colors hover:bg-bg-1">
                <div className="w-14 h-14 rounded-full bg-bg-2 border border-accent flex items-center justify-center font-mono text-sm text-accent mb-5">{p.init}</div>
                <div className="font-serif text-[22px] mb-1.5">{p.name}</div>
                <div className="font-mono text-[11px] text-fg-3 tracking-[0.06em] mb-4">{p.role}</div>
                <p className="text-fg-2 text-[13px] leading-relaxed">{p.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="wrap">
          <div className="max-w-xl mb-14 reveal">
            <span className="eyebrow">[ §03 — STANCE ]</span>
            <h2 className="section-title">What we <em className="ital">won&apos;t</em> do.</h2>
            <p className="section-sub">Four non-negotiables we won&apos;t bend, even for the right number.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line reveal-stagger">
            {VALUES.map((v)=>(
              <article key={v.n} className="group p-8 border-b border-r border-line last:border-r-0 sm:nth-2:border-r-0 lg:nth-2:border-r relative transition-colors hover:bg-bg-1">
                <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400"/>
                <div className="font-mono text-[12px] text-fg-3 tracking-widest mb-4">{v.n}</div>
                <h3 className="font-serif text-[26px] leading-[1.15] mb-3 font-normal">{v.t}</h3>
                <p className="text-fg-2 text-[14px] leading-relaxed">{v.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Think we'd be a fit?" ctaLabel="Book a fit call" />
      <Footer />
    </>
  );
}
