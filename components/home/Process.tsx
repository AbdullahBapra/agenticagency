const STEPS = [
  { n:"01", label:"DISCOVER",  title:"Map the work that hurts.",           body:"Two-week sprint. We shadow your team, instrument the workflow, and quantify the leak. You get a written diagnostic — yours to keep, even if we don't continue.", output:"Diagnostic doc · ROI model · Build/no-build call", day:"d1 — d10" },
  { n:"02", label:"PROTOTYPE", title:"Ship a thin slice in production.",    body:"No demos on localhost. We pick the smallest meaningful slice, ship it behind a feature flag, and run it on real data with real users for two weeks.",          output:"Live prototype · Eval suite · Cost model",          day:"d11 — d24" },
  { n:"03", label:"DEPLOY",    title:"Harden, instrument, hand over.",      body:"Rollback paths, retry strategies, observability, on-call runbook. Your engineers pair with ours so the system is owned, not rented.",                           output:"Production system · Runbook · Eng pairing logs",    day:"d25 — d38" },
  { n:"04", label:"OPERATE",   title:"Optional retainer. Skin in the game.", body:"Monthly retainer with shared dashboards. We track cost, quality, latency, and incident count. Pricing scales with savings — not with hours.",               output:"SLA dashboard · Quarterly review · Outcome-based fee", day:"ongoing" },
];

export default function Process() {
  return (
    <section id="process" className="border-t border-line py-24 sm:py-32">
      <div className="wrap">
        <div className="max-w-2xl mb-16">
          <span className="eyebrow">[ §03 — PROCESS ]</span>
          <h2 className="section-title">How we <em className="ital">actually</em> work.</h2>
          <p className="section-sub">Four phases. Fixed scope per phase. You can exit after any one. No 12-month commitments, no slide-deck deliverables.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line reveal-stagger">
          {STEPS.map((s) => (
            <article
              key={s.n}
              className="group border-b border-r border-line last:border-r-0 sm:nth-2:border-r-0 lg:nth-2:border-r lg:last:border-r-0 p-7 relative transition-colors hover:bg-bg-1"
            >
              {/* top accent bar */}
              <div className="absolute top-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-400" />

              <div className="flex items-center gap-3 mb-5 font-mono text-[11px] tracking-widest">
                <span className="text-fg-3 text-sm group-hover:text-accent transition-colors">{s.n}</span>
                <span className="text-fg font-medium">{s.label}</span>
                <span className="text-fg-3 text-[10px] ml-auto">{s.day}</span>
              </div>

              <h3 className="font-serif text-[26px] leading-[1.15] mb-4 font-normal">{s.title}</h3>
              <p className="text-fg-2 text-sm leading-relaxed mb-6 min-h-27.5">{s.body}</p>

              <div className="font-mono text-[11px] text-fg-2 pt-4 border-t border-dashed border-line flex flex-col gap-1">
                <span className="text-fg-3">↳ output</span>
                <span>{s.output}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
